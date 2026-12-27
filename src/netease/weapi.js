// 网易云音乐 WEAPI 加密与请求层（纯 WebCrypto + BigInt，不依赖 node:crypto）
//
// weapi 流程：
//   1. JSON → AES-128-CBC（预设 key）→ base64
//   2. 上一步的 base64 字符串 → AES-128-CBC（随机 16 位 key）→ params
//   3. 随机 key 倒序后当大端整数做原始 RSA 模幂（指数 65537）→ encSecKey（256 位 hex）
const PRESET_KEY = '0CoJUm6Qyw8W8jud';
const AES_IV = '0102030405060708';
const RSA_MODULUS_HEX =
  '00e0b509f6259df8642dbc35662901477df22677ec152b5ff68ace615bb7b725152b3ab17a876aea8a5aa76d2e417629ec4ee341f56135fccf695280104e0312ecbda92557c93870114af6c9d05c4f7f0c3685b7a46bee255932575cce10b424d813cfe4875d3e82047b97ddef52741d546b8e289dc6935b3ece0462db0a22b8e7';
const RSA_MODULUS = BigInt('0x' + RSA_MODULUS_HEX);
const RSA_EXPONENT = 0x10001n;
const SECRET_CHARS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const ALLOWED_HOSTS = new Set(['music.163.com', 'interface.music.163.com']);
const DEFAULT_HOST = 'music.163.com';
const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
const encoder = new TextEncoder();

function randomSecret(size = 16) {
  const bytes = new Uint8Array(size);
  crypto.getRandomValues(bytes);
  let s = '';
  for (let i = 0; i < size; i += 1) s += SECRET_CHARS[bytes[i] % SECRET_CHARS.length];
  return s;
}

function bytesToBase64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

async function aesCbcBase64(text, key) {
  const cryptoKey = await crypto.subtle.importKey('raw', encoder.encode(key), { name: 'AES-CBC' }, false, ['encrypt']);
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-CBC', iv: encoder.encode(AES_IV) },
    cryptoKey,
    encoder.encode(text)
  );
  return bytesToBase64(new Uint8Array(encrypted));
}

function modPow(base, exp, mod) {
  let result = 1n;
  base %= mod;
  while (exp > 0n) {
    if (exp & 1n) result = (result * base) % mod;
    exp >>= 1n;
    base = (base * base) % mod;
  }
  return result;
}

function rsaEncrypt(secret) {
  const reversed = secret.split('').reverse().join('');
  const bytes = encoder.encode(reversed);
  let hex = '';
  for (let i = 0; i < bytes.length; i += 1) hex += bytes[i].toString(16).padStart(2, '0');
  const m = BigInt('0x' + hex);
  return modPow(m, RSA_EXPONENT, RSA_MODULUS).toString(16).padStart(256, '0');
}

/**
 * 生成 weapi 的 params / encSecKey。
 * @param {object} data 请求体
 * @param {string} [secretOverride] 仅测试使用：固定随机 key 以便对照参考实现
 */
export async function weapiEncrypt(data, secretOverride) {
  const secret = secretOverride || randomSecret(16);
  let params = await aesCbcBase64(JSON.stringify(data ?? {}), PRESET_KEY);
  params = await aesCbcBase64(params, secret);
  return { params, encSecKey: rsaEncrypt(secret) };
}

/** 从 Cookie 字符串里取字段 */
export function getCookieValue(cookie, name) {
  const m = String(cookie ?? '').match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return m ? m[1] : '';
}

/**
 * 规范化用户粘贴的 Cookie：
 *   - 允许只粘贴 MUSIC_U 的值
 *   - 允许带 "Cookie:" 前缀或换行
 */
export function normalizeCookie(raw) {
  let s = String(raw ?? '').trim();
  if (!s) return '';
  s = s.replace(/^cookie\s*:\s*/i, '').replace(/[\r\n]+/g, '; ').trim();
  if (!s.includes('=')) s = `MUSIC_U=${s}`;
  return s;
}

const COOKIE_ATTR_NAMES = new Set([
  'path',
  'domain',
  'expires',
  'max-age',
  'httponly',
  'secure',
  'samesite',
  'priority',
]);

function readCookiePairs(raw, merged) {
  const text = String(raw || '');
  if (!text) return;
  for (const part of text.split(';')) {
    const seg = part.trim();
    if (!seg) continue;
    const eq = seg.indexOf('=');
    if (eq <= 0) continue;
    const name = seg.slice(0, eq).trim();
    const value = seg.slice(eq + 1).trim();
    if (!name || COOKIE_ATTR_NAMES.has(name.toLowerCase())) continue;
    if (!value) {
      merged.delete(name);
      continue;
    }
    merged.set(name, value);
  }
}

function mapToCookieHeader(merged) {
  if (merged.size === 0) return '';
  if (!merged.has('os')) merged.set('os', 'pc');
  return Array.from(merged.entries())
    .map(([k, v]) => `${k}=${v}`)
    .join('; ');
}

/**
 * 从 Set-Cookie 响应头拼出 Cookie 请求头（只保留 name=value）。
 * 同时补一个 os=pc（网页端 weapi 请求常用），保留 MUSIC_U / __csrf / NMTID 等网易云下发的字段。
 */
export function buildCookieFromSetCookies(setCookies) {
  const merged = new Map();
  for (const raw of setCookies || []) {
    const text = String(raw || '');
    readCookiePairs(text, merged);
    // 服务端删除 Cookie 时常见 Max-Age=0，移除对应字段以免覆盖有效值
    if (/;\s*max-age\s*=\s*0\b/i.test(text)) {
      const first = text.split(';')[0].trim();
      const eq = first.indexOf('=');
      if (eq > 0) merged.delete(first.slice(0, eq).trim());
    }
  }
  return mapToCookieHeader(merged);
}

/**
 * 合并网易云扫码登录响应里的 Cookie 来源：
 *   - 803 响应 JSON 的 cookie 字段（多个 name=value，夹带 Path/Max-Age 等属性）
 *   - HTTP Set-Cookie 响应头
 * 只返回 name=value 组成的请求头 Cookie 字符串。
 */
export function composeLoginCookie(jsonCookie, setCookies) {
  const merged = new Map();
  readCookiePairs(jsonCookie, merged);
  const fromHeaders = buildCookieFromSetCookies(setCookies);
  if (fromHeaders) readCookiePairs(fromHeaders, merged);
  return mapToCookieHeader(merged);
}

async function weapiRequest(path, data, cookie, opts = {}) {
  const host = opts && opts.host ? String(opts.host) : DEFAULT_HOST;
  if (!ALLOWED_HOSTS.has(host)) throw new Error(`unsupported weapi host: ${host}`);
  if (typeof path !== 'string' || !path.startsWith('/')) throw new Error(`invalid weapi path: ${path}`);
  const { params, encSecKey } = await weapiEncrypt(data ?? {});
  const csrf = getCookieValue(cookie, '__csrf');
  const url = `https://${host}${path}${csrf ? `?csrf_token=${encodeURIComponent(csrf)}` : ''}`;
  const body = new URLSearchParams({ params, encSecKey }).toString();
  const headers = {
    'User-Agent': USER_AGENT,
    Referer: 'https://music.163.com/',
    Origin: 'https://music.163.com',
    'Content-Type': 'application/x-www-form-urlencoded',
  };
  if (cookie) headers.Cookie = cookie;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers,
      body,
      signal: controller.signal,
    });
    const text = await res.text();
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      throw new Error(`非 JSON 响应（HTTP ${res.status}）: ${text.slice(0, 120)}`);
    }
    if (!res.ok) {
      const err = new Error(`HTTP ${res.status}`);
      err.body = json;
      throw err;
    }
    const setCookies =
      typeof res.headers?.getSetCookie === 'function'
        ? res.headers.getSetCookie()
        : res.headers?.get?.('set-cookie')
          ? [res.headers.get('set-cookie')]
          : [];
    return { json, setCookies: setCookies || [] };
  } finally {
    clearTimeout(timer);
  }
}

/** 发送一次 weapi POST，返回解析后的 JSON；HTTP/网络/非 JSON 异常抛出 Error。opts.host 可选 interface.music.163.com */
export async function weapiPost(path, data, cookie, opts = {}) {
  return (await weapiRequest(path, data, cookie, opts)).json;
}

/** 发送一次 weapi POST，同时返回解析后的 JSON 与 Set-Cookie 响应头（扫码登录用） */
export async function weapiPostWithCookies(path, data, cookie, opts = {}) {
  return weapiRequest(path, data, cookie, opts);
}
