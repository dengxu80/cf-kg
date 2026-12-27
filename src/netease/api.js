// 网易云音乐「免费续会员」接口封装（WEAPI / EAPI 加密）
// 域名：天卡进度 / 余额在 interface.music.163.com；广告领奖 / SKU 兑换走 interface3.music.163.com EAPI。
import { weapiPost, weapiPostWithCookies, buildCookieFromSetCookies, composeLoginCookie } from './weapi.js';
import { eapiPost } from './eapi.js';

const INTERFACE_HOST = 'interface.music.163.com';
const INTERFACE_OPTS = { host: INTERFACE_HOST };

function messageOf(json) {
  return String(json?.message || json?.msg || json?.error || '');
}

function codeOf(json) {
  const n = Number(json?.code);
  return Number.isFinite(n) ? n : -1;
}

function numberOrNull(raw) {
  if (raw == null || raw === '' || typeof raw === 'boolean') return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

/**
 * 申请扫码登录二维码：/weapi/login/qrcode/unikey
 * 返回 { ok, code, unikey, cookie, message }；cookie 为本次会话下发的临时 Cookie（未登录态）。
 */
export async function fetchNeteaseQrKey() {
  try {
    const { json, setCookies } = await weapiPostWithCookies('/weapi/login/qrcode/unikey', { type: 1 }, '');
    const code = Number(json?.code ?? -1);
    const unikey = String(json?.unikey ?? '').trim();
    if (code !== 200 || !unikey) {
      return { ok: false, code, message: messageOf(json) || '二维码申请失败' };
    }
    return {
      ok: true,
      code,
      unikey,
      cookie: buildCookieFromSetCookies(setCookies),
      message: messageOf(json),
    };
  } catch (e) {
    return { ok: false, code: -1, message: String(e?.message || e) };
  }
}

/**
 * 轮询扫码登录状态：/weapi/login/qrcode/client/login
 *   code=800 二维码过期；801 等待扫码；802 已扫码待确认；803 登录成功
 * 803 时从响应 JSON 的 cookie 字段 / Set-Cookie 提取并规范化 Cookie。
 */
export async function checkNeteaseQrLogin(key, sessionCookie = '') {
  const { json, setCookies } = await weapiPostWithCookies(
    '/weapi/login/qrcode/client/login',
    { key, type: 1 },
    sessionCookie
  );
  const code = Number(json?.code ?? -1);
  const message = messageOf(json);
  if (code !== 803) return { code, message, cookie: '' };
  const cookie = composeLoginCookie(json?.cookie, setCookies);
  if (!cookie || !/(?:^|;\s*)MUSIC_U=/.test(cookie)) {
    return { code, message: message || '登录成功但未返回 Cookie', cookie: '' };
  }
  return { code, message, cookie };
}

/** 校验 Cookie 并取账号信息（uid / 昵称） */
export async function fetchNeteaseAccount(cookie) {
  try {
    const json = await weapiPost('/weapi/w/nuser/account/get', {}, cookie);
    const code = Number(json?.code ?? -1);
    if (code !== 200) {
      return { ok: false, code, message: messageOf(json) };
    }
    const src = json?.data && typeof json.data === 'object' && (json.data.profile || json.data.account) ? json.data : json;
    const profile = src?.profile || null;
    const account = src?.account || null;
    const uid = profile?.userId ?? account?.id;
    if (uid == null || uid === '') {
      return { ok: false, code, message: '账号响应缺少 userId（Cookie 可能无效）' };
    }
    return {
      ok: true,
      code,
      uid: String(uid),
      nickname: String(profile?.nickname || account?.userName || ''),
    };
  } catch (e) {
    return { ok: false, code: -1, message: String(e?.message || e) };
  }
}

/** 云贝余额：interface.music.163.com/weapi/middle/mall/balance（currency 必填） */
export async function neteaseBalance(cookie) {
  const json = await weapiPost('/weapi/middle/mall/balance', { currency: 'credit' }, cookie, INTERFACE_OPTS);
  const code = codeOf(json);
  const data = json?.data;
  const rawUid = data?.userId;
  return {
    code,
    ok: code === 200,
    userId: rawUid == null || rawUid === '' ? '' : String(rawUid).trim(),
    balance: numberOrNull(data?.balance),
    blockBalance: numberOrNull(data?.blockBalance),
    message: messageOf(json),
  };
}

/**
 * 黑胶 VIP 天卡（限时福利）信息：interface.music.163.com/weapi/ad/listening/new/yunbei/center/day/vip/info
 * 返回 { code, ok, reqId, skuCode, originAmount, actualAmount, userCoins, stage, stageCompleted,
 *        buttonTitle, buttonStatus, actionUrl, unlockCoinAmount, message }
 */
export async function neteaseDayVipInfo(cookie) {
  const json = await weapiPost('/weapi/ad/listening/new/yunbei/center/day/vip/info', {}, cookie, INTERFACE_OPTS);
  const code = codeOf(json);
  const d = json?.data && typeof json.data === 'object' ? json.data : null;
  return {
    code,
    ok: code === 200 && !!d,
    reqId: String(d?.reqId ?? ''),
    skuCode: numberOrNull(d?.skuCode),
    originAmount: numberOrNull(d?.currentStageOriginCoinAmount),
    actualAmount: numberOrNull(d?.currentStageActualCoinAmount),
    userCoins: numberOrNull(d?.currentUserCoinAmount),
    stage: numberOrNull(d?.currentStage),
    stageCompleted: d?.currentStageCompleted === true,
    todayHasNext: d?.todayHasNext === true,
    buttonTitle: String(d?.buttonTitle ?? ''),
    buttonStatus: numberOrNull(d?.currentButtonStatus),
    actionUrl: String(d?.actionUrl ?? ''),
    unlockCoinAmount: numberOrNull(d?.unlockCoinAmount),
    message: messageOf(json),
  };
}

/**
 * 黑胶 VIP 到期时间（毫秒）：/weapi/music-vip-membership/front/vip/info
 * 取 associator / musicPackage / redVip 的 expireTime 最大值（无 VIP 时返回 0）
 */
export async function neteaseVipExpire(cookie) {
  const json = await weapiPost('/weapi/music-vip-membership/front/vip/info', {}, cookie);
  const code = codeOf(json);
  const d = json?.data && typeof json.data === 'object' ? json.data : {};
  const times = [d.associator?.expireTime, d.musicPackage?.expireTime, d.redVip?.expireTime]
    .map((v) => numberOrNull(v))
    .filter((v) => v != null && v > 0);
  return {
    code,
    ok: code === 200,
    expireTime: times.length ? Math.max(...times) : 0,
    message: messageOf(json),
  };
}

/**
 * 云贝商城 SKU 兑换（黑胶 VIP 天卡）：interface3.music.163.com/eapi/ad/listening/coin/center/store/sku/exchange/form
 * 参数取自 App RN 页面源码（rn-ad-free-music CloudShellCard.startExchange）：
 *   { reqUid: <day/vip/info 返回的 reqId>, userId: -1, sourceType: 70, skuCode }
 * 必须走 EAPI（AES-ECB），响应同样为 EAPI 加密；reqId 一次性，重复请求返回 2004。
 * 业务码：200 成功；2004 重复的请求；2005 云贝数量不足。
 */
export async function neteaseSkuExchange(cookie, { reqUid, skuCode } = {}) {
  const req = String(reqUid ?? '').trim();
  const sku = Number(skuCode);
  if (!req || !Number.isFinite(sku) || sku <= 0) {
    return { code: -1, ok: false, message: '非法兑换参数' };
  }
  const json = await eapiPost(
    '/eapi/ad/listening/coin/center/store/sku/exchange/form',
    { reqUid: req, userId: -1, sourceType: 70, skuCode: sku, header: '{}', e_r: true },
    cookie
  );
  const code = codeOf(json);
  return {
    code,
    ok: code === 200,
    message: messageOf(json),
    data: json?.data ?? null,
  };
}

/**
 * 广告权益领取（免费续会员「做任务，+368云贝」）：interface3.music.163.com/eapi/ad/listening/rights/gain
 * body: { reqParam: JSON.stringify(param) }，param 结构取自 App RN 源码 checkGainAdRights.js：
 *   { reqUid: <preRights.resource.token>, source, rightType, worth, exposureTime, clickTime, creativeType: 1 }
 * 成功判定：code=200 且 data.gainFlag === true（2012=权益已下线/操作太快，400=参数错误）
 */
export async function neteaseAdRightsGain(cookie, reqParam) {
  const rp = typeof reqParam === 'string' ? reqParam : JSON.stringify(reqParam ?? {});
  const json = await eapiPost(
    '/eapi/ad/listening/rights/gain',
    { reqParam: rp, header: '{}', e_r: true },
    cookie
  );
  const code = codeOf(json);
  const data = json?.data && typeof json.data === 'object' ? json.data : null;
  return {
    code,
    ok: code === 200,
    gainFlag: data?.gainFlag === true,
    message: messageOf(json),
    data,
  };
}
