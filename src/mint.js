// Worker 端 checkToken 自动补货 / 即时铸造（可选）
// 原理：Cloudflare Worker 无法直接运行 Frida / 访问 Android 设备；
//       当配置了 mint_endpoint（如 unidbg 云端铸造服务 /mint 或 root 手机补货服务）时：
//       1) 下单兑换前可即时铸造 1 枚新鲜 checkToken（优先，避免 token 过期）；
//       2) 池余量 ≤ 阈值时自动批量补货写入 KV。
// 配置（KV）：
//   mint_endpoint  补货服务地址，如 https://your-mint.example/mint
//   mint_secret    自定义共享密钥（服务端校验 x-mint-secret）
//   netease_check_tokens  token 池（JSON 数组）
// 未配置 mint_endpoint 时静默跳过，仅由调度器发企业微信续 token 提醒。

export const MINT_ENDPOINT_KEY = 'mint_endpoint';
export const MINT_SECRET_KEY = 'mint_secret';
export const MINT_PUSH_SECRET_KEY = 'mint_push_secret';
export const TOKEN_POOL_KEY = 'netease_check_tokens';
export const TOKEN_POOL_MAX = 120;
export const MAX_PUSH_TOKENS = 100;

function normalizeTokens(j) {
  return Array.isArray(j?.tokens)
    ? [...new Set(j.tokens.map((x) => String(x || '').trim()).filter((x) => /^[0-9a-f]{100,}$/i.test(x)))]
    : [];
}

// 新 token 放最前（GitHub Actions 定时预铸后最新鲜的先用），旧的往后排，超过上限丢最旧的
export function mergeTokenPool(existing, incoming, max = TOKEN_POOL_MAX) {
  const seen = new Set();
  const out = [];
  for (const list of [incoming, existing]) {
    if (!Array.isArray(list)) continue;
    for (const raw of list) {
      const t = String(raw || '').trim();
      if (!/^[0-9a-f]{100,}$/i.test(t) || seen.has(t)) continue;
      seen.add(t);
      out.push(t);
      if (out.length >= max) return out;
    }
  }
  return out;
}

function safeEqual(a, b) {
  const x = new TextEncoder().encode(String(a || ''));
  const y = new TextEncoder().encode(String(b || ''));
  let diff = x.length ^ y.length;
  const n = Math.max(x.length, y.length);
  for (let i = 0; i < n; i++) diff |= (x[i] || 0) ^ (y[i] || 0);
  return diff === 0;
}

// GitHub Actions 预铸回调入口的鉴权：KV 未配置 mint_push_secret 时接口直接关闭
export async function checkMintPushSecret(kv, given) {
  const expected = String((await kv?.get?.(MINT_PUSH_SECRET_KEY)) || '').trim();
  if (!expected) return { ok: false, status: 503, error: 'mint push disabled' };
  if (!safeEqual(String(given || '').trim(), expected)) return { ok: false, status: 401, error: 'bad secret' };
  return { ok: true };
}

// 写入预铸 token 池（供 Worker 的 /api/mint/pool 调用）
export async function pushTokenPool(kv, rawTokens, { max = TOKEN_POOL_MAX } = {}) {
  const fresh = normalizeTokens({ tokens: rawTokens }).slice(0, MAX_PUSH_TOKENS);
  if (!fresh.length) return { ok: false, error: 'no valid tokens' };
  let cur = [];
  try {
    const j = JSON.parse((await kv.get(TOKEN_POOL_KEY)) || '[]');
    if (Array.isArray(j)) cur = j;
  } catch {
    /* 旧值损坏时当作空池 */
  }
  const merged = mergeTokenPool(cur, fresh, max);
  await kv.put(TOKEN_POOL_KEY, JSON.stringify(merged));
  return { ok: true, received: fresh.length, total: merged.length };
}

// 保活：免费容器（Render）空闲 15 分钟会睡眠，tick 每 5 分钟顺带探活一次
export async function warmMintEndpoint(kv) {
  const endpoint = String((await kv?.get?.(MINT_ENDPOINT_KEY)) || '').trim();
  if (!endpoint) return false;
  try {
    const u = new URL(endpoint);
    u.pathname = u.pathname.replace(/\/mint\/?$/i, '/health') || '/health';
    u.search = '';
    const res = await fetch(u.toString(), { method: 'GET', signal: AbortSignal.timeout(10000) });
    return res.ok;
  } catch {
    return false;
  }
}

// 向铸造服务请求 need 枚新鲜 token（不写 KV，调用方自行决定用途）
export async function fetchFreshTokens(kv, need = 1) {
  const endpoint = String((await kv?.get?.(MINT_ENDPOINT_KEY)) || '').trim();
  if (!endpoint) return { ok: false, skipped: true, reason: 'no endpoint', tokens: [] };
  const secret = String((await kv.get(MINT_SECRET_KEY)) || '').trim();
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        ...(secret ? { 'x-mint-secret': secret } : {}),
      },
      body: JSON.stringify({ need: Math.max(1, Math.min(50, Number(need) || 1)) }),
      signal: AbortSignal.timeout(60000),
    });
    if (!res.ok) return { ok: false, status: res.status, tokens: [] };
    const j = await res.json().catch(() => null);
    const tokens = normalizeTokens(j);
    if (!tokens.length) return { ok: false, reason: j?.error || 'empty tokens', tokens: [] };
    return { ok: true, tokens };
  } catch (e) {
    return { ok: false, error: String(e?.message || e), tokens: [] };
  }
}

export async function tryReplenishTokens(kv, { threshold = 5, target = 20 } = {}) {
  const endpoint = String((await kv?.get?.(MINT_ENDPOINT_KEY)) || '').trim();
  if (!endpoint) return { ok: false, skipped: true, reason: 'no endpoint' };
  const secret = String((await kv.get(MINT_SECRET_KEY)) || '').trim();
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        ...(secret ? { 'x-mint-secret': secret } : {}),
      },
      body: JSON.stringify({ need: Math.max(0, target - threshold) }),
      signal: AbortSignal.timeout(60000),
    });
    if (!res.ok) return { ok: false, status: res.status };
    const j = await res.json().catch(() => null);
    const tokens = normalizeTokens(j);
    if (!tokens.length) return { ok: false, reason: j?.error || 'empty tokens' };
    const cur = JSON.parse((await kv.get(TOKEN_POOL_KEY)) || '[]');
    const base = Array.isArray(cur) ? cur : [];
    const merged = [...new Set([...base, ...tokens])];
    await kv.put(TOKEN_POOL_KEY, JSON.stringify(merged));
    return { ok: true, added: tokens.length, total: merged.length };
  } catch (e) {
    return { ok: false, error: String(e?.message || e) };
  }
}
