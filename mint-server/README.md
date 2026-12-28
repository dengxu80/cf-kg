# mint-server · unidbg 云端 checkToken 铸造服务

替代 root 手机 + Frida 的纯软件方案：在无 Android 设备的环境里，用 [unidbg](https://github.com/zhkl0228/unidbg) 加载并模拟执行网易云音乐内置的 `libnetmobsec-4.4.7.so`，完成易盾 WatchMan 的 `checkToken` 铸造。

## 原理

1. 调用 native `JNIFactory.w238jfd9349jdj394(Context, String[14])` 生成 `/v2/m/d` 请求体（`rdata/rk`）；
2. `POST https://ac.dun.163.com/v2/m/d`，取服务端返回的 `dt`；
3. 按 SDK `com.netease.mobsec.h.t` 生成 24 字节 `seed`，按 `h.q` 的逐字节 `0-(byte ^ KEY[i%6])` 编码 JSON `{"r":5,"d":dt,"b":seed}` 为 hex，得到 checkToken；
4. Worker 下单时用 `X-antiCheatToken` + 表单 `checkToken` 携带，一次有效。

关键参数：`initShield` product key 为 `YD00000558929251`（来自 APK 反编译调用点 `me0/c`、`hp3/r1`），缺少它 native 会报 `470 integration error` / `Json::LogicError`。

## 构建与运行

依赖 JDK 17、Maven（或直接用 Docker 多阶段构建，无需本机安装 JDK/Maven）。

```bash
cd mint-server
mvn -q -DskipTests package

# 本地跑（Windows 下 so 参数必须为绝对路径；512MB 机器建议 -Xmx256m）
MINT_SECRET='自定义密钥' PORT=8787 \
  java -Xmx256m -Dso=/abs/path/to/libnetmobsec-4.4.7.so -jar target/mint-server.jar
```

Linux 容器（无需 Android SDK / root；Dockerfile 内置 Maven 构建）：

```bash
docker build -t kg-mint .
docker run -d --name kg-mint -p 8787:8787 -e MINT_SECRET='自定义密钥' kg-mint
```

## GitHub Actions 定时预铸（当前推荐，零服务器免卡）

根目录 `.github/workflows/mint-tokens.yml` 在 `windows-latest` runner 上执行 `mvn -q -B -DskipTests package` 并启动本服务，`POST /mint` 取一批 token 后推送到 Worker 的 `POST /api/mint/pool` 写入 KV `netease_check_tokens`。需要仓库 Secret `MINT_PUSH_SECRET`（与 KV `mint_push_secret` 相同）与可选 Variable `MINT_PUSH_URL`。已实测：Actions 一次铸造 20 枚（170 位 hex），推送后 KV 池 40 枚，新 token 排在最前且下单接口返回 `400 云贝余额不足`（风控通过）。

> 注：`unicorn:1.0.15` 的 `natives/linux_64/libunicorn_java.so` 在本机/runner 上 dlopen 报 `undefined symbol: helper_div_i32`，Linux runner 不可用；Windows runner 的 `natives/windows_64/unicorn_java.dll` 正常。这也是本机 Windows 下 `-Dso=...` 需用绝对路径之外唯一需要的平台注意事项。

## 免费部署到 Render（无需服务器；实测创建时需绑卡做 $1 预授权验证）

仓库根目录已带 `render.yaml`：

1. Fork 本仓库到 GitHub；
2. Render 控制台 → **New → Blueprint** → 连接仓库，自动创建 `kg-mint`（Docker，rootDir `mint-server`，plan free）；
   或手动新建 **Web Service**：Root Directory=`mint-server`，Runtime=Docker，Instance Type=Free；
3. 填环境变量 `MINT_SECRET=<自定义密钥>`，部署完成后拿到 `https://xxx.onrender.com`；
4. Worker 侧配置：

```bash
npx wrangler kv key put mint_endpoint 'https://xxx.onrender.com/mint' --binding KG_KV --remote
npx wrangler kv key put mint_secret '自定义密钥' --binding KG_KV --remote
```

限制与对策：
- Render Free 为 512MB 内存 / 0.1 CPU / 750 小时/月，本服务 `-Xmx256m` 实测 RSS 约 130MB、`-Xmx128m` 实测 RSS 约 126MB 均可正常铸造；
- 实测 2026-12-28 新账号创建 Web Service 时会弹出 Add Card，要求绑卡做 $1 临时预授权（不扣费）；不想绑卡可改用 Back4App Containers（256MB / 0.25 CPU，免卡，但免费实例可能定期休眠/重启，需实测）；
- 空闲 15 分钟睡眠、冷启动约 1 分钟：Worker tick 每 5 分钟会 GET `/health` 保活；即使睡眠，Worker 的铸造请求也设置了 60s 超时，失败时回退 KV token 池；
- 其他平台对比见根目录 `README.md`「自动补 token」小节。

> `libnetmobsec-4.4.7.so` 随仓库提供，体积约 1.1 MB；`mobsec_min.apk` 为可选（缺失时 unidbg 仅加载 so 即可运行）。

## 接口

- `GET /health` → `{"ok":true}`
- `POST /mint`
  - Header：`x-mint-secret: <MINT_SECRET>`（未设置 `MINT_SECRET` 时不校验，生产务必设置）
  - Body：`{"need": 1..50}`
  - 返回：`{"tokens":["<hex>", ...]}`

```bash
curl -s -X POST http://127.0.0.1:8787/mint \
  -H 'content-type: application/json' -H 'x-mint-secret: 自定义密钥' \
  -d '{"need":3}'
```

## Worker 侧配置

```bash
npx wrangler kv key put mint_endpoint 'https://你的服务地址/mint' --binding KG_KV --remote
npx wrangler kv key put mint_secret '自定义密钥' --binding KG_KV --remote
```

配置后：
- 每次兑换下单前 `takePoolCheckToken()` 会通过 `fetchFreshTokens()` 即时铸造 1 枚（约 80–1000 ms，首次加载 so 较慢）；
- 池余量触发时仍可用 `tryReplenishTokens()` 批量补货；
- 未配置 `mint_endpoint` 时行为不变，只发企业微信续 token 提醒。

## 已验证结果（2026-12-28，本机实测）

| 步骤 | 结果 |
|---|---|
| 空 checkToken 下单 | `{"code":407,"msg":"为保障交易安全，需重新验证您的身份信息"}` |
| unidbg 铸造 token 下单（余额不足账号 1414155062） | `{"code":400,"msg":"云贝余额不足"}`（风控已通过） |
| 同一 token 立即重放 | `{"code":407}`（一次性，符合预期） |
| 铸造耗时 | 首次 ~1.0 s，后续 ~80 ms/批（2/5/15 枚）；`-Xmx256m` 下 RSS 约 130MB |
| 安全校验 | 错误 secret 返回 `401 {"error":"bad secret"}` |
