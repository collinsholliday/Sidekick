(() => {
  if (window.__SIDEKICK_INSTALLED__) return;
  window.__SIDEKICK_INSTALLED__ = true;

  const ROOT_ID = "sidekick-companion-root";
  if (document.getElementById(ROOT_ID)) return;

  const host = document.createElement("div");
  host.id = ROOT_ID;
  host.style.cssText = "all:initial;position:fixed;z-index:2147483647;right:14px;bottom:calc(18px + env(safe-area-inset-bottom,0px));";
  const shadow = host.attachShadow({mode:"closed"});
  const style = document.createElement("style");
  style.textContent = `
    *{box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
    .launcher{width:68px;height:68px;border:0;border-radius:50%;background:linear-gradient(145deg,#d8a6ff,#f28fbd 55%,#a78bfa);box-shadow:0 8px 28px #0005;display:grid;place-items:center;cursor:pointer;touch-action:manipulation}
    .face{width:56px;height:56px;border-radius:46% 46% 48% 48%;background:#ffd2d9;position:relative;box-shadow:inset 0 -5px 0 #f5a8b9}
    .ear{position:absolute;top:-10px;width:22px;height:25px;background:#241b32;clip-path:polygon(0 100%,15% 0,100% 85%);z-index:-1}
    .ear.left{left:1px}.ear.right{right:1px;transform:scaleX(-1)}
    .eye{position:absolute;top:22px;width:10px;height:13px;border-radius:50%;background:#30234e;box-shadow:inset 2px 2px 0 #fff}
    .eye.left{left:12px}.eye.right{right:12px}
    .cheek{position:absolute;top:36px;width:10px;height:5px;border-radius:50%;background:#f28ca6;filter:blur(2px)}
    .cheek.left{left:5px}.cheek.right{right:5px}
    .smile{position:absolute;left:24px;top:39px;width:9px;height:5px;border-bottom:2px solid #81485a;border-radius:0 0 10px 10px}
    .panel{display:none;position:absolute;right:0;bottom:78px;width:min(330px,calc(100vw - 28px));height:min(460px,68vh);background:#121a16;color:#f5efe7;border:1px solid #597461;border-radius:22px;box-shadow:0 16px 50px #0008;overflow:hidden}
    .panel.open{display:flex;flex-direction:column}
    .top{padding:13px 15px;background:#1c2a21;display:flex;align-items:center;justify-content:space-between}
    .title{font-weight:700;letter-spacing:.12em;font-size:13px}.status{font-size:10px;color:#a8c6aa}
    .close{border:0;background:transparent;color:#fff;font-size:24px;padding:0 4px}
    .body{padding:14px;overflow:auto;flex:1;font-size:14px;line-height:1.45}
    .bubble{padding:11px 12px;border-radius:15px;margin:8px 0;white-space:pre-wrap;overflow-wrap:anywhere}
    .side{background:#23352a;margin-right:18px}.you{background:#45654d;margin-left:18px}
    .hint{font-size:11px;color:#b3c0b5;margin:12px 2px}
    .row{display:flex;gap:8px;padding:10px;border-top:1px solid #34483a}
    input{min-width:0;flex:1;border:1px solid #536b58;border-radius:12px;background:#202c24;color:#fff;padding:12px;font-size:16px}
    button.send,.page{border:0;border-radius:12px;background:#a8c9a8;color:#122017;padding:10px 12px;font-weight:700}
    .page{margin:0 10px 10px;width:calc(100% - 20px);font-size:12px}
  `;
  const wrap = document.createElement("div");
  wrap.innerHTML = `
    <div class="panel" role="dialog" aria-label="SIDEKICK companion">
      <div class="top"><div><div class="title">SIDEKICK</div><div class="status">Here when you invite me</div></div><button class="close" aria-label="Close">×</button></div>
      <div class="body"><div class="bubble side">Hey. I can join you on this page. I won't read or share page content unless you ask me to.</div><div class="hint">This browser extension is an early companion interface. Connect it to your SIDEKICK app for AI conversations.</div></div>
      <button class="page">Ask SIDEKICK about this page</button>
      <form class="row"><input aria-label="Message SIDEKICK" placeholder="Say something…" autocomplete="off"><button class="send" type="submit">↑</button></form>
    </div>
    <button class="launcher" aria-label="Open SIDEKICK companion"><span class="face"><i class="ear left"></i><i class="ear right"></i><i class="eye left"></i><i class="eye right"></i><i class="cheek left"></i><i class="cheek right"></i><i class="smile"></i></span></button>
  `;
  shadow.append(style,wrap);
  document.documentElement.appendChild(host);

  const panel=shadow.querySelector(".panel"), launcher=shadow.querySelector(".launcher"), body=shadow.querySelector(".body");
  const close=()=>{panel.classList.remove("open");launcher.style.display="grid"};
  launcher.addEventListener("click",()=>{panel.classList.toggle("open");launcher.style.display=panel.classList.contains("open")?"none":"grid"});
  shadow.querySelector(".close").addEventListener("click",close);
  shadow.querySelector(".page").addEventListener("click",()=>{
    const title=document.title || "Untitled page";
    const url=location.href;
    const text=(document.querySelector("main")||document.querySelector("article")||document.body).innerText.slice(0,5000);
    const prompt="Please help me understand this webpage.\nTitle: "+title+"\nURL: "+url+"\n\nVisible page text (first 5,000 characters):\n"+text;
    const target="https://collinsholliday.github.io/Sidekick/?from=safari&prompt="+encodeURIComponent(prompt);
    window.open(target,"_blank","noopener");
    const note=document.createElement("div");note.className="bubble side";note.textContent="I opened SIDEKICK with the page details you explicitly asked to share.";body.appendChild(note);
  });
  shadow.querySelector("form").addEventListener("submit",e=>{
    e.preventDefault();const input=shadow.querySelector("input");const value=input.value.trim();if(!value)return;
    const bubble=document.createElement("div");bubble.className="bubble you";bubble.textContent=value;body.appendChild(bubble);
    const answer=document.createElement("div");answer.className="bubble side";answer.textContent="I have your message. Open the SIDEKICK app to continue with its conversation engine.";body.appendChild(answer);
    input.value="";body.scrollTop=body.scrollHeight;
  });
})();