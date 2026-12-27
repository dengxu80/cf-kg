import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {
  weapiEncrypt,
  weapiPost,
  getCookieValue,
  normalizeCookie,
  buildCookieFromSetCookies,
  composeLoginCookie,
} from '../src/netease/weapi.js';

const PRESET_KEY = '0CoJUm6Qyw8W8jud';
const AES_IV = '0102030405060708';
const MODULUS_HEX =
  '00e0b509f6259df8642dbc35662901477df22677ec152b5ff68ace615bb7b725152b3ab17a876aea8a5aa76d2e417629ec4ee341f56135fccf695280104e0312ecbda92557c93870114af6c9d05c4f7f0c3685b7a46bee255932575cce10b424d813cfe4875d3e82047b97ddef52741d546b8e289dc6935b3ece0462db0a22b8e7';

function refAes(text, key) {
  const cipher = crypto.createCipheriv('aes-128-cbc', Buffer.from(key), Buffer.from(AES_IV));
  return Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]).toString('base64');
}

function refRsa(secret) {
  const reversed = secret.split('').reverse().join('');
  const m = BigInt('0x' + Buffer.from(reversed, 'utf8').toString('hex'));
  const n = BigInt('0x' + MODULUS_HEX);
  let result = 1n;
  let base = m % n;
  let exp = 0x10001n;
  while (exp > 0n) {
    if (exp & 1n) result = (result * base) % n;
    exp >>= 1n;
    base = (base * base) % n;
  }
  return result.toString(16).padStart(256, '0');
}

test('WEAPI 固定随机 key 与 Node 参考实现逐字节一致', async () => {
  const data = { type: '1', foo: 'bar' };
  const secret = 'TestSecret123456';
  const got = await weapiEncrypt(data, secret);

  let expectedParams = refAes(JSON.stringify(data), PRESET_KEY);
  expectedParams = refAes(expectedParams, secret);
  const expectedEncSecKey = refRsa(secret);

  assert.equal(got.params, expectedParams);
  assert.equal(got.encSecKey, expectedEncSecKey);
  assert.match(got.encSecKey, /^[0-9a-f]{256}$/);
});

test('weapi host 白名单：默认 music.163.com，允许 interface.music.163.com，拒绝其他主机', async () => {
  const calls = [];
  const origFetch = globalThis.fetch;
  try {
    globalThis.fetch = async (url, init = {}) => {
      calls.push({ url: String(url), headers: init.headers || {} });
      return { ok: true, status: 200, text: async () => '{"code":200}' };
    };
    await weapiPost('/weapi/pointmall/user/sign', { a: 1 }, 'MUSIC_U=x; __csrf=csrf1');
    await weapiPost('/weapi/middle/mall/balance', { currency: 'credit' }, 'MUSIC_U=x', {
      host: 'interface.music.163.com',
    });

    assert.equal(calls.length, 2);
    const u0 = new URL(calls[0].url);
    assert.equal(u0.hostname, 'music.163.com');
    assert.equal(u0.pathname, '/weapi/pointmall/user/sign');
    assert.equal(u0.searchParams.get('csrf_token'), 'csrf1');
    assert.equal(calls[0].headers.Origin, 'https://music.163.com');
    assert.equal(calls[0].headers.Referer, 'https://music.163.com/');

    const u1 = new URL(calls[1].url);
    assert.equal(u1.hostname, 'interface.music.163.com');
    assert.equal(u1.pathname, '/weapi/middle/mall/balance');
    assert.equal(calls[1].headers.Origin, 'https://music.163.com');
    assert.equal(calls[1].headers.Referer, 'https://music.163.com/');

    await assert.rejects(
      () => weapiPost('/weapi/x', {}, 'MUSIC_U=x', { host: 'evil.example.com' }),
      /unsupported weapi host/
    );
    assert.equal(calls.length, 2, '非法 host 不应发起 fetch');
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('Cookie 规范化与字段提取', () => {
  assert.equal(normalizeCookie('abc123'), 'MUSIC_U=abc123');
  assert.equal(normalizeCookie('Cookie: MUSIC_U=x; __csrf=y'), 'MUSIC_U=x; __csrf=y');
  assert.equal(normalizeCookie('MUSIC_U=x\r\n__csrf=y'), 'MUSIC_U=x; __csrf=y');
  assert.equal(getCookieValue('MUSIC_U=x; __csrf=y', '__csrf'), 'y');
  assert.equal(getCookieValue('MUSIC_U=x; __csrf=y', 'MUSIC_U'), 'x');
  assert.equal(getCookieValue('MUSIC_U=x', '__csrf'), '');
});

test('扫码登录 Cookie 提取：过滤属性、合并 Set-Cookie、处理删除标记', () => {
  const fromJson = composeLoginCookie(
    'MUSIC_U=abc; Max-Age=1296000; Path=/; Domain=.music.163.com; HttpOnly; __csrf=xyz; NMTID=nm;',
    []
  );
  assert.match(fromJson, /MUSIC_U=abc/);
  assert.match(fromJson, /__csrf=xyz/);
  assert.match(fromJson, /NMTID=nm/);
  assert.match(fromJson, /os=pc/);
  assert.ok(!/Max-Age|Path=|Domain=|HttpOnly/.test(fromJson));

  const fromHeaders = buildCookieFromSetCookies([
    'MUSIC_U=abc; Path=/; Max-Age=1296000',
    '__csrf=xyz; Path=/',
  ]);
  assert.match(fromHeaders, /MUSIC_U=abc/);
  assert.match(fromHeaders, /__csrf=xyz/);
  assert.match(fromHeaders, /os=pc/);

  const deleted = buildCookieFromSetCookies([
    'MUSIC_U=old; Path=/',
    'MUSIC_U=old; Path=/; Max-Age=0',
    '__csrf=keep; Path=/',
  ]);
  assert.ok(!deleted.includes('MUSIC_U='));
  assert.match(deleted, /__csrf=keep/);

  const merged = composeLoginCookie('MUSIC_U=from-json; Path=/', ['MUSIC_U=from-header; Path=/', 'NMTID=nm2']);
  assert.match(merged, /MUSIC_U=from-header/);
  assert.ok(!merged.includes('MUSIC_U=from-json'), 'Set-Cookie 应覆盖 JSON cookie 同名字段');
  assert.match(merged, /NMTID=nm2/);
});
