// 自动补货模块离线验证
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tryReplenishTokens, MINT_ENDPOINT_KEY, MINT_SECRET_KEY, TOKEN_POOL_KEY } from '../src/mint.js';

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
