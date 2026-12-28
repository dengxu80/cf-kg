# mint-server · unidbg 云端 checkToken 铸造服务

替代 root 手机 + Frida 的纯软件方案：在无 Android 设备的环境里，用 [unidbg](https://github.com/zhkl0228/unidbg) 加载并模拟执行网易云音乐内置的 `libnetmobsec-4.4.7.so`，完成易盾 WatchMan 的 `checkToken` 铸造。

## 原理

1. 调用 native `JNIFactory.w238jfd9349jdj394(Context, String[14])` 生成 `/v2/m/d` 请求体（`rdata/rk`）；
2. `POST https://ac.dun.163.com/v2/m/d`，取服务端返回的 `dt`；
3. 按 SDK `com.netease.mobsec.h.t` 生成 24 字节 `seed`，按 `h.q` 的逐字节 `0-(byte ^ KEY[i%6])` 编码 JSON `{"r":5,"d":dt,"b":seed}` 为 hex，得到 checkToken；
4. Worker 下单时用 `X-antiCheatToken` + 表单 `checkToken` 携带，一次有效。

关键参数：`initShield` product key 为 `YD00000558929251`（来自 APK 反编译调用点 `me0/c`、`hp3/r1`），缺少它 native 会报 `470 integration error` / `Json::LogicError`。

## 构建与运行

依赖 JDK 17、Maven（或直接使用仓库外构建好的 `target/mint-server.jar`）。

```bash
cd mint-server
mvn -q -DskipTests package

# 本地跑（Windows 下 so 参数必须为绝对路径）
MINT_SECRET='自定义密钥' PORT=8787 \
  java -Xmx512m -Dso=/abs/path/to/libnetmobsec-4.4.7.so -jar target/mint-server.jar
```

Linux 容器（无需 Android SDK / root）：

```bash
docker build -t kg-mint .
docker run -d --name kg-mint -p 8787:8787 -e MINT_SECRET='自定义密钥' kg-mint
```

> 服务需以 HTTPS 暴露给 Cloudflare Worker（可用 Nginx/Caddy 反代或 Cloudflare Tunnel）。
> `libnetmobsec-4.4.7.so` 随仓库提供，用于本地实验环境；体积很小（约 1.1 MB）。
> `mobsec_min.apk`（仅需 `classes7.dex`）为可选，缺失时 unidbg 仍可仅加载 so 运行；如有可放在同目录并通过 `-Dapk=mobsec_min.apk` 传入。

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
| 铸造耗时 | 首次 ~1.0 s，后续 ~80 ms/批（2/5/15 枚） |
| 安全校验 | 错误 secret 返回 `401 {"error":"bad secret"}` |
