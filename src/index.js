// 酷狗自动领取 —— Cloudflare Workers 入口
//   概念版：/youth/* 概念 VIP（听歌 1 天 + 广告 8 次）
//   酷狗音乐：/mstc/musicsymbol/v1 豪华 VIP（5 档任务 + 5000 币兑换 1 天）
import { beijingDate } from './checkin.js';
import { ensureCoinDay, coinQuery } from './coin.js';
import {
  runTick,
  markPlan,
  markManualPlan,
  TICK_CRON,
  TICK_SUBREQ_LIMIT,
} from './scheduler.js';
import {
  getUsers,
  upsertUser,
  removeUser,
  getState,
  clearState,
  getCoinState,
} from './store.js';
import { qrKey, qrCheck, userDetail } from './kugou/endpoints.js';
import { cryptoMd5, cryptoAesEncrypt, cryptoAesDecrypt, cryptoRSAEncrypt } from './kugou/crypto.js';

const QR_TTL = 120; // 二维码有效期（秒）

// 定时任务（免费版最多 5 条 cron；每条调用 10ms CPU / 50 子请求）
// 3 条定点 cron 只写计划标记（0 子请求），真正执行由每 10 分钟偏移的 tick 以 ≤3 子请求/次推进
const CRON_CONCEPT = '10 17 * * *'; // 北京 01:10 —— 标记概念 VIP 计划
const CRON_SVIP = '20 17 * * *'; // 北京 01:20 —— 标记豪华 VIP + 金币批次 A 计划
const CRON_COIN = '40 18 * * *'; // 北京 02:40 —— 标记金币批次 B 计划
const CRON_TICK = TICK_CRON; // 1,11,21,31,41,51 * * * *（避开 10/20/40 分）

export default {
  /**
   * 定时任务 —— 按 cron 表达式分流
   */
  async scheduled(event, env, ctx) {
    const cron = event.cron;
    if (cron === CRON_SVIP) return ctx.waitUntil(markPlan(env, 'svip'));
    if (cron === CRON_COIN) return ctx.waitUntil(markPlan(env, 'coinb'));
    if (cron === CRON_CONCEPT) return ctx.waitUntil(markPlan(env, 'concept'));
    if (cron === CRON_TICK) return ctx.waitUntil(runTick(env));
    console.warn(`[cron] unknown expression ignored: ${cron}`);
  },

  /**
   * HTTP 路由
   */
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;
    const type = normalizeType(url.searchParams.get('type'));

    try {
      switch (path) {
        case '/':
          return html(await renderStatus(env));
        case '/login': {
          const { loginPage } = await import('./pages.js');
          return html(loginPage());
        }
        case '/api/qr':
          if (request.method !== 'POST') return json({ ok: false, error: 'method not allowed' }, 405);
          return handleQrGen(env, type);
        case '/api/qr/status':
          return handleQrStatus(request, env, type);
        case '/api/checkin':
          if (request.method !== 'POST') return json({ ok: false, error: 'method not allowed' }, 405);
          return handleManualCheckin(request, env, type);
        case '/api/state':
          return json({ state: await getState(env.KG_KV, type) });
        case '/api/accounts':
          if (request.method === 'GET') return handleAccountsList(env, type);
          if (request.method === 'DELETE') return handleAccountDelete(request, env, type);
          return json({ ok: false, error: 'method not allowed' }, 405);
        case '/api/svip/status':
          return handleSvipStatus(env);
        case '/api/coin/status':
          return handleCoinStatus(env);
        case '/probe':
          return json(await runProbe());
        default:
          return new Response('Not Found', { status: 404 });
      }
    } catch (e) {
      console.error('unhandled error:', e);
      return json({ ok: false, error: String(e?.message || e) }, 500);
    }
  },
};

/**
 * 豪华 VIP 的账号来源：
 *   1. 优先用「酷狗音乐」扫码的独立账号池
 *   2. 没有时回退到概念版账号池（同一个酷狗账号也能领，避免重复扫码）
 */
async function resolveListKind(env, kind) {
  if (kind !== 'std') return 'concept';
  const std = await getUsers(env.KG_KV, 'std');
  return std.length > 0 ? 'std' : 'concept';
}

/* ─────────────── 状态页 ─────────────── */

async function renderStatus(env) {
  const [conceptState, stdState, conceptAccounts, stdOwnAccounts, conceptUsers, stdUsers, conceptCoinState, stdCoinState] =
    await Promise.all([
      getState(env.KG_KV, 'concept'),
      getState(env.KG_KV, 'std'),
      buildAccounts(env, 'concept'),
      buildAccounts(env, 'std'),
      getUsers(env.KG_KV, 'concept'),
      getUsers(env.KG_KV, 'std'),
      getCoinState(env.KG_KV, 'concept'),
      getCoinState(env.KG_KV, 'std'),
    ]);
  // 没有「酷狗音乐」专用账号时，实际执行会回退到概念版账号池，页面也按回退展示
  const stdFallback = stdOwnAccounts.length === 0 && conceptAccounts.length > 0;
  const coinUsers = stdFallback ? conceptUsers : stdUsers;
  const coinState = stdFallback ? conceptCoinState : stdCoinState;
  const { statusPage } = await import('./pages.js');
  return statusPage({
    conceptState,
    stdState,
    conceptAccounts,
    stdAccounts: stdFallback ? conceptAccounts : stdOwnAccounts,
    stdFallback,
    coinRows: buildCoinRows(coinUsers, coinState),
    coinState,
  });
}

/** 金币面板的一行（只输出脱敏昵称，不暴露 userid） */
function buildCoinRows(users, coinState) {
  return users.map((u) => {
    const st = coinState?.users?.[String(u.userid)] || {};
    const ex = st.exchange || {};
    return {
      nickname: u.nickname ? maskDisplayName(u.nickname) : maskIdentifier(u.userid),
      coins: Number(st.coins || 0),
      balance: st.balance == null ? null : Number(st.balance),
      days: Number(ex.days || 0),
      chest: Number(st.chest || 0),
      meals: Array.isArray(st.meals) ? st.meals.length : 0,
      order: (ex.orders || []).slice(-1)[0] || '',
    };
  });
}

/* ─────────────── 扫码登录 ─────────────── */

async function handleQrGen(env, type) {
  try {
    const res = await qrKey();
    const key = res.body?.data?.qrcode;
    if (!key) {
      return json({ ok: false, error: `获取二维码失败: ${JSON.stringify(res.body)?.slice(0, 300)}` });
    }
    // 生成 SVG（服务端渲染，浏览器直接展示）
    const svg = await renderQrSvg(`https://h5.kugou.com/apps/loginQRCode/html/index.html?qrcode=${key}`);
    // 存 2 分钟，并记录二维码归属的账号池（防止两类扫码串号）
    await env.KG_KV.put(`qr:${key}`, JSON.stringify({ created: Date.now(), type }), {
      expirationTtl: QR_TTL,
    });
    return json({ ok: true, key, svg, type });
  } catch (e) {
    return json({ ok: false, error: String(e?.body?.msg || e?.message || e) });
  }
}

async function handleQrStatus(request, env, type) {
  const url = new URL(request.url);
  const key = url.searchParams.get('key');
  if (!key) return json({ status: -1, error: 'missing key' });

  const rec = await env.KG_KV.get(`qr:${key}`);
  if (!rec) return json({ status: 0 }); // 过期或不存在

  try {
    const meta = JSON.parse(rec);
    if (meta?.type && meta.type !== type) {
      return json({ status: -1, error: '二维码类型不匹配，请重新生成' });
    }
  } catch {
    /* 旧数据忽略 */
  }

  try {
    const res = await qrCheck(key);
    const data = res.body?.data || {};
    const status = Number(data.status ?? 1);
    if (status === 4) {
      const userid = data.userid;
      const token = data.token;
      if (userid && token) {
        // 扫码响应里已带昵称（标准版登录），没有时再查一次详情
        let nickname = String(data.nickname || '').trim();
        if (!nickname) {
          try {
            const detail = await userDetail({ userid, token });
            nickname = detail?.body?.data?.nickname || '';
          } catch {
            /* 忽略 */
          }
        }
        await upsertUser(env.KG_KV, { userid, token, nickname }, type);
        await env.KG_KV.delete(`qr:${key}`); // 一次性
        return json({ status: 4, nickname, type });
      }
      return json({ status: -1, error: '登录成功但缺少 token' });
    }
    return json({ status });
  } catch (e) {
    return json({ status: -1, error: String(e?.body?.msg || e?.message || e) });
  }
}

/** 二维码 SVG 渲染（动态 import qrcode 包，见 qr-render.js） */
async function renderQrSvg(text) {
  const { toSvg } = await import('./qr-render.js');
  return toSvg(text);
}

/* ─────────────── 账号管理 ─────────────── */

/**
 * 账号的不透明标识：md5(userid) 前 8 位。
 * 页面只拿到它，真实 userid 与 token 永不出现在前端。
 */
function opaqueId(userid) {
  return cryptoMd5(`kg:${userid}`).slice(0, 8);
}

/** 账号列表（脱敏，绝不返回 token） */
async function buildAccounts(env, kind) {
  const users = await getUsers(env.KG_KV, kind);
  const state = await getState(env.KG_KV, kind);

  // 从最近一次执行结果里补状态，方便一眼看到各号情况
  const byNickname = new Map();
  for (const r of state?.results || []) {
    if (r.nickname) byNickname.set(r.nickname, r);
  }

  return users.map((u) => {
    const maskedNickname = u.nickname ? maskDisplayName(u.nickname) : '';
    const r = maskedNickname ? byNickname.get(maskedNickname) : null;
    return {
      id: opaqueId(u.userid),
      nickname: maskedNickname || maskIdentifier(u.userid),
      addedAt: u.addedAt || null,
      vipExpiry: r?.vipExpiry || '',
      lastStatus: r?.status || '',
      svipOrder: r?.orderNo || '',
      svipProgress: kind === 'std' && r ? `${r.done || 0}/${r.max || 5}` : '',
    };
  });
}

/** 账号列表 API */
async function handleAccountsList(env, type) {
  const accounts = await buildAccounts(env, type);
  return json({ ok: true, type, count: accounts.length, accounts });
}

/** 删除账号 */
async function handleAccountDelete(request, env, type) {
  let body = {};
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: '请求体必须是 JSON' }, 400);
  }

  const id = String(body.id || '').trim();
  if (!id) return json({ ok: false, error: '缺少 id' }, 400);

  const users = await getUsers(env.KG_KV, type);
  // 用同样的哈希比对，前端无法反推真实 userid
  const target = users.find((u) => opaqueId(u.userid) === id);
  if (!target) return json({ ok: false, error: '账号不存在（可能已删除）' }, 404);

  await removeUser(env.KG_KV, target.userid, type);

  // 全删光时一并清掉历史状态，避免状态页残留已删账号的信息
  const remaining = (await getUsers(env.KG_KV, type)).length;
  if (remaining === 0) await clearState(env.KG_KV, type);

  console.log(`account deleted [${type}]: ${maskIdentifier(target.userid)}, remaining=${remaining}`);
  return json({ ok: true, type, remaining });
}

function maskDisplayName(name) {
  const s = String(name ?? '');
  if (s.length === 0) return '';
  if (s.length === 1) return `${s[0]}********`;
  if (s.length === 2) return `${s[0]}********${s[1]}`;
  return `${s.slice(0, 3)}***${s.slice(-2)}`;
}

function maskIdentifier(value) {
  const s = String(value ?? '');
  if (s.length === 0) return '';
  if (s.length <= 2) return '*'.repeat(s.length);
  if (s.length <= 6) return `${s[0]}***${s[s.length - 1]}`;
  return `${s.slice(0, 3)}***${s.slice(-2)}`;
}

/* ─────────────── 只读：豪华 VIP 状态 ─────────────── */

async function handleSvipStatus(env) {
  const { svipQuery } = await import('./svip.js');
  const listKind = await resolveListKind(env, 'std');
  const users = await getUsers(env.KG_KV, listKind);
  const results = [];

  for (const u of users) {
    const row = {
      nickname: u.nickname ? maskDisplayName(u.nickname) : maskIdentifier(u.userid),
      source: listKind,
      ok: false,
      eligible: false,
      done: 0,
      max: 5,
      unitCoins: 1000,
      exchangeStatus: 0,
      orderNo: '',
      needCoins: 0,
      canExchange: false,
      error: '',
    };
    try {
      const { info, detail, errcode, raw } = await svipQuery(u);
      row.ok = info.ok;
      row.eligible = info.eligible;
      row.done = info.done;
      row.max = info.max;
      row.unitCoins = info.unitCoins;
      row.exchangeStatus = info.exchangeStatus;
      row.orderNo = info.orderNo;
      row.error = info.ok ? '' : raw?.error || `errcode ${errcode}`;
      if (detail) {
        row.needCoins = detail.coins;
        row.canExchange = detail.canExchange;
      }
    } catch (e) {
      row.error = e?.body?.msg || e?.message || String(e);
    }
    results.push(row);
  }

  return json({ ok: true, source: listKind, count: results.length, results });
}

/* ─────────────── 只读：金币余额 / 今日进度 ─────────────── */

async function handleCoinStatus(env) {
  const listKind = await resolveListKind(env, 'std');
  const users = await getUsers(env.KG_KV, listKind);
  const date = beijingDate();
  const state = ensureCoinDay(await getCoinState(env.KG_KV, listKind), date);
  const results = [];

  for (const u of users) {
    try {
      results.push(await coinQuery(u, state));
    } catch (e) {
      results.push({
        nickname: u.nickname ? maskDisplayName(u.nickname) : maskIdentifier(u.userid),
        ok: false,
        error: e?.body?.msg || e?.message || String(e),
      });
    }
  }

  return json({ ok: true, source: listKind, date, count: results.length, results });
}

/* ─────────────── 手动执行（流式输出） ─────────────── */

async function handleManualCheckin(request, env, type) {
  const listKind = await resolveListKind(env, type);
  const users = await getUsers(env.KG_KV, listKind);
  if (users.length === 0) {
    return json({ ok: false, error: '未配置账号，请先扫码登录' }, 400);
  }

  // 流式返回日志，保持连接（HTTP 请求无墙钟限制）
  const { readable, writable } = new TransformStream();
  const writer = writable.getWriter();
  const encoder = new TextEncoder();
  const write = (s) => writer.write(encoder.encode(s));

  const task = async () => {
    try {
      // 手动触发也走队列：只标记计划并立刻推进一个 tick（≤3 子请求），其余步骤由定时 tick 续跑
      const plan = await markManualPlan(env, type);
      write(
        `[手动] 已加入队列：${
          plan.type === 'std' ? '豪华 VIP + 金币批次 A' : '概念版签到'
        }（${plan.date}）\n`
      );
      const res = await runTick(env, {
        date: plan.date,
        manual: plan,
        budget: TICK_SUBREQ_LIMIT,
        onLog: (m) => write(`${m}\n`),
      });
      write(
        `\n本次已推进 ${res.used} 个子请求；剩余步骤由每 10 分钟定时任务继续，稍后刷新状态页查看结果。\n`
      );
    } catch (e) {
      try {
        write(`异常中止: ${e?.message || e}\n`);
      } catch {
        /* 流已关闭 */
      }
    } finally {
      try {
        await writer.close();
      } catch {
        /* 已关闭 */
      }
    }
  };
  task(); // 不 await，立即返回流

  return new Response(readable, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

/* ─────────────── crypto 探针 ─────────────── */

async function runProbe() {
  const out = { ok: true, tests: {} };
  try {
    const h = cryptoMd5('1234567890');
    out.tests.md5 = h === 'e807f1fcf82d132f9bb018ca6738a19f' ? 'ok' : `fail: ${h}`;
    if (out.tests.md5 !== 'ok') out.ok = false;
  } catch (e) {
    out.tests.md5 = `error: ${e.message}`;
    out.ok = false;
  }
  try {
    const enc = await cryptoAesEncrypt('hello kg', { key: 'c24f74ca2820225badc01946dba4fdf7', iv: 'adc01946dba4fdf7' });
    const dec = await cryptoAesDecrypt(enc, 'c24f74ca2820225badc01946dba4fdf7', 'adc01946dba4fdf7');
    out.tests.aes = dec === 'hello kg' ? 'ok' : `fail: ${dec}`;
    if (out.tests.aes !== 'ok') out.ok = false;
  } catch (e) {
    out.tests.aes = `error: ${e.message}`;
    out.ok = false;
  }
  try {
    const pk = cryptoRSAEncrypt({ token: 'abc', clienttime: 1700000000 });
    out.tests.rsa = /^[0-9a-f]{256}$/.test(pk) ? 'ok' : `fail: len=${pk.length}`;
    if (out.tests.rsa !== 'ok') out.ok = false;
  } catch (e) {
    out.tests.rsa = `error: ${e.message}`;
    out.ok = false;
  }
  out.date = beijingDate();
  return out;
}

/* ─────────────── 工具 ─────────────── */

function normalizeType(raw) {
  const v = String(raw || '').toLowerCase();
  if (v === 'std' || v === 'svip' || v === 'music') return 'std';
  return 'concept';
}

function html(body) {
  return new Response(body, {
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
  });
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });
}
