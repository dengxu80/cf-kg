// 企业微信群机器人 Webhook 推送（零依赖，直接使用 Worker fetch）
// 配置优先级：KV wecom_webhook > 环境变量 WECOM_WEBHOOK / WECOM_WEBHOOK_KEY
// 值可以是完整 webhook URL，也可以只填 key= 后面的那段字符串。

export const WECOM_WEBHOOK_KEY = 'wecom_webhook';
const DEFAULT_WEBHOOK_BASE = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send';

export function resolveWebhook(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (/^https:\/\/qyapi\.weixin\.qq\.com\/cgi-bin\/webhook\/send/i.test(s)) return s;
  const key = s.replace(/^key=/i, '').trim();
  return /^[A-Za-z0-9_-]{8,}$/.test(key)
    ? `${DEFAULT_WEBHOOK_BASE}?key=${encodeURIComponent(key)}`
    : '';
}

export async function sendWecomMessage(env, kv, content, opts = {}) {
  const raw = opts.webhook !== undefined
    ? opts.webhook
    : (await kv?.get?.(WECOM_WEBHOOK_KEY)) || env?.WECOM_WEBHOOK || env?.WECOM_WEBHOOK_KEY || '';
  const webhook = resolveWebhook(raw);
  if (!webhook) return { ok: false, skipped: true, reason: 'no webhook' };
  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        msgtype: 'markdown',
        markdown: { content: String(content || '').slice(0, 4000) },
      }),
      signal: AbortSignal.timeout(8000),
    });
    const j = await res.json().catch(() => null);
    const ok = res.ok && Number(j?.errcode) === 0;
    if (!ok) console.warn('[wecom] send failed', res.status, JSON.stringify(j));
    return { ok, errcode: j?.errcode, errmsg: j?.errmsg };
  } catch (e) {
    console.warn('[wecom] send error', e?.message || e);
    return { ok: false, error: String(e?.message || e) };
  }
}

export function formatDailyReport(lines, date) {
  const head = `### 每日签到 / 兑换播报（${date}）`;
  const body = (lines || []).map((l) => `> ${String(l).replace(/\s*\n\s*/g, ' ')}`);
  return [head, ...body].join('\n');
}

export function formatTokenWarning(remaining) {
  return [
    '### 易盾 checkToken 余量提醒',
    `> 当前剩余 **${remaining}** 枚。GitHub Actions：Actions → 预铸网易云 checkToken → Run workflow；root 手机：\`python mint_token.py 30 2\` 后把 \`tokens_pool.json\` 写入 KV \`netease_check_tokens\`。`,
  ].join('\n');
}
