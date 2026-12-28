// Worker 端 checkToken 自动补货（可选）
// 原理：Cloudflare Worker 无法直接运行 Frida / 访问 Android 设备；
//       当配置了常在线 root 手机 / 云手机上的补货 HTTP 服务时，池余量 ≤ 阈值自动回调补货。
// 配置（KV）：
//   mint_endpoint  补货服务地址，如 https://your-device.example/mint
//   mint_secret    自定义共享密钥（服务端校验 x-mint-secret）
//   netease_check_tokens  token 池（JSON 数组）
// 未配置 mint_endpoint 时静默跳过，仅由调度器发企业微信续 token 提醒。

export const MINT_ENDPOINT_KEY = 'mint_endpoint';
export const MINT_SECRET_KEY = 'mint_secret';
export const TOKEN_POOL_KEY = 'netease_check_tokens';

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
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return { ok: false, status: res.status };
    const j = await res.json().catch(() => null);
    const tokens = Array.isArray(j?.tokens)
      ? [...new Set(j.tokens.map((x) => String(x || '').trim()).filter((x) => /^[0-9a-f]{100,}$/i.test(x)))]
      : [];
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
