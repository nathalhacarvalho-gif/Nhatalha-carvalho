const titles = [
 {n:"Verity",slug:"verity",kind:"Filme",year:"2026",genre:"Suspense psicológico",page:"detalhe-verity.html",sub:"UM MANUSCRITO. MUITOS SEGREDOS.",section:"trending",poster:"img/posters/verity.jpg"},
 {n:"Behemoth!",slug:"behemoth",kind:"Filme",year:"2026",genre:"Drama",page:"detalhe-behemoth.html",sub:"UMA HISTÓRIA FORA DO COMUM",section:"trending",poster:"img/posters/behemoth.jpg"},
 {n:"Protegendo Estrelas",slug:"protegendo-estrelas",kind:"Filme",year:"2026",genre:"Drama",page:"detalhe-protegendo-estrelas.html",sub:"EM DESTAQUE NO TOP 10",section:"trending",poster:"img/posters/protegendo-estrelas.jpg"},
 {n:"Crystal Lake",slug:"crystal-lake",kind:"Série",year:"2026",genre:"Terror • Suspense",page:"detalhe-crystal-lake.html",sub:"ANTES DA LENDA",section:"trending",poster:"img/posters/crystal-lake.jpg"},
 {n:"East of Eden / A Leste do Éden",slug:"a-leste-do-eden",kind:"Série",year:"2026",genre:"Drama",page:"detalhe-a-leste-do-eden.html",sub:"UM CLÁSSICO REIMAGINADO",section:"trending",poster:"img/posters/east-of-eden.jpg"},
 {n:"Pecadores (Sinners)",slug:"sinners",kind:"Filme",year:"2025",genre:"Drama • Suspense",page:"detalhe-sinners.html",sub:"A MÚSICA PODE DESPERTAR ALGO",section:"catalog",poster:"img/posters/sinners.webp"},
 {n:"Batman",slug:"batman",kind:"Filme",year:"2022",genre:"Crime • Ação",page:"detalhe-batman.html",sub:"A CIDADE PRECISA DE UM SÍMBOLO",section:"catalog",poster:"img/posters/batman.webp"},
 {n:"Cidade de Deus",slug:"cidade-de-deus",kind:"Filme",year:"2002",genre:"Drama • Crime",page:"detalhe-cidade-de-deus.html",sub:"UMA HISTÓRIA DO RIO",section:"catalog",poster:"img/posters/cidade-de-deus.webp"},
 {n:"The Pitt",slug:"the-pitt",kind:"Série",year:"2025",genre:"Drama • Médico",page:"detalhe-the-pitt.html",sub:"O TRABALHO NUNCA PARA",section:"catalog",poster:"img/posters/the-pitt.webp"},
 {n:"House of the Dragon",slug:"house-of-the-dragon",kind:"Série",year:"2022",genre:"Fantasia • Drama",page:"detalhe-house-of-the-dragon.html",sub:"FOGO E SANGUE",section:"catalog",poster:"img/posters/house-of-the-dragon.webp"}
];
const esc = value => String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function card(t){
 const poster=t.poster?`<img class="poster-image" src="${t.poster}" alt="Capa de ${esc(t.n)}" loading="lazy">`:`<div class="poster poster-${t.slug}"><span class="poster-word">${esc(t.n)}</span><span class="poster-sub">${esc(t.sub)}</span></div>`;
 return `<article class="movie-card" data-name="${esc(t.n.toLowerCase())}"><button class="card-plus add-list" data-title="${esc(t.n)}" aria-label="Adicionar ${esc(t.n)} à Minha lista">+</button><a class="card-link" href="${t.page}">${poster}<div class="card-info"><h3>${esc(t.n)}</h3><p>${t.kind} &nbsp;•&nbsp; ${t.year} &nbsp;•&nbsp; ${esc(t.genre)}</p></div></a></article>`;
}
const trending=document.querySelector("#trending"),movies=document.querySelector("#movies"),series=document.querySelector("#seriesCards"),catalog=document.querySelector("#allCatalog");
if(trending) trending.innerHTML=titles.filter(t=>t.section==="trending").map(card).join("");
if(catalog) catalog.innerHTML=titles.filter(t=>t.section==="catalog").map(card).join("");
if(movies) movies.innerHTML=titles.filter(t=>t.kind==="Filme").map(card).join("");
if(series) series.innerHTML=titles.filter(t=>t.kind==="Série").map(card).join("");
const search=document.querySelector("#search");
if(search) search.addEventListener("input",()=>{const q=search.value.trim().toLowerCase();document.querySelectorAll(".movie-card").forEach(c=>c.style.display=c.dataset.name.includes(q)?"":"none");});
const profileBtn=document.querySelector("#profileBtn"),profilePop=document.querySelector("#profilePop");if(profileBtn&&profilePop) profileBtn.addEventListener("click",()=>profilePop.classList.toggle("show"));
function getSaved(){try{return JSON.parse(localStorage.getItem("jvflix-list")||"[]")}catch{return []}}
function renderSaved(){const target=document.querySelector("#myList");if(!target)return;const saved=getSaved().map(name=>titles.find(t=>t.n===name)).filter(Boolean);target.innerHTML=saved.length?saved.map(card).join(""):'<p class="empty">Sua lista está vazia. Use o botão + em um título para salvá-lo aqui.</p>';}
function toggleSaved(name){let saved=getSaved();if(saved.includes(name))saved=saved.filter(n=>n!==name);else saved.push(name);localStorage.setItem("jvflix-list",JSON.stringify(saved));renderSaved();document.querySelectorAll(".add-list").forEach(b=>{if(b.dataset.title===name)b.textContent=saved.includes(name)?"✓":"+";});}
document.addEventListener("click",e=>{const button=e.target.closest(".add-list");if(!button)return;e.preventDefault();e.stopPropagation();toggleSaved(button.dataset.title);});
renderSaved();document.querySelectorAll(".add-list").forEach(b=>{if(getSaved().includes(b.dataset.title))b.textContent="✓"});
