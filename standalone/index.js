var Fo=Object.create;var st=Object.defineProperty;var jo=Object.getOwnPropertyDescriptor;var qo=Object.getOwnPropertyNames;var Ho=Object.getPrototypeOf,Jo=Object.prototype.hasOwnProperty;var a=(t,e)=>st(t,"name",{value:e,configurable:!0});var Y=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(r){throw n=[r],r}};var _=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}},Bt=(t,e)=>{for(var n in e)st(t,n,{get:e[n],enumerable:!0})},Yo=(t,e,n,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of qo(e))!Jo.call(t,o)&&o!==n&&st(t,o,{get:()=>e[o],enumerable:!(r=jo(e,o))||r.enumerable});return t};var Qo=(t,e,n)=>(n=t!=null?Fo(Ho(t)):{},Yo(e||!t||!t.__esModule?st(n,"default",{value:t,enumerable:!0}):n,t));function ta(t){return`-----BEGIN PUBLIC KEY-----
${(t.match(/.{1,64}/g)||[]).join(`
`)}
-----END PUBLIC KEY-----`}var Wo,Xo,Zo,ee,Q,ke,ve,ea,Rt,Bn,Rn,Ln,Un,Se=Y(()=>{Wo={isLite:!0,appid:3116,clientver:11436,androidSignSalt:"LnT6xpN3khm36zse0QzvmgTZ3waWdRSA",signKeySalt:"185672dd44712f60bb1736df5a377e82",publicRsaB64:"MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDECi0Np2UR87scwrvTr72L6oO01rBbbBPriSDFPxr3Z5syug0O24QyQO8bg27+0+4kBzTBTBOZ/WWU0WryL1JSXRTXLgFVxtzIY41Pe7lPOgsfTCn5kZcvKhYKJesKnnJDNr5/abvTGf+rHG3YRwsCHcQ08/q6ifSioBszvb3QiwIDAQAB",loginTokenAes:{key:"c24f74ca2820225badc01946dba4fdf7",iv:"adc01946dba4fdf7"},loginByTokenPath:"/v4/login_by_token"},Xo={isLite:!1,appid:1005,clientver:20489,androidSignSalt:"OIlwieks28dk2k092lksi2UIkp",signKeySalt:"57ae12eb6890223e355ccfcb74edf70d",publicRsaB64:"MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDIAG7QOELSYoIJvTFJhMpe1s/gbjDJX51HBNnEl5HXqTW6lQ7LC8jr9fWZTwusknp+sVGzwd40MwP6U5yDE27M/X1+UR4tvOGOqp94TJtQ1EPnWGWXngpeIW5GxoQGao1rmYWAu6oi1z9XkChrsUdC6DJE5E221wf/4WLFxwAtRQIDAQAB",loginTokenAes:{key:"90b8382a1bb4ccdcf063102053fd75b8",iv:"f063102053fd75b8"},loginByTokenPath:"/v5/login_by_token"},Zo=!1,ee=Zo?Wo:Xo,Q={srcappid:2919,appid:ee.appid,clientver:ee.clientver,isLite:ee.isLite},ke=ee.androidSignSalt,ve="NVPh5oo715z5DIWAeQlhMDsWXXQV4hwt",ea=ee.signKeySalt,Rt=ee.loginTokenAes,Bn=ee.loginByTokenPath;a(ta,"toPem");Rn=ta(ee.publicRsaB64),Ln="https://gateway.kugou.com",Un="Android15-1070-11083-46-0-DiscoveryDRADProtocol-wifi"});function ra(t=16){let e="1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ",n="";for(let r=0;r<t;r++)n+=e[Math.ceil((e.length-1)*Math.random())];return n}function it(t){let e="";for(let n=0;n<4;n++){let r=t>>>n*8&255;e+=ct[r>>>4&15]+ct[r&15]}return e}function aa(t){let e=le.encode(t),n=e.length,r=(Math.floor((n+8)/64)+1)*64,o=new Uint8Array(r);o.set(e),o[n]=128;let i=new DataView(o.buffer);i.setUint32(r-8,n<<3>>>0,!0),i.setUint32(r-4,Math.floor(n/536870912)>>>0,!0);let s=1732584193,l=4023233417,d=2562383102,c=271733878,u=new Uint32Array(16);for(let f=0;f<r;f+=64){for(let m=0;m<16;m++)u[m]=i.getUint32(f+m*4,!0);let h=s,w=l,y=d,p=c;for(let m=0;m<64;m++){let x,g;m<16?(x=w&y|~w&p,g=m):m<32?(x=p&w|~p&y,g=5*m+1&15):m<48?(x=w^y^p,g=3*m+5&15):(x=y^(w|~p),g=7*m&15),x=x+h+oa[m]+u[g]>>>0,h=p,p=y,y=w,w=w+(x<<Kn[m]|x>>>32-Kn[m])>>>0}s=s+h>>>0,l=l+w>>>0,d=d+y>>>0,c=c+p>>>0}return it(s)+it(l)+it(d)+it(c)}function R(t){let e=typeof t=="object"?JSON.stringify(t):String(t??"");return aa(e)}function sa(t){let e="";for(let n=0;n<t.length;n++)e+=ct[t[n]>>>4]+ct[t[n]&15];return e}function ia(t){let e=String(t);if(e.length%2!==0)throw new Error("invalid hex string");let n=new Uint8Array(e.length/2);for(let r=0;r<n.length;r++){let o=parseInt(e.substring(r*2,r*2+2),16);if(Number.isNaN(o))throw new Error("invalid hex string");n[r]=o}return n}async function Le(t,e){typeof t=="object"&&(t=JSON.stringify(t));let n,r,o="";e?.key&&e?.iv?(n=e.key,r=e.iv):(o=e?.key||ra(16).toLowerCase(),n=R(o).substring(0,32),r=n.substring(n.length-16,n.length));let i=await crypto.subtle.importKey("raw",le.encode(n),{name:"AES-CBC"},!1,["encrypt"]),s=await crypto.subtle.encrypt({name:"AES-CBC",iv:le.encode(r)},i,le.encode(t)),l=sa(new Uint8Array(s));return e?.key&&e?.iv?l:{str:l,key:o}}async function dt(t,e,n){n||(e=R(e).substring(0,32)),n=n||e.substring(e.length-16,e.length);let r=await crypto.subtle.importKey("raw",le.encode(e),{name:"AES-CBC"},!1,["decrypt"]),o=await crypto.subtle.decrypt({name:"AES-CBC",iv:le.encode(n)},r,ia(t)),i=na.decode(o);try{return JSON.parse(i)}catch{return i}}function $e(t,e){let n=t[e++],r=t[e++];if(r&128){let o=r&127;r=0;for(let i=0;i<o;i++)r=r<<8|t[e++]}return{tag:n,start:e,end:e+r}}function On(t){let e=0n;for(let n=0;n<t.length;n++)e=e<<8n|BigInt(t[n]);return e}function ca(t){let e=String(t).replace(/-----[^-]+-----/g,"").replace(/\s+/g,""),n=atob(e),r=new Uint8Array(n.length);for(let f=0;f<n.length;f++)r[f]=n.charCodeAt(f);let o=$e(r,0),i=$e(r,o.start),s=$e(r,i.end),l=$e(r,s.start+1),d=$e(r,l.start),c=$e(r,d.end),u=r.subarray(d.start,d.end);return u[0]===0&&(u=u.subarray(1)),{n:On(u),e:On(r.subarray(c.start,c.end)),k:u.length}}function da(t){let e=t||Rn,n=Vn.get(e);return n||(n=ca(e),Vn.set(e,n)),n}function Ue(t,e){let n=typeof t=="object"?JSON.stringify(t):String(t??""),r=da(e),o=le.encode(n);if(o.length>r.k)throw new RangeError(`RSA \u660E\u6587\u8FC7\u957F\uFF1A${o.length} > ${r.k}`);let i=0n;for(let c=0;c<r.k;c++)i=i<<8n|BigInt(c<o.length?o[c]:0);let s=1n,l=i%r.n,d=r.e;for(;d>0n;)d&1n&&(s=s*l%r.n),l=l*l%r.n,d>>=1n;return s.toString(16).padStart(r.k*2,"0")}var le,na,oa,Kn,ct,Vn,ue=Y(()=>{Se();le=new TextEncoder,na=new TextDecoder;a(ra,"randomString");oa=new Uint32Array([3614090360,3905402710,606105819,3250441966,4118548399,1200080426,2821735955,4249261313,1770035416,2336552879,4294925233,2304563134,1804603682,4254626195,2792965006,1236535329,4129170786,3225465664,643717713,3921069994,3593408605,38016083,3634488961,3889429448,568446438,3275163606,4107603335,1163531501,2850285829,4243563512,1735328473,2368359562,4294588738,2272392833,1839030562,4259657740,2763975236,1272893353,4139469664,3200236656,681279174,3936430074,3572445317,76029189,3654602809,3873151461,530742520,3299628645,4096336452,1126891415,2878612391,4237533241,1700485571,2399980690,4293915773,2240044497,1873313359,4264355552,2734768916,1309151649,4149444226,3174756917,718787259,3951481745]),Kn=new Uint8Array([7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21]),ct="0123456789abcdef";a(it,"wordToHexLE");a(aa,"md5Hex");a(R,"cryptoMd5");a(sa,"bytesToHex");a(ia,"hexToBytes");a(Le,"cryptoAesEncrypt");a(dt,"cryptoAesDecrypt");a($e,"readDer");a(On,"bytesToBigInt");a(ca,"parseRsaPublicKey");Vn=new Map;a(da,"getRsaKey");a(Ue,"cryptoRSAEncrypt")});function Gn(t){let e=Object.keys(t).map(n=>`${n}=${t[n]}`).sort().join("");return R(`${ve}${e}${ve}`)}function zn(t,e){let n=Object.keys(t).sort().map(r=>`${r}=${typeof t[r]=="object"?JSON.stringify(t[r]):t[r]}`).join("");return R(`${ke}${n}${e||""}${ke}`)}var Fn=Y(()=>{ue();Se();a(Gn,"signatureWebParams");a(zn,"signatureAndroidParams")});function te(t){return(async()=>{let e=t?.cookie?.dfid||"-",n=`${R(e)}${R(e).slice(0,7)}`,r=R(`${e}${n}`),o=t?.cookie?.token||"",i=t?.cookie?.userid||0,s=Math.floor(Date.now()/1e3),l=t?.realIP||t?.ip||"",d={dfid:e,mid:n,uuid:r,appid:Q.appid,clientver:Q.clientver,userid:i,clienttime:s};o&&(d.token=o);let c=t?.clearDefaultParams?t?.params||{}:Object.assign({},d,t?.params||{}),u={dfid:e,clienttime:c.clienttime,mid:n};l&&(u["X-Real-IP"]=l,u["X-Forwarded-For"]=l);let f=typeof t?.data=="object"?JSON.stringify(t?.data):t?.data||"";!c.signature&&!t.notSignature&&(t?.encryptType==="web"?c.signature=Gn(c):c.signature=zn(c,f));let h=t?.baseURL||Ln,w=Object.assign({"User-Agent":Un},t?.headers||{},u,{clienttime:c.clienttime}),y=`${h}${t.url}`,p;if(h.includes("openapicdn"))p="",y+=`?${Object.keys(c).map(x=>`${x}=${c[x]}`).join("&")}`;else{let x=new URLSearchParams;for(let g of Object.keys(c))x.append(g,String(c[g]));p=x.toString(),p&&(y+=(y.includes("?")?"&":"?")+p)}let m={status:500,body:{},cookie:[],headers:{}};try{let x={method:t.method,headers:w};t.data!==void 0&&t.method==="POST"&&(typeof t.data=="object"?(x.body=JSON.stringify(t.data),!w["content-type"]&&!w["Content-Type"]&&(w["content-type"]="application/json;charset=utf-8")):x.body=t.data);let g=await fetch(y,x),k=await g.text(),N=typeof g.headers.getSetCookie=="function"?g.headers.getSetCookie():[];m.cookie=N.map(C=>la(C)),g.headers.get("ssa-code")&&(m.headers["ssa-code"]=g.headers.get("ssa-code"));try{m.body=JSON.parse(k)}catch{m.body=k}let v=m.body;if(v?.status===0||v?.error_code&&v.error_code!==0)throw m.status=502,m;return m.status=200,m}catch(x){if(x&&x.status===502&&x.body!==void 0)throw x;let g=x?.body,k=g&&typeof g=="object"?{status:g.status,code:g.code,error_code:g.error_code,errcode:g.errcode,msg:g.msg||g.message||g.error}:{},N={status:502,body:{},cookie:[],headers:{}};throw N.body={status:0,msg:k.msg||x?.message||"request failed",code:x?.code,httpStatus:x?.response?.status,...k},N}})()}function la(t){return t.replace(/\s*(Domain|domain|path|expires)=[^(;|$)]+;*/g,"").replace(/;HttpOnly/g,"")}var jn=Y(()=>{ue();Fn();Se();a(te,"createRequest");a(la,"parseCookieString")});function Ke(t){return{token:t.token,userid:t.userid}}async function Oe(t){let e=Math.floor(Date.now()/1e3),n=Ue({token:t.token,clienttime:e}).toUpperCase();return te({url:"/v3/get_my_info",method:"POST",data:{visit_time:e,usertype:1,p:n,userid:Number(t.userid)},params:{plat:1},encryptType:"android",cookie:Ke(t),headers:{"x-router":"usercenter.kugou.com"}})}async function Ne(t){let e=Date.now(),n=await Le({clienttime:Math.floor(e/1e3),token:t.token},{key:Rt.key,iv:Rt.iv}),r=await Le({}),o=Ue({clienttime_ms:e,key:r.key}),i={dfid:"-",p3:n,plat:1,t1:0,t2:0,t3:"MCwwLDAsMCwwLDAsMCwwLDA=",pk:o,params:r.str,userid:t.userid,clienttime_ms:e},s=await te({baseURL:"http://login.user.kugou.com",url:Bn,method:"POST",data:i,cookie:Ke(t),encryptType:"android",headers:{"x-router":"login.user.kugou.com"}}),l=s.body;if(l?.status&&l.status===1){if(l?.data?.secu_params){let d=await dt(l.data.secu_params,r.key);typeof d=="object"?s.body.data={...l.data,...d}:s.body.data.token=d}s.cookie.push(`token=${s.body.data.token}`),s.cookie.push(`userid=${s.body.data?.userid||0}`)}return s}function Lt(t){return te({url:"/youth/v2/report/listen_song",method:"POST",data:{mixsongid:666075191},params:{clientver:10566},encryptType:"android",cookie:Ke(t),headers:{"user-agent":"Android13-1070-10566-201-0-ReportPlaySongToServerProtocol-wifi","content-type":"application/json; charset=utf-8"}})}function Ut(t){let e=Date.now();return te({url:"/youth/v1/ad/play_report",method:"POST",data:{ad_id:12307537187,play_end:e,play_start:e-3e4},encryptType:"android",cookie:Ke(t)})}function Kt(t){return te({baseURL:"https://kugouvip.kugou.com",url:"/v1/get_union_vip",method:"GET",params:{busi_type:"concept"},encryptType:"android",cookie:Ke(t)})}function qn(){return te({baseURL:"https://login-user.kugou.com",url:"/v2/qrcode",method:"GET",params:{appid:1001,type:1,plat:4,qrcode_txt:`https://h5.kugou.com/apps/loginQRCode/html/index.html?appid=${Q.appid}&`,srcappid:Q.srcappid},encryptType:"web",cookie:{}})}function Hn(t){return te({baseURL:"https://login-user.kugou.com",url:"/v2/get_userinfo_qrcode",method:"GET",params:{plat:4,appid:Q.appid,srcappid:Q.srcappid,qrcode:t},encryptType:"web",cookie:{}})}var Ve=Y(()=>{jn();ue();Se();a(Ke,"cookieObj");a(Oe,"userDetail");a(Ne,"loginByToken");a(Lt,"youthListenSong");a(Ut,"youthVip");a(Kt,"userVipDetail");a(qn,"qrKey");a(Hn,"qrCheck")});function O(t=new Date){let e=new Date(t.getTime()+288e5),n=String(e.getUTCDate()).padStart(2,"0"),r=String(e.getUTCMonth()+1).padStart(2,"0");return`${e.getUTCFullYear()}-${r}-${n}`}var Ge=Y(()=>{Ve();a(O,"beijingDate")});function Jn(t){try{return BigInt(`0x${t}`).toString(10)}catch{return t}}function q(t){let e=String(t?.userid||"");return{dfid:"-",mid:Jn(e?R(e):R(String(t?.token||""))),uuid:e||"-"}}function Yn(){return Math.floor(Date.now()/1e3)+Math.floor(Math.random()*7)-3}function ka(){return Date.now()+Math.floor(Math.random()*5001)-2500}function va(t,e){let n=Object.keys(t).sort().map(r=>`${r}=${t[r]}`).join("");return R(`${ve}${n}${e||""}${ve}`)}function Sa(t,e){let n=Object.keys(t).sort().map(r=>`${r}=${t[r]}`).join("");return R(`${ke}${n}${e||""}${ke}`)}async function z(t,e,n,{params:r={},body:o,ts:i}={}){let s=xa.has(n),l=i??(s?ka():Yn()),d={dfid:e.dfid,mid:e.mid,uuid:s?e.uuid:"-",appid:pa,clientver:ga,clienttime:String(l),userid:String(t.userid||""),token:t.token||""};s||(d.from="client"),n==="/task/submit"&&(d.vip_user_type="0",d.support_more_count="1"),s&&(d.srcappid=ha,d.framework="hp",d.appver="1069",d.target_ver="2"),Object.assign(d,r);let c=o==null?"":JSON.stringify(o);d.signature=s?va(d,c):Sa(d,c);let u=new URLSearchParams;for(let p of Object.keys(d))u.append(p,String(d[p]));let f={"User-Agent":ya.has(n)?ba:ma,"kg-rc":"1"};c&&(f["Content-Type"]="application/json; charset=utf-8");let h=await fetch(`${ua}${fa}${n}?${u.toString()}`,{method:c?"POST":"GET",headers:f,...c?{body:c}:{}}),w=await h.text(),y;try{y=JSON.parse(w)}catch{y={status:0,error:`\u975E JSON \u54CD\u5E94\uFF08HTTP ${h.status}\uFF09: ${w.slice(0,120)}`}}return{httpStatus:h.status,...y}}function ne(t,e){return z(t,e,"/task/info",{params:{taskid:String(lt),source:"5"}})}function pe(t,e,n=fe){return z(t,e,"/gift/detail",{params:{gift_id:String(n)}})}function ut(t,e,n){let r=Yn();return z(t,e,"/task/submit",{ts:r,params:{source:"5",clienttime:String(r)},body:{taskid:lt,show_coins:Math.floor(n)||0,show_miles:0,user_label:wa,is_vip:0,extra:{},framework:"hp",appver:1069,ticket:R(`${t.userid||""}${lt}${r}${Ot}`)}})}function ft(t,e,n,r=fe){return z(t,e,"/gift/excharge",{params:{source:"71",appver:"1070"},body:{gift_id:r,coins:Math.floor(n)||0,ad_claim:1,taskid:lt}})}function ge(t){let e=t?.data||{},n=e.state||{},r=e.profile||{},o=Array.isArray(n.awards)?n.awards:[],i=Number(t?.errcode||t?.error_code||0),s=Number(n.done_count??0),l=Number(n.max_done_count??r.max_done_count??5)||5,d=Number(o[0]?.coins??1e3)||1e3,u=(o[l-1]||{}).extra_gift||{},f=s===0&&o.length===0&&Object.keys(n).length===0;return{ok:t?.status===1&&!i,errcode:i,error:t?.error||"",eligible:!f&&i!==11005,done:s,max:l,unitCoins:d,giftId:Number(u.gift_id||fe),exchangeStatus:Number(u.exchange_status||0),orderNo:String(u.exchange_order_no||""),todayExchangeCount:Number(u.today_exchange_count||0)}}function he(t){let e=t?.data||{},n=Number(t?.errcode||t?.error_code||0);return{ok:t?.status===1&&!n,errcode:n,error:t?.error||"",coins:Math.floor(Number(e.coins||0)),name:String(e.name||""),canExchange:e.can_excharge!==!1,weekExceeded:e.week_limit_exceeded===!0,dayLimitHit:e.day_user_limit_hit===!0,userLimitHit:e.user_limit_hit===!0,intervalExceeded:e.exchange_interval_exceeded===!0}}function pt(t){let e=Number(t?.errcode||t?.error_code||0),n=t?.data?.awards||{};return{ok:t?.status===1&&!e,errcode:e,error:t?.error||"",coins:Math.floor(Number(n.coins||0))||0}}function gt(t){let e=Number(t?.errcode||t?.error_code||0);return t?.status===1&&!e?{ok:!0,alreadyClaimed:!1,orderNo:String(t?.data?.order_no||""),message:""}:e===61016?{ok:!1,alreadyClaimed:!0,orderNo:"",message:"\u4ECA\u5929\u7684\u8C6A\u534E VIP \u5DF2\u7ECF\u9886\u53D6\u8FC7\u4E86"}:{ok:!1,alreadyClaimed:!1,orderNo:"",message:`\u5151\u6362\u5931\u8D25${e?`\uFF08${e}\uFF09`:""}${t?.error?`\uFF1A${t.error}`:""}`}}function Ce(t){return t.dayLimitHit?"\u4ECA\u65E5\u5DF2\u8FBE\u5151\u6362\u4E0A\u9650":t.weekExceeded?"\u672C\u5468\u5DF2\u5151\u6362\u8FC7\uFF08\u6BCF\u5468\u4E00\u5237\u65B0\uFF09":t.userLimitHit?"\u5DF2\u8FBE\u8D26\u53F7\u5151\u6362\u4E0A\u9650":t.intervalExceeded?"\u672A\u5230\u5151\u6362\u95F4\u9694":"\u4E0D\u6EE1\u8DB3\u5151\u6362\u6761\u4EF6"}var ua,fa,pa,ga,ha,lt,fe,Ot,ma,ba,xa,ya,wa,ze=Y(()=>{ue();Se();ua="https://gateway.kugou.com",fa="/mstc/musicsymbol/v1",pa="1005",ga="20909",ha="2919",lt=2238,fe=3518,Ot="t6us8yan^mEtWj7P",ma="Android16-AndroidPhone-20909-130-0-HippyWebFragment#661004247/958959317/528178838/350369493/939954335-mobileCallProtocol-wifi",ba="Android16-AndroidPhone-20909-130-0-HippyWebFragment#661004247/958959317/528178838/350369493/939954335-MusicalNoteProtocol-wifi",xa=new Set(["/system/infos","/task/sign_state","/system/extra_tasks","/task/info","/gift/excharge","/user/info","/lottery/info"]),ya=new Set(["/task/submit","/task/signon","/task/flip","/lottery/exchange"]),wa={val1:0,val2:1,val3:0,val4:0,val5:0,val6:131072,val7:0,val8:0,val9:0,val10:0,val11:0,val12:0,val13:0,val14:0,val15:0,val16:0,val17:0,val18:0,val19:0,val20:0,val21:1795103972,val22:0,val23:1024,val24:0,val25:524482,val26:1073741824,val27:0,val28:16,val29:0,val30:328,val31:917504,val32:128,val33:44056576,val34:19136524,val35:8704,val36:553648128,val37:2232352,val38:1024,val39:196608,val40:130,val41:0,val42:0,val43:37748736,val44:0,val45:805441536,val46:1024,val47:0,val48:536870912,val49:393216};a(Jn,"hexToDec");a(q,"deriveDevice");a(Yn,"androidTime");a(ka,"webTime");a(va,"signWeb");a(Sa,"signAndroid");a(z,"request");a(ne,"svipTaskInfo");a(pe,"svipGiftDetail");a(ut,"svipSubmit");a(ft,"svipExchange");a(ge,"parseTaskInfo");a(he,"parseGiftDetail");a(pt,"parseSubmit");a(gt,"parseExchange");a(Ce,"limitText")});var on={};Bt(on,{loginPage:()=>Fa,statusPage:()=>za});function bt(t){let e=String(t??"").trim();return e?`<span class="pill ${Ga[e]||"bad"}">${M(e)}</span>`:'<span class="dash">\u2014</span>'}function Ir(t,e){let n=Number(t)||0,r=Number(e)||0;return`<span class="prog"><span class="track"><i style="width:${r>0?Math.min(100,Math.round(n/r*100)):0}%"></i></span><span class="prog-text">${n}/${r}</span></span>`}function H(t){return(Number(t)||0).toLocaleString("en-US")}function za({conceptState:t,stdState:e,conceptAccounts:n,stdAccounts:r,stdFallback:o=!1,coinRows:i=[],coinState:s=null}){let l=(t?.results||[]).map($=>`<tr>
        <td class="mono">${M($.nickname)}</td>
        <td>${bt($.status)}</td>
        <td class="mono">${M($.listen)}</td>
        <td class="mono">${M($.vipClaim)}</td>
        <td class="mono dim">${M($.vipExpiry)}</td>
      </tr>`).join(""),d=(e?.results||[]).map($=>`<tr>
        <td class="mono">${M($.nickname)}</td>
        <td>${bt($.status)}</td>
        <td>${Ir($.done??0,$.max??5)}</td>
        <td class="mono gain">${$.coins?`+${H($.coins)}`:'<span class="dash">\u2014</span>'}</td>
        <td class="mono-sm">${M($.orderNo||"\u2014")}</td>
        <td class="mono-sm dim">${M($.error||"\u2014")}</td>
      </tr>`).join(""),c=n.length===0,u=r.length===0,f=o?"concept":"std",h=n.map($=>`<tr data-id="${M($.id)}">
        <td class="mono">${M($.nickname)}</td>
        <td class="mono dim">${M($.vipExpiry||"\u2014")}</td>
        <td>${bt($.lastStatus)}</td>
        <td class="mono-sm dim">${$.addedAt?M(Mr($.addedAt)):"\u2014"}</td>
        <td class="ta-r">
          <button class="btn danger sm" data-del="${M($.id)}" data-kind="concept" data-name="${M($.nickname)}">\u5220\u9664</button>
        </td>
      </tr>`).join(""),w=r.map($=>`<tr data-id="${M($.id)}">
        <td class="mono">${M($.nickname)}</td>
        <td class="mono">${M($.svipProgress||"\u2014")}</td>
        <td>${bt($.lastStatus)}</td>
        <td class="mono-sm">${M($.svipOrder||"\u2014")}</td>
        <td class="mono-sm dim">${$.addedAt?M(Mr($.addedAt)):"\u2014"}</td>
        <td class="ta-r">
          <button class="btn danger sm" data-del="${M($.id)}" data-kind="${f}" data-name="${M($.nickname)}">\u5220\u9664</button>
        </td>
      </tr>`).join(""),y=(i||[]).map($=>`<tr>
        <td class="mono">${M($.nickname)}</td>
        <td class="mono gain">${$.coins?`+${H($.coins)}`:'<span class="dash">\u2014</span>'}</td>
        <td class="mono">${$.balance==null?'<span class="dash">\u2014</span>':H($.balance)}<span class="unit">\u2248${((Number($.balance)||0)/1e4).toFixed(2)} \u5143</span></td>
        <td>${Ir($.days||0,2)}</td>
        <td><span class="chip">\u5B9D\u7BB1 ${H($.chest||0)}</span><span class="chip">\u9910\u8865 ${H($.meals||0)}</span></td>
        <td class="mono-sm dim">${M($.order||"\u2014")}</td>
      </tr>`).join(""),p=(i||[]).reduce(($,U)=>$+(U.coins||0),0),m=(i||[]).reduce(($,U)=>$+(U.balance||0),0),x=(i||[]).reduce(($,U)=>$+(U.days||0),0),g=Math.max(2,(i||[]).length*2),k=(i||[]).reduce(($,U)=>$+(U.chest||0),0),N=(i||[]).reduce(($,U)=>$+(U.meals||0),0),v=Math.min(100,Math.round(p/2e4*100)),C=Math.min(100,Math.round(m/1e4*100)),T=Math.min(100,Math.round(x/g*100)),j=e?.summary?.claimed??0,de=e?.summary?.success??0,J=e?.summary?.fail??0,Be=e?.summary?.total??0;return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#05070d" />
<title>KG AUTO \xB7 \u9177\u72D7\u81EA\u52A8\u9886\u53D6\u63A7\u5236\u53F0</title>
<style>
:root{
  --bg:#04060c;
  --panel:rgba(14,22,42,.76);
  --line:rgba(86,160,255,.16);
  --txt:#e6f0ff;
  --muted:#8ba3c7;
  --dim:#5b7095;
  --cyan:#22d3ee;
  --blue:#4f8cff;
  --purple:#a78bfa;
  --green:#34d399;
  --amber:#fbbf24;
  --red:#fb7185;
  --orange:#fb923c;
  --mono:ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;
}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  min-height:100vh;
  padding:28px 18px 44px;
  color:var(--txt);
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif;
  background:
    radial-gradient(900px 520px at 10% -12%,rgba(34,211,238,.18),transparent 62%),
    radial-gradient(820px 500px at 92% -4%,rgba(167,139,250,.16),transparent 62%),
    radial-gradient(760px 620px at 50% 112%,rgba(59,130,246,.14),transparent 64%),
    var(--bg);
}
body::before{
  content:"";
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(120,180,255,.055) 1px,transparent 1px),
    linear-gradient(90deg,rgba(120,180,255,.055) 1px,transparent 1px);
  background-size:46px 46px;
  -webkit-mask-image:radial-gradient(ellipse at 50% 0%,#000 24%,transparent 76%);
  mask-image:radial-gradient(ellipse at 50% 0%,#000 24%,transparent 76%);
}
body::after{
  content:"";
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background:radial-gradient(ellipse at 50% 0%,transparent 55%,rgba(0,0,0,.55) 100%);
}
.container{position:relative;z-index:1;max-width:1120px;margin:0 auto}

/* \u2500\u2500 \u9876\u680F \u2500\u2500 */
.topbar{
  display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;
  padding:16px 20px;margin-bottom:20px;
  border:1px solid var(--line);border-radius:18px;
  background:linear-gradient(180deg,rgba(18,30,54,.86),rgba(7,12,24,.78));
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.04),0 24px 60px -38px rgba(34,211,238,.55);
}
.brand{display:flex;align-items:center;gap:14px;min-width:0}
.logo{
  width:46px;height:46px;flex:none;display:grid;place-items:center;
  clip-path:polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%);
  background:linear-gradient(150deg,#22d3ee,#2563eb 55%,#7c3aed);
  box-shadow:0 0 26px rgba(34,211,238,.45);
  position:relative;
}
.logo svg{width:24px;height:24px;color:#041018}
.brand h1{
  font-size:21px;line-height:1.05;letter-spacing:.16em;font-weight:800;
  background:linear-gradient(90deg,#f2fbff,#7dd3fc 42%,#a78bfa);
  -webkit-background-clip:text;background-clip:text;color:transparent;
  white-space:nowrap;
}
.brand h1 span{
  background:linear-gradient(90deg,#22d3ee,#a78bfa);
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.brand .sub{
  margin-top:6px;font-family:var(--mono);font-size:11px;letter-spacing:.06em;color:var(--muted);
  display:flex;align-items:center;gap:8px;flex-wrap:wrap;
}
.brand .sub .dot{width:4px;height:4px;border-radius:50%;background:var(--dim)}
.top-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.live{
  display:inline-flex;align-items:center;gap:7px;
  font-family:var(--mono);font-size:10px;letter-spacing:.14em;font-weight:600;
  color:#9ff5e4;border:1px solid rgba(52,211,153,.34);background:rgba(52,211,153,.08);
  padding:7px 11px;border-radius:999px;
}
.live i{width:7px;height:7px;border-radius:50%;background:var(--green);animation:pulse 2s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(52,211,153,.55)}70%{box-shadow:0 0 0 8px rgba(52,211,153,0)}100%{box-shadow:0 0 0 0 rgba(52,211,153,0)}}
.clock{font-family:var(--mono);font-size:11px;letter-spacing:.08em;color:var(--dim)}

/* \u2500\u2500 \u6570\u636E\u603B\u89C8 \u2500\u2500 */
.stats{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin-bottom:20px}
@media (max-width:979px){.stats{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:640px){.stats{grid-template-columns:repeat(2,minmax(0,1fr))}.stats .stat:last-child{grid-column:span 2}}
.stat{
  min-width:0;position:relative;overflow:hidden;padding:16px 18px;
  border:1px solid var(--line);border-radius:16px;
  background:linear-gradient(158deg,rgba(18,31,58,.86),rgba(8,13,26,.82));
  backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);
}
.stat::after{
  content:"";position:absolute;right:-38px;top:-38px;width:110px;height:110px;border-radius:50%;
  background:radial-gradient(circle,rgba(34,211,238,.22),transparent 68%);
  pointer-events:none;
}
.stat .k{display:flex;align-items:center;gap:7px;font-family:var(--mono);font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--dim)}
.stat .k svg{width:14px;height:14px;color:var(--cyan);opacity:.85}
.stat .v{margin-top:10px;font-family:var(--mono);font-size:27px;font-weight:700;line-height:1;color:#f2f8ff;font-variant-numeric:tabular-nums;letter-spacing:-.01em}
.stat .v small{margin-left:5px;font-size:11px;font-weight:500;color:var(--muted);letter-spacing:0}
.stat .bar{height:4px;margin-top:13px;border-radius:99px;background:rgba(120,170,255,.12);overflow:hidden}
.stat .bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#22d3ee,#4f8cff)}
.stat.cyan .v{color:#67e8f9}
.stat.green .v{color:#6ee7b7}
.stat.purple .v{color:#c4b5fd}
.stat.amber .v{color:#fcd34d}
.stat.green .bar i{background:linear-gradient(90deg,#34d399,#22d3ee)}
.stat.purple .bar i{background:linear-gradient(90deg,#a78bfa,#4f8cff)}
.stat.amber .bar i{background:linear-gradient(90deg,#fbbf24,#fb923c)}

/* \u2500\u2500 \u9762\u677F \u2500\u2500 */
.panel{
  position:relative;overflow:hidden;padding:20px;margin-bottom:18px;
  border:1px solid var(--line);border-radius:18px;
  background:linear-gradient(180deg,rgba(16,27,50,.8),rgba(6,10,20,.88));
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
}
.panel::before{
  content:"";position:absolute;left:0;right:0;top:0;height:1px;
  background:linear-gradient(90deg,transparent,rgba(34,211,238,.75),rgba(167,139,250,.55),transparent);
}
.panel-head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:16px}
.panel-title{display:flex;align-items:center;gap:11px;min-width:0}
.icon{
  width:36px;height:36px;flex:none;display:grid;place-items:center;border-radius:11px;
  border:1px solid rgba(34,211,238,.28);
  background:linear-gradient(158deg,rgba(34,211,238,.18),rgba(79,140,255,.07));
  color:#67e8f9;
}
.icon.purple{border-color:rgba(167,139,250,.3);background:linear-gradient(158deg,rgba(167,139,250,.18),rgba(79,140,255,.06));color:#c4b5fd}
.icon.orange{border-color:rgba(251,146,60,.3);background:linear-gradient(158deg,rgba(251,146,60,.16),rgba(251,191,36,.05));color:#fdba74}
.icon svg{width:19px;height:19px}
.panel h2{font-size:15px;font-weight:700;letter-spacing:.05em}
.panel-meta{margin-top:5px;font-family:var(--mono);font-size:10.5px;letter-spacing:.03em;color:var(--dim)}
.badge{
  flex:none;font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:.14em;
  padding:4px 9px;border-radius:999px;border:1px solid;
}
.badge.cyan{color:#67e8f9;border-color:rgba(34,211,238,.4);background:rgba(34,211,238,.09)}
.badge.purple{color:#c4b5fd;border-color:rgba(167,139,250,.4);background:rgba(167,139,250,.09)}
.badge.orange{color:#fdba74;border-color:rgba(251,146,60,.4);background:rgba(251,146,60,.09)}

.meta{display:flex;gap:9px;flex-wrap:wrap;margin-bottom:14px}
.meta span{
  display:inline-flex;align-items:center;gap:6px;
  font-family:var(--mono);font-size:11px;color:var(--muted);
  border:1px solid rgba(120,170,255,.13);background:rgba(120,170,255,.05);
  padding:5px 10px;border-radius:8px;
}
.meta b{color:#eaf4ff;font-weight:600;font-variant-numeric:tabular-nums}

/* \u2500\u2500 \u8868\u683C \u2500\u2500 */
.table-wrap{overflow-x:auto;border:1px solid rgba(120,170,255,.11);border-radius:12px;background:rgba(4,8,16,.35);-webkit-overflow-scrolling:touch}
.table-wrap::-webkit-scrollbar{height:8px}
.table-wrap::-webkit-scrollbar-thumb{background:rgba(34,211,238,.22);border-radius:99px}
table{width:100%;border-collapse:collapse;font-size:13px;min-width:620px}
thead th{
  font-family:var(--mono);font-size:10px;letter-spacing:.13em;text-transform:uppercase;
  text-align:left;white-space:nowrap;color:var(--dim);
  padding:11px 14px;background:rgba(10,17,32,.82);border-bottom:1px solid rgba(120,170,255,.14);
}
tbody td{padding:11px 14px;border-bottom:1px solid rgba(120,170,255,.07);color:#cfe0f7;white-space:nowrap;vertical-align:middle}
tbody tr:last-child td{border-bottom:none}
tbody tr{transition:background .18s ease}
tbody tr:hover{background:rgba(56,120,255,.07)}
td.ta-r{text-align:right}
td.mono{font-family:var(--mono);font-variant-numeric:tabular-nums;color:#eaf4ff}
td.mono-sm{font-family:var(--mono);font-size:11px;color:#9fb6d8}
td.dim{color:var(--dim)}
td.gain{color:#6ee7b7}
.unit{margin-left:7px;font-family:var(--mono);font-size:10px;color:var(--dim)}
.dash{color:var(--dim)}

/* \u2500\u2500 \u72B6\u6001 / \u8FDB\u5EA6 \u2500\u2500 */
.pill{
  display:inline-flex;align-items:center;gap:6px;
  font-family:var(--mono);font-size:11px;font-weight:600;letter-spacing:.02em;
  padding:3px 9px;border-radius:999px;border:1px solid;
}
.pill::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor;box-shadow:0 0 8px currentColor}
.pill.ok{color:#6ee7b7;border-color:rgba(52,211,153,.35);background:rgba(52,211,153,.08)}
.pill.info{color:#93c5fd;border-color:rgba(96,165,250,.35);background:rgba(96,165,250,.08)}
.pill.warn{color:#fcd34d;border-color:rgba(251,191,36,.35);background:rgba(251,191,36,.08)}
.pill.bad{color:#fda4af;border-color:rgba(251,113,133,.35);background:rgba(251,113,133,.08)}
.prog{display:inline-flex;align-items:center;gap:9px;font-family:var(--mono);font-size:11px;color:#9fb6d8}
.prog .track{width:58px;height:5px;border-radius:99px;background:rgba(120,170,255,.14);overflow:hidden;flex:none}
.prog .track i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#34d399,#22d3ee)}
.prog-text{font-variant-numeric:tabular-nums;color:#cfe0f7}
.chip{
  display:inline-block;margin-right:5px;padding:2px 7px;border-radius:6px;
  font-family:var(--mono);font-size:10.5px;color:#9fb6d8;
  border:1px solid rgba(120,170,255,.16);background:rgba(120,170,255,.05);
}

/* \u2500\u2500 \u5B50\u6807\u9898 \u2500\u2500 */
.subhead{
  display:flex;align-items:center;gap:10px;margin:20px 0 11px;
  font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--dim);
}
.subhead::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(120,170,255,.22),transparent)}

/* \u2500\u2500 \u6309\u94AE \u2500\u2500 */
.btn{
  appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:7px;
  padding:9px 16px;border:1px solid transparent;border-radius:10px;
  font-family:inherit;font-size:13px;font-weight:600;line-height:1;cursor:pointer;
  transition:transform .18s ease,filter .18s ease,background .18s ease,border-color .18s ease;
  text-decoration:none;white-space:nowrap;
}
.btn:active{transform:translateY(1px)}
.btn.primary{background:linear-gradient(135deg,#0891b2,#2563eb);color:#f0fdff;box-shadow:0 10px 26px -14px rgba(34,211,238,.9)}
.btn.primary:hover{filter:brightness(1.12);transform:translateY(-1px)}
.btn.orange{background:linear-gradient(135deg,#c2410c,#f59e0b);color:#fff7ed;box-shadow:0 10px 26px -14px rgba(251,146,60,.9)}
.btn.orange:hover{filter:brightness(1.12);transform:translateY(-1px)}
.btn.ghost{background:rgba(120,170,255,.06);border-color:rgba(120,170,255,.22);color:#cfe0f7}
.btn.ghost:hover{background:rgba(120,170,255,.13);border-color:rgba(120,170,255,.42)}
.btn.danger{background:rgba(251,113,133,.06);border-color:rgba(251,113,133,.3);color:#fda4af}
.btn.danger:hover{background:rgba(251,113,133,.16);border-color:rgba(251,113,133,.55)}
.btn.sm{padding:6px 12px;font-size:12px;border-radius:8px}
.btn:disabled{opacity:.38;cursor:not-allowed;transform:none;filter:none;box-shadow:none}

/* \u2500\u2500 \u7A7A\u72B6\u6001 / \u63D0\u793A \u2500\u2500 */
.empty{
  padding:20px;text-align:center;font-size:13px;color:var(--dim);
  border:1px dashed rgba(120,170,255,.18);border-radius:12px;background:rgba(120,170,255,.02);
}
.empty a{color:#67e8f9}
.hint{margin-top:13px;font-size:12px;line-height:1.7;color:var(--dim)}
.hint b{color:#9fb6d8;font-weight:600}
.notice{
  display:flex;align-items:flex-start;gap:10px;margin-bottom:18px;padding:13px 15px;
  border:1px solid rgba(251,191,36,.32);border-radius:12px;
  background:rgba(251,191,36,.07);color:#fcd34d;font-size:13px;line-height:1.65;
}
.notice a{color:#67e8f9}
.notice .n-icon{flex:none;width:18px;height:18px;margin-top:1px}

/* \u2500\u2500 \u7EC8\u7AEF \u2500\u2500 */
.actions{display:flex;gap:10px;flex-wrap:wrap}
.terminal{display:none;margin-top:16px;border:1px solid rgba(34,211,238,.22);border-radius:12px;background:#04070f;overflow:hidden}
.terminal.show{display:block}
.term-bar{display:flex;align-items:center;gap:6px;padding:9px 12px;background:rgba(13,22,40,.92);border-bottom:1px solid rgba(34,211,238,.14)}
.term-bar i{width:9px;height:9px;border-radius:50%;background:#334155}
.term-bar i:nth-child(1){background:#f87171}
.term-bar i:nth-child(2){background:#fbbf24}
.term-bar i:nth-child(3){background:#34d399}
.term-bar span{margin-left:auto;font-family:var(--mono);font-size:10px;letter-spacing:.14em;color:#4b6382}
#log{
  height:280px;overflow-y:auto;padding:12px 14px;
  font-family:var(--mono);font-size:12px;line-height:1.75;white-space:pre-wrap;color:#9fe8ff;
  background:linear-gradient(180deg,rgba(34,211,238,.03),transparent);
}
#log::-webkit-scrollbar{width:8px}
#log::-webkit-scrollbar-thumb{background:rgba(34,211,238,.24);border-radius:99px}

.footer{
  display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;
  margin-top:26px;padding-top:16px;border-top:1px solid rgba(120,170,255,.1);
  font-family:var(--mono);font-size:10.5px;letter-spacing:.08em;color:#40536f;
}
.footer .ver{color:#4b6382}

@media (max-width:640px){
  body{padding:16px 12px 34px}
  .topbar{padding:14px;border-radius:16px}
  .brand h1{font-size:17px;letter-spacing:.12em}
  .brand .sub{font-size:10px}
  .stat .v{font-size:22px}
  .panel{padding:15px;border-radius:16px}
  .panel-meta{font-size:9.5px}
  .clock{display:none}
  table{min-width:560px;font-size:12px}
  thead th,tbody td{padding:9px 10px}
}
</style>
</head>
<body>
<div class="container">

  <header class="topbar">
    <div class="brand">
      <div class="logo" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 13v-2M8 16V8M12 19V5M16 16V8M20 13v-2"/>
        </svg>
      </div>
      <div>
        <h1>KG <span>AUTO</span></h1>
        <div class="sub">
          <span>\u9177\u72D7\u81EA\u52A8\u9886\u53D6\u63A7\u5236\u53F0</span><span class="dot"></span>
          <span>\u6982\u5FF5 VIP / \u8C6A\u534E VIP / \u91D1\u5E01\u4EFB\u52A1</span>
        </div>
      </div>
    </div>
    <div class="top-actions">
      <span class="live"><i></i>AUTO ONLINE</span>
      <span class="clock" id="clock">--:--:-- CST</span>
      <a class="btn ghost" href="/login">\u626B\u7801\u767B\u5F55</a>
      <button class="btn ghost" id="refreshBtn">\u5237\u65B0\u72B6\u6001</button>
    </div>
  </header>

  ${c&&u?`<div class="notice">
           <svg class="n-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>
           <span>\u5C1A\u672A\u914D\u7F6E\u4EFB\u4F55\u8D26\u53F7\uFF0C\u8BF7\u5148 <a href="/login">\u626B\u7801\u767B\u5F55</a>\uFF08\u6982\u5FF5\u7248 APP / \u9177\u72D7\u97F3\u4E50 APP \u5404\u626B\u5404\u7684\uFF09\u3002</div>`:""}

  <!-- \u2500\u2500 \u603B\u89C8 \u2500\u2500 -->
  <section class="stats">
    <div class="stat cyan">
      <div class="k">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>
        \u6982\u5FF5\u7248\u8D26\u53F7
      </div>
      <div class="v">${n.length}<small>\u4E2A</small></div>
      <div class="bar"><i style="width:${c?0:100}%"></i></div>
    </div>

    <div class="stat purple">
      <div class="k">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.4l6.1-.9z"/></svg>
        \u9177\u72D7\u97F3\u4E50\u8D26\u53F7
      </div>
      <div class="v">${r.length}<small>\u4E2A${o?" \xB7 \u56DE\u9000":""}</small></div>
      <div class="bar"><i style="width:${u?0:100}%"></i></div>
    </div>

    <div class="stat green">
      <div class="k">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>
        \u4ECA\u65E5\u91D1\u5E01
      </div>
      <div class="v">${H(p)}<small>\u5E01</small></div>
      <div class="bar"><i style="width:${v}%"></i></div>
    </div>

    <div class="stat amber">
      <div class="k">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 10h16M7 10V7a5 5 0 0 1 10 0v3"/><rect x="4" y="10" width="16" height="10" rx="2"/></svg>
        \u91D1\u5E01\u4F59\u989D
      </div>
      <div class="v">${H(m)}<small>\u2248${(m/1e4).toFixed(2)} \u5143</small></div>
      <div class="bar"><i style="width:${C}%"></i></div>
    </div>

    <div class="stat cyan">
      <div class="k">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="M9 15l2 2 4-4"/></svg>
        \u4ECA\u65E5\u8C6A\u534E VIP
      </div>
      <div class="v">${x}<small>/ ${g} \u5929</small></div>
      <div class="bar"><i style="width:${T}%"></i></div>
    </div>
  </section>

  <!-- \u2500\u2500 \u91D1\u5E01\u4EFB\u52A1 \u2500\u2500 -->
  <section class="panel">
    <div class="panel-head">
      <div class="panel-title">
        <span class="icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>
        </span>
        <div>
          <h2>\u91D1\u5E01\u4EFB\u52A1</h2>
          <div class="panel-meta">02:40 \u8D77\u961F\u5217\u5237\u5E01 \xB7 \u6BCF 10 \u5206\u949F\u63A8\u8FDB \xB7 \u5B9D\u7BB1 / \u9910\u8865 / \u6BCF\u65E5\u5151 2 \u5929\u8C6A\u534E VIP</div>
        </div>
      </div>
      <span class="badge cyan">FARM</span>
    </div>

    ${(i||[]).length===0?'<div class="empty">\u6682\u65E0\u8D26\u53F7\uFF0C\u6DFB\u52A0\u9177\u72D7\u97F3\u4E50\u8D26\u53F7\u540E\u81EA\u52A8\u5F00\u59CB\u5237\u5E01\u3002</div>':`<div class="meta">
             <span>\u65E5\u671F <b>${M(s?.date||"\u2014")}</b></span>
             <span>\u4ECA\u65E5\u6536\u76CA <b class="gain">+${H(p)}</b></span>
             <span>\u8D26\u6237\u4F59\u989D <b>${H(m)}</b></span>
             <span>\u2248 <b>${(m/1e4).toFixed(2)}</b> \u5143</span>
             <span>\u4ECA\u65E5\u5151\u6362 <b>${x}/${g}</b> \u5929</span>
             <span>\u5B9D\u7BB1 <b>${H(k)}</b> \xB7 \u9910\u8865 <b>${H(N)}</b></span>
           </div>
           <div class="table-wrap">
             <table>
               <thead>
                 <tr><th>\u8D26\u53F7</th><th>\u4ECA\u65E5\u6536\u76CA</th><th>\u4F59\u989D</th><th>\u4ECA\u65E5\u5151\u6362</th><th>\u5B9D\u7BB1 / \u9910\u8865</th><th>\u6700\u8FD1\u8BA2\u5355</th></tr>
               </thead>
               <tbody>${y}</tbody>
             </table>
           </div>
           <p class="hint">
             \u81EA\u52A8\u5237\uFF1A<b>\u7B7E\u5230</b> \xB7 <b>\u770B\u89C6\u9891 9</b> \xB7 <b>\u5E94\u7528\u63A8\u5E7F 45</b> \xB7 <b>\u65B0\u4EBA 1109</b> \xB7 <b>\u62BD\u5956 1107</b> \xB7 <b>\u5B9D\u7BB1 1105</b> \xB7 <b>\u9910\u8865 1108</b> \xB7 \u6D4F\u89C8\u7C7B\uFF1B
             \u9047\u5230\u4EFB\u52A1\u4E0A\u9650\u81EA\u52A8\u505C\u624B\u3002\u6BCF\u65E5\u5148\u5151 <b>3518</b>\uFF085000 \u5E01\uFF09\uFF0C\u518D\u5151 <b>3422 / 3408</b>\uFF08\u5404 10000 \u5E01\uFF09\uFF0C\u591F 2 \u5929\u5373\u6B62\u3002
           </p>`}
  </section>

  <!-- \u2500\u2500 \u8C6A\u534E VIP \u2500\u2500 -->
  <section class="panel">
    <div class="panel-head">
      <div class="panel-title">
        <span class="icon purple">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l4.2 3.2L12 5l4.8 6.2L21 8l-1.8 11H4.8z"/><path d="M7 19h10"/></svg>
        </span>
        <div>
          <h2>\u8C6A\u534E VIP</h2>
          <div class="panel-meta">\u6BCF\u5929 01:20 \xB7 5 \u6863\u4EFB\u52A1\u6512 5000 \u5E01 \xB7 \u91D1\u5E01\u81EA\u52A8\u8865\u5151</div>
        </div>
      </div>
      <span class="badge purple">SVIP</span>
    </div>

    ${e?`<div class="meta">
             <span>\u65E5\u671F <b>${M(e.date)}</b></span>
             <span>\u5DF2\u9886\u53D6 <b class="gain">${j}</b></span>
             <span>\u5DF2\u9886\u8FC7 <b style="color:#93c5fd">${Math.max(0,de-j)}</b></span>
             <span>\u5931\u8D25 <b style="color:#fda4af">${J}</b></span>
             <span>\u8D26\u53F7\u6570 <b>${Be}</b></span>
           </div>
           <div class="table-wrap">
             <table>
               <thead>
                 <tr><th>\u8D26\u53F7</th><th>\u72B6\u6001</th><th>\u4ECA\u65E5\u8FDB\u5EA6</th><th>\u672C\u6B21\u91D1\u5E01</th><th>\u8BA2\u5355\u53F7</th><th>\u8BF4\u660E</th></tr>
               </thead>
               <tbody>${d}</tbody>
             </table>
           </div>
           ${e.source==="concept"?'<p class="hint">\u672C\u6B21\u4F7F\u7528\u6982\u5FF5\u7248\u8D26\u53F7\u6C60\u6267\u884C\uFF08\u672A\u6DFB\u52A0\u9177\u72D7\u97F3\u4E50\u4E13\u7528\u8D26\u53F7\u65F6\u7684\u81EA\u52A8\u56DE\u9000\uFF09\u3002</p>':""}`:'<div class="empty">\u6682\u65E0\u8BB0\u5F55\uFF0C\u7B49\u5F85\u9996\u6B21\u5B9A\u65F6\u6267\u884C\u6216\u624B\u52A8\u9886\u53D6\u3002</div>'}

    <div class="subhead">\u8D26\u53F7 \xB7 ${r.length} \u4E2A${o?"\uFF08\u56DE\u9000\u6982\u5FF5\u7248\u8D26\u53F7\u6C60\uFF09":""}</div>
    ${u?'<div class="empty">\u6682\u65E0\u4E13\u7528\u8D26\u53F7\uFF0C<a href="/login">\u7528\u9177\u72D7\u97F3\u4E50 APP \u626B\u7801</a>\u6DFB\u52A0\uFF1B\u4E0D\u6DFB\u52A0\u65F6\u4F1A\u81EA\u52A8\u590D\u7528\u6982\u5FF5\u7248\u8D26\u53F7\u6C60\u3002</div>':`<div class="table-wrap">
             <table>
               <thead>
                 <tr><th>\u6635\u79F0</th><th>\u4ECA\u65E5\u8FDB\u5EA6</th><th>\u4E0A\u6B21\u72B6\u6001</th><th>\u8BA2\u5355\u53F7</th><th>\u6DFB\u52A0\u65F6\u95F4</th><th class="ta-r">\u64CD\u4F5C</th></tr>
               </thead>
               <tbody>${w}</tbody>
             </table>
           </div>
           <p class="hint">${o?"\u5F53\u524D\u672A\u6DFB\u52A0\u9177\u72D7\u97F3\u4E50\u4E13\u7528\u8D26\u53F7\uFF0C\u4E0A\u9762\u8FD9\u6279\u5373\u6982\u5FF5\u7248\u8D26\u53F7\uFF08\u540C\u4E00\u9177\u72D7\u8D26\u53F7\u4E5F\u80FD\u9886\u8C6A\u534E VIP\uFF09\u3002\u7528\u9177\u72D7\u97F3\u4E50 APP \u626B\u7801\u540E\u4F1A\u81EA\u52A8\u5207\u5230\u72EC\u7ACB\u8D26\u53F7\u6C60\u3002":"\u4EC5\u7528\u4E8E\u8C6A\u534E VIP\uFF08\u6BCF\u65E5 5 \u6863\u4EFB\u52A1\u6512 5000 \u5E01\u5151\u6362\uFF09\u3002"}</p>`}
  </section>

  <!-- \u2500\u2500 \u6982\u5FF5\u7248 \u2500\u2500 -->
  <section class="panel">
    <div class="panel-head">
      <div class="panel-title">
        <span class="icon orange">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M10 8.5l6 3.5-6 3.5z"/></svg>
        </span>
        <div>
          <h2>\u6982\u5FF5 VIP</h2>
          <div class="panel-meta">\u6BCF\u5929 01:10 \xB7 \u542C\u6B4C 1 \u5929 + \u5E7F\u544A 8 \u6B21</div>
        </div>
      </div>
      <span class="badge orange">CONCEPT</span>
    </div>

    ${t?`<div class="meta">
             <span>\u65E5\u671F <b>${M(t.date)}</b></span>
             <span>\u6210\u529F <b class="gain">${t.summary?.success??0}</b></span>
             <span>\u5931\u8D25 <b style="color:#fda4af">${t.summary?.fail??0}</b></span>
             <span>\u8D26\u53F7\u6570 <b>${t.summary?.total??0}</b></span>
           </div>
           <div class="table-wrap">
             <table>
               <thead>
                 <tr><th>\u8D26\u53F7</th><th>\u72B6\u6001</th><th>\u542C\u6B4C\u9886\u53D6</th><th>\u5E7F\u544A\u9886\u53D6</th><th>VIP \u5230\u671F</th></tr>
               </thead>
               <tbody>${l}</tbody>
             </table>
           </div>`:'<div class="empty">\u6682\u65E0\u8BB0\u5F55\uFF0C\u7B49\u5F85\u9996\u6B21\u5B9A\u65F6\u6267\u884C\u6216\u624B\u52A8\u89E6\u53D1\u3002</div>'}

    <div class="subhead">\u8D26\u53F7 \xB7 ${n.length} \u4E2A</div>
    ${c?'<div class="empty">\u6682\u65E0\u8D26\u53F7\uFF0C<a href="/login">\u7528\u6982\u5FF5\u7248 APP \u626B\u7801</a>\u6DFB\u52A0\u3002</div>':`<div class="table-wrap">
             <table>
               <thead>
                 <tr><th>\u6635\u79F0</th><th>VIP \u5230\u671F</th><th>\u4E0A\u6B21\u72B6\u6001</th><th>\u6DFB\u52A0\u65F6\u95F4</th><th class="ta-r">\u64CD\u4F5C</th></tr>
               </thead>
               <tbody>${h}</tbody>
             </table>
           </div>
           <p class="hint">\u4EC5\u7528\u4E8E\u6982\u5FF5\u7248\u7B7E\u5230\uFF08\u542C\u6B4C 1 \u5929 + \u5E7F\u544A 8 \u6B21\uFF09\u3002</p>`}
  </section>

  <!-- \u2500\u2500 \u624B\u52A8\u6267\u884C \u2500\u2500 -->
  <section class="panel">
    <div class="panel-head">
      <div class="panel-title">
        <span class="icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10l3 2-3 2"/><path d="M12 14h5"/></svg>
        </span>
        <div>
          <h2>\u624B\u52A8\u6267\u884C</h2>
          <div class="panel-meta">\u624B\u52A8\u89E6\u53D1\u7ACB\u5373\u63A8\u8FDB 3 \u4E2A\u5B50\u8BF7\u6C42 \xB7 \u5176\u4F59\u7531\u6BCF 10 \u5206\u949F\u5B9A\u65F6\u4EFB\u52A1\u7EED\u8DD1</div>
        </div>
      </div>
      <span class="badge cyan">CONSOLE</span>
    </div>

    <div class="actions">
      <button class="btn primary" data-run="concept" ${c?"disabled":""}>\u7ACB\u5373\u7B7E\u5230\uFF08\u6982\u5FF5\u7248\uFF09</button>
      <button class="btn orange" data-run="std" ${u&&c?"disabled":""}>\u7ACB\u5373\u9886\u53D6\uFF08\u8C6A\u534E VIP + \u91D1\u5E01\uFF09</button>
      <a class="btn ghost" href="/login">\u626B\u7801\u767B\u5F55 / \u6DFB\u52A0\u8D26\u53F7</a>
    </div>

    <div class="terminal" id="terminal">
      <div class="term-bar"><i></i><i></i><i></i><span>RUN LOG</span></div>
      <div id="log"></div>
    </div>
  </section>

  <p class="footer">
    <span>KG AUTO \xB7 CLOUDFLARE WORKERS</span>
    <span class="ver">\u4EC5\u4F9B\u4E2A\u4EBA\u5B66\u4E60\u4F7F\u7528</span>
  </p>
</div>

<script>
var termEl = document.getElementById('terminal');
var logEl = document.getElementById('log');

function appendLog(text) {
  termEl.classList.add('show');
  logEl.textContent += text + '\\n';
  logEl.scrollTop = logEl.scrollHeight;
}

document.getElementById('refreshBtn').onclick = function () { location.reload(); };

function tickClock() {
  var el = document.getElementById('clock');
  if (!el) return;
  var d = new Date(Date.now() + 8 * 3600 * 1000);
  var p = function (n) { return String(n).padStart(2, '0'); };
  el.textContent = p(d.getUTCHours()) + ':' + p(d.getUTCMinutes()) + ':' + p(d.getUTCSeconds()) + ' CST';
}
tickClock();
setInterval(tickClock, 1000);

document.querySelectorAll('[data-del]').forEach(function (btn) {
  btn.onclick = async function () {
    var id = this.dataset.del;
    var kind = this.dataset.kind || 'concept';
    var name = this.dataset.name || '\u8BE5\u8D26\u53F7';
    if (!confirm('\u786E\u8BA4\u5220\u9664\u8D26\u53F7\u300C' + name + '\u300D\uFF1F\\n\u5220\u9664\u540E token \u7ACB\u5373\u4ECE\u5B58\u50A8\u79FB\u9664\uFF0C\u9700\u91CD\u65B0\u626B\u7801\u767B\u5F55\u3002')) return;
    this.disabled = true;
    this.textContent = '\u5220\u9664\u4E2D...';
    try {
      var resp = await fetch('/api/accounts?type=' + kind, {
        method: 'DELETE',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id: id })
      });
      var data = await resp.json();
      if (!data.ok) throw new Error(data.error || '\u5220\u9664\u5931\u8D25');
      location.reload();
    } catch (e) {
      this.disabled = false;
      this.textContent = '\u5220\u9664';
      alert('\u5220\u9664\u5931\u8D25: ' + e.message);
    }
  };
});

document.querySelectorAll('[data-run]').forEach(function (btn) {
  btn.onclick = async function () {
    var type = this.dataset.run;
    var others = document.querySelectorAll('[data-run]');
    others.forEach(function (b) { b.disabled = true; });
    termEl.classList.add('show');
    logEl.textContent = '';
    appendLog(type === 'std'
      ? '\u63D0\u4EA4\u8C6A\u534E VIP + \u91D1\u5E01\u4EFB\u52A1\u5230\u961F\u5217\uFF08\u672C\u6B21\u63A8\u8FDB \u22643 \u4E2A\u5B50\u8BF7\u6C42\uFF0C\u5176\u4F59\u7531\u5B9A\u65F6\u4EFB\u52A1\u7EED\u8DD1\uFF09...'
      : '\u63D0\u4EA4\u6982\u5FF5\u7248\u7B7E\u5230\u5230\u961F\u5217\uFF08\u672C\u6B21\u63A8\u8FDB \u22643 \u4E2A\u5B50\u8BF7\u6C42\uFF0C\u5176\u4F59\u7531\u5B9A\u65F6\u4EFB\u52A1\u7EED\u8DD1\uFF09...');
    try {
      var resp = await fetch('/api/checkin?type=' + type, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: '{}'
      });
      if (!resp.ok) {
        var errData = await resp.json().catch(function () { return {}; });
        throw new Error(errData.error || ('HTTP ' + resp.status));
      }
      var reader = resp.body.getReader();
      var decoder = new TextDecoder();
      while (true) {
        var chunk = await reader.read();
        if (chunk.done) break;
        appendLog(decoder.decode(chunk.value, { stream: true }));
      }
      appendLog('--- \u672C\u6B21\u63A8\u8FDB\u5B8C\u6210\uFF0C3 \u79D2\u540E\u5237\u65B0\u72B6\u6001\uFF08\u5269\u4F59\u6B65\u9AA4\u7531\u6BCF 10 \u5206\u949F\u5B9A\u65F6\u4EFB\u52A1\u7EED\u8DD1\uFF09---');
      setTimeout(function () { location.reload(); }, 3000);
    } catch (e) {
      appendLog('\u8BF7\u6C42\u5931\u8D25: ' + e.message);
      others.forEach(function (b) { b.disabled = false; });
    }
  };
});
<\/script>
</body>
</html>`}function Fa(){return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#05070d" />
<title>\u626B\u7801\u767B\u5F55 \xB7 KG AUTO</title>
<style>
:root{
  --bg:#04060c;--line:rgba(86,160,255,.16);--txt:#e6f0ff;--muted:#8ba3c7;--dim:#5b7095;
  --cyan:#22d3ee;--blue:#4f8cff;--purple:#a78bfa;--green:#34d399;--orange:#fb923c;
  --mono:ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;
}
*{margin:0;padding:0;box-sizing:border-box}
body{
  min-height:100vh;padding:28px 18px 40px;color:var(--txt);
  font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif;
  background:
    radial-gradient(820px 480px at 12% -10%,rgba(34,211,238,.18),transparent 62%),
    radial-gradient(760px 460px at 90% -6%,rgba(167,139,250,.16),transparent 62%),
    radial-gradient(700px 560px at 50% 112%,rgba(59,130,246,.13),transparent 64%),
    var(--bg);
  display:flex;justify-content:center;
}
body::before{
  content:"";position:fixed;inset:0;z-index:0;pointer-events:none;
  background-image:
    linear-gradient(rgba(120,180,255,.055) 1px,transparent 1px),
    linear-gradient(90deg,rgba(120,180,255,.055) 1px,transparent 1px);
  background-size:46px 46px;
  -webkit-mask-image:radial-gradient(ellipse at 50% 0%,#000 24%,transparent 76%);
  mask-image:radial-gradient(ellipse at 50% 0%,#000 24%,transparent 76%);
}
body::after{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;background:radial-gradient(ellipse at 50% 0%,transparent 55%,rgba(0,0,0,.55) 100%)}
.wrap{position:relative;z-index:1;max-width:960px;width:100%;margin-top:8px}
.head{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:22px;padding:16px 20px;border:1px solid var(--line);border-radius:18px;background:linear-gradient(180deg,rgba(18,30,54,.86),rgba(7,12,24,.78));backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.head-left{display:flex;align-items:center;gap:14px}
.logo{width:42px;height:42px;flex:none;display:grid;place-items:center;clip-path:polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%);background:linear-gradient(150deg,#22d3ee,#2563eb 55%,#7c3aed);box-shadow:0 0 24px rgba(34,211,238,.45)}
.logo svg{width:22px;height:22px;color:#041018}
.head h1{font-size:19px;letter-spacing:.14em;font-weight:800;background:linear-gradient(90deg,#f2fbff,#7dd3fc 42%,#a78bfa);-webkit-background-clip:text;background-clip:text;color:transparent}
.head p{margin-top:5px;font-family:var(--mono);font-size:10.5px;letter-spacing:.05em;color:var(--muted)}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}
.card{position:relative;overflow:hidden;padding:22px;border:1px solid var(--line);border-radius:18px;background:linear-gradient(180deg,rgba(16,27,50,.82),rgba(6,10,20,.9));backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);text-align:center}
.card::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:linear-gradient(90deg,transparent,rgba(34,211,238,.75),rgba(167,139,250,.5),transparent)}
.card.std::before{background:linear-gradient(90deg,transparent,rgba(251,146,60,.8),rgba(251,191,36,.5),transparent)}
.card h2{font-size:15px;font-weight:700;letter-spacing:.04em;margin-bottom:7px;display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap}
.card .desc{color:var(--muted);font-size:12px;line-height:1.7;margin-bottom:16px}
.tag{font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:.12em;padding:3px 9px;border-radius:999px;border:1px solid;background:rgba(34,211,238,.09);color:#67e8f9;border-color:rgba(34,211,238,.4)}
.tag.std{background:rgba(251,146,60,.09);color:#fdba74;border-color:rgba(251,146,60,.4)}
.qr-frame{position:relative;display:inline-flex;padding:9px;border-radius:16px;border:1px solid rgba(34,211,238,.28);background:linear-gradient(150deg,rgba(34,211,238,.16),rgba(79,140,255,.06));animation:frameGlow 3.8s ease-in-out infinite}
.card.std .qr-frame{border-color:rgba(251,146,60,.28);background:linear-gradient(150deg,rgba(251,146,60,.14),rgba(251,191,36,.05));animation-name:frameGlowOrange}
.qr-frame::before,.qr-frame::after{content:"";position:absolute;width:18px;height:18px;border:2px solid rgba(34,211,238,.75);pointer-events:none;z-index:2}
.qr-frame::before{left:-1px;top:-1px;border-right:none;border-bottom:none;border-radius:7px 0 0 0}
.qr-frame::after{right:-1px;bottom:-1px;border-left:none;border-top:none;border-radius:0 0 7px 0}
.card.std .qr-frame::before,.card.std .qr-frame::after{border-color:rgba(251,146,60,.8)}
@keyframes frameGlow{0%,100%{box-shadow:0 0 34px -20px rgba(34,211,238,.55)}50%{box-shadow:0 0 50px -16px rgba(34,211,238,.9)}}
@keyframes frameGlowOrange{0%,100%{box-shadow:0 0 34px -20px rgba(251,146,60,.5)}50%{box-shadow:0 0 50px -16px rgba(251,146,60,.85)}}
.qrbox{position:relative;overflow:hidden;background:#fff;border-radius:11px;padding:14px;display:inline-flex;align-items:center;justify-content:center;min-height:212px;min-width:212px}
.qrbox svg{width:184px;height:184px;display:block}
.qrbox .placeholder{color:#64748b;font-size:12px;font-family:var(--mono);letter-spacing:.06em}
.status{margin-top:14px;font-family:var(--mono);font-size:11.5px;font-weight:600;min-height:20px;letter-spacing:.02em}
.ok{color:#6ee7b7}.err{color:#fda4af}.muted{color:var(--muted)}
.btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:7px;margin-top:14px;padding:9px 18px;border:1px solid transparent;border-radius:10px;font-family:inherit;font-size:13px;font-weight:600;line-height:1;cursor:pointer;transition:transform .18s ease,filter .18s ease,background .18s ease,border-color .18s ease}
.btn.primary{background:linear-gradient(135deg,#0891b2,#2563eb);color:#f0fdff;box-shadow:0 10px 26px -14px rgba(34,211,238,.9)}
.btn.primary:hover{filter:brightness(1.12);transform:translateY(-1px)}
.btn.orange{background:linear-gradient(135deg,#c2410c,#f59e0b);color:#fff7ed;box-shadow:0 10px 26px -14px rgba(251,146,60,.9)}
.btn.orange:hover{filter:brightness(1.12);transform:translateY(-1px)}
.btn:disabled{opacity:.38;cursor:not-allowed;transform:none;filter:none;box-shadow:none}
.btn.ghost{background:rgba(120,170,255,.06);border-color:rgba(120,170,255,.22);color:#cfe0f7}
.btn.ghost:hover{background:rgba(120,170,255,.13);border-color:rgba(120,170,255,.42)}
.foot{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:24px;padding-top:16px;border-top:1px solid rgba(120,170,255,.1);font-family:var(--mono);font-size:10.5px;letter-spacing:.08em;color:#40536f}
.foot a{color:#67e8f9;text-decoration:none}
.foot a:hover{text-decoration:underline}
@media (max-width:640px){
  body{padding:16px 12px 32px}
  .head{padding:14px;border-radius:16px}
  .head h1{font-size:16px}
  .card{padding:18px;border-radius:16px}
  .qrbox{min-height:190px;min-width:190px}
  .qrbox svg{width:166px;height:166px}
}
</style>
</head>
<body>
<div class="wrap">
  <header class="head">
    <div class="head-left">
      <div class="logo" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 13v-2M8 16V8M12 19V5M16 16V8M20 13v-2"/>
        </svg>
      </div>
      <div>
        <h1>SCAN TO LINK</h1>
        <p>\u4E24\u4E2A\u5BA2\u6237\u7AEF\u5206\u522B\u626B\u7801 \xB7 \u843D\u5230\u4E24\u5957\u72EC\u7ACB\u8D26\u53F7\u6C60 \xB7 \u4E8C\u7EF4\u7801\u6709\u6548\u671F\u7EA6 2 \u5206\u949F</p>
      </div>
    </div>
    <a class="btn ghost" href="/">\u8FD4\u56DE\u63A7\u5236\u53F0</a>
  </header>

  <div class="cards">
    <div class="card">
      <h2><span class="tag">CONCEPT</span>\u6982\u5FF5 VIP \u7B7E\u5230</h2>
      <p class="desc">\u8BF7\u7528\u300C\u9177\u72D7\u6982\u5FF5\u7248 APP\u300D\u626B\u63CF<br/>\u6BCF\u5929\u9886 1 \u5929\u6982\u5FF5 VIP\uFF08\u542C\u6B4C + \u5E7F\u544A\u4EFB\u52A1\uFF09</p>
      <div class="qr-frame">
        <div class="qrbox" id="qrbox-concept"><span class="placeholder">\u6B63\u5728\u751F\u6210\u4E8C\u7EF4\u7801...</span></div>
      </div>
      <div class="status muted" id="status-concept"></div>
      <div><button class="btn primary" id="gen-concept">\u91CD\u65B0\u751F\u6210</button></div>
    </div>

    <div class="card std">
      <h2><span class="tag std">SVIP</span>\u9177\u72D7\u97F3\u4E50\u8C6A\u534E VIP</h2>
      <p class="desc">\u8BF7\u7528\u300C\u9177\u72D7\u97F3\u4E50 APP\u300D\u626B\u63CF<br/>\u6BCF\u5929\u505A 5 \u6863\u4EFB\u52A1\u6512 5000 \u5E01\u6362 1 \u5929\u8C6A\u534E VIP</p>
      <div class="qr-frame">
        <div class="qrbox" id="qrbox-std"><span class="placeholder">\u6B63\u5728\u751F\u6210\u4E8C\u7EF4\u7801...</span></div>
      </div>
      <div class="status muted" id="status-std"></div>
      <div><button class="btn orange" id="gen-std">\u91CD\u65B0\u751F\u6210</button></div>
    </div>
  </div>

  <p class="foot"><span>KG AUTO \xB7 CLOUDFLARE WORKERS</span><span>\xB7</span><a href="/">\u8FD4\u56DE\u72B6\u6001\u9875</a></p>
</div>
<script>
function initCard(type, appName) {
  var box = document.getElementById('qrbox-' + type);
  var statusEl = document.getElementById('status-' + type);
  var genBtn = document.getElementById('gen-' + type);
  var currentKey = '';
  var polling = null;
  var elapsed = 0;

  function setStatus(text, cls) {
    statusEl.textContent = text;
    statusEl.className = 'status ' + (cls || 'muted');
  }

  function stopPolling() {
    if (polling) { clearInterval(polling); polling = null; }
  }

  async function gen() {
    stopPolling();
    currentKey = '';
    elapsed = 0;
    genBtn.disabled = true;
    box.innerHTML = '<span class="placeholder">\u751F\u6210\u4E2D...</span>';
    setStatus('\u6B63\u5728\u5411\u9177\u72D7\u7533\u8BF7\u4E8C\u7EF4\u7801...', 'muted');
    try {
      var resp = await fetch('/api/qr?type=' + type, { method: 'POST' });
      var data = await resp.json();
      if (!data.ok) throw new Error(data.error || '\u751F\u6210\u5931\u8D25');
      currentKey = data.key;
      box.innerHTML = data.svg;
      setStatus('\u8BF7\u7528\u300C' + appName + '\u300D\u626B\u7801', 'muted');
      genBtn.disabled = false;
      poll();
    } catch (e) {
      box.innerHTML = '<span class="placeholder">\u751F\u6210\u5931\u8D25</span>';
      setStatus('\u4E8C\u7EF4\u7801\u751F\u6210\u5931\u8D25: ' + e.message, 'err');
      genBtn.disabled = false;
    }
  }

  function poll() {
    stopPolling();
    polling = setInterval(async function () {
      if (!currentKey) return;
      elapsed += 2;
      if (elapsed > 115) {
        stopPolling();
        setStatus('\u274C \u4E8C\u7EF4\u7801\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u70B9\u51FB\u91CD\u65B0\u751F\u6210', 'err');
        return;
      }
      try {
        var resp = await fetch('/api/qr/status?type=' + type + '&key=' + encodeURIComponent(currentKey));
        var data = await resp.json();
        if (data.status === 4) {
          stopPolling();
          setStatus('\u2705 \u767B\u5F55\u6210\u529F\uFF01\u8D26\u53F7\u5DF2\u4FDD\u5B58\uFF0C3 \u79D2\u540E\u8FD4\u56DE...', 'ok');
          setTimeout(function () { location.href = '/'; }, 3000);
        } else if (data.status === 0) {
          stopPolling();
          setStatus('\u274C \u4E8C\u7EF4\u7801\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u70B9\u51FB\u91CD\u65B0\u751F\u6210', 'err');
        } else if (data.status === 2) {
          setStatus('\u5DF2\u626B\u7801\uFF0C\u8BF7\u5728\u624B\u673A\u4E0A\u70B9\u51FB\u786E\u8BA4...', 'muted');
        } else if (data.status === -1) {
          stopPolling();
          setStatus('\u274C ' + (data.error || '\u67E5\u8BE2\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u751F\u6210'), 'err');
        } else {
          setStatus('\u7B49\u5F85\u626B\u7801... (' + elapsed + 's)', 'muted');
        }
      } catch (e) {
        setStatus('\u8F6E\u8BE2\u5931\u8D25\uFF0C\u91CD\u8BD5\u4E2D...', 'err');
      }
    }, 2000);
  }

  genBtn.onclick = gen;
  gen();
}

initCard('concept', '\u9177\u72D7\u6982\u5FF5\u7248 APP');
initCard('std', '\u9177\u72D7\u97F3\u4E50 APP');
<\/script>
</body>
</html>`}function M(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Mr(t){try{let e=new Date(t);if(isNaN(e.getTime()))return"\u2014";let n=a(r=>String(r).padStart(2,"0"),"p");return`${e.getFullYear()}-${n(e.getMonth()+1)}-${n(e.getDate())} ${n(e.getHours())}:${n(e.getMinutes())}`}catch{return"\u2014"}}var Ga,an=Y(()=>{Ga={\u6210\u529F:"ok",\u5DF2\u9886\u53D6:"ok",\u5DF2\u9886\u53D6\u8FC7:"info",\u90E8\u5206\u5931\u8D25:"warn",\u672A\u8FBE\u6807:"warn",\u8DF3\u8FC7:"warn",\u65E0\u8D44\u683C:"warn"};a(bt,"statusPill");a(Ir,"progressBar");a(H,"fmtNum");a(za,"statusPage");a(Fa,"loginPage");a(M,"escapeHtml");a(Mr,"formatTime")});var Dr=_((Xi,Pr)=>{Pr.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var ae=_(be=>{var sn,ja=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];be.getSymbolSize=a(function(e){if(!e)throw new Error('"version" cannot be null or undefined');if(e<1||e>40)throw new Error('"version" should be in range from 1 to 40');return e*4+17},"getSymbolSize");be.getSymbolTotalCodewords=a(function(e){return ja[e]},"getSymbolTotalCodewords");be.getBCHDigit=function(t){let e=0;for(;t!==0;)e++,t>>>=1;return e};be.setToSJISFunction=a(function(e){if(typeof e!="function")throw new Error('"toSJISFunc" is not a valid function.');sn=e},"setToSJISFunction");be.isKanjiModeEnabled=function(){return typeof sn<"u"};be.toSJIS=a(function(e){return sn(e)},"toSJIS")});var xt=_(F=>{F.L={bit:1};F.M={bit:0};F.Q={bit:3};F.H={bit:2};function qa(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"l":case"low":return F.L;case"m":case"medium":return F.M;case"q":case"quartile":return F.Q;case"h":case"high":return F.H;default:throw new Error("Unknown EC Level: "+t)}}a(qa,"fromString");F.isValid=a(function(e){return e&&typeof e.bit<"u"&&e.bit>=0&&e.bit<4},"isValid");F.from=a(function(e,n){if(F.isValid(e))return e;try{return qa(e)}catch{return n}},"from")});var Lr=_((rc,Rr)=>{function Br(){this.buffer=[],this.length=0}a(Br,"BitBuffer");Br.prototype={get:a(function(t){let e=Math.floor(t/8);return(this.buffer[e]>>>7-t%8&1)===1},"get"),put:a(function(t,e){for(let n=0;n<e;n++)this.putBit((t>>>e-n-1&1)===1)},"put"),getLengthInBits:a(function(){return this.length},"getLengthInBits"),putBit:a(function(t){let e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),t&&(this.buffer[e]|=128>>>this.length%8),this.length++},"putBit")};Rr.exports=Br});var Kr=_((ac,Ur)=>{function We(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}a(We,"BitMatrix");We.prototype.set=function(t,e,n,r){let o=t*this.size+e;this.data[o]=n,r&&(this.reservedBit[o]=!0)};We.prototype.get=function(t,e){return this.data[t*this.size+e]};We.prototype.xor=function(t,e,n){this.data[t*this.size+e]^=n};We.prototype.isReserved=function(t,e){return this.reservedBit[t*this.size+e]};Ur.exports=We});var Or=_(yt=>{var Ha=ae().getSymbolSize;yt.getRowColCoords=a(function(e){if(e===1)return[];let n=Math.floor(e/7)+2,r=Ha(e),o=r===145?26:Math.ceil((r-13)/(2*n-2))*2,i=[r-7];for(let s=1;s<n-1;s++)i[s]=i[s-1]-o;return i.push(6),i.reverse()},"getRowColCoords");yt.getPositions=a(function(e){let n=[],r=yt.getRowColCoords(e),o=r.length;for(let i=0;i<o;i++)for(let s=0;s<o;s++)i===0&&s===0||i===0&&s===o-1||i===o-1&&s===0||n.push([r[i],r[s]]);return n},"getPositions")});var zr=_(Gr=>{var Ja=ae().getSymbolSize,Vr=7;Gr.getPositions=a(function(e){let n=Ja(e);return[[0,0],[n-Vr,0],[0,n-Vr]]},"getPositions")});var Fr=_(P=>{P.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var xe={N1:3,N2:3,N3:40,N4:10};P.isValid=a(function(e){return e!=null&&e!==""&&!isNaN(e)&&e>=0&&e<=7},"isValid");P.from=a(function(e){return P.isValid(e)?parseInt(e,10):void 0},"from");P.getPenaltyN1=a(function(e){let n=e.size,r=0,o=0,i=0,s=null,l=null;for(let d=0;d<n;d++){o=i=0,s=l=null;for(let c=0;c<n;c++){let u=e.get(d,c);u===s?o++:(o>=5&&(r+=xe.N1+(o-5)),s=u,o=1),u=e.get(c,d),u===l?i++:(i>=5&&(r+=xe.N1+(i-5)),l=u,i=1)}o>=5&&(r+=xe.N1+(o-5)),i>=5&&(r+=xe.N1+(i-5))}return r},"getPenaltyN1");P.getPenaltyN2=a(function(e){let n=e.size,r=0;for(let o=0;o<n-1;o++)for(let i=0;i<n-1;i++){let s=e.get(o,i)+e.get(o,i+1)+e.get(o+1,i)+e.get(o+1,i+1);(s===4||s===0)&&r++}return r*xe.N2},"getPenaltyN2");P.getPenaltyN3=a(function(e){let n=e.size,r=0,o=0,i=0;for(let s=0;s<n;s++){o=i=0;for(let l=0;l<n;l++)o=o<<1&2047|e.get(s,l),l>=10&&(o===1488||o===93)&&r++,i=i<<1&2047|e.get(l,s),l>=10&&(i===1488||i===93)&&r++}return r*xe.N3},"getPenaltyN3");P.getPenaltyN4=a(function(e){let n=0,r=e.data.length;for(let i=0;i<r;i++)n+=e.data[i];return Math.abs(Math.ceil(n*100/r/5)-10)*xe.N4},"getPenaltyN4");function Ya(t,e,n){switch(t){case P.Patterns.PATTERN000:return(e+n)%2===0;case P.Patterns.PATTERN001:return e%2===0;case P.Patterns.PATTERN010:return n%3===0;case P.Patterns.PATTERN011:return(e+n)%3===0;case P.Patterns.PATTERN100:return(Math.floor(e/2)+Math.floor(n/3))%2===0;case P.Patterns.PATTERN101:return e*n%2+e*n%3===0;case P.Patterns.PATTERN110:return(e*n%2+e*n%3)%2===0;case P.Patterns.PATTERN111:return(e*n%3+(e+n)%2)%2===0;default:throw new Error("bad maskPattern:"+t)}}a(Ya,"getMaskAt");P.applyMask=a(function(e,n){let r=n.size;for(let o=0;o<r;o++)for(let i=0;i<r;i++)n.isReserved(i,o)||n.xor(i,o,Ya(e,i,o))},"applyMask");P.getBestMask=a(function(e,n){let r=Object.keys(P.Patterns).length,o=0,i=1/0;for(let s=0;s<r;s++){n(s),P.applyMask(s,e);let l=P.getPenaltyN1(e)+P.getPenaltyN2(e)+P.getPenaltyN3(e)+P.getPenaltyN4(e);P.applyMask(s,e),l<i&&(i=l,o=s)}return o},"getBestMask")});var dn=_(cn=>{var se=xt(),wt=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],kt=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];cn.getBlocksCount=a(function(e,n){switch(n){case se.L:return wt[(e-1)*4+0];case se.M:return wt[(e-1)*4+1];case se.Q:return wt[(e-1)*4+2];case se.H:return wt[(e-1)*4+3];default:return}},"getBlocksCount");cn.getTotalCodewordsCount=a(function(e,n){switch(n){case se.L:return kt[(e-1)*4+0];case se.M:return kt[(e-1)*4+1];case se.Q:return kt[(e-1)*4+2];case se.H:return kt[(e-1)*4+3];default:return}},"getTotalCodewordsCount")});var jr=_(St=>{var Xe=new Uint8Array(512),vt=new Uint8Array(256);a(function(){let e=1;for(let n=0;n<255;n++)Xe[n]=e,vt[e]=n,e<<=1,e&256&&(e^=285);for(let n=255;n<512;n++)Xe[n]=Xe[n-255]},"initTables")();St.log=a(function(e){if(e<1)throw new Error("log("+e+")");return vt[e]},"log");St.exp=a(function(e){return Xe[e]},"exp");St.mul=a(function(e,n){return e===0||n===0?0:Xe[vt[e]+vt[n]]},"mul")});var qr=_(Ze=>{var ln=jr();Ze.mul=a(function(e,n){let r=new Uint8Array(e.length+n.length-1);for(let o=0;o<e.length;o++)for(let i=0;i<n.length;i++)r[o+i]^=ln.mul(e[o],n[i]);return r},"mul");Ze.mod=a(function(e,n){let r=new Uint8Array(e);for(;r.length-n.length>=0;){let o=r[0];for(let s=0;s<n.length;s++)r[s]^=ln.mul(n[s],o);let i=0;for(;i<r.length&&r[i]===0;)i++;r=r.slice(i)}return r},"mod");Ze.generateECPolynomial=a(function(e){let n=new Uint8Array([1]);for(let r=0;r<e;r++)n=Ze.mul(n,new Uint8Array([1,ln.exp(r)]));return n},"generateECPolynomial")});var Yr=_((yc,Jr)=>{var Hr=qr();function un(t){this.genPoly=void 0,this.degree=t,this.degree&&this.initialize(this.degree)}a(un,"ReedSolomonEncoder");un.prototype.initialize=a(function(e){this.degree=e,this.genPoly=Hr.generateECPolynomial(this.degree)},"initialize");un.prototype.encode=a(function(e){if(!this.genPoly)throw new Error("Encoder not initialized");let n=new Uint8Array(e.length+this.degree);n.set(e);let r=Hr.mod(n,this.genPoly),o=this.degree-r.length;if(o>0){let i=new Uint8Array(this.degree);return i.set(r,o),i}return r},"encode");Jr.exports=un});var fn=_(Qr=>{Qr.isValid=a(function(e){return!isNaN(e)&&e>=1&&e<=40},"isValid")});var pn=_(X=>{var Wr="[0-9]+",Qa="[A-Z $%*+\\-./:]+",et="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";et=et.replace(/u/g,"\\u");var Wa="(?:(?![A-Z0-9 $%*+\\-./:]|"+et+`)(?:.|[\r
]))+`;X.KANJI=new RegExp(et,"g");X.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");X.BYTE=new RegExp(Wa,"g");X.NUMERIC=new RegExp(Wr,"g");X.ALPHANUMERIC=new RegExp(Qa,"g");var Xa=new RegExp("^"+et+"$"),Za=new RegExp("^"+Wr+"$"),es=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");X.testKanji=a(function(e){return Xa.test(e)},"testKanji");X.testNumeric=a(function(e){return Za.test(e)},"testNumeric");X.testAlphanumeric=a(function(e){return es.test(e)},"testAlphanumeric")});var ie=_(L=>{var ts=fn(),gn=pn();L.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};L.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};L.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};L.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};L.MIXED={bit:-1};L.getCharCountIndicator=a(function(e,n){if(!e.ccBits)throw new Error("Invalid mode: "+e);if(!ts.isValid(n))throw new Error("Invalid version: "+n);return n>=1&&n<10?e.ccBits[0]:n<27?e.ccBits[1]:e.ccBits[2]},"getCharCountIndicator");L.getBestModeForData=a(function(e){return gn.testNumeric(e)?L.NUMERIC:gn.testAlphanumeric(e)?L.ALPHANUMERIC:gn.testKanji(e)?L.KANJI:L.BYTE},"getBestModeForData");L.toString=a(function(e){if(e&&e.id)return e.id;throw new Error("Invalid mode")},"toString");L.isValid=a(function(e){return e&&e.bit&&e.ccBits},"isValid");function ns(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"numeric":return L.NUMERIC;case"alphanumeric":return L.ALPHANUMERIC;case"kanji":return L.KANJI;case"byte":return L.BYTE;default:throw new Error("Unknown mode: "+t)}}a(ns,"fromString");L.from=a(function(e,n){if(L.isValid(e))return e;try{return ns(e)}catch{return n}},"from")});var no=_(ye=>{var $t=ae(),rs=dn(),Xr=xt(),ce=ie(),hn=fn(),eo=7973,Zr=$t.getBCHDigit(eo);function os(t,e,n){for(let r=1;r<=40;r++)if(e<=ye.getCapacity(r,n,t))return r}a(os,"getBestVersionForDataLength");function to(t,e){return ce.getCharCountIndicator(t,e)+4}a(to,"getReservedBitsCount");function as(t,e){let n=0;return t.forEach(function(r){let o=to(r.mode,e);n+=o+r.getBitsLength()}),n}a(as,"getTotalBitsFromDataArray");function ss(t,e){for(let n=1;n<=40;n++)if(as(t,n)<=ye.getCapacity(n,e,ce.MIXED))return n}a(ss,"getBestVersionForMixedData");ye.from=a(function(e,n){return hn.isValid(e)?parseInt(e,10):n},"from");ye.getCapacity=a(function(e,n,r){if(!hn.isValid(e))throw new Error("Invalid QR Code version");typeof r>"u"&&(r=ce.BYTE);let o=$t.getSymbolTotalCodewords(e),i=rs.getTotalCodewordsCount(e,n),s=(o-i)*8;if(r===ce.MIXED)return s;let l=s-to(r,e);switch(r){case ce.NUMERIC:return Math.floor(l/10*3);case ce.ALPHANUMERIC:return Math.floor(l/11*2);case ce.KANJI:return Math.floor(l/13);case ce.BYTE:default:return Math.floor(l/8)}},"getCapacity");ye.getBestVersionForData=a(function(e,n){let r,o=Xr.from(n,Xr.M);if(Array.isArray(e)){if(e.length>1)return ss(e,o);if(e.length===0)return 1;r=e[0]}else r=e;return os(r.mode,r.getLength(),o)},"getBestVersionForData");ye.getEncodedBits=a(function(e){if(!hn.isValid(e)||e<7)throw new Error("Invalid QR Code version");let n=e<<12;for(;$t.getBCHDigit(n)-Zr>=0;)n^=eo<<$t.getBCHDigit(n)-Zr;return e<<12|n},"getEncodedBits")});var so=_(ao=>{var mn=ae(),oo=1335,is=21522,ro=mn.getBCHDigit(oo);ao.getEncodedBits=a(function(e,n){let r=e.bit<<3|n,o=r<<10;for(;mn.getBCHDigit(o)-ro>=0;)o^=oo<<mn.getBCHDigit(o)-ro;return(r<<10|o)^is},"getEncodedBits")});var co=_((Ic,io)=>{var cs=ie();function _e(t){this.mode=cs.NUMERIC,this.data=t.toString()}a(_e,"NumericData");_e.getBitsLength=a(function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)},"getBitsLength");_e.prototype.getLength=a(function(){return this.data.length},"getLength");_e.prototype.getBitsLength=a(function(){return _e.getBitsLength(this.data.length)},"getBitsLength");_e.prototype.write=a(function(e){let n,r,o;for(n=0;n+3<=this.data.length;n+=3)r=this.data.substr(n,3),o=parseInt(r,10),e.put(o,10);let i=this.data.length-n;i>0&&(r=this.data.substr(n),o=parseInt(r,10),e.put(o,i*3+1))},"write");io.exports=_e});var uo=_((Pc,lo)=>{var ds=ie(),bn=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function Ie(t){this.mode=ds.ALPHANUMERIC,this.data=t}a(Ie,"AlphanumericData");Ie.getBitsLength=a(function(e){return 11*Math.floor(e/2)+6*(e%2)},"getBitsLength");Ie.prototype.getLength=a(function(){return this.data.length},"getLength");Ie.prototype.getBitsLength=a(function(){return Ie.getBitsLength(this.data.length)},"getBitsLength");Ie.prototype.write=a(function(e){let n;for(n=0;n+2<=this.data.length;n+=2){let r=bn.indexOf(this.data[n])*45;r+=bn.indexOf(this.data[n+1]),e.put(r,11)}this.data.length%2&&e.put(bn.indexOf(this.data[n]),6)},"write");lo.exports=Ie});var po=_((Bc,fo)=>{var ls=ie();function Me(t){this.mode=ls.BYTE,typeof t=="string"?this.data=new TextEncoder().encode(t):this.data=new Uint8Array(t)}a(Me,"ByteData");Me.getBitsLength=a(function(e){return e*8},"getBitsLength");Me.prototype.getLength=a(function(){return this.data.length},"getLength");Me.prototype.getBitsLength=a(function(){return Me.getBitsLength(this.data.length)},"getBitsLength");Me.prototype.write=function(t){for(let e=0,n=this.data.length;e<n;e++)t.put(this.data[e],8)};fo.exports=Me});var ho=_((Lc,go)=>{var us=ie(),fs=ae();function Pe(t){this.mode=us.KANJI,this.data=t}a(Pe,"KanjiData");Pe.getBitsLength=a(function(e){return e*13},"getBitsLength");Pe.prototype.getLength=a(function(){return this.data.length},"getLength");Pe.prototype.getBitsLength=a(function(){return Pe.getBitsLength(this.data.length)},"getBitsLength");Pe.prototype.write=function(t){let e;for(e=0;e<this.data.length;e++){let n=fs.toSJIS(this.data[e]);if(n>=33088&&n<=40956)n-=33088;else if(n>=57408&&n<=60351)n-=49472;else throw new Error("Invalid SJIS character: "+this.data[e]+`
Make sure your charset is UTF-8`);n=(n>>>8&255)*192+(n&255),t.put(n,13)}};go.exports=Pe});var mo=_((Kc,xn)=>{"use strict";var tt={single_source_shortest_paths:a(function(t,e,n){var r={},o={};o[e]=0;var i=tt.PriorityQueue.make();i.push(e,0);for(var s,l,d,c,u,f,h,w,y;!i.empty();){s=i.pop(),l=s.value,c=s.cost,u=t[l]||{};for(d in u)u.hasOwnProperty(d)&&(f=u[d],h=c+f,w=o[d],y=typeof o[d]>"u",(y||w>h)&&(o[d]=h,i.push(d,h),r[d]=l))}if(typeof n<"u"&&typeof o[n]>"u"){var p=["Could not find a path from ",e," to ",n,"."].join("");throw new Error(p)}return r},"single_source_shortest_paths"),extract_shortest_path_from_predecessor_list:a(function(t,e){for(var n=[],r=e,o;r;)n.push(r),o=t[r],r=t[r];return n.reverse(),n},"extract_shortest_path_from_predecessor_list"),find_path:a(function(t,e,n){var r=tt.single_source_shortest_paths(t,e,n);return tt.extract_shortest_path_from_predecessor_list(r,n)},"find_path"),PriorityQueue:{make:a(function(t){var e=tt.PriorityQueue,n={},r;t=t||{};for(r in e)e.hasOwnProperty(r)&&(n[r]=e[r]);return n.queue=[],n.sorter=t.sorter||e.default_sorter,n},"make"),default_sorter:a(function(t,e){return t.cost-e.cost},"default_sorter"),push:a(function(t,e){var n={value:t,cost:e};this.queue.push(n),this.queue.sort(this.sorter)},"push"),pop:a(function(){return this.queue.shift()},"pop"),empty:a(function(){return this.queue.length===0},"empty")}};typeof xn<"u"&&(xn.exports=tt)});var $o=_(De=>{var A=ie(),yo=co(),wo=uo(),ko=po(),vo=ho(),nt=pn(),Nt=ae(),ps=mo();function bo(t){return unescape(encodeURIComponent(t)).length}a(bo,"getStringByteLength");function rt(t,e,n){let r=[],o;for(;(o=t.exec(n))!==null;)r.push({data:o[0],index:o.index,mode:e,length:o[0].length});return r}a(rt,"getSegments");function So(t){let e=rt(nt.NUMERIC,A.NUMERIC,t),n=rt(nt.ALPHANUMERIC,A.ALPHANUMERIC,t),r,o;return Nt.isKanjiModeEnabled()?(r=rt(nt.BYTE,A.BYTE,t),o=rt(nt.KANJI,A.KANJI,t)):(r=rt(nt.BYTE_KANJI,A.BYTE,t),o=[]),e.concat(n,r,o).sort(function(s,l){return s.index-l.index}).map(function(s){return{data:s.data,mode:s.mode,length:s.length}})}a(So,"getSegmentsFromString");function yn(t,e){switch(e){case A.NUMERIC:return yo.getBitsLength(t);case A.ALPHANUMERIC:return wo.getBitsLength(t);case A.KANJI:return vo.getBitsLength(t);case A.BYTE:return ko.getBitsLength(t)}}a(yn,"getSegmentBitsLength");function gs(t){return t.reduce(function(e,n){let r=e.length-1>=0?e[e.length-1]:null;return r&&r.mode===n.mode?(e[e.length-1].data+=n.data,e):(e.push(n),e)},[])}a(gs,"mergeSegments");function hs(t){let e=[];for(let n=0;n<t.length;n++){let r=t[n];switch(r.mode){case A.NUMERIC:e.push([r,{data:r.data,mode:A.ALPHANUMERIC,length:r.length},{data:r.data,mode:A.BYTE,length:r.length}]);break;case A.ALPHANUMERIC:e.push([r,{data:r.data,mode:A.BYTE,length:r.length}]);break;case A.KANJI:e.push([r,{data:r.data,mode:A.BYTE,length:bo(r.data)}]);break;case A.BYTE:e.push([{data:r.data,mode:A.BYTE,length:bo(r.data)}])}}return e}a(hs,"buildNodes");function ms(t,e){let n={},r={start:{}},o=["start"];for(let i=0;i<t.length;i++){let s=t[i],l=[];for(let d=0;d<s.length;d++){let c=s[d],u=""+i+d;l.push(u),n[u]={node:c,lastCount:0},r[u]={};for(let f=0;f<o.length;f++){let h=o[f];n[h]&&n[h].node.mode===c.mode?(r[h][u]=yn(n[h].lastCount+c.length,c.mode)-yn(n[h].lastCount,c.mode),n[h].lastCount+=c.length):(n[h]&&(n[h].lastCount=c.length),r[h][u]=yn(c.length,c.mode)+4+A.getCharCountIndicator(c.mode,e))}}o=l}for(let i=0;i<o.length;i++)r[o[i]].end=0;return{map:r,table:n}}a(ms,"buildGraph");function xo(t,e){let n,r=A.getBestModeForData(t);if(n=A.from(e,r),n!==A.BYTE&&n.bit<r.bit)throw new Error('"'+t+'" cannot be encoded with mode '+A.toString(n)+`.
 Suggested mode is: `+A.toString(r));switch(n===A.KANJI&&!Nt.isKanjiModeEnabled()&&(n=A.BYTE),n){case A.NUMERIC:return new yo(t);case A.ALPHANUMERIC:return new wo(t);case A.KANJI:return new vo(t);case A.BYTE:return new ko(t)}}a(xo,"buildSingleSegment");De.fromArray=a(function(e){return e.reduce(function(n,r){return typeof r=="string"?n.push(xo(r,null)):r.data&&n.push(xo(r.data,r.mode)),n},[])},"fromArray");De.fromString=a(function(e,n){let r=So(e,Nt.isKanjiModeEnabled()),o=hs(r),i=ms(o,n),s=ps.find_path(i.map,"start","end"),l=[];for(let d=1;d<s.length-1;d++)l.push(i.table[s[d]].node);return De.fromArray(gs(l))},"fromString");De.rawSplit=a(function(e){return De.fromArray(So(e,Nt.isKanjiModeEnabled()))},"rawSplit")});var Co=_(No=>{var Et=ae(),wn=xt(),bs=Lr(),xs=Kr(),ys=Or(),ws=zr(),Sn=Fr(),$n=dn(),ks=Yr(),Ct=no(),vs=so(),Ss=ie(),kn=$o();function $s(t,e){let n=t.size,r=ws.getPositions(e);for(let o=0;o<r.length;o++){let i=r[o][0],s=r[o][1];for(let l=-1;l<=7;l++)if(!(i+l<=-1||n<=i+l))for(let d=-1;d<=7;d++)s+d<=-1||n<=s+d||(l>=0&&l<=6&&(d===0||d===6)||d>=0&&d<=6&&(l===0||l===6)||l>=2&&l<=4&&d>=2&&d<=4?t.set(i+l,s+d,!0,!0):t.set(i+l,s+d,!1,!0))}}a($s,"setupFinderPattern");function Ns(t){let e=t.size;for(let n=8;n<e-8;n++){let r=n%2===0;t.set(n,6,r,!0),t.set(6,n,r,!0)}}a(Ns,"setupTimingPattern");function Cs(t,e){let n=ys.getPositions(e);for(let r=0;r<n.length;r++){let o=n[r][0],i=n[r][1];for(let s=-2;s<=2;s++)for(let l=-2;l<=2;l++)s===-2||s===2||l===-2||l===2||s===0&&l===0?t.set(o+s,i+l,!0,!0):t.set(o+s,i+l,!1,!0)}}a(Cs,"setupAlignmentPattern");function Es(t,e){let n=t.size,r=Ct.getEncodedBits(e),o,i,s;for(let l=0;l<18;l++)o=Math.floor(l/3),i=l%3+n-8-3,s=(r>>l&1)===1,t.set(o,i,s,!0),t.set(i,o,s,!0)}a(Es,"setupVersionInfo");function vn(t,e,n){let r=t.size,o=vs.getEncodedBits(e,n),i,s;for(i=0;i<15;i++)s=(o>>i&1)===1,i<6?t.set(i,8,s,!0):i<8?t.set(i+1,8,s,!0):t.set(r-15+i,8,s,!0),i<8?t.set(8,r-i-1,s,!0):i<9?t.set(8,15-i-1+1,s,!0):t.set(8,15-i-1,s,!0);t.set(r-8,8,1,!0)}a(vn,"setupFormatInfo");function As(t,e){let n=t.size,r=-1,o=n-1,i=7,s=0;for(let l=n-1;l>0;l-=2)for(l===6&&l--;;){for(let d=0;d<2;d++)if(!t.isReserved(o,l-d)){let c=!1;s<e.length&&(c=(e[s]>>>i&1)===1),t.set(o,l-d,c),i--,i===-1&&(s++,i=7)}if(o+=r,o<0||n<=o){o-=r,r=-r;break}}}a(As,"setupData");function Ts(t,e,n){let r=new bs;n.forEach(function(d){r.put(d.mode.bit,4),r.put(d.getLength(),Ss.getCharCountIndicator(d.mode,t)),d.write(r)});let o=Et.getSymbolTotalCodewords(t),i=$n.getTotalCodewordsCount(t,e),s=(o-i)*8;for(r.getLengthInBits()+4<=s&&r.put(0,4);r.getLengthInBits()%8!==0;)r.putBit(0);let l=(s-r.getLengthInBits())/8;for(let d=0;d<l;d++)r.put(d%2?17:236,8);return _s(r,t,e)}a(Ts,"createData");function _s(t,e,n){let r=Et.getSymbolTotalCodewords(e),o=$n.getTotalCodewordsCount(e,n),i=r-o,s=$n.getBlocksCount(e,n),l=r%s,d=s-l,c=Math.floor(r/s),u=Math.floor(i/s),f=u+1,h=c-u,w=new ks(h),y=0,p=new Array(s),m=new Array(s),x=0,g=new Uint8Array(t.buffer);for(let T=0;T<s;T++){let j=T<d?u:f;p[T]=g.slice(y,y+j),m[T]=w.encode(p[T]),y+=j,x=Math.max(x,j)}let k=new Uint8Array(r),N=0,v,C;for(v=0;v<x;v++)for(C=0;C<s;C++)v<p[C].length&&(k[N++]=p[C][v]);for(v=0;v<h;v++)for(C=0;C<s;C++)k[N++]=m[C][v];return k}a(_s,"createCodewords");function Is(t,e,n,r){let o;if(Array.isArray(t))o=kn.fromArray(t);else if(typeof t=="string"){let c=e;if(!c){let u=kn.rawSplit(t);c=Ct.getBestVersionForData(u,n)}o=kn.fromString(t,c||40)}else throw new Error("Invalid data");let i=Ct.getBestVersionForData(o,n);if(!i)throw new Error("The amount of data is too big to be stored in a QR Code");if(!e)e=i;else if(e<i)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+i+`.
`);let s=Ts(e,n,o),l=Et.getSymbolSize(e),d=new xs(l);return $s(d,e),Ns(d),Cs(d,e),vn(d,n,0),e>=7&&Es(d,e),As(d,s),isNaN(r)&&(r=Sn.getBestMask(d,vn.bind(null,d,n))),Sn.applyMask(r,d),vn(d,n,r),{modules:d,version:e,errorCorrectionLevel:n,maskPattern:r,segments:o}}a(Is,"createSymbol");No.create=a(function(e,n){if(typeof e>"u"||e==="")throw new Error("No input text");let r=wn.M,o,i;return typeof n<"u"&&(r=wn.from(n.errorCorrectionLevel,wn.M),o=Ct.from(n.version),i=Sn.from(n.maskPattern),n.toSJISFunc&&Et.setToSJISFunction(n.toSJISFunc)),Is(e,o,r,i)},"create")});var Nn=_(we=>{function Eo(t){if(typeof t=="number"&&(t=t.toString()),typeof t!="string")throw new Error("Color should be defined as hex string");let e=t.slice().replace("#","").split("");if(e.length<3||e.length===5||e.length>8)throw new Error("Invalid hex color: "+t);(e.length===3||e.length===4)&&(e=Array.prototype.concat.apply([],e.map(function(r){return[r,r]}))),e.length===6&&e.push("F","F");let n=parseInt(e.join(""),16);return{r:n>>24&255,g:n>>16&255,b:n>>8&255,a:n&255,hex:"#"+e.slice(0,6).join("")}}a(Eo,"hex2rgba");we.getOptions=a(function(e){e||(e={}),e.color||(e.color={});let n=typeof e.margin>"u"||e.margin===null||e.margin<0?4:e.margin,r=e.width&&e.width>=21?e.width:void 0,o=e.scale||4;return{width:r,scale:r?4:o,margin:n,color:{dark:Eo(e.color.dark||"#000000ff"),light:Eo(e.color.light||"#ffffffff")},type:e.type,rendererOpts:e.rendererOpts||{}}},"getOptions");we.getScale=a(function(e,n){return n.width&&n.width>=e+n.margin*2?n.width/(e+n.margin*2):n.scale},"getScale");we.getImageWidth=a(function(e,n){let r=we.getScale(e,n);return Math.floor((e+n.margin*2)*r)},"getImageWidth");we.qrToImageData=a(function(e,n,r){let o=n.modules.size,i=n.modules.data,s=we.getScale(o,r),l=Math.floor((o+r.margin*2)*s),d=r.margin*s,c=[r.color.light,r.color.dark];for(let u=0;u<l;u++)for(let f=0;f<l;f++){let h=(u*l+f)*4,w=r.color.light;if(u>=d&&f>=d&&u<l-d&&f<l-d){let y=Math.floor((u-d)/s),p=Math.floor((f-d)/s);w=c[i[y*o+p]?1:0]}e[h++]=w.r,e[h++]=w.g,e[h++]=w.b,e[h]=w.a}},"qrToImageData")});var Ao=_(At=>{var Cn=Nn();function Ms(t,e,n){t.clearRect(0,0,e.width,e.height),e.style||(e.style={}),e.height=n,e.width=n,e.style.height=n+"px",e.style.width=n+"px"}a(Ms,"clearCanvas");function Ps(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}a(Ps,"getCanvasElement");At.render=a(function(e,n,r){let o=r,i=n;typeof o>"u"&&(!n||!n.getContext)&&(o=n,n=void 0),n||(i=Ps()),o=Cn.getOptions(o);let s=Cn.getImageWidth(e.modules.size,o),l=i.getContext("2d"),d=l.createImageData(s,s);return Cn.qrToImageData(d.data,e,o),Ms(l,i,s),l.putImageData(d,0,0),i},"render");At.renderToDataURL=a(function(e,n,r){let o=r;typeof o>"u"&&(!n||!n.getContext)&&(o=n,n=void 0),o||(o={});let i=At.render(e,n,o),s=o.type||"image/png",l=o.rendererOpts||{};return i.toDataURL(s,l.quality)},"renderToDataURL")});var Io=_(_o=>{var Ds=Nn();function To(t,e){let n=t.a/255,r=e+'="'+t.hex+'"';return n<1?r+" "+e+'-opacity="'+n.toFixed(2).slice(1)+'"':r}a(To,"getColorAttrib");function En(t,e,n){let r=t+e;return typeof n<"u"&&(r+=" "+n),r}a(En,"svgCmd");function Bs(t,e,n){let r="",o=0,i=!1,s=0;for(let l=0;l<t.length;l++){let d=Math.floor(l%e),c=Math.floor(l/e);!d&&!i&&(i=!0),t[l]?(s++,l>0&&d>0&&t[l-1]||(r+=i?En("M",d+n,.5+c+n):En("m",o,0),o=0,i=!1),d+1<e&&t[l+1]||(r+=En("h",s),s=0)):o++}return r}a(Bs,"qrToPath");_o.render=a(function(e,n,r){let o=Ds.getOptions(n),i=e.modules.size,s=e.modules.data,l=i+o.margin*2,d=o.color.light.a?"<path "+To(o.color.light,"fill")+' d="M0 0h'+l+"v"+l+'H0z"/>':"",c="<path "+To(o.color.dark,"stroke")+' d="'+Bs(s,i,o.margin)+'"/>',u='viewBox="0 0 '+l+" "+l+'"',h='<svg xmlns="http://www.w3.org/2000/svg" '+(o.width?'width="'+o.width+'" height="'+o.width+'" ':"")+u+' shape-rendering="crispEdges">'+d+c+`</svg>
`;return typeof r=="function"&&r(null,h),h},"render")});var Po=_(ot=>{var Rs=Dr(),An=Co(),Mo=Ao(),Ls=Io();function Tn(t,e,n,r,o){let i=[].slice.call(arguments,1),s=i.length,l=typeof i[s-1]=="function";if(!l&&!Rs())throw new Error("Callback required as last argument");if(l){if(s<2)throw new Error("Too few arguments provided");s===2?(o=n,n=e,e=r=void 0):s===3&&(e.getContext&&typeof o>"u"?(o=r,r=void 0):(o=r,r=n,n=e,e=void 0))}else{if(s<1)throw new Error("Too few arguments provided");return s===1?(n=e,e=r=void 0):s===2&&!e.getContext&&(r=n,n=e,e=void 0),new Promise(function(d,c){try{let u=An.create(n,r);d(t(u,e,r))}catch(u){c(u)}})}try{let d=An.create(n,r);o(null,t(d,e,r))}catch(d){o(d)}}a(Tn,"renderCanvas");ot.create=An.create;ot.toCanvas=Tn.bind(null,Mo.render);ot.toDataURL=Tn.bind(null,Mo.renderToDataURL);ot.toString=Tn.bind(null,function(t,e,n){return Ls.render(t,n)})});var Bo={};Bt(Bo,{toSvg:()=>Us});async function Us(t){return await Do.default.toString(t,{type:"svg",margin:2,width:220,errorCorrectionLevel:"M"})}var Do,Ro=Y(()=>{Do=Qo(Po());a(Us,"toSvg")});var Lo={};Bt(Lo,{runSvip:()=>Fs,svipQuery:()=>Gs});function Os(t){let e=String(t??"");return e.length===0?"":e.length<=2?"*".repeat(e.length):e.length<=6?`${e[0]}***${e[e.length-1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}function Vs(t){let e=String(t??"");return e.length===0?"":e.length===1?`${e[0]}********`:e.length===2?`${e[0]}********${e[1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}function _t(t){return Number(t?.errcode||t?.error_code||0)}function Tt(t){let e=_t(t);return e===11005?"\u8BE5\u8D26\u53F7\u6682\u65E0\u8C6A\u534E VIP \u9886\u53D6\u8D44\u683C":e===11002?"\u767B\u5F55\u6001\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u626B\u7801":t?.error||""||`\u8BF7\u6C42\u5931\u8D25${e?`\uFF08${e}\uFF09`:""}`}async function Gs(t){let e=q(t),n=await ne(t,e),r=ge(n),o=null;return r.ok&&r.eligible&&(o=he(await pe(t,e,r.giftId))),{info:r,detail:o,errcode:_t(n),raw:n}}async function zs(t,e,n={}){let r=[],o=t.nickname?Vs(t.nickname):Os(t.userid),i=a((u,f)=>{r.push({level:u,msg:f,t:Date.now()}),e(`[\u8C6A\u534EVIP] ${o} ${f}`)},"put"),s={nickname:o,status:"\u5931\u8D25",done:0,max:5,coins:0,gift:"1\u5929\u8C6A\u534EVIP",orderNo:"",error:"",logs:r},l=!1,d=t,c=q(d);i("info","\u5F00\u59CB\u68C0\u67E5\u4ECA\u65E5\u8C6A\u534E VIP \u72B6\u6001");try{await _n(n.warmupMinMs??1200,n.warmupMaxMs??3e3);let u=await ne(d,c),f=_t(u);if(f===11002){i("warn","\u767B\u5F55\u6001\u5931\u6548\uFF0C\u5C1D\u8BD5\u5237\u65B0 token");try{let g=await Ne(d),k=g?.body?.data?.token;g?.body?.status===1&&k&&k!==d.token&&(d={...d,token:k},c=q(d),l=!0,i("info","token \u5DF2\u5237\u65B0"),u=await ne(d,c),f=_t(u))}catch(g){i("warn",`token \u5237\u65B0\u5931\u8D25: ${g?.body?.msg||g?.message||g}`)}}let h=ge(u);if(!h.ok){let g=Tt(u)||h.error;return i("error",g),{result:{...s,status:f===11005?"\u65E0\u8D44\u683C":"\u5931\u8D25",error:g},user:d,needRefresh:l}}if(i("info",`\u4ECA\u65E5\u8FDB\u5EA6 ${h.done}/${h.max}\uFF0C\u5355\u6863 ${h.unitCoins} \u5E01\uFF0C\u793C\u54C1 ${h.giftId}`),!h.eligible)return i("warn","\u8BE5\u8D26\u53F7\u6682\u65E0\u9886\u53D6\u8D44\u683C"),{result:{...s,status:"\u65E0\u8D44\u683C",done:h.done,max:h.max,error:"\u6682\u65E0\u9886\u53D6\u8D44\u683C"},user:d,needRefresh:l};if(h.exchangeStatus===2)return i("info","\u4ECA\u5929\u5DF2\u7ECF\u9886\u53D6\u8FC7\u8C6A\u534E VIP\uFF0C\u65E0\u9700\u91CD\u590D\u9886\u53D6"),{result:{...s,status:"\u5DF2\u9886\u53D6\u8FC7",done:h.done,max:h.max,orderNo:h.orderNo,gift:"1\u5929\u8C6A\u534EVIP"},user:d,needRefresh:l};let w=he(await pe(d,c,h.giftId));if(!w.ok){let g=Tt({errcode:w.errcode,error:w.error});return i("error",`\u793C\u54C1\u8BE6\u60C5\u67E5\u8BE2\u5931\u8D25\uFF1A${g}`),{result:{...s,status:"\u5931\u8D25",done:h.done,max:h.max,error:g},user:d,needRefresh:l}}if(w.weekExceeded||w.dayLimitHit||w.userLimitHit||w.intervalExceeded){let g=`\u5F53\u524D\u4E0D\u53EF\u9886\u53D6\uFF08${Ce(w)}\uFF09`;return i("warn",g),{result:{...s,status:"\u8DF3\u8FC7",done:h.done,max:h.max,error:g},user:d,needRefresh:l}}let y=h.done,p=0;for(let g=y;g<h.max;g+=1){await _n(n.stepMinMs??4e3,n.stepMaxMs??8e3);let k=await ut(d,c,h.unitCoins),N=pt(k);if(!N.ok||N.coins<=0){let v=`\u7B2C ${g+1} \u6863\u6267\u884C\u5931\u8D25: ${Tt({errcode:N.errcode,error:N.error})}`;return i("error",v),{result:{...s,status:"\u5931\u8D25",done:g,max:h.max,coins:p,error:v},user:d,needRefresh:l}}p+=N.coins,y+=1,i("info",`\u7B2C ${y}/${h.max} \u6863\u5B8C\u6210\uFF0C+${N.coins} \u5E01\uFF08\u672C\u8F6E\u7D2F\u8BA1 ${p}\uFF09`)}if(await _n(n.exchangeMinMs??2500,n.exchangeMaxMs??7e3),w=he(await pe(d,c,h.giftId)),!w.ok){let g=Tt({errcode:w.errcode,error:w.error});return i("error",`\u5151\u6362\u524D\u590D\u67E5\u5931\u8D25\uFF1A${g}`),{result:{...s,status:"\u5931\u8D25",done:y,max:h.max,coins:p,error:g},user:d,needRefresh:l}}if(!w.canExchange){let g=`\u5F53\u524D\u4E0D\u53EF\u9886\u53D6\uFF08${Ce(w)}\uFF09`;return i("warn",g),{result:{...s,status:"\u672A\u8FBE\u6807",done:y,max:h.max,coins:p,error:g},user:d,needRefresh:l}}i("info",`\u6B63\u5728\u5151\u6362\uFF08\u9700\u8981 ${w.coins} \u5E01\uFF09`);let m=gt(await ft(d,c,w.coins,h.giftId));if(!m.ok)return m.alreadyClaimed?(i("info",m.message),{result:{...s,status:"\u5DF2\u9886\u53D6\u8FC7",done:y,max:h.max,coins:p,error:""},user:d,needRefresh:l}):(i("error",m.message),{result:{...s,status:"\u5931\u8D25",done:y,max:h.max,coins:p,error:m.message},user:d,needRefresh:l});let x=m.orderNo;try{let g=ge(await ne(d,c));g.ok&&g.orderNo&&(x=g.orderNo),g.ok&&(y=Math.max(y,g.done))}catch{}return i("info",`\u5DF2\u9886\u53D6 1 \u5929\u8C6A\u534E VIP${x?`\uFF0C\u8BA2\u5355\u53F7 ${x}`:""}`),{result:{...s,status:"\u5DF2\u9886\u53D6",done:y,max:h.max,coins:p,orderNo:x},user:d,needRefresh:l}}catch(u){let f=u?.body?.msg||u?.message||String(u);return i("error",`\u6D41\u7A0B\u5F02\u5E38: ${f}`),{result:{...s,status:"\u5931\u8D25",error:f},user:d,needRefresh:l}}}async function Fs(t,e=()=>{},n={}){let r=[],o=[],i=!1;for(let d of t){let{result:c,user:u,needRefresh:f}=await zs(d,e,n);r.push(c),f?(i=!0,o.push(u)):o.push(d)}let s=r.filter(d=>d.status==="\u5DF2\u9886\u53D6"||d.status==="\u5DF2\u9886\u53D6\u8FC7").length,l=r.filter(d=>d.status==="\u5931\u8D25").length;return{date:O(),results:r,summary:{total:r.length,success:s,fail:l,claimed:r.filter(d=>d.status==="\u5DF2\u9886\u53D6").length},needRefresh:i,refreshedUsers:o}}var Ks,_n,Uo=Y(()=>{Ge();Ve();ze();Ks=a(t=>new Promise(e=>setTimeout(e,t)),"delay"),_n=a((t,e)=>Ks(t+Math.random()*Math.max(0,e-t)),"sleep");a(Os,"maskIdentifier");a(Vs,"maskDisplayName");a(_t,"errcodeOf");a(Tt,"describeError");a(Gs,"svipQuery");a(zs,"svipOne");a(Fs,"runSvip")});Ge();Ge();ze();ue();ze();function Ee(t,e,n,r={}){let o=Math.floor(Date.now()/1e3),i={taskid:Number(n),show_coins:Math.floor(r.showCoins||0),show_miles:0,user_label:r.userLabel||{},is_vip:0,extra:r.extra||{},framework:"hp",appver:1069,ticket:R(`${t.userid||""}${n}${o}${Ot}`)};return r.mealId!=null&&(i.meal_id=Number(r.mealId)),z(t,e,"/task/submit",{ts:o,params:{source:"5",clienttime:String(o)},body:i})}a(Ee,"coinSubmit");function Qn(t,e,n){let r=Math.floor(Date.now()/1e3);return z(t,e,"/task/signon",{ts:r,params:{source:"5",clienttime:String(r)},body:{code:String(n)}})}a(Qn,"coinSignon");function Wn(t,e){return z(t,e,"/lottery/exchange",{params:{source:"5"},body:{way:"ad"}})}a(Wn,"coinLotteryExchange");function Vt(t,e,n){return z(t,e,"/task/info",{params:{taskid:String(n),source:"5"}})}a(Vt,"coinTaskInfo");function Gt(t,e){return z(t,e,"/user/info")}a(Gt,"coinUserInfo");function Xn(t,e,n){return z(t,e,"/gift/detail",{params:{gift_id:String(n)}})}a(Xn,"coinGiftDetail");function Zn(t,e,{giftId:n,coins:r,taskid:o=2238}){return z(t,e,"/gift/excharge",{params:{source:"71",appver:"1070"},body:{gift_id:Number(n),coins:Math.floor(r)||0,ad_claim:1,taskid:Number(o)}})}a(Zn,"coinExcharge");function re(t){return Number(t?.errcode||t?.error_code||0)}a(re,"errcodeOf");function Ae(t){let e=re(t),n=t?.data?.awards||{},r=t?.data?.state||{};return{ok:t?.status===1&&!e,errcode:e,error:t?.error||"",coins:Math.floor(Number(n.coins||0))||0,done:Number(r.done_count??0),max:Number(r.max_done_count??0),nextAwardTime:Number(r.next_award_time||0)||0,serverTime:Number(r.server_time||t?.data?.ts||0)||0}}a(Ae,"parseCoinSubmit");function er(t){let e=re(t);return{ok:t?.status===1&&!e,errcode:e,error:t?.error||"",coins:Math.floor(Number(t?.data?.awards?.coins||0))||0}}a(er,"parseCoinSignon");function zt(t){let e=t?.data?.account||{};return{ok:t?.status===1&&!re(t),balance:Math.floor(Number(e.balance_coins||0))||0,total:Math.floor(Number(e.total_coins||0))||0,cash:Number(e.cash||0)||0}}a(zt,"parseCoinAccount");function Ft(t){let e=t?.data||{};return{ok:t?.status===1&&!re(t),errcode:re(t),error:t?.error||"",state:e.state||{},profile:e.profile||{}}}a(Ft,"parseCoinTaskInfo");function tr(t){let e=t?.data||{};return{ok:t?.status===1&&!re(t),errcode:re(t),error:t?.error||"",coins:Math.floor(Number(e.coins||0))||0,name:String(e.name||""),canExchange:e.can_excharge!==!1,weekExceeded:e.week_limit_exceeded===!0,monthExceeded:e.month_limit_exceeded===!0,intervalExceeded:e.exchange_interval_exceeded===!0,dayLimit:Number(e.day_user_limit||0),dayUsed:Number(e.user_day_exchange_c||0)}}a(tr,"parseCoinGift");function nr(t){let e=re(t);return{ok:t?.status===1&&!e,errcode:e,error:t?.error||"",limited:e===61016,orderNo:String(t?.data?.order_no||"")}}a(nr,"parseCoinExchange");var $a=a(t=>new Promise(e=>setTimeout(e,t)),"delay"),Qt=a((t,e)=>$a(t+Math.random()*Math.max(0,e-t)),"sleep"),Na={6:"\u5206\u4EAB\u6B4C\u66F2",9:"\u770B\u89C6\u9891\u9886\u5956\u52B1",21:"\u6D4F\u89C8\u6B4C\u5355",23:"\u6D4F\u89C8\u6B4C\u66F2",28:"\u6D4F\u89C8\u4EFB\u52A1",29:"\u6D4F\u89C8\u4EFB\u52A1",31:"\u6D4F\u89C8\u4EFB\u52A1",35:"\u6D4F\u89C8\u4EFB\u52A1",36:"\u6D4F\u89C8\u4EFB\u52A1",37:"\u6D4F\u89C8\u4EFB\u52A1",45:"\u5E94\u7528\u63A8\u5E7F\u5956\u52B1",1105:"\u5B9D\u7BB1\u9886\u91D1\u5E01",1107:"\u62BD\u5956\u6D3B\u52A8",1108:"\u5403\u996D\u8865\u8D34",1109:"\u65B0\u4EBA\u4E13\u5C5E\u4EFB\u52A1",1139:"\u91D1\u5E01\u4E2D\u5FC3\u5956\u52B1",1160:"\u5929\u5929\u770B\u5E7F\u544A",1175:"\u4F1A\u5458\u6BCF\u65E5\u9886\u5927\u989D\u91D1\u5E01",1192:"\u6D4F\u89C8\u4EFB\u52A1",1198:"\u6D4F\u89C8\u4EFB\u52A1",2176:"\u6D4F\u89C8\u4EFB\u52A1",2192:"\u6D4F\u89C8\u4EFB\u52A1",2193:"\u6D4F\u89C8\u4EFB\u52A1",2238:"\u514D\u8D39\u98861\u5929\u8C6A\u534EVIP"},Ca=[{id:9,max:24,gap:[1500,3e3]},{id:1109,max:5,gap:[1200,2500]}],Ea=[{id:45,max:10,gap:[1500,3e3]},{id:1107,max:5,gap:[1500,2800],lottery:!0},{id:1139,max:2,gap:[1500,2500]},{id:1175,max:1,gap:[1500,2500]},{id:1160,max:1,gap:[1200,2200]},{id:6,max:1},{id:21,max:1},{id:23,max:1},{id:28,max:1},{id:29,max:1},{id:31,max:1},{id:35,max:1},{id:36,max:1},{id:37,max:1},{id:1192,max:1},{id:1198,max:1},{id:2176,max:1},{id:2192,max:1},{id:2193,max:1}],Wt=[{id:3518,coins:5e3,days:1,name:"1\u5929\u8C6A\u534EVIP\uFF08\u5468\u96501\u6B21\uFF09"},{id:3422,coins:1e4,days:1,name:"\u6D3B\u52A81\u5929\u8C6A\u534EVIP\uFF08\u65E5\u96501\u6B21\uFF09"},{id:3458,coins:1e4,days:1,name:"1\u5929\u8C6A\u534EVIP_\u514D\u6A21"},{id:3408,coins:1e4,days:1,name:"1\u5929\u8C6A\u534EVIP\uFF08\u8865\u7B7E\uFF09"}];function Aa(t){let e=String(t??"");return e.length===0?"":e.length<=2?"*".repeat(e.length):e.length<=6?`${e[0]}***${e[e.length-1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}a(Aa,"maskIdentifier");function Ta(t){let e=String(t??"");return e.length===0?"":e.length===1?`${e[0]}********`:e.length===2?`${e[0]}********${e[1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}a(Ta,"maskDisplayName");function ht(t){return t.nickname?Ta(t.nickname):Aa(t.userid)}a(ht,"displayName");function ar(){return new Date(Date.now()+480*60*1e3).getUTCHours()}a(ar,"beijingHour");function Fe(t=46){return{max:t,used:0,get left(){return Math.max(0,this.max-this.used)},take(e=1){return this.used+e>this.max?!1:(this.used+=e,!0)}}}a(Fe,"makeBudget");function _a(t=O()){return{date:t,users:{}}}a(_a,"newCoinState");function me(t,e=O()){return!t||t.date!==e?_a(e):(t.users||(t.users={}),t)}a(me,"ensureCoinDay");function mt(t,e){let n=String(e);t.users[n]||(t.users[n]={signon:0,counts:{},dead:{},chest:0,meals:[],exchange:{days:0,orders:[]}});let r=t.users[n];r.counts||(r.counts={}),r.dead||(r.dead={}),r.meals||(r.meals=[]),r.exchange||(r.exchange={days:0,orders:[]});let o=r.exchange;return o.used||(o.used={}),o.orders||(o.orders=[]),o.pass===void 0&&(o.pass=""),o.pick===void 0&&(o.pick=null),o.blocked===void 0&&(o.blocked=""),o.balance===void 0&&(o.balance=null),o.attempt===void 0&&(o.attempt=0),o.coinMark===void 0&&(o.coinMark=0),o.retryAt===void 0&&(o.retryAt=0),o.need===void 0&&(o.need=0),o.coinDays===void 0&&(o.coinDays=0),o.spent===void 0&&(o.spent=0),r}a(mt,"userState");function je(t,e){return mt(t,e)}a(je,"getUserState");var sr=new Set([50003,50028,50048,50053,50054,11005]);async function ir(t,e=()=>{},n={}){let r=n.date||O(),o=me(n.state,r),i=n.budget||Fe(46),s=Number(n.reserve||0),l=n.batch==="b"?"b":"a",d=l==="a"?Ca:Ea,c=n.noDelay===!0,u={date:r,batch:l,coins:0,accounts:[],skipped:0,used:0,done:!1};for(let f of t){let h=ht(f),w=q(f),y=mt(o,f.userid),p=0;try{if(l==="a"&&!y.signon&&!y.signonTried){if(i.left<1+s)break;i.take();try{let m=er(await Qn(f,w,r.replace(/-/g,"")));y.signonTried=1,m.ok&&m.coins>0?(y.signon=m.coins,p+=m.coins,e(`[\u91D1\u5E01] ${h} \u7B7E\u5230 +${m.coins}`)):e(`[\u91D1\u5E01] ${h} \u7B7E\u5230\u672A\u6210\u529F\uFF1A${m.error||`errcode ${m.errcode}`}`)}catch(m){y.signonTried=1,e(`[\u91D1\u5E01] ${h} \u7B7E\u5230\u5F02\u5E38\uFF1A${m?.message||m}`)}!c&&i.left>=1+s&&await Qt(800,1600)}for(let m of d){if(i.left<1+s)break;let x=Na[m.id]||`\u4EFB\u52A1${m.id}`;if(y.dead[m.id])continue;let g=m.max||1,k=Number(y.counts[m.id]||0);if(!(k>=g))try{for(;k<g&&!(i.left<1+s);){if(m.lottery&&!y.lotteryReady?.[m.id]){i.take();let v=await Wn(f,w);if(!v||Number(v.status)!==1){y.dead[m.id]=1,e(`[\u91D1\u5E01] ${h} ${x} \u6362\u62BD\u5956\u6B21\u6570\u5931\u8D25\uFF0C\u8DF3\u8FC7`);break}if(y.lotteryReady||(y.lotteryReady={}),y.lotteryReady[m.id]=1,i.left<1+s)break}!c&&!m.lottery&&await Qt(...m.gap||[1200,2400]),i.take();let N=Ae(await Ee(f,w,m.id));if(N.ok&&N.coins>0)k+=1,y.counts[m.id]=k,y.lotteryReady&&(y.lotteryReady[m.id]=0),y.fails&&(y.fails[m.id]=0),p+=N.coins,e(`[\u91D1\u5E01] ${h} ${x} +${N.coins}\uFF08${k}/${g}\uFF09`);else{y.lotteryReady&&(y.lotteryReady[m.id]=0);let v=Number(y.fails?.[m.id]||0)+1;y.fails||(y.fails={}),y.fails[m.id]=v,(sr.has(N.errcode)||v>=3)&&(y.dead[m.id]=1),e(`[\u91D1\u5E01] ${h} ${x} \u505C\u6B62\uFF1A${N.error||`errcode ${N.errcode}`}`);break}}}catch(N){y.lotteryReady&&(y.lotteryReady[m.id]=0);let v=Number(y.fails?.[m.id]||0)+1;y.fails||(y.fails={}),y.fails[m.id]=v,v>=3&&(y.dead[m.id]=1),e(`[\u91D1\u5E01] ${h} ${x} \u5F02\u5E38\uFF1A${N?.message||N}`);break}}}catch(m){e(`[\u91D1\u5E01] ${h} \u672C\u8F6E\u5F02\u5E38\uFF1A${m?.message||m}`)}u.accounts.push({nickname:h,coins:p}),y.coins=Number(y.coins||0)+p,u.coins+=p}return u.used=i.used,u.done=t.every(f=>{let h=o.users[String(f.userid)]||{};if(l==="a"&&!h.signon&&!h.signonTried)return!1;for(let w of d){let y=w.max||1;if(!h.dead?.[w.id]&&Number(h.counts?.[w.id]||0)<y)return!1}return!0}),u}a(ir,"runCoinFarm");var jt=600*1e3,qt=3600*1e3,Ht=600*1e3,rr=50,Jt=4,Yt=-20*1e3,Ia=60*1e3,W=a((t,e)=>t+Math.max(0,e-Ia),"retryAt");function or(t){let e=Number(t||0);return e?e>1e12?e:e*1e3:0}a(or,"serverTimeMs");async function Xt(t,e=()=>{},n={}){let r=n.date||O(),o=me(n.state,r),i=n.budget||Fe(12),s=Date.now(),l=n.part==="chest"||n.part==="meal"?n.part:"both",d=Number(n.reserve||0),c=Array.isArray(t)?t:[],u=Math.max(0,Number(n.startIndex||0)||0),f={date:r,chest:0,meals:0,processed:0,nextIndex:u,roundDone:!0,used:0,changed:!1};if(u>=c.length)return f.nextIndex=0,f;function h(p,m,x,g){p.chestDue=0,p.chestNextAt=W(g,jt),f.changed=!0;let k=or(x.nextAwardTime);if(x.ok&&x.coins>0){if(p.chest=Number(p.chest||0)+1,p.coins=Number(p.coins||0)+x.coins,f.chest+=x.coins,e(`[\u5B9D\u7BB1] ${m} +${x.coins}\uFF08\u4ECA\u65E5\u7B2C ${p.chest} \u6B21\uFF09`),x.max&&x.done>=x.max||p.chest>=rr){p.chestExhausted=1;return}k>g&&(p.chestNextAt=k+Yt),p.chestDue=1}else x.errcode===50028?k>g&&(p.chestNextAt=k+Yt,p.chestDue=1):(e(`[\u5B9D\u7BB1] ${m} \u9886\u53D6\u5931\u8D25\uFF1A${x.error||`errcode ${x.errcode}`}`),sr.has(x.errcode)&&(p.chestExhausted=1))}a(h,"applyChestSubmit");function w(p,m,x,g,k,N){p.pendingMealId=null,p.pendingMealName="",f.changed=!0,k.ok&&k.coins>0?(p.meals.includes(Number(x))||p.meals.push(Number(x)),p.coins=Number(p.coins||0)+k.coins,f.meals+=k.coins,e(`[\u9910\u8865] ${m} ${g||x} +${k.coins}`),p.meals.length>=Jt&&(p.mealExhausted=1),p.mealNextAt=W(N,qt)):(e(`[\u9910\u8865] ${m} ${g||x} \u672A\u9886\u53D6\uFF1A${k.error||`errcode ${k.errcode}`}`),k.errcode===11005?(p.mealExhausted=1,p.mealNextAt=W(N,qt)):p.mealNextAt=W(N,Ht))}a(w,"applyMealSubmit");let y=u;for(;y<c.length&&i.left>=1+d;){let p=c[y],m=ht(p),x=q(p),g=mt(o,p.userid);try{if(l!=="meal"&&!g.chestExhausted&&Number(g.chest||0)<rr){let k=Number(g.chestNextAt||0);if(g.chestDue){if(s>=k&&i.left>=1+d){i.take();let N=Ae(await Ee(p,x,1105));h(g,m,N,Date.now())}}else if(s>=k&&i.left>=1+d){i.take();let N=Date.now(),v=Ft(await Vt(p,x,1105));if(g.chestNextAt=W(N,jt),f.changed=!0,!v.ok)v.errcode===11005&&(g.chestExhausted=1);else{let C=v.state||{},T=Number(C.done_count||0),j=Number(C.max_done_count||50),de=or(C.next_award_time);if(T>=j)g.chestExhausted=1;else if(de>N+2e4)g.chestNextAt=de+Yt,g.chestDue=1;else if(i.left>=1+d){i.take();let J=Ae(await Ee(p,x,1105));h(g,m,J,Date.now())}else g.chestDue=1,g.chestNextAt=N}}}if(l!=="chest"&&i.left>=1+d&&!g.mealExhausted&&g.meals.length<Jt){if(g.pendingMealId){let k=g.pendingMealId,N=g.pendingMealName||String(k);i.take();let v=Ae(await Ee(p,x,1108,{mealId:k}));w(g,m,k,N,v,Date.now())}else if(s>=Number(g.mealNextAt||0)){i.take();let k=Date.now(),N=Ft(await Vt(p,x,1108));if(g.mealNextAt=W(k,qt),f.changed=!0,!N.ok)N.errcode===11005?g.mealExhausted=1:g.mealNextAt=W(k,Ht);else{let C=(Array.isArray(N.state?.meals)?N.state.meals:[]).find(T=>Number(T.state)===0&&!g.meals.includes(Number(T.id)));if(C)if(i.left>=1+d){i.take();let T=Ae(await Ee(p,x,1108,{mealId:C.id}));w(g,m,C.id,C.name||C.id,T,Date.now())}else g.pendingMealId=Number(C.id),g.pendingMealName=C.name||String(C.id),g.mealNextAt=k;else g.meals.length>=Jt&&(g.mealExhausted=1)}}}}catch(k){e(`[\u5B9D\u7BB1/\u9910\u8865] ${m} \u5F02\u5E38\uFF1A${k?.message||k}`),l!=="meal"&&(g.chestNextAt=W(Date.now(),jt),g.chestDue=0),l!=="chest"&&(g.mealNextAt=W(Date.now(),Ht)),f.changed=!0}f.processed+=1,y+=1}return f.used=i.used,f.nextIndex=y,f.roundDone=y>=c.length,f.roundDone&&(f.nextIndex=0),f}a(Xt,"runChest");async function cr(t,e=()=>{},n={}){let r=n.date||O(),o=me(n.state,r),i=n.budget||Fe(10),s=Number(n.targetDays??2),l=n.svipDays||{},d=n.noDelay===!0,c=n.attemptKey||`once:${Date.now()}:${Math.random().toString(36).slice(2,8)}`,u={date:r,target:s,days:0,coinsSpent:0,orders:[],accounts:[],used:0,done:!1},f=!1;for(let h of t){let w=ht(h),y=q(h),p=mt(o,h.userid),m=Number(l[String(h.userid)]||0);m>0&&Number(p.exchange.days||0)<m&&(p.exchange.days=m);let x=Number(p.exchange.days||0);if(x>=s){u.accounts.push({nickname:w,days:x,balance:p.balance??null});continue}if(p.exchange.blocked===c){u.accounts.push({nickname:w,days:x,balance:p.balance??null});continue}if(i.left<1){f=!0;break}p.exchange.pass!==c&&(p.exchange.pass=c,p.exchange.balance=null,p.exchange.pick=null,p.exchange.blocked=null);let g=p.exchange.balance;if(g==null){i.take();try{let k=zt(await Gt(h,y));if(!k.ok){e(`[\u5151\u6362] ${w} \u4F59\u989D\u67E5\u8BE2\u5931\u8D25\uFF0C\u8DF3\u8FC7`),p.exchange.blocked=c,u.accounts.push({nickname:w,days:x,balance:p.balance??null});continue}g=k.balance,p.exchange.balance=g,p.balance=g}catch(k){e(`[\u5151\u6362] ${w} \u4F59\u989D\u67E5\u8BE2\u5F02\u5E38\uFF1A${k?.message||k}`),p.exchange.blocked=c,u.accounts.push({nickname:w,days:x,balance:p.balance??null});continue}}try{for(;x<s;){if(i.left<1){f=!0;break}if(p.exchange.pick){let v=p.exchange.pick;i.take();let C=nr(await Zn(h,y,{giftId:v.id,coins:v.coins}));if(C.ok)x+=Number(v.days||1)||1,g-=Number(v.coins||0)||0,p.exchange.days=x,p.exchange.coinDays=Number(p.exchange.coinDays||0)+(Number(v.days||1)||1),p.exchange.spent=Number(p.exchange.spent||0)+(Number(v.coins||0)||0),p.exchange.used[v.id]=1,p.exchange.pick=null,p.exchange.balance=g,p.balance=g,C.orderNo&&p.exchange.orders.push(C.orderNo),u.days+=Number(v.days||1)||1,u.coinsSpent+=Number(v.coins||0)||0,C.orderNo&&u.orders.push(C.orderNo),e(`[\u5151\u6362] ${w} ${v.name} \u6210\u529F -${v.coins} \u5E01${C.orderNo?`\uFF0C\u8BA2\u5355 ${C.orderNo}`:""}\uFF08\u4ECA\u65E5\u7D2F\u8BA1 ${x}/${s} \u5929\uFF09`);else{if(e(`[\u5151\u6362] ${w} ${v.name} \u5931\u8D25\uFF1A${C.error||`errcode ${C.errcode}`}`),p.exchange.pick=null,C.limited){p.exchange.used[v.id]=1;continue}p.exchange.blocked=c;break}d||await Qt(1200,2500);continue}let k=null;for(let v of Wt)if(!p.exchange.used?.[v.id]&&!(v.days>s-x)&&!(g<v.coins)){k=v;break}if(!k){p.exchange.blocked=c;break}i.take();let N=tr(await Xn(h,y,k.id));if(!N.ok){e(`[\u5151\u6362] ${w} \u793C\u54C1\u8BE6\u60C5\u67E5\u8BE2\u5931\u8D25\uFF0C\u672C\u8F6E\u8DF3\u8FC7`),p.exchange.blocked=c;break}if(!N.canExchange){p.exchange.used[k.id]=1;continue}p.exchange.pick={id:k.id,coins:N.coins||k.coins,days:k.days,name:k.name}}}catch(k){e(`[\u5151\u6362] ${w} \u5F02\u5E38\uFF1A${k?.message||k}`),p.exchange.pick=null,p.exchange.blocked=c}if(g!=null&&(p.balance=g),p.days=x,u.accounts.push({nickname:w,days:x,balance:p.balance??null}),f)break}return u.used=i.used,u.done=!f,u}a(cr,"runExchange");async function dr(t,e){let n=q(t),r=zt(await Gt(t,n)),o=e?.users?.[String(t.userid)]||{};return{nickname:ht(t),ok:r.ok,balance:r.balance,total:r.total,cash:r.cash,todayCoins:Number(o.coins||0),exchangeDays:Number(o.exchange?.days||0),orders:o.exchange?.orders||[]}}a(dr,"coinQuery");Ge();var lr={concept:{users:"userinfo",state:"state",coin:"coin_state"},std:{users:"userinfo_std",state:"state_std",coin:"coin_state_std"}};function oe(t){return lr[t]||lr.concept}a(oe,"keys");async function V(t,e="concept"){let n=await t.get(oe(e).users);if(!n)return[];try{let r=JSON.parse(n);return Array.isArray(r)?r:[]}catch{return[]}}a(V,"getUsers");async function ur(t,e,n="concept"){await t.put(oe(n).users,JSON.stringify(e))}a(ur,"saveUsers");async function fr(t,{userid:e,token:n,nickname:r},o="concept"){let i=await V(t,o),s=i.findIndex(l=>String(l.userid)===String(e));return s>=0?i[s]={...i[s],token:n,...r?{nickname:r}:{}}:i.push({userid:String(e),token:n,nickname:r||"",addedAt:Date.now()}),await ur(t,i,o),i}a(fr,"upsertUser");async function pr(t,e,n="concept"){let r=await V(t,n),o=r.filter(i=>String(i.userid)!==String(e));return o.length===r.length?!1:(await ur(t,o,n),!0)}a(pr,"removeUser");async function qe(t,e="concept"){let n=await t.get(oe(e).state);if(!n)return null;try{return JSON.parse(n)}catch{return null}}a(qe,"getState");async function Zt(t,e,n="concept"){await t.put(oe(n).state,JSON.stringify(e))}a(Zt,"saveState");async function gr(t,e="concept"){await t.delete(oe(e).state),await t.delete(oe(e).coin)}a(gr,"clearState");async function Te(t,e="concept"){let n=await t.get(oe(e).coin);if(!n)return null;try{return JSON.parse(n)}catch{return null}}a(Te,"getCoinState");async function hr(t,e,n="concept"){await t.put(oe(n).coin,JSON.stringify(e))}a(hr,"saveCoinState");ze();Ve();var Sr="1,11,21,31,41,51 * * * *",nn=3,mr="queue",$r="plan_manual",He={concept:70,svip:80,coinb:160},Ma=30,br=["chest","meal","exchange"],Pa=1800*1e3;function Qe(t){let e=String(t??"");return e.length===0?"":e.length<=2?"*".repeat(e.length):e.length<=6?`${e[0]}***${e[e.length-1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}a(Qe,"maskIdentifier");function Nr(t){let e=String(t??"");return e.length===0?"":e.length===1?`${e[0]}********`:e.length===2?`${e[0]}********${e[1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}a(Nr,"maskDisplayName");function Cr(t){return t.nickname?Nr(t.nickname):Qe(t.userid)}a(Cr,"displayName");function Da(){let t=new Date(Date.now()+288e5);return t.getUTCHours()*60+t.getUTCMinutes()}a(Da,"beijingMinuteOfDay");function tn(t){if(!t)return null;try{return JSON.parse(t)}catch{return null}}a(tn,"parseJson");async function Er(t,e,n,r){let o=e==="std"?"userinfo_std":"userinfo",i=await t.KG_KV.get(o),s=tn(i);if(!Array.isArray(s))return;let l=!1;for(let d of s)String(d?.userid)===String(n)&&d.token!==r&&(d.token=r,l=!0);l&&await t.KG_KV.put(o,JSON.stringify(s))}a(Er,"saveUserToken");function xr(t){let e=t?.body??t;return!e||typeof e!="object"?{raw:String(e).slice(0,200)}:{status:e.status,error_code:e.error_code,code:e.code,msg:e.msg||e.message||e.error}}a(xr,"summarizeResponse");function yr(t,e,n,r,o){let i=new Date(Date.now()+288e5);return{id:o,type:"concept",kind:e,uid:n,trigger:r,cur:{stage:"detail",isSunday:i.getUTCDay()===0,safeNickname:"",adTries:0,claimTotal:0,claimCount:0,adFailed:!1,listenStatus:"\u672A\u77E5",vipExpiry:"\u672A\u77E5",logs:[]}}}a(yr,"makeConceptJob");async function Ba(t,e,n,r){let o=t.cur,i=o.logs,s=a((d,c)=>i.push({level:d,msg:c,t:Date.now()}),"add"),l=a(d=>({done:!0,result:{nickname:o.safeNickname||Qe(e.userid),status:"\u5931\u8D25",listen:o.listenStatus||"\u672A\u77E5",vipClaim:`${o.claimCount||0}/${o.claimTotal||0}`,vipExpiry:o.vipExpiry||"\u672A\u77E5",error:"",logs:i,...d}}),"finish");if(n.left<1)return{done:!1};if(o.stage==="detail"){n.take();let d;try{d=await Oe(e)}catch(c){return s("error",`token \u9A8C\u8BC1\u8BF7\u6C42\u5931\u8D25: ${c?.body?.msg||c?.message||c}`),l({status:"\u5931\u8D25",listen:"\u672A\u77E5",vipClaim:"0/0",vipExpiry:"\u672A\u77E5",error:"token \u9A8C\u8BC1\u8BF7\u6C42\u5931\u8D25"})}return d?.body?.data?.nickname==null?(s("error",`token \u8FC7\u671F\u6216\u8D26\u53F7\u4E0D\u5B58\u5728, userid: ${Qe(e.userid)}`),l({status:"\u5931\u8D25",listen:"\u8D26\u53F7\u4E0D\u5B58\u5728",vipClaim:"0/8",vipExpiry:"\u672A\u77E5",error:"token\u8FC7\u671F\u6216\u8D26\u53F7\u4E0D\u5B58\u5728"})):(o.safeNickname=Nr(d.body.data.nickname),s("info",`\u8D26\u53F7 ${o.safeNickname} \u5F00\u59CB\u9886\u53D6VIP...`),o.stage=o.isSunday?"refresh":"listen",{done:!1})}if(o.stage==="refresh"){n.take();try{let d=await Ne(e);if(d?.body?.status==1&&d?.body?.data?.token&&d.body.data.token!==e.token){let c=d.body.data.token;e.token=c,await Er(r,t.kind,t.uid,c),s("warn",`\u8D26\u53F7 ${o.safeNickname} \u9700\u8981\u5237\u65B0token`)}}catch(d){s("warn",`token \u5237\u65B0\u5931\u8D25\uFF08\u4E0D\u5F71\u54CD\u672C\u6B21\u7B7E\u5230\uFF09: ${d?.body?.msg||d?.message||d}`)}return o.stage="listen",{done:!1}}if(o.stage==="listen"){n.take(),s("info","\u5F00\u59CB\u542C\u6B4C\u9886\u53D6VIP...");try{let d=await Lt(e);d?.body?.status===1?(s("success","\u542C\u6B4C\u9886\u53D6\u6210\u529F"),o.listenStatus="\u6210\u529F"):d?.body?.error_code===130012?(s("success","\u4ECA\u65E5\u5DF2\u9886\u53D6"),o.listenStatus="\u4ECA\u65E5\u5DF2\u9886\u53D6"):(s("error",`\u542C\u6B4C\u9886\u53D6\u5931\u8D25: ${JSON.stringify(xr(d))}`),o.listenStatus="\u5931\u8D25")}catch(d){d?.body?.error_code===130012?(s("success","\u4ECA\u65E5\u5DF2\u9886\u53D6"),o.listenStatus="\u4ECA\u65E5\u5DF2\u9886\u53D6"):(s("error",`\u542C\u6B4C\u9886\u53D6\u5F02\u5E38: ${JSON.stringify(d?.body||d?.message||d)}`),o.listenStatus="\u5931\u8D25")}return s("info","\u5F00\u59CB\u9886\u53D6VIP(\u5E7F\u544A)..."),o.stage="ad",{done:!1}}if(o.stage==="ad"){let d=(o.adTries||0)+1;o.adTries=d,n.take();let c=!1;try{let u=await Ut(e);o.claimTotal=d,u?.body?.status===1?(s("success",`\u7B2C${d}\u6B21\u9886\u53D6\u6210\u529F`),o.claimCount=(o.claimCount||0)+1,d>=8&&(c=!0)):u?.body?.error_code===30002?(s("info","\u4ECA\u5929\u6B21\u6570\u5DF2\u7528\u5149"),c=!0):(s("error",`\u7B2C${d}\u6B21\u9886\u53D6\u5931\u8D25: ${JSON.stringify(xr(u))}`),o.adFailed=!0,c=!0)}catch(u){u?.body?.error_code===30002?(s("info","\u4ECA\u5929\u6B21\u6570\u5DF2\u7528\u5149"),c=!0):(s("error",`\u7B2C${d}\u6B21\u9886\u53D6\u5F02\u5E38: ${JSON.stringify(u?.body||u?.message||u)}`),o.adFailed=!0,c=!0)}return c&&(o.stage="vipdetail"),{done:!1}}if(o.stage==="vipdetail"){n.take();let d=!1;try{let f=await Kt(e);f?.body?.status===1&&Array.isArray(f.body.data?.busi_vip)&&f.body.data.busi_vip.length>0?(o.vipExpiry=f.body.data.busi_vip[0].vip_end_time,s("info",`VIP\u5230\u671F\u65F6\u95F4\uFF1A${o.vipExpiry}`)):(s("error","\u83B7\u53D6VIP\u8BE6\u60C5\u5931\u8D25"),d=!0)}catch(f){s("error",`\u83B7\u53D6VIP\u8BE6\u60C5\u5F02\u5E38: ${JSON.stringify(f?.body||f?.message||f)}`),d=!0}let c=o.listenStatus==="\u5931\u8D25"||o.adFailed||d,u=c?(o.claimCount||0)>0||o.listenStatus==="\u6210\u529F"?"\u90E8\u5206\u5931\u8D25":"\u5931\u8D25":"\u6210\u529F";return l({status:u,error:c?"\u8BE6\u89C1\u65E5\u5FD7":""})}return l({error:"\u672A\u77E5\u9636\u6BB5"})}a(Ba,"stepConcept");function Ar(t){return Number(t?.errcode||t?.error_code||0)}a(Ar,"svipErrorCode");function Je(t){let e=Ar(t);return e===11005?"\u8BE5\u8D26\u53F7\u6682\u65E0\u8C6A\u534E VIP \u9886\u53D6\u8D44\u683C":e===11002?"\u767B\u5F55\u6001\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u626B\u7801":t?.error||""||`\u8BF7\u6C42\u5931\u8D25${e?`\uFF08${e}\uFF09`:""}`}a(Je,"describeSvipError");function wr(t,e,n,r,o){return{id:o,type:"svip",kind:e,uid:n,trigger:r,cur:{stage:"info",refreshed:!1,needRefresh:!1,nickname:Cr(t),logs:[{level:"info",msg:"\u5F00\u59CB\u68C0\u67E5\u4ECA\u65E5\u8C6A\u534E VIP \u72B6\u6001",t:Date.now()}],done:0,max:5,coins:0,giftId:fe,unitCoins:1e3,orderNo:"",exchangeCoins:0,pendingFail:"",pendingFailCode:0}}}a(wr,"makeSvipJob");async function Ra(t,e,n,r){let o=t.cur,i=o.logs,s=a((c,u)=>i.push({level:c,msg:u,t:Date.now()}),"add"),l=a(c=>({done:!0,result:{nickname:o.nickname,status:"\u5931\u8D25",done:o.done||0,max:o.max||5,coins:o.coins||0,gift:"1\u5929\u8C6A\u534EVIP",orderNo:o.orderNo||"",error:"",logs:i,...c}}),"finish");if(n.left<1)return{done:!1};let d=q(e);try{if(o.stage==="info"){n.take();let c=await ne(e,d),u=Ar(c);if(u===11002&&!o.refreshed)return o.refreshed=!0,o.pendingFail=Je(c),o.pendingFailCode=u,s("warn","\u767B\u5F55\u6001\u5931\u6548\uFF0C\u5C1D\u8BD5\u5237\u65B0 token"),o.stage="refresh",{done:!1};let f=ge(c);if(!f.ok){let h=Je(c)||f.error;return s("error",h),l({status:u===11005?"\u65E0\u8D44\u683C":"\u5931\u8D25",error:h})}return s("info",`\u4ECA\u65E5\u8FDB\u5EA6 ${f.done}/${f.max}\uFF0C\u5355\u6863 ${f.unitCoins} \u5E01\uFF0C\u793C\u54C1 ${f.giftId}`),f.eligible?f.exchangeStatus===2?(s("info","\u4ECA\u5929\u5DF2\u7ECF\u9886\u53D6\u8FC7\u8C6A\u534E VIP\uFF0C\u65E0\u9700\u91CD\u590D\u9886\u53D6"),l({status:"\u5DF2\u9886\u53D6\u8FC7",done:f.done,max:f.max,orderNo:f.orderNo,gift:"1\u5929\u8C6A\u534EVIP"})):(o.giftId=f.giftId||fe,o.unitCoins=f.unitCoins||1e3,o.max=f.max||5,o.done=f.done||0,o.stage="detail",{done:!1}):(s("warn","\u8BE5\u8D26\u53F7\u6682\u65E0\u9886\u53D6\u8D44\u683C"),l({status:"\u65E0\u8D44\u683C",done:f.done,max:f.max,error:"\u6682\u65E0\u9886\u53D6\u8D44\u683C"}))}if(o.stage==="refresh"){n.take();try{let u=await Ne(e),f=u?.body?.data?.token;if(u?.body?.status===1&&f&&f!==e.token)return e.token=f,await Er(r,t.kind,t.uid,f),o.needRefresh=!0,s("info","token \u5DF2\u5237\u65B0"),o.stage="info",{done:!1}}catch(u){s("warn",`token \u5237\u65B0\u5931\u8D25: ${u?.body?.msg||u?.message||u}`)}let c=o.pendingFail||"\u767B\u5F55\u6001\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u626B\u7801";return s("error",c),l({status:o.pendingFailCode===11005?"\u65E0\u8D44\u683C":"\u5931\u8D25",error:c})}if(o.stage==="detail"){n.take();let c=he(await pe(e,d,o.giftId));if(!c.ok){let u=Je({errcode:c.errcode,error:c.error});return s("error",`\u793C\u54C1\u8BE6\u60C5\u67E5\u8BE2\u5931\u8D25\uFF1A${u}`),l({status:"\u5931\u8D25",done:o.done,max:o.max,error:u})}if(c.weekExceeded||c.dayLimitHit||c.userLimitHit||c.intervalExceeded){let u=`\u5F53\u524D\u4E0D\u53EF\u9886\u53D6\uFF08${Ce(c)}\uFF09`;return s("warn",u),l({status:"\u8DF3\u8FC7",done:o.done,max:o.max,error:u})}return o.stage=o.done<o.max?"submit":"detail2",{done:!1}}if(o.stage==="submit"){if(o.done>=o.max)return o.stage="detail2",{done:!1};n.take();let c=o.done,u=pt(await ut(e,d,o.unitCoins));if(!u.ok||u.coins<=0){let f=`\u7B2C ${c+1} \u6863\u6267\u884C\u5931\u8D25: ${Je({errcode:u.errcode,error:u.error})}`;return s("error",f),l({status:"\u5931\u8D25",done:o.done,max:o.max,coins:o.coins,error:f})}return o.coins=(o.coins||0)+u.coins,o.done=c+1,s("info",`\u7B2C ${o.done}/${o.max} \u6863\u5B8C\u6210\uFF0C+${u.coins} \u5E01\uFF08\u672C\u8F6E\u7D2F\u8BA1 ${o.coins}\uFF09`),o.done>=o.max&&(o.stage="detail2"),{done:!1}}if(o.stage==="detail2"){n.take();let c=he(await pe(e,d,o.giftId));if(!c.ok){let u=Je({errcode:c.errcode,error:c.error});return s("error",`\u5151\u6362\u524D\u590D\u67E5\u5931\u8D25\uFF1A${u}`),l({status:"\u5931\u8D25",done:o.done,max:o.max,coins:o.coins,error:u})}if(!c.canExchange){let u=`\u5F53\u524D\u4E0D\u53EF\u9886\u53D6\uFF08${Ce(c)}\uFF09`;return s("warn",u),l({status:"\u672A\u8FBE\u6807",done:o.done,max:o.max,coins:o.coins,error:u})}return s("info",`\u6B63\u5728\u5151\u6362\uFF08\u9700\u8981 ${c.coins} \u5E01\uFF09`),o.exchangeCoins=c.coins,o.stage="exchange",{done:!1}}if(o.stage==="exchange"){n.take();let c=gt(await ft(e,d,o.exchangeCoins,o.giftId));return c.ok?(o.orderNo=c.orderNo||"",o.stage="confirm",{done:!1}):c.alreadyClaimed?(s("info",c.message),l({status:"\u5DF2\u9886\u53D6\u8FC7",done:o.done,max:o.max,coins:o.coins,error:""})):(s("error",c.message),l({status:"\u5931\u8D25",done:o.done,max:o.max,coins:o.coins,error:c.message}))}if(o.stage==="confirm"){n.take();try{let c=ge(await ne(e,d));c.ok&&c.orderNo&&(o.orderNo=c.orderNo),c.ok&&(o.done=Math.max(o.done,c.done))}catch{}return s("info",`\u5DF2\u9886\u53D6 1 \u5929\u8C6A\u534E VIP${o.orderNo?`\uFF0C\u8BA2\u5355\u53F7 ${o.orderNo}`:""}`),l({status:"\u5DF2\u9886\u53D6",done:o.done,max:o.max,coins:o.coins,orderNo:o.orderNo,error:""})}}catch(c){let u=c?.body?.msg||c?.message||String(c);return s("error",`\u6D41\u7A0B\u5F02\u5E38: ${u}`),l({status:"\u5931\u8D25",error:u})}return l({error:"\u672A\u77E5\u9636\u6BB5"})}a(Ra,"stepSvip");function Tr(t,e=2){let n=Number(t.days||0),r=e-n;if(r<=0)return 0;for(let o of Wt)if(!(t.used&&t.used[o.id])&&!(o.days>r))return o.coins;return 0}a(Tr,"nextGiftCost");function La(t,e){let n=t.exchange;if(Number(n.days||0)>=2)return n.need=0,null;if(n.pass&&n.pass!==n.blocked)return n.pass;if(n.pick)return n.pass||null;let r=Tr(n,2);if(!r)return n.need=0,null;let o=!!n.need,i=n.balance==null?null:Number(n.balance),s=Number(t.coins||0)-Number(n.coinMark||0),l=Number(n.retryAt||0),d=!1;return o?d=!0:e>=l&&(i==null?d=l>0:d=i+s>=r),d?(n.attempt=Number(n.attempt||0)+1,n.need=0,n.pass=`a${n.attempt}`,n.blocked="",n.pick=null,n.balance=null,n.retryAt=0,n.pass):null}a(La,"pickExchangeAttempt");function Ua(t,e,n){if(!e)return;let r=t.exchange;if(!r.pass||r.blocked!==r.pass)return;r.coinMark=Number(t.coins||0);let o=Tr(r,2);if(Number(r.days||0)>=2||!o){r.retryAt=0;return}let i=r.balance==null?null:Number(r.balance);i==null||i>=o?r.retryAt=n+Pa:r.retryAt=0}a(Ua,"afterExchangeStep");function Ka(t){return{date:t,createdAt:Date.now(),rr:0,plans:{},manualSeq:0,jobs:[],svip:{results:{}},concept:{results:{},order:[]}}}a(Ka,"newQueue");function Oa(t){Array.isArray(t.jobs)||(t.jobs=[]),t.rr=Number(t.rr||0),(!t.plans||typeof t.plans!="object")&&(t.plans={}),t.manualSeq=Number(t.manualSeq||0),(!t.svip||typeof t.svip!="object")&&(t.svip={results:{}}),(!t.svip.results||typeof t.svip.results!="object")&&(t.svip.results={}),(!t.concept||typeof t.concept!="object")&&(t.concept={results:{},order:[]}),(!t.concept.results||typeof t.concept.results!="object")&&(t.concept.results={}),Array.isArray(t.concept.order)||(t.concept.order=[])}a(Oa,"normalizeQueue");function Ye(t,e){let n=t.jobs.indexOf(e);n>=0&&t.jobs.splice(n,1)}a(Ye,"removeJob");function kr(t,e,n,r,o,i){for(let s of n){let l=String(s.userid),d=t.jobs.find(u=>u.type==="svip"&&u.kind===e&&String(u.uid)===l);if(o)if(d)i?.add(d.id);else{let u=wr(s,e,l,r,`svip:${e}:${l}:m${o}`);t.jobs.unshift(u),i?.add(u.id)}else!d&&!t.svip.results[l]&&t.jobs.push(wr(s,e,l,r,`svip:${e}:${l}`));let c=t.jobs.find(u=>u.type==="farm"&&u.batch==="a"&&u.kind===e&&String(u.uid)===l);if(c)i&&i.add(c.id);else{let u={id:`farm:a:${e}:${l}`,type:"farm",batch:"a",kind:e,uid:l,trigger:r};t.jobs.push(u),i?.add(u.id)}}}a(kr,"addSvipPlanJobs");function Va(t,e,n){for(let r of n){let o=String(r.userid);t.jobs.some(s=>s.type==="farm"&&s.batch==="b"&&s.kind===e&&String(s.uid)===o)||t.jobs.push({id:`farm:b:${e}:${o}`,type:"farm",batch:"b",kind:e,uid:o,trigger:"cron"})}}a(Va,"addCoinBJobs");async function vr(t,e,n,r){if(!Array.isArray(r)||r.length===0)return;let o=[];for(let s of r){let l=e.concept.results[String(s.userid)];l&&o.push(l)}let i=o.filter(s=>s.status==="\u6210\u529F").length;await Zt(t.KG_KV,{date:e.date,results:o,summary:{total:o.length,success:i,fail:o.length-i},logs:[],finishedAt:Date.now(),trigger:n||"cron"},"concept")}a(vr,"writeConceptState");async function en(t,e,n,r,o,i){if(!Array.isArray(o)||o.length===0)return;let s=[];for(let m of o){let x=e.svip.results[String(m.userid)];x&&s.push(x)}if(s.length===0)return;let l=s.filter(m=>m.status==="\u5DF2\u9886\u53D6"||m.status==="\u5DF2\u9886\u53D6\u8FC7").length,d=s.filter(m=>m.status==="\u5931\u8D25").length,c=s.filter(m=>m.status==="\u5DF2\u9886\u53D6").length,u=0,f=0,h=0,w=0,y=[],p=[];for(let m of o){let x=String(m.userid),g=n?.users?.[x];if(!g)continue;let k=Number(g.coins||0),N=g.exchange||{},v=Number(N.days||0);u+=k,f+=v,h+=Number(N.coinDays||0),w+=Number(N.spent||0),y.push({nickname:Cr(m),coins:k,days:v,balance:g.balance??null}),Array.isArray(N.orders)&&p.push(...N.orders)}await Zt(t.KG_KV,{date:e.date,results:s,summary:{total:s.length,success:l,fail:d,claimed:c},coin:{coins:u,accounts:y},exchange:{days:h,coinsSpent:w,orders:p},logs:[],finishedAt:Date.now(),trigger:i||"cron",source:r},"std")}a(en,"writeStdState");async function rn(t,e={}){let n=t.KG_KV,r=e.date||O(),o=Fe(Number(e.budget??nn)),i=[],s=a(b=>{if(i.push(b),typeof e.onLog=="function")try{e.onLog(b)}catch{}},"push"),[l,d]=await Promise.all([n.get(mr),n.get($r)]),c=tn(l),u=!1;(!c||c.date!==r||!Array.isArray(c.jobs))&&(c=Ka(r),u=!0),Oa(c);let f=u,h=new Set,w=Da();if(u||!c.createdAt){for(let b of Object.keys(He))w>=He[b]+Ma&&(c.plans[b]=r);c.createdAt||(c.createdAt=Date.now(),f=!0)}let y={};async function p(b){return y[b]||(y[b]=await V(n,b)),y[b]}a(p,"usersOf");async function m(b,E){return(await p(b)).find(I=>String(I.userid)===String(E))||null}a(m,"userOf");let x={},g={};async function k(b){return x[b]||(x[b]=me(await Te(n,b),r)),x[b]}a(k,"coinState");let v=(await p("std")).length>0?"std":"concept",C=await p(v),T=tn(d);if(T&&T.date!==r&&(T=null),e.manual&&e.manual.date===r&&(!T||Number(e.manual.seq)>Number(T.seq||0))&&(T=e.manual),w>=He.concept&&c.plans.concept!==r){let b=await p("concept");if(b.length){c.concept.order=b.map(E=>String(E.userid));for(let E of b){let S=String(E.userid);c.concept.results[S]||c.jobs.some(K=>K.type==="concept"&&String(K.uid)===S)||c.jobs.push(yr(E,"concept",S,"cron",`concept:${S}`))}}c.plans.concept=r,f=!0}if(w>=He.svip&&c.plans.svip!==r&&(C.length&&kr(c,v,C,"cron",""),c.plans.svip=r,f=!0),w>=He.coinb&&c.plans.coinb!==r){if(C.length){Va(c,v,C);let b=await k(v);for(let E of C)je(b,E.userid).exchange.need=1;g[v]=!0}c.plans.coinb=r,f=!0}if(T&&T.date===r&&Number(T.seq)>c.manualSeq){c.manualSeq=Number(T.seq);let b=Number(T.seq);if((T.type==="std"?"std":"concept")==="concept"){let S=await p("concept");c.concept.order=S.map(I=>String(I.userid));for(let I of S){let K=String(I.userid),B=c.jobs.find(G=>G.type==="concept"&&String(G.uid)===K);if(B)h.add(B.id);else{let G=yr(I,"concept",K,"manual",`concept:${K}:m${b}`);c.jobs.unshift(G),h.add(G.id)}}S.length&&s(`[\u961F\u5217] \u624B\u52A8\u89E6\u53D1\u6982\u5FF5\u7248\u7B7E\u5230\uFF08${S.length} \u4E2A\u8D26\u53F7\uFF09`)}else C.length&&(kr(c,v,C,"manual",String(b),h),s(`[\u961F\u5217] \u624B\u52A8\u89E6\u53D1\u8C6A\u534E VIP + \u91D1\u5E01\u6279\u6B21 A\uFF08${C.length} \u4E2A\u8D26\u53F7\uFF09`));c.rr=0,f=!0}let j=new Set(C.map(b=>String(b.userid))),de=c.jobs.filter(b=>b.type==="chest"||b.type==="meal"||b.type==="exchange"?b.kind===v&&j.has(String(b.uid)):!0);de.length!==c.jobs.length&&(c.jobs=de,f=!0);for(let b of j)for(let E of br)c.jobs.some(I=>I.type===E&&I.kind===v&&String(I.uid)===b)||(c.jobs.push({id:`${E}:${v}:${b}`,type:E,kind:v,uid:b}),f=!0);if(u&&C.length&&ar()>=2){let b=await k(v),E=!1;for(let S of C){let I=je(b,S.userid);Number(I.exchange?.days||0)<2&&(I.exchange.need=1,E=!0)}E&&(g[v]=!0)}let J=h.size>0,Be=!1;for(let b of J?[]:br){if(o.left<1)break;let E=c.jobs.filter(S=>S.type===b);for(let S of E){if(o.left<1)break;let I=await m(S.kind,S.uid);if(!I){Ye(c,S),f=!0;continue}let K=await k(S.kind),B=je(K,I.userid),G=Date.now(),Pn=o.used;try{if(b==="chest"){if(B.chestExhausted||Number(B.chest||0)>=50||G<Number(B.chestNextAt||0))continue;await Xt([I],s,{state:K,date:r,budget:o,part:"chest",reserve:0})}else if(b==="meal"){if(B.mealExhausted||(B.meals||[]).length>=4||!B.pendingMealId&&G<Number(B.mealNextAt||0))continue;await Xt([I],s,{state:K,date:r,budget:o,part:"meal",reserve:0})}else{if(c.jobs.some(Dn=>Dn.type==="svip"&&String(Dn.uid)===String(S.uid)))continue;let Re=La(B,G);if(!Re)continue;let Go=Number(B.exchange.days||0),zo=(B.exchange.orders||[]).length;await cr([I],s,{state:K,date:r,budget:o,attemptKey:Re,targetDays:2,noDelay:!0}),Ua(B,o.used>Pn,G),(Number(B.exchange.days||0)!==Go||(B.exchange.orders||[]).length!==zo)&&(Be=!0)}}catch(Re){s(`[${b}] \u8D26\u53F7 ${Qe(S.uid)} \u5F02\u5E38\uFF1A${Re?.message||Re}`)}o.used>Pn&&(g[S.kind]=!0)}}let $=a((b,E)=>(E.trigger==="manual"?1:0)-(b.trigger==="manual"?1:0),"manualFirst"),U=c.jobs.filter(b=>b.type==="concept"||b.type==="svip").filter(b=>!J||h.has(b.id)).sort($),Z=c.jobs.filter(b=>b.type==="farm").filter(b=>!J||h.has(b.id)).sort($),Vo=U.length+Z.length,Mt=Number(c.rr||0)||0,Pt=!1;async function Dt(b){let E=await m(b.kind,b.uid);if(!E){if(Ye(c,b),f=!0,b.type==="concept"&&!c.jobs.some(S=>S.type==="concept"))await vr(t,c,b.trigger,await p(b.kind));else if(b.type==="svip"&&!c.jobs.some(S=>S.type==="svip")){let S=await k(b.kind);await en(t,c,S,b.kind,await p(b.kind),b.trigger)}return}try{if(b.type==="concept"){let S=await Ba(b,E,o,t);if(f=!0,S.done){Ye(c,b);let I=String(b.uid);c.concept.results[I]=S.result,s(`[\u6982\u5FF5] ${S.result.nickname} ${S.result.status} \u542C\u6B4C:${S.result.listen} \u5E7F\u544A:${S.result.vipClaim} \u5230\u671F:${S.result.vipExpiry}`),c.jobs.some(K=>K.type==="concept")||await vr(t,c,b.trigger,await p(b.kind))}}else if(b.type==="svip"){let S=await Ra(b,E,o,t);if(f=!0,S.done){Ye(c,b);let I=String(b.uid);c.svip.results[I]=S.result,s(`[\u8C6A\u534EVIP] ${S.result.nickname} ${S.result.status} ${S.result.done}/${S.result.max}${S.result.orderNo?` \u8BA2\u5355 ${S.result.orderNo}`:""}${S.result.error?` ${S.result.error}`:""}`);let K=await k(b.kind),B=je(K,I);S.result.status==="\u5DF2\u9886\u53D6"&&(Number(B.exchange.days||0)<1&&(B.exchange.days=1),B.exchange.used[String(b.cur?.giftId||fe)]=1),B.exchange.need=1,g[b.kind]=!0,c.jobs.some(G=>G.type==="svip")||await en(t,c,K,b.kind,await p(b.kind),b.trigger)}}else{let S=await k(b.kind),I=o.used,K=await ir([E],s,{batch:b.batch,state:S,date:r,budget:o,reserve:0});o.used>I&&(g[b.kind]=!0),K.done&&(Ye(c,b),f=!0,Be=!0)}}catch(S){s(`[${b.type}] \u8D26\u53F7 ${Qe(b.uid)} \u5F02\u5E38\uFF1A${S?.message||S}`)}}if(a(Dt,"runBackgroundJob"),U.length&&o.left>0){let b=J?0:(Mt%U.length+U.length)%U.length;for(let E=0;E<U.length&&o.left>0;E+=1){let S=U[(b+E)%U.length];c.jobs.includes(S)&&(Pt=!0,await Dt(S))}}if(Z.length&&o.left>0){let b=J?0:(Mt%Z.length+Z.length)%Z.length;for(let E=0;E<Z.length&&o.left>0;E+=1){let S=Z[(b+E)%Z.length];c.jobs.includes(S)&&(Pt=!0,await Dt(S))}}if(J&&o.left>0)for(let b of U)for(;o.left>0&&c.jobs.includes(b);){let E=o.used;if(await Dt(b),o.used===E)break}Pt&&Vo>1&&(c.rr=(Mt+1)%1e6,f=!0);for(let b of Object.keys(x))g[b]&&await hr(n,x[b],b);if(f&&await n.put(mr,JSON.stringify(c)),Be&&C.length&&!c.jobs.some(b=>b.type==="svip")&&Object.keys(c.svip.results).length>0){let b=await k(v);await en(t,c,b,v,C,"cron")}return{date:r,used:o.used,logs:i}}a(rn,"runTick");async function _r(t,e){let n=O(),r=Date.now(),o=e==="std"?"std":"concept";return await t.KG_KV.put($r,JSON.stringify({date:n,seq:r,type:o})),{date:n,seq:r,type:o}}a(_r,"markManualPlan");Ve();ue();var js=120,qs=Sr,ld={async scheduled(t,e,n){let r=t.cron;if(r===qs)return n.waitUntil(rn(e));console.warn(`[cron] unknown expression ignored: ${r}`)},async fetch(t,e,n){let r=new URL(t.url),o=r.pathname,i=oi(r.searchParams.get("type"));try{switch(o){case"/":return Ko(await Hs(e));case"/login":{let{loginPage:s}=await Promise.resolve().then(()=>(an(),on));return Ko(s())}case"/api/qr":return t.method!=="POST"?D({ok:!1,error:"method not allowed"},405):Ys(e,i);case"/api/qr/status":return Qs(t,e,i);case"/api/checkin":return t.method!=="POST"?D({ok:!1,error:"method not allowed"},405):ni(t,e,i);case"/api/state":return D({state:await qe(e.KG_KV,i)});case"/api/accounts":return t.method==="GET"?Xs(e,i):t.method==="DELETE"?Zs(t,e,i):D({ok:!1,error:"method not allowed"},405);case"/api/svip/status":return ei(e);case"/api/coin/status":return ti(e);case"/probe":return D(await ri());default:return new Response("Not Found",{status:404})}}catch(s){return console.error("unhandled error:",s),D({ok:!1,error:String(s?.message||s)},500)}}};async function Mn(t,e){return e!=="std"?"concept":(await V(t.KG_KV,"std")).length>0?"std":"concept"}a(Mn,"resolveListKind");async function Hs(t){let[e,n,r,o,i,s,l,d]=await Promise.all([qe(t.KG_KV,"concept"),qe(t.KG_KV,"std"),In(t,"concept"),In(t,"std"),V(t.KG_KV,"concept"),V(t.KG_KV,"std"),Te(t.KG_KV,"concept"),Te(t.KG_KV,"std")]),c=o.length===0&&r.length>0,u=c?i:s,f=c?l:d,{statusPage:h}=await Promise.resolve().then(()=>(an(),on));return h({conceptState:e,stdState:n,conceptAccounts:r,stdAccounts:c?r:o,stdFallback:c,coinRows:Js(u,f),coinState:f})}a(Hs,"renderStatus");function Js(t,e){return t.map(n=>{let r=e?.users?.[String(n.userid)]||{},o=r.exchange||{};return{nickname:n.nickname?It(n.nickname):at(n.userid),coins:Number(r.coins||0),balance:r.balance==null?null:Number(r.balance),days:Number(o.days||0),chest:Number(r.chest||0),meals:Array.isArray(r.meals)?r.meals.length:0,order:(o.orders||[]).slice(-1)[0]||""}})}a(Js,"buildCoinRows");async function Ys(t,e){try{let n=await qn(),r=n.body?.data?.qrcode;if(!r)return D({ok:!1,error:`\u83B7\u53D6\u4E8C\u7EF4\u7801\u5931\u8D25: ${JSON.stringify(n.body)?.slice(0,300)}`});let o=await Ws(`https://h5.kugou.com/apps/loginQRCode/html/index.html?qrcode=${r}`);return await t.KG_KV.put(`qr:${r}`,JSON.stringify({created:Date.now(),type:e}),{expirationTtl:js}),D({ok:!0,key:r,svg:o,type:e})}catch(n){return D({ok:!1,error:String(n?.body?.msg||n?.message||n)})}}a(Ys,"handleQrGen");async function Qs(t,e,n){let o=new URL(t.url).searchParams.get("key");if(!o)return D({status:-1,error:"missing key"});let i=await e.KG_KV.get(`qr:${o}`);if(!i)return D({status:0});try{let s=JSON.parse(i);if(s?.type&&s.type!==n)return D({status:-1,error:"\u4E8C\u7EF4\u7801\u7C7B\u578B\u4E0D\u5339\u914D\uFF0C\u8BF7\u91CD\u65B0\u751F\u6210"})}catch{}try{let l=(await Hn(o)).body?.data||{},d=Number(l.status??1);if(d===4){let c=l.userid,u=l.token;if(c&&u){let f=String(l.nickname||"").trim();if(!f)try{f=(await Oe({userid:c,token:u}))?.body?.data?.nickname||""}catch{}return await fr(e.KG_KV,{userid:c,token:u,nickname:f},n),await e.KG_KV.delete(`qr:${o}`),D({status:4,nickname:f,type:n})}return D({status:-1,error:"\u767B\u5F55\u6210\u529F\u4F46\u7F3A\u5C11 token"})}return D({status:d})}catch(s){return D({status:-1,error:String(s?.body?.msg||s?.message||s)})}}a(Qs,"handleQrStatus");async function Ws(t){let{toSvg:e}=await Promise.resolve().then(()=>(Ro(),Bo));return e(t)}a(Ws,"renderQrSvg");function Oo(t){return R(`kg:${t}`).slice(0,8)}a(Oo,"opaqueId");async function In(t,e){let n=await V(t.KG_KV,e),r=await qe(t.KG_KV,e),o=new Map;for(let i of r?.results||[])i.nickname&&o.set(i.nickname,i);return n.map(i=>{let s=i.nickname?It(i.nickname):"",l=s?o.get(s):null;return{id:Oo(i.userid),nickname:s||at(i.userid),addedAt:i.addedAt||null,vipExpiry:l?.vipExpiry||"",lastStatus:l?.status||"",svipOrder:l?.orderNo||"",svipProgress:e==="std"&&l?`${l.done||0}/${l.max||5}`:""}})}a(In,"buildAccounts");async function Xs(t,e){let n=await In(t,e);return D({ok:!0,type:e,count:n.length,accounts:n})}a(Xs,"handleAccountsList");async function Zs(t,e,n){let r={};try{r=await t.json()}catch{return D({ok:!1,error:"\u8BF7\u6C42\u4F53\u5FC5\u987B\u662F JSON"},400)}let o=String(r.id||"").trim();if(!o)return D({ok:!1,error:"\u7F3A\u5C11 id"},400);let s=(await V(e.KG_KV,n)).find(d=>Oo(d.userid)===o);if(!s)return D({ok:!1,error:"\u8D26\u53F7\u4E0D\u5B58\u5728\uFF08\u53EF\u80FD\u5DF2\u5220\u9664\uFF09"},404);await pr(e.KG_KV,s.userid,n);let l=(await V(e.KG_KV,n)).length;return l===0&&await gr(e.KG_KV,n),console.log(`account deleted [${n}]: ${at(s.userid)}, remaining=${l}`),D({ok:!0,type:n,remaining:l})}a(Zs,"handleAccountDelete");function It(t){let e=String(t??"");return e.length===0?"":e.length===1?`${e[0]}********`:e.length===2?`${e[0]}********${e[1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}a(It,"maskDisplayName");function at(t){let e=String(t??"");return e.length===0?"":e.length<=2?"*".repeat(e.length):e.length<=6?`${e[0]}***${e[e.length-1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}a(at,"maskIdentifier");async function ei(t){let{svipQuery:e}=await Promise.resolve().then(()=>(Uo(),Lo)),n=await Mn(t,"std"),r=await V(t.KG_KV,n),o=[];for(let i of r){let s={nickname:i.nickname?It(i.nickname):at(i.userid),source:n,ok:!1,eligible:!1,done:0,max:5,unitCoins:1e3,exchangeStatus:0,orderNo:"",needCoins:0,canExchange:!1,error:""};try{let{info:l,detail:d,errcode:c,raw:u}=await e(i);s.ok=l.ok,s.eligible=l.eligible,s.done=l.done,s.max=l.max,s.unitCoins=l.unitCoins,s.exchangeStatus=l.exchangeStatus,s.orderNo=l.orderNo,s.error=l.ok?"":u?.error||`errcode ${c}`,d&&(s.needCoins=d.coins,s.canExchange=d.canExchange)}catch(l){s.error=l?.body?.msg||l?.message||String(l)}o.push(s)}return D({ok:!0,source:n,count:o.length,results:o})}a(ei,"handleSvipStatus");async function ti(t){let e=await Mn(t,"std"),n=await V(t.KG_KV,e),r=O(),o=me(await Te(t.KG_KV,e),r),i=[];for(let s of n)try{i.push(await dr(s,o))}catch(l){i.push({nickname:s.nickname?It(s.nickname):at(s.userid),ok:!1,error:l?.body?.msg||l?.message||String(l)})}return D({ok:!0,source:e,date:r,count:i.length,results:i})}a(ti,"handleCoinStatus");async function ni(t,e,n){let r=await Mn(e,n);if((await V(e.KG_KV,r)).length===0)return D({ok:!1,error:"\u672A\u914D\u7F6E\u8D26\u53F7\uFF0C\u8BF7\u5148\u626B\u7801\u767B\u5F55"},400);let{readable:i,writable:s}=new TransformStream,l=s.getWriter(),d=new TextEncoder,c=a(f=>l.write(d.encode(f)),"write");return a(async()=>{try{let f=await _r(e,n);c(`[\u624B\u52A8] \u5DF2\u52A0\u5165\u961F\u5217\uFF1A${f.type==="std"?"\u8C6A\u534E VIP + \u91D1\u5E01\u6279\u6B21 A":"\u6982\u5FF5\u7248\u7B7E\u5230"}\uFF08${f.date}\uFF09
`);let h=await rn(e,{date:f.date,manual:f,budget:nn,onLog:a(w=>c(`${w}
`),"onLog")});c(`
\u672C\u6B21\u5DF2\u63A8\u8FDB ${h.used} \u4E2A\u5B50\u8BF7\u6C42\uFF1B\u5269\u4F59\u6B65\u9AA4\u7531\u6BCF 10 \u5206\u949F\u5B9A\u65F6\u4EFB\u52A1\u7EE7\u7EED\uFF0C\u7A0D\u540E\u5237\u65B0\u72B6\u6001\u9875\u67E5\u770B\u7ED3\u679C\u3002
`)}catch(f){try{c(`\u5F02\u5E38\u4E2D\u6B62: ${f?.message||f}
`)}catch{}}finally{try{await l.close()}catch{}}},"task")(),new Response(i,{headers:{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"}})}a(ni,"handleManualCheckin");async function ri(){let t={ok:!0,tests:{}};try{let e=R("1234567890");t.tests.md5=e==="e807f1fcf82d132f9bb018ca6738a19f"?"ok":`fail: ${e}`,t.tests.md5!=="ok"&&(t.ok=!1)}catch(e){t.tests.md5=`error: ${e.message}`,t.ok=!1}try{let e=await Le("hello kg",{key:"c24f74ca2820225badc01946dba4fdf7",iv:"adc01946dba4fdf7"}),n=await dt(e,"c24f74ca2820225badc01946dba4fdf7","adc01946dba4fdf7");t.tests.aes=n==="hello kg"?"ok":`fail: ${n}`,t.tests.aes!=="ok"&&(t.ok=!1)}catch(e){t.tests.aes=`error: ${e.message}`,t.ok=!1}try{let e=Ue({token:"abc",clienttime:17e8});t.tests.rsa=/^[0-9a-f]{256}$/.test(e)?"ok":`fail: len=${e.length}`,t.tests.rsa!=="ok"&&(t.ok=!1)}catch(e){t.tests.rsa=`error: ${e.message}`,t.ok=!1}return t.date=O(),t}a(ri,"runProbe");function oi(t){let e=String(t||"").toLowerCase();return e==="std"||e==="svip"||e==="music"?"std":"concept"}a(oi,"normalizeType");function Ko(t){return new Response(t,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}})}a(Ko,"html");function D(t,e=200){return new Response(JSON.stringify(t),{status:e,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}})}a(D,"json");export{ld as default};
//# sourceMappingURL=index.js.map
