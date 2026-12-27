# cf-kg · 酷狗概念版自动签到 + 每日金币 + 网易云云贝

两条**互相独立**的酷狗自动化线（Worker 侧另含网易云「免费听歌」云贝任务），可只用其一，也可都用：

| | ① VIP 签到 | ② 每日金币 |
|---|---|---|
| 做什么 | 听歌领 1 天 + 广告领 8×30s，每天净得 **2 天**概念版 VIP | 金币签到、任务收割、1105 挂机、翻倍链、翻牌、盲盒 |
| 跑在哪 | **Cloudflare Workers**（Cron Trigger） | **GitHub Actions** / 本地 / 青龙面板 |
| 代码 | `src/`（`standalone/index.js` 为单文件版） | `scripts/kgcoin.py` |
| 账号存哪 | Workers KV（网页扫码写入） | 仓库 Secret `KGGNB`（或环境变量） |
| 依赖 | 一个免费 Cloudflare 账号 | Python 3.7+（仅标准库） |
| 消耗额度 | CF 免费额度 | 不占 CF 任何额度 |

> 两者**不共享账号数据**：Worker 的账号在你的 KV 里，金币脚本的账号在 `KGGNB` 里。同一个酷狗账号可以两边都加，互不影响（Worker 只做签到，金币脚本只跑金币）。
>
> Worker 侧现在支持**两种 VIP**：概念版（听歌 + 广告，`/youth/*`）与酷狗音乐**豪华 VIP**（5 档任务攒 5000 币，`/mstc/musicsymbol/v1`），并内置了金币任务（宝箱 / 餐补 / 刷币 / 金币兑豪华 VIP）。两者各自扫码入口、各自账号池，互不影响（共用同一条 tick cron 按时间分别推进）。另新增**网易云音乐 · 免费听歌**任务线：在扫码登录页用「网易云音乐 APP」扫码添加账号，每天 00:10 后**只跑云贝中心「全天免费听歌」这一条线**——`point/home/core` 读余额/商品/广告入口 → 云贝不足时走「赚云贝」激励视频（`ad/get` → `start` → `click` → `incentive/video` → `rights/gain`，真实 `reqParam`）→ 余额够当前价（如 4500）时下单兑换 1 天（`POST /eapi/ordering/web/digital`，需 App 风控 `checkToken`）。**整条链路走 XEAPI**（X25519 + HKDF + AES-GCM 动态密钥，纯 WebCrypto 复刻 `libAegisSDK.so` 9.6.48），KV `netease_users` / `netease_state`。不做签到、连签、任务领奖、看视频得云贝、浏览会员中心或任何社交任务。
>
> Worker 侧全部流程由**队列调度器**（`src/scheduler.js`）推进：只保留 **1 条每 5 分钟一次的 cron**，每次最多 **24 个子请求**；每天的定点计划（00:10 网易云免费听歌、01:10 概念版、01:20 豪华 VIP + 金币 A、02:40 金币 B）由 tick 按北京时间判断到期后入队。网易云任务启用**快进模式**：一次调用内连续跑完一条广告的完整链路（含 9s/8s 等待，约 19 秒），不再一个 tick 只推进一步（见[五、关键实现说明](#五关键实现说明)）。

移植自 [develop202/kgcheckin](https://github.com/develop202/kgcheckin)（Actions 版），API 层参考 [MakcRe/KuGouMusicApi](https://github.com/MakcRe/KuGouMusicApi)。

---

## 目录

- [一、VIP 签到（Cloudflare Workers）](#一vip-签到cloudflare-workers)
  - [部署方式 A：Fork + 网页导入](#方式-afork--网页导入推荐全程零命令行)
  - [部署方式 B：单文件粘贴](#方式-b单文件粘贴)
  - [部署方式 C：本地 wrangler](#方式-c本地-wrangler)
  - [使用与接口](#使用)
- [二、每日金币任务](#二每日金币任务)
  - [目标档位](#每日金币目标档位)
  - [GitHub Actions 自动跑](#github-actions-自动跑)
  - [本地 / 青龙](#本地--青龙面板)
  - [风控建议](#风控建议)
- [三、添加账号（扫码）](#三添加账号扫码)
- [四、项目结构](#四项目结构)
- [五、关键实现说明](#五关键实现说明)
- [六、本地开发](#六本地开发)
- [七、常见问题](#七常见问题)
- [免责声明与 License](#免责声明)

---

# 一、VIP 签到（Cloudflare Workers）

Worker 里跑两条互相独立的领取逻辑：

| | 概念版 VIP | 豪华 VIP（酷狗音乐） |
|---|---|---|
| 每天做什么 | 听歌领 1 天 + 广告领 8 次（每次间隔 30 秒），净得 **2 天** | 做 5 档任务，每档 1000 币，攒 **5000 币** 换 **1 天** |
| 接口 | `/youth/*`（appid 1005 / clientver 20489） | `/mstc/musicsymbol/v1`（taskid 2238 / gift 3518） |
| 扫码客户端 | 酷狗概念版 APP | 酷狗音乐 APP |
| 账号池（KV） | `userinfo` / `state` | `userinfo_std` / `state_std` |
| 自动执行 | 北京时间 **01:10** | 北京时间 **01:20** |

另有一条独立的**网易云音乐云贝**任务线：

| | 网易云免费听歌（云贝中心） |
|---|---|
| 每天做什么 | **仅「全天免费听歌」**：`home/core` 读余额/商品/广告入口 → 余额不足走「赚云贝」激励视频（一条广告约 19s 跑完，单次 +600~1400 云贝）→ 余额 ≥ 当前价（如 4500）时下单兑换 1 天 |
| 添加方式 | 扫码登录页用「网易云音乐 APP」扫码（`/weapi/login/qrcode/unikey` 申请、`/weapi/login/qrcode/client/login` 轮询，803 后自动提取登录 Cookie） |
| 账号池（KV） | `netease_users` / `netease_state` |
| 自动执行 | 北京时间 **00:10** 后首个 tick 入队；快进模式一条广告 1 个 tick 跑完，每 5 分钟一个 tick |
| 加密 | 全链路 XEAPI（`src/netease/xeapi.js`）：X25519 + HKDF-SHA256 + AES-128-GCM 加密动态密钥（S）、AES-256-ECB 静态密钥 + 旋转混淆（C） |
| 已知限制 | 下单接口 `/eapi/ordering/web/digital` 需 App 风控 `checkToken`（= `X-antiCheatToken`，一次性），缺失返回 `407 需重新验证身份`；广告领奖、余额查询均已实测可用 |
| 范围 | 只做「免费听歌」这一条线；不做签到、连签、任务领奖、看视频赚云贝、浏览会员中心或任何社交互动/抽奖 |

没添加「酷狗音乐」专用账号时，豪华 VIP 会自动**回退复用概念版账号池**（同一个酷狗账号的 token 也能读标准版接口），老账号无需重新扫码；想严格隔离时再用酷狗音乐 APP 扫一次即可。

**免费计划限制**（已按此设计）：每次调用只有 **10ms CPU**、50 个子请求，KV 每天 1000 次写。旧实现把整条流程塞进一次 cron 调用（几十个子请求、20~60ms CPU），有超限风险；现在改成**持久化队列 + 小步推进**：

- 只有 **1 条 cron**（`1,6,11,16,21,26,31,36,41,46,51,56 * * * *`，每 5 分钟一次），每次最多 **24 个子请求**
- 每天的定点计划不再单独占 cron：tick 按北京时间判断到期（≥00:10 网易云免费听歌、≥01:10 概念版、≥01:20 豪华 VIP + 金币 A、≥02:40 金币 B）后写入队列，效果与原来多条定点 cron 相同；错过某个 tick 会在下一个 tick 自动补上
- 网易云任务**快进模式**：一次调用内连续跑完一条广告的完整链路（`ad/get → start → click×2 → video → claim → verify`，含 9s/8s 等待），约 19 秒 / 条
- 实测（模拟整日）：单账号全天约 **152 个子请求**、单次峰值 3 个、KV 写约 104 次；所有定时任务在北京时间 **09:00 前**跑完，宝箱 50/50、餐补 4/4、豪华 VIP 1 天 + 金币兑 1 天（共 2 天）全部拿满
- 账号级 cron 用量从 5/5（本 Worker 4 条 + workbuddy 1 条）降到 **2/5**，空出 3 个槽位

## 与原项目的差异

| | 原项目（Actions） | 本项目（Workers） |
|---|---|---|
| 运行环境 | GitHub Actions + Node.js | Cloudflare Workers |
| HTTP 层 | Express 本地服务 + axios | 直接 `fetch`，无服务层 |
| 凭据存储 | GitHub Secret `USERINFO` | Workers KV |
| token 刷新写回 | 需 PAT 写 Secret | 直接写 KV，无需 PAT |
| 登录方式 | Actions 内生成二维码 / 手机号 | 网页扫码，token 存 KV |
| 通知渠道 | 15+ webhook / SMTP | 无（Workers 不支持 SMTP，网页看状态） |
| 定时 | `cron` workflow | Cron Trigger |

---

## 部署（三种方式，任选其一）

三种方式效果完全一样：代码在 Cloudflare 跑、每 5 分钟一次 cron（每天北京 01:10 起自动签到）、token 存自己的 KV。**都只需要一个免费 Cloudflare 账号，不需要 GitHub Token / Actions / Secret。**

> ⚠️ 大陆网络下 `workers.dev` 域名可能无法访问（DNS 污染 / 连接重置）。这不影响 Worker 运行和定时签到，只是网页打不开。绑定**自定义域名**即可解决。

### 方式 A：Fork + 网页导入（推荐，全程零命令行）

适合 fork 本仓库的人，以后上游更新点一下 **Sync fork** 即自动重新部署。

**1. 创建 KV**

[Workers & Pages → KV](https://dash.cloudflare.com/?to=/:account/workers/kv) → Create namespace → 名字随意（建议 `KG_KV`）→ 记下它。

**2. Fork 本仓库**

GitHub 页面右上角 **Fork** → Create fork。

**3. 填入自己的 KV id（GitHub 网页直接改）**

打开你 fork 的仓库 → `wrangler.jsonc` → 铅笔编辑 → 把

```jsonc
"id": "REPLACE_WITH_KV_NAMESPACE_ID"   // 换成第 1 步创建的 KV id（32 位字符串）
```

→ **Commit changes**。这一步必须做，否则构建失败。

**4. 导入部署**

[Workers & Pages → Create → Import a repository](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create/import) → 授权并选你 fork 的仓库 → 构建配置保持默认（识别 `wrangler.jsonc`）→ Deploy。

cron（`triggers.crons`）写在 `wrangler.jsonc` 里，**随部署自动生效**（已不再需要 `nodejs_compat`）。

**5. 完成**

访问 `https://<你的子域>.workers.dev` → `/login` 扫码添加账号。

之后上游有更新：GitHub 点 **Sync fork** → Cloudflare 自动重新部署。

### 方式 B：单文件粘贴

不用 fork、不用命令行。代码已打包成自包含单文件：**[`standalone/index.js`](standalone/index.js)**（含全部源码 + `qrcode` 依赖，压缩后约 161 KB，无任何密钥/ID）。

**1. 创建 KV**：同方式 A 第 1 步。

**2. 建 Worker**：[Workers & Pages → Create → Start with Hello World](https://dash.cloudflare.com/?to=/:account/workers-and-pages/create) → **Edit code** → 全选删除默认代码，粘贴 `standalone/index.js` 全部内容 → Deploy。

**3. 补 2 项平台配置**（代码写不了，必须面板点）：

| 位置 | 操作 |
|---|---|
| Settings → **Bindings & Variables** → Add | KV Namespace，变量名必须是 `KG_KV`，选第 1 步的 namespace |
| Settings → **Triggers** → Cron Triggers | 添加 1 条并 Deploy：`1,11,21,31,41,51 * * * *` |

**4. 完成**：打开 `/login` 扫码。

> 缺任一项的表现：缺 KV → 页面 500 / 签到不存数据；缺 cron → 不会自动签到（只加这一条即可，它同时负责推进队列和判断每日计划到期）；不需要 `nodejs_compat` 兼容标志。
>
> 缺点：上游更新后需重新复制粘贴。想长期用请选 A 或 C。

### 方式 C：本地 wrangler

前置：Node.js 20+、Cloudflare 账号。

```bash
git clone https://github.com/<你的用户名>/cf-kg.git && cd cf-kg
npm install

# 1. 创建 KV namespace，把返回的 id 填进 wrangler.jsonc 的 kv_namespaces[0].id
npx wrangler kv namespace create KG_KV

# 2. 登录
npx wrangler login

# 3. 部署（cron 随配置一起生效）
npm run deploy
```

改动源码后重新 `npm run deploy`。重新生成方案 B 的单文件：

```bash
npm run build:standalone   # 等价于 wrangler deploy --dry-run --outdir standalone --minify
```

### 每日执行时间

```jsonc
// wrangler.jsonc
"crons": ["1,6,11,16,21,26,31,36,41,46,51,56 * * * *"]
// 每 5 分钟（:01/:06/.../:56）触发一次 → 推进队列，每次 ≤24 子请求
// 每日计划在 tick 内按北京时间判断到期后入队：
//   ≥ 00:10 → 网易云免费听歌：home/core → 赚云贝广告 → 余额够则下单兑换 1 天
//   ≥ 01:10 → 概念版签到
//   ≥ 01:20 → 豪华 VIP 5 档 + 金币批次 A
//   ≥ 02:40 → 金币批次 B + 再尝试一轮兑换
```

> 为什么只保留 1 条：免费版每账号只有 5 条 cron 额度（本账号 workbuddy 还占 1 条）；把 3 条定点 cron 合并进 tick 的到期判断后，账号只用了 2/5，空出 3 个槽位。错过某个 tick 也没关系：下一个 tick 会补上当天未入队的计划；中午才部署时则跳过当天已过期的计划，不会把当天的任务重跑一遍。
>
> 实际完成时间取决于队列长度：单账号约 09:00 前全部跑完；2 个账号约 17:00 前；3 个账号接近 144 次 tick × 3 = 432 个子请求的日上限，不保证跑满。

改完重新部署生效。`npx wrangler triggers deploy` 可查看当前远端 cron。

## 使用

1. 打开 `/login`，页面有**两张二维码卡片**：概念版卡片用**酷狗概念版 APP** 扫，酷狗音乐卡片用**酷狗音乐 APP** 扫，二维码有效期 2 分钟
2. 扫码成功后 token 自动存入对应账号池，跳到状态页
3. 状态页分「概念版」「豪华 VIP」「网易云音乐 · 免费听歌」三个板块；手动按钮会把对应任务加入队列并**立刻推进**（流式返回日志），剩余步骤由每 5 分钟一次的 tick 自动续跑，稍后刷新页面即可看到结果
4. 每天 01:10 起领概念 VIP、01:20 起领豪华 VIP（分多个 tick 完成）；豪华 VIP 板块展示今日进度 `x/5`、本次获得金币、订单号；00:10 起网易云只跑免费听歌：`home/core` → 赚云贝广告（一条约 19 秒）→ 余额够 4500 则下单兑换 1 天
5. 状态页「金币任务」面板展示今日收益、账户余额、今日兑换天数、宝箱/餐补次数；02:40 起批量刷币，余额够了自动兑换（SVIP 任务换 1 天 + 金币兑 1 天，共 2 天豪华 VIP）
6. 「账号管理」按板块分开展示（昵称脱敏），删除后登录态立即从对应 KV 移除；网易云账号通过扫码登录页添加

### 接口

| 路径 | 方法 | 说明 |
|---|---|---|
| `/` | GET | 状态页（三板块） |
| `/login` | GET | 三扫码登录页（概念版 / 豪华 VIP / 网易云云贝） |
| `/api/qr?type=concept\|std\|netease` | POST | 生成二维码，返回 `{key, svg, type}` |
| `/api/qr/status?key=&type=` | GET | 轮询扫码状态（0 过期 / 1 未扫 / 2 待确认 / 4 成功） |
| `/api/checkin?type=concept\|std` | POST | 手动签到 / 领取：加入队列并立刻推进，流式返回日志；剩余步骤由定时 tick 续跑 |
| `/api/state?type=concept\|std` | GET | 最近一次执行结果 JSON |
| `/api/accounts?type=concept\|std` | GET | 账号列表（脱敏，不含 token） |
| `/api/accounts?type=concept\|std` | DELETE | 删除账号，body `{"id": "<列表返回的 id>"}` |
| `/api/netease/status` | GET | 网易云账号列表（脱敏）与最近一次云贝结果 |
| `/api/netease/account` | DELETE | 删除网易云账号，body `{"id": "<不透明id>"}`（不再提供 Cookie 粘贴写入） |
| `/api/netease/checkin` | POST | 手动触发网易云免费听歌任务（流式日志，快进模式一次可跑完一条广告） |
| `/api/svip/status` | GET | 只读查询豪华 VIP 进度（不产生领取动作） |
| `/api/coin/status` | GET | 只读查询金币余额、今日收益、兑换天数 |
| `/probe` | GET | 加密自检探针（纯 JS MD5 / WebCrypto AES / BigInt RSA / WEAPI 固定向量） |

> `type` 省略时默认 `concept`；`netease` 仅用于扫码登录二维码。二维码记录里会写入归属类型，用错 APP 扫另一张卡会提示「类型不匹配」，避免串号。

---

# 二、每日金币任务

`scripts/kgcoin.py`：金币签到、任务收割、1105 挂机、翻倍链、翻牌、盲盒、福利中心。

运行在 **GitHub Actions / 本地 / 青龙面板**（Python 3.7+，**仅标准库**），直连酷狗接口——**不经过 Cloudflare Worker，不占任何 CF 额度**。

## 每日金币目标档位

原版脚本一天满跑 18W~25W 金币，请求激进容易触发**酷狗风控**。现用 `--target` 选择「**每个账号每日**获取多少金币」，档位同时决定**达标即停**与**请求节奏**：

| 档位 | 目标 | 请求间隔 | 翻倍链 | 任务 9/45/1105 上限 | 多账号 |
|---|---|---|---|---|---|
| `1w` 保守 | 10,000 | 2.5~5s | ≤4 档 | 5 / 2 / 8 轮 | 串行 |
| `10w` 中等（脚本默认） | 100,000 | 1.8~3.5s | ≤8 档 | 25 / 8 / 20 轮 | 并发 ≤3 |
| `25w` 激进（原版参数） | 250,000 | 1.2~2.5s | ≤12 档 | 60 / 15 / 35 轮 | 并发 ≤10 |

- 任意自定义值可用（`--target 5w` / `--target 50000`）：按给定数值停止，节奏自动取「不小于目标的最小档」（偏保守）
- 达标后任务与 1105 循环**立即停止**，报告标注 ✅ 已达标 / ⏳ 未达标
- 统计口径：任务提交 + 1105 循环金币（签到/盲盒等小额不计入，最终可能略微超出目标）
- `--serial` / `--parallel` 可强制串行/并发（优先于档位默认）

## GitHub Actions 自动跑

已内置 [`.github/workflows/coin.yml`](.github/workflows/coin.yml)：每天 **UTC 16:05（北京 00:05，金币 00:00 重置后）** 自动运行；也可 **Actions → 每日金币任务 → Run workflow** 手动触发，下拉选**档位**和**模式**（`full` 完整含 1105 挂机 / `once` 只跑一轮 / `info` 仅查看状态）。

配置（仓库 **Settings → Secrets and variables → Actions**）：

| 类型 | 名称 | 值 |
|---|---|---|
| Secret（**必填**） | `KGGNB` | 账号串，多账号用 `&` 或换行分隔 |
| Variable（可选） | `KGGNB_TARGET` | 定时跑的默认档位，不填按 `1w` |

注意：

- 未配置 `KGGNB` 时任务**直接失败报错**（故意的，避免静默漏跑）
- fork 后需到 Settings → Actions → General 手动 **Enable actions**；fork 仓库 60 天无提交会自动暂停定时
- Actions 定时在高负载时可能延迟几分钟到十几分钟，属正常现象
- 单 job 上限 6 小时：`1w` / `10w` 档远在限制内；`25w` 满 35 轮挂机可能贴边，建议本地/青龙跑或手动选 `once`

## 本地 / 青龙面板

```bash
python scripts/kgcoin.py --target 1w            # 保守档
python scripts/kgcoin.py --target 10w --info    # 查看账号与任务状态（不跑任务）
python scripts/kgcoin.py --target 10w --once    # 只跑一轮任务，不挂机 1105
python scripts/kgcoin.py --test                 # 签名自检（无网络）
```

青龙面板：定时 `5 0 * * *`，环境变量：

```bash
KGGNB=备注#token#userid    # 账号，多账号用 & 或换行分隔
KGGNB_TARGET=1w            # 档位，可省略（默认 10w）
```

单账号支持的格式（详见脚本头部注释）：

```text
备注#token#userid#mid#dfid#devid[#t2][#uni_verify_str]   # 标准
备注#token#userid                                        # 简写，缺的设备字段自动推导
token#userid                                             # 最简
token=xxx;userid=yyy;mid=zzz...                          # 键值对
```

> 只有 `备注#token#userid` 三个字段也能跑——缺的 `mid/dfid` 由脚本算法补齐。扫码登录直接产出的就是这个三字段格式。

## 风控建议

- 账号较新或已出现风控迹象 → 先用 `1w` 跑几天观察，再逐步升 `10w`
- `25w` 保留原版激进参数，仅建议了解风险后使用
- 金币增长异常变慢 / 接口频繁报错 = 可能被限制，降到低档位并停跑几天

---

# 三、添加账号（扫码）

不用抓包找 token——用**酷狗概念版 APP** 扫码即可拿到账号串（`备注#token#userid`），也就是金币脚本要的 `KGGNB`。

## 方式 A：在 Actions 里扫码（Fork 用户推荐，无需本地环境）

**一次性前置**（只需做一次）：

1. 创建 classic 令牌（**只勾 `repo` 即可**）：<https://github.com/settings/tokens/new>
2. 仓库 **Settings → Secrets and variables → Actions → New repository secret**：Name = `KGGNB_PAT`，Value = 令牌

> 为什么需要它：GitHub 的 Secret **写入后不可读回**，只能由持有令牌的程序覆盖写入，所以要给它一个能写 Secret 的令牌。它只用于最后一步 `gh secret set KGGNB`。

**每次加账号**：

1. **Actions → 扫码登录添加账号 → Run workflow**（可填账号备注）
2. 打开本次运行页面 → **Summary** 标签里就是二维码图片（PNG，直接显示）
   - 也可用日志「发布二维码图片」步骤里打印的**图片直链**，浏览器打开就是 PNG（不是压缩包）
3. 用【酷狗概念版 APP】扫码 → 手机确认
4. 流水线自动完成剩下的：

```text
校验账号（只读 --info） → 写入 Secret KGGNB → 完成
```

5. 之后等每天 00:05 自动跑，或去 **每日金币任务 → Run workflow → mode=info** 手动验证一次

**安全设计**：

- 运行日志/摘要公开，所以账号串（token）**只写入文件并直接进 Secret，绝不打印**
- 二维码约 2 分钟有效、单次有效；过期就重新 Run workflow 出新码
- 二维码 PNG 被推到独立分支 `qr-image`（单文件、每次强制覆盖），直链用 **commit SHA** 定位，避免 CDN 缓存扫到上一轮的过期码
- 他人扫到只会把 TA 自己的账号写进来（无利可图），重跑覆盖即可
- 私有仓库 fork 无法用 raw 直链（需登录），请用运行页底部 **Artifacts → login-qr → qr.png**

## 方式 B：本地扫码

```bash
pip install qrcode                      # 可选：装了才有终端字符二维码 + 更清晰
python scripts/kglogin.py               # 出码并等待扫码，过期自动换码
python scripts/kglogin.py --remark 小号  # 自定义备注
```

终端会打印全块字符二维码，并把 PNG 存到 `scripts/kg_login_qr.png`（双击打开用 APP 扫）。扫码成功后终端直接输出账号串，粘进 Secret `KGGNB` 即可。

## 多账号

- **方式 B 多次扫码**，把每段用 `&` 拼接后整体粘贴进 `KGGNB`（推荐做法）
- 方式 A 只能**覆盖**单个账号（Secret 不可读回，没法追加）
- 金币脚本内部按 `&` 或换行拆分，自动串行/并发

> 扫码流程与网页登录同款（`login-user.kugou.com` 二维码接口），拿到的 token 就是金币脚本可用的登录态。Worker 侧的 `/login` 是另一套 KV 存储，和 `KGGNB` 相互独立。

## 网易云音乐（云贝任务，扫码登录）

1. 打开 Worker 的 `/login` 页面，找到「网易云音乐 · 云贝」卡片；Worker 会调用 `/weapi/login/qrcode/unikey` 申请二维码并渲染。
2. 用「网易云音乐 APP」扫描二维码并在手机上确认；前端每 2 秒轮询 `/weapi/login/qrcode/client/login`（状态码 800 过期 / 801 待扫码 / 802 已扫码待确认 / 803 登录成功）。
3. 803 后 Worker 从响应 JSON 的 `cookie` 字段与 `Set-Cookie` 头提取并规范化登录态（只保留 `name=value`，附带 `os=pc`），再调用 `/weapi/w/nuser/account/get` 取得 uid / 昵称并存入 KV `netease_users`（支持多账号，按 uid 去重；重复扫码同一账号会更新 Cookie）。
4. 页面与日志只显示脱敏昵称和不透明 id，**Cookie 不会返回给前端、不会写入日志**；删除账号按钮会同步清理队列任务与历史结果，Cookie 失效（code=301）时提示重新扫码。

接口：`POST /api/qr?type=netease`、`GET /api/qr/status?type=netease&key=...`、`DELETE /api/netease/account`（`{"id":"<不透明id>"}`）、`GET /api/netease/status`、`POST /api/netease/checkin`（手动流式触发）。

每日流程走**云贝中心「全天免费听歌」**这一条线（接口全走 XEAPI，`src/netease/xeapi.js` + `yunbei.js` + `task.js`）：

```text
listen(home/core：余额 / 商品 price、skuId、eSource / 广告入口 yunbeiAdInfo)
  → adGain(赚云贝：ad/get → start → click×2 → incentive/video → rights/gain → home/core 复核到账)
  → exchange(余额 ≥ price：POST /eapi/ordering/web/digital → home/core 复核价格/余额)
  → 下一阶段（价格变 8000…，最多 MAX_EXCHANGE_ROUNDS=6 轮）→ done
```

- **查状态**：`POST /xeapi/pointmall/point/home/core` → `data.yunbeiBalance`、`data.products[0].product.{price,skuId,name}`、`data.products[0].esource`、`data.yunbeiAdInfo.{amount, baseSource:515, actionUrl(含 preExtraInfo), limit}`。余额 ≥ `price` 就进兑换；否则看广告；`limit=true` 或没有 `actionUrl` 即「今日广告已达上限」收尾。
- **赚云贝**（`source=515`，一条广告约 +600~1400 云贝，单条完整链路约 19 秒）：
  1. `GET/POST /xeapi/ad/get?type_ids=["400002_0"]`，`adextjson` 里带 `source`、`preExtraInfo`（来自 `actionUrl` 的 `ext`）和真机设备档案 → 拿到广告对象（`extJson.contextInfo`、`generalRightsInfo`、`adSponsor`、`extMonitor`、`extMonitorInfo` 等）；
  2. `POST /xeapi/ad/start/info/upload`（`dev_info` + `incentive_video{stageType:1}` + `ad_data`）；
  3. 等 ≥9s（服务端 `clickStayTime=8`）后 `POST /xeapi/ad/monitor/click`（`action_id=10` 与 `12`，`channel=music`）；
  4. 等 ≥8s 后 `POST /xeapi/ad/monitor/incentive/video`（`stageType:2`）；
  5. `POST /xeapi/ad/listening/rights/gain`：`reqParam` 是 24 个字段的大对象（`reqUid=contextInfo.req_id`、`contextInfo`、`generalRightsInfo`、`appInfo`、`preExtraInfo`、`rightsExtJson`、`ext`、`exposureTime`/`clickTime`、`adPosition=400002`、`creativeType=2`、`rightsGainMethod=4`…），`code=200 && data.gainFlag=true` 才算成功；再查一次 `home/core` 确认余额真的增加。
- **下单兑换**：真机抓包 + 探测确认是 `POST /eapi/ordering/web/digital`（经典 eapi 加密，不是 xeapi）：`business=YunBei&paymentMethod=4&digitalResources=[{"business":"YunBei","quantity":1,"skuID":<product.skuId>}]&ext={"sceneCode":"YB00102","eSource":<products[0].esource>,"price":<当前价>}&from=h5&checkToken=<风控 token>`。`skuId/eSource/price` 必须取 `home/core` 当前值（不同账号可能是「免费听歌时长24小时 688166012 / core_normal」或「黑胶SVIP升级天卡 684118651 / core_vip_svip」）。**`checkToken` 缺失或过期返回 `407 为保障交易安全，需重新验证您的身份信息`**——它等于 App 的 `X-antiCheatToken`（170 位 hex、一次性、由 App 安全 SDK 生成），Worker 暂无法生成，因此自动下单会被风控拦下；余额查询、广告领奖已线上实测到账。
- **Cookie 注意**：KV 里扫码登录存的 Cookie 带 `os=pc`，走 XEAPI 时服务端会返回空包；`normalizeXeapiCookie()` 会把它归一化成 `os=android; appver=9.6.48`（KV 原值不改）。
- **快进模式**：`stepNetease` 一次调用内最多连续推进 `MAX_STEPS_PER_CALL=8` 步（含 9s/8s `sleep`），一条广告 1 个 tick 跑完；`AD_GAIN_MIN_INTERVAL_MS=30s` 只用于防止同 tick 连点。
- 任意阶段 `code=301` 判「Cookie 失效」并终止；其余异常记 warning 并降级到下一阶段；结果写入 KV `netease_state`（字段与旧版一致：`adGainCount/adGainAmount/dayVipCost/dayVipCoins/dayVipText/exchanged/exchangeCount/exchangeText` 等）。

---

# 四、项目结构

```text
src/
├── index.js            # 入口：HTTP 路由 + scheduled（唯一 tick cron → 推进队列）
├── scheduler.js        # 队列调度器：每日计划到期判断、可暂停状态机（概念版/豪华 VIP）、每 5 分钟 tick（≤24 子请求）
├── coin.js             # 金币编排：批次 A/B 刷币、宝箱/餐补（到点直领）、金币兑换（可跨 tick 续跑）
├── checkin.js          # 概念版签到原始整轮实现（保留参考，Worker 实际走 scheduler 状态机）
├── svip.js             # 豪华 VIP 只读查询 svipQuery（/api/svip/status 用）
├── store.js            # KV 读写（concept / std 两套账号池 + 网易云 netease_users / netease_state）
├── pages.js            # 状态页（酷狗双板块 + 网易云云贝面板）+ 扫码登录页（三卡片）
├── qr-render.js        # 二维码 → SVG
├── netease/
│   ├── weapi.js        # WEAPI：纯 JS + WebCrypto AES-128-CBC 两次 + BigInt 原始 RSA + 登录 Cookie 提取
│   ├── eapi.js         # EAPI：AES-128-ECB（WebCrypto 逐块模拟）+ md5 签名 + 响应解密（下单 /eapi/ordering/web/digital 用）
│   ├── xeapi.js        # XEAPI：X25519 + HKDF-SHA256 + AES-128-GCM（S）、AES-256-ECB + 旋转混淆（C）、公钥申请与缓存
│   ├── yunbei.js       # 云贝中心「免费听歌」：home/core、广告素材/上报/领奖、下单兑换
│   ├── api.js          # 网易云旧接口封装：扫码/账号 / 余额 / VIP 到期（历史保留）
│   └── task.js         # 网易云免费听歌状态机：listen → adGain(快进) → exchange → 下一阶段
└── kugou/
    ├── config.js       # 平台参数（appid / 签名盐 / RSA 公钥 / AES key）
    ├── crypto.js       # 纯 JS MD5 + WebCrypto AES-256-CBC + BigInt RSA（无 node:crypto）
    ├── helper.js       # web / android 签名算法
    ├── svip.js         # 豪华 VIP 接口（task/info、gift/detail、task/submit、gift/excharge）
    ├── coin.js         # 金币任务接口（task/submit、signon、task/info、user/info、lottery/exchange）
    ├── request.js      # fetch 请求层（签名、默认参数、错误语义）
    └── endpoints.js    # 酷狗接口封装
standalone/
└── index.js            # 方案 B 用：打包好的自包含单文件
scripts/
├── kgcoin.py           # 金币任务（Actions/本地/青龙，独立于 Worker；--target 档位）
└── kglogin.py          # 扫码取号（本地交互 / Actions 的 --create + --poll）
.github/workflows/
├── coin.yml            # 每日金币定时（北京 00:05，默认 1w）
└── qr.yml              # Actions 内扫码 → 校验 → 写入 Secret KGGNB
wrangler.jsonc          # Worker 部署配置（KV 绑定 / cron / 兼容标志）
```

---

# 五、关键实现说明

### 加密实现（不再依赖 `node:crypto`）

`src/kugou/crypto.js` 已改为零依赖实现，**不需要 `nodejs_compat`**，冷启动也不再加载 node 兼容层：

| 算法 | 实现 | 说明 |
|---|---|---|
| MD5 | 纯 JS（RFC 1321） | 用于签名 / `ticket` / 设备指纹，输出与 Node `createHash('md5')` 逐字节一致 |
| AES-256-CBC | WebCrypto `crypto.subtle`（PKCS#7） | 只用于周日刷新 token 的 `login_by_token`，输出与 Node `createCipheriv` 一致 |
| RSA（NO_PADDING） | BigInt 原始模幂 | 用于 `user/detail`、`login/token`，右补零到 128 字节后加密，与 Node `publicEncrypt(RSA_NO_PADDING)` 一致 |

`/probe` 会校验 md5 / aes / rsa 三项，部署后先访问它确认运行时正常。

### 队列调度器（`src/scheduler.js`）

旧实现每条 cron 一次跑完整条流程（概念版 11+ 请求、豪华 VIP 12+ 请求、金币 A/B 各 30+ 请求、宝箱+餐补每 10 分钟 2~4 请求），单次调用 CPU 实测 20~63ms，超出免费版 10ms 上限。现在：

- **只有 1 条 cron**：`1,6,11,16,21,26,31,36,41,46,51,56 * * * *` 每 5 分钟触发一次 `runTick`；每日计划（00:10 网易云免费听歌 / 01:10 概念版 / 01:20 豪华 VIP + 金币 A / 02:40 金币 B）在 tick 里按北京时间判断到期后入队，`queue.plans` 保证每天只入队一次；手动触发仍写 `plan_manual`（带序号）
- **tick**：每次读 `queue`（+ `plan_manual`），先应用到期计划，再处理到期的常驻任务（宝箱 → 餐补 → 兑换），然后推进后台任务（概念版 / 豪华 VIP 各 1 步；网易云一次调用内快进多条步骤；金币批次吃掉剩余预算），**总子请求数硬上限 24**
- **可暂停状态机**：
  - 概念版：`detail → refresh(仅周日) → listen → ad×8 → vipdetail`，每步 1 个请求，进度存 `queue.jobs[].cur`
  - 豪华 VIP：`info → detail → submit×5 → detail2 → exchange → confirm`，同样每步 1 个请求
  - 金币批次：复用 `runCoinFarm`，进度本来就在 `coin_state` 里（`counts` / `dead` / `signonTried` / `fails`），预算用完自然停、下一 tick 接着跑
  - 宝箱 1105：服务端返回 `next_award_time` 后直接排点 `submit`（到点 1 个请求领一次），不再每次查 info；允许比冷却时间早 20 秒提交（与旧实现 `now + 20 >= next` 对齐），避免固定 :01 的 tick 差几秒错过整轮
  - 餐补 1108：每小时查一次 info，发现 `state=0` 的时段就提交；预算不够时把目标记进 `pendingMealId` 下一 tick 直接提交
  - 兑换：`need` 标记 + 余额增量触发（`上次余额 + 今日新增金币 ≥ 下一个礼品价`），余额查询 / 礼品详情 / 兑换每步 1 个请求，跨 tick 续跑；**豪华 VIP 流程未结束时不会抢先兑 3518**
- **防重复**：`queue.plans` 记录当天已应用的标记；`queue.svip.results` / `queue.concept.results` 记录当天结果；手动触发的任务在队列中已存在时不会重复入队，而是由本次调用优先推进
- **手动触发**：跳过常驻任务，把本次预算全部给手动任务（概念版最多连推 3 步；豪华 VIP 推进 1 步后剩余预算给金币批次 A；网易云免费听歌在快进模式下一次可跑完一条广告，等待期间不耗预算）
- **网易云免费听歌**：`queue.netease.results` 记录当天结果，`queue.plans.netease` 保证每天只入队一次；job 类型 `netease`，状态机 `listen → adGain → exchange → 下一阶段`；快进模式单次调用最多 `MAX_STEPS_PER_CALL=8` 步（一条广告 = `request/start/click/video/claim/verify` 7 步，含 9s/8s 等待）；Cookie 失效（`code=301`）立即结束该账号并写入失败原因，其余阶段异常只记 warning 并继续

### 网易云 EAPI 加密（`src/netease/eapi.js`）

- 兑换接口只接受 EAPI：`json = JSON.stringify(params)`，`sign = md5("nobody" + "/api/..." + "use" + json + "md5forencrypt")`，明文 `path + "-36cd479b6b5-" + json + "-36cd479b6b5-" + sign`，AES-128-ECB（key `e82ckenh8dichen8`）后转大写 HEX 作为 `params` 表单发送；请求体带 `e_r: true` 时响应也是 AES-128-ECB 密文（原始字节），需解密后再 JSON.parse。
- WebCrypto 没有 AES-ECB：加密用 AES-CBC + 全零 IV 逐块取前 16 字节（等价 `E(block)`）；解密用「合法 0x01 尾块」技巧让 AES-CBC 返回 `D(block)`，无需 `nodejs_compat`。

### 网易云 XEAPI 加密（`src/netease/xeapi.js`）

`interface3.music.163.com/xeapi/...` 的业务请求体是 `C=…&S=…&R=…` 三个 base64 字段，由 App 的 `libAegisSDK.so`（9.6.48）生成。反编译 + 真机 Frida hook 后已完全用 WebCrypto 复刻：

- **公钥**：`POST /api/gorilla/anti/crawler/security/key/get`，`signature = HMAC-SHA256(xeapiSignKey, timestamp + nonce)`，`encryptedData` 用静态 AES-256-ECB 密钥解密得到 `{ publicKey(X25519, 32B), version, sk }`；进程内缓存 5 分钟（省一半子请求）。
- **动态密钥**：每次请求 16 字节随机数 → 32 位小写 hex ASCII（32 字节）作为 AES-256 动态密钥。
- **C**：`AES-256-ECB(静态密钥, 明文 JSON)` → 16 字节随机前缀 `rnd` 循环 XOR → 按 `rnd[0] & 0x0f` 左旋 → 再 `AES-256-ECB(动态密钥)` → base64url。
- **S**：X25519 ECDH → HKDF-SHA256（**salt = 32 字节全零，IKM = 共享密钥，info = 临时公钥 ‖ 0x01**）取前 16 字节 → AES-128-GCM（12B IV，无 AAD）加密 `base64(动态密钥)|os|sk` → `临时公钥(32) ‖ IV(12) ‖ 密文+tag`。
- **R**：`AES-256-ECB(静态密钥, "<version>|<sessionId>")`（sessionId 来自上一响应头 `x-encr-ssid`）。
- **响应**：AES-128-ECB（`e82ckenh8dichen8`）+ 可选 gzip；`xeapiPostApp()` 负责 App 风格编码（`content` 用 `encodeURIComponent`，JSON 里的 `/` 转义为 `\/`，否则 `ad/get` 等接口返回 400）与 gzip 解压。
- **明文结构**：`{"content":"<urlencoded 表单>","queryString":"…&e_r=true"}`；`R` 里的 sessionId 可留空（首次请求），后续从响应头 `x-encr-ssid` 取。

### 网易云 WEAPI 加密（`src/netease/weapi.js`）

- 请求参数：JSON → AES-128-CBC（预设 key `0CoJUm6Qyw8W8jud`）→ 再 AES-128-CBC（随机 16 位 secKey）→ `params`；secKey 倒序按大端整数做原始 RSA 模幂（指数 65537，1024-bit modulus）→ 256 位 hex `encSecKey`
- 全程 WebCrypto + BigInt，无 `node:crypto`、无需 `nodejs_compat`；测试用固定 secKey 与 Node `crypto` 参考实现逐字节比对
- `/probe` 增加 `tests.weapi` 固定向量自检；线上可在 `/login` 用网易云音乐 APP 扫码登录后，到状态页点「立即执行（网易云云贝）」验证真实接口
- `weapiRequest(path, data, cookie, opts)` 支持 `opts.host` 白名单：默认 `music.163.com`，可选 `interface.music.163.com`（Origin/Referer 仍保持 `https://music.163.com`）

### 网易云云贝状态字段

- KV `netease_users`：`[{ uid, cookie, nickname, addedAt }]`；`cookie` 仅在服务端参与请求，不进入页面/日志/状态。
- KV `netease_state`：`{ date, results: [{ id, nickname, status, adGainCount, adGainAmount, adGainText, balance, blockBalance, balanceKnown, dayVipCost, dayVipCoins, dayVipText, exchanged, exchangeText, warnings, error, logs }], summary: { total, success, fail, adGainCount, adGainAmount, exchanged, balance, balanceKnown }, finishedAt, trigger }`；`id` 为 `md5("netease:" + uid)` 前 12 位，用于删除与前端展示。
- `code=301` → 「Cookie失效」，提示重新扫码登录；其余阶段失败只记 warning，不阻断当天流程。

### 平台参数（`src/kugou/config.js` / `scripts/kgcoin.py` 已对齐）

原仓库未提交 `.env`，两个 workflow 也**均未设置 `platform`**，即实际以**默认（非 lite）参数**运行：appid **1005**、clientver **20489**、android 签名盐 `OIlwieks28dk2k092lksi2UIkp`、非 lite RSA 公钥、`/v5/login_by_token`。

本项目与之保持一致。`config.js` 里保留了 `IS_LITE` 开关和完整 lite 参数（appid 3116 等），置 `true` 可切换。

> 金币脚本 v3.7 起同样改用这组默认参数，并**移除** `srcappid` / `clienttoken`（服务端按固定参数集验签，多带必报 `20006`）。用 lite 参数会得到 `11002 请先登录`。

### 签到流程与错误码

- `130012` = 今日已领取（听歌）
- `30002` = 今日广告次数用光，停止重试
- `20006` = 签名错误（参数集不匹配，见上）
- `11002` = 未登录（token 失效，或平台参数用错）
- 周日刷新 token 后写回 KV

### 豪华 VIP 领取（`src/kugou/svip.js`）

从 EchoMusicNext 插件 `std-vip-gift` 提取，接口在 `https://gateway.kugou.com/mstc/musicsymbol/v1`：

| 接口 | 作用 | 签名 |
|---|---|---|
| `GET /task/info?taskid=2238&source=5` | 今日进度、单档金币、礼品 id、兑换状态 | web 盐，`clienttime` 毫秒 |
| `GET /gift/detail?gift_id=3518` | 需要多少币、周/日/账号上限、兑换间隔 | android 盐，`clienttime` 秒 |
| `POST /task/submit` | 完成一档，`show_coins=1000`，带 `ticket` | android 盐 |
| `POST /gift/excharge` | 用攒够的币兑换 1 天豪华 VIP | web 盐 |

- 5 档 × 1000 币 = 5000 币换 1 天；每步之间不再 sleep，而是由每 10 分钟的 tick 隔开（1 步 = 1 个子请求）
- 设备参数与插件一致：`uuid=userid`、`mid=十进制(md5(userid))`、`dfid=-`，`task/submit` 的 `ticket = md5(userid + 2238 + 秒 + "t6us8yan^mEtWj7P")`
- `61016` = 今日已领（按「已领取过」处理，不报错）
- `11005` = 无领取资格；`11002` = token 失效，会自动走 `/v5/login_by_token` 刷新一次并写回 KV

### 金币任务（`src/kugou/coin.js` + `src/coin.js`）

Worker 内置版金币任务，和豪华 VIP 共用网关与签名（`request()`）：

| 接口 | 作用 |
|---|---|
| `POST /task/submit` | 领任务奖励（必须带完整 body + `ticket`） |
| `POST /task/signon` | 金币签到，body `{"code":"YYYYMMDD"}`，7 日阶梯 100→450 |
| `GET /task/info?taskid=` | 单任务进度：宝箱冷却、餐补时段、已领次数 |
| `GET /user/info` | 金币余额 / 总收益 |
| `POST /lottery/exchange` | 看广告换 1 次抽奖（`{"way":"ad"}`） |
| `POST /gift/excharge` | 兑换豪华 VIP |

- `task/submit` 完整 body：`{taskid,show_coins,show_miles,user_label,is_vip,extra,framework,appver:1069,ticket}`；只传 `taskid` 会返回 `50054`
- `ticket = md5(userid + taskid + 秒级时间 + "t6us8yan^mEtWj7P")`
- 餐补 1108 额外传 `meal_id`（早 1 / 午 2 / 晚 3 / 宵夜 4），服务端 `state=0` 即可领
- 自动任务：签到、看视频 9（≤24 次）、应用推广 45、新人 1109、抽奖 1107、宝箱 1105（每 10 分钟）、餐补 1108、浏览类各 1 次
- 遇到 `50003` / `50053` / `50048` / `50054` / `11005` 视为当日上限并停手；其它异常只停本轮，下一轮重试
- 兑换阶梯：`3518`（5000 币/天）→ `3422`（10000）→ `3458`（10000）→ `3408`（10000），每天兑满 2 天即止，`61016` 顺延下一个礼品
- 进度存 KV `coin_state` / `coin_state_std`，跨天自动重置；每日约 2 万币，兑换后余币留存

### 免费计划额度（实测/模拟数据）

| 项目 | 免费版上限 | 本 Worker 用量（单账号） |
|---|---|---|
| 每次调用 CPU | 10ms | tick 单次 JS 执行 ≤24 个子请求（网易云快进模式一条广告约 7 步 + 17s 等待，等待不耗 CPU） |
| 每次调用子请求 | 50 | **硬上限 24**（一条广告约 8 次 fetch，含公钥缓存） |
| 每天子请求 | 不限（按调用计） | 约 300 个（288 次 tick，每 5 分钟） |
| KV 写 | 1000/天 | 约 104 次/天（queue 1 次 + 金币状态按需 1 次） |
| KV 读 | 100k/天 | 约 720 次/天（每 tick 5 次：queue + plan_manual + 两套账号池 + 金币状态） |
| cron 条数 | 5 条/账号 | **1 条**（本账号共 2 条：kgcheckin 1 + workbuddy 1 → 2/5） |

- 单账号：全天任务约 09:00 前全部完成（概念版 11 步、豪华 VIP 12 步、金币 A 30 次、金币 B 约 40 次、宝箱 50 次、餐补 4 次、兑换 2 次）
- 2 个账号：全天约 304 个子请求，约 17:00 前完成；3 个账号：约 432 个 = 日容量上限，可能跑不满金币任务（宝箱 / 餐补 / 主流程不受影响）
- 网络全挂时：所有后台任务 1~3 次失败后自动终止，常驻任务按 10 分钟 / 30 分钟退避探测，全天 ≤432 次，不会失控重试

---

# 六、本地开发

```bash
npm run dev        # http://127.0.0.1:8787
curl -X POST 'http://127.0.0.1:8787/api/qr?type=netease' # 生成网易云扫码二维码
curl 'http://127.0.0.1:8787/probe'                     # 加密自检（含 WEAPI 固定向量）
npm test           # WEAPI 对照 + 网易云免费听歌状态机（含快进/兑换/风控兜底）+ 扫码登录离线测试
node verify-sim.mjs 2   # 原有酷狗整日模拟回归
npm run build:standalone   # 重新生成 standalone/index.js（wrangler dry-run 打包）
```

本地 KV 数据在 `.wrangler/state/`，已被 gitignore。

> 安全：**不要把本地的真实 KV id、`KGGNB` 账号串提交到仓库**。`wrangler.jsonc` 里提交的应是占位符 `REPLACE_WITH_KV_NAMESPACE_ID`。

---

# 七、常见问题

**Q：为什么 `/login` 要扫多次码？**
概念版 VIP、豪华 VIP、网易云云贝分别对应三套独立账号池（`userinfo` / `userinfo_std` / `netease_users`），互不干扰：概念版卡片用【酷狗概念版 APP】扫，豪华 VIP 卡片用【酷狗音乐 APP】扫，网易云卡片用【网易云音乐 APP】扫。扫错卡片会提示「类型不匹配」，重新生成即可。

**Q：网易云账号怎么添加？Cookie 失效怎么办？**
打开 `/login`，用【网易云音乐 APP】扫描「网易云音乐 · 云贝」卡片二维码并在手机上确认即可，无需手动复制 Cookie。若日志提示 `Cookie 已失效（code=301）`，回到 `/login` 重新扫码；重复扫码同一账号会更新 KV 里的登录态，不影响其它账号。

**Q：不扫「酷狗音乐」那张卡，豪华 VIP 还能领吗？**
能。`userinfo_std` 为空时会自动回退到概念版账号池（同一个酷狗账号的 token 也能读标准版接口）。状态页会标注「回退概念版账号池」；想两套完全隔离时，再用酷狗音乐 APP 扫一次即可切换。

**Q：豪华 VIP 进度卡在 `x/5` / 显示「未达标」？**
5 档任务每档 1000 币，攒满 5000 币才兑换 1 天。中途失败会保留已完成的档位，第二天接着做；「跳过」通常是周上限、账号上限或兑换间隔未到，日志里会写明原因。

**Q：为什么点了「立即领取」只跑了一小会儿？**
手动触发只推进当前这一步（流式日志会写明「本次已推进 N 个子请求」），剩余步骤由每 5 分钟一次的 tick 自动续跑；网易云任务开了快进模式，一次调用能跑完整条广告（约 19 秒），不用一直开着页面，稍后刷新状态页即可。

**Q：网易云现在每天都做什么？**
只做云贝中心「全天免费听歌」这一条线：`home/core` 读余额/商品价/广告入口 → 云贝不足时自动看「赚云贝」激励视频（一条约 19 秒，+600~1400 云贝）→ 余额够当前价（如 4500）时下单兑换 1 天 → 下一阶段（价格变 8000…）继续，最多 6 轮。签到、连签、任务领奖、看视频得云贝、浏览会员中心、社交互动/抽奖全部已移除。

**Q：每天能攒多少云贝？自动兑换能成吗？**
「赚云贝」一条广告实测 +600~1400 云贝（`yunbeiAdInfo.amount` 动态），3~4 条够 4500，每天有广告次数上限（`limit=true` 即「今日广告已达上限」）。广告领奖（`ad/get → start → click → video → rights/gain`）已用 Worker 实测到账；**自动下单兑换目前会被风控拦下**：`/eapi/ordering/web/digital` 需要 App 安全 SDK 生成的 `checkToken`（= `X-antiCheatToken`，170 位 hex，一次性），缺失返回 `407 需重新验证您的身份信息`。云贝够时在 App 里点一次「立即兑换 → 确认」即可（兑换后 `home/core` 的 `price/skuId/eSource` 会切到下一档）。

**Q：每天什么时候跑完？**
00:10 起网易云免费听歌（`home/core` → 赚云贝广告 → 兑换）、01:10 起概念版签到、01:20 起豪华 VIP + 金币批次 A、02:40 起金币批次 B，都由每 5 分钟一次的 tick 分步推进（网易云快进模式一条广告 1 个 tick）；宝箱 / 餐补按到点时间全天进行。可到 Cloudflare 面板 → Workers → kgcheckin → Logs 查看每次 tick 的日志。

**Q：之前能跑通，为什么要改成队列？**
旧版一条 cron 里连续打几十个请求，单次 CPU 实测 20~63ms，超过免费版 10ms 上限（超了会被 1102 终止，表现为任务随机漏跑）。现在每次调用最多 24 个子请求（网易云快进模式一条广告约 8 次 fetch + 17s 等待），进度全部落 KV，跨 tick 续跑，额度上更稳。

**Q：同一个酷狗账号概念版和豪华 VIP 都加，会冲突吗？**
不会。两边是不同 KV key、不同账号池、不同接口（同一条 tick cron 按北京时间分别推进）；同一个账号也可以既签到又领豪华 VIP。

**Q：Summary 里没有二维码 / 日志里没有直链？**
看「发布二维码图片」这一步是否成功。失败通常是 `permissions: contents: write` 被改掉，或仓库禁用了 Actions 写权限（Settings → Actions → General → Workflow permissions 选 Read and write）。

**Q：二维码扫不出来？**
用运行页 **Summary** 里那张图，或复制日志里的 `raw.githubusercontent.com/.../qr.png` 直链在浏览器打开（点开就是 PNG 原图，不经过压缩包）。别用截图缩略图。

**Q：二维码过期了？**
2 分钟有效。重新 **Run workflow** 即可，会生成新码与新直链。

**Q：写入 Secret 那步失败（403 / 401）？**
`KGGNB_PAT` 权限不足或已过期。重新建 classic 令牌（勾 `repo`），覆盖 Secret `KGGNB_PAT`。`gh secret set` 只需要 `repo` 范围，不需要 `workflow`。

**Q：金币脚本报 `11002 请先登录`？**
平台参数用错（lite 参数）或 token 失效。确认用仓库里的 v3.7 脚本，并重新扫码取号。

**Q：`workers.dev` 打不开 / 报 `error code: 1101`？**
先绑定自定义域名：**Workers → kgcheckin → Settings → Domains & Routes → Add custom domain**。大陆网络常见打不开；另外偶发 `*.workers.dev` 路由异常（脚本本身正常，同一 Worker 的自定义域名可访问），换自定义域名即可，cron 不受影响。

**Q：fork 后定时任务不跑？**
Settings → Actions → General → **Enable actions**；fork 仓库 60 天无提交会自动暂停定时，随便提交一次即恢复。

---

# 免责声明

仅供个人学习研究使用，请勿用于商业用途。使用本项目所产生的任何后果由使用者自行承担。请尊重版权，支持正版。

# License

基于原项目移植，版权归原作者所有。
