package poc;

import com.github.unidbg.AndroidEmulator;
import com.github.unidbg.linux.android.AndroidEmulatorBuilder;
import com.github.unidbg.linux.android.AndroidResolver;
import com.github.unidbg.linux.android.dvm.DalvikModule;
import com.github.unidbg.linux.android.dvm.DvmClass;
import com.github.unidbg.linux.android.dvm.DvmObject;
import com.github.unidbg.linux.android.dvm.VM;
import com.github.unidbg.linux.android.dvm.array.ArrayObject;
import com.github.unidbg.memory.Memory;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.File;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.security.MessageDigest;
import java.time.Duration;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.Executors;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Cloud checkToken mint service.
 *
 * POST /mint  (header x-mint-secret: <secret>)  body {"need": N}
 *   -> {"tokens":["<hex>", ...]}
 *
 * Flow per batch:
 *   1) native w238jfd9349jdj394 -> /v2/m/d request body (rdata/rk)
 *   2) POST https://ac.dun.163.com/v2/m/d -> dt
 *   3) locally generate N seeds (SDK t.a()) and encode {r:5,d:dt,b:seed} with SDK q.b()
 *      All N tokens share one fresh dt; each token is one-time-use on NetEase side.
 */
public class MintServer {
    static final String UA = "NeteaseMusic/9.6.50.261228131914(9006050);Dalvik/2.1.0 (Linux; U; Android 12; Redmi K30 Pro Build/SKQ1.211006.001)";
    static final String APPKEY = System.getProperty("appkey", "YD00000558929251");
    static final int[] KEY = {31, 125, 244, 60, 32, 48};
    static final HttpClient HTTP = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(8)).build();

    static final Object MINT_LOCK = new Object();
    static AndroidEmulator emulator;
    static VM vm;
    static DvmClass factory;
    static DvmObject<?> ctx;
    static int counter = 0;
    static String stateTid = "";
    static String stateDt = "";

    static void initNative() throws Exception {
        File apk = new File(System.getProperty("apk", "mobsec_min.apk"));
        File so = new File(System.getProperty("so", "libnetmobsec-4.4.7.so"));
        if (!so.exists()) so = new File("C:/Users/User/AppData/Local/Temp/opencode/libnetmobsec-4.4.7.so");
        emulator = AndroidEmulatorBuilder.for64Bit().setProcessName("com.netease.cloudmusic").build();
        Memory memory = emulator.getMemory();
        memory.setLibraryResolver(new AndroidResolver(23));
        vm = emulator.createDalvikVM(apk.exists() ? apk : null);
        vm.setJni(new EmulatedJni(vm));
        vm.setVerbose(false);
        DalvikModule dm = vm.loadLibrary(so, true);
        dm.callJNI_OnLoad(emulator);
        factory = vm.resolveClass("com/netease/mobsec/factory/JNIFactory");
        ctx = vm.resolveClass("android/content/Context").newObject(null);
        System.err.println("[mint] native loaded: apk=" + apk.getAbsolutePath() + " so=" + so.getAbsolutePath());
    }

    static byte[] longBytes(long v) {
        byte[] b = new byte[8];
        for (int i = 7; i >= 0; i--) { b[i] = (byte) (v & 0xff); v >>= 8; }
        return b;
    }

    static byte[] mix(byte[] a, byte[] b) {
        int len = a.length * 2;
        byte[] out = new byte[len];
        for (int i = 0; i < len; i++) {
            int k = i / 2;
            int x = a[k] & 0xff, y = b[k] & 0xff;
            if (i % 2 == 0) {
                out[i] = (byte) (((x & 128) >>> 0) | ((y & 128) >>> 1) | ((y & 16) >>> 4) | ((y & 32) >>> 3) | ((y & 64) >>> 2) | ((x & 16) >>> 3) | ((x & 32) >>> 2) | ((x & 64) >>> 1));
            } else {
                out[i] = (byte) (((x & 8) << 4) | ((y & 8) << 3) | ((y & 1) << 0) | ((y & 2) << 1) | ((y & 4) << 2) | ((x & 1) << 1) | ((x & 2) << 2) | ((x & 4) << 3));
            }
        }
        return out;
    }

    static String makeSeed() throws Exception {
        byte[] t = longBytes(System.currentTimeMillis());
        byte[] u = longBytes(UUID.randomUUID().getLeastSignificantBits());
        byte[] a2 = mix(t, u);
        byte[] suffix = "7pNRBg3m2HgFFIuxSjcxnlGvyRGAnrBY".getBytes(StandardCharsets.UTF_8);
        byte[] all = new byte[a2.length + suffix.length];
        System.arraycopy(a2, 0, all, 0, a2.length);
        System.arraycopy(suffix, 0, all, a2.length, suffix.length);
        byte[] md5 = MessageDigest.getInstance("MD5").digest(all);
        byte[] out = new byte[24];
        System.arraycopy(md5, 0, out, 0, 8);
        System.arraycopy(a2, 0, out, 8, 16);
        return Base64.getEncoder().encodeToString(out);
    }

    static String encodeCheckToken(int r, String dt, String seed) throws Exception {
        String json = "{\"r\":" + r + ",\"d\":\"" + dt + "\",\"b\":\"" + seed + "\"}";
        byte[] b = json.getBytes(StandardCharsets.UTF_8);
        StringBuilder sb = new StringBuilder(b.length * 2);
        for (int i = 0; i < b.length; i++) {
            int v = (0 - ((b[i] & 0xff) ^ KEY[i % 6])) & 0xff;
            sb.append(String.format("%02x", v));
        }
        return sb.toString();
    }

    static String uuidHex() {
        return UUID.randomUUID().toString().replace("-", "");
    }

    static String re(String s, String key) {
        Matcher m = Pattern.compile("\"" + key + "\"\\s*:\\s*\"([^\"]*)\"").matcher(s);
        return m.find() ? m.group(1) : "";
    }

    static String postDun(String host, String body) throws Exception {
        String form = "d=" + URLEncoder.encode(body, "UTF-8");
        HttpRequest req = HttpRequest.newBuilder(URI.create("https://ac.dun.163.com" + host))
                .timeout(Duration.ofSeconds(10))
                .header("Content-Type", "application/x-www-form-urlencoded")
                .header("User-Agent", UA)
                .POST(HttpRequest.BodyPublishers.ofString(form))
                .build();
        return HTTP.send(req, HttpResponse.BodyHandlers.ofString()).body();
    }

    static String mintNativeBody() {
        String seed = "";
        String tb = uuidHex();
        try { seed = makeSeed(); } catch (Exception e) { throw new RuntimeException(e); }
        long now = System.currentTimeMillis() / 1000;
        String[] args14 = {
                "200", "A4.4.7.16", "",
                seed, tb, Long.toString(now), Integer.toString(counter++),
                stateTid, stateDt, APPKEY, "", "", "", "true"
        };
        DvmObject<?> r1 = factory.callStaticJniMethodObject(emulator,
                "w238jfd9349jdj394(Ljava/lang/Object;[Ljava/lang/String;)Ljava/lang/String;",
                ctx, ArrayObject.newStringArray(vm, args14));
        return r1 == null ? null : String.valueOf(r1.getValue());
    }

    static List<String> mintTokens(int need) throws Exception {
        synchronized (MINT_LOCK) {
            String body = null;
            String resp = "";
            String dt = "";
            for (int attempt = 0; attempt < 3 && dt.isEmpty(); attempt++) {
                body = mintNativeBody();
                if (body == null || body.isEmpty() || "null".equals(body)) {
                    // re-init emulator on native failure
                    try { initNative(); } catch (Exception ignore) {}
                    continue;
                }
                resp = postDun("/v2/m/d", body);
                dt = re(resp, "dt");
                String tid = re(resp, "tid");
                if (!dt.isEmpty()) {
                    if (!tid.isEmpty()) stateTid = tid;
                    stateDt = dt;
                } else if (attempt == 1) {
                    try { resp = postDun("/v2/m/d", body); dt = re(resp, "dt"); } catch (Exception ignore) {}
                }
            }
            if (dt.isEmpty()) throw new RuntimeException("no dt in response: " + resp);
            List<String> tokens = new ArrayList<>();
            for (int i = 0; i < need; i++) {
                String seed = makeSeed();
                tokens.add(encodeCheckToken(5, dt, seed));
            }
            return tokens;
        }
    }

    static void send(HttpExchange ex, int status, String body) throws java.io.IOException {
        byte[] b = body.getBytes(StandardCharsets.UTF_8);
        ex.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
        ex.sendResponseHeaders(status, b.length);
        try (OutputStream os = ex.getResponseBody()) { os.write(b); }
    }

    public static void main(String[] args) throws Exception {
        int port = Integer.parseInt(System.getenv().getOrDefault("PORT", args.length > 0 ? args[0] : "8787"));
        String secret = System.getenv().getOrDefault("MINT_SECRET", "");
        initNative();
        HttpServer server = HttpServer.create(new InetSocketAddress("0.0.0.0", port), 0);
        server.setExecutor(Executors.newFixedThreadPool(4));
        server.createContext("/health", ex -> send(ex, 200, "{\"ok\":true}"));
        server.createContext("/mint", ex -> {
            try {
                if (!"POST".equalsIgnoreCase(ex.getRequestMethod())) {
                    send(ex, 405, "{\"error\":\"method not allowed\"}");
                    return;
                }
                if (!secret.isEmpty()) {
                    String got = ex.getRequestHeaders().getFirst("x-mint-secret");
                    if (got == null) got = ex.getRequestHeaders().getFirst("X-Mint-Secret");
                    if (!secret.equals(got)) {
                        send(ex, 401, "{\"error\":\"bad secret\"}");
                        return;
                    }
                }
                String reqBody = new String(ex.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
                int need = 1;
                Matcher m = Pattern.compile("\"need\"\\s*:\\s*(\\d+)").matcher(reqBody);
                if (m.find()) need = Integer.parseInt(m.group(1));
                need = Math.max(1, Math.min(need, 50));
                long t0 = System.currentTimeMillis();
                List<String> tokens = mintTokens(need);
                StringBuilder sb = new StringBuilder("{\"tokens\":[");
                for (int i = 0; i < tokens.size(); i++) {
                    if (i > 0) sb.append(',');
                    sb.append('"').append(tokens.get(i)).append('"');
                }
                sb.append("]}");
                System.err.println("[mint] need=" + need + " took=" + (System.currentTimeMillis() - t0) + "ms");
                send(ex, 200, sb.toString());
            } catch (Throwable t) {
                t.printStackTrace();
                try { send(ex, 500, "{\"error\":\"" + String.valueOf(t.getMessage()).replace("\"", "'") + "\"}"); } catch (Exception ignore) {}
            }
        });
        server.start();
        System.err.println("[mint] listening on 0.0.0.0:" + port);
    }
}
