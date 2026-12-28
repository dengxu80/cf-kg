// 自动补货模块离线验证
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  warmMintEndpoint,
  fetchFreshTokens,
  tryReplenishTokens,
  mergeTokenPool,
  pushTokenPool,
  checkMintPushSecret,
  MINT_ENDPOINT_KEY,
  MINT_SECRET_KEY,
  MINT_PUSH_SECRET_KEY,
  TOKEN_POOL_KEY,
} from '../src/mint.js';

class MockKV {
  constructor(init = {}) { this.map = new Map(Object.entries(init)); }
  async get(k) { return this.map.has(k) ? this.map.get(k) : null; }
  async put(k, v) { this.map.set(k, String(v)); }
}

const tok = (c) => '9ca17ae2e6fbcda170e2e6eea3aa4881'.repeat(5) + c.repeat(12);

test('未配置 mint_endpoint 时静默跳过', async () => {
  const kv = new MockKV();
  const r = await tryReplenishTokens(kv);
  assert.equal(r.skipped, true);
  assert.equal(kv.map.has(TOKEN_POOL_KEY), false);
});

test('自动补货：带密钥请求并合并去重写回 KV 池', async () => {
  const old = tok('a');
  const fresh = tok('b');
  const kv = new MockKV({
    [MINT_ENDPOINT_KEY]: 'https://device.example/mint',
    [MINT_SECRET_KEY]: 's3cr3t',
    [TOKEN_POOL_KEY]: JSON.stringify([old]),
  });
  const orig = globalThis.fetch;
  let req = null;
  globalThis.fetch = async (url, opt) => {
    req = { url, opt };
    return new Response(JSON.stringify({ tokens: [old, fresh] }), {
      status: 200, headers: { 'content-type': 'application/json' },
    });
  };
  try {
    const r = await tryReplenishTokens(kv, { threshold: 5, target: 20 });
    assert.equal(r.ok, true);
    assert.equal(r.added, 2);
    assert.equal(r.total, 2);
    assert.equal(req.url, 'https://device.example/mint');
    assert.equal(req.opt.headers['x-mint-secret'], 's3cr3t');
    assert.equal(JSON.parse(req.opt.body).need, 15);
    assert.deepEqual(JSON.parse(await kv.get(TOKEN_POOL_KEY)), [old, fresh]);
  } finally {
    globalThis.fetch = orig;
  }
});

test('保活探活：未配置时跳过；配置后 GET /health', async () => {
  assert.equal(await warmMintEndpoint(new MockKV()), false);
  const kv = new MockKV({ [MINT_ENDPOINT_KEY]: 'https://mint.example/mint' });
  const orig = globalThis.fetch;
  let req = null;
  globalThis.fetch = async (url, opt) => {
    req = { url, opt };
    return new Response('{"ok":true}', { status: 200 });
  };
  try {
    assert.equal(await warmMintEndpoint(kv), true);
    assert.equal(req.url, 'https://mint.example/health');
    assert.equal(req.opt.method, 'GET');
  } finally {
    globalThis.fetch = orig;
  }
});

test('即时铸造：未配置时跳过；配置后请求 need=1 并过滤非 hex 值', async () => {
  const r0 = await fetchFreshTokens(new MockKV(), 1);
  assert.equal(r0.skipped, true);
  const kv = new MockKV({ [MINT_ENDPOINT_KEY]: 'https://mint.example/mint', [MINT_SECRET_KEY]: 'k' });
  const orig = globalThis.fetch;
  let req = null;
  globalThis.fetch = async (url, opt) => {
    req = { url, opt };
    return new Response(JSON.stringify({ tokens: ['not-hex', tok('c'), tok('c')] }), {
      status: 200, headers: { 'content-type': 'application/json' },
    });
  };
  try {
    const r = await fetchFreshTokens(kv, 1);
    assert.equal(r.ok, true);
    assert.deepEqual(r.tokens, [tok('c')]);
    assert.equal(req.opt.headers['x-mint-secret'], 'k');
    assert.equal(JSON.parse(req.opt.body).need, 1);
  } finally {
    globalThis.fetch = orig;
  }
});

test('预铸池合并：新 token 排前、去重、过滤非法值、超上限丢最旧', () => {
  const a = tok('a');
  const b = tok('b');
  const c = tok('c');
  const d = tok('d');
  assert.deepEqual(mergeTokenPool([a, b], [c, a, 'bad']), [c, a, b]);
  assert.deepEqual(mergeTokenPool([a, b, c], [d], 3), [d, a, b]);
  assert.deepEqual(mergeTokenPool('bad', [a]), [a]);
});

test('预铸池写入：Actions 推送后写入 KV，不覆盖已有有效池且新 token 在前', async () => {
  const old = tok('a');
  const fresh = tok('b');
  const kv = new MockKV({ [TOKEN_POOL_KEY]: JSON.stringify([old]) });
  const r = await pushTokenPool(kv, [fresh, old, 'not-hex', fresh]);
  assert.equal(r.ok, true);
  assert.equal(r.received, 2);
  assert.equal(r.total, 2);
  assert.deepEqual(JSON.parse(await kv.get(TOKEN_POOL_KEY)), [fresh, old]);
  const r2 = await pushTokenPool(kv, ['bad']);
  assert.equal(r2.ok, false);
});

test('预铸推送鉴权：未配置密钥关闭接口，错误密钥 401，正确密钥通过', async () => {
  assert.equal((await checkMintPushSecret(new MockKV(), 'x')).status, 503);
  const kv = new MockKV({ [MINT_PUSH_SECRET_KEY]: 'push-secret' });
  assert.equal((await checkMintPushSecret(kv, 'wrong')).status, 401);
  assert.equal((await checkMintPushSecret(kv, 'push-secret')).ok, true);
});

test('补货服务返回空/异常时不影响池', async () => {
  const old = tok('a');
  const kv = new MockKV({ [MINT_ENDPOINT_KEY]: 'https://device.example/mint', [TOKEN_POOL_KEY]: JSON.stringify([old]) });
  const orig = globalThis.fetch;
  globalThis.fetch = async () => new Response('bad', { status: 500 });
  try {
    const r = await tryReplenishTokens(kv);
    assert.equal(r.ok, false);
    assert.equal(r.status, 500);
    assert.deepEqual(JSON.parse(await kv.get(TOKEN_POOL_KEY)), [old]);
  } finally {
    globalThis.fetch = orig;
  }
});
