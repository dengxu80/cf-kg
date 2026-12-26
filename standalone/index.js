var Yo=Object.create;var dt=Object.defineProperty;var Qo=Object.getOwnPropertyDescriptor;var Wo=Object.getOwnPropertyNames;var Xo=Object.getPrototypeOf,Zo=Object.prototype.hasOwnProperty;var a=(t,e)=>dt(t,"name",{value:e,configurable:!0});var H=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(r){throw n=[r],r}};var T=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}},Kt=(t,e)=>{for(var n in e)dt(t,n,{get:e[n],enumerable:!0})},ea=(t,e,n,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of Wo(e))!Zo.call(t,o)&&o!==n&&dt(t,o,{get:()=>e[o],enumerable:!(r=Qo(e,o))||r.enumerable});return t};var ta=(t,e,n)=>(n=t!=null?Yo(Xo(t)):{},ea(e||!t||!t.__esModule?dt(n,"default",{value:t,enumerable:!0}):n,t));function sa(t){return`-----BEGIN PUBLIC KEY-----
${(t.match(/.{1,64}/g)||[]).join(`
`)}
-----END PUBLIC KEY-----`}var na,ra,oa,ee,Q,$e,Ne,aa,Vt,Vn,Gn,zn,Fn,Ce=H(()=>{na={isLite:!0,appid:3116,clientver:11436,androidSignSalt:"LnT6xpN3khm36zse0QzvmgTZ3waWdRSA",signKeySalt:"185672dd44712f60bb1736df5a377e82",publicRsaB64:"MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDECi0Np2UR87scwrvTr72L6oO01rBbbBPriSDFPxr3Z5syug0O24QyQO8bg27+0+4kBzTBTBOZ/WWU0WryL1JSXRTXLgFVxtzIY41Pe7lPOgsfTCn5kZcvKhYKJesKnnJDNr5/abvTGf+rHG3YRwsCHcQ08/q6ifSioBszvb3QiwIDAQAB",loginTokenAes:{key:"c24f74ca2820225badc01946dba4fdf7",iv:"adc01946dba4fdf7"},loginByTokenPath:"/v4/login_by_token"},ra={isLite:!1,appid:1005,clientver:20489,androidSignSalt:"OIlwieks28dk2k092lksi2UIkp",signKeySalt:"57ae12eb6890223e355ccfcb74edf70d",publicRsaB64:"MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDIAG7QOELSYoIJvTFJhMpe1s/gbjDJX51HBNnEl5HXqTW6lQ7LC8jr9fWZTwusknp+sVGzwd40MwP6U5yDE27M/X1+UR4tvOGOqp94TJtQ1EPnWGWXngpeIW5GxoQGao1rmYWAu6oi1z9XkChrsUdC6DJE5E221wf/4WLFxwAtRQIDAQAB",loginTokenAes:{key:"90b8382a1bb4ccdcf063102053fd75b8",iv:"f063102053fd75b8"},loginByTokenPath:"/v5/login_by_token"},oa=!1,ee=oa?na:ra,Q={srcappid:2919,appid:ee.appid,clientver:ee.clientver,isLite:ee.isLite},$e=ee.androidSignSalt,Ne="NVPh5oo715z5DIWAeQlhMDsWXXQV4hwt",aa=ee.signKeySalt,Vt=ee.loginTokenAes,Vn=ee.loginByTokenPath;a(sa,"toPem");Gn=sa(ee.publicRsaB64),zn="https://gateway.kugou.com",Fn="Android15-1070-11083-46-0-DiscoveryDRADProtocol-wifi"});function ca(t=16){let e="1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ",n="";for(let r=0;r<t;r++)n+=e[Math.ceil((e.length-1)*Math.random())];return n}function lt(t){let e="";for(let n=0;n<4;n++){let r=t>>>n*8&255;e+=ut[r>>>4&15]+ut[r&15]}return e}function la(t){let e=ue.encode(t),n=e.length,r=(Math.floor((n+8)/64)+1)*64,o=new Uint8Array(r);o.set(e),o[n]=128;let i=new DataView(o.buffer);i.setUint32(r-8,n<<3>>>0,!0),i.setUint32(r-4,Math.floor(n/536870912)>>>0,!0);let s=1732584193,d=4023233417,c=2562383102,l=271733878,u=new Uint32Array(16);for(let g=0;g<r;g+=64){for(let m=0;m<16;m++)u[m]=i.getUint32(g+m*4,!0);let f=s,w=d,x=c,p=l;for(let m=0;m<64;m++){let y,h;m<16?(y=w&x|~w&p,h=m):m<32?(y=p&w|~p&x,h=5*m+1&15):m<48?(y=w^x^p,h=3*m+5&15):(y=x^(w|~p),h=7*m&15),y=y+f+da[m]+u[h]>>>0,f=p,p=x,x=w,w=w+(y<<qn[m]|y>>>32-qn[m])>>>0}s=s+f>>>0,d=d+w>>>0,c=c+x>>>0,l=l+p>>>0}return lt(s)+lt(d)+lt(c)+lt(l)}function L(t){let e=typeof t=="object"?JSON.stringify(t):String(t??"");return la(e)}function ua(t){let e="";for(let n=0;n<t.length;n++)e+=ut[t[n]>>>4]+ut[t[n]&15];return e}function fa(t){let e=String(t);if(e.length%2!==0)throw new Error("invalid hex string");let n=new Uint8Array(e.length/2);for(let r=0;r<n.length;r++){let o=parseInt(e.substring(r*2,r*2+2),16);if(Number.isNaN(o))throw new Error("invalid hex string");n[r]=o}return n}async function Ke(t,e){typeof t=="object"&&(t=JSON.stringify(t));let n,r,o="";e?.key&&e?.iv?(n=e.key,r=e.iv):(o=e?.key||ca(16).toLowerCase(),n=L(o).substring(0,32),r=n.substring(n.length-16,n.length));let i=await crypto.subtle.importKey("raw",ue.encode(n),{name:"AES-CBC"},!1,["encrypt"]),s=await crypto.subtle.encrypt({name:"AES-CBC",iv:ue.encode(r)},i,ue.encode(t)),d=ua(new Uint8Array(s));return e?.key&&e?.iv?d:{str:d,key:o}}async function ft(t,e,n){n||(e=L(e).substring(0,32)),n=n||e.substring(e.length-16,e.length);let r=await crypto.subtle.importKey("raw",ue.encode(e),{name:"AES-CBC"},!1,["decrypt"]),o=await crypto.subtle.decrypt({name:"AES-CBC",iv:ue.encode(n)},r,fa(t)),i=ia.decode(o);try{return JSON.parse(i)}catch{return i}}function Ee(t,e){let n=t[e++],r=t[e++];if(r&128){let o=r&127;r=0;for(let i=0;i<o;i++)r=r<<8|t[e++]}return{tag:n,start:e,end:e+r}}function jn(t){let e=0n;for(let n=0;n<t.length;n++)e=e<<8n|BigInt(t[n]);return e}function pa(t){let e=String(t).replace(/-----[^-]+-----/g,"").replace(/\s+/g,""),n=atob(e),r=new Uint8Array(n.length);for(let g=0;g<n.length;g++)r[g]=n.charCodeAt(g);let o=Ee(r,0),i=Ee(r,o.start),s=Ee(r,i.end),d=Ee(r,s.start+1),c=Ee(r,d.start),l=Ee(r,c.end),u=r.subarray(c.start,c.end);return u[0]===0&&(u=u.subarray(1)),{n:jn(u),e:jn(r.subarray(l.start,l.end)),k:u.length}}function ga(t){let e=t||Gn,n=Jn.get(e);return n||(n=pa(e),Jn.set(e,n)),n}function Ve(t,e){let n=typeof t=="object"?JSON.stringify(t):String(t??""),r=ga(e),o=ue.encode(n);if(o.length>r.k)throw new RangeError(`RSA \u660E\u6587\u8FC7\u957F\uFF1A${o.length} > ${r.k}`);let i=0n;for(let l=0;l<r.k;l++)i=i<<8n|BigInt(l<o.length?o[l]:0);let s=1n,d=i%r.n,c=r.e;for(;c>0n;)c&1n&&(s=s*d%r.n),d=d*d%r.n,c>>=1n;return s.toString(16).padStart(r.k*2,"0")}var ue,ia,da,qn,ut,Jn,fe=H(()=>{Ce();ue=new TextEncoder,ia=new TextDecoder;a(ca,"randomString");da=new Uint32Array([3614090360,3905402710,606105819,3250441966,4118548399,1200080426,2821735955,4249261313,1770035416,2336552879,4294925233,2304563134,1804603682,4254626195,2792965006,1236535329,4129170786,3225465664,643717713,3921069994,3593408605,38016083,3634488961,3889429448,568446438,3275163606,4107603335,1163531501,2850285829,4243563512,1735328473,2368359562,4294588738,2272392833,1839030562,4259657740,2763975236,1272893353,4139469664,3200236656,681279174,3936430074,3572445317,76029189,3654602809,3873151461,530742520,3299628645,4096336452,1126891415,2878612391,4237533241,1700485571,2399980690,4293915773,2240044497,1873313359,4264355552,2734768916,1309151649,4149444226,3174756917,718787259,3951481745]),qn=new Uint8Array([7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21]),ut="0123456789abcdef";a(lt,"wordToHexLE");a(la,"md5Hex");a(L,"cryptoMd5");a(ua,"bytesToHex");a(fa,"hexToBytes");a(Ke,"cryptoAesEncrypt");a(ft,"cryptoAesDecrypt");a(Ee,"readDer");a(jn,"bytesToBigInt");a(pa,"parseRsaPublicKey");Jn=new Map;a(ga,"getRsaKey");a(Ve,"cryptoRSAEncrypt")});function Hn(t){let e=Object.keys(t).map(n=>`${n}=${t[n]}`).sort().join("");return L(`${Ne}${e}${Ne}`)}function Yn(t,e){let n=Object.keys(t).sort().map(r=>`${r}=${typeof t[r]=="object"?JSON.stringify(t[r]):t[r]}`).join("");return L(`${$e}${n}${e||""}${$e}`)}var Qn=H(()=>{fe();Ce();a(Hn,"signatureWebParams");a(Yn,"signatureAndroidParams")});function te(t){return(async()=>{let e=t?.cookie?.dfid||"-",n=`${L(e)}${L(e).slice(0,7)}`,r=L(`${e}${n}`),o=t?.cookie?.token||"",i=t?.cookie?.userid||0,s=Math.floor(Date.now()/1e3),d=t?.realIP||t?.ip||"",c={dfid:e,mid:n,uuid:r,appid:Q.appid,clientver:Q.clientver,userid:i,clienttime:s};o&&(c.token=o);let l=t?.clearDefaultParams?t?.params||{}:Object.assign({},c,t?.params||{}),u={dfid:e,clienttime:l.clienttime,mid:n};d&&(u["X-Real-IP"]=d,u["X-Forwarded-For"]=d);let g=typeof t?.data=="object"?JSON.stringify(t?.data):t?.data||"";!l.signature&&!t.notSignature&&(t?.encryptType==="web"?l.signature=Hn(l):l.signature=Yn(l,g));let f=t?.baseURL||zn,w=Object.assign({"User-Agent":Fn},t?.headers||{},u,{clienttime:l.clienttime}),x=`${f}${t.url}`,p;if(f.includes("openapicdn"))p="",x+=`?${Object.keys(l).map(y=>`${y}=${l[y]}`).join("&")}`;else{let y=new URLSearchParams;for(let h of Object.keys(l))y.append(h,String(l[h]));p=y.toString(),p&&(x+=(x.includes("?")?"&":"?")+p)}let m={status:500,body:{},cookie:[],headers:{}};try{let y={method:t.method,headers:w};t.data!==void 0&&t.method==="POST"&&(typeof t.data=="object"?(y.body=JSON.stringify(t.data),!w["content-type"]&&!w["Content-Type"]&&(w["content-type"]="application/json;charset=utf-8")):y.body=t.data);let h=await fetch(x,y),k=await h.text(),$=typeof h.headers.getSetCookie=="function"?h.headers.getSetCookie():[];m.cookie=$.map(C=>ha(C)),h.headers.get("ssa-code")&&(m.headers["ssa-code"]=h.headers.get("ssa-code"));try{m.body=JSON.parse(k)}catch{m.body=k}let S=m.body;if(S?.status===0||S?.error_code&&S.error_code!==0)throw m.status=502,m;return m.status=200,m}catch(y){if(y&&y.status===502&&y.body!==void 0)throw y;let h=y?.body,k=h&&typeof h=="object"?{status:h.status,code:h.code,error_code:h.error_code,errcode:h.errcode,msg:h.msg||h.message||h.error}:{},$={status:502,body:{},cookie:[],headers:{}};throw $.body={status:0,msg:k.msg||y?.message||"request failed",code:y?.code,httpStatus:y?.response?.status,...k},$}})()}function ha(t){return t.replace(/\s*(Domain|domain|path|expires)=[^(;|$)]+;*/g,"").replace(/;HttpOnly/g,"")}var Wn=H(()=>{fe();Qn();Ce();a(te,"createRequest");a(ha,"parseCookieString")});function Ge(t){return{token:t.token,userid:t.userid}}async function ze(t){let e=Math.floor(Date.now()/1e3),n=Ve({token:t.token,clienttime:e}).toUpperCase();return te({url:"/v3/get_my_info",method:"POST",data:{visit_time:e,usertype:1,p:n,userid:Number(t.userid)},params:{plat:1},encryptType:"android",cookie:Ge(t),headers:{"x-router":"usercenter.kugou.com"}})}async function Ae(t){let e=Date.now(),n=await Ke({clienttime:Math.floor(e/1e3),token:t.token},{key:Vt.key,iv:Vt.iv}),r=await Ke({}),o=Ve({clienttime_ms:e,key:r.key}),i={dfid:"-",p3:n,plat:1,t1:0,t2:0,t3:"MCwwLDAsMCwwLDAsMCwwLDA=",pk:o,params:r.str,userid:t.userid,clienttime_ms:e},s=await te({baseURL:"http://login.user.kugou.com",url:Vn,method:"POST",data:i,cookie:Ge(t),encryptType:"android",headers:{"x-router":"login.user.kugou.com"}}),d=s.body;if(d?.status&&d.status===1){if(d?.data?.secu_params){let c=await ft(d.data.secu_params,r.key);typeof c=="object"?s.body.data={...d.data,...c}:s.body.data.token=c}s.cookie.push(`token=${s.body.data.token}`),s.cookie.push(`userid=${s.body.data?.userid||0}`)}return s}function Gt(t){return te({url:"/youth/v2/report/listen_song",method:"POST",data:{mixsongid:666075191},params:{clientver:10566},encryptType:"android",cookie:Ge(t),headers:{"user-agent":"Android13-1070-10566-201-0-ReportPlaySongToServerProtocol-wifi","content-type":"application/json; charset=utf-8"}})}function zt(t){let e=Date.now();return te({url:"/youth/v1/ad/play_report",method:"POST",data:{ad_id:12307537187,play_end:e,play_start:e-3e4},encryptType:"android",cookie:Ge(t)})}function Ft(t){return te({baseURL:"https://kugouvip.kugou.com",url:"/v1/get_union_vip",method:"GET",params:{busi_type:"concept"},encryptType:"android",cookie:Ge(t)})}function Xn(){return te({baseURL:"https://login-user.kugou.com",url:"/v2/qrcode",method:"GET",params:{appid:1001,type:1,plat:4,qrcode_txt:`https://h5.kugou.com/apps/loginQRCode/html/index.html?appid=${Q.appid}&`,srcappid:Q.srcappid},encryptType:"web",cookie:{}})}function Zn(t){return te({baseURL:"https://login-user.kugou.com",url:"/v2/get_userinfo_qrcode",method:"GET",params:{plat:4,appid:Q.appid,srcappid:Q.srcappid,qrcode:t},encryptType:"web",cookie:{}})}var Fe=H(()=>{Wn();fe();Ce();a(Ge,"cookieObj");a(ze,"userDetail");a(Ae,"loginByToken");a(Gt,"youthListenSong");a(zt,"youthVip");a(Ft,"userVipDetail");a(Xn,"qrKey");a(Zn,"qrCheck")});function V(t=new Date){let e=new Date(t.getTime()+288e5),n=String(e.getUTCDate()).padStart(2,"0"),r=String(e.getUTCMonth()+1).padStart(2,"0");return`${e.getUTCFullYear()}-${r}-${n}`}var qe=H(()=>{Fe();a(V,"beijingDate")});function er(t){try{return BigInt(`0x${t}`).toString(10)}catch{return t}}function j(t){let e=String(t?.userid||"");return{dfid:"-",mid:er(e?L(e):L(String(t?.token||""))),uuid:e||"-"}}function tr(){return Math.floor(Date.now()/1e3)+Math.floor(Math.random()*7)-3}function Ca(){return Date.now()+Math.floor(Math.random()*5001)-2500}function Ea(t,e){let n=Object.keys(t).sort().map(r=>`${r}=${t[r]}`).join("");return L(`${Ne}${n}${e||""}${Ne}`)}function Aa(t,e){let n=Object.keys(t).sort().map(r=>`${r}=${t[r]}`).join("");return L(`${$e}${n}${e||""}${$e}`)}async function F(t,e,n,{params:r={},body:o,ts:i}={}){let s=Sa.has(n),d=i??(s?Ca():tr()),c={dfid:e.dfid,mid:e.mid,uuid:s?e.uuid:"-",appid:xa,clientver:ya,clienttime:String(d),userid:String(t.userid||""),token:t.token||""};s||(c.from="client"),n==="/task/submit"&&(c.vip_user_type="0",c.support_more_count="1"),s&&(c.srcappid=wa,c.framework="hp",c.appver="1069",c.target_ver="2"),Object.assign(c,r);let l=o==null?"":JSON.stringify(o);c.signature=s?Ea(c,l):Aa(c,l);let u=new URLSearchParams;for(let p of Object.keys(c))u.append(p,String(c[p]));let g={"User-Agent":$a.has(n)?va:ka,"kg-rc":"1"};l&&(g["Content-Type"]="application/json; charset=utf-8");let f=await fetch(`${ma}${ba}${n}?${u.toString()}`,{method:l?"POST":"GET",headers:g,...l?{body:l}:{}}),w=await f.text(),x;try{x=JSON.parse(w)}catch{x={status:0,error:`\u975E JSON \u54CD\u5E94\uFF08HTTP ${f.status}\uFF09: ${w.slice(0,120)}`}}return{httpStatus:f.status,...x}}function ne(t,e){return F(t,e,"/task/info",{params:{taskid:String(pt),source:"5"}})}function ge(t,e,n=pe){return F(t,e,"/gift/detail",{params:{gift_id:String(n)}})}function gt(t,e,n){let r=tr();return F(t,e,"/task/submit",{ts:r,params:{source:"5",clienttime:String(r)},body:{taskid:pt,show_coins:Math.floor(n)||0,show_miles:0,user_label:Na,is_vip:0,extra:{},framework:"hp",appver:1069,ticket:L(`${t.userid||""}${pt}${r}${qt}`)}})}function ht(t,e,n,r=pe){return F(t,e,"/gift/excharge",{params:{source:"71",appver:"1070"},body:{gift_id:r,coins:Math.floor(n)||0,ad_claim:1,taskid:pt}})}function he(t){let e=t?.data||{},n=e.state||{},r=e.profile||{},o=Array.isArray(n.awards)?n.awards:[],i=Number(t?.errcode||t?.error_code||0),s=Number(n.done_count??0),d=Number(n.max_done_count??r.max_done_count??5)||5,c=Number(o[0]?.coins??1e3)||1e3,u=(o[d-1]||{}).extra_gift||{},g=s===0&&o.length===0&&Object.keys(n).length===0;return{ok:t?.status===1&&!i,errcode:i,error:t?.error||"",eligible:!g&&i!==11005,done:s,max:d,unitCoins:c,giftId:Number(u.gift_id||pe),exchangeStatus:Number(u.exchange_status||0),orderNo:String(u.exchange_order_no||""),todayExchangeCount:Number(u.today_exchange_count||0)}}function me(t){let e=t?.data||{},n=Number(t?.errcode||t?.error_code||0);return{ok:t?.status===1&&!n,errcode:n,error:t?.error||"",coins:Math.floor(Number(e.coins||0)),name:String(e.name||""),canExchange:e.can_excharge!==!1,weekExceeded:e.week_limit_exceeded===!0,dayLimitHit:e.day_user_limit_hit===!0,userLimitHit:e.user_limit_hit===!0,intervalExceeded:e.exchange_interval_exceeded===!0}}function mt(t){let e=Number(t?.errcode||t?.error_code||0),n=t?.data?.awards||{};return{ok:t?.status===1&&!e,errcode:e,error:t?.error||"",coins:Math.floor(Number(n.coins||0))||0}}function bt(t){let e=Number(t?.errcode||t?.error_code||0);return t?.status===1&&!e?{ok:!0,alreadyClaimed:!1,orderNo:String(t?.data?.order_no||""),message:""}:e===61016?{ok:!1,alreadyClaimed:!0,orderNo:"",message:"\u4ECA\u5929\u7684\u8C6A\u534E VIP \u5DF2\u7ECF\u9886\u53D6\u8FC7\u4E86"}:{ok:!1,alreadyClaimed:!1,orderNo:"",message:`\u5151\u6362\u5931\u8D25${e?`\uFF08${e}\uFF09`:""}${t?.error?`\uFF1A${t.error}`:""}`}}function _e(t){return t.dayLimitHit?"\u4ECA\u65E5\u5DF2\u8FBE\u5151\u6362\u4E0A\u9650":t.weekExceeded?"\u672C\u5468\u5DF2\u5151\u6362\u8FC7\uFF08\u6BCF\u5468\u4E00\u5237\u65B0\uFF09":t.userLimitHit?"\u5DF2\u8FBE\u8D26\u53F7\u5151\u6362\u4E0A\u9650":t.intervalExceeded?"\u672A\u5230\u5151\u6362\u95F4\u9694":"\u4E0D\u6EE1\u8DB3\u5151\u6362\u6761\u4EF6"}var ma,ba,xa,ya,wa,pt,pe,qt,ka,va,Sa,$a,Na,je=H(()=>{fe();Ce();ma="https://gateway.kugou.com",ba="/mstc/musicsymbol/v1",xa="1005",ya="20909",wa="2919",pt=2238,pe=3518,qt="t6us8yan^mEtWj7P",ka="Android16-AndroidPhone-20909-130-0-HippyWebFragment#661004247/958959317/528178838/350369493/939954335-mobileCallProtocol-wifi",va="Android16-AndroidPhone-20909-130-0-HippyWebFragment#661004247/958959317/528178838/350369493/939954335-MusicalNoteProtocol-wifi",Sa=new Set(["/system/infos","/task/sign_state","/system/extra_tasks","/task/info","/gift/excharge","/user/info","/lottery/info"]),$a=new Set(["/task/submit","/task/signon","/task/flip","/lottery/exchange"]),Na={val1:0,val2:1,val3:0,val4:0,val5:0,val6:131072,val7:0,val8:0,val9:0,val10:0,val11:0,val12:0,val13:0,val14:0,val15:0,val16:0,val17:0,val18:0,val19:0,val20:0,val21:1795103972,val22:0,val23:1024,val24:0,val25:524482,val26:1073741824,val27:0,val28:16,val29:0,val30:328,val31:917504,val32:128,val33:44056576,val34:19136524,val35:8704,val36:553648128,val37:2232352,val38:1024,val39:196608,val40:130,val41:0,val42:0,val43:37748736,val44:0,val45:805441536,val46:1024,val47:0,val48:536870912,val49:393216};a(er,"hexToDec");a(j,"deriveDevice");a(tr,"androidTime");a(Ca,"webTime");a(Ea,"signWeb");a(Aa,"signAndroid");a(F,"request");a(ne,"svipTaskInfo");a(ge,"svipGiftDetail");a(gt,"svipSubmit");a(ht,"svipExchange");a(he,"parseTaskInfo");a(me,"parseGiftDetail");a(mt,"parseSubmit");a(bt,"parseExchange");a(_e,"limitText")});var dn={};Kt(dn,{loginPage:()=>Ja,statusPage:()=>ja});function kt(t){let e=String(t??"").trim();return e?`<span class="pill ${qa[e]||"bad"}">${P(e)}</span>`:'<span class="dash">\u2014</span>'}function Rr(t,e){let n=Number(t)||0,r=Number(e)||0;return`<span class="prog"><span class="track"><i style="width:${r>0?Math.min(100,Math.round(n/r*100)):0}%"></i></span><span class="prog-text">${n}/${r}</span></span>`}function J(t){return(Number(t)||0).toLocaleString("en-US")}function ja({conceptState:t,stdState:e,conceptAccounts:n,stdAccounts:r,stdFallback:o=!1,coinRows:i=[],coinState:s=null}){let d=(t?.results||[]).map(v=>`<tr>
        <td class="mono">${P(v.nickname)}</td>
        <td>${kt(v.status)}</td>
        <td class="mono">${P(v.listen)}</td>
        <td class="mono">${P(v.vipClaim)}</td>
        <td class="mono dim">${P(v.vipExpiry)}</td>
      </tr>`).join(""),c=(e?.results||[]).map(v=>`<tr>
        <td class="mono">${P(v.nickname)}</td>
        <td>${kt(v.status)}</td>
        <td>${Rr(v.done??0,v.max??5)}</td>
        <td class="mono gain">${v.coins?`+${J(v.coins)}`:'<span class="dash">\u2014</span>'}</td>
        <td class="mono-sm">${P(v.orderNo||"\u2014")}</td>
        <td class="mono-sm dim">${P(v.error||"\u2014")}</td>
      </tr>`).join(""),l=n.length===0,u=r.length===0,g=o?"concept":"std",f=n.map(v=>`<tr data-id="${P(v.id)}">
        <td class="mono">${P(v.nickname)}</td>
        <td class="mono dim">${P(v.vipExpiry||"\u2014")}</td>
        <td>${kt(v.lastStatus)}</td>
        <td class="mono-sm dim">${v.addedAt?P(Lr(v.addedAt)):"\u2014"}</td>
        <td class="ta-r">
          <button class="btn danger sm" data-del="${P(v.id)}" data-kind="concept" data-name="${P(v.nickname)}">\u5220\u9664</button>
        </td>
      </tr>`).join(""),w=r.map(v=>`<tr data-id="${P(v.id)}">
        <td class="mono">${P(v.nickname)}</td>
        <td class="mono">${P(v.svipProgress||"\u2014")}</td>
        <td>${kt(v.lastStatus)}</td>
        <td class="mono-sm">${P(v.svipOrder||"\u2014")}</td>
        <td class="mono-sm dim">${v.addedAt?P(Lr(v.addedAt)):"\u2014"}</td>
        <td class="ta-r">
          <button class="btn danger sm" data-del="${P(v.id)}" data-kind="${g}" data-name="${P(v.nickname)}">\u5220\u9664</button>
        </td>
      </tr>`).join(""),x=(i||[]).map(v=>`<tr>
        <td class="mono">${P(v.nickname)}</td>
        <td class="mono gain">${v.coins?`+${J(v.coins)}`:'<span class="dash">\u2014</span>'}</td>
        <td class="mono">${v.balance==null?'<span class="dash">\u2014</span>':J(v.balance)}<span class="unit">\u2248${((Number(v.balance)||0)/1e4).toFixed(2)} \u5143</span></td>
        <td>${Rr(v.days||0,2)}</td>
        <td><span class="chip">\u5B9D\u7BB1 ${J(v.chest||0)}</span><span class="chip">\u9910\u8865 ${J(v.meals||0)}</span></td>
        <td class="mono-sm dim">${P(v.order||"\u2014")}</td>
      </tr>`).join(""),p=(i||[]).reduce((v,G)=>v+(G.coins||0),0),m=(i||[]).reduce((v,G)=>v+(G.balance||0),0),y=(i||[]).reduce((v,G)=>v+(G.days||0),0),h=Math.max(2,(i||[]).length*2),k=(i||[]).reduce((v,G)=>v+(G.chest||0),0),$=(i||[]).reduce((v,G)=>v+(G.meals||0),0),S=Math.min(100,Math.round(p/2e4*100)),C=Math.min(100,Math.round(m/1e4*100)),A=Math.min(100,Math.round(y/h*100)),B=e?.summary?.claimed??0,le=e?.summary?.success??0,ve=e?.summary?.fail??0,ct=e?.summary?.total??0;return`<!DOCTYPE html>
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

  ${l&&u?`<div class="notice">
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
      <div class="bar"><i style="width:${l?0:100}%"></i></div>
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
      <div class="v">${J(p)}<small>\u5E01</small></div>
      <div class="bar"><i style="width:${S}%"></i></div>
    </div>

    <div class="stat amber">
      <div class="k">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 10h16M7 10V7a5 5 0 0 1 10 0v3"/><rect x="4" y="10" width="16" height="10" rx="2"/></svg>
        \u91D1\u5E01\u4F59\u989D
      </div>
      <div class="v">${J(m)}<small>\u2248${(m/1e4).toFixed(2)} \u5143</small></div>
      <div class="bar"><i style="width:${C}%"></i></div>
    </div>

    <div class="stat cyan">
      <div class="k">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="M9 15l2 2 4-4"/></svg>
        \u4ECA\u65E5\u8C6A\u534E VIP
      </div>
      <div class="v">${y}<small>/ ${h} \u5929</small></div>
      <div class="bar"><i style="width:${A}%"></i></div>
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
             <span>\u65E5\u671F <b>${P(s?.date||"\u2014")}</b></span>
             <span>\u4ECA\u65E5\u6536\u76CA <b class="gain">+${J(p)}</b></span>
             <span>\u8D26\u6237\u4F59\u989D <b>${J(m)}</b></span>
             <span>\u2248 <b>${(m/1e4).toFixed(2)}</b> \u5143</span>
             <span>\u4ECA\u65E5\u5151\u6362 <b>${y}/${h}</b> \u5929</span>
             <span>\u5B9D\u7BB1 <b>${J(k)}</b> \xB7 \u9910\u8865 <b>${J($)}</b></span>
           </div>
           <div class="table-wrap">
             <table>
               <thead>
                 <tr><th>\u8D26\u53F7</th><th>\u4ECA\u65E5\u6536\u76CA</th><th>\u4F59\u989D</th><th>\u4ECA\u65E5\u5151\u6362</th><th>\u5B9D\u7BB1 / \u9910\u8865</th><th>\u6700\u8FD1\u8BA2\u5355</th></tr>
               </thead>
               <tbody>${x}</tbody>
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
             <span>\u65E5\u671F <b>${P(e.date)}</b></span>
             <span>\u5DF2\u9886\u53D6 <b class="gain">${B}</b></span>
             <span>\u5DF2\u9886\u8FC7 <b style="color:#93c5fd">${Math.max(0,le-B)}</b></span>
             <span>\u5931\u8D25 <b style="color:#fda4af">${ve}</b></span>
             <span>\u8D26\u53F7\u6570 <b>${ct}</b></span>
           </div>
           <div class="table-wrap">
             <table>
               <thead>
                 <tr><th>\u8D26\u53F7</th><th>\u72B6\u6001</th><th>\u4ECA\u65E5\u8FDB\u5EA6</th><th>\u672C\u6B21\u91D1\u5E01</th><th>\u8BA2\u5355\u53F7</th><th>\u8BF4\u660E</th></tr>
               </thead>
               <tbody>${c}</tbody>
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
             <span>\u65E5\u671F <b>${P(t.date)}</b></span>
             <span>\u6210\u529F <b class="gain">${t.summary?.success??0}</b></span>
             <span>\u5931\u8D25 <b style="color:#fda4af">${t.summary?.fail??0}</b></span>
             <span>\u8D26\u53F7\u6570 <b>${t.summary?.total??0}</b></span>
           </div>
           <div class="table-wrap">
             <table>
               <thead>
                 <tr><th>\u8D26\u53F7</th><th>\u72B6\u6001</th><th>\u542C\u6B4C\u9886\u53D6</th><th>\u5E7F\u544A\u9886\u53D6</th><th>VIP \u5230\u671F</th></tr>
               </thead>
               <tbody>${d}</tbody>
             </table>
           </div>`:'<div class="empty">\u6682\u65E0\u8BB0\u5F55\uFF0C\u7B49\u5F85\u9996\u6B21\u5B9A\u65F6\u6267\u884C\u6216\u624B\u52A8\u89E6\u53D1\u3002</div>'}

    <div class="subhead">\u8D26\u53F7 \xB7 ${n.length} \u4E2A</div>
    ${l?'<div class="empty">\u6682\u65E0\u8D26\u53F7\uFF0C<a href="/login">\u7528\u6982\u5FF5\u7248 APP \u626B\u7801</a>\u6DFB\u52A0\u3002</div>':`<div class="table-wrap">
             <table>
               <thead>
                 <tr><th>\u6635\u79F0</th><th>VIP \u5230\u671F</th><th>\u4E0A\u6B21\u72B6\u6001</th><th>\u6DFB\u52A0\u65F6\u95F4</th><th class="ta-r">\u64CD\u4F5C</th></tr>
               </thead>
               <tbody>${f}</tbody>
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
      <button class="btn primary" data-run="concept" ${l?"disabled":""}>\u7ACB\u5373\u7B7E\u5230\uFF08\u6982\u5FF5\u7248\uFF09</button>
      <button class="btn orange" data-run="std" ${u&&l?"disabled":""}>\u7ACB\u5373\u9886\u53D6\uFF08\u8C6A\u534E VIP + \u91D1\u5E01\uFF09</button>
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
</html>`}function Ja(){return`<!DOCTYPE html>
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
</html>`}function P(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Lr(t){try{let e=new Date(t);if(isNaN(e.getTime()))return"\u2014";let n=a(r=>String(r).padStart(2,"0"),"p");return`${e.getFullYear()}-${n(e.getMonth()+1)}-${n(e.getDate())} ${n(e.getHours())}:${n(e.getMinutes())}`}catch{return"\u2014"}}var qa,ln=H(()=>{qa={\u6210\u529F:"ok",\u5DF2\u9886\u53D6:"ok",\u5DF2\u9886\u53D6\u8FC7:"info",\u90E8\u5206\u5931\u8D25:"warn",\u672A\u8FBE\u6807:"warn",\u8DF3\u8FC7:"warn",\u65E0\u8D44\u683C:"warn"};a(kt,"statusPill");a(Rr,"progressBar");a(J,"fmtNum");a(ja,"statusPage");a(Ja,"loginPage");a(P,"escapeHtml");a(Lr,"formatTime")});var Or=T((oc,Ur)=>{Ur.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var se=T(xe=>{var un,Ha=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];xe.getSymbolSize=a(function(e){if(!e)throw new Error('"version" cannot be null or undefined');if(e<1||e>40)throw new Error('"version" should be in range from 1 to 40');return e*4+17},"getSymbolSize");xe.getSymbolTotalCodewords=a(function(e){return Ha[e]},"getSymbolTotalCodewords");xe.getBCHDigit=function(t){let e=0;for(;t!==0;)e++,t>>>=1;return e};xe.setToSJISFunction=a(function(e){if(typeof e!="function")throw new Error('"toSJISFunc" is not a valid function.');un=e},"setToSJISFunction");xe.isKanjiModeEnabled=function(){return typeof un<"u"};xe.toSJIS=a(function(e){return un(e)},"toSJIS")});var vt=T(q=>{q.L={bit:1};q.M={bit:0};q.Q={bit:3};q.H={bit:2};function Ya(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"l":case"low":return q.L;case"m":case"medium":return q.M;case"q":case"quartile":return q.Q;case"h":case"high":return q.H;default:throw new Error("Unknown EC Level: "+t)}}a(Ya,"fromString");q.isValid=a(function(e){return e&&typeof e.bit<"u"&&e.bit>=0&&e.bit<4},"isValid");q.from=a(function(e,n){if(q.isValid(e))return e;try{return Ya(e)}catch{return n}},"from")});var Gr=T((dc,Vr)=>{function Kr(){this.buffer=[],this.length=0}a(Kr,"BitBuffer");Kr.prototype={get:a(function(t){let e=Math.floor(t/8);return(this.buffer[e]>>>7-t%8&1)===1},"get"),put:a(function(t,e){for(let n=0;n<e;n++)this.putBit((t>>>e-n-1&1)===1)},"put"),getLengthInBits:a(function(){return this.length},"getLengthInBits"),putBit:a(function(t){let e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),t&&(this.buffer[e]|=128>>>this.length%8),this.length++},"putBit")};Vr.exports=Kr});var Fr=T((uc,zr)=>{function Ze(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}a(Ze,"BitMatrix");Ze.prototype.set=function(t,e,n,r){let o=t*this.size+e;this.data[o]=n,r&&(this.reservedBit[o]=!0)};Ze.prototype.get=function(t,e){return this.data[t*this.size+e]};Ze.prototype.xor=function(t,e,n){this.data[t*this.size+e]^=n};Ze.prototype.isReserved=function(t,e){return this.reservedBit[t*this.size+e]};zr.exports=Ze});var qr=T(St=>{var Qa=se().getSymbolSize;St.getRowColCoords=a(function(e){if(e===1)return[];let n=Math.floor(e/7)+2,r=Qa(e),o=r===145?26:Math.ceil((r-13)/(2*n-2))*2,i=[r-7];for(let s=1;s<n-1;s++)i[s]=i[s-1]-o;return i.push(6),i.reverse()},"getRowColCoords");St.getPositions=a(function(e){let n=[],r=St.getRowColCoords(e),o=r.length;for(let i=0;i<o;i++)for(let s=0;s<o;s++)i===0&&s===0||i===0&&s===o-1||i===o-1&&s===0||n.push([r[i],r[s]]);return n},"getPositions")});var Hr=T(Jr=>{var Wa=se().getSymbolSize,jr=7;Jr.getPositions=a(function(e){let n=Wa(e);return[[0,0],[n-jr,0],[0,n-jr]]},"getPositions")});var Yr=T(M=>{M.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var ye={N1:3,N2:3,N3:40,N4:10};M.isValid=a(function(e){return e!=null&&e!==""&&!isNaN(e)&&e>=0&&e<=7},"isValid");M.from=a(function(e){return M.isValid(e)?parseInt(e,10):void 0},"from");M.getPenaltyN1=a(function(e){let n=e.size,r=0,o=0,i=0,s=null,d=null;for(let c=0;c<n;c++){o=i=0,s=d=null;for(let l=0;l<n;l++){let u=e.get(c,l);u===s?o++:(o>=5&&(r+=ye.N1+(o-5)),s=u,o=1),u=e.get(l,c),u===d?i++:(i>=5&&(r+=ye.N1+(i-5)),d=u,i=1)}o>=5&&(r+=ye.N1+(o-5)),i>=5&&(r+=ye.N1+(i-5))}return r},"getPenaltyN1");M.getPenaltyN2=a(function(e){let n=e.size,r=0;for(let o=0;o<n-1;o++)for(let i=0;i<n-1;i++){let s=e.get(o,i)+e.get(o,i+1)+e.get(o+1,i)+e.get(o+1,i+1);(s===4||s===0)&&r++}return r*ye.N2},"getPenaltyN2");M.getPenaltyN3=a(function(e){let n=e.size,r=0,o=0,i=0;for(let s=0;s<n;s++){o=i=0;for(let d=0;d<n;d++)o=o<<1&2047|e.get(s,d),d>=10&&(o===1488||o===93)&&r++,i=i<<1&2047|e.get(d,s),d>=10&&(i===1488||i===93)&&r++}return r*ye.N3},"getPenaltyN3");M.getPenaltyN4=a(function(e){let n=0,r=e.data.length;for(let i=0;i<r;i++)n+=e.data[i];return Math.abs(Math.ceil(n*100/r/5)-10)*ye.N4},"getPenaltyN4");function Xa(t,e,n){switch(t){case M.Patterns.PATTERN000:return(e+n)%2===0;case M.Patterns.PATTERN001:return e%2===0;case M.Patterns.PATTERN010:return n%3===0;case M.Patterns.PATTERN011:return(e+n)%3===0;case M.Patterns.PATTERN100:return(Math.floor(e/2)+Math.floor(n/3))%2===0;case M.Patterns.PATTERN101:return e*n%2+e*n%3===0;case M.Patterns.PATTERN110:return(e*n%2+e*n%3)%2===0;case M.Patterns.PATTERN111:return(e*n%3+(e+n)%2)%2===0;default:throw new Error("bad maskPattern:"+t)}}a(Xa,"getMaskAt");M.applyMask=a(function(e,n){let r=n.size;for(let o=0;o<r;o++)for(let i=0;i<r;i++)n.isReserved(i,o)||n.xor(i,o,Xa(e,i,o))},"applyMask");M.getBestMask=a(function(e,n){let r=Object.keys(M.Patterns).length,o=0,i=1/0;for(let s=0;s<r;s++){n(s),M.applyMask(s,e);let d=M.getPenaltyN1(e)+M.getPenaltyN2(e)+M.getPenaltyN3(e)+M.getPenaltyN4(e);M.applyMask(s,e),d<i&&(i=d,o=s)}return o},"getBestMask")});var pn=T(fn=>{var ie=vt(),$t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],Nt=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];fn.getBlocksCount=a(function(e,n){switch(n){case ie.L:return $t[(e-1)*4+0];case ie.M:return $t[(e-1)*4+1];case ie.Q:return $t[(e-1)*4+2];case ie.H:return $t[(e-1)*4+3];default:return}},"getBlocksCount");fn.getTotalCodewordsCount=a(function(e,n){switch(n){case ie.L:return Nt[(e-1)*4+0];case ie.M:return Nt[(e-1)*4+1];case ie.Q:return Nt[(e-1)*4+2];case ie.H:return Nt[(e-1)*4+3];default:return}},"getTotalCodewordsCount")});var Qr=T(Et=>{var et=new Uint8Array(512),Ct=new Uint8Array(256);a(function(){let e=1;for(let n=0;n<255;n++)et[n]=e,Ct[e]=n,e<<=1,e&256&&(e^=285);for(let n=255;n<512;n++)et[n]=et[n-255]},"initTables")();Et.log=a(function(e){if(e<1)throw new Error("log("+e+")");return Ct[e]},"log");Et.exp=a(function(e){return et[e]},"exp");Et.mul=a(function(e,n){return e===0||n===0?0:et[Ct[e]+Ct[n]]},"mul")});var Wr=T(tt=>{var gn=Qr();tt.mul=a(function(e,n){let r=new Uint8Array(e.length+n.length-1);for(let o=0;o<e.length;o++)for(let i=0;i<n.length;i++)r[o+i]^=gn.mul(e[o],n[i]);return r},"mul");tt.mod=a(function(e,n){let r=new Uint8Array(e);for(;r.length-n.length>=0;){let o=r[0];for(let s=0;s<n.length;s++)r[s]^=gn.mul(n[s],o);let i=0;for(;i<r.length&&r[i]===0;)i++;r=r.slice(i)}return r},"mod");tt.generateECPolynomial=a(function(e){let n=new Uint8Array([1]);for(let r=0;r<e;r++)n=tt.mul(n,new Uint8Array([1,gn.exp(r)]));return n},"generateECPolynomial")});var eo=T((Nc,Zr)=>{var Xr=Wr();function hn(t){this.genPoly=void 0,this.degree=t,this.degree&&this.initialize(this.degree)}a(hn,"ReedSolomonEncoder");hn.prototype.initialize=a(function(e){this.degree=e,this.genPoly=Xr.generateECPolynomial(this.degree)},"initialize");hn.prototype.encode=a(function(e){if(!this.genPoly)throw new Error("Encoder not initialized");let n=new Uint8Array(e.length+this.degree);n.set(e);let r=Xr.mod(n,this.genPoly),o=this.degree-r.length;if(o>0){let i=new Uint8Array(this.degree);return i.set(r,o),i}return r},"encode");Zr.exports=hn});var mn=T(to=>{to.isValid=a(function(e){return!isNaN(e)&&e>=1&&e<=40},"isValid")});var bn=T(X=>{var no="[0-9]+",Za="[A-Z $%*+\\-./:]+",nt="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";nt=nt.replace(/u/g,"\\u");var es="(?:(?![A-Z0-9 $%*+\\-./:]|"+nt+`)(?:.|[\r
]))+`;X.KANJI=new RegExp(nt,"g");X.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");X.BYTE=new RegExp(es,"g");X.NUMERIC=new RegExp(no,"g");X.ALPHANUMERIC=new RegExp(Za,"g");var ts=new RegExp("^"+nt+"$"),ns=new RegExp("^"+no+"$"),rs=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");X.testKanji=a(function(e){return ts.test(e)},"testKanji");X.testNumeric=a(function(e){return ns.test(e)},"testNumeric");X.testAlphanumeric=a(function(e){return rs.test(e)},"testAlphanumeric")});var ce=T(U=>{var os=mn(),xn=bn();U.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};U.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};U.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};U.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};U.MIXED={bit:-1};U.getCharCountIndicator=a(function(e,n){if(!e.ccBits)throw new Error("Invalid mode: "+e);if(!os.isValid(n))throw new Error("Invalid version: "+n);return n>=1&&n<10?e.ccBits[0]:n<27?e.ccBits[1]:e.ccBits[2]},"getCharCountIndicator");U.getBestModeForData=a(function(e){return xn.testNumeric(e)?U.NUMERIC:xn.testAlphanumeric(e)?U.ALPHANUMERIC:xn.testKanji(e)?U.KANJI:U.BYTE},"getBestModeForData");U.toString=a(function(e){if(e&&e.id)return e.id;throw new Error("Invalid mode")},"toString");U.isValid=a(function(e){return e&&e.bit&&e.ccBits},"isValid");function as(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"numeric":return U.NUMERIC;case"alphanumeric":return U.ALPHANUMERIC;case"kanji":return U.KANJI;case"byte":return U.BYTE;default:throw new Error("Unknown mode: "+t)}}a(as,"fromString");U.from=a(function(e,n){if(U.isValid(e))return e;try{return as(e)}catch{return n}},"from")});var io=T(we=>{var At=se(),ss=pn(),ro=vt(),de=ce(),yn=mn(),ao=7973,oo=At.getBCHDigit(ao);function is(t,e,n){for(let r=1;r<=40;r++)if(e<=we.getCapacity(r,n,t))return r}a(is,"getBestVersionForDataLength");function so(t,e){return de.getCharCountIndicator(t,e)+4}a(so,"getReservedBitsCount");function cs(t,e){let n=0;return t.forEach(function(r){let o=so(r.mode,e);n+=o+r.getBitsLength()}),n}a(cs,"getTotalBitsFromDataArray");function ds(t,e){for(let n=1;n<=40;n++)if(cs(t,n)<=we.getCapacity(n,e,de.MIXED))return n}a(ds,"getBestVersionForMixedData");we.from=a(function(e,n){return yn.isValid(e)?parseInt(e,10):n},"from");we.getCapacity=a(function(e,n,r){if(!yn.isValid(e))throw new Error("Invalid QR Code version");typeof r>"u"&&(r=de.BYTE);let o=At.getSymbolTotalCodewords(e),i=ss.getTotalCodewordsCount(e,n),s=(o-i)*8;if(r===de.MIXED)return s;let d=s-so(r,e);switch(r){case de.NUMERIC:return Math.floor(d/10*3);case de.ALPHANUMERIC:return Math.floor(d/11*2);case de.KANJI:return Math.floor(d/13);case de.BYTE:default:return Math.floor(d/8)}},"getCapacity");we.getBestVersionForData=a(function(e,n){let r,o=ro.from(n,ro.M);if(Array.isArray(e)){if(e.length>1)return ds(e,o);if(e.length===0)return 1;r=e[0]}else r=e;return is(r.mode,r.getLength(),o)},"getBestVersionForData");we.getEncodedBits=a(function(e){if(!yn.isValid(e)||e<7)throw new Error("Invalid QR Code version");let n=e<<12;for(;At.getBCHDigit(n)-oo>=0;)n^=ao<<At.getBCHDigit(n)-oo;return e<<12|n},"getEncodedBits")});var fo=T(uo=>{var wn=se(),lo=1335,ls=21522,co=wn.getBCHDigit(lo);uo.getEncodedBits=a(function(e,n){let r=e.bit<<3|n,o=r<<10;for(;wn.getBCHDigit(o)-co>=0;)o^=lo<<wn.getBCHDigit(o)-co;return(r<<10|o)^ls},"getEncodedBits")});var go=T((Lc,po)=>{var us=ce();function De(t){this.mode=us.NUMERIC,this.data=t.toString()}a(De,"NumericData");De.getBitsLength=a(function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)},"getBitsLength");De.prototype.getLength=a(function(){return this.data.length},"getLength");De.prototype.getBitsLength=a(function(){return De.getBitsLength(this.data.length)},"getBitsLength");De.prototype.write=a(function(e){let n,r,o;for(n=0;n+3<=this.data.length;n+=3)r=this.data.substr(n,3),o=parseInt(r,10),e.put(o,10);let i=this.data.length-n;i>0&&(r=this.data.substr(n),o=parseInt(r,10),e.put(o,i*3+1))},"write");po.exports=De});var mo=T((Oc,ho)=>{var fs=ce(),kn=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function Be(t){this.mode=fs.ALPHANUMERIC,this.data=t}a(Be,"AlphanumericData");Be.getBitsLength=a(function(e){return 11*Math.floor(e/2)+6*(e%2)},"getBitsLength");Be.prototype.getLength=a(function(){return this.data.length},"getLength");Be.prototype.getBitsLength=a(function(){return Be.getBitsLength(this.data.length)},"getBitsLength");Be.prototype.write=a(function(e){let n;for(n=0;n+2<=this.data.length;n+=2){let r=kn.indexOf(this.data[n])*45;r+=kn.indexOf(this.data[n+1]),e.put(r,11)}this.data.length%2&&e.put(kn.indexOf(this.data[n]),6)},"write");ho.exports=Be});var xo=T((Vc,bo)=>{var ps=ce();function Re(t){this.mode=ps.BYTE,typeof t=="string"?this.data=new TextEncoder().encode(t):this.data=new Uint8Array(t)}a(Re,"ByteData");Re.getBitsLength=a(function(e){return e*8},"getBitsLength");Re.prototype.getLength=a(function(){return this.data.length},"getLength");Re.prototype.getBitsLength=a(function(){return Re.getBitsLength(this.data.length)},"getBitsLength");Re.prototype.write=function(t){for(let e=0,n=this.data.length;e<n;e++)t.put(this.data[e],8)};bo.exports=Re});var wo=T((zc,yo)=>{var gs=ce(),hs=se();function Le(t){this.mode=gs.KANJI,this.data=t}a(Le,"KanjiData");Le.getBitsLength=a(function(e){return e*13},"getBitsLength");Le.prototype.getLength=a(function(){return this.data.length},"getLength");Le.prototype.getBitsLength=a(function(){return Le.getBitsLength(this.data.length)},"getBitsLength");Le.prototype.write=function(t){let e;for(e=0;e<this.data.length;e++){let n=hs.toSJIS(this.data[e]);if(n>=33088&&n<=40956)n-=33088;else if(n>=57408&&n<=60351)n-=49472;else throw new Error("Invalid SJIS character: "+this.data[e]+`
Make sure your charset is UTF-8`);n=(n>>>8&255)*192+(n&255),t.put(n,13)}};yo.exports=Le});var ko=T((qc,vn)=>{"use strict";var rt={single_source_shortest_paths:a(function(t,e,n){var r={},o={};o[e]=0;var i=rt.PriorityQueue.make();i.push(e,0);for(var s,d,c,l,u,g,f,w,x;!i.empty();){s=i.pop(),d=s.value,l=s.cost,u=t[d]||{};for(c in u)u.hasOwnProperty(c)&&(g=u[c],f=l+g,w=o[c],x=typeof o[c]>"u",(x||w>f)&&(o[c]=f,i.push(c,f),r[c]=d))}if(typeof n<"u"&&typeof o[n]>"u"){var p=["Could not find a path from ",e," to ",n,"."].join("");throw new Error(p)}return r},"single_source_shortest_paths"),extract_shortest_path_from_predecessor_list:a(function(t,e){for(var n=[],r=e,o;r;)n.push(r),o=t[r],r=t[r];return n.reverse(),n},"extract_shortest_path_from_predecessor_list"),find_path:a(function(t,e,n){var r=rt.single_source_shortest_paths(t,e,n);return rt.extract_shortest_path_from_predecessor_list(r,n)},"find_path"),PriorityQueue:{make:a(function(t){var e=rt.PriorityQueue,n={},r;t=t||{};for(r in e)e.hasOwnProperty(r)&&(n[r]=e[r]);return n.queue=[],n.sorter=t.sorter||e.default_sorter,n},"make"),default_sorter:a(function(t,e){return t.cost-e.cost},"default_sorter"),push:a(function(t,e){var n={value:t,cost:e};this.queue.push(n),this.queue.sort(this.sorter)},"push"),pop:a(function(){return this.queue.shift()},"pop"),empty:a(function(){return this.queue.length===0},"empty")}};typeof vn<"u"&&(vn.exports=rt)});var _o=T(Ue=>{var _=ce(),$o=go(),No=mo(),Co=xo(),Eo=wo(),ot=bn(),_t=se(),ms=ko();function vo(t){return unescape(encodeURIComponent(t)).length}a(vo,"getStringByteLength");function at(t,e,n){let r=[],o;for(;(o=t.exec(n))!==null;)r.push({data:o[0],index:o.index,mode:e,length:o[0].length});return r}a(at,"getSegments");function Ao(t){let e=at(ot.NUMERIC,_.NUMERIC,t),n=at(ot.ALPHANUMERIC,_.ALPHANUMERIC,t),r,o;return _t.isKanjiModeEnabled()?(r=at(ot.BYTE,_.BYTE,t),o=at(ot.KANJI,_.KANJI,t)):(r=at(ot.BYTE_KANJI,_.BYTE,t),o=[]),e.concat(n,r,o).sort(function(s,d){return s.index-d.index}).map(function(s){return{data:s.data,mode:s.mode,length:s.length}})}a(Ao,"getSegmentsFromString");function Sn(t,e){switch(e){case _.NUMERIC:return $o.getBitsLength(t);case _.ALPHANUMERIC:return No.getBitsLength(t);case _.KANJI:return Eo.getBitsLength(t);case _.BYTE:return Co.getBitsLength(t)}}a(Sn,"getSegmentBitsLength");function bs(t){return t.reduce(function(e,n){let r=e.length-1>=0?e[e.length-1]:null;return r&&r.mode===n.mode?(e[e.length-1].data+=n.data,e):(e.push(n),e)},[])}a(bs,"mergeSegments");function xs(t){let e=[];for(let n=0;n<t.length;n++){let r=t[n];switch(r.mode){case _.NUMERIC:e.push([r,{data:r.data,mode:_.ALPHANUMERIC,length:r.length},{data:r.data,mode:_.BYTE,length:r.length}]);break;case _.ALPHANUMERIC:e.push([r,{data:r.data,mode:_.BYTE,length:r.length}]);break;case _.KANJI:e.push([r,{data:r.data,mode:_.BYTE,length:vo(r.data)}]);break;case _.BYTE:e.push([{data:r.data,mode:_.BYTE,length:vo(r.data)}])}}return e}a(xs,"buildNodes");function ys(t,e){let n={},r={start:{}},o=["start"];for(let i=0;i<t.length;i++){let s=t[i],d=[];for(let c=0;c<s.length;c++){let l=s[c],u=""+i+c;d.push(u),n[u]={node:l,lastCount:0},r[u]={};for(let g=0;g<o.length;g++){let f=o[g];n[f]&&n[f].node.mode===l.mode?(r[f][u]=Sn(n[f].lastCount+l.length,l.mode)-Sn(n[f].lastCount,l.mode),n[f].lastCount+=l.length):(n[f]&&(n[f].lastCount=l.length),r[f][u]=Sn(l.length,l.mode)+4+_.getCharCountIndicator(l.mode,e))}}o=d}for(let i=0;i<o.length;i++)r[o[i]].end=0;return{map:r,table:n}}a(ys,"buildGraph");function So(t,e){let n,r=_.getBestModeForData(t);if(n=_.from(e,r),n!==_.BYTE&&n.bit<r.bit)throw new Error('"'+t+'" cannot be encoded with mode '+_.toString(n)+`.
 Suggested mode is: `+_.toString(r));switch(n===_.KANJI&&!_t.isKanjiModeEnabled()&&(n=_.BYTE),n){case _.NUMERIC:return new $o(t);case _.ALPHANUMERIC:return new No(t);case _.KANJI:return new Eo(t);case _.BYTE:return new Co(t)}}a(So,"buildSingleSegment");Ue.fromArray=a(function(e){return e.reduce(function(n,r){return typeof r=="string"?n.push(So(r,null)):r.data&&n.push(So(r.data,r.mode)),n},[])},"fromArray");Ue.fromString=a(function(e,n){let r=Ao(e,_t.isKanjiModeEnabled()),o=xs(r),i=ys(o,n),s=ms.find_path(i.map,"start","end"),d=[];for(let c=1;c<s.length-1;c++)d.push(i.table[s[c]].node);return Ue.fromArray(bs(d))},"fromString");Ue.rawSplit=a(function(e){return Ue.fromArray(Ao(e,_t.isKanjiModeEnabled()))},"rawSplit")});var Io=T(To=>{var It=se(),$n=vt(),ws=Gr(),ks=Fr(),vs=qr(),Ss=Hr(),En=Yr(),An=pn(),$s=eo(),Tt=io(),Ns=fo(),Cs=ce(),Nn=_o();function Es(t,e){let n=t.size,r=Ss.getPositions(e);for(let o=0;o<r.length;o++){let i=r[o][0],s=r[o][1];for(let d=-1;d<=7;d++)if(!(i+d<=-1||n<=i+d))for(let c=-1;c<=7;c++)s+c<=-1||n<=s+c||(d>=0&&d<=6&&(c===0||c===6)||c>=0&&c<=6&&(d===0||d===6)||d>=2&&d<=4&&c>=2&&c<=4?t.set(i+d,s+c,!0,!0):t.set(i+d,s+c,!1,!0))}}a(Es,"setupFinderPattern");function As(t){let e=t.size;for(let n=8;n<e-8;n++){let r=n%2===0;t.set(n,6,r,!0),t.set(6,n,r,!0)}}a(As,"setupTimingPattern");function _s(t,e){let n=vs.getPositions(e);for(let r=0;r<n.length;r++){let o=n[r][0],i=n[r][1];for(let s=-2;s<=2;s++)for(let d=-2;d<=2;d++)s===-2||s===2||d===-2||d===2||s===0&&d===0?t.set(o+s,i+d,!0,!0):t.set(o+s,i+d,!1,!0)}}a(_s,"setupAlignmentPattern");function Ts(t,e){let n=t.size,r=Tt.getEncodedBits(e),o,i,s;for(let d=0;d<18;d++)o=Math.floor(d/3),i=d%3+n-8-3,s=(r>>d&1)===1,t.set(o,i,s,!0),t.set(i,o,s,!0)}a(Ts,"setupVersionInfo");function Cn(t,e,n){let r=t.size,o=Ns.getEncodedBits(e,n),i,s;for(i=0;i<15;i++)s=(o>>i&1)===1,i<6?t.set(i,8,s,!0):i<8?t.set(i+1,8,s,!0):t.set(r-15+i,8,s,!0),i<8?t.set(8,r-i-1,s,!0):i<9?t.set(8,15-i-1+1,s,!0):t.set(8,15-i-1,s,!0);t.set(r-8,8,1,!0)}a(Cn,"setupFormatInfo");function Is(t,e){let n=t.size,r=-1,o=n-1,i=7,s=0;for(let d=n-1;d>0;d-=2)for(d===6&&d--;;){for(let c=0;c<2;c++)if(!t.isReserved(o,d-c)){let l=!1;s<e.length&&(l=(e[s]>>>i&1)===1),t.set(o,d-c,l),i--,i===-1&&(s++,i=7)}if(o+=r,o<0||n<=o){o-=r,r=-r;break}}}a(Is,"setupData");function Ps(t,e,n){let r=new ws;n.forEach(function(c){r.put(c.mode.bit,4),r.put(c.getLength(),Cs.getCharCountIndicator(c.mode,t)),c.write(r)});let o=It.getSymbolTotalCodewords(t),i=An.getTotalCodewordsCount(t,e),s=(o-i)*8;for(r.getLengthInBits()+4<=s&&r.put(0,4);r.getLengthInBits()%8!==0;)r.putBit(0);let d=(s-r.getLengthInBits())/8;for(let c=0;c<d;c++)r.put(c%2?17:236,8);return Ms(r,t,e)}a(Ps,"createData");function Ms(t,e,n){let r=It.getSymbolTotalCodewords(e),o=An.getTotalCodewordsCount(e,n),i=r-o,s=An.getBlocksCount(e,n),d=r%s,c=s-d,l=Math.floor(r/s),u=Math.floor(i/s),g=u+1,f=l-u,w=new $s(f),x=0,p=new Array(s),m=new Array(s),y=0,h=new Uint8Array(t.buffer);for(let A=0;A<s;A++){let B=A<c?u:g;p[A]=h.slice(x,x+B),m[A]=w.encode(p[A]),x+=B,y=Math.max(y,B)}let k=new Uint8Array(r),$=0,S,C;for(S=0;S<y;S++)for(C=0;C<s;C++)S<p[C].length&&(k[$++]=p[C][S]);for(S=0;S<f;S++)for(C=0;C<s;C++)k[$++]=m[C][S];return k}a(Ms,"createCodewords");function Ds(t,e,n,r){let o;if(Array.isArray(t))o=Nn.fromArray(t);else if(typeof t=="string"){let l=e;if(!l){let u=Nn.rawSplit(t);l=Tt.getBestVersionForData(u,n)}o=Nn.fromString(t,l||40)}else throw new Error("Invalid data");let i=Tt.getBestVersionForData(o,n);if(!i)throw new Error("The amount of data is too big to be stored in a QR Code");if(!e)e=i;else if(e<i)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+i+`.
`);let s=Ps(e,n,o),d=It.getSymbolSize(e),c=new ks(d);return Es(c,e),As(c),_s(c,e),Cn(c,n,0),e>=7&&Ts(c,e),Is(c,s),isNaN(r)&&(r=En.getBestMask(c,Cn.bind(null,c,n))),En.applyMask(r,c),Cn(c,n,r),{modules:c,version:e,errorCorrectionLevel:n,maskPattern:r,segments:o}}a(Ds,"createSymbol");To.create=a(function(e,n){if(typeof e>"u"||e==="")throw new Error("No input text");let r=$n.M,o,i;return typeof n<"u"&&(r=$n.from(n.errorCorrectionLevel,$n.M),o=Tt.from(n.version),i=En.from(n.maskPattern),n.toSJISFunc&&It.setToSJISFunction(n.toSJISFunc)),Ds(e,o,r,i)},"create")});var _n=T(ke=>{function Po(t){if(typeof t=="number"&&(t=t.toString()),typeof t!="string")throw new Error("Color should be defined as hex string");let e=t.slice().replace("#","").split("");if(e.length<3||e.length===5||e.length>8)throw new Error("Invalid hex color: "+t);(e.length===3||e.length===4)&&(e=Array.prototype.concat.apply([],e.map(function(r){return[r,r]}))),e.length===6&&e.push("F","F");let n=parseInt(e.join(""),16);return{r:n>>24&255,g:n>>16&255,b:n>>8&255,a:n&255,hex:"#"+e.slice(0,6).join("")}}a(Po,"hex2rgba");ke.getOptions=a(function(e){e||(e={}),e.color||(e.color={});let n=typeof e.margin>"u"||e.margin===null||e.margin<0?4:e.margin,r=e.width&&e.width>=21?e.width:void 0,o=e.scale||4;return{width:r,scale:r?4:o,margin:n,color:{dark:Po(e.color.dark||"#000000ff"),light:Po(e.color.light||"#ffffffff")},type:e.type,rendererOpts:e.rendererOpts||{}}},"getOptions");ke.getScale=a(function(e,n){return n.width&&n.width>=e+n.margin*2?n.width/(e+n.margin*2):n.scale},"getScale");ke.getImageWidth=a(function(e,n){let r=ke.getScale(e,n);return Math.floor((e+n.margin*2)*r)},"getImageWidth");ke.qrToImageData=a(function(e,n,r){let o=n.modules.size,i=n.modules.data,s=ke.getScale(o,r),d=Math.floor((o+r.margin*2)*s),c=r.margin*s,l=[r.color.light,r.color.dark];for(let u=0;u<d;u++)for(let g=0;g<d;g++){let f=(u*d+g)*4,w=r.color.light;if(u>=c&&g>=c&&u<d-c&&g<d-c){let x=Math.floor((u-c)/s),p=Math.floor((g-c)/s);w=l[i[x*o+p]?1:0]}e[f++]=w.r,e[f++]=w.g,e[f++]=w.b,e[f]=w.a}},"qrToImageData")});var Mo=T(Pt=>{var Tn=_n();function Bs(t,e,n){t.clearRect(0,0,e.width,e.height),e.style||(e.style={}),e.height=n,e.width=n,e.style.height=n+"px",e.style.width=n+"px"}a(Bs,"clearCanvas");function Rs(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}a(Rs,"getCanvasElement");Pt.render=a(function(e,n,r){let o=r,i=n;typeof o>"u"&&(!n||!n.getContext)&&(o=n,n=void 0),n||(i=Rs()),o=Tn.getOptions(o);let s=Tn.getImageWidth(e.modules.size,o),d=i.getContext("2d"),c=d.createImageData(s,s);return Tn.qrToImageData(c.data,e,o),Bs(d,i,s),d.putImageData(c,0,0),i},"render");Pt.renderToDataURL=a(function(e,n,r){let o=r;typeof o>"u"&&(!n||!n.getContext)&&(o=n,n=void 0),o||(o={});let i=Pt.render(e,n,o),s=o.type||"image/png",d=o.rendererOpts||{};return i.toDataURL(s,d.quality)},"renderToDataURL")});var Ro=T(Bo=>{var Ls=_n();function Do(t,e){let n=t.a/255,r=e+'="'+t.hex+'"';return n<1?r+" "+e+'-opacity="'+n.toFixed(2).slice(1)+'"':r}a(Do,"getColorAttrib");function In(t,e,n){let r=t+e;return typeof n<"u"&&(r+=" "+n),r}a(In,"svgCmd");function Us(t,e,n){let r="",o=0,i=!1,s=0;for(let d=0;d<t.length;d++){let c=Math.floor(d%e),l=Math.floor(d/e);!c&&!i&&(i=!0),t[d]?(s++,d>0&&c>0&&t[d-1]||(r+=i?In("M",c+n,.5+l+n):In("m",o,0),o=0,i=!1),c+1<e&&t[d+1]||(r+=In("h",s),s=0)):o++}return r}a(Us,"qrToPath");Bo.render=a(function(e,n,r){let o=Ls.getOptions(n),i=e.modules.size,s=e.modules.data,d=i+o.margin*2,c=o.color.light.a?"<path "+Do(o.color.light,"fill")+' d="M0 0h'+d+"v"+d+'H0z"/>':"",l="<path "+Do(o.color.dark,"stroke")+' d="'+Us(s,i,o.margin)+'"/>',u='viewBox="0 0 '+d+" "+d+'"',f='<svg xmlns="http://www.w3.org/2000/svg" '+(o.width?'width="'+o.width+'" height="'+o.width+'" ':"")+u+' shape-rendering="crispEdges">'+c+l+`</svg>
`;return typeof r=="function"&&r(null,f),f},"render")});var Uo=T(st=>{var Os=Or(),Pn=Io(),Lo=Mo(),Ks=Ro();function Mn(t,e,n,r,o){let i=[].slice.call(arguments,1),s=i.length,d=typeof i[s-1]=="function";if(!d&&!Os())throw new Error("Callback required as last argument");if(d){if(s<2)throw new Error("Too few arguments provided");s===2?(o=n,n=e,e=r=void 0):s===3&&(e.getContext&&typeof o>"u"?(o=r,r=void 0):(o=r,r=n,n=e,e=void 0))}else{if(s<1)throw new Error("Too few arguments provided");return s===1?(n=e,e=r=void 0):s===2&&!e.getContext&&(r=n,n=e,e=void 0),new Promise(function(c,l){try{let u=Pn.create(n,r);c(t(u,e,r))}catch(u){l(u)}})}try{let c=Pn.create(n,r);o(null,t(c,e,r))}catch(c){o(c)}}a(Mn,"renderCanvas");st.create=Pn.create;st.toCanvas=Mn.bind(null,Lo.render);st.toDataURL=Mn.bind(null,Lo.renderToDataURL);st.toString=Mn.bind(null,function(t,e,n){return Ks.render(t,n)})});var Ko={};Kt(Ko,{toSvg:()=>Vs});async function Vs(t){return await Oo.default.toString(t,{type:"svg",margin:2,width:220,errorCorrectionLevel:"M"})}var Oo,Vo=H(()=>{Oo=ta(Uo());a(Vs,"toSvg")});var Go={};Kt(Go,{runSvip:()=>Js,svipQuery:()=>qs});function zs(t){let e=String(t??"");return e.length===0?"":e.length<=2?"*".repeat(e.length):e.length<=6?`${e[0]}***${e[e.length-1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}function Fs(t){let e=String(t??"");return e.length===0?"":e.length===1?`${e[0]}********`:e.length===2?`${e[0]}********${e[1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}function Dt(t){return Number(t?.errcode||t?.error_code||0)}function Mt(t){let e=Dt(t);return e===11005?"\u8BE5\u8D26\u53F7\u6682\u65E0\u8C6A\u534E VIP \u9886\u53D6\u8D44\u683C":e===11002?"\u767B\u5F55\u6001\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u626B\u7801":t?.error||""||`\u8BF7\u6C42\u5931\u8D25${e?`\uFF08${e}\uFF09`:""}`}async function qs(t){let e=j(t),n=await ne(t,e),r=he(n),o=null;return r.ok&&r.eligible&&(o=me(await ge(t,e,r.giftId))),{info:r,detail:o,errcode:Dt(n),raw:n}}async function js(t,e,n={}){let r=[],o=t.nickname?Fs(t.nickname):zs(t.userid),i=a((u,g)=>{r.push({level:u,msg:g,t:Date.now()}),e(`[\u8C6A\u534EVIP] ${o} ${g}`)},"put"),s={nickname:o,status:"\u5931\u8D25",done:0,max:5,coins:0,gift:"1\u5929\u8C6A\u534EVIP",orderNo:"",error:"",logs:r},d=!1,c=t,l=j(c);i("info","\u5F00\u59CB\u68C0\u67E5\u4ECA\u65E5\u8C6A\u534E VIP \u72B6\u6001");try{await Dn(n.warmupMinMs??1200,n.warmupMaxMs??3e3);let u=await ne(c,l),g=Dt(u);if(g===11002){i("warn","\u767B\u5F55\u6001\u5931\u6548\uFF0C\u5C1D\u8BD5\u5237\u65B0 token");try{let h=await Ae(c),k=h?.body?.data?.token;h?.body?.status===1&&k&&k!==c.token&&(c={...c,token:k},l=j(c),d=!0,i("info","token \u5DF2\u5237\u65B0"),u=await ne(c,l),g=Dt(u))}catch(h){i("warn",`token \u5237\u65B0\u5931\u8D25: ${h?.body?.msg||h?.message||h}`)}}let f=he(u);if(!f.ok){let h=Mt(u)||f.error;return i("error",h),{result:{...s,status:g===11005?"\u65E0\u8D44\u683C":"\u5931\u8D25",error:h},user:c,needRefresh:d}}if(i("info",`\u4ECA\u65E5\u8FDB\u5EA6 ${f.done}/${f.max}\uFF0C\u5355\u6863 ${f.unitCoins} \u5E01\uFF0C\u793C\u54C1 ${f.giftId}`),!f.eligible)return i("warn","\u8BE5\u8D26\u53F7\u6682\u65E0\u9886\u53D6\u8D44\u683C"),{result:{...s,status:"\u65E0\u8D44\u683C",done:f.done,max:f.max,error:"\u6682\u65E0\u9886\u53D6\u8D44\u683C"},user:c,needRefresh:d};if(f.exchangeStatus===2)return i("info","\u4ECA\u5929\u5DF2\u7ECF\u9886\u53D6\u8FC7\u8C6A\u534E VIP\uFF0C\u65E0\u9700\u91CD\u590D\u9886\u53D6"),{result:{...s,status:"\u5DF2\u9886\u53D6\u8FC7",done:f.done,max:f.max,orderNo:f.orderNo,gift:"1\u5929\u8C6A\u534EVIP"},user:c,needRefresh:d};let w=me(await ge(c,l,f.giftId));if(!w.ok){let h=Mt({errcode:w.errcode,error:w.error});return i("error",`\u793C\u54C1\u8BE6\u60C5\u67E5\u8BE2\u5931\u8D25\uFF1A${h}`),{result:{...s,status:"\u5931\u8D25",done:f.done,max:f.max,error:h},user:c,needRefresh:d}}if(w.weekExceeded||w.dayLimitHit||w.userLimitHit||w.intervalExceeded){let h=`\u5F53\u524D\u4E0D\u53EF\u9886\u53D6\uFF08${_e(w)}\uFF09`;return i("warn",h),{result:{...s,status:"\u8DF3\u8FC7",done:f.done,max:f.max,error:h},user:c,needRefresh:d}}let x=f.done,p=0;for(let h=x;h<f.max;h+=1){await Dn(n.stepMinMs??4e3,n.stepMaxMs??8e3);let k=await gt(c,l,f.unitCoins),$=mt(k);if(!$.ok||$.coins<=0){let S=`\u7B2C ${h+1} \u6863\u6267\u884C\u5931\u8D25: ${Mt({errcode:$.errcode,error:$.error})}`;return i("error",S),{result:{...s,status:"\u5931\u8D25",done:h,max:f.max,coins:p,error:S},user:c,needRefresh:d}}p+=$.coins,x+=1,i("info",`\u7B2C ${x}/${f.max} \u6863\u5B8C\u6210\uFF0C+${$.coins} \u5E01\uFF08\u672C\u8F6E\u7D2F\u8BA1 ${p}\uFF09`)}if(await Dn(n.exchangeMinMs??2500,n.exchangeMaxMs??7e3),w=me(await ge(c,l,f.giftId)),!w.ok){let h=Mt({errcode:w.errcode,error:w.error});return i("error",`\u5151\u6362\u524D\u590D\u67E5\u5931\u8D25\uFF1A${h}`),{result:{...s,status:"\u5931\u8D25",done:x,max:f.max,coins:p,error:h},user:c,needRefresh:d}}if(!w.canExchange){let h=`\u5F53\u524D\u4E0D\u53EF\u9886\u53D6\uFF08${_e(w)}\uFF09`;return i("warn",h),{result:{...s,status:"\u672A\u8FBE\u6807",done:x,max:f.max,coins:p,error:h},user:c,needRefresh:d}}i("info",`\u6B63\u5728\u5151\u6362\uFF08\u9700\u8981 ${w.coins} \u5E01\uFF09`);let m=bt(await ht(c,l,w.coins,f.giftId));if(!m.ok)return m.alreadyClaimed?(i("info",m.message),{result:{...s,status:"\u5DF2\u9886\u53D6\u8FC7",done:x,max:f.max,coins:p,error:""},user:c,needRefresh:d}):(i("error",m.message),{result:{...s,status:"\u5931\u8D25",done:x,max:f.max,coins:p,error:m.message},user:c,needRefresh:d});let y=m.orderNo;try{let h=he(await ne(c,l));h.ok&&h.orderNo&&(y=h.orderNo),h.ok&&(x=Math.max(x,h.done))}catch{}return i("info",`\u5DF2\u9886\u53D6 1 \u5929\u8C6A\u534E VIP${y?`\uFF0C\u8BA2\u5355\u53F7 ${y}`:""}`),{result:{...s,status:"\u5DF2\u9886\u53D6",done:x,max:f.max,coins:p,orderNo:y},user:c,needRefresh:d}}catch(u){let g=u?.body?.msg||u?.message||String(u);return i("error",`\u6D41\u7A0B\u5F02\u5E38: ${g}`),{result:{...s,status:"\u5931\u8D25",error:g},user:c,needRefresh:d}}}async function Js(t,e=()=>{},n={}){let r=[],o=[],i=!1;for(let c of t){let{result:l,user:u,needRefresh:g}=await js(c,e,n);r.push(l),g?(i=!0,o.push(u)):o.push(c)}let s=r.filter(c=>c.status==="\u5DF2\u9886\u53D6"||c.status==="\u5DF2\u9886\u53D6\u8FC7").length,d=r.filter(c=>c.status==="\u5931\u8D25").length;return{date:V(),results:r,summary:{total:r.length,success:s,fail:d,claimed:r.filter(c=>c.status==="\u5DF2\u9886\u53D6").length},needRefresh:i,refreshedUsers:o}}var Gs,Dn,zo=H(()=>{qe();Fe();je();Gs=a(t=>new Promise(e=>setTimeout(e,t)),"delay"),Dn=a((t,e)=>Gs(t+Math.random()*Math.max(0,e-t)),"sleep");a(zs,"maskIdentifier");a(Fs,"maskDisplayName");a(Dt,"errcodeOf");a(Mt,"describeError");a(qs,"svipQuery");a(js,"svipOne");a(Js,"runSvip")});qe();qe();je();fe();je();function Te(t,e,n,r={}){let o=Math.floor(Date.now()/1e3),i={taskid:Number(n),show_coins:Math.floor(r.showCoins||0),show_miles:0,user_label:r.userLabel||{},is_vip:0,extra:r.extra||{},framework:"hp",appver:1069,ticket:L(`${t.userid||""}${n}${o}${qt}`)};return r.mealId!=null&&(i.meal_id=Number(r.mealId)),F(t,e,"/task/submit",{ts:o,params:{source:"5",clienttime:String(o)},body:i})}a(Te,"coinSubmit");function nr(t,e,n){let r=Math.floor(Date.now()/1e3);return F(t,e,"/task/signon",{ts:r,params:{source:"5",clienttime:String(r)},body:{code:String(n)}})}a(nr,"coinSignon");function rr(t,e){return F(t,e,"/lottery/exchange",{params:{source:"5"},body:{way:"ad"}})}a(rr,"coinLotteryExchange");function jt(t,e,n){return F(t,e,"/task/info",{params:{taskid:String(n),source:"5"}})}a(jt,"coinTaskInfo");function Jt(t,e){return F(t,e,"/user/info")}a(Jt,"coinUserInfo");function or(t,e,n){return F(t,e,"/gift/detail",{params:{gift_id:String(n)}})}a(or,"coinGiftDetail");function ar(t,e,{giftId:n,coins:r,taskid:o=2238}){return F(t,e,"/gift/excharge",{params:{source:"71",appver:"1070"},body:{gift_id:Number(n),coins:Math.floor(r)||0,ad_claim:1,taskid:Number(o)}})}a(ar,"coinExcharge");function re(t){return Number(t?.errcode||t?.error_code||0)}a(re,"errcodeOf");function Ie(t){let e=re(t),n=t?.data?.awards||{},r=t?.data?.state||{};return{ok:t?.status===1&&!e,errcode:e,error:t?.error||"",coins:Math.floor(Number(n.coins||0))||0,done:Number(r.done_count??0),max:Number(r.max_done_count??0),nextAwardTime:Number(r.next_award_time||0)||0,serverTime:Number(r.server_time||t?.data?.ts||0)||0}}a(Ie,"parseCoinSubmit");function sr(t){let e=re(t);return{ok:t?.status===1&&!e,errcode:e,error:t?.error||"",coins:Math.floor(Number(t?.data?.awards?.coins||0))||0}}a(sr,"parseCoinSignon");function Ht(t){let e=t?.data?.account||{};return{ok:t?.status===1&&!re(t),balance:Math.floor(Number(e.balance_coins||0))||0,total:Math.floor(Number(e.total_coins||0))||0,cash:Number(e.cash||0)||0}}a(Ht,"parseCoinAccount");function Yt(t){let e=t?.data||{};return{ok:t?.status===1&&!re(t),errcode:re(t),error:t?.error||"",state:e.state||{},profile:e.profile||{}}}a(Yt,"parseCoinTaskInfo");function ir(t){let e=t?.data||{};return{ok:t?.status===1&&!re(t),errcode:re(t),error:t?.error||"",coins:Math.floor(Number(e.coins||0))||0,name:String(e.name||""),canExchange:e.can_excharge!==!1,weekExceeded:e.week_limit_exceeded===!0,monthExceeded:e.month_limit_exceeded===!0,intervalExceeded:e.exchange_interval_exceeded===!0,dayLimit:Number(e.day_user_limit||0),dayUsed:Number(e.user_day_exchange_c||0)}}a(ir,"parseCoinGift");function cr(t){let e=re(t);return{ok:t?.status===1&&!e,errcode:e,error:t?.error||"",limited:e===61016,orderNo:String(t?.data?.order_no||"")}}a(cr,"parseCoinExchange");var _a=a(t=>new Promise(e=>setTimeout(e,t)),"delay"),tn=a((t,e)=>_a(t+Math.random()*Math.max(0,e-t)),"sleep"),Ta={6:"\u5206\u4EAB\u6B4C\u66F2",9:"\u770B\u89C6\u9891\u9886\u5956\u52B1",21:"\u6D4F\u89C8\u6B4C\u5355",23:"\u6D4F\u89C8\u6B4C\u66F2",28:"\u6D4F\u89C8\u4EFB\u52A1",29:"\u6D4F\u89C8\u4EFB\u52A1",31:"\u6D4F\u89C8\u4EFB\u52A1",35:"\u6D4F\u89C8\u4EFB\u52A1",36:"\u6D4F\u89C8\u4EFB\u52A1",37:"\u6D4F\u89C8\u4EFB\u52A1",45:"\u5E94\u7528\u63A8\u5E7F\u5956\u52B1",1105:"\u5B9D\u7BB1\u9886\u91D1\u5E01",1107:"\u62BD\u5956\u6D3B\u52A8",1108:"\u5403\u996D\u8865\u8D34",1109:"\u65B0\u4EBA\u4E13\u5C5E\u4EFB\u52A1",1139:"\u91D1\u5E01\u4E2D\u5FC3\u5956\u52B1",1160:"\u5929\u5929\u770B\u5E7F\u544A",1175:"\u4F1A\u5458\u6BCF\u65E5\u9886\u5927\u989D\u91D1\u5E01",1192:"\u6D4F\u89C8\u4EFB\u52A1",1198:"\u6D4F\u89C8\u4EFB\u52A1",2176:"\u6D4F\u89C8\u4EFB\u52A1",2192:"\u6D4F\u89C8\u4EFB\u52A1",2193:"\u6D4F\u89C8\u4EFB\u52A1",2238:"\u514D\u8D39\u98861\u5929\u8C6A\u534EVIP"},Ia=[{id:9,max:24,gap:[1500,3e3]},{id:1109,max:5,gap:[1200,2500]}],Pa=[{id:45,max:10,gap:[1500,3e3]},{id:1107,max:5,gap:[1500,2800],lottery:!0},{id:1139,max:2,gap:[1500,2500]},{id:1175,max:1,gap:[1500,2500]},{id:1160,max:1,gap:[1200,2200]},{id:6,max:1},{id:21,max:1},{id:23,max:1},{id:28,max:1},{id:29,max:1},{id:31,max:1},{id:35,max:1},{id:36,max:1},{id:37,max:1},{id:1192,max:1},{id:1198,max:1},{id:2176,max:1},{id:2192,max:1},{id:2193,max:1}],nn=[{id:3518,coins:5e3,days:1,name:"1\u5929\u8C6A\u534EVIP\uFF08\u5468\u96501\u6B21\uFF09"},{id:3422,coins:1e4,days:1,name:"\u6D3B\u52A81\u5929\u8C6A\u534EVIP\uFF08\u65E5\u96501\u6B21\uFF09"},{id:3458,coins:1e4,days:1,name:"1\u5929\u8C6A\u534EVIP_\u514D\u6A21"},{id:3408,coins:1e4,days:1,name:"1\u5929\u8C6A\u534EVIP\uFF08\u8865\u7B7E\uFF09"}];function Ma(t){let e=String(t??"");return e.length===0?"":e.length<=2?"*".repeat(e.length):e.length<=6?`${e[0]}***${e[e.length-1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}a(Ma,"maskIdentifier");function Da(t){let e=String(t??"");return e.length===0?"":e.length===1?`${e[0]}********`:e.length===2?`${e[0]}********${e[1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}a(Da,"maskDisplayName");function xt(t){return t.nickname?Da(t.nickname):Ma(t.userid)}a(xt,"displayName");function ur(){return new Date(Date.now()+480*60*1e3).getUTCHours()}a(ur,"beijingHour");function Je(t=46){return{max:t,used:0,get left(){return Math.max(0,this.max-this.used)},take(e=1){return this.used+e>this.max?!1:(this.used+=e,!0)}}}a(Je,"makeBudget");function Ba(t=V()){return{date:t,users:{}}}a(Ba,"newCoinState");function be(t,e=V()){return!t||t.date!==e?Ba(e):(t.users||(t.users={}),t)}a(be,"ensureCoinDay");function yt(t,e){let n=String(e);t.users[n]||(t.users[n]={signon:0,counts:{},dead:{},chest:0,meals:[],exchange:{days:0,orders:[]}});let r=t.users[n];r.counts||(r.counts={}),r.dead||(r.dead={}),r.meals||(r.meals=[]),r.exchange||(r.exchange={days:0,orders:[]});let o=r.exchange;return o.used||(o.used={}),o.orders||(o.orders=[]),o.pass===void 0&&(o.pass=""),o.pick===void 0&&(o.pick=null),o.blocked===void 0&&(o.blocked=""),o.balance===void 0&&(o.balance=null),o.attempt===void 0&&(o.attempt=0),o.coinMark===void 0&&(o.coinMark=0),o.retryAt===void 0&&(o.retryAt=0),o.need===void 0&&(o.need=0),o.coinDays===void 0&&(o.coinDays=0),o.spent===void 0&&(o.spent=0),r}a(yt,"userState");function He(t,e){return yt(t,e)}a(He,"getUserState");var fr=new Set([50003,50028,50048,50053,50054,11005]);async function pr(t,e=()=>{},n={}){let r=n.date||V(),o=be(n.state,r),i=n.budget||Je(46),s=Number(n.reserve||0),d=n.batch==="b"?"b":"a",c=d==="a"?Ia:Pa,l=n.noDelay===!0,u={date:r,batch:d,coins:0,accounts:[],skipped:0,used:0,done:!1};for(let g of t){let f=xt(g),w=j(g),x=yt(o,g.userid),p=0;try{if(d==="a"&&!x.signon&&!x.signonTried){if(i.left<1+s)break;i.take();try{let m=sr(await nr(g,w,r.replace(/-/g,"")));x.signonTried=1,m.ok&&m.coins>0?(x.signon=m.coins,p+=m.coins,e(`[\u91D1\u5E01] ${f} \u7B7E\u5230 +${m.coins}`)):e(`[\u91D1\u5E01] ${f} \u7B7E\u5230\u672A\u6210\u529F\uFF1A${m.error||`errcode ${m.errcode}`}`)}catch(m){x.signonTried=1,e(`[\u91D1\u5E01] ${f} \u7B7E\u5230\u5F02\u5E38\uFF1A${m?.message||m}`)}!l&&i.left>=1+s&&await tn(800,1600)}for(let m of c){if(i.left<1+s)break;let y=Ta[m.id]||`\u4EFB\u52A1${m.id}`;if(x.dead[m.id])continue;let h=m.max||1,k=Number(x.counts[m.id]||0);if(!(k>=h))try{for(;k<h&&!(i.left<1+s);){if(m.lottery&&!x.lotteryReady?.[m.id]){i.take();let S=await rr(g,w);if(!S||Number(S.status)!==1){x.dead[m.id]=1,e(`[\u91D1\u5E01] ${f} ${y} \u6362\u62BD\u5956\u6B21\u6570\u5931\u8D25\uFF0C\u8DF3\u8FC7`);break}if(x.lotteryReady||(x.lotteryReady={}),x.lotteryReady[m.id]=1,i.left<1+s)break}!l&&!m.lottery&&await tn(...m.gap||[1200,2400]),i.take();let $=Ie(await Te(g,w,m.id));if($.ok&&$.coins>0)k+=1,x.counts[m.id]=k,x.lotteryReady&&(x.lotteryReady[m.id]=0),x.fails&&(x.fails[m.id]=0),p+=$.coins,e(`[\u91D1\u5E01] ${f} ${y} +${$.coins}\uFF08${k}/${h}\uFF09`);else{x.lotteryReady&&(x.lotteryReady[m.id]=0);let S=Number(x.fails?.[m.id]||0)+1;x.fails||(x.fails={}),x.fails[m.id]=S,(fr.has($.errcode)||S>=3)&&(x.dead[m.id]=1),e(`[\u91D1\u5E01] ${f} ${y} \u505C\u6B62\uFF1A${$.error||`errcode ${$.errcode}`}`);break}}}catch($){x.lotteryReady&&(x.lotteryReady[m.id]=0);let S=Number(x.fails?.[m.id]||0)+1;x.fails||(x.fails={}),x.fails[m.id]=S,S>=3&&(x.dead[m.id]=1),e(`[\u91D1\u5E01] ${f} ${y} \u5F02\u5E38\uFF1A${$?.message||$}`);break}}}catch(m){e(`[\u91D1\u5E01] ${f} \u672C\u8F6E\u5F02\u5E38\uFF1A${m?.message||m}`)}u.accounts.push({nickname:f,coins:p}),x.coins=Number(x.coins||0)+p,u.coins+=p}return u.used=i.used,u.done=t.every(g=>{let f=o.users[String(g.userid)]||{};if(d==="a"&&!f.signon&&!f.signonTried)return!1;for(let w of c){let x=w.max||1;if(!f.dead?.[w.id]&&Number(f.counts?.[w.id]||0)<x)return!1}return!0}),u}a(pr,"runCoinFarm");var Qt=600*1e3,Wt=3600*1e3,Xt=600*1e3,dr=50,Zt=4,en=-20*1e3,Ra=60*1e3,W=a((t,e)=>t+Math.max(0,e-Ra),"retryAt");function lr(t){let e=Number(t||0);return e?e>1e12?e:e*1e3:0}a(lr,"serverTimeMs");async function rn(t,e=()=>{},n={}){let r=n.date||V(),o=be(n.state,r),i=n.budget||Je(12),s=Date.now(),d=n.part==="chest"||n.part==="meal"?n.part:"both",c=Number(n.reserve||0),l=Array.isArray(t)?t:[],u=Math.max(0,Number(n.startIndex||0)||0),g={date:r,chest:0,meals:0,processed:0,nextIndex:u,roundDone:!0,used:0,changed:!1};if(u>=l.length)return g.nextIndex=0,g;function f(p,m,y,h){p.chestDue=0,p.chestNextAt=W(h,Qt),g.changed=!0;let k=lr(y.nextAwardTime);if(y.ok&&y.coins>0){if(p.chest=Number(p.chest||0)+1,p.coins=Number(p.coins||0)+y.coins,g.chest+=y.coins,e(`[\u5B9D\u7BB1] ${m} +${y.coins}\uFF08\u4ECA\u65E5\u7B2C ${p.chest} \u6B21\uFF09`),y.max&&y.done>=y.max||p.chest>=dr){p.chestExhausted=1;return}k>h&&(p.chestNextAt=k+en),p.chestDue=1}else y.errcode===50028?k>h&&(p.chestNextAt=k+en,p.chestDue=1):(e(`[\u5B9D\u7BB1] ${m} \u9886\u53D6\u5931\u8D25\uFF1A${y.error||`errcode ${y.errcode}`}`),fr.has(y.errcode)&&(p.chestExhausted=1))}a(f,"applyChestSubmit");function w(p,m,y,h,k,$){p.pendingMealId=null,p.pendingMealName="",g.changed=!0,k.ok&&k.coins>0?(p.meals.includes(Number(y))||p.meals.push(Number(y)),p.coins=Number(p.coins||0)+k.coins,g.meals+=k.coins,e(`[\u9910\u8865] ${m} ${h||y} +${k.coins}`),p.meals.length>=Zt&&(p.mealExhausted=1),p.mealNextAt=W($,Wt)):(e(`[\u9910\u8865] ${m} ${h||y} \u672A\u9886\u53D6\uFF1A${k.error||`errcode ${k.errcode}`}`),k.errcode===11005?(p.mealExhausted=1,p.mealNextAt=W($,Wt)):p.mealNextAt=W($,Xt))}a(w,"applyMealSubmit");let x=u;for(;x<l.length&&i.left>=1+c;){let p=l[x],m=xt(p),y=j(p),h=yt(o,p.userid);try{if(d!=="meal"&&!h.chestExhausted&&Number(h.chest||0)<dr){let k=Number(h.chestNextAt||0);if(h.chestDue){if(s>=k&&i.left>=1+c){i.take();let $=Ie(await Te(p,y,1105));f(h,m,$,Date.now())}}else if(s>=k&&i.left>=1+c){i.take();let $=Date.now(),S=Yt(await jt(p,y,1105));if(h.chestNextAt=W($,Qt),g.changed=!0,!S.ok)S.errcode===11005&&(h.chestExhausted=1);else{let C=S.state||{},A=Number(C.done_count||0),B=Number(C.max_done_count||50),le=lr(C.next_award_time);if(A>=B)h.chestExhausted=1;else if(le>$+2e4)h.chestNextAt=le+en,h.chestDue=1;else if(i.left>=1+c){i.take();let ve=Ie(await Te(p,y,1105));f(h,m,ve,Date.now())}else h.chestDue=1,h.chestNextAt=$}}}if(d!=="chest"&&i.left>=1+c&&!h.mealExhausted&&h.meals.length<Zt){if(h.pendingMealId){let k=h.pendingMealId,$=h.pendingMealName||String(k);i.take();let S=Ie(await Te(p,y,1108,{mealId:k}));w(h,m,k,$,S,Date.now())}else if(s>=Number(h.mealNextAt||0)){i.take();let k=Date.now(),$=Yt(await jt(p,y,1108));if(h.mealNextAt=W(k,Wt),g.changed=!0,!$.ok)$.errcode===11005?h.mealExhausted=1:h.mealNextAt=W(k,Xt);else{let C=(Array.isArray($.state?.meals)?$.state.meals:[]).find(A=>Number(A.state)===0&&!h.meals.includes(Number(A.id)));if(C)if(i.left>=1+c){i.take();let A=Ie(await Te(p,y,1108,{mealId:C.id}));w(h,m,C.id,C.name||C.id,A,Date.now())}else h.pendingMealId=Number(C.id),h.pendingMealName=C.name||String(C.id),h.mealNextAt=k;else h.meals.length>=Zt&&(h.mealExhausted=1)}}}}catch(k){e(`[\u5B9D\u7BB1/\u9910\u8865] ${m} \u5F02\u5E38\uFF1A${k?.message||k}`),d!=="meal"&&(h.chestNextAt=W(Date.now(),Qt),h.chestDue=0),d!=="chest"&&(h.mealNextAt=W(Date.now(),Xt)),g.changed=!0}g.processed+=1,x+=1}return g.used=i.used,g.nextIndex=x,g.roundDone=x>=l.length,g.roundDone&&(g.nextIndex=0),g}a(rn,"runChest");async function gr(t,e=()=>{},n={}){let r=n.date||V(),o=be(n.state,r),i=n.budget||Je(10),s=Number(n.targetDays??2),d=n.svipDays||{},c=n.noDelay===!0,l=n.attemptKey||`once:${Date.now()}:${Math.random().toString(36).slice(2,8)}`,u={date:r,target:s,days:0,coinsSpent:0,orders:[],accounts:[],used:0,done:!1},g=!1;for(let f of t){let w=xt(f),x=j(f),p=yt(o,f.userid),m=Number(d[String(f.userid)]||0);m>0&&Number(p.exchange.days||0)<m&&(p.exchange.days=m);let y=Number(p.exchange.days||0);if(y>=s){u.accounts.push({nickname:w,days:y,balance:p.balance??null});continue}if(p.exchange.blocked===l){u.accounts.push({nickname:w,days:y,balance:p.balance??null});continue}if(i.left<1){g=!0;break}p.exchange.pass!==l&&(p.exchange.pass=l,p.exchange.balance=null,p.exchange.pick=null,p.exchange.blocked=null);let h=p.exchange.balance;if(h==null){i.take();try{let k=Ht(await Jt(f,x));if(!k.ok){e(`[\u5151\u6362] ${w} \u4F59\u989D\u67E5\u8BE2\u5931\u8D25\uFF0C\u8DF3\u8FC7`),p.exchange.blocked=l,u.accounts.push({nickname:w,days:y,balance:p.balance??null});continue}h=k.balance,p.exchange.balance=h,p.balance=h}catch(k){e(`[\u5151\u6362] ${w} \u4F59\u989D\u67E5\u8BE2\u5F02\u5E38\uFF1A${k?.message||k}`),p.exchange.blocked=l,u.accounts.push({nickname:w,days:y,balance:p.balance??null});continue}}try{for(;y<s;){if(i.left<1){g=!0;break}if(p.exchange.pick){let S=p.exchange.pick;i.take();let C=cr(await ar(f,x,{giftId:S.id,coins:S.coins}));if(C.ok)y+=Number(S.days||1)||1,h-=Number(S.coins||0)||0,p.exchange.days=y,p.exchange.coinDays=Number(p.exchange.coinDays||0)+(Number(S.days||1)||1),p.exchange.spent=Number(p.exchange.spent||0)+(Number(S.coins||0)||0),p.exchange.used[S.id]=1,p.exchange.pick=null,p.exchange.balance=h,p.balance=h,C.orderNo&&p.exchange.orders.push(C.orderNo),u.days+=Number(S.days||1)||1,u.coinsSpent+=Number(S.coins||0)||0,C.orderNo&&u.orders.push(C.orderNo),e(`[\u5151\u6362] ${w} ${S.name} \u6210\u529F -${S.coins} \u5E01${C.orderNo?`\uFF0C\u8BA2\u5355 ${C.orderNo}`:""}\uFF08\u4ECA\u65E5\u7D2F\u8BA1 ${y}/${s} \u5929\uFF09`);else{if(e(`[\u5151\u6362] ${w} ${S.name} \u5931\u8D25\uFF1A${C.error||`errcode ${C.errcode}`}`),p.exchange.pick=null,C.limited){p.exchange.used[S.id]=1;continue}p.exchange.blocked=l;break}c||await tn(1200,2500);continue}let k=null;for(let S of nn)if(!p.exchange.used?.[S.id]&&!(S.days>s-y)&&!(h<S.coins)){k=S;break}if(!k){p.exchange.blocked=l;break}i.take();let $=ir(await or(f,x,k.id));if(!$.ok){e(`[\u5151\u6362] ${w} \u793C\u54C1\u8BE6\u60C5\u67E5\u8BE2\u5931\u8D25\uFF0C\u672C\u8F6E\u8DF3\u8FC7`),p.exchange.blocked=l;break}if(!$.canExchange){p.exchange.used[k.id]=1;continue}p.exchange.pick={id:k.id,coins:$.coins||k.coins,days:k.days,name:k.name}}}catch(k){e(`[\u5151\u6362] ${w} \u5F02\u5E38\uFF1A${k?.message||k}`),p.exchange.pick=null,p.exchange.blocked=l}if(h!=null&&(p.balance=h),p.days=y,u.accounts.push({nickname:w,days:y,balance:p.balance??null}),g)break}return u.used=i.used,u.done=!g,u}a(gr,"runExchange");async function hr(t,e){let n=j(t),r=Ht(await Jt(t,n)),o=e?.users?.[String(t.userid)]||{};return{nickname:xt(t),ok:r.ok,balance:r.balance,total:r.total,cash:r.cash,todayCoins:Number(o.coins||0),exchangeDays:Number(o.exchange?.days||0),orders:o.exchange?.orders||[]}}a(hr,"coinQuery");qe();var mr={concept:{users:"userinfo",state:"state",coin:"coin_state"},std:{users:"userinfo_std",state:"state_std",coin:"coin_state_std"}};function oe(t){return mr[t]||mr.concept}a(oe,"keys");async function K(t,e="concept"){let n=await t.get(oe(e).users);if(!n)return[];try{let r=JSON.parse(n);return Array.isArray(r)?r:[]}catch{return[]}}a(K,"getUsers");async function br(t,e,n="concept"){await t.put(oe(n).users,JSON.stringify(e))}a(br,"saveUsers");async function xr(t,{userid:e,token:n,nickname:r},o="concept"){let i=await K(t,o),s=i.findIndex(d=>String(d.userid)===String(e));return s>=0?i[s]={...i[s],token:n,...r?{nickname:r}:{}}:i.push({userid:String(e),token:n,nickname:r||"",addedAt:Date.now()}),await br(t,i,o),i}a(xr,"upsertUser");async function yr(t,e,n="concept"){let r=await K(t,n),o=r.filter(i=>String(i.userid)!==String(e));return o.length===r.length?!1:(await br(t,o,n),!0)}a(yr,"removeUser");async function Ye(t,e="concept"){let n=await t.get(oe(e).state);if(!n)return null;try{return JSON.parse(n)}catch{return null}}a(Ye,"getState");async function on(t,e,n="concept"){await t.put(oe(n).state,JSON.stringify(e))}a(on,"saveState");async function wr(t,e="concept"){await t.delete(oe(e).state),await t.delete(oe(e).coin)}a(wr,"clearState");async function Pe(t,e="concept"){let n=await t.get(oe(e).coin);if(!n)return null;try{return JSON.parse(n)}catch{return null}}a(Pe,"getCoinState");async function kr(t,e,n="concept"){await t.put(oe(n).coin,JSON.stringify(e))}a(kr,"saveCoinState");je();Fe();var _r="1,11,21,31,41,51 * * * *",sn=3,vr="queue",ae={concept:"plan_concept",svip:"plan_svip",coinb:"plan_coinb",manual:"plan_manual"},Sr=["chest","meal","exchange"],La=1800*1e3;function Xe(t){let e=String(t??"");return e.length===0?"":e.length<=2?"*".repeat(e.length):e.length<=6?`${e[0]}***${e[e.length-1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}a(Xe,"maskIdentifier");function Tr(t){let e=String(t??"");return e.length===0?"":e.length===1?`${e[0]}********`:e.length===2?`${e[0]}********${e[1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}a(Tr,"maskDisplayName");function Ir(t){return t.nickname?Tr(t.nickname):Xe(t.userid)}a(Ir,"displayName");function Me(t){if(!t)return null;try{return JSON.parse(t)}catch{return null}}a(Me,"parseJson");async function Pr(t,e,n,r){let o=e==="std"?"userinfo_std":"userinfo",i=await t.KG_KV.get(o),s=Me(i);if(!Array.isArray(s))return;let d=!1;for(let c of s)String(c?.userid)===String(n)&&c.token!==r&&(c.token=r,d=!0);d&&await t.KG_KV.put(o,JSON.stringify(s))}a(Pr,"saveUserToken");function $r(t){let e=t?.body??t;return!e||typeof e!="object"?{raw:String(e).slice(0,200)}:{status:e.status,error_code:e.error_code,code:e.code,msg:e.msg||e.message||e.error}}a($r,"summarizeResponse");function Nr(t,e,n,r,o){let i=new Date(Date.now()+288e5);return{id:o,type:"concept",kind:e,uid:n,trigger:r,cur:{stage:"detail",isSunday:i.getUTCDay()===0,safeNickname:"",adTries:0,claimTotal:0,claimCount:0,adFailed:!1,listenStatus:"\u672A\u77E5",vipExpiry:"\u672A\u77E5",logs:[]}}}a(Nr,"makeConceptJob");async function Ua(t,e,n,r){let o=t.cur,i=o.logs,s=a((c,l)=>i.push({level:c,msg:l,t:Date.now()}),"add"),d=a(c=>({done:!0,result:{nickname:o.safeNickname||Xe(e.userid),status:"\u5931\u8D25",listen:o.listenStatus||"\u672A\u77E5",vipClaim:`${o.claimCount||0}/${o.claimTotal||0}`,vipExpiry:o.vipExpiry||"\u672A\u77E5",error:"",logs:i,...c}}),"finish");if(n.left<1)return{done:!1};if(o.stage==="detail"){n.take();let c;try{c=await ze(e)}catch(l){return s("error",`token \u9A8C\u8BC1\u8BF7\u6C42\u5931\u8D25: ${l?.body?.msg||l?.message||l}`),d({status:"\u5931\u8D25",listen:"\u672A\u77E5",vipClaim:"0/0",vipExpiry:"\u672A\u77E5",error:"token \u9A8C\u8BC1\u8BF7\u6C42\u5931\u8D25"})}return c?.body?.data?.nickname==null?(s("error",`token \u8FC7\u671F\u6216\u8D26\u53F7\u4E0D\u5B58\u5728, userid: ${Xe(e.userid)}`),d({status:"\u5931\u8D25",listen:"\u8D26\u53F7\u4E0D\u5B58\u5728",vipClaim:"0/8",vipExpiry:"\u672A\u77E5",error:"token\u8FC7\u671F\u6216\u8D26\u53F7\u4E0D\u5B58\u5728"})):(o.safeNickname=Tr(c.body.data.nickname),s("info",`\u8D26\u53F7 ${o.safeNickname} \u5F00\u59CB\u9886\u53D6VIP...`),o.stage=o.isSunday?"refresh":"listen",{done:!1})}if(o.stage==="refresh"){n.take();try{let c=await Ae(e);if(c?.body?.status==1&&c?.body?.data?.token&&c.body.data.token!==e.token){let l=c.body.data.token;e.token=l,await Pr(r,t.kind,t.uid,l),s("warn",`\u8D26\u53F7 ${o.safeNickname} \u9700\u8981\u5237\u65B0token`)}}catch(c){s("warn",`token \u5237\u65B0\u5931\u8D25\uFF08\u4E0D\u5F71\u54CD\u672C\u6B21\u7B7E\u5230\uFF09: ${c?.body?.msg||c?.message||c}`)}return o.stage="listen",{done:!1}}if(o.stage==="listen"){n.take(),s("info","\u5F00\u59CB\u542C\u6B4C\u9886\u53D6VIP...");try{let c=await Gt(e);c?.body?.status===1?(s("success","\u542C\u6B4C\u9886\u53D6\u6210\u529F"),o.listenStatus="\u6210\u529F"):c?.body?.error_code===130012?(s("success","\u4ECA\u65E5\u5DF2\u9886\u53D6"),o.listenStatus="\u4ECA\u65E5\u5DF2\u9886\u53D6"):(s("error",`\u542C\u6B4C\u9886\u53D6\u5931\u8D25: ${JSON.stringify($r(c))}`),o.listenStatus="\u5931\u8D25")}catch(c){c?.body?.error_code===130012?(s("success","\u4ECA\u65E5\u5DF2\u9886\u53D6"),o.listenStatus="\u4ECA\u65E5\u5DF2\u9886\u53D6"):(s("error",`\u542C\u6B4C\u9886\u53D6\u5F02\u5E38: ${JSON.stringify(c?.body||c?.message||c)}`),o.listenStatus="\u5931\u8D25")}return s("info","\u5F00\u59CB\u9886\u53D6VIP(\u5E7F\u544A)..."),o.stage="ad",{done:!1}}if(o.stage==="ad"){let c=(o.adTries||0)+1;o.adTries=c,n.take();let l=!1;try{let u=await zt(e);o.claimTotal=c,u?.body?.status===1?(s("success",`\u7B2C${c}\u6B21\u9886\u53D6\u6210\u529F`),o.claimCount=(o.claimCount||0)+1,c>=8&&(l=!0)):u?.body?.error_code===30002?(s("info","\u4ECA\u5929\u6B21\u6570\u5DF2\u7528\u5149"),l=!0):(s("error",`\u7B2C${c}\u6B21\u9886\u53D6\u5931\u8D25: ${JSON.stringify($r(u))}`),o.adFailed=!0,l=!0)}catch(u){u?.body?.error_code===30002?(s("info","\u4ECA\u5929\u6B21\u6570\u5DF2\u7528\u5149"),l=!0):(s("error",`\u7B2C${c}\u6B21\u9886\u53D6\u5F02\u5E38: ${JSON.stringify(u?.body||u?.message||u)}`),o.adFailed=!0,l=!0)}return l&&(o.stage="vipdetail"),{done:!1}}if(o.stage==="vipdetail"){n.take();let c=!1;try{let g=await Ft(e);g?.body?.status===1&&Array.isArray(g.body.data?.busi_vip)&&g.body.data.busi_vip.length>0?(o.vipExpiry=g.body.data.busi_vip[0].vip_end_time,s("info",`VIP\u5230\u671F\u65F6\u95F4\uFF1A${o.vipExpiry}`)):(s("error","\u83B7\u53D6VIP\u8BE6\u60C5\u5931\u8D25"),c=!0)}catch(g){s("error",`\u83B7\u53D6VIP\u8BE6\u60C5\u5F02\u5E38: ${JSON.stringify(g?.body||g?.message||g)}`),c=!0}let l=o.listenStatus==="\u5931\u8D25"||o.adFailed||c,u=l?(o.claimCount||0)>0||o.listenStatus==="\u6210\u529F"?"\u90E8\u5206\u5931\u8D25":"\u5931\u8D25":"\u6210\u529F";return d({status:u,error:l?"\u8BE6\u89C1\u65E5\u5FD7":""})}return d({error:"\u672A\u77E5\u9636\u6BB5"})}a(Ua,"stepConcept");function Mr(t){return Number(t?.errcode||t?.error_code||0)}a(Mr,"svipErrorCode");function Qe(t){let e=Mr(t);return e===11005?"\u8BE5\u8D26\u53F7\u6682\u65E0\u8C6A\u534E VIP \u9886\u53D6\u8D44\u683C":e===11002?"\u767B\u5F55\u6001\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u626B\u7801":t?.error||""||`\u8BF7\u6C42\u5931\u8D25${e?`\uFF08${e}\uFF09`:""}`}a(Qe,"describeSvipError");function Cr(t,e,n,r,o){return{id:o,type:"svip",kind:e,uid:n,trigger:r,cur:{stage:"info",refreshed:!1,needRefresh:!1,nickname:Ir(t),logs:[{level:"info",msg:"\u5F00\u59CB\u68C0\u67E5\u4ECA\u65E5\u8C6A\u534E VIP \u72B6\u6001",t:Date.now()}],done:0,max:5,coins:0,giftId:pe,unitCoins:1e3,orderNo:"",exchangeCoins:0,pendingFail:"",pendingFailCode:0}}}a(Cr,"makeSvipJob");async function Oa(t,e,n,r){let o=t.cur,i=o.logs,s=a((l,u)=>i.push({level:l,msg:u,t:Date.now()}),"add"),d=a(l=>({done:!0,result:{nickname:o.nickname,status:"\u5931\u8D25",done:o.done||0,max:o.max||5,coins:o.coins||0,gift:"1\u5929\u8C6A\u534EVIP",orderNo:o.orderNo||"",error:"",logs:i,...l}}),"finish");if(n.left<1)return{done:!1};let c=j(e);try{if(o.stage==="info"){n.take();let l=await ne(e,c),u=Mr(l);if(u===11002&&!o.refreshed)return o.refreshed=!0,o.pendingFail=Qe(l),o.pendingFailCode=u,s("warn","\u767B\u5F55\u6001\u5931\u6548\uFF0C\u5C1D\u8BD5\u5237\u65B0 token"),o.stage="refresh",{done:!1};let g=he(l);if(!g.ok){let f=Qe(l)||g.error;return s("error",f),d({status:u===11005?"\u65E0\u8D44\u683C":"\u5931\u8D25",error:f})}return s("info",`\u4ECA\u65E5\u8FDB\u5EA6 ${g.done}/${g.max}\uFF0C\u5355\u6863 ${g.unitCoins} \u5E01\uFF0C\u793C\u54C1 ${g.giftId}`),g.eligible?g.exchangeStatus===2?(s("info","\u4ECA\u5929\u5DF2\u7ECF\u9886\u53D6\u8FC7\u8C6A\u534E VIP\uFF0C\u65E0\u9700\u91CD\u590D\u9886\u53D6"),d({status:"\u5DF2\u9886\u53D6\u8FC7",done:g.done,max:g.max,orderNo:g.orderNo,gift:"1\u5929\u8C6A\u534EVIP"})):(o.giftId=g.giftId||pe,o.unitCoins=g.unitCoins||1e3,o.max=g.max||5,o.done=g.done||0,o.stage="detail",{done:!1}):(s("warn","\u8BE5\u8D26\u53F7\u6682\u65E0\u9886\u53D6\u8D44\u683C"),d({status:"\u65E0\u8D44\u683C",done:g.done,max:g.max,error:"\u6682\u65E0\u9886\u53D6\u8D44\u683C"}))}if(o.stage==="refresh"){n.take();try{let u=await Ae(e),g=u?.body?.data?.token;if(u?.body?.status===1&&g&&g!==e.token)return e.token=g,await Pr(r,t.kind,t.uid,g),o.needRefresh=!0,s("info","token \u5DF2\u5237\u65B0"),o.stage="info",{done:!1}}catch(u){s("warn",`token \u5237\u65B0\u5931\u8D25: ${u?.body?.msg||u?.message||u}`)}let l=o.pendingFail||"\u767B\u5F55\u6001\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u626B\u7801";return s("error",l),d({status:o.pendingFailCode===11005?"\u65E0\u8D44\u683C":"\u5931\u8D25",error:l})}if(o.stage==="detail"){n.take();let l=me(await ge(e,c,o.giftId));if(!l.ok){let u=Qe({errcode:l.errcode,error:l.error});return s("error",`\u793C\u54C1\u8BE6\u60C5\u67E5\u8BE2\u5931\u8D25\uFF1A${u}`),d({status:"\u5931\u8D25",done:o.done,max:o.max,error:u})}if(l.weekExceeded||l.dayLimitHit||l.userLimitHit||l.intervalExceeded){let u=`\u5F53\u524D\u4E0D\u53EF\u9886\u53D6\uFF08${_e(l)}\uFF09`;return s("warn",u),d({status:"\u8DF3\u8FC7",done:o.done,max:o.max,error:u})}return o.stage=o.done<o.max?"submit":"detail2",{done:!1}}if(o.stage==="submit"){if(o.done>=o.max)return o.stage="detail2",{done:!1};n.take();let l=o.done,u=mt(await gt(e,c,o.unitCoins));if(!u.ok||u.coins<=0){let g=`\u7B2C ${l+1} \u6863\u6267\u884C\u5931\u8D25: ${Qe({errcode:u.errcode,error:u.error})}`;return s("error",g),d({status:"\u5931\u8D25",done:o.done,max:o.max,coins:o.coins,error:g})}return o.coins=(o.coins||0)+u.coins,o.done=l+1,s("info",`\u7B2C ${o.done}/${o.max} \u6863\u5B8C\u6210\uFF0C+${u.coins} \u5E01\uFF08\u672C\u8F6E\u7D2F\u8BA1 ${o.coins}\uFF09`),o.done>=o.max&&(o.stage="detail2"),{done:!1}}if(o.stage==="detail2"){n.take();let l=me(await ge(e,c,o.giftId));if(!l.ok){let u=Qe({errcode:l.errcode,error:l.error});return s("error",`\u5151\u6362\u524D\u590D\u67E5\u5931\u8D25\uFF1A${u}`),d({status:"\u5931\u8D25",done:o.done,max:o.max,coins:o.coins,error:u})}if(!l.canExchange){let u=`\u5F53\u524D\u4E0D\u53EF\u9886\u53D6\uFF08${_e(l)}\uFF09`;return s("warn",u),d({status:"\u672A\u8FBE\u6807",done:o.done,max:o.max,coins:o.coins,error:u})}return s("info",`\u6B63\u5728\u5151\u6362\uFF08\u9700\u8981 ${l.coins} \u5E01\uFF09`),o.exchangeCoins=l.coins,o.stage="exchange",{done:!1}}if(o.stage==="exchange"){n.take();let l=bt(await ht(e,c,o.exchangeCoins,o.giftId));return l.ok?(o.orderNo=l.orderNo||"",o.stage="confirm",{done:!1}):l.alreadyClaimed?(s("info",l.message),d({status:"\u5DF2\u9886\u53D6\u8FC7",done:o.done,max:o.max,coins:o.coins,error:""})):(s("error",l.message),d({status:"\u5931\u8D25",done:o.done,max:o.max,coins:o.coins,error:l.message}))}if(o.stage==="confirm"){n.take();try{let l=he(await ne(e,c));l.ok&&l.orderNo&&(o.orderNo=l.orderNo),l.ok&&(o.done=Math.max(o.done,l.done))}catch{}return s("info",`\u5DF2\u9886\u53D6 1 \u5929\u8C6A\u534E VIP${o.orderNo?`\uFF0C\u8BA2\u5355\u53F7 ${o.orderNo}`:""}`),d({status:"\u5DF2\u9886\u53D6",done:o.done,max:o.max,coins:o.coins,orderNo:o.orderNo,error:""})}}catch(l){let u=l?.body?.msg||l?.message||String(l);return s("error",`\u6D41\u7A0B\u5F02\u5E38: ${u}`),d({status:"\u5931\u8D25",error:u})}return d({error:"\u672A\u77E5\u9636\u6BB5"})}a(Oa,"stepSvip");function Dr(t,e=2){let n=Number(t.days||0),r=e-n;if(r<=0)return 0;for(let o of nn)if(!(t.used&&t.used[o.id])&&!(o.days>r))return o.coins;return 0}a(Dr,"nextGiftCost");function Ka(t,e){let n=t.exchange;if(Number(n.days||0)>=2)return n.need=0,null;if(n.pass&&n.pass!==n.blocked)return n.pass;if(n.pick)return n.pass||null;let r=Dr(n,2);if(!r)return n.need=0,null;let o=!!n.need,i=n.balance==null?null:Number(n.balance),s=Number(t.coins||0)-Number(n.coinMark||0),d=Number(n.retryAt||0),c=!1;return o?c=!0:e>=d&&(i==null?c=d>0:c=i+s>=r),c?(n.attempt=Number(n.attempt||0)+1,n.need=0,n.pass=`a${n.attempt}`,n.blocked="",n.pick=null,n.balance=null,n.retryAt=0,n.pass):null}a(Ka,"pickExchangeAttempt");function Va(t,e,n){if(!e)return;let r=t.exchange;if(!r.pass||r.blocked!==r.pass)return;r.coinMark=Number(t.coins||0);let o=Dr(r,2);if(Number(r.days||0)>=2||!o){r.retryAt=0;return}let i=r.balance==null?null:Number(r.balance);i==null||i>=o?r.retryAt=n+La:r.retryAt=0}a(Va,"afterExchangeStep");function Ga(t){return{date:t,rr:0,plans:{},manualSeq:0,jobs:[],svip:{results:{}},concept:{results:{},order:[]}}}a(Ga,"newQueue");function za(t){Array.isArray(t.jobs)||(t.jobs=[]),t.rr=Number(t.rr||0),(!t.plans||typeof t.plans!="object")&&(t.plans={}),t.manualSeq=Number(t.manualSeq||0),(!t.svip||typeof t.svip!="object")&&(t.svip={results:{}}),(!t.svip.results||typeof t.svip.results!="object")&&(t.svip.results={}),(!t.concept||typeof t.concept!="object")&&(t.concept={results:{},order:[]}),(!t.concept.results||typeof t.concept.results!="object")&&(t.concept.results={}),Array.isArray(t.concept.order)||(t.concept.order=[])}a(za,"normalizeQueue");function We(t,e){let n=t.jobs.indexOf(e);n>=0&&t.jobs.splice(n,1)}a(We,"removeJob");function Er(t,e,n,r,o,i){for(let s of n){let d=String(s.userid),c=t.jobs.find(u=>u.type==="svip"&&u.kind===e&&String(u.uid)===d);if(o)if(c)i?.add(c.id);else{let u=Cr(s,e,d,r,`svip:${e}:${d}:m${o}`);t.jobs.unshift(u),i?.add(u.id)}else!c&&!t.svip.results[d]&&t.jobs.push(Cr(s,e,d,r,`svip:${e}:${d}`));let l=t.jobs.find(u=>u.type==="farm"&&u.batch==="a"&&u.kind===e&&String(u.uid)===d);if(l)i&&i.add(l.id);else{let u={id:`farm:a:${e}:${d}`,type:"farm",batch:"a",kind:e,uid:d,trigger:r};t.jobs.push(u),i?.add(u.id)}}}a(Er,"addSvipPlanJobs");function Fa(t,e,n){for(let r of n){let o=String(r.userid);t.jobs.some(s=>s.type==="farm"&&s.batch==="b"&&s.kind===e&&String(s.uid)===o)||t.jobs.push({id:`farm:b:${e}:${o}`,type:"farm",batch:"b",kind:e,uid:o,trigger:"cron"})}}a(Fa,"addCoinBJobs");async function Ar(t,e,n,r){if(!Array.isArray(r)||r.length===0)return;let o=[];for(let s of r){let d=e.concept.results[String(s.userid)];d&&o.push(d)}let i=o.filter(s=>s.status==="\u6210\u529F").length;await on(t.KG_KV,{date:e.date,results:o,summary:{total:o.length,success:i,fail:o.length-i},logs:[],finishedAt:Date.now(),trigger:n||"cron"},"concept")}a(Ar,"writeConceptState");async function an(t,e,n,r,o,i){if(!Array.isArray(o)||o.length===0)return;let s=[];for(let m of o){let y=e.svip.results[String(m.userid)];y&&s.push(y)}if(s.length===0)return;let d=s.filter(m=>m.status==="\u5DF2\u9886\u53D6"||m.status==="\u5DF2\u9886\u53D6\u8FC7").length,c=s.filter(m=>m.status==="\u5931\u8D25").length,l=s.filter(m=>m.status==="\u5DF2\u9886\u53D6").length,u=0,g=0,f=0,w=0,x=[],p=[];for(let m of o){let y=String(m.userid),h=n?.users?.[y];if(!h)continue;let k=Number(h.coins||0),$=h.exchange||{},S=Number($.days||0);u+=k,g+=S,f+=Number($.coinDays||0),w+=Number($.spent||0),x.push({nickname:Ir(m),coins:k,days:S,balance:h.balance??null}),Array.isArray($.orders)&&p.push(...$.orders)}await on(t.KG_KV,{date:e.date,results:s,summary:{total:s.length,success:d,fail:c,claimed:l},coin:{coins:u,accounts:x},exchange:{days:f,coinsSpent:w,orders:p},logs:[],finishedAt:Date.now(),trigger:i||"cron",source:r},"std")}a(an,"writeStdState");async function cn(t,e={}){let n=t.KG_KV,r=e.date||V(),o=Je(Number(e.budget??sn)),i=[],s=a(b=>{if(i.push(b),typeof e.onLog=="function")try{e.onLog(b)}catch{}},"push"),[d,c,l,u,g]=await Promise.all([n.get(vr),n.get(ae.concept),n.get(ae.svip),n.get(ae.coinb),n.get(ae.manual)]),f=Me(d),w=!1;(!f||f.date!==r||!Array.isArray(f.jobs))&&(f=Ga(r),w=!0),za(f);let x=w,p=new Set,m={};async function y(b){return m[b]||(m[b]=await K(n,b)),m[b]}a(y,"usersOf");async function h(b,E){return(await y(b)).find(I=>String(I.userid)===String(E))||null}a(h,"userOf");let k={},$={};async function S(b){return k[b]||(k[b]=be(await Pe(n,b),r)),k[b]}a(S,"coinState");let A=(await y("std")).length>0?"std":"concept",B=await y(A),le=Me(c),ve=Me(l),ct=Me(u),v=Me(g);if(v&&v.date!==r&&(v=null),e.manual&&e.manual.date===r&&(!v||Number(e.manual.seq)>Number(v.seq||0))&&(v=e.manual),le&&le.date===r&&f.plans.concept!==r){let b=await y("concept");if(b.length){f.concept.order=b.map(E=>String(E.userid));for(let E of b){let N=String(E.userid);f.concept.results[N]||f.jobs.some(O=>O.type==="concept"&&String(O.uid)===N)||f.jobs.push(Nr(E,"concept",N,"cron",`concept:${N}`))}}f.plans.concept=r,x=!0}if(ve&&ve.date===r&&f.plans.svip!==r&&(B.length&&Er(f,A,B,"cron",""),f.plans.svip=r,x=!0),ct&&ct.date===r&&f.plans.coinb!==r){if(B.length){Fa(f,A,B);let b=await S(A);for(let E of B)He(b,E.userid).exchange.need=1;$[A]=!0}f.plans.coinb=r,x=!0}if(v&&v.date===r&&Number(v.seq)>f.manualSeq){f.manualSeq=Number(v.seq);let b=Number(v.seq);if((v.type==="std"?"std":"concept")==="concept"){let N=await y("concept");f.concept.order=N.map(I=>String(I.userid));for(let I of N){let O=String(I.userid),R=f.jobs.find(z=>z.type==="concept"&&String(z.uid)===O);if(R)p.add(R.id);else{let z=Nr(I,"concept",O,"manual",`concept:${O}:m${b}`);f.jobs.unshift(z),p.add(z.id)}}N.length&&s(`[\u961F\u5217] \u624B\u52A8\u89E6\u53D1\u6982\u5FF5\u7248\u7B7E\u5230\uFF08${N.length} \u4E2A\u8D26\u53F7\uFF09`)}else B.length&&(Er(f,A,B,"manual",String(b),p),s(`[\u961F\u5217] \u624B\u52A8\u89E6\u53D1\u8C6A\u534E VIP + \u91D1\u5E01\u6279\u6B21 A\uFF08${B.length} \u4E2A\u8D26\u53F7\uFF09`));f.rr=0,x=!0}let G=new Set(B.map(b=>String(b.userid))),Ln=f.jobs.filter(b=>b.type==="chest"||b.type==="meal"||b.type==="exchange"?b.kind===A&&G.has(String(b.uid)):!0);Ln.length!==f.jobs.length&&(f.jobs=Ln,x=!0);for(let b of G)for(let E of Sr)f.jobs.some(I=>I.type===E&&I.kind===A&&String(I.uid)===b)||(f.jobs.push({id:`${E}:${A}:${b}`,type:E,kind:A,uid:b}),x=!0);if(w&&B.length&&ur()>=2){let b=await S(A),E=!1;for(let N of B){let I=He(b,N.userid);Number(I.exchange?.days||0)<2&&(I.exchange.need=1,E=!0)}E&&($[A]=!0)}let Se=p.size>0,Rt=!1;for(let b of Se?[]:Sr){if(o.left<1)break;let E=f.jobs.filter(N=>N.type===b);for(let N of E){if(o.left<1)break;let I=await h(N.kind,N.uid);if(!I){We(f,N),x=!0;continue}let O=await S(N.kind),R=He(O,I.userid),z=Date.now(),On=o.used;try{if(b==="chest"){if(R.chestExhausted||Number(R.chest||0)>=50||z<Number(R.chestNextAt||0))continue;await rn([I],s,{state:O,date:r,budget:o,part:"chest",reserve:0})}else if(b==="meal"){if(R.mealExhausted||(R.meals||[]).length>=4||!R.pendingMealId&&z<Number(R.mealNextAt||0))continue;await rn([I],s,{state:O,date:r,budget:o,part:"meal",reserve:0})}else{if(f.jobs.some(Kn=>Kn.type==="svip"&&String(Kn.uid)===String(N.uid)))continue;let Oe=Ka(R,z);if(!Oe)continue;let Jo=Number(R.exchange.days||0),Ho=(R.exchange.orders||[]).length;await gr([I],s,{state:O,date:r,budget:o,attemptKey:Oe,targetDays:2,noDelay:!0}),Va(R,o.used>On,z),(Number(R.exchange.days||0)!==Jo||(R.exchange.orders||[]).length!==Ho)&&(Rt=!0)}}catch(Oe){s(`[${b}] \u8D26\u53F7 ${Xe(N.uid)} \u5F02\u5E38\uFF1A${Oe?.message||Oe}`)}o.used>On&&($[N.kind]=!0)}}let Un=a((b,E)=>(E.trigger==="manual"?1:0)-(b.trigger==="manual"?1:0),"manualFirst"),Y=f.jobs.filter(b=>b.type==="concept"||b.type==="svip").filter(b=>!Se||p.has(b.id)).sort(Un),Z=f.jobs.filter(b=>b.type==="farm").filter(b=>!Se||p.has(b.id)).sort(Un),jo=Y.length+Z.length,Lt=Number(f.rr||0)||0,Ut=!1;async function Ot(b){let E=await h(b.kind,b.uid);if(!E){if(We(f,b),x=!0,b.type==="concept"&&!f.jobs.some(N=>N.type==="concept"))await Ar(t,f,b.trigger,await y(b.kind));else if(b.type==="svip"&&!f.jobs.some(N=>N.type==="svip")){let N=await S(b.kind);await an(t,f,N,b.kind,await y(b.kind),b.trigger)}return}try{if(b.type==="concept"){let N=await Ua(b,E,o,t);if(x=!0,N.done){We(f,b);let I=String(b.uid);f.concept.results[I]=N.result,s(`[\u6982\u5FF5] ${N.result.nickname} ${N.result.status} \u542C\u6B4C:${N.result.listen} \u5E7F\u544A:${N.result.vipClaim} \u5230\u671F:${N.result.vipExpiry}`),f.jobs.some(O=>O.type==="concept")||await Ar(t,f,b.trigger,await y(b.kind))}}else if(b.type==="svip"){let N=await Oa(b,E,o,t);if(x=!0,N.done){We(f,b);let I=String(b.uid);f.svip.results[I]=N.result,s(`[\u8C6A\u534EVIP] ${N.result.nickname} ${N.result.status} ${N.result.done}/${N.result.max}${N.result.orderNo?` \u8BA2\u5355 ${N.result.orderNo}`:""}${N.result.error?` ${N.result.error}`:""}`);let O=await S(b.kind),R=He(O,I);N.result.status==="\u5DF2\u9886\u53D6"&&(Number(R.exchange.days||0)<1&&(R.exchange.days=1),R.exchange.used[String(b.cur?.giftId||pe)]=1),R.exchange.need=1,$[b.kind]=!0,f.jobs.some(z=>z.type==="svip")||await an(t,f,O,b.kind,await y(b.kind),b.trigger)}}else{let N=await S(b.kind),I=o.used,O=await pr([E],s,{batch:b.batch,state:N,date:r,budget:o,reserve:0});o.used>I&&($[b.kind]=!0),O.done&&(We(f,b),x=!0,Rt=!0)}}catch(N){s(`[${b.type}] \u8D26\u53F7 ${Xe(b.uid)} \u5F02\u5E38\uFF1A${N?.message||N}`)}}if(a(Ot,"runBackgroundJob"),Y.length&&o.left>0){let b=Se?0:(Lt%Y.length+Y.length)%Y.length;for(let E=0;E<Y.length&&o.left>0;E+=1){let N=Y[(b+E)%Y.length];f.jobs.includes(N)&&(Ut=!0,await Ot(N))}}if(Z.length&&o.left>0){let b=Se?0:(Lt%Z.length+Z.length)%Z.length;for(let E=0;E<Z.length&&o.left>0;E+=1){let N=Z[(b+E)%Z.length];f.jobs.includes(N)&&(Ut=!0,await Ot(N))}}if(Se&&o.left>0)for(let b of Y)for(;o.left>0&&f.jobs.includes(b);){let E=o.used;if(await Ot(b),o.used===E)break}Ut&&jo>1&&(f.rr=(Lt+1)%1e6,x=!0);for(let b of Object.keys(k))$[b]&&await kr(n,k[b],b);if(x&&await n.put(vr,JSON.stringify(f)),Rt&&B.length&&!f.jobs.some(b=>b.type==="svip")&&Object.keys(f.svip.results).length>0){let b=await S(A);await an(t,f,b,A,B,"cron")}return{date:r,used:o.used,logs:i}}a(cn,"runTick");async function wt(t,e){let n=t.KG_KV,r=V();if(e==="concept"){let c=await K(n,"concept");return c.length?(await n.put(ae.concept,JSON.stringify({date:r})),{ok:!0,plan:e,date:r,count:c.length}):{ok:!1,plan:e,reason:"no concept accounts"}}let o=await K(n,"std"),i=o.length?"std":"concept",s=i==="std"?o:await K(n,"concept");if(!s.length)return{ok:!1,plan:e,reason:"no accounts"};let d=e==="svip"?ae.svip:ae.coinb;return await n.put(d,JSON.stringify({date:r})),{ok:!0,plan:e,date:r,kind:i,count:s.length}}a(wt,"markPlan");async function Br(t,e){let n=V(),r=Date.now(),o=e==="std"?"std":"concept";return await t.KG_KV.put(ae.manual,JSON.stringify({date:n,seq:r,type:o})),{date:n,seq:r,type:o}}a(Br,"markManualPlan");Fe();fe();var Hs=120,Ys="10 17 * * *",Qs="20 17 * * *",Ws="40 18 * * *",Xs=_r,md={async scheduled(t,e,n){let r=t.cron;if(r===Qs)return n.waitUntil(wt(e,"svip"));if(r===Ws)return n.waitUntil(wt(e,"coinb"));if(r===Ys)return n.waitUntil(wt(e,"concept"));if(r===Xs)return n.waitUntil(cn(e));console.warn(`[cron] unknown expression ignored: ${r}`)},async fetch(t,e,n){let r=new URL(t.url),o=r.pathname,i=li(r.searchParams.get("type"));try{switch(o){case"/":return Fo(await Zs(e));case"/login":{let{loginPage:s}=await Promise.resolve().then(()=>(ln(),dn));return Fo(s())}case"/api/qr":return t.method!=="POST"?D({ok:!1,error:"method not allowed"},405):ti(e,i);case"/api/qr/status":return ni(t,e,i);case"/api/checkin":return t.method!=="POST"?D({ok:!1,error:"method not allowed"},405):ci(t,e,i);case"/api/state":return D({state:await Ye(e.KG_KV,i)});case"/api/accounts":return t.method==="GET"?oi(e,i):t.method==="DELETE"?ai(t,e,i):D({ok:!1,error:"method not allowed"},405);case"/api/svip/status":return si(e);case"/api/coin/status":return ii(e);case"/probe":return D(await di());default:return new Response("Not Found",{status:404})}}catch(s){return console.error("unhandled error:",s),D({ok:!1,error:String(s?.message||s)},500)}}};async function Rn(t,e){return e!=="std"?"concept":(await K(t.KG_KV,"std")).length>0?"std":"concept"}a(Rn,"resolveListKind");async function Zs(t){let[e,n,r,o,i,s,d,c]=await Promise.all([Ye(t.KG_KV,"concept"),Ye(t.KG_KV,"std"),Bn(t,"concept"),Bn(t,"std"),K(t.KG_KV,"concept"),K(t.KG_KV,"std"),Pe(t.KG_KV,"concept"),Pe(t.KG_KV,"std")]),l=o.length===0&&r.length>0,u=l?i:s,g=l?d:c,{statusPage:f}=await Promise.resolve().then(()=>(ln(),dn));return f({conceptState:e,stdState:n,conceptAccounts:r,stdAccounts:l?r:o,stdFallback:l,coinRows:ei(u,g),coinState:g})}a(Zs,"renderStatus");function ei(t,e){return t.map(n=>{let r=e?.users?.[String(n.userid)]||{},o=r.exchange||{};return{nickname:n.nickname?Bt(n.nickname):it(n.userid),coins:Number(r.coins||0),balance:r.balance==null?null:Number(r.balance),days:Number(o.days||0),chest:Number(r.chest||0),meals:Array.isArray(r.meals)?r.meals.length:0,order:(o.orders||[]).slice(-1)[0]||""}})}a(ei,"buildCoinRows");async function ti(t,e){try{let n=await Xn(),r=n.body?.data?.qrcode;if(!r)return D({ok:!1,error:`\u83B7\u53D6\u4E8C\u7EF4\u7801\u5931\u8D25: ${JSON.stringify(n.body)?.slice(0,300)}`});let o=await ri(`https://h5.kugou.com/apps/loginQRCode/html/index.html?qrcode=${r}`);return await t.KG_KV.put(`qr:${r}`,JSON.stringify({created:Date.now(),type:e}),{expirationTtl:Hs}),D({ok:!0,key:r,svg:o,type:e})}catch(n){return D({ok:!1,error:String(n?.body?.msg||n?.message||n)})}}a(ti,"handleQrGen");async function ni(t,e,n){let o=new URL(t.url).searchParams.get("key");if(!o)return D({status:-1,error:"missing key"});let i=await e.KG_KV.get(`qr:${o}`);if(!i)return D({status:0});try{let s=JSON.parse(i);if(s?.type&&s.type!==n)return D({status:-1,error:"\u4E8C\u7EF4\u7801\u7C7B\u578B\u4E0D\u5339\u914D\uFF0C\u8BF7\u91CD\u65B0\u751F\u6210"})}catch{}try{let d=(await Zn(o)).body?.data||{},c=Number(d.status??1);if(c===4){let l=d.userid,u=d.token;if(l&&u){let g=String(d.nickname||"").trim();if(!g)try{g=(await ze({userid:l,token:u}))?.body?.data?.nickname||""}catch{}return await xr(e.KG_KV,{userid:l,token:u,nickname:g},n),await e.KG_KV.delete(`qr:${o}`),D({status:4,nickname:g,type:n})}return D({status:-1,error:"\u767B\u5F55\u6210\u529F\u4F46\u7F3A\u5C11 token"})}return D({status:c})}catch(s){return D({status:-1,error:String(s?.body?.msg||s?.message||s)})}}a(ni,"handleQrStatus");async function ri(t){let{toSvg:e}=await Promise.resolve().then(()=>(Vo(),Ko));return e(t)}a(ri,"renderQrSvg");function qo(t){return L(`kg:${t}`).slice(0,8)}a(qo,"opaqueId");async function Bn(t,e){let n=await K(t.KG_KV,e),r=await Ye(t.KG_KV,e),o=new Map;for(let i of r?.results||[])i.nickname&&o.set(i.nickname,i);return n.map(i=>{let s=i.nickname?Bt(i.nickname):"",d=s?o.get(s):null;return{id:qo(i.userid),nickname:s||it(i.userid),addedAt:i.addedAt||null,vipExpiry:d?.vipExpiry||"",lastStatus:d?.status||"",svipOrder:d?.orderNo||"",svipProgress:e==="std"&&d?`${d.done||0}/${d.max||5}`:""}})}a(Bn,"buildAccounts");async function oi(t,e){let n=await Bn(t,e);return D({ok:!0,type:e,count:n.length,accounts:n})}a(oi,"handleAccountsList");async function ai(t,e,n){let r={};try{r=await t.json()}catch{return D({ok:!1,error:"\u8BF7\u6C42\u4F53\u5FC5\u987B\u662F JSON"},400)}let o=String(r.id||"").trim();if(!o)return D({ok:!1,error:"\u7F3A\u5C11 id"},400);let s=(await K(e.KG_KV,n)).find(c=>qo(c.userid)===o);if(!s)return D({ok:!1,error:"\u8D26\u53F7\u4E0D\u5B58\u5728\uFF08\u53EF\u80FD\u5DF2\u5220\u9664\uFF09"},404);await yr(e.KG_KV,s.userid,n);let d=(await K(e.KG_KV,n)).length;return d===0&&await wr(e.KG_KV,n),console.log(`account deleted [${n}]: ${it(s.userid)}, remaining=${d}`),D({ok:!0,type:n,remaining:d})}a(ai,"handleAccountDelete");function Bt(t){let e=String(t??"");return e.length===0?"":e.length===1?`${e[0]}********`:e.length===2?`${e[0]}********${e[1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}a(Bt,"maskDisplayName");function it(t){let e=String(t??"");return e.length===0?"":e.length<=2?"*".repeat(e.length):e.length<=6?`${e[0]}***${e[e.length-1]}`:`${e.slice(0,3)}***${e.slice(-2)}`}a(it,"maskIdentifier");async function si(t){let{svipQuery:e}=await Promise.resolve().then(()=>(zo(),Go)),n=await Rn(t,"std"),r=await K(t.KG_KV,n),o=[];for(let i of r){let s={nickname:i.nickname?Bt(i.nickname):it(i.userid),source:n,ok:!1,eligible:!1,done:0,max:5,unitCoins:1e3,exchangeStatus:0,orderNo:"",needCoins:0,canExchange:!1,error:""};try{let{info:d,detail:c,errcode:l,raw:u}=await e(i);s.ok=d.ok,s.eligible=d.eligible,s.done=d.done,s.max=d.max,s.unitCoins=d.unitCoins,s.exchangeStatus=d.exchangeStatus,s.orderNo=d.orderNo,s.error=d.ok?"":u?.error||`errcode ${l}`,c&&(s.needCoins=c.coins,s.canExchange=c.canExchange)}catch(d){s.error=d?.body?.msg||d?.message||String(d)}o.push(s)}return D({ok:!0,source:n,count:o.length,results:o})}a(si,"handleSvipStatus");async function ii(t){let e=await Rn(t,"std"),n=await K(t.KG_KV,e),r=V(),o=be(await Pe(t.KG_KV,e),r),i=[];for(let s of n)try{i.push(await hr(s,o))}catch(d){i.push({nickname:s.nickname?Bt(s.nickname):it(s.userid),ok:!1,error:d?.body?.msg||d?.message||String(d)})}return D({ok:!0,source:e,date:r,count:i.length,results:i})}a(ii,"handleCoinStatus");async function ci(t,e,n){let r=await Rn(e,n);if((await K(e.KG_KV,r)).length===0)return D({ok:!1,error:"\u672A\u914D\u7F6E\u8D26\u53F7\uFF0C\u8BF7\u5148\u626B\u7801\u767B\u5F55"},400);let{readable:i,writable:s}=new TransformStream,d=s.getWriter(),c=new TextEncoder,l=a(g=>d.write(c.encode(g)),"write");return a(async()=>{try{let g=await Br(e,n);l(`[\u624B\u52A8] \u5DF2\u52A0\u5165\u961F\u5217\uFF1A${g.type==="std"?"\u8C6A\u534E VIP + \u91D1\u5E01\u6279\u6B21 A":"\u6982\u5FF5\u7248\u7B7E\u5230"}\uFF08${g.date}\uFF09
`);let f=await cn(e,{date:g.date,manual:g,budget:sn,onLog:a(w=>l(`${w}
`),"onLog")});l(`
\u672C\u6B21\u5DF2\u63A8\u8FDB ${f.used} \u4E2A\u5B50\u8BF7\u6C42\uFF1B\u5269\u4F59\u6B65\u9AA4\u7531\u6BCF 10 \u5206\u949F\u5B9A\u65F6\u4EFB\u52A1\u7EE7\u7EED\uFF0C\u7A0D\u540E\u5237\u65B0\u72B6\u6001\u9875\u67E5\u770B\u7ED3\u679C\u3002
`)}catch(g){try{l(`\u5F02\u5E38\u4E2D\u6B62: ${g?.message||g}
`)}catch{}}finally{try{await d.close()}catch{}}},"task")(),new Response(i,{headers:{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"}})}a(ci,"handleManualCheckin");async function di(){let t={ok:!0,tests:{}};try{let e=L("1234567890");t.tests.md5=e==="e807f1fcf82d132f9bb018ca6738a19f"?"ok":`fail: ${e}`,t.tests.md5!=="ok"&&(t.ok=!1)}catch(e){t.tests.md5=`error: ${e.message}`,t.ok=!1}try{let e=await Ke("hello kg",{key:"c24f74ca2820225badc01946dba4fdf7",iv:"adc01946dba4fdf7"}),n=await ft(e,"c24f74ca2820225badc01946dba4fdf7","adc01946dba4fdf7");t.tests.aes=n==="hello kg"?"ok":`fail: ${n}`,t.tests.aes!=="ok"&&(t.ok=!1)}catch(e){t.tests.aes=`error: ${e.message}`,t.ok=!1}try{let e=Ve({token:"abc",clienttime:17e8});t.tests.rsa=/^[0-9a-f]{256}$/.test(e)?"ok":`fail: len=${e.length}`,t.tests.rsa!=="ok"&&(t.ok=!1)}catch(e){t.tests.rsa=`error: ${e.message}`,t.ok=!1}return t.date=V(),t}a(di,"runProbe");function li(t){let e=String(t||"").toLowerCase();return e==="std"||e==="svip"||e==="music"?"std":"concept"}a(li,"normalizeType");function Fo(t){return new Response(t,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}})}a(Fo,"html");function D(t,e=200){return new Response(JSON.stringify(t),{status:e,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}})}a(D,"json");export{md as default};
//# sourceMappingURL=index.js.map
