{
/* ===== conteúdo editável (content/site.js) + pré-visualização do painel ===== */
let S=window.SITE||{};
try{if(/[?&]preview=1/.test(location.search)){const d=JSON.parse(localStorage.getItem("cg-draft")||"null");if(d)S=window.SITE=d;document.documentElement.setAttribute("data-preview","")}}catch(e){}
const get=(p,o=S)=>p.split(".").reduce((a,k)=>a==null?a:a[k],o);
const LINKS=Object.assign({},S.links||{});
const LIVEU=S.live||{};
const BR=S.brand||{name:"Carol Gamer"};
/* tema */
{const T=S.theme||{},r=document.documentElement.style;
 for(const k of["bg","blue","blue2","vio","pink"])if(T[k])r.setProperty("--"+k,T[k]);
 if(T.sigFont){r.setProperty("--sigf",`"${T.sigFont}"`);if(T.sigFont!=="Allura"){const l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family="+encodeURIComponent(T.sigFont)+"&display=swap";document.head.append(l)}}
 if(T.bgImage)document.body.style.backgroundImage=`radial-gradient(900px 600px at 85% -10%,rgba(47,123,255,.22),transparent 60%),radial-gradient(700px 500px at -10% 110%,rgba(123,60,255,.25),transparent 60%),url("${T.bgImage}")`;
 if(T.grid===false)document.documentElement.classList.add("nogrid");}
const ICON={
  twitch:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 2 2.5 6v14h5v3h3l3-3h4l4.5-4.5V2H4Zm15 12.5L16.5 17H12l-3 3v-3H5V4h14v10.5ZM15 7h2v6h-2V7Zm-5 0h2v6h-2V7Z"/></svg>',
  youtube:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 7.2a3 3 0 0 0-2.1-2.1C18 4.6 12 4.6 12 4.6s-6 0-7.9.5A3 3 0 0 0 2 7.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 16.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15.1V8.9l5.2 3.1L10 15.1Z"/></svg>',
  tiktok:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.3v13.2a2.8 2.8 0 1 1-2-2.7V9.1a6.1 6.1 0 1 0 5.3 6.1V8.6a7.9 7.9 0 0 0 4.4 1.4V6.7a4.5 4.5 0 0 1-4.4-4.7Z"/></svg>',
  discord:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.6 19.6 0 0 0-4.9 1.4C.6 9 0 13.6.3 18.1a19.8 19.8 0 0 0 6 3l1.3-2a12.8 12.8 0 0 1-2-1l.5-.4a14 14 0 0 0 11.8 0l.5.4-2 1 1.3 2a19.7 19.7 0 0 0 6-3c.5-5.2-.8-9.7-3.4-13.7ZM8.7 15.3c-1.2 0-2.1-1-2.1-2.3s.9-2.3 2.1-2.3 2.1 1 2.1 2.3-.9 2.3-2.1 2.3Zm6.6 0c-1.2 0-2.1-1-2.1-2.3s.9-2.3 2.1-2.3 2.1 1 2.1 2.3-.9 2.3-2.1 2.3Z"/></svg>',
  livepix:'<svg class="ani" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/><path d="M12 14.2s-3.6-2.2-3.6-4.6a1.9 1.9 0 0 1 3.6-.9 1.9 1.9 0 0 1 3.6.9c0 2.4-3.6 4.6-3.6 4.6z" fill="currentColor" stroke="none"><animateTransform attributeName="transform" type="scale" values="1;1.18;1;1.1;1" additive="sum" dur="1.3s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;-2.2 -1.8;0 0;-1.2 -1;0 0" additive="sum" dur="1.3s" repeatCount="indefinite"/></path></svg>',
  instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/></svg>',
  facebook:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>',
  threads:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.7 11.1c-.1 0-.2-.1-.3-.1-.2-3-1.8-4.7-4.6-4.7-1.7 0-3.1.7-3.9 2l1.5 1c.6-.9 1.6-1.1 2.4-1.1 1 0 1.7.3 2.1.9.3.4.5 1 .6 1.7-.8-.1-1.6-.2-2.5-.1-2.5.1-4.1 1.6-4 3.6.1 1 .6 1.9 1.4 2.4.7.5 1.7.7 2.7.6 1.3-.1 2.3-.6 3-1.5.5-.7.9-1.6 1-2.7.6.4 1.1.8 1.3 1.4.5 1 .5 2.7-.8 4-1.2 1.2-2.6 1.7-4.7 1.7-2.3 0-4.1-.8-5.2-2.2-1.1-1.4-1.6-3.3-1.7-5.8.1-2.5.6-4.4 1.7-5.8C7.7 5 9.5 4.3 11.8 4.3c2.4 0 4.2.7 5.4 2.2.6.7 1 1.6 1.3 2.6l1.8-.5c-.4-1.3-.9-2.4-1.7-3.3C17.1 3.3 14.8 2.4 11.8 2.4h0c-3 0-5.3.9-6.8 2.8C3.6 6.9 2.9 9.2 2.9 12c0 2.8.7 5.1 2.1 6.8 1.5 1.9 3.8 2.8 6.8 2.8h0c2.6 0 4.5-.7 6-2.2 2-2 2-4.6 1.3-6.1-.5-1-1.3-1.8-2.4-2.2zm-4.4 4.3c-1.1.1-2.2-.4-2.3-1.3 0-.7.5-1.5 2.1-1.6h.6c.6 0 1.2.1 1.7.2-.2 2.3-1.3 2.6-2.1 2.7z"/></svg>',
  whatsapp:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.6-.5-1-1.1-1.3-1.7-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.6.6-.9 1.4-.9 2.2 0 .9.4 1.8 1 2.6 1.1 1.6 2.5 2.8 4.2 3.5 1.1.4 1.9.5 2.6.4.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
  kick:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h6v5h2V5h2V3h6v6h-2v2h-2v2h2v2h2v6h-6v-2h-2v-3H9v5H3V3Z"/></svg>'
};
const PHOTOS=(S.photos||[]);
const UI={
  arrow:'<svg class="ui ui-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  left:'<svg class="ui ui-l" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  right:'<svg class="ui ui-r" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  gem:'<svg class="ui ui-gem" viewBox="0 0 24 24"><path d="M12 2l8 10-8 10-8-10z" fill="currentColor"/><path d="M12 2l3 10-3 10-3-10z" fill="#fff" opacity=".35"/></svg>',
  check:'<svg class="ui ui-check" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};
window.CG={LINKS,ICON,PHOTOS,UI,S,get};
window.CG.SOCIAL=["instagram","facebook","x","threads","whatsapp"];
const A=(d,extra="")=>`<svg class="ui ani" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"${extra}>${d}</svg>`;
const OP=(v,dur,b="0s")=>`<animate attributeName="opacity" values="${v}" dur="${dur}" begin="${b}" repeatCount="indefinite"/>`;
Object.assign(UI,{
  home:A(`<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/><rect x="10.5" y="9" width="3" height="2.5" fill="currentColor" stroke="none">${OP("1;.2;1","2s")}</rect>`),
  tv:A(`<rect x="3" y="8" width="18" height="12" rx="2"/><g><path d="M12 8 8 3M12 8l4-5"/><animateTransform attributeName="transform" type="rotate" values="-8 12 8;8 12 8;-8 12 8" dur="2.4s" repeatCount="indefinite"/></g><circle cx="12" cy="14" r="2" fill="currentColor">${OP("1;.3;1","1.2s")}</circle>`),
  chip:A(`<rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/><rect x="9.5" y="9.5" width="5" height="5" fill="currentColor" stroke="none">${OP("1;.25;1","1.4s")}</rect>`),
  users:A(`<g><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><animateTransform attributeName="transform" type="translate" values="0 0;0 -1;0 0" dur="1.6s" repeatCount="indefinite"/></g><g><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2c3 0 5.5 2.2 5.5 5.8"/><animateTransform attributeName="transform" type="translate" values="0 -1;0 0;0 -1" dur="1.6s" repeatCount="indefinite"/></g>`),
  user:A(`<circle cx="12" cy="8" r="3.5"/><path d="M5 21c0-4 3.1-7 7-7s7 3 7 7"/><circle cx="12" cy="8" r="3.5" stroke-width="1"><animate attributeName="r" values="3.5;7" dur="2s" repeatCount="indefinite"/>${OP("1;0","2s")}</circle>`),
  deal:A(`<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12h18"/><path d="M10 12v2h4v-2" stroke-width="1.6"><animateTransform attributeName="transform" type="translate" values="0 0;0 1;0 0" dur="1.4s" repeatCount="indefinite"/></path>`),
  pad:A(`<path d="M7 7h10a5 5 0 0 1 4.6 7l-1 2.3a2.3 2.3 0 0 1-3.8.6L14.5 15h-5l-2.3 1.9a2.3 2.3 0 0 1-3.8-.6l-1-2.3A5 5 0 0 1 7 7z"/><path d="M8 10v3M6.5 11.5h3"/><circle cx="15.5" cy="10.5" r=".9" fill="currentColor">${OP("1;.2;1","1s")}</circle><circle cx="17.5" cy="12.5" r=".9" fill="currentColor">${OP("1;.2;1","1s",".5s")}</circle>`),
  bell:A(`<g><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/><animateTransform attributeName="transform" type="rotate" values="0 12 4;14 12 4;-12 12 4;8 12 4;0 12 4;0 12 4" dur="2.2s" repeatCount="indefinite"/></g>`),
  chat:A(`<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1z"/><circle cx="8.5" cy="11" r="1.1" fill="currentColor">${OP("1;.2;1","1.2s")}</circle><circle cx="12" cy="11" r="1.1" fill="currentColor">${OP("1;.2;1","1.2s",".2s")}</circle><circle cx="15.5" cy="11" r="1.1" fill="currentColor">${OP("1;.2;1","1.2s",".4s")}</circle>`),
  pin:A(`<ellipse cx="12" cy="21" rx="4" ry="1" fill="currentColor" stroke="none" opacity=".4"/><g><path d="M12 18s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="8" r="2"/><animateTransform attributeName="transform" type="translate" values="0 0;0 -2.5;0 0" dur="1.2s" repeatCount="indefinite"/></g>`),
  city:A(`<path d="M3 21h18M5 21V9h5v12M10 21V4h7v17M17 21v-8h3v8"/><rect x="12" y="7" width="1.6" height="1.6" fill="currentColor" stroke="none">${OP("1;.15;1","1.8s")}</rect><rect x="14.4" y="11" width="1.6" height="1.6" fill="currentColor" stroke="none">${OP(".15;1;.15","1.8s")}</rect><rect x="6.7" y="12" width="1.6" height="1.6" fill="currentColor" stroke="none">${OP("1;.15;1","2.4s",".6s")}</rect>`),
  mega:A(`<path d="M3 10v4h3l7 4V6L6 10z"/><path d="M16 9.5a3.5 3.5 0 0 1 0 5">${OP("1;.2;1","1.2s")}</path><path d="M18.5 7a7 7 0 0 1 0 10">${OP(".2;1;.2","1.2s")}</path>`),
  cal:A(`<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M12 12.5l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z" fill="currentColor" stroke="none"><animateTransform attributeName="transform" type="rotate" from="0 12 16" to="360 12 16" dur="4s" repeatCount="indefinite"/></path>`),
  spark:A(`<path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" fill="currentColor" stroke="none"><animateTransform attributeName="transform" type="scale" values="1;.75;1" additive="sum" dur="1.6s" repeatCount="indefinite"/></path><circle cx="19" cy="5" r="1.2" fill="currentColor" stroke="none">${OP("0;1;0","1.6s")}</circle>`),
  send:A(`<g><path d="M21 3 3 10.5l7 2.5 2.5 7z"/><path d="M21 3 10 13"/><animateTransform attributeName="transform" type="translate" values="0 0;1.5 -1.5;0 0" dur="1.2s" repeatCount="indefinite"/></g>`),
  star:A(`<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z" fill="currentColor" stroke="none"><animateTransform attributeName="transform" type="rotate" values="0 12 12;20 12 12;-20 12 12;0 12 12" dur="2.4s" repeatCount="indefinite"/></path>`),
  wave:A(`<circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7">${OP("1;.2;1","1.4s")}</path><path d="M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8">${OP(".2;1;.2","1.4s")}</path>`),
  play:A(`<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"><animateTransform attributeName="transform" type="scale" values="1;1.15;1" additive="sum" dur="1.2s" repeatCount="indefinite"/></path>`),
  shield:A(`<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke-dasharray="12"><animate attributeName="stroke-dashoffset" values="12;0;0;12" dur="2.4s" repeatCount="indefinite"/></path>`),
  head:A(`<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/><path d="M10 16v2"><animate attributeName="d" values="M10 16v2;M10 14v6;M10 16v2" dur=".8s" repeatCount="indefinite"/></path><path d="M14 16v2"><animate attributeName="d" values="M14 15v4;M14 16.5v1;M14 15v4" dur=".8s" repeatCount="indefinite"/></path>`)
});

const pages=[["index.html","Início","home"],["canais.html","Canais","tv"],["cidade.html","Cidade","city"],["setup.html","Setup","chip"],["comunidade.html","Comunidade","users"],["sobre.html","Sobre","user"],["parcerias.html","Parcerias","deal"]];
const here=(location.pathname.split("/").pop()||"index.html");
const esc=v=>String(v==null?"":v).replace(/[&<>"\x27]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","\x27":"&#39;"})[c]);
window.CG.esc=esc;
const nav=document.createElement("header");
nav.className="nav";
nav.innerHTML=`<a class="brand" href="index.html"><img src="${esc(BR.avatarSm||BR.avatar)}" alt="" width="38" height="38"><span class="sig">${esc(BR.name)}</span></a>
<nav class="tabs" aria-label="Páginas">${pages.map(([h,t,i])=>`<a href="${h}" aria-label="${t}" title="${t}"${h===here?' aria-current="page"':''}>${UI[i]}<span>${t}</span></a>`).join("")}</nav>`;
document.body.prepend(nav);
const ft=document.createElement("footer");
const NM={twitch:"Twitch",youtube:"YouTube",tiktok:"TikTok",kick:"Kick",discord:"Discord",livepix:"LivePix",instagram:"Instagram",facebook:"Facebook",x:"X",threads:"Threads",whatsapp:"WhatsApp"};
const CR=S.credit||{};
ft.innerHTML=`<span>© ${new Date().getFullYear()} <span class="sig sm">${esc(BR.name)}</span> — todos os direitos reservados.${CR.name?`<br>Site produzido por <a class="dlm" href="${esc(CR.url)}" target="_blank" rel="noopener">${esc(CR.name)}</a>`:""}</span>
<span class="socs">${Object.keys(NM).filter(k=>LINKS[k]&&ICON[k]).map(k=>`<a href="${esc(LINKS[k])}" target="_blank" rel="noopener" aria-label="${NM[k]}" title="${NM[k]}">${ICON[k]}</a>`).join("")}</span>`;
document.body.append(ft);
const dc=document.createElement("a");dc.className="dc-fab";dc.href=LINKS.discord||"comunidade.html";dc.target="_blank";dc.rel="noopener";dc.innerHTML=ICON.discord+"<span>Jogar junto no Discord</span>";dc.setAttribute("aria-label","Entrar no Discord da comunidade");document.body.append(dc);
/* esconde o botão do Discord quando o rodapé aparece, pra não cobrir os links */
new IntersectionObserver(es=>es.forEach(x=>dc.classList.toggle("away",x.isIntersecting))).observe(ft);
const lk=document.createElement("a");lk.className="lock";lk.href="admin.html";lk.setAttribute("aria-label","Área administrativa");lk.title="Área administrativa";
lk.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="16" r="1.3" fill="currentColor"/></svg>';document.body.append(lk);
if(document.documentElement.hasAttribute("data-preview")){const pv=document.createElement("div");pv.className="pvbar";pv.textContent="Pré-visualização do painel — ainda não publicado";document.body.append(pv)}
/* textos, imagens e links vindos do painel */
document.querySelectorAll("[data-t]").forEach(el=>{const v=get(el.dataset.t);if(v!=null&&v!=="")el.textContent=v});
document.querySelectorAll("[data-src]").forEach(el=>{const v=get(el.dataset.src);if(v)el.src=v});
document.querySelectorAll("[data-name]").forEach(el=>{el.textContent=BR.name});
document.querySelectorAll("[data-handle]").forEach(el=>{el.textContent=BR.handle||""});
document.querySelectorAll("[data-avatar]").forEach(el=>{el.src=BR.avatar});
document.querySelectorAll("[data-email]").forEach(el=>{el.textContent=(S.contact||{}).email||""});
document.querySelectorAll("[data-icon]").forEach(el=>{el.insertAdjacentHTML("afterbegin",ICON[el.dataset.icon]||"")});
document.querySelectorAll("[data-ui]").forEach(el=>{el.innerHTML=UI[el.dataset.ui]||""});
document.querySelectorAll("[data-link]").forEach(el=>{const u=LINKS[el.dataset.link];if(!u){el.hidden=true;return}el.href=u;el.target="_blank";el.rel="noopener"});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));



/* ===== efeitos gamer ===== */
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(RM)setTimeout(()=>document.querySelectorAll("svg").forEach(v=>v.pauseAnimations&&v.pauseAnimations()),50);
document.querySelectorAll("h1,h2").forEach(h=>{if(h.querySelector(".sig"))return;h.classList.add("gl");h.dataset.text=h.textContent});
/* tela de boot na primeira visita da sessão */
try{if((S.theme||{}).boot!==false&&!sessionStorage.getItem("cg-boot")&&!RM){sessionStorage.setItem("cg-boot","1");
  const b=document.createElement("div");b.className="boot";
  b.innerHTML=`<div class="boot-in"><img src="${esc(BR.avatar)}" alt=""><b class="sig">${esc(BR.name)}</b><div class="boot-bar"><i></i></div><small>Carregando a resenha...</small></div>`;
  document.body.append(b);b.addEventListener("click",()=>b.remove());setTimeout(()=>b.classList.add("out"),650);setTimeout(()=>b.remove(),1000)}}catch(e){}
/* transição entre páginas */
const wipe=document.createElement("div");wipe.className="wipe";document.body.append(wipe);
document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||a.target||e.ctrlKey||e.metaKey||e.shiftKey)return;
  const h=a.getAttribute("href");if(!/^[a-z]+\.html$/.test(h)||RM)return;e.preventDefault();wipe.classList.add("go");setTimeout(()=>location.href=h,140)});
addEventListener("pageshow",()=>wipe.classList.remove("go"));
/* pré-carrega a próxima página ao passar o mouse */
const pf=new Set();document.addEventListener("pointerover",e=>{const a=e.target.closest("a[href$='.html']");if(!a)return;const h=a.getAttribute("href");if(pf.has(h))return;pf.add(h);const l=document.createElement("link");l.rel="prefetch";l.href=h;document.head.append(l)},{passive:true});
/* ícones SVG animados: só animam quando visíveis; no menu, só a aba atual e a que está sob o mouse */
setTimeout(()=>{
  const io2=new IntersectionObserver(es=>es.forEach(x=>{const v=x.target;if(!v.pauseAnimations||v.dataset.hold)return;x.isIntersecting?v.unpauseAnimations():v.pauseAnimations()}));
  document.querySelectorAll("svg.ani").forEach(v=>io2.observe(v));
  document.querySelectorAll(".tabs a").forEach(a=>{const v=a.querySelector("svg");if(!v||a.hasAttribute("aria-current"))return;v.dataset.hold=1;v.pauseAnimations&&v.pauseAnimations();
    a.addEventListener("mouseenter",()=>v.unpauseAnimations());a.addEventListener("mouseleave",()=>v.pauseAnimations())});
},60);
/* partículas leves */
if(!RM&&innerWidth>700&&(S.theme||{}).particles!==false){const cv=document.createElement("canvas");cv.className="fx";document.body.prepend(cv);const x=cv.getContext("2d");let W,H,P=[],last=0;
  const C=["rgba(47,123,255,.7)","rgba(123,60,255,.7)","rgba(255,79,163,.7)"];
  const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:28},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.6,v:Math.random()*.5+.2,c:C[Math.random()*3|0]}))};
  rs();addEventListener("resize",rs);
  (function loop(t){requestAnimationFrame(loop);if(document.hidden||t-last<33)return;last=t;x.clearRect(0,0,W,H);for(const p of P){p.y-=p.v;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}x.fillStyle=p.c;x.fillRect(p.x,p.y,p.r*1.6,p.r*1.6)}})(0)}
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
    const tw=!LIVEU.twitch?Promise.resolve():txt("https://decapi.me/twitch/uptime/"+encodeURIComponent(LIVEU.twitch||"")).then(async t=>{
      if(t&&!/offline|error|not found|could not/i.test(t)){st.twitch=true;st.up=t;
        const [ti,ga]=await Promise.allSettled([txt("https://decapi.me/twitch/title/"+encodeURIComponent(LIVEU.twitch)),txt("https://decapi.me/twitch/game/"+encodeURIComponent(LIVEU.twitch))]);
        if(ti.status==="fulfilled")st.title=ti.value;if(ga.status==="fulfilled")st.game=ga.value}
    }).catch(()=>{});
    const kk=!LIVEU.kick?Promise.resolve():fetch("https://kick.com/api/v2/channels/"+encodeURIComponent(LIVEU.kick),{headers:{Accept:"application/json"}}).then(r=>r.ok?r.json():null).then(j=>{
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
  document.title=(on?"AO VIVO · ":"")+baseTitle;
  favLive(on);
  bar.hidden=!on;bar.style.top=(innerWidth>700?nav.offsetHeight:0)+"px";
  if(!on){bar.innerHTML="";return}
  const where=[LIVE.twitch&&"Twitch",LIVE.kick&&"Kick"].filter(Boolean).join(" e ");
  bar.innerHTML=`<div class="lb-in"><span class="lb-av"><img src="${esc(BR.avatar)}" alt=""></span>
  <div class="lb-tx"><b><span class="lb-dot"></span>${esc(BR.name)} está ao vivo agora na ${where}</b><small></small></div>
  <div class="row">${LIVE.twitch?`<a class="btn lb-go" href="${esc(LINKS.twitch)}" target="_blank" rel="noopener">${ICON.twitch}Assistir na Twitch</a>`:""}${LIVE.kick?`<a class="btn lb-go k" href="${esc(LINKS.kick)}" target="_blank" rel="noopener">${ICON.kick}Assistir na Kick</a>`:""}${LINKS.livepix?`<a class="btn lb-go px" href="${esc(LINKS.livepix)}" target="_blank" rel="noopener">${ICON.livepix}Mandar mensagem</a>`:""}</div></div>`;
  bar.querySelector("small").textContent=[LIVE.game,LIVE.title].filter(Boolean).join(" · ");
}
function favLive(on){const l=document.querySelector("link[rel=icon][sizes='32x32']")||document.querySelector("link[rel=icon]");if(!l)return;
  if(!on){l.href="assets/favicon-32.png";return}
  const im=new Image();im.onload=()=>{const c=document.createElement("canvas");c.width=c.height=64;const x=c.getContext("2d");
    x.save();x.beginPath();x.arc(32,32,30,0,7);x.clip();x.drawImage(im,0,0,64,64);x.restore();
    x.beginPath();x.arc(50,14,12,0,7);x.fillStyle="#ff2d55";x.fill();x.lineWidth=4;x.strokeStyle="#0b0614";x.stroke();
    try{l.href=c.toDataURL()}catch(e){}};im.src=BR.avatar}
const start=()=>{check();setInterval(check,60000)};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else setTimeout(start,0);
/* teclas 1-7 trocam de página, como atalhos de jogo */
addEventListener("keydown",e=>{if(e.target.closest("input,textarea,select"))return;const n=+e.key;if(n>=1&&n<=pages.length)location.href=pages[n-1][0]});
}
