package poc;

import com.github.unidbg.linux.android.dvm.AbstractJni;
import com.github.unidbg.linux.android.dvm.BaseVM;
import com.github.unidbg.linux.android.dvm.DvmClass;
import com.github.unidbg.linux.android.dvm.DvmField;
import com.github.unidbg.linux.android.dvm.DvmMethod;
import com.github.unidbg.linux.android.dvm.DvmObject;
import com.github.unidbg.linux.android.dvm.StringObject;
import com.github.unidbg.linux.android.dvm.VaList;
import com.github.unidbg.linux.android.dvm.VM;

public class EmulatedJni extends AbstractJni {
    private final VM vm;

    public EmulatedJni(VM vm) {
        this.vm = vm;
    }

    private DvmObject<?> obj(String cls) {
        return vm.resolveClass(cls).newObject(null);
    }

    @Override
    public DvmObject<?> callObjectMethodV(BaseVM vm, DvmObject<?> dvmObject, String signature, VaList vaList) {
        System.out.println("[JNI-CALL] " + (dvmObject == null ? "null" : dvmObject.getObjectType().getClassName()) + " :: " + signature);
        switch (signature) {
            case "android/content/Context->getResources()Landroid/content/res/Resources;":
                return obj("android/content/res/Resources");
            case "android/content/res/Resources->getConfiguration()Landroid/content/res/Configuration;":
                return obj("android/content/res/Configuration");
            case "android/content/res/Resources->getDisplayMetrics()Landroid/util/DisplayMetrics;":
                return obj("android/util/DisplayMetrics");
            case "android/content/Context->getApplicationContext()Landroid/content/Context;":
                return dvmObject;
            case "android/content/Context->getPackageName()Ljava/lang/String;":
                return new StringObject(vm, "com.netease.cloudmusic");
            case "android/content/Context->getApplicationInfo()Landroid/content/pm/ApplicationInfo;":
                return obj("android/content/pm/ApplicationInfo");
            case "android/content/Context->getSystemService(Ljava/lang/String;)Ljava/lang/Object;": {
                Object a0 = vaList.getObjectArg(0);
                String svc = a0 instanceof StringObject ? String.valueOf(((StringObject) a0).getValue()) : String.valueOf(a0);
                System.out.println("  getSystemService(" + svc + ")");
                switch (svc) {
                    case "phone": return obj("android/telephony/TelephonyManager");
                    case "connectivity": return obj("android/net/ConnectivityManager");
                    case "wifi": return obj("android/net/wifi/WifiManager");
                    case "window": return obj("android/view/WindowManager");
                    case "display": return obj("android/hardware/display/DisplayManager");
                    case "sensor": return obj("android/hardware/SensorManager");
                    case "activity": return obj("android/app/ActivityManager");
                    case "package": return obj("android/content/pm/PackageManager");
                    case "audio": return obj("android/media/AudioManager");
                    case "bluetooth": return obj("android/bluetooth/BluetoothAdapter");
                    case "location": return obj("android/location/LocationManager");
                    case "keyguard": return obj("android/app/KeyguardManager");
                    case "ime": return obj("android/view/inputmethod/InputMethodManager");
                    case "accessibility": return obj("android/view/accessibility/AccessibilityManager");
                    case "batterymanager": return obj("android/os/BatteryManager");
                    case "user": return obj("android/os/UserManager");
                    case "bluetooth_manager": return obj("android/bluetooth/BluetoothManager");
                    default: return obj("java/lang/Object");
                }
            }
            case "android/content/Context->getFilesDir()Ljava/io/File;":
                return obj("java/io/File");
            case "android/content/Context->getCacheDir()Ljava/io/File;":
                return obj("java/io/File");
            case "java/io/File->getAbsolutePath()Ljava/lang/String;":
                return new StringObject(vm, "/data/user/0/com.netease.cloudmusic/files");
            case "java/io/File->getPath()Ljava/lang/String;":
                return new StringObject(vm, "/data/user/0/com.netease.cloudmusic/files");
            case "android/telephony/TelephonyManager->getDeviceId()Ljava/lang/String;":
            case "android/telephony/TelephonyManager->getImei()Ljava/lang/String;":
                return new StringObject(vm, "860000000000001");
            case "android/telephony/TelephonyManager->getMeid()Ljava/lang/String;":
                return new StringObject(vm, "860000000000001");
            case "android/telephony/TelephonyManager->getSubscriberId()Ljava/lang/String;":
                return new StringObject(vm, "460000000000001");
            case "android/telephony/TelephonyManager->getSimSerialNumber()Ljava/lang/String;":
                return new StringObject(vm, "89860000000000000000");
            case "android/telephony/TelephonyManager->getSimOperator()Ljava/lang/String;":
            case "android/telephony/TelephonyManager->getNetworkOperator()Ljava/lang/String;":
                return new StringObject(vm, "46000");
            case "android/telephony/TelephonyManager->getSimOperatorName()Ljava/lang/String;":
            case "android/telephony/TelephonyManager->getNetworkOperatorName()Ljava/lang/String;":
                return new StringObject(vm, "CMCC");
            case "android/telephony/TelephonyManager->getLine1Number()Ljava/lang/String;":
            case "android/telephony/TelephonyManager->getVoiceMailNumber()Ljava/lang/String;":
                return new StringObject(vm, "");
            case "android/telephony/TelephonyManager->getSimCountryIso()Ljava/lang/String;":
            case "android/telephony/TelephonyManager->getNetworkCountryIso()Ljava/lang/String;":
                return new StringObject(vm, "cn");
            case "android/net/ConnectivityManager->getActiveNetworkInfo()Landroid/net/NetworkInfo;":
                return obj("android/net/NetworkInfo");
            case "android/net/NetworkInfo->getTypeName()Ljava/lang/String;":
                return new StringObject(vm, "WIFI");
            case "android/net/NetworkInfo->getSubtypeName()Ljava/lang/String;":
                return new StringObject(vm, "");
            case "android/net/NetworkInfo->getExtraInfo()Ljava/lang/String;":
                return new StringObject(vm, "AndroidWifi");
            case "android/content/Context->getContentResolver()Landroid/content/ContentResolver;":
                return obj("android/content/ContentResolver");
            case "android/content/Context->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;":
                return obj("android/content/SharedPreferences");
            case "android/content/pm/PackageManager->getInstalledApplications(I)Ljava/util/List;":
            case "android/content/pm/PackageManager->getInstalledPackages(I)Ljava/util/List;":
                return new com.github.unidbg.linux.android.dvm.ArrayListObject(vm, java.util.Collections.emptyList());
            case "java/util/List->iterator()Ljava/util/Iterator;":
            case "java/util/Collection->iterator()Ljava/util/Iterator;":
                return obj("java/util/Iterator");
            case "android/content/pm/Signature->toByteArray()[B":
                return new com.github.unidbg.linux.android.dvm.array.ByteArray(vm, new byte[]{
                        (byte) 0x30, (byte) 0x82, (byte) 0x02, (byte) 0x10, (byte) 0x30, (byte) 0x82, (byte) 0x01, (byte) 0x79, (byte) 0x02, (byte) 0x01, (byte) 0x01, (byte) 0x30, (byte) 0x0d, (byte) 0x06, (byte) 0x09, (byte) 0x2a
                });
            case "android/content/pm/PackageManager->getPackageInfo(Ljava/lang/String;I)Landroid/content/pm/PackageInfo;":
                return obj("android/content/pm/PackageInfo");
            case "android/content/pm/PackageManager->getApplicationInfo(Ljava/lang/String;I)Landroid/content/pm/ApplicationInfo;":
                return obj("android/content/pm/ApplicationInfo");
            case "android/content/SharedPreferences->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;":
                return new StringObject(vm, vaList.getObjectArg(1) instanceof StringObject ? String.valueOf(((StringObject) vaList.getObjectArg(1)).getValue()) : "");
            case "android/content/SharedPreferences->edit()Landroid/content/SharedPreferences$Editor;":
                return obj("android/content/SharedPreferences$Editor");
            case "android/content/SharedPreferences$Editor->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;":
                return dvmObject;
            case "android/content/SharedPreferences$Editor->putLong(Ljava/lang/String;J)Landroid/content/SharedPreferences$Editor;":
                return dvmObject;
            case "android/content/SharedPreferences$Editor->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;":
                return dvmObject;
            case "android/content/SharedPreferences$Editor->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;":
                return dvmObject;
            default:
                return super.callObjectMethodV(vm, dvmObject, signature, vaList);
        }
    }

    @Override
    public int callIntMethodV(BaseVM vm, DvmObject<?> dvmObject, String signature, VaList vaList) {
        System.out.println("[JNI-CALL-INT] " + (dvmObject == null ? "null" : dvmObject.getObjectType().getClassName()) + " :: " + signature);
        switch (signature) {
            case "android/content/SharedPreferences->getInt(Ljava/lang/String;I)I":
                return vaList.getIntArg(1);
            case "android/content/Context->checkCallingOrSelfPermission(Ljava/lang/String;)I":
            case "android/content/Context->checkPermission(Ljava/lang/String;II)I":
            case "android/content/Context->checkSelfPermission(Ljava/lang/String;)I":
                return 0; // PERMISSION_GRANTED
            case "android/content/pm/PackageInfo->hashCode()I":
                return 0;
            case "android/content/pm/Signature->hashCode()I":
                return 0x12345678;
            case "java/util/List->size()I":
            case "java/util/Collection->size()I":
            case "java/util/ArrayList->size()I":
                return 0;
            case "android/telephony/TelephonyManager->getSimState()I":
                return 5; // SIM_STATE_READY
            case "android/telephony/TelephonyManager->getNetworkType()I":
            case "android/telephony/TelephonyManager->getDataNetworkType()I":
                return 13; // LTE
            case "android/telephony/TelephonyManager->getPhoneType()I":
                return 1; // GSM
            case "android/net/NetworkInfo->getType()I":
                return 1; // WIFI
            case "android/net/NetworkInfo->getSubtype()I":
                return 0;
            case "android/net/NetworkInfo->getState()I":
                return 1; // CONNECTED (enum ordinal)
            case "android/os/BatteryManager->getIntProperty(I)I": {
                int prop = vaList.getIntArg(0);
                if (prop == 4) return 85; // BATTERY_PROPERTY_CAPACITY
                if (prop == 6) return 2;  // BATTERY_STATUS_CHARGING? (BatteryManager.BATTERY_STATUS_*)
                return 0;
            }
            default:
                return super.callIntMethodV(vm, dvmObject, signature, vaList);
        }
    }

    @Override
    public long callLongMethodV(BaseVM vm, DvmObject<?> dvmObject, String signature, VaList vaList) {
        System.out.println("[JNI-CALL-LONG] " + (dvmObject == null ? "null" : dvmObject.getObjectType().getClassName()) + " :: " + signature);
        switch (signature) {
            case "android/content/SharedPreferences->getLong(Ljava/lang/String;J)J":
                return vaList.getLongArg(1);
            default:
                return super.callLongMethodV(vm, dvmObject, signature, vaList);
        }
    }

    @Override
    public boolean callBooleanMethodV(BaseVM vm, DvmObject<?> dvmObject, String signature, VaList vaList) {
        System.out.println("[JNI-CALL-BOOL] " + (dvmObject == null ? "null" : dvmObject.getObjectType().getClassName()) + " :: " + signature);
        switch (signature) {
            case "android/content/SharedPreferences->getBoolean(Ljava/lang/String;Z)Z":
                return vaList.getIntArg(1) != 0;
            case "android/net/NetworkInfo->isAvailable()Z":
            case "android/net/NetworkInfo->isConnected()Z":
                return true;
            case "android/os/BatteryManager->isCharging()Z":
                return true;
            case "android/os/BatteryManager->isCharged()Z":
                return false;
            case "android/app/KeyguardManager->inKeyguardRestrictedInputMode()Z":
            case "android/app/KeyguardManager->isKeyguardLocked()Z":
                return false;
            case "android/os/PowerManager->isInteractive()Z":
            case "android/os/PowerManager->isScreenOn()Z":
                return true;
            case "android/net/wifi/WifiManager->isWifiEnabled()Z":
                return true;
            case "android/net/NetworkInfo->isRoaming()Z":
                return false;
            case "java/util/Enumeration->hasMoreElements()Z":
            case "java/util/Iterator->hasNext()Z":
                return false;
            case "java/util/List->isEmpty()Z":
            case "java/util/Collection->isEmpty()Z":
                return true;
            case "android/view/accessibility/AccessibilityManager->isEnabled()Z":
            case "android/view/accessibility/AccessibilityManager->isTouchExplorationEnabled()Z":
                return false;
            case "java/io/File->exists()Z":
                return false;
            case "java/io/File->mkdirs()Z":
                return false;
            case "java/io/File->mkdir()Z":
                return false;
            default:
                return super.callBooleanMethodV(vm, dvmObject, signature, vaList);
        }
    }

    @Override
    public void callVoidMethodV(BaseVM vm, DvmObject<?> dvmObject, String signature, VaList vaList) {
        System.out.println("[JNI-CALL-VOID] " + (dvmObject == null ? "null" : dvmObject.getObjectType().getClassName()) + " :: " + signature);
        switch (signature) {
            case "android/content/SharedPreferences$Editor->commit()Z":
            case "android/content/SharedPreferences$Editor->apply()V":
                return;
            default:
                super.callVoidMethodV(vm, dvmObject, signature, vaList);
        }
    }

    @Override
    public int getIntField(BaseVM vm, DvmObject<?> dvmObject, DvmField field) {
        System.out.println("[JNI-FIELD-INT] " + dvmObject.getObjectType().getClassName() + " :: " + field);
        String cls = dvmObject.getObjectType().getClassName();
        String name = field.getFieldName();
        if (cls.equals("android/content/res/Configuration")) {
            if (name.equals("densityDpi")) return 420;
            if (name.equals("screenLayout")) return 0x20; // long? small
            if (name.equals("orientation")) return 1;
            if (name.equals("smallestScreenWidthDp")) return 360;
            if (name.equals("screenWidthDp")) return 392;
            if (name.equals("screenHeightDp")) return 830;
        }
        if (cls.equals("android/util/DisplayMetrics")) {
            if (name.equals("densityDpi")) return 420;
            if (name.equals("widthPixels")) return 1080;
            if (name.equals("heightPixels")) return 2340;
            if (name.equals("xdpi")) return 420;
            if (name.equals("ydpi")) return 420;
        }
        if (cls.equals("android/content/pm/PackageInfo")) {
            if (name.equals("versionCode")) return 9006050;
        }
        try {
            return super.getIntField(vm, dvmObject, field);
        } catch (Throwable t) {
            System.out.println("  -> int field stub 0");
            return 0;
        }
    }

    @Override
    public long getLongField(BaseVM vm, DvmObject<?> dvmObject, DvmField field) {
        System.out.println("[JNI-FIELD-LONG] " + dvmObject.getObjectType().getClassName() + " :: " + field);
        String cls = dvmObject.getObjectType().getClassName();
        String name = field.getFieldName();
        if (cls.equals("android/content/pm/PackageInfo")) {
            if (name.equals("firstInstallTime")) return System.currentTimeMillis() - 86400000L * 30;
            if (name.equals("lastUpdateTime")) return System.currentTimeMillis() - 86400000L * 5;
        }
        try {
            return super.getLongField(vm, dvmObject, field);
        } catch (Throwable t) {
            System.out.println("  -> long field stub 0");
            return 0L;
        }
    }

    @Override
    public DvmObject<?> callStaticObjectMethodV(BaseVM vm, DvmClass dvmClass, String signature, VaList vaList) {
        System.out.println("[JNI-STATIC-CALL] " + dvmClass.getClassName() + " :: " + signature);
        switch (signature) {
            case "android/provider/Settings$Secure->getString(Landroid/content/ContentResolver;Ljava/lang/String;)Ljava/lang/String;":
            case "android/provider/Settings$System->getString(Landroid/content/ContentResolver;Ljava/lang/String;)Ljava/lang/String;":
            case "android/provider/Settings$Secure->getStringForUser(Landroid/content/ContentResolver;Ljava/lang/String;I)Ljava/lang/String;":
            case "android/provider/Settings$System->getStringForUser(Landroid/content/ContentResolver;Ljava/lang/String;I)Ljava/lang/String;":
            case "android/provider/Settings$Global->getString(Landroid/content/ContentResolver;Ljava/lang/String;)Ljava/lang/String;": {
                Object a1 = vaList.getObjectArg(1);
                String key = a1 instanceof StringObject ? String.valueOf(((StringObject) a1).getValue()) : "";
                System.out.println("  Settings.getString(" + key + ")");
                if ("android_id".equals(key)) return new StringObject(vm, "1a2b3c4d5e6f7a8b");
                return new StringObject(vm, "");
            }
            case "android/os/ServiceManager->getService(Ljava/lang/String;)Landroid/os/IBinder;": {
                Object a0 = vaList.getObjectArg(0);
                System.out.println("  ServiceManager.getService(" + a0 + ") -> null");
                return null;
            }
            case "android/os/Environment->getExternalStorageState()Ljava/lang/String;":
                return new StringObject(vm, "mounted");
            case "android/os/Environment->getExternalStorageDirectory()Ljava/io/File;":
                return obj("java/io/File");
            case "android/os/Environment->getDataDirectory()Ljava/io/File;":
                return obj("java/io/File");
            case "com/netease/mobsec/poly/a->b(Landroid/content/Context;)Ljava/lang/String;":
                return new StringObject(vm, "1080*2340");
            case "com/netease/mobsec/poly/a->a(I)Ljava/lang/String;":
                return new StringObject(vm, "860000000000001");
            case "java/lang/System->getProperty(Ljava/lang/String;)Ljava/lang/String;": {
                Object a0 = vaList.getObjectArg(0);
                String key = a0 instanceof StringObject ? String.valueOf(((StringObject) a0).getValue()) : "";
                System.out.println("  System.getProperty(" + key + ")");
                switch (key) {
                    case "java.vm.version": return new StringObject(vm, "2.1.0");
                    case "java.vm.name": return new StringObject(vm, "Dalvik");
                    case "os.arch": return new StringObject(vm, "aarch64");
                    case "java.version": return new StringObject(vm, "0");
                    case "line.separator": return new StringObject(vm, "\n");
                    case "java.runtime.version": return new StringObject(vm, "0");
                    default: return null;
                }
            }
            case "java/net/NetworkInterface->getNetworkInterfaces()Ljava/util/Enumeration;":
            case "java/net/NetworkInterface->getInetAddresses()Ljava/util/Enumeration;":
                return obj("java/util/Enumeration");
            default:
                return super.callStaticObjectMethodV(vm, dvmClass, signature, vaList);
        }
    }

    @Override
    public int callStaticIntMethodV(BaseVM vm, DvmClass dvmClass, String signature, VaList vaList) {
        System.out.println("[JNI-STATIC-INT-CALL] " + dvmClass.getClassName() + " :: " + signature);
        switch (signature) {
            case "android/provider/Settings$Secure->getInt(Landroid/content/ContentResolver;Ljava/lang/String;I)I":
            case "android/provider/Settings$System->getInt(Landroid/content/ContentResolver;Ljava/lang/String;I)I": {
                Object a1 = vaList.getObjectArg(1);
                String key = a1 instanceof StringObject ? String.valueOf(((StringObject) a1).getValue()) : "";
                System.out.println("  Settings.getInt(" + key + ")");
                return vaList.getIntArg(2);
            }
            case "android/os/Process->myUid()I":
                return 10123;
            case "android/os/Process->myPid()I":
            case "android/os/Process->myTid()I":
                return 12345;
            case "com/netease/mobsec/poly/a->c(Landroid/content/Context;)I":
                return 1; // TYPE_WIFI
            case "com/netease/mobsec/poly/a->d(Landroid/content/Context;)I":
                return 0; // not rooted
            case "com/netease/mobsec/poly/a->f([B[B[B)I":
                return 1; // RSA signature verify ok
            default:
                return super.callStaticIntMethodV(vm, dvmClass, signature, vaList);
        }
    }

    @Override
    public DvmObject<?> getStaticObjectField(BaseVM vm, DvmClass dvmClass, String signature) {
        System.out.println("[JNI-STATIC-OBJ] " + dvmClass.getClassName() + " :: " + signature);
        String cls = dvmClass.getClassName();
        String name = signature;
        int idx = signature.indexOf("->");
        if (idx >= 0) name = signature.substring(idx + 2);
        int colon = name.indexOf(':');
        if (colon > 0) name = name.substring(0, colon);
        if (cls.equals("android/content/Context")) {
            switch (name) {
                case "BATTERY_SERVICE": return new StringObject(vm, "batterymanager");
                case "CONNECTIVITY_SERVICE": return new StringObject(vm, "connectivity");
                case "WIFI_SERVICE": return new StringObject(vm, "wifi");
                case "PHONE_SERVICE": return new StringObject(vm, "phone");
                case "WINDOW_SERVICE": return new StringObject(vm, "window");
                case "ACTIVITY_SERVICE": return new StringObject(vm, "activity");
                case "PACKAGE_MANAGER": return new StringObject(vm, "package");
                case "SENSOR_SERVICE": return new StringObject(vm, "sensor");
                case "LOCATION_SERVICE": return new StringObject(vm, "location");
                case "AUDIO_SERVICE": return new StringObject(vm, "audio");
                case "ACCESSIBILITY_SERVICE": return new StringObject(vm, "accessibility");
                case "DISPLAY_SERVICE": return new StringObject(vm, "display");
                case "BLUETOOTH_SERVICE": return new StringObject(vm, "bluetooth");
                case "USER_SERVICE": return new StringObject(vm, "user");
            }
        }
        if (cls.equals("android/provider/Settings$Secure")) {
            if (name.equals("ANDROID_ID")) return new StringObject(vm, "android_id");
        }
        if (cls.startsWith("android/os/Build")) {
            switch (name) {
                case "MODEL": return new StringObject(vm, "Redmi K30 Pro");
                case "MANUFACTURER": return new StringObject(vm, "Xiaomi");
                case "BRAND": return new StringObject(vm, "Redmi");
                case "DEVICE": return new StringObject(vm, "lmi");
                case "PRODUCT": return new StringObject(vm, "lmi");
                case "BOARD": return new StringObject(vm, "kona");
                case "HARDWARE": return new StringObject(vm, "qcom");
                case "DISPLAY": return new StringObject(vm, "SKQ1.211006.001");
                case "ID": return new StringObject(vm, "SKQ1.211006.001");
                case "TYPE": return new StringObject(vm, "user");
                case "TAGS": return new StringObject(vm, "release-keys");
                case "FINGERPRINT": return new StringObject(vm, "Xiaomi/lmi/lmi:12/SKQ1.211006.001/V14.0.4.0.SJKCNXM:user/release-keys");
                case "SERIAL": return new StringObject(vm, "unknown");
                case "RELEASE": return new StringObject(vm, "12");
                case "INCREMENTAL": return new StringObject(vm, "V14.0.4.0.SJKCNXM");
                case "CODENAME": return new StringObject(vm, "REL");
                case "HOST": return new StringObject(vm, "builder");
                case "USER": return new StringObject(vm, "builder");
                case "BOOTLOADER": return new StringObject(vm, "unknown");
                case "RADIO": return new StringObject(vm, "unknown");
            }
        }
        try {
            return super.getStaticObjectField(vm, dvmClass, signature);
        } catch (Throwable t) {
            System.out.println("  -> static obj stub null (" + signature + ")");
            return null;
        }
    }

    @Override
    public int getStaticIntField(BaseVM vm, DvmClass dvmClass, DvmField field) {
        String fn = String.valueOf(field);
        System.out.println("[JNI-STATIC-INT] " + dvmClass.getClassName() + " field=" + fn);
        if (fn.endsWith("->o:I")) return 2;
        if (fn.endsWith("->p:I")) return 0;
        if (fn.endsWith("SDK_INT:I")) return 31;
        if (fn.endsWith("BATTERY_PROPERTY_CAPACITY:I")) return 4;
        if (fn.endsWith("BATTERY_PROPERTY_STATUS:I")) return 6;
        try {
            return super.getStaticIntField(vm, dvmClass, field);
        } catch (Throwable t) {
            System.out.println("  -> static int stub 0");
            return 0;
        }
    }

    @Override
    public DvmObject<?> getObjectField(BaseVM vm, DvmObject<?> dvmObject, String signature) {
        System.out.println("[JNI-FIELD-OBJ] " + dvmObject.getObjectType().getClassName() + " :: " + signature);
        String cls = dvmObject.getObjectType().getClassName();
        if (cls.equals("android/content/pm/ApplicationInfo")) {
            if (signature.contains("sourceDir") || signature.contains("publicSourceDir")) {
                return new StringObject(vm, "/data/app/com.netease.cloudmusic-1/base.apk");
            }
            if (signature.contains("dataDir")) {
                return new StringObject(vm, "/data/user/0/com.netease.cloudmusic");
            }
            if (signature.contains("nativeLibraryDir")) {
                return new StringObject(vm, "/data/app/com.netease.cloudmusic-1/lib/arm64");
            }
            if (signature.contains("packageName")) {
                return new StringObject(vm, "com.netease.cloudmusic");
            }
            if (signature.contains("processName")) {
                return new StringObject(vm, "com.netease.cloudmusic");
            }
            if (signature.contains("className")) {
                return new StringObject(vm, "com.netease.cloudmusic.MainActivity");
            }
        }
        if (cls.equals("android/content/pm/PackageInfo")) {
            if (signature.contains("signatures")) {
                DvmObject<?> sig = vm.resolveClass("android/content/pm/Signature").newObject(null);
                return new com.github.unidbg.linux.android.dvm.array.ArrayObject(sig);
            }
            if (signature.contains("versionName")) {
                return new StringObject(vm, "9.6.50");
            }
            if (signature.contains("packageName")) {
                return new StringObject(vm, "com.netease.cloudmusic");
            }
        }
        try {
            return super.getObjectField(vm, dvmObject, signature);
        } catch (Throwable t) {
            System.out.println("  -> obj field stub null (" + signature + ")");
            return null;
        }
    }

    @Override
    public DvmObject<?> getObjectField(BaseVM vm, DvmObject<?> dvmObject, DvmField field) {
        System.out.println("[JNI-FIELD-OBJ-F] " + dvmObject.getObjectType().getClassName() + " :: " + field);
        String cls = dvmObject.getObjectType().getClassName();
        if (cls.equals("android/content/pm/ApplicationInfo")) {
            String name = field.getFieldName();
            if (name.equals("sourceDir") || name.equals("publicSourceDir")) {
                return new StringObject(vm, "/data/app/com.netease.cloudmusic-1/base.apk");
            }
            if (name.equals("dataDir")) {
                return new StringObject(vm, "/data/user/0/com.netease.cloudmusic");
            }
            if (name.equals("nativeLibraryDir")) {
                return new StringObject(vm, "/data/app/com.netease.cloudmusic-1/lib/arm64");
            }
            if (name.equals("packageName")) {
                return new StringObject(vm, "com.netease.cloudmusic");
            }
            if (name.equals("processName")) {
                return new StringObject(vm, "com.netease.cloudmusic");
            }
        }
        if (cls.equals("android/content/pm/PackageInfo")) {
            String name = field.getFieldName();
            if (name.equals("signatures")) {
                DvmObject<?> sig = vm.resolveClass("android/content/pm/Signature").newObject(null);
                return new com.github.unidbg.linux.android.dvm.array.ArrayObject(sig);
            }
            if (name.equals("versionName")) {
                return new StringObject(vm, "9.6.50");
            }
            if (name.equals("packageName")) {
                return new StringObject(vm, "com.netease.cloudmusic");
            }
        }
        try {
            return super.getObjectField(vm, dvmObject, field);
        } catch (Throwable t) {
            System.out.println("  -> obj field stub null (" + field + ")");
            return null;
        }
    }
}
