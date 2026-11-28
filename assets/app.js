{
const LINKS={
  twitch:"https://www.twitch.tv/carolgamerof",
  youtube:"https://www.youtube.com/@CarolGamerof",
  tiktok:"https://www.tiktok.com/@carolgamerof",
  kick:"https://kick.com/carolgamerzk",
  discord:"https://discord.gg/aYFUaDKNt9"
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
const pages=[["index.html","Início","01"],["canais.html","Canais","02"],["setup.html","Setup","03"],["galeria.html","Galeria","04"],["sobre.html","Sobre","05"],["parcerias.html","Parcerias","06"]];
const here=(location.pathname.split("/").pop()||"index.html");
const nav=document.createElement("header");
nav.className="nav";
nav.innerHTML=`<a class="brand" href="index.html"><img src="assets/carol.png" alt="">Carol<b>Gamer</b></a>
<nav class="tabs" aria-label="Páginas">${pages.map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':''}>${t}</a>`).join("")}</nav>`;
document.body.prepend(nav);
const ft=document.createElement("footer");
ft.innerHTML=`<span>© ${new Date().getFullYear()} Carol Gamer — todos os direitos reservados.<br>Site produzido por <a class="dlm" href="https://dlmstore.com.br" target="_blank" rel="noopener">Delmondes Store</a></span>
<span class="row">${Object.keys(LINKS).map(k=>`<a href="${LINKS[k]}" target="_blank" rel="noopener">${({twitch:"Twitch",youtube:"YouTube",tiktok:"TikTok",kick:"Kick",discord:"Discord"})[k]}</a>`).join(" · ")}</span>`;
document.body.append(ft);
const dc=document.createElement("a");dc.className="dc-fab";dc.href=LINKS.discord;dc.target="_blank";dc.rel="noopener";dc.innerHTML=ICON.discord+"<span>Jogar junto no Discord</span>";document.body.append(dc);
document.querySelectorAll("[data-icon]").forEach(el=>{el.insertAdjacentHTML("afterbegin",ICON[el.dataset.icon]||"")});
document.querySelectorAll("[data-link]").forEach(el=>{el.href=LINKS[el.dataset.link];el.target="_blank";el.rel="noopener"});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
/* teclas 1-6 trocam de página, como atalhos de jogo */
addEventListener("keydown",e=>{if(e.target.closest("input,textarea,select"))return;const n=+e.key;if(n>=1&&n<=pages.length)location.href=pages[n-1][0]});
}
