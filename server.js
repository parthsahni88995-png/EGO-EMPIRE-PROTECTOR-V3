import http from "node:http";

const PORT = process.env.PORT || 3000;

const SCRIPT_URL =
  "https://raw.githubusercontent.com/priyashahnip-spec/V-8-PARTH-HUB/refs/heads/main/SCRIPTS-13";

// ---------- Logo (Eagle) embedded, koi extra file nahi chahiye ----------
const LOGO = Buffer.from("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", "base64");

// ---------- Settings ----------
const CACHE_MS = 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;
const RATE_LIMIT = 40;
const RATE_WINDOW_MS = 60 * 1000;

const PAGE = String.raw`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#070605">
<meta name="description" content="EGO EMPIRE Protector V3 - Premium script access">
<title>EGO EMPIRE | PROTECTOR V3</title>
<link rel="icon" type="image/png" href="/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Orbitron:wght@500;700;900&display=swap" rel="stylesheet">
<style>
:root{
 --gold:#ffe08a;--gold2:#e7bd5a;--gold3:#bb8828;
 --bg:#050505;--line:#d6ae50a0;
 --aura:"Cinzel Decorative","Orbitron","Trebuchet MS",Georgia,serif;
 --tech:"Orbitron","Segoe UI",system-ui,Arial,sans-serif;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
 margin:0;min-height:100vh;padding:28px 16px;
 display:flex;align-items:center;justify-content:center;
 background:
  radial-gradient(ellipse at 50% 0%,#5a3d1030,transparent 60%),
  radial-gradient(ellipse at 50% 100%,#3a280a35,transparent 55%),
  var(--bg);
 color:#fff;font-family:"Segoe UI",system-ui,Arial,sans-serif;overflow-x:hidden
}
.aura{
 position:fixed;width:520px;height:520px;border-radius:50%;
 background:radial-gradient(circle,#e7b94330,transparent 70%);
 filter:blur(30px);pointer-events:none;
 animation:drift 14s ease-in-out infinite alternate
}
.aura.a1{top:-120px;left:-120px}
.aura.a2{bottom:-160px;right:-140px;animation-delay:-7s}
@keyframes drift{to{transform:translate(80px,60px) scale(1.15)}}

/* cursor glow */
#cursor{
 position:fixed;width:340px;height:340px;border-radius:50%;pointer-events:none;
 background:radial-gradient(circle,#ffd96a22,transparent 65%);
 transform:translate(-50%,-50%);left:-400px;top:-400px;
 transition:left .12s linear,top .12s linear;z-index:0
}

#particles{position:fixed;inset:0;pointer-events:none;overflow:hidden}
.petal{
 position:absolute;top:-35px;color:#ffda70;
 text-shadow:0 0 12px #ffbd32;opacity:.85;
 animation:fall linear infinite
}
@keyframes fall{to{transform:translate3d(100px,110vh,0) rotate(720deg)}}

.wrap{
 position:relative;z-index:1;width:min(600px,100%);border-radius:30px;padding:1.5px;
 background:conic-gradient(from var(--a,0deg),#6b4a12,#ffe08a,#6b4a12,#3a280a,#ffe08a,#6b4a12);
 animation:spin 7s linear infinite,enter .9s ease both;
 box-shadow:0 0 90px #d6a33322
}
@property --a{syntax:"<angle>";inherits:false;initial-value:0deg}
@keyframes spin{to{--a:360deg}}
@keyframes enter{
 from{opacity:0;transform:translateY(28px) scale(.96)}
 to{opacity:1;transform:translateY(0) scale(1)}
}
.card{
 position:relative;padding:44px 30px 34px;text-align:center;border-radius:29px;
 background:linear-gradient(150deg,#2c1f09f2,#090909 55%,#1d1506f2);
 backdrop-filter:blur(22px);
 box-shadow:inset 0 0 40px #f3c85b0f
}
.card::before{
 content:"";position:absolute;inset:0;border-radius:29px;pointer-events:none;
 background:linear-gradient(115deg,transparent 40%,#ffe08a12 50%,transparent 60%);
 background-size:250% 100%;animation:shine 6s ease-in-out infinite
}
@keyframes shine{from{background-position:130% 0}to{background-position:-60% 0}}

.logo-box{position:relative;width:128px;height:128px;margin:0 auto 22px}
.logo-ring{
 position:absolute;inset:-9px;border-radius:50%;
 border:2px solid transparent;
 background:conic-gradient(from 0deg,#ffe08a,#bb8828,#ffe08a,#5a3d10,#ffe08a) border-box;
 -webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);
 -webkit-mask-composite:xor;mask-composite:exclude;
 animation:rot 6s linear infinite
}
@keyframes rot{to{transform:rotate(360deg)}}
.logo-box::after{
 content:"";position:absolute;inset:-4px;border-radius:50%;
 box-shadow:0 0 45px #e9b94366,0 0 90px #e9b94328;
 animation:glow 3s ease-in-out infinite alternate;pointer-events:none
}
@keyframes glow{from{opacity:.55}to{opacity:1}}
.logo{
 width:100%;height:100%;border-radius:50%;object-fit:cover;
 transform:scale(1.18);background:#0b0a09;
 animation:float 4s ease-in-out infinite
}
.logo-clip{width:100%;height:100%;border-radius:50%;overflow:hidden;background:#0b0a09;border:2px solid #f2cd69}
@keyframes float{50%{transform:scale(1.18) translateY(-3px)}}

h1{
 margin:0;font-family:var(--aura);
 font-size:clamp(30px,8vw,48px);font-weight:900;
 letter-spacing:4px;
 background:linear-gradient(100deg,#c28d29,#fff0b8,#e7bd5a,#fff0b8,#c28d29);
 background-size:250% 100%;
 -webkit-background-clip:text;background-clip:text;
 -webkit-text-fill-color:transparent;
 animation:gtext 5s linear infinite;
 filter:drop-shadow(0 0 18px #e5b74777)
}
@keyframes gtext{to{background-position:250% 0}}
.subtitle{
 margin:12px 0 24px;color:#dfb84e;font-family:var(--tech);
 letter-spacing:9px;font-weight:700;font-size:13px;
 text-shadow:0 0 14px #e5b74788
}
.badges{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:22px}
.badge{
 border:1px solid #d7ad5060;background:#d7ad5012;
 border-radius:30px;padding:6px 13px;font-family:var(--tech);
 color:#f5d782;font-size:9px;letter-spacing:1.5px;font-weight:700
}
.dot{display:inline-block;width:7px;height:7px;border-radius:50%;
 background:#5bf08a;box-shadow:0 0 10px #5bf08a;margin-right:6px;
 animation:pulse 1.6s infinite}
@keyframes pulse{50%{opacity:.35}}

.tag{color:#f7dfa0;font-size:13px;line-height:1.9;margin:10px 0;text-shadow:0 0 12px #e5b74744}
.tag.second{color:#d9c68f;font-size:12px}
.line{height:1px;margin:26px 0;background:linear-gradient(90deg,transparent,#e7bd5a,transparent)}
.status{
 display:inline-block;border:1px solid #d7ad5070;font-family:var(--tech);
 border-radius:30px;padding:9px 18px;font-weight:700;
 color:#f5d782;font-size:10px;letter-spacing:2px;margin-bottom:20px;
 background:linear-gradient(90deg,#d7ad5010,#d7ad5025,#d7ad5010)
}
.label{
 color:#a99564;font-size:11px;letter-spacing:3px;font-family:var(--tech);
 margin-bottom:12px;font-weight:700
}
.code{
 background:#030303;border:1px solid #d5a83f65;
 padding:18px 16px;border-radius:14px;text-align:left;
 overflow-wrap:anywhere;color:#ffe6a0;
 font:12px/1.8 Consolas,"Courier New",monospace;user-select:all;
 box-shadow:inset 0 0 25px #000
}
button{
 width:100%;margin-top:18px;padding:17px;
 border:0;border-radius:14px;cursor:pointer;position:relative;overflow:hidden;
 color:#211604;font-family:var(--tech);font-size:13px;font-weight:900;letter-spacing:2px;
 background:linear-gradient(100deg,#bb8828,#ffe08a,#c28d29);
 box-shadow:0 8px 28px #dcae4145;transition:.25s
}
button::after{
 content:"";position:absolute;top:0;left:-70%;width:45%;height:100%;
 background:linear-gradient(100deg,transparent,#fff8,transparent);
 transform:skewX(-20deg);animation:sweep 3.2s infinite
}
@keyframes sweep{to{left:140%}}
button:hover{transform:translateY(-3px);filter:brightness(1.1);box-shadow:0 12px 34px #dcae4166}
button:active{transform:scale(.98)}
button.done{background:linear-gradient(100deg,#77df91,#c3ffcf)}
.message{min-height:20px;margin-top:12px;color:#f5d782;font-size:12px}

.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:24px;text-align:left}
.step{
 border:1px solid #d7ad5035;border-radius:14px;padding:13px 12px;
 background:#d7ad5008;transition:.25s
}
.step:hover{border-color:#e7bd5a;transform:translateY(-3px);background:#d7ad5012}
.step b{display:block;color:#ffe08a;font-family:var(--tech);font-size:18px;margin-bottom:4px}
.step span{color:#bba978;font-size:11px;line-height:1.5}

.footer{margin-top:26px;color:#887348;font-size:10px;letter-spacing:3px;font-family:var(--tech)}

@media(max-width:480px){
 .card{padding:36px 18px 28px}
 .tag{font-size:11px}
 .steps{grid-template-columns:1fr}
 .subtitle{letter-spacing:5px}
}
@media(prefers-reduced-motion:reduce){
 *,*::before,*::after{animation:none!important;transition:none!important}
}
</style>
</head>
<body>
<div class="aura a1"></div><div class="aura a2"></div>
<div id="cursor"></div>
<div id="particles"></div>

<div class="wrap">
<main class="card">
 <div class="logo-box">
  <div class="logo-ring"></div>
  <div class="logo-clip"><img class="logo" src="/logo.png" alt="Ego Empire Eagle Logo" draggable="false"></div>
 </div>

 <h1>EGO EMPIRE</h1>
 <div class="subtitle">PROTECTOR V3</div>

 <div class="badges">
  <span class="badge"><i class="dot"></i>ONLINE</span>
  <span class="badge">🛡 PROTECTED</span>
  <span class="badge">⚡ FAST LOAD</span>
 </div>

 <p class="tag">🇦🇱 13_Pᴀʀᴛʜ Pᴀᴘᴀ Jɪ Oɴ Tᴏᴘ — 🇦🇱</p>
 <p class="tag second">🇦🇱 Pᴀᴘᴀ Kɪ Sᴄʀɪ𝒑ᴛ Cʜᴏʀɪ Nʜɪ Kʀ Sᴀᴋᴛᴀ Bᴇᴛᴇ 🇦🇱</p>

 <div class="line"></div>
 <div class="status">✦ EGO EMPIRE SCRIPT ACCESS ✦</div>
 <div class="label">YOUR GENERATED LOADSTRING</div>
 <div class="code" id="output"></div>
 <button id="copy">✦ COPY LOADSTRING ✦</button>
 <div class="message" id="message"></div>

 <div class="steps">
  <div class="step"><b>01</b><span>Loadstring copy karo</span></div>
  <div class="step"><b>02</b><span>Executor me paste karo</span></div>
  <div class="step"><b>03</b><span>Execute karo &amp; enjoy 👑</span></div>
 </div>

 <div class="footer">✦ EGO EMPIRE • V3 EDITION ✦</div>
</main>
</div>

<script>
(function(){
 const endpoint=location.origin+"/load";
 const generated='loadstring(game:HttpGet("'+endpoint+'"))()';
 document.getElementById("output").textContent=generated;

 const button=document.getElementById("copy");
 const message=document.getElementById("message");
 let timer;

 function finish(ok){
   clearTimeout(timer);
   if(ok){
     button.classList.add("done");
     button.textContent="✓ COPIED SUCCESSFULLY";
     message.textContent="Your loadstring has been copied!";
   }else{
     message.textContent="Select and copy the text above.";
   }
   timer=setTimeout(()=>{
     button.classList.remove("done");
     button.textContent="✦ COPY LOADSTRING ✦";
     message.textContent="";
   },2500);
 }

 button.addEventListener("click",async()=>{
   try{
     await navigator.clipboard.writeText(generated);
     finish(true);
   }catch(error){
     const field=document.createElement("textarea");
     field.value=generated;
     field.style.position="fixed";
     field.style.opacity="0";
     document.body.appendChild(field);
     field.select();
     let ok=false;
     try{ok=document.execCommand("copy");}catch(e){}
     field.remove();
     finish(ok);
   }
 });

 const container=document.getElementById("particles");
 const symbols=["✿","❀","✦","✧"];
 for(let i=0;i<40;i++){
   const p=document.createElement("span");
   p.className="petal";
   p.textContent=symbols[i%4];
   p.style.left=Math.random()*100+"%";
   p.style.animationDuration=(8+Math.random()*12)+"s";
   p.style.animationDelay=(-Math.random()*18)+"s";
   p.style.fontSize=(10+Math.random()*15)+"px";
   container.appendChild(p);
 }

 const cursor=document.getElementById("cursor");
 window.addEventListener("pointermove",e=>{
   cursor.style.left=e.clientX+"px";
   cursor.style.top=e.clientY+"px";
 },{passive:true});
})();
</script>
</body>
</html>`;

// ---------- Script fetch with cache + stale fallback ----------
let cache = { body: "", time: 0 };

async function getScript() {
  const now = Date.now();
  if (cache.body && now - cache.time < CACHE_MS) return cache.body;

  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(SCRIPT_URL, {
      headers: { "User-Agent": "EgoEmpireProtectorV3/1.0" },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("Source status " + response.status);

    const script = await response.text();
    if (!script.trim()) throw new Error("Source empty");

    cache = { body: script, time: now };
    return script;
  } catch (error) {
    console.error("Script fetch error:", error.message);
    if (cache.body) return cache.body; // GitHub down ho to purana script chalta rahe
    throw error;
  } finally {
    clearTimeout(t);
  }
}

async function sendScript(res) {
  try {
    const script = await getScript();
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(script);
  } catch {
    res.writeHead(502, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Script source unavailable. Please try again later.");
  }
}

// ---------- Simple rate limit ----------
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now > rec.reset) {
    hits.set(ip, { count: 1, reset: now + RATE_WINDOW_MS });
    return false;
  }
  rec.count++;
  return rec.count > RATE_LIMIT;
}
setInterval(() => {
  const now = Date.now();
  for (const [ip, rec] of hits) if (now > rec.reset) hits.delete(ip);
}, RATE_WINDOW_MS).unref();

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
};

// ---------- Server ----------
const server = http.createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405);
    return res.end("Method not allowed");
  }

  const pathname = new URL(req.url, "http://localhost").pathname;

  if (pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok", version: "V3" }));
  }

  if (pathname === "/logo.png" || pathname === "/favicon.ico") {
    res.writeHead(200, {
      "Content-Type": "image/png",
      "Content-Length": LOGO.length,
      "Cache-Control": "public, max-age=86400",
    });
    return res.end(req.method === "HEAD" ? undefined : LOGO);
  }

  if (pathname !== "/" && pathname !== "/load") {
    res.writeHead(404);
    return res.end("Not found");
  }

  const acceptsHtml = (req.headers.accept || "").includes("text/html");
  const isBrowser = req.headers["sec-fetch-mode"] === "navigate";

  if (pathname === "/" || acceptsHtml || isBrowser) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", ...SECURITY_HEADERS });
    return res.end(req.method === "HEAD" ? undefined : PAGE);
  }

  const ip =
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket.remoteAddress ||
    "unknown";
  if (limited(ip)) {
    res.writeHead(429, { "Content-Type": "text/plain; charset=utf-8", "Retry-After": "60" });
    return res.end("Too many requests. Please wait a minute.");
  }

  await sendScript(res);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("EGO EMPIRE PROTECTOR V3 running on port " + PORT);
});
