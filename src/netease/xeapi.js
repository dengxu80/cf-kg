// 网易云音乐 XEAPI 加密与请求层（纯 WebCrypto）
//
// 协议（参考 NeteaseCloudMusicApiEnhanced/api-enhanced v4.36.2 util/crypto.js）：
//   1. POST /api/gorilla/anti/crawler/security/key/get 获取 X25519 公钥（encryptedData 用 AES-256-ECB 解密）
//   2. 业务请求 POST interface3.music.163.com/xeapi/... body: C=<b64>&S=<b64>&R=<b64>
//   3. 响应体为 AES-128-ECB（eapiKey）密文，可能带 gzip；响应头 x-encr-ssid / x-encr-sskey 为会话密钥
import { aesEcbEncrypt, aesEcbDecrypt, aesEcbCryptWithKey } from './eapi.js';

const XEAPI_STATIC_KEY = hexToBytes('ab1d5a430f6bb04a3f01e81ddd72bd916d5ce591248ac128714806d7f8fb1b84');
const XEAPI_SIGN_KEY = 'mUHCwVNWJbunMqAHf5MImuirT6plvs6VSFW62MGHstFQxhBGdEoIhLItH3djc4+FB/OKty3+lL2rGeoFBpVe5g==';
const EAPI_KEY = encoderEncode('e82ckenh8dichen8');
const DOMAIN = 'interface3.music.163.com';
const UA = 'NeteaseMusic/9.1.65.240927161425(9001065);Dalvik/2.1.0 (Linux; U; Android 14; 23013RK75C Build/UKQ1.230804.001)';
const APPVER = '9.1.65';
const OSVER = '16';
const ZERO_KEY = new Uint8Array(32);

function encoderEncode(s) {
  return new TextEncoder().encode(s);
}

function hexToBytes(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i += 1) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

function bytesToBase64Url(bytes) {
  return bytesToBase64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function bytesToBase64(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i += 1) s += String.fromCharCode(bytes[i]);
  return btoa(s);
}

function base64ToBytes(b64) {
  const bin = atob(String(b64));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
  return out;
}

function concatBytes(...parts) {
  const len = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(len);
  let off = 0;
  for (const p of parts) {
    out.set(p, off);
    off += p.length;
  }
  return out;
}

async function hmacSha256(keyBytes, message) {
  const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, message));
}

/** 公钥接口签名：HMAC-SHA256(xeapiSignKey, timestamp + nonce) → base64（注意 key 是 base64 字符串的 UTF-8 字节） */
export async function xeapiSign(timestamp, nonce) {
  return bytesToBase64(await hmacSha256(encoderEncode(XEAPI_SIGN_KEY), encoderEncode(`${timestamp}${nonce}`)));
}

/** 解密公钥接口返回的 encryptedData（AES-256-ECB，xeapiStaticKey） */
export async function xeapiDecryptPublicKey(encryptedData) {
  const plain = await aesEcbDecrypt(XEAPI_STATIC_KEY, base64ToBytes(encryptedData));
  return JSON.parse(new TextDecoder().decode(plain));
}

/** 解密业务响应体（AES-128-ECB eapiKey，支持 gzip），返回 JSON */
export async function xeapiResDecrypt(bytes) {
  const raw = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const decrypted = await aesEcbDecrypt(EAPI_KEY, raw);
  const plain = decrypted[0] === 0x1f && decrypted[1] === 0x8b ? new Uint8Array(await new Response(decrypted).arrayBuffer().catch(() => decrypted)) : decrypted;
  // Worker 无 zlib：gzip 由调用方按需处理；此处先按 UTF-8 JSON 解析
  return JSON.parse(new TextDecoder().decode(plain));
}

function isUtf8(bytes) {
  try { new TextDecoder('utf-8', { fatal: true }).decode(bytes); return true; } catch { return false; }
}

/** libAegisSDK.so FUN_0020430c：16 字节随机前缀 + XOR + 左旋（9.6.48 无 base64 层） */
function xeapiMidTransform(ciphertext) {
  const random = crypto.getRandomValues(new Uint8Array(16));
  const xored = new Uint8Array(ciphertext.length);
  for (let i = 0; i < ciphertext.length; i += 1) xored[i] = ciphertext[i] ^ random[i & 0x0f];
  const rot = xored.length ? (random[0] & 0x0f) % xored.length : 0;
  return concatBytes(random, xored.subarray(rot), xored.subarray(0, rot));
}

/**
 * libAegisSDK.so FUN_00204750 HKDF-SHA256（已用 Frida 在真机 9.6.48 上实测确认参数）：
 *   salt = 32 字节全零
 *   IKM  = X25519 共享密钥
 *   info = 临时公钥(32B) || 0x01
 *   OKM  = 前 16 字节 → AES-128-GCM 密钥
 */
async function deriveX25519AesKey(sharedSecret, ephemeralPublicRaw) {
  const prk = await hmacSha256(ZERO_KEY, sharedSecret);
  const derived = await hmacSha256(prk, concatBytes(ephemeralPublicRaw, new Uint8Array([1])));
  return derived.subarray(0, 16);
}

async function xeapiEncryptS(dynamicKey, publicKeyState, options = {}) {
  const os = options.os || 'android';
  const peerRaw = base64ToBytes(publicKeyState.publicKey);
  const peerKey = await crypto.subtle.importKey('raw', peerRaw, { name: 'X25519' }, false, []);
  const eph = await crypto.subtle.generateKey({ name: 'X25519' }, true, ['deriveBits']);
  const ephRaw = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey));
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'X25519', public: peerKey }, eph.privateKey, 256));
  const aesKeyBytes = await deriveX25519AesKey(shared, ephRaw);
  const aesKey = await crypto.subtle.importKey('raw', aesKeyBytes, { name: 'AES-GCM' }, false, ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plaintext = encoderEncode(`${bytesToBase64(dynamicKey)}|${os}|${publicKeyState.sk || ''}`);
  const cipherBuf = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, tagLength: 128 }, aesKey, plaintext));
  // WebCrypto AES-GCM 输出 ciphertext || tag(16)，与 S = 临时公钥(32) || IV(12) || 密文+tag 对齐
  return concatBytes(ephRaw, iv, cipherBuf);
}

function buildXeapiPlaintext(uri, data, options = {}) {
  const fields = {};
  const contentType = options.contentType || 'application/x-www-form-urlencoded;charset=utf-8';
  const mediaType = contentType.split(';', 1)[0].toLowerCase();
  if (mediaType !== 'application/x-www-form-urlencoded') fields.contentType = contentType;
  const method = (options.method || 'POST').toUpperCase();
  if (method !== 'POST') fields.method = method;
  const url = new URL(uri, 'https://interface.music.163.com');
  if (url.search) fields.queryString = url.search.slice(1);
  if (data !== undefined && data !== null) {
    if (typeof data === 'string') {
      fields.content = data;
    } else {
    const bodyData = { ...data };
    delete bodyData.e_r;
    const body = encoderEncode(new URLSearchParams(bodyData).toString());
    if (mediaType === 'application/x-www-form-urlencoded' && isUtf8(body)) fields.content = new TextDecoder().decode(body);
    else fields.body = bytesToBase64(body);
    }
  }
  fields.queryString = fields.queryString ? `${fields.queryString}&e_r=true` : 'e_r=true';
  return encoderEncode(JSON.stringify(fields));
}

/** 生成 XEAPI 表单 { C, S, R }（App 当前用 C 字段，旧版开源实现用 B，两者等价） */
/** 用 libAegisSDK.so 9.6.48 算法加密原始明文，返回 { C, S, R } */
export async function xeapiEncryptRaw(plaintext, options = {}) {
  const publicKeyState = options.publicKeyState;
  if (!publicKeyState?.publicKey) throw new Error('xeapi publicKeyState is required');
  const sessionId = options.sessionId || '';
  // 每次调用生成 16 字节随机数 → 32 位小写 hex ASCII（32 字节）作为 AES-256 动态密钥
  const dynamicKey = options.dynamicKeyOverride
    ? base64ToBytes(options.dynamicKeyOverride)
    : encoderEncode(
        Array.from(crypto.getRandomValues(new Uint8Array(16)), (x) =>
          x.toString(16).padStart(2, '0')
        ).join('')
      );
  const plain = encoderEncode(typeof plaintext === 'string' ? plaintext : JSON.stringify(plaintext));
  const inner = await aesEcbEncrypt(XEAPI_STATIC_KEY, plain);
  const mid = xeapiMidTransform(inner);
  const C = await aesEcbEncrypt(dynamicKey, mid);
  const S = await xeapiEncryptS(dynamicKey, publicKeyState, options);
  const R = await aesEcbEncrypt(XEAPI_STATIC_KEY, encoderEncode(`${publicKeyState.version}|${sessionId}`));
  return { C: bytesToBase64Url(C), S: bytesToBase64(S), R: bytesToBase64(R) };
}

/** 构造 XEAPI 明并加密 */
export async function xeapiEncrypt(uri, data, options = {}) {
  return xeapiEncryptRaw(buildXeapiPlaintext(uri, data, options), options);
}

/** 申请 X25519 公钥：POST /api/gorilla/anti/crawler/security/key/get */
export async function fetchXeapiPublicKey(cookie = '', deviceId = '') {
  const nonce = Array.from({ length: 16 }, () => Math.floor(Math.random() * 10)).join('');
  const timestamp = String(Date.now());
  const data = {
    appVersion: APPVER,
    currentKeyVersion: '',
    deviceId,
    nonce,
    os: 'android',
    requestType: 'active',
    signature: await xeapiSign(timestamp, nonce),
    t1: '',
    t2: '',
    timestamp,
    uid: '',
  };
  const headers = {
    'User-Agent': UA,
    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
  };
  if (deviceId) headers.Cookie = `deviceId=${encodeURIComponent(deviceId)}`;
  if (cookie) headers['x-music-u'] = String(cookie).match(/(?:^|;\s*)MUSIC_U=([^;]+)/)?.[1] || '';
  const res = await fetch('https://interface3.music.163.com/api/gorilla/anti/crawler/security/key/get', {
    method: 'POST',
    headers,
    body: new URLSearchParams(data).toString(),
  });
  const json = await res.json();
  if (json?.code !== 200 || !json?.data?.encryptedData) {
    throw new Error(`xeapi public key failed: code=${json?.code} ${json?.message || ''}`);
  }
  if (!json.data.signature || (await xeapiSign(json.data.timestamp, nonce)) !== json.data.signature) {
    throw new Error('xeapi public key signature mismatch');
  }
  const pub = await xeapiDecryptPublicKey(json.data.encryptedData);
  if (!pub.publicKey) throw new Error('xeapi public key response missing publicKey');
  return { ...pub, deviceId };
}

/**
 * 发送一次 XEAPI POST。
 * path 形如 /xeapi/ad/listening/new/yunbei/center/day/vip/info
 * opts: { publicKeyState, sessionId, sessionKey, deviceId, uid }
 */
export async function xeapiPost(path, data, cookie, opts = {}) {
  const host = DOMAIN;
  if (!String(path).startsWith('/xeapi/')) throw new Error(`invalid xeapi path: ${path}`);
  const publicKeyState = opts.publicKeyState || (await fetchXeapiPublicKey(cookie, opts.deviceId || ''));
  const apiPath = `/api/${path.slice('/xeapi/'.length)}`;
  const form = await xeapiEncrypt(apiPath, data ?? {}, {
    ...opts,
    publicKeyState,
  });
  const deviceId = opts.deviceId || publicKeyState.deviceId || '';
  const headers = {
    'User-Agent': UA,
    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
    'X-Client-Enc-State': 'ENCRYPTED',
    'x-aeapi': 'true',
    'x-deviceid': deviceId,
    'x-os': 'android',
    'x-osver': OSVER,
    'x-appver': APPVER,
    'x-sdeviceid': deviceId,
    'x-buildver': APPVER,
  };
  const musicU = String(cookie || '').match(/(?:^|;\s*)MUSIC_U=([^;]+)/)?.[1];
  if (musicU) headers['x-music-u'] = musicU;
  if (opts.uid) headers['x-userid'] = String(opts.uid);
  if (cookie) headers.Cookie = cookie;

  const res = await fetch(`https://${host}${path}`, {
    method: 'POST',
    headers,
    body: new URLSearchParams(form).toString(),
  });
  const buf = new Uint8Array(await res.arrayBuffer());
  const ssid = res.headers.get('x-encr-ssid');
  const sskey = res.headers.get('x-encr-sskey');
  let json;
  if (buf[0] === 0x7b || buf[0] === 0x5b) {
    json = JSON.parse(new TextDecoder().decode(buf));
  } else {
    json = await xeapiResDecrypt(buf);
    if (ssid && sskey && opts.onSession) opts.onSession(ssid, sskey);
  }
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`);
    err.body = json;
    throw err;
  }
  return json;
}

/* ── App 风格 XEAPI（广告/云贝接口用：content 需 encodeURIComponent，响应可能 gzip） ── */

/** 真机设备标识（xeapi 广告链路用；两个账号均验证可用） */
export const XEAPI_APP_DEVICE_ID = 'CTAyOjAwOjAwOjAwOjAwOjAwCTU2MTNlYzllYjI1ZTE5NmYJYzdlNjdlNmM5YWFjOGU3Nw%3D%3D';
export const XEAPI_APP_SDEVICE_ID = 'YD-iAoibaZ4GwlFHEVBUQaQoJ8Pfor116Cp';
const APP_UA = 'NeteaseMusic/9.6.48.261222213418(9006048);Dalvik/2.1.0 (Linux; U; Android 12; Redmi K30 Pro Build/SKQ1.211006.001)';
// 公钥缓存：同一次 tick 内多次调用共用一把临时公钥，省掉一半子请求
const PK_CACHE = new Map();
const PK_CACHE_TTL_MS = 5 * 60 * 1000;

async function gunzipBytes(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

/**
 * App 风格 XEAPI POST：与 App 抓包一致的 content 编码（encodeURIComponent），
 * 支持 gzip 响应。fields 的值若为字符串则原样编码（可传已 \/ 转义的 JSON 串）。
 */
export async function xeapiPostApp(path, fields, cookie, opts = {}) {
  if (!String(path).startsWith('/xeapi/')) throw new Error(`invalid xeapi path: ${path}`);
  const deviceId = opts.deviceId || XEAPI_APP_DEVICE_ID;
  let publicKeyState = opts.publicKeyState;
  if (!publicKeyState) {
    const ck = String(cookie || '').match(/(?:^|;\s*)MUSIC_U=([^;]+)/)?.[1] || '';
    const cached = PK_CACHE.get(ck);
    if (cached && Date.now() - cached.at < PK_CACHE_TTL_MS) {
      publicKeyState = cached.pk;
    } else {
      publicKeyState = await fetchXeapiPublicKey(cookie, deviceId);
      PK_CACHE.set(ck, { pk: publicKeyState, at: Date.now() });
    }
  }
  const apiPath = `/api/${path.slice('/xeapi/'.length)}`;
  const qi = apiPath.indexOf('?');
  const qs = qi >= 0 ? apiPath.slice(qi + 1) : '';
  const content = fields && Object.keys(fields).length
    ? Object.entries(fields)
        .map(([k, v]) => `${k}=${encodeURIComponent(typeof v === 'string' ? v : JSON.stringify(v))}`)
        .join('&')
    : '';
  const plain = {};
  if (content) plain.content = content;
  plain.queryString = qs ? `${qs}&e_r=true` : 'e_r=true';
  const form = await xeapiEncryptRaw(JSON.stringify(plain), { ...opts, publicKeyState, deviceId });
  const musicU = String(cookie || '').match(/(?:^|;\s*)MUSIC_U=([^;]+)/)?.[1];
  const headers = {
    'User-Agent': APP_UA,
    'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
    'X-Client-Enc-State': 'ENCRYPTED',
    'x-aeapi': 'true',
    'x-deviceid': deviceId,
    'x-os': 'android',
    'x-osver': '12',
    'x-appver': '9.6.48',
    'x-sdeviceid': XEAPI_APP_SDEVICE_ID,
    'x-buildver': '261222213418',
  };
  if (musicU) headers['x-music-u'] = musicU;
  if (cookie) headers.Cookie = cookie;
  const res = await fetch(`https://${DOMAIN}${path}`, {
    method: 'POST',
    headers,
    body: new URLSearchParams(form).toString(),
  });
  const buf = new Uint8Array(await res.arrayBuffer());
  if (!buf.length) return { code: res.ok ? 200 : res.status, __empty: true, __status: res.status };
  if (buf[0] === 0x7b || buf[0] === 0x5b) return JSON.parse(new TextDecoder().decode(buf));
  const dec = await aesEcbDecrypt(EAPI_KEY, buf);
  const out = dec[0] === 0x1f && dec[1] === 0x8b ? await gunzipBytes(dec) : dec;
  return JSON.parse(new TextDecoder().decode(out));
}
