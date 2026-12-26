// 金币任务编排
//
// 每日目标：把可自动化的金币任务刷满（约 2 万币），再用金币兑换 2 天豪华 VIP，
// 剩余金币留在账户里攒着。
//
// 免费版 Workers 有限制：每次调用 10ms CPU、最多 50 个外部子请求、KV 每天 1000 次写。
// 因此由 src/scheduler.js 持久化队列推进，每次 tick 只推进 ≤3 个子请求：
//   概念版签到（听歌 / 广告×8）、豪华 VIP（5 档任务 + 兑换）、金币批次 A/B、
//   宝箱 1105（按 next_award_time 到点领）、餐补 1108（每小时查一次）、兑换补齐。
//
// 所有进度写进 KV（queue / coin_state / coin_state_std），当天已领过的任务不再重复请求，
// 既省子请求又避免无谓的风控。
import { beijingDate } from './checkin.js';
import { deriveDevice } from './kugou/svip.js';
import {
  coinSubmit,
  coinSignon,
  coinLotteryExchange,
  coinTaskInfo,
  coinUserInfo,
  coinGiftDetail,
  coinExcharge,
  parseCoinSubmit,
  parseCoinSignon,
  parseCoinAccount,
  parseCoinTaskInfo,
  parseCoinGift,
  parseCoinExchange,
} from './kugou/coin.js';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));
const sleep = (min, max) => delay(min + Math.random() * Math.max(0, max - min));

/* ─────────────── 任务表（写死，避免每次拉几百 KB 的 /system/infos） ─────────────── */

// 任务 id → 展示名
export const COIN_TASK_NAMES = {
  6: '分享歌曲',
  9: '看视频领奖励',
  21: '浏览歌单',
  23: '浏览歌曲',
  28: '浏览任务',
  29: '浏览任务',
  31: '浏览任务',
  35: '浏览任务',
  36: '浏览任务',
  37: '浏览任务',
  45: '应用推广奖励',
  1105: '宝箱领金币',
  1107: '抽奖活动',
  1108: '吃饭补贴',
  1109: '新人专属任务',
  1139: '金币中心奖励',
  1160: '天天看广告',
  1175: '会员每日领大额金币',
  1192: '浏览任务',
  1198: '浏览任务',
  2176: '浏览任务',
  2192: '浏览任务',
  2193: '浏览任务',
  2238: '免费领1天豪华VIP',
};

// 批次 A（北京 01:20，紧跟豪华 VIP 任务之后）
const BATCH_A = [
  { id: 9, max: 24, gap: [1500, 3000] }, // 单次 100~999，日上限 24 次
  { id: 1109, max: 5, gap: [1200, 2500] }, // 新人一次性，400/次
];

// 批次 B（北京 02:40）
// 注意预算：本批无其它流程占用，46 - 8（兑换预留）= 38 个提交，
// 所以 45/1107 各收一点，保证末尾 13 个浏览任务都能跑到。
const BATCH_B = [
  { id: 45, max: 10, gap: [1500, 3000] }, // 100,100,50,50,30... 递减
  { id: 1107, max: 5, gap: [1500, 2800], lottery: true }, // 先换抽奖次数再抽
  { id: 1139, max: 2, gap: [1500, 2500] },
  { id: 1175, max: 1, gap: [1500, 2500] }, // 需 VIP，2000/天
  { id: 1160, max: 1, gap: [1200, 2200] },
  { id: 6, max: 1 },
  { id: 21, max: 1 },
  { id: 23, max: 1 },
  { id: 28, max: 1 },
  { id: 29, max: 1 },
  { id: 31, max: 1 },
  { id: 35, max: 1 },
  { id: 36, max: 1 },
  { id: 37, max: 1 },
  { id: 1192, max: 1 },
  { id: 1198, max: 1 },
  { id: 2176, max: 1 },
  { id: 2192, max: 1 },
  { id: 2193, max: 1 },
];

// 餐补（1108）不按本地小时数过滤：服务端 state=0 就是当前可领，2 是未到时段，
// 直接信服务端，避免时区/时段边界判断出错（调度器每小时查一次 info）。

// 兑换阶梯：按「每天成本」从低到高，够 2 天就停
export const EXCHANGE_LADDER = [
  { id: 3518, coins: 5000, days: 1, name: '1天豪华VIP（周限1次）' },
  { id: 3422, coins: 10000, days: 1, name: '活动1天豪华VIP（日限1次）' },
  { id: 3458, coins: 10000, days: 1, name: '1天豪华VIP_免模' },
  { id: 3408, coins: 10000, days: 1, name: '1天豪华VIP（补签）' },
];

/* ─────────────── 工具 ─────────────── */

function maskIdentifier(value) {
  const s = String(value ?? '');
  if (s.length === 0) return '';
  if (s.length <= 2) return '*'.repeat(s.length);
  if (s.length <= 6) return `${s[0]}***${s[s.length - 1]}`;
  return `${s.slice(0, 3)}***${s.slice(-2)}`;
}

function maskDisplayName(name) {
  const s = String(name ?? '');
  if (s.length === 0) return '';
  if (s.length === 1) return `${s[0]}********`;
  if (s.length === 2) return `${s[0]}********${s[1]}`;
  return `${s.slice(0, 3)}***${s.slice(-2)}`;
}

function displayName(user) {
  return user.nickname ? maskDisplayName(user.nickname) : maskIdentifier(user.userid);
}

/** 北京时间的小时（0-23） */
export function beijingHour() {
  return new Date(Date.now() + 8 * 60 * 60 * 1000).getUTCHours();
}

/** 子请求预算：免费版每次调用 50 个，留 4 个余量 */
export function makeBudget(max = 46) {
  return {
    max,
    used: 0,
    get left() {
      return Math.max(0, this.max - this.used);
    },
    take(n = 1) {
      if (this.used + n > this.max) return false;
      this.used += n;
      return true;
    },
  };
}

/* ─────────────── 当日进度（KV 里的一份 JSON） ─────────────── */

export function newCoinState(date = beijingDate()) {
  return { date, users: {} };
}

/** 跨天自动重置 */
export function ensureCoinDay(state, date = beijingDate()) {
  if (!state || state.date !== date) return newCoinState(date);
  if (!state.users) state.users = {};
  return state;
}

function userState(state, userid) {
  const key = String(userid);
  if (!state.users[key]) {
    state.users[key] = {
      signon: 0,
      counts: {},
      dead: {},
      chest: 0,
      meals: [],
      exchange: { days: 0, orders: [] },
    };
  }
  const st = state.users[key];
  if (!st.counts) st.counts = {};
  if (!st.dead) st.dead = {};
  if (!st.meals) st.meals = [];
  if (!st.exchange) st.exchange = { days: 0, orders: [] };
  const ex = st.exchange;
  if (!ex.used) ex.used = {};
  if (!ex.orders) ex.orders = [];
  if (ex.pass === undefined) ex.pass = '';
  if (ex.pick === undefined) ex.pick = null;
  if (ex.blocked === undefined) ex.blocked = '';
  if (ex.balance === undefined) ex.balance = null;
  if (ex.attempt === undefined) ex.attempt = 0;
  if (ex.coinMark === undefined) ex.coinMark = 0;
  if (ex.retryAt === undefined) ex.retryAt = 0;
  if (ex.need === undefined) ex.need = 0;
  if (ex.coinDays === undefined) ex.coinDays = 0;
  if (ex.spent === undefined) ex.spent = 0;
  return st;
}

/** 取某个 userid 的当日进度对象（供调度器使用） */
export function getUserState(state, userid) {
  return userState(state, userid);
}

/* ─────────────── 刷币 ─────────────── */

/**
 * 按批次刷金币
 * @param {Array} users
 * @param {(msg: string) => void} log
 * @param {{batch?: 'a'|'b', state: object, date?: string, budget?: object}} opts
 */
// 这些错误码代表「今天到此为止」，标记后不再请求；其它错误只停本轮，下一轮重试
const TERMINAL_CODES = new Set([50003, 50028, 50048, 50053, 50054, 11005]);

export async function runCoinFarm(users, log = () => {}, opts = {}) {
  const date = opts.date || beijingDate();
  const state = ensureCoinDay(opts.state, date);
  const budget = opts.budget || makeBudget(46);
  const reserve = Number(opts.reserve || 0); // 给后面的流程预留的子请求
  const batch = opts.batch === 'b' ? 'b' : 'a';
  const plan = batch === 'a' ? BATCH_A : BATCH_B;
  const noDelay = opts.noDelay === true; // 调度器每分钟只推进一格，间隔已足够
  const summary = { date, batch, coins: 0, accounts: [], skipped: 0, used: 0, done: false };

  for (const user of users) {
    const nick = displayName(user);
    const device = deriveDevice(user);
    const st = userState(state, user.userid);
    let coins = 0;

    try {
      // 金币签到（每天一次，连续 7 天递增）；失败也记一次，避免每分钟无限重试
      if (batch === 'a' && !st.signon && !st.signonTried) {
        if (budget.left < 1 + reserve) break;
        budget.take();
        try {
          const r = parseCoinSignon(await coinSignon(user, device, date.replace(/-/g, '')));
          st.signonTried = 1;
          if (r.ok && r.coins > 0) {
            st.signon = r.coins;
            coins += r.coins;
            log(`[金币] ${nick} 签到 +${r.coins}`);
          } else {
            log(`[金币] ${nick} 签到未成功：${r.error || `errcode ${r.errcode}`}`);
          }
        } catch (e) {
          st.signonTried = 1;
          log(`[金币] ${nick} 签到异常：${e?.message || e}`);
        }
        if (!noDelay && budget.left >= 1 + reserve) await sleep(800, 1600);
      }

      for (const task of plan) {
        if (budget.left < 1 + reserve) break;
        const name = COIN_TASK_NAMES[task.id] || `任务${task.id}`;
        if (st.dead[task.id]) continue;
        const limit = task.max || 1;
        let got = Number(st.counts[task.id] || 0);
        if (got >= limit) continue;

        try {
          while (got < limit) {
            if (budget.left < 1 + reserve) break;
            // 抽奖类（1107）：先看广告换 1 次抽奖机会，再提交任务；两步可跨分钟完成
            if (task.lottery && !st.lotteryReady?.[task.id]) {
              budget.take();
              const ex = await coinLotteryExchange(user, device);
              if (!ex || Number(ex.status) !== 1) {
                st.dead[task.id] = 1;
                log(`[金币] ${nick} ${name} 换抽奖次数失败，跳过`);
                break;
              }
              if (!st.lotteryReady) st.lotteryReady = {};
              st.lotteryReady[task.id] = 1;
              if (budget.left < 1 + reserve) break;
            }
            if (!noDelay && !task.lottery) await sleep(...(task.gap || [1200, 2400]));
            budget.take();
            const r = parseCoinSubmit(await coinSubmit(user, device, task.id));
            if (r.ok && r.coins > 0) {
              got += 1;
              st.counts[task.id] = got;
              if (st.lotteryReady) st.lotteryReady[task.id] = 0;
              if (st.fails) st.fails[task.id] = 0;
              coins += r.coins;
              log(`[金币] ${nick} ${name} +${r.coins}（${got}/${limit}）`);
            } else {
              if (st.lotteryReady) st.lotteryReady[task.id] = 0;
              const fails = Number(st.fails?.[task.id] || 0) + 1;
              if (!st.fails) st.fails = {};
              st.fails[task.id] = fails;
              if (TERMINAL_CODES.has(r.errcode) || fails >= 3) st.dead[task.id] = 1;
              log(`[金币] ${nick} ${name} 停止：${r.error || `errcode ${r.errcode}`}`);
              break;
            }
          }
        } catch (e) {
          if (st.lotteryReady) st.lotteryReady[task.id] = 0;
          const fails = Number(st.fails?.[task.id] || 0) + 1;
          if (!st.fails) st.fails = {};
          st.fails[task.id] = fails;
          if (fails >= 3) st.dead[task.id] = 1;
          log(`[金币] ${nick} ${name} 异常：${e?.message || e}`);
          break;
        }
      }
    } catch (e) {
      log(`[金币] ${nick} 本轮异常：${e?.message || e}`);
    }

    summary.accounts.push({ nickname: nick, coins });
    st.coins = Number(st.coins || 0) + coins;
    summary.coins += coins;
  }

  summary.used = budget.used;
  // 全部任务都达到上限（或已标记不可再做）才算本批完成
  summary.done = users.every((user) => {
    const st = state.users[String(user.userid)] || {};
    if (batch === 'a' && !st.signon && !st.signonTried) return false;
    for (const task of plan) {
      const limit = task.max || 1;
      if (!st.dead?.[task.id] && Number(st.counts?.[task.id] || 0) < limit) return false;
    }
    return true;
  });

  return summary;
}

/* ─────────────── 宝箱 + 餐补（调度器每 tick 按到期推进） ─────────────── */

const CHEST_RETRY_MS = 10 * 60 * 1000; // 没有 next_award_time 时多久回查一次 info
const MEAL_POLL_MS = 60 * 60 * 1000; // 餐补：每小时查一次 info（4 次领取 + 少量空查）
const MEAL_RETRY_MS = 10 * 60 * 1000;
const CHEST_DAILY_MAX = 50;
const MEAL_MAX = 4;
// 与旧实现 `now + 20 >= next_award_time` 对齐：允许比服务端冷却时间早 20 秒提交，
// 这样固定 :01/:11 的 tick 不会因为差几秒而错过整轮（否则会退化成 20 分钟才领一次）
const CHEST_MARGIN_MS = -20 * 1000;
// 定时 tick 固定每 10 分钟整点分钟触发，冷却/重试时间留 1 分钟余量，保证下一个 tick 能命中
const RETRY_GUARD_MS = 60 * 1000;
const retryAt = (nowMs, intervalMs) => nowMs + Math.max(0, intervalMs - RETRY_GUARD_MS);

/** 服务端时间戳兼容秒/毫秒 */
function serverTimeMs(value) {
  const n = Number(value || 0);
  if (!n) return 0;
  return n > 1e12 ? n : n * 1000;
}

/**
 * 宝箱 1105 / 餐补 1108
 * 定时队列每次只给 1~2 个子请求预算：宝箱按服务端 next_award_time 排点，到点直接 submit；
 * 餐补每小时查一次 info；状态里记录 chestNextAt / chestDue / mealNextAt / pendingMealId。
 * opts.part: 'both'（默认，兼容旧调用）| 'chest' | 'meal'
 */
export async function runChest(users, log = () => {}, opts = {}) {
  const date = opts.date || beijingDate();
  const state = ensureCoinDay(opts.state, date);
  const budget = opts.budget || makeBudget(12);
  const nowMs = Date.now();
  const part = opts.part === 'chest' || opts.part === 'meal' ? opts.part : 'both';
  const reserve = Number(opts.reserve || 0);
  const list = Array.isArray(users) ? users : [];
  const start = Math.max(0, Number(opts.startIndex || 0) || 0);
  const summary = {
    date,
    chest: 0,
    meals: 0,
    processed: 0,
    nextIndex: start,
    roundDone: true,
    used: 0,
    changed: false,
  };
  if (start >= list.length) {
    summary.nextIndex = 0;
    return summary;
  }

  /** 统一处理 1105 提交响应 */
  function applyChestSubmit(st, nick, r, atMs) {
    st.chestDue = 0;
    st.chestNextAt = retryAt(atMs, CHEST_RETRY_MS);
    summary.changed = true;
    const nextMs = serverTimeMs(r.nextAwardTime);
    if (r.ok && r.coins > 0) {
      st.chest = Number(st.chest || 0) + 1;
      st.coins = Number(st.coins || 0) + r.coins;
      summary.chest += r.coins;
      log(`[宝箱] ${nick} +${r.coins}（今日第 ${st.chest} 次）`);
      if ((r.max && r.done >= r.max) || st.chest >= CHEST_DAILY_MAX) {
        st.chestExhausted = 1;
        return;
      }
      // 响应里带下次可领时间：到点直接 submit；没带就按 10 分钟冷却直接再试（失败 50028 再回查）
      if (nextMs > atMs) {
        st.chestNextAt = nextMs + CHEST_MARGIN_MS;
        st.chestDue = 1;
      } else {
        st.chestDue = 1;
      }
    } else if (r.errcode === 50028) {
      // 还没到冷却：有服务端时间就排点直领，否则 10 分钟后回查 info
      if (nextMs > atMs) {
        st.chestNextAt = nextMs + CHEST_MARGIN_MS;
        st.chestDue = 1;
      }
    } else {
      log(`[宝箱] ${nick} 领取失败：${r.error || `errcode ${r.errcode}`}`);
      if (TERMINAL_CODES.has(r.errcode)) st.chestExhausted = 1;
    }
  }

  /** 统一处理 1108 提交响应 */
  function applyMealSubmit(st, nick, mealId, mealName, r, atMs) {
    st.pendingMealId = null;
    st.pendingMealName = '';
    summary.changed = true;
    if (r.ok && r.coins > 0) {
      if (!st.meals.includes(Number(mealId))) st.meals.push(Number(mealId));
      st.coins = Number(st.coins || 0) + r.coins;
      summary.meals += r.coins;
      log(`[餐补] ${nick} ${mealName || mealId} +${r.coins}`);
      if (st.meals.length >= MEAL_MAX) st.mealExhausted = 1;
      st.mealNextAt = retryAt(atMs, MEAL_POLL_MS);
    } else {
      log(`[餐补] ${nick} ${mealName || mealId} 未领取：${r.error || `errcode ${r.errcode}`}`);
      if (r.errcode === 11005) {
        st.mealExhausted = 1;
        st.mealNextAt = retryAt(atMs, MEAL_POLL_MS);
      } else {
        // 失败不整天放弃：10 分钟后重新查 info 再决策（次数上限/临时错误都不会漏掉后续餐补）
        st.mealNextAt = retryAt(atMs, MEAL_RETRY_MS);
      }
    }
  }

  let idx = start;
  while (idx < list.length && budget.left >= 1 + reserve) {
    const user = list[idx];
    const nick = displayName(user);
    const device = deriveDevice(user);
    const st = userState(state, user.userid);

    try {
      if (part !== 'meal' && !st.chestExhausted && Number(st.chest || 0) < CHEST_DAILY_MAX) {
        // 1105 宝箱：5~20 分钟一次，日上限 50；到点后直接提交，冷却期间不查 info
        const chestNext = Number(st.chestNextAt || 0);
        if (st.chestDue) {
          if (nowMs >= chestNext && budget.left >= 1 + reserve) {
            budget.take();
            const r = parseCoinSubmit(await coinSubmit(user, device, 1105));
            applyChestSubmit(st, nick, r, Date.now());
          }
        } else if (nowMs >= chestNext) {
          if (budget.left >= 1 + reserve) {
            budget.take();
            const at = Date.now();
            const info = parseCoinTaskInfo(await coinTaskInfo(user, device, 1105));
            st.chestNextAt = retryAt(at, CHEST_RETRY_MS);
            summary.changed = true;
            if (!info.ok) {
              if (info.errcode === 11005) st.chestExhausted = 1;
            } else {
              const s = info.state || {};
              const done = Number(s.done_count || 0);
              const max = Number(s.max_done_count || 50);
              const nextMs = serverTimeMs(s.next_award_time);
              if (done >= max) {
                st.chestExhausted = 1;
              } else if (nextMs > at + 20000) {
                // 已知下次可领时间：排到那个点直接 submit
                st.chestNextAt = nextMs + CHEST_MARGIN_MS;
                st.chestDue = 1;
              } else if (budget.left >= 1 + reserve) {
                budget.take();
                const r = parseCoinSubmit(await coinSubmit(user, device, 1105));
                applyChestSubmit(st, nick, r, Date.now());
              } else {
                // 预算不够提交：记下到点，下次直接提交不再查 info
                st.chestDue = 1;
                st.chestNextAt = at;
              }
            }
          }
        }
      }

      if (
        part !== 'chest' &&
        budget.left >= 1 + reserve &&
        !st.mealExhausted &&
        st.meals.length < MEAL_MAX
      ) {
        // 1108 餐补：4 个时段各 100 币，服务端 state=0 即可领；每小时查一次
        if (st.pendingMealId) {
          const mealId = st.pendingMealId;
          const mealName = st.pendingMealName || String(mealId);
          budget.take();
          const r = parseCoinSubmit(await coinSubmit(user, device, 1108, { mealId }));
          applyMealSubmit(st, nick, mealId, mealName, r, Date.now());
        } else if (nowMs >= Number(st.mealNextAt || 0)) {
          budget.take();
          const at = Date.now();
          const info = parseCoinTaskInfo(await coinTaskInfo(user, device, 1108));
          st.mealNextAt = retryAt(at, MEAL_POLL_MS);
          summary.changed = true;
          if (!info.ok) {
            if (info.errcode === 11005) st.mealExhausted = 1;
            else st.mealNextAt = retryAt(at, MEAL_RETRY_MS);
          } else {
            const meals = Array.isArray(info.state?.meals) ? info.state.meals : [];
            const target = meals.find(
              (m) => Number(m.state) === 0 && !st.meals.includes(Number(m.id))
            );
            if (target) {
              if (budget.left >= 1 + reserve) {
                budget.take();
                const r = parseCoinSubmit(await coinSubmit(user, device, 1108, { mealId: target.id }));
                applyMealSubmit(st, nick, target.id, target.name || target.id, r, Date.now());
              } else {
                st.pendingMealId = Number(target.id);
                st.pendingMealName = target.name || String(target.id);
                st.mealNextAt = at;
              }
            } else if (st.meals.length >= MEAL_MAX) {
              st.mealExhausted = 1;
            }
          }
        }
      }
    } catch (e) {
      log(`[宝箱/餐补] ${nick} 异常：${e?.message || e}`);
      if (part !== 'meal') {
        st.chestNextAt = retryAt(Date.now(), CHEST_RETRY_MS);
        st.chestDue = 0;
      }
      if (part !== 'chest') st.mealNextAt = retryAt(Date.now(), MEAL_RETRY_MS);
      summary.changed = true;
    }

    summary.processed += 1;
    idx += 1;
  }

  summary.used = budget.used;
  summary.nextIndex = idx;
  summary.roundDone = idx >= list.length;
  if (summary.roundDone) summary.nextIndex = 0;
  return summary;
}

/* ─────────────── 兑换豪华 VIP ─────────────── */

/**
 * 兑换到 targetDays 天为止（默认 2 天）
 * 兼容旧的一轮跑完调用；也支持每次只给 1~2 个子请求预算，通过
 * exchange.pick / exchange.balance / exchange.blocked 跨多次调用续跑（定时队列用）。
 * @param {{svipDays?: Record<string, number>, attemptKey?: string, noDelay?: boolean}} opts
 */
export async function runExchange(users, log = () => {}, opts = {}) {
  const date = opts.date || beijingDate();
  const state = ensureCoinDay(opts.state, date);
  const budget = opts.budget || makeBudget(10);
  const target = Number(opts.targetDays ?? 2);
  const svipDays = opts.svipDays || {};
  const noDelay = opts.noDelay === true;
  // 定时队列传入固定 attemptKey（a / b），一次跑完调用则每次视为新一轮尝试
  const attemptKey =
    opts.attemptKey || `once:${Date.now()}:${Math.random().toString(36).slice(2, 8)}`;
  const summary = {
    date,
    target,
    days: 0,
    coinsSpent: 0,
    orders: [],
    accounts: [],
    used: 0,
    done: false,
  };
  let paused = false;

  for (const user of users) {
    const nick = displayName(user);
    const device = deriveDevice(user);
    const st = userState(state, user.userid);

    // 把豪华 VIP 流程今天已经兑换的天数记进状态（只记一次）
    const svipToday = Number(svipDays[String(user.userid)] || 0);
    if (svipToday > 0 && Number(st.exchange.days || 0) < svipToday) {
      st.exchange.days = svipToday;
    }

    let days = Number(st.exchange.days || 0);
    if (days >= target) {
      summary.accounts.push({ nickname: nick, days, balance: st.balance ?? null });
      continue;
    }
    if (st.exchange.blocked === attemptKey) {
      summary.accounts.push({ nickname: nick, days, balance: st.balance ?? null });
      continue;
    }
    if (budget.left < 1) {
      paused = true;
      break;
    }

    // 新一轮尝试：余额重新查、上轮遗留的 pick 清掉；used 保留（当天已尝试过的礼品不重复查）
    if (st.exchange.pass !== attemptKey) {
      st.exchange.pass = attemptKey;
      st.exchange.balance = null;
      st.exchange.pick = null;
      st.exchange.blocked = null;
    }

    let balance = st.exchange.balance;
    if (balance == null) {
      budget.take();
      try {
        const acc = parseCoinAccount(await coinUserInfo(user, device));
        if (!acc.ok) {
          log(`[兑换] ${nick} 余额查询失败，跳过`);
          st.exchange.blocked = attemptKey;
          summary.accounts.push({ nickname: nick, days, balance: st.balance ?? null });
          continue;
        }
        balance = acc.balance;
        st.exchange.balance = balance;
        st.balance = balance;
      } catch (e) {
        log(`[兑换] ${nick} 余额查询异常：${e?.message || e}`);
        st.exchange.blocked = attemptKey;
        summary.accounts.push({ nickname: nick, days, balance: st.balance ?? null });
        continue;
      }
    }

    try {
      while (days < target) {
        if (budget.left < 1) {
          paused = true;
          break;
        }

        // 已经选定礼品：只差 excharge 一步
        if (st.exchange.pick) {
          const pick = st.exchange.pick;
          budget.take();
          const ex = parseCoinExchange(
            await coinExcharge(user, device, { giftId: pick.id, coins: pick.coins })
          );
          if (ex.ok) {
            days += Number(pick.days || 1) || 1;
            balance -= Number(pick.coins || 0) || 0;
            st.exchange.days = days;
            st.exchange.coinDays = Number(st.exchange.coinDays || 0) + (Number(pick.days || 1) || 1);
            st.exchange.spent = Number(st.exchange.spent || 0) + (Number(pick.coins || 0) || 0);
            st.exchange.used[pick.id] = 1;
            st.exchange.pick = null;
            st.exchange.balance = balance;
            st.balance = balance;
            if (ex.orderNo) st.exchange.orders.push(ex.orderNo);
            summary.days += Number(pick.days || 1) || 1;
            summary.coinsSpent += Number(pick.coins || 0) || 0;
            if (ex.orderNo) summary.orders.push(ex.orderNo);
            log(
              `[兑换] ${nick} ${pick.name} 成功 -${pick.coins} 币` +
                `${ex.orderNo ? `，订单 ${ex.orderNo}` : ''}（今日累计 ${days}/${target} 天）`
            );
          } else {
            log(`[兑换] ${nick} ${pick.name} 失败：${ex.error || `errcode ${ex.errcode}`}`);
            st.exchange.pick = null;
            if (ex.limited) {
              st.exchange.used[pick.id] = 1;
              continue;
            }
            // 非次数限制的失败：本轮先停手，下一轮兑换尝试再重试
            st.exchange.blocked = attemptKey;
            break;
          }
          if (!noDelay) await sleep(1200, 2500);
          continue;
        }

        // 从便宜到贵找一个「当前可兑 + 余额够」的礼品
        let candidate = null;
        for (const gift of EXCHANGE_LADDER) {
          if (st.exchange.used?.[gift.id]) continue;
          if (gift.days > target - days) continue;
          if (balance < gift.coins) continue;
          candidate = gift;
          break;
        }
        if (!candidate) {
          // 余额/可用礼品都不够了，本轮尝试结束
          st.exchange.blocked = attemptKey;
          break;
        }

        budget.take();
        const d = parseCoinGift(await coinGiftDetail(user, device, candidate.id));
        if (!d.ok) {
          log(`[兑换] ${nick} 礼品详情查询失败，本轮跳过`);
          st.exchange.blocked = attemptKey;
          break;
        }
        if (!d.canExchange) {
          // 当天该礼品不可兑（上限/间隔等）：记下避免反复请求详情
          st.exchange.used[candidate.id] = 1;
          continue;
        }
        // 预算够就下一圈立即兑换；不够则留下 pick，下次调用直接 excharge
        st.exchange.pick = {
          id: candidate.id,
          coins: d.coins || candidate.coins,
          days: candidate.days,
          name: candidate.name,
        };
      }
    } catch (e) {
      log(`[兑换] ${nick} 异常：${e?.message || e}`);
      // 异常时 clear 掉 pick，避免 blocked==pass 但 pick 非空导致后续每次直接跳过、永远卡住
      st.exchange.pick = null;
      st.exchange.blocked = attemptKey;
    }

    if (balance != null) st.balance = balance;
    st.days = days;
    summary.accounts.push({ nickname: nick, days, balance: st.balance ?? null });
    if (paused) break;
  }

  summary.used = budget.used;
  summary.done = !paused;
  return summary;
}

/** 只读：金币余额 + 今日兑换进度（给 /api/coin/status 用） */
export async function coinQuery(user, state) {
  const device = deriveDevice(user);
  const acc = parseCoinAccount(await coinUserInfo(user, device));
  const st = state?.users?.[String(user.userid)] || {};
  return {
    nickname: displayName(user),
    ok: acc.ok,
    balance: acc.balance,
    total: acc.total,
    cash: acc.cash,
    todayCoins: Number(st.coins || 0),
    exchangeDays: Number(st.exchange?.days || 0),
    orders: st.exchange?.orders || [],
  };
}
