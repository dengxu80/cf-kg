// 企业微信 Webhook 推送模块离线验证
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  resolveWebhook,
  sendWecomMessage,
  formatDailyReport,
  formatTokenWarning,
  WECOM_WEBHOOK_KEY,
} from '../src/notify.js';

class MockKV {
  constructor(init = {}) { this.map = new Map(Object.entries(init)); }
  async get(k) { return this.map.has(k) ? this.map.get(k) : null; }
  async put(k, v) { this.map.set(k, String(v)); }
}

test('resolveWebhook：支持完整 URL / 纯 key / key= 前缀 / 空值', () => {
  assert.equal(resolveWebhook(''), '');
  assert.equal(resolveWebhook('bad'), '');
  assert.equal(
    resolveWebhook('693a91f6-7xxx-4bc4-97a0-0ec2sifa5aaa'),
    'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=693a91f6-7xxx-4bc4-97a0-0ec2sifa5aaa'
  );
  assert.equal(
    resolveWebhook('key=693a91f6-7xxx-4bc4-97a0-0ec2sifa5aaa'),
    'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=693a91f6-7xxx-4bc4-97a0-0ec2sifa5aaa'
  );
  const full = 'https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=abcdef123456';
  assert.equal(resolveWebhook(full), full);
});

test('sendWecomMessage：无 webhook 时静默跳过，不发起请求', async () => {
  const kv = new MockKV();
  let calls = 0;
  const orig = globalThis.fetch;
  globalThis.fetch = async () => { calls += 1; return new Response('{}'); };
  try {
    const r = await sendWecomMessage({}, kv, 'hello');
    assert.equal(r.skipped, true);
    assert.equal(calls, 0);
  } finally {
    globalThis.fetch = orig;
  }
});

test('sendWecomMessage：读取 KV webhook 并发送 markdown', async () => {
  const key = '693a91f6-7xxx-4bc4-97a0-0ec2sifa5aaa';
  const kv = new MockKV({ [WECOM_WEBHOOK_KEY]: key });
  let req = null;
  const orig = globalThis.fetch;
  globalThis.fetch = async (url, opt) => {
    req = { url, opt };
    return new Response(JSON.stringify({ errcode: 0, errmsg: 'ok' }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };
  try {
    const r = await sendWecomMessage({}, kv, formatDailyReport(['[网易云] 测试 成功', '[概念] 测试 成功'], '2026-12-28'));
    assert.equal(r.ok, true);
    assert.equal(req.url, `https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=${key}`);
    assert.equal(req.opt.method, 'POST');
    const body = JSON.parse(req.opt.body);
    assert.equal(body.msgtype, 'markdown');
    assert.ok(body.markdown.content.includes('2026-12-28'));
    assert.ok(body.markdown.content.includes('[网易云]'));
    assert.ok(body.markdown.content.includes('[概念]'));
  } finally {
    globalThis.fetch = orig;
  }
});

test('sendWecomMessage：企业微信返回错误码时不抛异常', async () => {
  const kv = new MockKV({ [WECOM_WEBHOOK_KEY]: '693a91f6-7xxx-4bc4-97a0-0ec2sifa5aaa' });
  const orig = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({ errcode: 93000, errmsg: 'invalid webhook url' }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });
  try {
    const r = await sendWecomMessage({}, kv, formatTokenWarning(5));
    assert.equal(r.ok, false);
    assert.equal(r.errcode, 93000);
  } finally {
    globalThis.fetch = orig;
  }
});

test('formatTokenWarning：包含余量与续 token 指引', () => {
  const s = formatTokenWarning(5);
  assert.ok(s.includes('5'));
  assert.ok(s.includes('netease_check_tokens'));
  assert.ok(s.includes('mint_token.py'));
});
