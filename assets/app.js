{
const LINKS={
  twitch:"https://www.twitch.tv/carolgamerof",
  youtube:"https://www.youtube.com/@CarolGamerof",
  tiktok:"https://www.tiktok.com/@carolgamerof",
  kick:"https://kick.com/carolgamerzk",
  discord:"https://discord.gg/5VgxCuqSqU"
};
const ICON={
  twitch:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 2 2.5 6v14h5v3h3l3-3h4l4.5-4.5V2H4Zm15 12.5L16.5 17H12l-3 3v-3H5V4h14v10.5ZM15 7h2v6h-2V7Zm-5 0h2v6h-2V7Z"/></svg>',
  youtube:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 7.2a3 3 0 0 0-2.1-2.1C18 4.6 12 4.6 12 4.6s-6 0-7.9.5A3 3 0 0 0 2 7.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 16.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15.1V8.9l5.2 3.1L10 15.1Z"/></svg>',
  tiktok:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.3v13.2a2.8 2.8 0 1 1-2-2.7V9.1a6.1 6.1 0 1 0 5.3 6.1V8.6a7.9 7.9 0 0 0 4.4 1.4V6.7a4.5 4.5 0 0 1-4.4-4.7Z"/></svg>',
  discord:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.6 19.6 0 0 0-4.9 1.4C.6 9 0 13.6.3 18.1a19.8 19.8 0 0 0 6 3l1.3-2a12.8 12.8 0 0 1-2-1l.5-.4a14 14 0 0 0 11.8 0l.5.4-2 1 1.3 2a19.7 19.7 0 0 0 6-3c.5-5.2-.8-9.7-3.4-13.7ZM8.7 15.3c-1.2 0-2.1-1-2.1-2.3s.9-2.3 2.1-2.3 2.1 1 2.1 2.3-.9 2.3-2.1 2.3Zm6.6 0c-1.2 0-2.1-1-2.1-2.3s.9-2.3 2.1-2.3 2.1 1 2.1 2.3-.9 2.3-2.1 2.3Z"/></svg>',
  kick:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h6v5h2V5h2V3h6v6h-2v2h-2v2h2v2h2v6h-6v-2h-2v-3H9v5H3V3Z"/></svg>'
};
const PHOTOS=[
  {k:"civil",t:"Polícia Civil",d:"Plantão na delegacia, viatura pronta e cara de quem não perdoa infração."},
  {k:"cientifica",t:"Polícia Científica",d:"Perícia em campo: olhar atento a cada detalhe da cena."},
  {k:"mar",t:"Alto-mar",d:"Braços abertos, vento no rosto e o oceano inteiro pela frente."},
  {k:"cidade",t:"Dia na cidade",d:"Óculos redondos, tatuagens e estilo próprio pelas ruas."},
  {k:"praia",t:"Fim de tarde",d:"Uma pausa entre uma ocorrência e outra."}
];
window.CG={LINKS,ICON,PHOTOS};
const pages=[["index.html","Início","01"],["canais.html","Canais","02"],["setup.html","Setup","03"],["comunidade.html","Comunidade","05"],["sobre.html","Sobre","06"],["parcerias.html","Parcerias","07"]];
const here=(location.pathname.split("/").pop()||"index.html");
const nav=document.createElement("header");
nav.className="nav";
nav.innerHTML=`<a class="brand" href="index.html"><img src="assets/carol.png" alt=""><span class="sig">Carol Gamer</span></a>
<nav class="tabs" aria-label="Páginas">${pages.map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':''}>${t}</a>`).join("")}</nav>`;
document.body.prepend(nav);
const ft=document.createElement("footer");
ft.innerHTML=`<span>© ${new Date().getFullYear()} <span class="sig sm">Carol Gamer</span> — todos os direitos reservados.<br>Site produzido por <a class="dlm" href="https://delmondesstore.squareweb.app/" target="_blank" rel="noopener">Delmondes Store</a></span>
<span class="row">${Object.keys(LINKS).map(k=>`<a href="${LINKS[k]}" target="_blank" rel="noopener">${({twitch:"Twitch",youtube:"YouTube",tiktok:"TikTok",kick:"Kick",discord:"Discord"})[k]}</a>`).join(" · ")}</span>`;
document.body.append(ft);
const dc=document.createElement("a");dc.className="dc-fab";dc.href=LINKS.discord;dc.target="_blank";dc.rel="noopener";dc.innerHTML=ICON.discord+"<span>Jogar junto no Discord</span>";dc.setAttribute("aria-label","Entrar no Discord da comunidade");document.body.append(dc);
document.querySelectorAll("[data-icon]").forEach(el=>{el.insertAdjacentHTML("afterbegin",ICON[el.dataset.icon]||"")});
document.querySelectorAll("[data-link]").forEach(el=>{el.href=LINKS[el.dataset.link];el.target="_blank";el.rel="noopener"});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));



/* fotos quase invisíveis no fundo */
{const bp=document.createElement("div");bp.className="bgph";bp.setAttribute("aria-hidden","true");
 const pos=[[-4,6,30,-8],[30,-6,26,5],[62,10,30,-4],[8,52,28,6],[44,48,30,-7],[74,58,28,4]];
 const off=pages.findIndex(p=>p[0]===here);
 bp.innerHTML=pos.map((q,i)=>{const ph=PHOTOS[(i+Math.max(off,0))%PHOTOS.length];return `<img src="assets/img/${ph.k}-t.jpg" alt="" loading="lazy" style="left:${q[0]}%;top:${q[1]}%;width:${q[2]}vw;--r:${q[3]}deg;animation-delay:${-i*7}s">`}).join("");
 document.body.prepend(bp)}
/* ===== efeitos gamer ===== */
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("h1,h2").forEach(h=>{if(h.querySelector(".sig"))return;h.classList.add("gl");h.dataset.text=h.textContent});
/* tela de boot na primeira visita da sessão */
try{if(!sessionStorage.getItem("cg-boot")&&!RM){sessionStorage.setItem("cg-boot","1");
  const b=document.createElement("div");b.className="boot";
  b.innerHTML=`<div class="boot-in"><img src="assets/carol.png" alt=""><b class="sig">Carol Gamer</b><div class="boot-bar"><i></i></div><small>Carregando a resenha...</small></div>`;
  document.body.append(b);b.addEventListener("click",()=>b.remove());setTimeout(()=>b.classList.add("out"),1500);setTimeout(()=>b.remove(),2100)}}catch(e){}
/* transição entre páginas */
const wipe=document.createElement("div");wipe.className="wipe";document.body.append(wipe);
document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||a.target||e.ctrlKey||e.metaKey||e.shiftKey)return;
  const h=a.getAttribute("href");if(!/^[a-z]+\.html$/.test(h)||RM)return;e.preventDefault();wipe.classList.add("go");setTimeout(()=>location.href=h,320)});
addEventListener("pageshow",()=>wipe.classList.remove("go"));
/* partículas */
if(!RM){const cv=document.createElement("canvas");cv.className="fx";document.body.prepend(cv);const x=cv.getContext("2d");let W,H,P=[];
  const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(60,Math.round(W/22))},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.4,v:Math.random()*.35+.1,c:Math.random()<.5?"47,123,255":(Math.random()<.5?"123,60,255":"255,79,163")}))};
  rs();addEventListener("resize",rs);
  (function loop(){x.clearRect(0,0,W,H);for(const p of P){p.y-=p.v;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle=`rgba(${p.c},.7)`;x.shadowBlur=8;x.shadowColor=`rgb(${p.c})`;x.fill()}requestAnimationFrame(loop)})()}
/* ===== detecção de live (Twitch via decapi.me, Kick via API pública) ===== */
const LIVE={twitch:false,kick:false,title:"",game:"",checked:false};
window.CG.LIVE=LIVE;
const bar=document.createElement("div");bar.className="livebar";bar.hidden=true;
nav.after(bar);
const baseTitle=document.title;
async function txt(u){const r=await fetch(u,{cache:"no-store"});if(!r.ok)throw 0;return (await r.text()).trim()}
async function check(){
  let st=null;
  try{const c=JSON.parse(sessionStorage.getItem("cg-live")||"null");if(c&&Date.now()-c.t<55000)st=c}catch(e){}
  if(!st){
    st={t:Date.now(),twitch:false,kick:false,title:"",game:""};
    const tw=txt("https://decapi.me/twitch/uptime/carolgamerof").then(async t=>{
      if(t&&!/offline|error|not found|could not/i.test(t)){st.twitch=true;st.up=t;
        const [ti,ga]=await Promise.allSettled([txt("https://decapi.me/twitch/title/carolgamerof"),txt("https://decapi.me/twitch/game/carolgamerof")]);
        if(ti.status==="fulfilled")st.title=ti.value;if(ga.status==="fulfilled")st.game=ga.value}
    }).catch(()=>{});
    const kk=fetch("https://kick.com/api/v2/channels/carolgamerzk",{headers:{Accept:"application/json"}}).then(r=>r.ok?r.json():null).then(j=>{
      const l=j&&j.livestream;if(l&&l.is_live!==false){st.kick=true;if(!st.title)st.title=l.session_title||"";if(!st.game&&l.categories&&l.categories[0])st.game=l.categories[0].name||""}
    }).catch(()=>{});
    await Promise.all([tw,kk]);
    try{sessionStorage.setItem("cg-live",JSON.stringify(st))}catch(e){}
  }
  Object.assign(LIVE,st,{checked:true});
  render();
  dispatchEvent(new CustomEvent("cg-live",{detail:LIVE}));
}
function render(){
  const on=LIVE.twitch||LIVE.kick;
  document.documentElement.toggleAttribute("data-live",on);
  document.title=(on?"🔴 AO VIVO · ":"")+baseTitle;
  bar.hidden=!on;bar.style.top=(innerWidth>700?nav.offsetHeight:0)+"px";
  if(!on){bar.innerHTML="";return}
  const where=[LIVE.twitch&&"Twitch",LIVE.kick&&"Kick"].filter(Boolean).join(" e ");
  bar.innerHTML=`<div class="lb-in"><span class="lb-av"><img src="assets/carol.png" alt=""></span>
  <div class="lb-tx"><b><span class="lb-dot"></span>Carol Gamer está ao vivo agora na ${where}</b><small></small></div>
  <div class="row">${LIVE.twitch?`<a class="btn lb-go" href="${LINKS.twitch}" target="_blank" rel="noopener">${ICON.twitch}Assistir na Twitch</a>`:""}${LIVE.kick?`<a class="btn lb-go k" href="${LINKS.kick}" target="_blank" rel="noopener">${ICON.kick}Assistir na Kick</a>`:""}</div></div>`;
  bar.querySelector("small").textContent=[LIVE.game,LIVE.title].filter(Boolean).join(" · ");
}
const start=()=>{check();setInterval(check,60000)};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else setTimeout(start,0);
/* teclas 1-6 trocam de página, como atalhos de jogo */
addEventListener("keydown",e=>{if(e.target.closest("input,textarea,select"))return;const n=+e.key;if(n>=1&&n<=pages.length)location.href=pages[n-1][0]});
}
