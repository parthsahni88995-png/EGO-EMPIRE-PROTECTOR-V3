import http from "node:http";

const PORT = process.env.PORT || 3000;

const SCRIPT_URL =
  "https://pastefy.app/aVSdZnUm/raw";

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
<meta name="theme-color" content="#0a0000">
<meta name="description" content="VALHALLA Protector V3 - Premium script access">
<title>VALHALLA | PROTECTOR V3</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Orbitron:wght@500;700;900&display=swap" rel="stylesheet">
<style>
:root{
 --red:#ff2a2a;--red2:#cc1a1a;--red3:#8b0000;--red4:#ff4444;
 --bg:#050000;--line:#ff2a2aa0;
 --aura:"Cinzel Decorative","Orbitron","Trebuchet MS",Georgia,serif;
 --tech:"Orbitron","Segoe UI",system-ui,Arial,sans-serif;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
 margin:0;min-height:100vh;padding:28px 16px;
 display:flex;align-items:center;justify-content:center;
 background:
  radial-gradient(ellipse at 50% 0%,#5a101030,transparent 60%),
  radial-gradient(ellipse at 50% 100%,#3a0a0a35,transparent 55%),
  var(--bg);
 color:#fff;font-family:"Segoe UI",system-ui,Arial,sans-serif;overflow-x:hidden
}
.aura{
 position:fixed;width:520px;height:520px;border-radius:50%;
 background:radial-gradient(circle,#e9434330,transparent 70%);
 filter:blur(30px);pointer-events:none;
 animation:drift 14s ease-in-out infinite alternate
}
.aura.a1{top:-120px;left:-120px}
.aura.a2{bottom:-160px;right:-140px;animation-delay:-7s}
@keyframes drift{to{transform:translate(80px,60px) scale(1.15)}}

/* cursor glow */
#cursor{
 position:fixed;width:340px;height:340px;border-radius:50%;pointer-events:none;
 background:radial-gradient(circle,#ff2a2a22,transparent 65%);
 transform:translate(-50%,-50%);left:-400px;top:-400px;
 transition:left .12s linear,top .12s linear;z-index:0
}

#particles{position:fixed;inset:0;pointer-events:none;overflow:hidden}
.petal{
 position:absolute;top:-35px;color:#ff4444;
 text-shadow:0 0 12px #ff2a2a;opacity:.85;
 animation:fall linear infinite
}
@keyframes fall{to{transform:translate3d(100px,110vh,0) rotate(720deg)}}

.wrap{
 position:relative;z-index:1;width:min(600px,100%);border-radius:30px;padding:1.5px;
 background:conic-gradient(from var(--a,0deg),#4a1212,#ff2a2a,#4a1212,#1a0505,#ff2a2a,#4a1212);
 animation:spin 7s linear infinite,enter .9s ease both;
 box-shadow:0 0 90px #d6333322
}
@property --a{syntax:"<angle>";inherits:false;initial-value:0deg}
@keyframes spin{to{--a:360deg}}
@keyframes enter{
 from{opacity:0;transform:translateY(28px) scale(.96)}
 to{opacity:1;transform:translateY(0) scale(1)}
}
.card{
 position:relative;padding:44px 30px 34px;text-align:center;border-radius:29px;
 background:linear-gradient(150deg,#2c0909f2,#090000 55%,#1d0606f2);
 backdrop-filter:blur(22px);
 box-shadow:inset 0 0 40px #f35b5b0f
}
.card::before{
 content:"";position:absolute;inset:0;border-radius:29px;pointer-events:none;
 background:linear-gradient(115deg,transparent 40%,#ff2a2a12 50%,transparent 60%);
 background-size:250% 100%;animation:shine 6s ease-in-out infinite
}
@keyframes shine{from{background-position:130% 0}to{background-position:-60% 0}}

.logo-box{position:relative;width:180px;height:80px;margin:0 auto 22px;display:flex;align-items:center;justify-content:center}
.logo-text{
 font-family:var(--aura);font-size:clamp(28px,7vw,42px);font-weight:900;
 letter-spacing:6px;
 background:linear-gradient(100deg,#8b0000,#ff2a2a,#ff6666,#ff2a2a,#8b0000);
 background-size:250% 100%;
 -webkit-background-clip:text;background-clip:text;
 -webkit-text-fill-color:transparent;
 animation:gtext 5s linear infinite;
 filter:drop-shadow(0 0 18px #e7474777);
 text-transform:uppercase
}
@keyframes gtext{to{background-position:250% 0}}

h1{
 margin:0;font-family:var(--aura);
 font-size:clamp(30px,8vw,48px);font-weight:900;
 letter-spacing:4px;
 background:linear-gradient(100deg,#8b0000,#ff2a2a,#ff6666,#ff2a2a,#8b0000);
 background-size:250% 100%;
 -webkit-background-clip:text;background-clip:text;
 -webkit-text-fill-color:transparent;
 animation:gtext 5s linear infinite;
 filter:drop-shadow(0 0 18px #e7474777)
}
.subtitle{
 margin:12px 0 24px;color:#ff4444;font-family:var(--tech);
 letter-spacing:9px;font-weight:700;font-size:13px;
 text-shadow:0 0 14px #e7474788
}
.badges{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:22px}
.badge{
 border:1px solid #d7505060;background:#d7505012;
 border-radius:30px;padding:6px 13px;font-family:var(--tech);
 color:#f58282;font-size:9px;letter-spacing:1.5px;font-weight:700
}
.dot{display:inline-block;width:7px;height:7px;border-radius:50%;
 background:#5bf08a;box-shadow:0 0 10px #5bf08a;margin-right:6px;
 animation:pulse 1.6s infinite}
@keyframes pulse{50%{opacity:.35}}

.tag{color:#f7a0a0;font-size:13px;line-height:1.9;margin:10px 0;text-shadow:0 0 12px #e7474744}
.tag.second{color:#d98f8f;font-size:12px}
.line{height:1px;margin:26px 0;background:linear-gradient(90deg,transparent,#e75a5a,transparent)}
.status{
 display:inline-block;border:1px solid #d7505070;font-family:var(--tech);
 border-radius:30px;padding:9px 18px;font-weight:700;
 color:#f58282;font-size:10px;letter-spacing:2px;margin-bottom:20px;
 background:linear-gradient(90deg,#d7505010,#d7505025,#d7505010)
}
.label{
 color:#a96464;font-size:11px;letter-spacing:3px;font-family:var(--tech);
 margin-bottom:12px;font-weight:700
}
.code{
 background:#030000;border:1px solid #d53f3f65;
 padding:18px 16px;border-radius:14px;text-align:left;
 overflow-wrap:anywhere;color:#ffa0a0;
 font:12px/1.8 Consolas,"Courier New",monospace;user-select:all;
 box-shadow:inset 0 0 25px #000
}
button{
 width:100%;margin-top:18px;padding:17px;
 border:0;border-radius:14px;cursor:pointer;position:relative;overflow:hidden;
 color:#210404;font-family:var(--tech);font-size:13px;font-weight:900;letter-spacing:2px;
 background:linear-gradient(100deg,#8b0000,#ff2a2a,#cc1a1a);
 box-shadow:0 8px 28px #dc414145;transition:.25s
}
button::after{
 content:"";position:absolute;top:0;left:-70%;width:45%;height:100%;
 background:linear-gradient(100deg,transparent,#fff8,transparent);
 transform:skewX(-20deg);animation:sweep 3.2s infinite
}
@keyframes sweep{to{left:140%}}
button:hover{transform:translateY(-3px);filter:brightness(1.1);box-shadow:0 12px 34px #dc414166}
button:active{transform:scale(.98)}
button.done{background:linear-gradient(100deg,#77df91,#c3ffcf)}
.message{min-height:20px;margin-top:12px;color:#f58282;font-size:12px}

.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:24px;text-align:left}
.step{
 border:1px solid #d7505035;border-radius:14px;padding:13px 12px;
 background:#d7505008;transition:.25s
}
.step:hover{border-color:#e75a5a;transform:translateY(-3px);background:#d7505012}
.step b{display:block;color:#ff2a2a;font-family:var(--tech);font-size:18px;margin-bottom:4px}
.step span{color:#bb7878;font-size:11px;line-height:1.5}

.footer{margin-top:26px;color:#884848;font-size:10px;letter-spacing:3px;font-family:var(--tech)}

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
  <div class="logo-text">VALHALLA</div>
 </div>

 <h1>VALHALLA</h1>
 <div class="subtitle">PROTECTOR V3</div>

 <div class="badges">
  <span class="badge"><i class="dot"></i>ONLINE</span>
  <span class="badge">🛡 PROTECTED</span>
  <span class="badge">⚡ FAST LOAD</span>
 </div>

 <p class="tag">🇦🇱 13_Pᴀʀᴛʜ Pᴀᴘᴀ Jɪ Oɴ Tᴏᴘ — 🇦🇱</p>
 <p class="tag second">🇦🇱 Pᴀᴘᴀ Kɪ Sᴄʀɪᴘᴛ Cʜᴏʀɪ Nʜɪ Kʀ Sᴀᴋᴛᴀ Bᴇᴛᴇ 🇦🇱</p>

 <div class="line"></div>
 <div class="status">✦ VALHALLA SCRIPT ACCESS ✦</div>
 <div class="label">YOUR GENERATED LOADSTRING</div>
 <div class="code" id="output"></div>
 <button id="copy">✦ COPY LOADSTRING ✦</button>
 <div class="message" id="message"></div>

 <div class="steps">
  <div class="step"><b>01</b><span>Loadstring copy karo</span></div>
  <div class="step"><b>02</b><span>Executor me paste karo</span></div>
  <div class="step"><b>03</b><span>Execute karo &amp; enjoy 👑</span></div>
 </div>

 <div class="footer">✦ VALHALLA • V3 EDITION ✦</div>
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
      headers: { "User-Agent": "ValhallaProtectorV3/1.0" },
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

  // Logo removed — no more /logo.png endpoint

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
  console.log("VALHALLA PROTECTOR V3 running on port " + PORT);
});
