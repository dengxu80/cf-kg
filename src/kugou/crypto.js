// 加密工具 —— 纯 JS / WebCrypto 实现，不再依赖 node:crypto 与 nodejs_compat
//
// 原因：Workers 免费版每次调用只有 10ms CPU。node:crypto 的模块加载与
// createHash/createCipheriv/publicEncrypt 桥接在冷启动 cron 中占用明显 CPU；
// 这里改为：
//   - MD5：纯 JS（RFC 1321，UTF-8 输入）
//   - RSA：BigInt 原始 RSA（NO_PADDING，e 通常为 65537），输入 0 填充到密钥长度
//   - AES-256-CBC：WebCrypto crypto.subtle（PKCS#7 填充）
// 三种算法的输出与 Node.js 版本逐字节一致，可用 /probe 校验。

import { PUBLIC_RSA_KEY } from './config.js';

const encoder = new TextEncoder();
const decoder = new TextDecoder();

/** 随机字符串（与源实现一致的字符集） */
export function randomString(len = 16) {
  const keyString = '1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let out = '';
  for (let i = 0; i < len; i++) {
    out += keyString[Math.ceil((keyString.length - 1) * Math.random())];
  }
  return out;
}

/* ─────────────── MD5（RFC 1321，纯 JS） ─────────────── */

const MD5_K = new Uint32Array([
  0xd76aa478, 0xe8c7b756, 0x242070db, 0xc1bdceee, 0xf57c0faf, 0x4787c62a, 0xa8304613, 0xfd469501,
  0x698098d8, 0x8b44f7af, 0xffff5bb1, 0x895cd7be, 0x6b901122, 0xfd987193, 0xa679438e, 0x49b40821,
  0xf61e2562, 0xc040b340, 0x265e5a51, 0xe9b6c7aa, 0xd62f105d, 0x02441453, 0xd8a1e681, 0xe7d3fbc8,
  0x21e1cde6, 0xc33707d6, 0xf4d50d87, 0x455a14ed, 0xa9e3e905, 0xfcefa3f8, 0x676f02d9, 0x8d2a4c8a,
  0xfffa3942, 0x8771f681, 0x6d9d6122, 0xfde5380c, 0xa4beea44, 0x4bdecfa9, 0xf6bb4b60, 0xbebfbc70,
  0x289b7ec6, 0xeaa127fa, 0xd4ef3085, 0x04881d05, 0xd9d4d039, 0xe6db99e5, 0x1fa27cf8, 0xc4ac5665,
  0xf4292244, 0x432aff97, 0xab9423a7, 0xfc93a039, 0x655b59c3, 0x8f0ccc92, 0xffeff47d, 0x85845dd1,
  0x6fa87e4f, 0xfe2ce6e0, 0xa3014314, 0x4e0811a1, 0xf7537e82, 0xbd3af235, 0x2ad7d2bb, 0xeb86d391,
]);

const MD5_S = new Uint8Array([
  7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
  5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
  4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
  6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
]);

const HEX = '0123456789abcdef';

function wordToHexLE(x) {
  let s = '';
  for (let i = 0; i < 4; i++) {
    const b = (x >>> (i * 8)) & 0xff;
    s += HEX[(b >>> 4) & 15] + HEX[b & 15];
  }
  return s;
}

function md5Hex(text) {
  const msg = encoder.encode(text);
  const len = msg.length;
  const paddedLen = (Math.floor((len + 8) / 64) + 1) * 64;
  const buf = new Uint8Array(paddedLen);
  buf.set(msg);
  buf[len] = 0x80;
  const dv = new DataView(buf.buffer);
  // 64 位小端长度（字节数 × 8）
  dv.setUint32(paddedLen - 8, (len << 3) >>> 0, true);
  dv.setUint32(paddedLen - 4, Math.floor(len / 0x20000000) >>> 0, true);

  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;
  const M = new Uint32Array(16);

  for (let off = 0; off < paddedLen; off += 64) {
    for (let i = 0; i < 16; i++) M[i] = dv.getUint32(off + i * 4, true);
    let A = a0;
    let B = b0;
    let C = c0;
    let D = d0;
    for (let i = 0; i < 64; i++) {
      let F;
      let g;
      if (i < 16) {
        F = (B & C) | (~B & D);
        g = i;
      } else if (i < 32) {
        F = (D & B) | (~D & C);
        g = (5 * i + 1) & 15;
      } else if (i < 48) {
        F = B ^ C ^ D;
        g = (3 * i + 5) & 15;
      } else {
        F = C ^ (B | ~D);
        g = (7 * i) & 15;
      }
      F = (F + A + MD5_K[i] + M[g]) >>> 0;
      A = D;
      D = C;
      C = B;
      B = (B + ((F << MD5_S[i]) | (F >>> (32 - MD5_S[i])))) >>> 0;
    }
    a0 = (a0 + A) >>> 0;
    b0 = (b0 + B) >>> 0;
    c0 = (c0 + C) >>> 0;
    d0 = (d0 + D) >>> 0;
  }
  return wordToHexLE(a0) + wordToHexLE(b0) + wordToHexLE(c0) + wordToHexLE(d0);
}

/**
 * MD5
 * @param {string | object} data
 * @returns {string}
 */
export function cryptoMd5(data) {
  const input = typeof data === 'object' ? JSON.stringify(data) : String(data ?? '');
  return md5Hex(input);
}

/* ─────────────── AES-256-CBC（WebCrypto） ─────────────── */

function bytesToHex(bytes) {
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    out += HEX[bytes[i] >>> 4] + HEX[bytes[i] & 15];
  }
  return out;
}

function hexToBytes(hex) {
  const s = String(hex);
  if (s.length % 2 !== 0) throw new Error('invalid hex string');
  const out = new Uint8Array(s.length / 2);
  for (let i = 0; i < out.length; i++) {
    const v = parseInt(s.substring(i * 2, i * 2 + 2), 16);
    if (Number.isNaN(v)) throw new Error('invalid hex string');
    out[i] = v;
  }
  return out;
}

/**
 * AES-256-CBC 加密（PKCS#7 填充）
 * @param {string | object} data
 * @param {{key?: string, iv?: string} | undefined} opt
 * @returns {Promise<{str: string, key: string} | string>}
 */
export async function cryptoAesEncrypt(data, opt) {
  if (typeof data === 'object') data = JSON.stringify(data);
  let key;
  let iv;
  let tempKey = '';
  if (opt?.key && opt?.iv) {
    key = opt.key;
    iv = opt.iv;
  } else {
    tempKey = opt?.key || randomString(16).toLowerCase();
    key = cryptoMd5(tempKey).substring(0, 32);
    iv = key.substring(key.length - 16, key.length);
  }
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(key),
    { name: 'AES-CBC' },
    false,
    ['encrypt']
  );
  const cipher = await crypto.subtle.encrypt(
    { name: 'AES-CBC', iv: encoder.encode(iv) },
    cryptoKey,
    encoder.encode(data)
  );
  const hex = bytesToHex(new Uint8Array(cipher));
  if (opt?.key && opt?.iv) return hex;
  return { str: hex, key: tempKey };
}

/**
 * AES-256-CBC 解密
 * @param {string} data hex
 * @param {string} key
 * @param {string} [iv]
 * @returns {Promise<string | object>}
 */
export async function cryptoAesDecrypt(data, key, iv) {
  if (!iv) key = cryptoMd5(key).substring(0, 32);
  iv = iv || key.substring(key.length - 16, key.length);
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(key),
    { name: 'AES-CBC' },
    false,
    ['decrypt']
  );
  const plain = await crypto.subtle.decrypt(
    { name: 'AES-CBC', iv: encoder.encode(iv) },
    cryptoKey,
    hexToBytes(data)
  );
  const text = decoder.decode(plain);
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

/* ─────────────── RSA 原始加密（NO_PADDING，BigInt） ─────────────── */

function readDer(buf, pos) {
  const tag = buf[pos++];
  let len = buf[pos++];
  if (len & 0x80) {
    const count = len & 0x7f;
    len = 0;
    for (let i = 0; i < count; i++) len = (len << 8) | buf[pos++];
  }
  return { tag, start: pos, end: pos + len };
}

function bytesToBigInt(bytes) {
  let x = 0n;
  for (let i = 0; i < bytes.length; i++) x = (x << 8n) | BigInt(bytes[i]);
  return x;
}

/** 解析 PEM 里的 SubjectPublicKeyInfo（RSA 公钥） */
function parseRsaPublicKey(pem) {
  const b64 = String(pem)
    .replace(/-----[^-]+-----/g, '')
    .replace(/\s+/g, '');
  const bin = atob(b64);
  const der = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) der[i] = bin.charCodeAt(i);

  const outer = readDer(der, 0);
  const alg = readDer(der, outer.start);
  const bitStr = readDer(der, alg.end);
  const seq = readDer(der, bitStr.start + 1); // BIT STRING 首字节为 unused bits
  const nTlv = readDer(der, seq.start);
  const eTlv = readDer(der, nTlv.end);
  let nBytes = der.subarray(nTlv.start, nTlv.end);
  if (nBytes[0] === 0) nBytes = nBytes.subarray(1);
  return {
    n: bytesToBigInt(nBytes),
    e: bytesToBigInt(der.subarray(eTlv.start, eTlv.end)),
    k: nBytes.length,
  };
}

const rsaKeyCache = new Map();

function getRsaKey(publicKey) {
  const pem = publicKey || PUBLIC_RSA_KEY;
  let info = rsaKeyCache.get(pem);
  if (!info) {
    info = parseRsaPublicKey(pem);
    rsaKeyCache.set(pem, info);
  }
  return info;
}

/**
 * RSA 加密（NO_PADDING，输入 0 填充到密钥字节长度）—— 用于 /user/detail、/login/token
 * @param {string | object} data
 * @param {string} [publicKey] PEM
 * @returns {string} hex
 */
export function cryptoRSAEncrypt(data, publicKey) {
  const text = typeof data === 'object' ? JSON.stringify(data) : String(data ?? '');
  const info = getRsaKey(publicKey);
  const bytes = encoder.encode(text);
  if (bytes.length > info.k) {
    throw new RangeError(`RSA 明文过长：${bytes.length} > ${info.k}`);
  }
  let m = 0n;
  for (let i = 0; i < info.k; i++) {
    m = (m << 8n) | BigInt(i < bytes.length ? bytes[i] : 0);
  }
  let r = 1n;
  let base = m % info.n;
  let exp = info.e;
  while (exp > 0n) {
    if (exp & 1n) r = (r * base) % info.n;
    base = (base * base) % info.n;
    exp >>= 1n;
  }
  return r.toString(16).padStart(info.k * 2, '0');
}
