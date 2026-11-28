{
const LINKS={
  twitch:"https://www.twitch.tv/carolgamerof",
  youtube:"https://www.youtube.com/@CarolGamerof",
  tiktok:"https://www.tiktok.com/@carolgamerof",
  kick:"https://kick.com/carolgamerzk"
};
const ICON={
  twitch:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 2 2.5 6v14h5v3h3l3-3h4l4.5-4.5V2H4Zm15 12.5L16.5 17H12l-3 3v-3H5V4h14v10.5ZM15 7h2v6h-2V7Zm-5 0h2v6h-2V7Z"/></svg>',
  youtube:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 7.2a3 3 0 0 0-2.1-2.1C18 4.6 12 4.6 12 4.6s-6 0-7.9.5A3 3 0 0 0 2 7.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 16.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15.1V8.9l5.2 3.1L10 15.1Z"/></svg>',
  tiktok:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.3v13.2a2.8 2.8 0 1 1-2-2.7V9.1a6.1 6.1 0 1 0 5.3 6.1V8.6a7.9 7.9 0 0 0 4.4 1.4V6.7a4.5 4.5 0 0 1-4.4-4.7Z"/></svg>',
  kick:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h6v5h2V5h2V3h6v6h-2v2h-2v2h2v2h2v6h-6v-2h-2v-3H9v5H3V3Z"/></svg>'
};
window.CG={LINKS,ICON};
const pages=[["index.html","Início","01"],["canais.html","Canais","02"],["setup.html","Setup","03"],["sobre.html","Sobre","04"],["parcerias.html","Parcerias","05"]];
const here=(location.pathname.split("/").pop()||"index.html");
const nav=document.createElement("header");
nav.className="nav";
nav.innerHTML=`<a class="brand" href="index.html"><img src="assets/carol.png" alt="">Carol<b>Gamer</b></a>
<nav class="tabs" aria-label="Páginas">${pages.map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':''}>${t}</a>`).join("")}</nav>`;
document.body.prepend(nav);
const ft=document.createElement("footer");
ft.innerHTML=`<span>© ${new Date().getFullYear()} Carol Gamer — todos os direitos reservados.</span>
<span class="row">${Object.keys(LINKS).map(k=>`<a href="${LINKS[k]}" target="_blank" rel="noopener">${k[0].toUpperCase()+k.slice(1)}</a>`).join(" · ")}</span>`;
document.body.append(ft);
document.querySelectorAll("[data-icon]").forEach(el=>{el.insertAdjacentHTML("afterbegin",ICON[el.dataset.icon]||"")});
document.querySelectorAll("[data-link]").forEach(el=>{el.href=LINKS[el.dataset.link];el.target="_blank";el.rel="noopener"});
/* teclas 1-5 trocam de página, como atalhos de jogo */
addEventListener("keydown",e=>{if(e.target.closest("input,textarea,select"))return;const n=+e.key;if(n>=1&&n<=pages.length)location.href=pages[n-1][0]});
}
