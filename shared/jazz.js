/* Звук Нового Орлеана · общий движок всех веток */
/* ---------- Язык / Language ---------- */
const LANG=(()=>{let l=null;try{const q=new URLSearchParams(location.search).get("lang");if(q==="en"||q==="ru"){localStorage.setItem("nola-lang",q);l=q}else l=localStorage.getItem("nola-lang")}catch(e){}
 if(l!=="en"&&l!=="ru")l=/^(ru|uk|be|kk)/i.test(navigator.language||"ru")?"ru":"en";
 return l==="en"&&(window.EN||window.EN_UI)?"en":"ru"})();
const EN_=LANG==="en"?Object.assign({},window.EN_UI||{},window.EN||{}):null;
function tt(s){return EN_&&EN_[s]!=null?EN_[s]:s}
function tf(s,...a){return tt(s).replace(/\{(\d)\}/g,(_,i)=>a[i])}
function plr(n,ru,en){if(LANG==="en"){const f=en.split("|");return f[n===1?0:1]}const f=ru.split("|"),a=n%10,b=n%100;return f[a===1&&b!==11?0:a>=2&&a<=4&&(b<12||b>14)?1:2]}
function TX(o){if(!EN_||!o||typeof o!=="object")return o;for(const k in o){const v=o[k];if(typeof v==="string"){if(EN_[v]!=null)o[k]=EN_[v]}else if(v&&typeof v==="object")TX(v)}return o}
(function(){
 const sw=document.getElementById("langsw");
 if(sw){sw.querySelectorAll("a").forEach(a=>{const on=a.dataset.lang===LANG;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","true");
  a.addEventListener("click",e=>{e.preventDefault();try{localStorage.setItem("nola-lang",a.dataset.lang)}catch(_){}
   const u=new URL(location.href);u.searchParams.set("lang",a.dataset.lang);location.href=u.pathname+u.search+location.hash})})}
 if(!EN_)return;
 document.documentElement.lang="en";document.title=tt(document.title);
 const INL=new Set(["B","I","EM","STRONG","A","SPAN","SMALL","BR","CODE","ABBR","SUP","SUB","U","MARK","CITE","Q","S","KBD","TIME"]);
 const CYR=/[А-Яа-яЁё]/,norm=x=>x.replace(/\s+/g," ").trim();
 const inl=el=>{for(const n of el.childNodes)if(n.nodeType===1&&(!INL.has(n.tagName)||!inl(n)))return false;return true};
 document.querySelectorAll("[aria-label],[title],[placeholder],[alt],meta[content]").forEach(el=>{for(const a of ["aria-label","title","placeholder","alt","content"]){const v=el.getAttribute(a);if(v&&CYR.test(v)&&EN_[v]!=null)el.setAttribute(a,EN_[v])}});
 (function visit(el){if(/^(SCRIPT|STYLE|TEMPLATE)$/.test(el.tagName)||el instanceof SVGElement)return;
  if(el!==document.body&&inl(el)&&CYR.test(el.textContent)){const k=norm(el.innerHTML);if(EN_[k]!=null){el.innerHTML=EN_[k];return}}
  for(const n of [...el.childNodes]){if(n.nodeType===3&&CYR.test(n.data)){const k=norm(n.data);if(EN_[k]!=null)n.data=n.data.replace(n.data.trim(),EN_[k])}else if(n.nodeType===1)visit(n)}})(document.body);
})();
/* ---------- Иллюстрации ---------- */
const note=(x,y,c,o=1)=>`<g opacity="${o}"><ellipse cx="${x}" cy="${y}" rx="9" ry="6.5" transform="rotate(-22 ${x} ${y})" fill="${c}"/><rect x="${x+6.5}" y="${y-34}" width="3" height="34" fill="${c}"/><path d="M${x+9.5} ${y-34}q12 6 8 18" stroke="${c}" stroke-width="3" fill="none"/></g>`;
const ground=`<path d="M0 278H400" stroke="var(--line)" stroke-width="2"/>`;
function spiral(cx,cy,turns,r){let d="";for(let i=0;i<=turns*60;i++){const a=i/60*Math.PI*2,rr=r*i/(turns*60);d+=(i?"L":"M")+(cx+Math.cos(a)*rr).toFixed(1)+" "+(cy+Math.sin(a)*rr*.8).toFixed(1)}return d}
function feathers(){let s="";const cols=["var(--rose)","var(--brass)","var(--jade)","var(--cream)","var(--rose)","var(--brass)","var(--jade)","var(--brass)","var(--rose)"];
  for(let i=0;i<9;i++){const a=-80+i*20;s+=`<g transform="rotate(${a} 200 240)"><ellipse cx="200" cy="130" rx="20" ry="92" fill="${cols[i]}" opacity=".92"/><path d="M200 46V236" stroke="var(--night)" stroke-width="2" opacity=".5"/></g>`}
  for(let i=0;i<11;i++){const a=(-90+i*18)*Math.PI/180;s+=`<circle cx="${200+Math.cos(a+Math.PI/2*0)*0+Math.sin((i-5)*0.28)*86}" cy="${248-Math.cos((i-5)*0.28)*28}" r="7" fill="${i%2?"var(--cream)":"var(--jade)"}"/>`}
  return s}
function keys(){let s="";for(let i=0;i<15;i++)s+=`<rect x="${12+i*25.5}" y="196" width="23.5" height="86" rx="3" fill="var(--cream)"/>`;
  [0,1,3,4,5,7,8,10,11,12].forEach(i=>{s+=`<rect x="${29+i*25.5}" y="196" width="15" height="52" rx="2" fill="var(--night)"/>`});return s}
function grooves(cx,cy,r1,r2,n){let s="";for(let i=0;i<n;i++)s+=`<circle cx="${cx}" cy="${cy}" r="${r1+(r2-r1)*i/(n-1)}" fill="none" stroke="#000" stroke-opacity=".35"/>`;return s}
function pads(){let s="";const lit={1:"var(--rose)",6:"var(--jade)",8:"var(--rose)",11:"var(--brass)",13:"var(--jade)"};
  for(let r=0;r<4;r++)for(let c=0;c<4;c++){const i=r*4+c;s+=`<rect x="${226+c*40}" y="${110+r*40}" width="32" height="32" rx="7" fill="${lit[i]||"#2c2655"}"${lit[i]?' class="float" style="animation-duration:'+(1.2+c*.3)+'s"':''}/>`}return s}
function house(x,c,h){return `<g><rect x="${x}" y="${278-h}" width="92" height="${h}" fill="${c}"/><path d="M${x-6} ${278-h}L${x+46} ${236-h}L${x+98} ${278-h}Z" fill="${c}" opacity=".8"/><rect x="${x+14}" y="${300-h}" width="22" height="40" fill="var(--night)" opacity=".55"/><rect x="${x+56}" y="${300-h}" width="22" height="40" fill="var(--night)" opacity=".55"/><path d="M${x-4} ${352-h}H${x+96}M${x-4} ${366-h}H${x+96}" stroke="var(--cream)" stroke-width="2"/>${[0,1,2,3,4,5,6,7,8,9,10].map(k=>`<path d="M${x-4+k*10} ${352-h}V${366-h}" stroke="var(--cream)" stroke-width="1.5"/>`).join("")}</g>`}

ERAS.forEach(e=>{e.tracks=CH[e.id]||[]});

/* ---------- Фото музыкантов ---------- */
const PH={};
function photoSrc(id){return PH[id]?`photos/${id}.${PH[id]}`:""}
function applyPhoto(id){const u=photoSrc(id);document.querySelectorAll(`.real[data-id="${id}"]`).forEach(el=>{el.classList.add("ok");if(el.tagName.toLowerCase()==="image")el.setAttribute("href",u);else el.src=u})}
function applyCredits(){const C=window.PHOTO_CREDITS||{};document.querySelectorAll(".credit[data-cid]").forEach(el=>{el.textContent=PH[el.dataset.cid]?(C[el.dataset.cid]||""):""})}
function revealPanel(){const p=document.getElementById("panel"),r=p.getBoundingClientRect();if(r.top<70||r.top>innerHeight*.45)p.scrollIntoView({behavior:"smooth",block:"start"})}
function resolvePhotos(){let man={};
 const run=()=>Object.keys(M).forEach(id=>{const order=[...new Set([(man[id]||{}).extension,"jpg","png","webp"].filter(Boolean))];let k=0;
  const next=()=>{if(k>=order.length){PH[id]=null;return}const ext=order[k++],im=new Image();im.onload=()=>{PH[id]=ext;applyPhoto(id);applyCredits()};im.onerror=next;im.src=`photos/${id}.${ext}`};next()});
 fetch("photo_manifest.json").then(r=>r.ok?r.json():{}).then(j=>{man=j||{};window.PHOTO_CREDITS=window.PHOTO_CREDITS||{};
  for(const id in man){if(man[id]&&man[id].credit&&!window.PHOTO_CREDITS[id])window.PHOTO_CREDITS[id]=man[id].credit}applyCredits()}).catch(()=>{}).finally(run)}

/* ---------- Кнопки эпох ---------- */
TX(window.TRACKS);TX(ERAS);TX(BANDS);TX(M);TX(EDGES);TX(CHIPNAMES);
if(EN_)for(const id in M){const m=M[id];if(/[А-Яа-яЁё]/.test(m.ini)){const w=m.name.replace(/[“”"«»().]/g," ").split(/\s+/).filter(x=>/^[A-Za-z]/.test(x)&&!/^(Jr|Sr)$/.test(x));m.ini=((w[0]||"?")[0]+(w.length>1?w[w.length-1][0]:"")).toUpperCase()}}


/* ---------- Плеер ---------- */
document.addEventListener("error",e=>{const t=e.target;if(t&&t.classList&&t.classList.contains("real"))t.remove()},true);
document.addEventListener("load",e=>{const t=e.target;if(t&&t.classList&&t.classList.contains("real"))t.classList.add("ok")},true);
const TR=window.TRACKS||{};
const LISTS={};
function listId(keys){const id="l"+keys.join("|").split("").reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7).toString(36);LISTS[id]=keys.filter(k=>TR[k]);return id}
const watchUrl=k=>TR[k]&&TR[k].id?"https://www.youtube.com/watch?v="+TR[k].id:"#";
function trackRows(keys){const L=listId(keys);const ks=LISTS[L];
 return `<ul class="tracks">${ks.map((k,i)=>{const t=TR[k];return `<li><button class="trk" type="button" data-l="${L}" data-i="${i}" data-k="${k}"><span class="pl" aria-hidden="true"></span><span class="t"><b>${esc(t.t)}</b><br><small>${esc(t.a)}</small></span><span class="y">${esc(t.y||"")}</span></button><a class="ext" href="${watchUrl(k)}" target="_blank" rel="noopener" title="${tt("Открыть на YouTube")}" aria-label="${esc(tf("Открыть «{0}» на YouTube",t.t))}">↗</a></li>`}).join("")}</ul>`}
function playAllBtn(keys,label){const L=listId(keys);return `<button class="playall" type="button" data-l="${L}"><span class="ico"></span>${tt(label||"Слушать всё")} · ${LISTS[L].length}</button>`}
let ytReady=false,ytPlayer=null,Q=null,ytFallbackTimer=null;
window.onYouTubeIframeAPIReady=function(){ytReady=true};
(function(){try{const s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";s.async=true;document.head.appendChild(s)}catch(e){}})();
function playList(L,i){if(!LISTS[L]||!LISTS[L].length)return;Q={L,i:Math.max(0,Math.min(i,LISTS[L].length-1))};loadCur()}
function loadCur(){try{if(typeof radio!=="undefined"&&!radio.paused)radioStop()}catch(e){}const k=LISTS[Q.L][Q.i],t=TR[k];const dock=document.getElementById("dock");
 dock.hidden=false;document.body.classList.add("docked");
 document.getElementById("dTitle").textContent=t.t;document.getElementById("dArtist").textContent=t.a+(t.y?" · "+t.y:"");
 document.getElementById("dPos").textContent=(Q.i+1)+" / "+LISTS[Q.L].length;
 const ext=document.getElementById("dExt");ext.href=watchUrl(k);
 document.querySelectorAll(".trk.playing").forEach(b=>b.classList.remove("playing"));
 document.querySelectorAll(`.trk[data-k="${k}"]`).forEach(b=>b.classList.add("playing"));
 const wrap=document.getElementById("ytwrap");
 if(t.embed){if(ytPlayer){try{ytPlayer.destroy()}catch(e){}ytPlayer=null}wrap.innerHTML=`<iframe src="${esc(t.embed)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="${esc(t.t)}"></iframe>`;return}
 if(ytReady&&window.YT&&YT.Player){
  if(ytPlayer&&ytPlayer.loadVideoById){ytPlayer.loadVideoById(t.id);return}
  wrap.innerHTML='<div id="ytp"></div>';
  ytPlayer=new YT.Player("ytp",{videoId:t.id,width:"100%",height:"100%",
   playerVars:{autoplay:1,rel:0,playsinline:1,modestbranding:1},
   events:{onStateChange:e=>{ytState=e.data;dockState();if(e.data===0)nextTrack()},onError:()=>{document.getElementById("dNote").hidden=false}}});
  return}
 if(ytPlayer){try{ytPlayer.destroy()}catch(e){}ytPlayer=null}
 wrap.innerHTML=`<iframe src="https://www.youtube.com/embed/${encodeURIComponent(t.id)}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen title="${esc(t.t)}"></iframe>`;
 document.getElementById("dNote").hidden=false}
function nextTrack(){if(!Q)return;if(Q.i<LISTS[Q.L].length-1){Q.i++;loadCur()}}
function prevTrack(){if(!Q)return;if(Q.i>0){Q.i--;loadCur()}}
function closeDock(){try{ytState=-1;setTimeout(dockState,0)}catch(e){}if(ytPlayer){try{ytPlayer.stopVideo()}catch(e){}}document.getElementById("ytwrap").innerHTML='<div id="ytp"></div>';ytPlayer=null;
 document.getElementById("dock").hidden=true;document.body.classList.remove("docked");document.querySelectorAll(".trk.playing").forEach(b=>b.classList.remove("playing"))}
document.addEventListener("click",e=>{
 const b=e.target.closest(".trk");if(b){playList(b.dataset.l,+b.dataset.i);return}
 const pa=e.target.closest(".playall");if(pa){playList(pa.dataset.l,0);return}
});

/* ---------- Разметка ---------- */
const track=document.getElementById("track"),chips=document.getElementById("chips");
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
ERAS.forEach((e,i)=>{
  const sl=document.createElement("section");
  sl.className="slide";sl.id="era-"+e.id;sl.style.setProperty("--c",e.c);
  sl.setAttribute("aria-label",e.range+": "+e.title);
  sl.innerHTML=`<div class="art"><div class="big">${e.year}</div><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(tf("Иллюстрация: {0}",e.title))}">${ART[e.id]()}</svg></div>
  <div class="copy">
    <div class="range">${tf("{0} · глава {1}",e.range,i+1)}</div>
    <h2>${esc(e.title)}</h2>
    ${e.text.map(t=>`<p>${esc(t)}</p>`).join("")}
    <ul class="facts">${e.facts.map(f=>`<li><b>${f[0]}</b>${esc(f[1])}</li>`).join("")}</ul>
    ${PEOPLE[e.id]?`<div class="who"><span>${tt("Ключевые люди")}</span>${PEOPLE[e.id].map(id=>`<button class="who-btn" type="button" data-m="${id}">${esc(M[id].name)}</button>`).join("")}</div>`:""}
    <div class="listen">
      <div class="listen-head"><h3>${tt("Послушать")}</h3>${playAllBtn(e.tracks,"Вся глава")}</div>
      ${trackRows(e.tracks)}
    </div>
  </div>`;
  track.appendChild(sl);
  const ch=document.createElement("button");
  ch.className="chip";ch.type="button";ch.style.setProperty("--i",i);ch.innerHTML=`<i class="cnt" aria-hidden="true">♫ ${e.tracks.length}</i><b>${e.year}</b><span>${e.label}</span><small>${CHIPNAMES[e.id]||""}</small>`;ch.setAttribute("aria-label",tf("{0}: {1}. Треков: {2}",e.range,e.title,e.tracks.length));
  ch.addEventListener("click",()=>{stopFilm();go(i);try{maybeEra(i)}catch(e){}});
  chips.appendChild(ch);
});

/* ---------- Навигация ---------- */
let idx=0;
const slides=[...track.children],chipEls=[...chips.children];
function go(i){i=Math.max(0,Math.min(ERAS.length-1,i));track.scrollTo({left:i*track.clientWidth,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});setIdx(i)}
function setIdx(i){
  if(i===idx&&chipEls[i].getAttribute("aria-current")==="true")return;
  idx=i;
  chipEls.forEach((c,k)=>{c.setAttribute("aria-current",k===i?"true":"false");if(k!==i)c.style.setProperty("--p","0%")});
  const cc=chips;cc.scrollLeft=chipEls[i].offsetLeft-cc.offsetLeft-(cc.clientWidth-chipEls[i].offsetWidth)/2;
  document.getElementById("count").textContent=(i+1)+" / "+ERAS.length;
  document.getElementById("prev").disabled=i===0;document.getElementById("next").disabled=i===ERAS.length-1;
  fitTrack();try{maybeEra(i)}catch(e){}
}
let st;track.addEventListener("scroll",()=>{clearTimeout(st);st=setTimeout(()=>{setIdx(Math.round(track.scrollLeft/track.clientWidth))},80)});
document.getElementById("prev").onclick=()=>{stopFilm();go(idx-1)};
document.getElementById("next").onclick=()=>{stopFilm();go(idx+1)};
document.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){e.preventDefault();stopFilm();go(idx+1)}if(e.key==="ArrowLeft"){e.preventDefault();stopFilm();go(idx-1)}});
document.getElementById("startBtn").onclick=()=>{document.getElementById("stage").scrollIntoView({behavior:"smooth"});track.focus({preventScroll:true})};
window.addEventListener("resize",()=>{track.scrollLeft=idx*track.clientWidth;fitTrack()});
function fitTrack(){const sl=slides[idx];if(sl)track.style.height=sl.offsetHeight+"px"}
window.addEventListener("load",fitTrack);if(document.fonts)document.fonts.ready.then(fitTrack);

/* ---------- Фильм ---------- */
const SLIDE_MS=20000;let film=null;
const filmBtn=document.getElementById("film");
function startFilm(){
  film={i:idx===ERAS.length-1?0:idx,t0:performance.now()};
  go(film.i);
  document.getElementById("stage").scrollIntoView({behavior:"smooth",block:"start"});
  filmBtn.classList.add("on");filmBtn.querySelector(".lbl").textContent=tt("Остановить фильм");
  requestAnimationFrame(tick);
}
function tick(now){
  if(!film)return;
  const p=(now-film.t0)/SLIDE_MS;
  chipEls[film.i].style.setProperty("--p",Math.min(100,p*100)+"%");
  if(p>=1){
    chipEls[film.i].style.setProperty("--p","100%");
    if(film.i>=ERAS.length-1){stopFilm();return}
    film.i++;film.t0=now;go(film.i);
  }
  requestAnimationFrame(tick);
}
function stopFilm(){if(!film)return;film=null;filmBtn.classList.remove("on");filmBtn.querySelector(".lbl").textContent=tt("Смотреть как слайд-шоу");chipEls.forEach(c=>c.style.setProperty("--p","0%"))}
filmBtn.addEventListener("click",()=>{if(film)stopFilm();else startFilm()});


/* ---------- Полароиды ---------- */

const ICON={
 trumpet:`<path fill="currentColor" d="M18 66Q62 100 18 134L104 107V93Z"/><rect fill="currentColor" x="100" y="91" width="70" height="18" rx="7"/><rect fill="currentColor" x="114" y="64" width="10" height="28" rx="3"/><rect fill="currentColor" x="130" y="64" width="10" height="28" rx="3"/><rect fill="currentColor" x="146" y="64" width="10" height="28" rx="3"/><rect fill="currentColor" x="168" y="94" width="16" height="12" rx="3"/><path d="M110 109q20 26 50 0" fill="none" stroke="currentColor" stroke-width="7"/>`,
 trombone:`<path fill="currentColor" d="M10 52Q50 80 10 108L84 88V72Z"/><rect fill="currentColor" x="80" y="72" width="100" height="12" rx="5"/><rect fill="currentColor" x="48" y="124" width="132" height="12" rx="5"/><path d="M180 78q20 26 0 52" fill="none" stroke="currentColor" stroke-width="12"/><rect fill="currentColor" x="110" y="84" width="10" height="40"/>`,
 piano:`<rect x="16" y="64" width="168" height="80" rx="8" fill="none" stroke="currentColor" stroke-width="7"/>${[1,2,3,4,5,6,7].map(i=>`<path d="M${16+i*21} 64V144" stroke="currentColor" stroke-width="4"/>`).join("")}${[0,1,3,4,5].map(i=>`<rect fill="currentColor" x="${29+i*21}" y="64" width="12" height="46"/>`).join("")}`,
 drums:`<ellipse cx="100" cy="92" rx="66" ry="20" fill="none" stroke="currentColor" stroke-width="7"/><path fill="currentColor" d="M34 92V146Q100 176 166 146V92Q100 120 34 92Z"/><path d="M40 30L112 84M160 30L88 84" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>`,
 mic:`<rect fill="currentColor" x="72" y="20" width="56" height="88" rx="28"/><path d="M60 80q0 44 40 44t40-44" fill="none" stroke="currentColor" stroke-width="7"/><path d="M100 124V170M64 174H136" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>`,
 clarinet:`<g transform="rotate(-40 100 100)"><rect fill="currentColor" x="92" y="14" width="16" height="150" rx="5"/><path fill="currentColor" d="M88 160H112L124 190H76Z"/>${[40,62,84,106,128].map(y=>`<circle cx="100" cy="${y}" r="9" fill="none" stroke="currentColor" stroke-width="4"/>`).join("")}</g>`,
 sax:`<path d="M120 20V120Q120 168 84 168Q52 168 52 136" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round"/><path fill="currentColor" d="M36 120H70L64 146H42Z"/><path d="M120 20L150 8" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>${[44,66,88,110].map(y=>`<circle cx="138" cy="${y}" r="7" fill="currentColor"/>`).join("")}`,
 bass:`<g transform="rotate(35 100 100)"><rect fill="currentColor" x="92" y="6" width="16" height="104" rx="4"/><path fill="currentColor" d="M100 100c-40 0-48 30-38 48 8 14-6 22 4 34 12 14 56 14 68 0 10-12-4-20 4-34 10-18 2-48-38-48Z"/><rect x="84" y="140" width="32" height="8" fill="var(--paper)" opacity=".6"/></g>`,
 feather:`${[-50,-25,0,25,50].map(a=>`<ellipse transform="rotate(${a} 100 168)" cx="100" cy="88" rx="16" ry="70" fill="currentColor" opacity="${.55+Math.abs(a)/150}"/>`).join("")}`,
 banjo:`<g transform="rotate(-35 100 100)"><circle cx="100" cy="140" r="44" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="100" cy="140" r="32" fill="currentColor" opacity=".5"/><rect fill="currentColor" x="93" y="10" width="14" height="96" rx="4"/><path d="M88 14h24" stroke="currentColor" stroke-width="8"/></g>`,
 turntable:`<rect x="14" y="40" width="172" height="124" rx="12" fill="none" stroke="currentColor" stroke-width="7"/><circle cx="86" cy="102" r="46" fill="currentColor"/><circle cx="86" cy="102" r="10" fill="var(--paper)" opacity=".6"/><path d="M160 54V124L118 136" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>`
};
const rot=id=>{let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))%97;return (h%9)-4};
function photo(id){const m=M[id];return `<div class="ph" style="--pc:${BC(m.b)==="var(--cream)"?"#d8c9a8":BC(m.b)}"><img class="real${PH[id]?" ok":""}" data-id="${id}" ${PH[id]?`src="${photoSrc(id)}"`:""} alt="" loading="lazy">${false?``:`<svg viewBox="0 0 200 200" aria-hidden="true">${ICON[INS[id]]}</svg><span class="ini2" aria-hidden="true">${m.ini}</span>`}</div>`}
function bigPolaroid(id){const m=M[id];return `<figure class="pol drop" style="--r:${rot(id)}deg">${photo(id)}<figcaption>${esc(m.name)}<small>${m.life}</small><span class="credit" data-cid="${id}">${PH[id]?esc((window.PHOTO_CREDITS||{})[id]||""):""}</span></figcaption></figure>`}

/* ---------- Карта музыкантов ---------- */
const net=document.getElementById("net"),panel=document.getElementById("panel"),roster=document.getElementById("roster");
const BC=b=>BANDS[b].c;
(function drawNet(){
  const ORDER=(typeof MAP_ORDER!=="undefined"?MAP_ORDER:[]).map(a=>a.slice());while(ORDER.length<BANDS.length)ORDER.push([]);
  for(const id in M){if(!ORDER[M[id].b].includes(id))ORDER[M[id].b].push(id)}
  const W=1130,CW=W/BANDS.length,TOP=76,RH=40,H=TOP+Math.max(...ORDER.map(o=>o.length))*RH+10;
  ORDER.forEach((ids,c)=>ids.forEach((id,r)=>{if(M[id]){M[id].x=c*CW+32;M[id].y=TOP+r*RH+16}}));
  net.setAttribute("viewBox",`0 0 ${W} ${H}`);
  let s=`<defs><clipPath id="nc" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5"/></clipPath></defs>`;
  s+=BANDS.map((b,c)=>{const [t,y]=b.t.split(" · ");return `<g class="band"><rect x="${c*CW+4}" y="4" width="${CW-8}" height="${H-8}" rx="14" fill="${b.c}" opacity=".06"/><rect x="${c*CW+18}" y="4" width="${CW-36}" height="3" rx="1.5" fill="${b.c}"/><text class="bt" x="${c*CW+18}" y="34" style="fill:${b.c}">${esc(t)}</text><text class="by" x="${c*CW+18}" y="54">${esc(y||(c===0?tt("1900–30-е"):""))}</text></g>`}).join("");
  EDGES.forEach(([a,b,l],k)=>{let A=M[a],B=M[b];if(!A||!B)return;if(A.x>B.x){const t=A;A=B;B=t}
    let d;
    if(Math.abs(A.x-B.x)<1){const bend=Math.min(26,8+Math.abs(B.y-A.y)*.05);d=`M${A.x} ${A.y}C${A.x-bend} ${A.y} ${B.x-bend} ${B.y} ${B.x} ${B.y}`}
    else{const mx=(B.x-A.x)/2;d=`M${A.x} ${A.y}C${A.x+mx} ${A.y} ${B.x-mx} ${B.y} ${B.x} ${B.y}`}
    s+=`<path class="edge" data-k="${k}" d="${d}"><title>${esc(M[a].name)} — ${esc(M[b].name)}: ${esc(l)}</title></path>`});
  for(const id in M){const m=M[id];
    s+=`<g class="node" data-m="${id}" tabindex="0" role="button" aria-label="${esc(m.name)}"><rect class="hit" x="${m.x-18}" y="${m.y-17}" width="${CW-26}" height="34" rx="10"/><circle cx="${m.x}" cy="${m.y}" r="14" fill="${BC(m.b)}"/><text class="ini" x="${m.x}" y="${m.y+3.5}">${m.ini.slice(0,2)}</text><image class="real${PH[id]?" ok":""}" data-id="${id}" ${PH[id]?`href="${photoSrc(id)}"`:""} x="${m.x-14}" y="${m.y-14}" width="28" height="28" clip-path="url(#nc)" preserveAspectRatio="xMidYMid slice"/><circle class="ring" cx="${m.x}" cy="${m.y}" r="14"/><text class="nm" x="${m.x+22}" y="${m.y+5}">${esc(m.name)}</text></g>`}
  net.innerHTML=s;
  net.querySelectorAll(".node").forEach(n=>{n.addEventListener("click",()=>{selectM(n.dataset.m);revealPanel()});n.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();e.stopPropagation();selectM(n.dataset.m)}})});
  roster.innerHTML=BANDS.map((B,bi)=>{const ids=Object.keys(M).filter(id=>M[id].b===bi);const [t,yrs]=B.t.split(" · ");
    return `<div class="rgroup" style="--c:${B.c}"><div class="rhead">${esc(t)}${(yrs||(bi===0?tt("1900–30-е"):""))?`<small>${esc(yrs||tt("1900–30-е"))}</small>`:""}</div><div class="rlist">${ids.map(id=>`<button class="ros" type="button" data-m="${id}" aria-pressed="false"><span class="rph">${photo(id)}</span><span class="rn">${esc(M[id].name)}</span></button>`).join("")}</div></div>`}).join("");
  roster.querySelectorAll(".ros").forEach(b=>b.addEventListener("click",()=>{selectM(b.dataset.m);revealPanel()}));
})();
function selectM(id){
  const m=M[id];
  const mine=EDGES.map((e,k)=>[e,k]).filter(([e])=>e[0]===id||e[1]===id);
  const near=new Set([id,...mine.map(([e])=>e[0]===id?e[1]:e[0])]);
  net.querySelectorAll(".node").forEach(n=>{n.classList.toggle("sel",n.dataset.m===id);n.classList.toggle("off",!near.has(n.dataset.m))});
  const on=new Set(mine.map(([,k])=>String(k)));
  net.querySelectorAll(".edge").forEach(e=>{e.classList.toggle("on",on.has(e.dataset.k));e.classList.toggle("off",!on.has(e.dataset.k))});
  roster.querySelectorAll(".ros").forEach(b=>{const on=b.dataset.m===id;b.setAttribute("aria-pressed",on?"true":"false");if(on&&roster.scrollWidth>roster.clientWidth)roster.scrollLeft=b.offsetLeft-roster.offsetLeft-(roster.clientWidth-b.offsetWidth)/2});
  const ci=ERAS.findIndex(e=>e.id===m.ch);
  panel.style.setProperty("--c",BC(m.b)==="var(--cream)"?"var(--brass)":BC(m.b));
  panel.innerHTML=`${bigPolaroid(id)}<div><div class="meta">${m.life} · ${esc(m.role)}</div><h3>${esc(m.name)}</h3><p>${esc(m.bio)}</p>
   ${ci>=0?`<button class="chap" type="button" data-i="${ci}">${esc(tf("Глава «{0}» ↑",ERAS[ci].title))}</button>`:""}</div><div><h4>${tt("С кем работал")}</h4><ul class="conn">${mine.map(([e])=>{const o=e[0]===id?e[1]:e[0];return `<li><button type="button" data-m="${o}"><b>${esc(M[o].name)}</b> · ${esc(e[2])}</button></li>`}).join("")}</ul>
   <h4>${tt("Послушать")}</h4>${playAllBtn(AT[id]||[],"Слушать всё")}${trackRows(AT[id]||[])}</div>`;
  panel.querySelectorAll(".conn button").forEach(b=>b.addEventListener("click",()=>selectM(b.dataset.m)));
  const cb=panel.querySelector(".chap");if(cb)cb.addEventListener("click",()=>{stopFilm();go(+cb.dataset.i);document.getElementById("stage").scrollIntoView({behavior:"smooth"})});
}
document.querySelectorAll(".who-btn").forEach(b=>b.addEventListener("click",()=>{stopFilm();selectM(b.dataset.m);document.getElementById("panel").scrollIntoView({behavior:"smooth",block:"start"})}));
selectM(typeof DEFAULT_M!=="undefined"&&M[DEFAULT_M]?DEFAULT_M:Object.keys(M)[0]);


document.getElementById("dNext").addEventListener("click",nextTrack);
document.getElementById("dPrev").addEventListener("click",prevTrack);
document.getElementById("dClose").addEventListener("click",closeDock);

/* ================= Больше Джаза: словарь, родословные, викторина, WWOZ, музыка эпох ================= */
/* ---------- окна ---------- */
TX(GLOSS);TX(ROOTS);TX(QUIZ);
const SHEETS={slovar:"sh-dict",rodoslovnye:"sh-roots",viktorina:"sh-quiz",wwoz:"sh-wwoz",radio:"sh-wwoz",indeitsy:"sh-mgi",mgi:"sh-mgi"};
let openSheet=null;
function showSheet(name){const id=SHEETS[name];if(!id||!document.getElementById(id))return;if(openSheet&&openSheet!==id)document.getElementById(openSheet).hidden=true;
 const el=document.getElementById(id);el.hidden=false;openSheet=id;document.body.classList.add("sheet-open");
 if(location.hash!=="#"+name)history.replaceState(null,"","#"+name);
 const c=el.querySelector(".sheet-close");c&&c.focus({preventScroll:true});
 if(name==="viktorina"&&!quizState)newQuiz();if(name==="wwoz")tickClock()}
function hideSheet(){if(!openSheet)return;document.getElementById(openSheet).hidden=true;openSheet=null;document.body.classList.remove("sheet-open");
 if(Object.keys(SHEETS).includes(location.hash.slice(1)))history.replaceState(null,"",location.pathname+location.search)}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&openSheet){hideSheet();e.stopPropagation()}},true);
document.querySelectorAll(".sheet").forEach(s=>s.addEventListener("click",e=>{if(e.target===s||e.target.closest(".sheet-close"))hideSheet()}));
document.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(!b)return;showSheet(b.dataset.open);document.getElementById("more").classList.remove("open")});
function routeHash(){const n=location.hash.slice(1);if(SHEETS[n])showSheet(n)}
window.addEventListener("hashchange",routeHash);

/* ---------- словарь ---------- */
(function(){
 const list=document.getElementById("dictList"),q=document.getElementById("dictQ");
 const items=[...GLOSS].sort((a,b)=>a[0].localeCompare(b[0],"en"));
 function render(f){f=(f||"").trim().toLowerCase();
  const r=items.filter(g=>!f||g.join(" ").toLowerCase().includes(f));
  list.innerHTML=r.length?r.map(g=>`<div class="term"><b>${esc(g[0])}</b><span>${esc(g[1])}</span><p>${esc(g[2])}</p></div>`).join(""):`<p class="empty">${tt("Ничего не нашлось. Попробуйте другое слово.")}</p>`}
 q.addEventListener("input",()=>render(q.value));render("");
 document.getElementById("dictCount").textContent=GLOSS.length;
})();

/* ---------- родословные ---------- */
(function(){
 if(!document.getElementById("rootsList"))return;
 document.getElementById("rootsList").innerHTML=ROOTS.map(r=>{const keys=r.items.map(x=>x[0]).filter(k=>TR[k]);const L=listId(keys);
  return `<article class="root"><div class="root-head"><h3>${esc(r.t)}</h3><p>${esc(r.d)}</p>${playAllBtn(keys,"Вся цепочка")}</div>
   <ol class="chain">${r.items.filter(x=>TR[x[0]]).map(([k,n])=>{const t=TR[k],i=LISTS[L].indexOf(k);return `<li><span class="cy">${esc(t.y||"·")}</span><div class="cbody">
    <div class="crow"><button class="trk" type="button" data-l="${L}" data-i="${i}" data-k="${k}"><span class="pl" aria-hidden="true"></span><span class="t"><b>${esc(t.t)}</b><br><small>${esc(t.a)}</small></span><span class="y"></span></button><a class="ext" href="${watchUrl(k)}" target="_blank" rel="noopener" aria-label="${tt("Открыть на YouTube")}">↗</a></div>
    <p>${esc(n)}</p></div></li>`}).join("")}</ol></article>`}).join("");
})();

/* ---------- викторина ---------- */
let quizState=null;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function autoQs(n){const pool=Object.keys(TR).filter(k=>{const a=TR[k].a;return !/Традиц|Tradition|\s(и|&|and)\s|feat|,|—/.test(a)});
 const artists=[...new Set(pool.map(k=>TR[k].a))];const out=[];
 for(const k of shuf(pool)){if(out.length>=n)break;const t=TR[k];if(out.some(o=>o.a[0]===t.a))continue;
  const wrong=shuf(artists.filter(a=>a!==t.a)).slice(0,3);out.push({q:t.y?tf("Кто исполнил «{0}» ({1})?",t.t,t.y):tf("Кто исполнил «{0}»?",t.t),a:[t.a,...wrong],k})}
 return out}
function newQuiz(){const qs=shuf([...shuf(QUIZ).slice(0,6),...autoQs(4)]);quizState={qs,i:0,score:0,done:false};renderQuiz()}
function renderQuiz(){const box=document.getElementById("quizBox"),s=quizState;
 if(s.i>=s.qs.length){const n=s.score,tot=s.qs.length;
  const title=tt(n===tot?"Биг Чиф!":n>=7?"Spy Boy — зоркий глаз":n>=4?"Вторая линия — танцуете с нами":"Новичок на Френчмен-стрит");
  const sub=tt(n===tot?"Все ответы верные. Племя гордится вами.":n>=7?"Почти всё знаете. Осталось пару глав перечитать.":n>=4?"Неплохо! Послушайте родословные песен — там много подсказок.":"Загляните в главы и словарь и попробуйте ещё раз.");
  box.innerHTML=`<div class="qres"><div class="qscore">${n}<small> ${tt("из")} ${tot}</small></div><h3>${title}</h3><p>${sub}</p><button class="btn primary" id="qAgain" type="button">${tt("Ещё раунд")}</button></div>`;
  document.getElementById("qAgain").onclick=newQuiz;return}
 const q=s.qs[s.i];if(!q.order)q.order=shuf(q.a.map((_,j)=>j));
 box.innerHTML=`<div class="qtop"><span>${tf("Вопрос {0} из {1}",s.i+1,s.qs.length)}</span><span class="qdots">${s.qs.map((_,j)=>`<i class="${j<s.i?"was":j===s.i?"now":""}"></i>`).join("")}</span><span>${tt("Счёт:")} <b>${s.score}</b></span></div>
  <h3 class="qq">${esc(q.q)}</h3>${q.k&&TR[q.k]?`<button class="playall qlisten" type="button" data-l="${listId([q.k])}"><span class="ico"></span>${tt("Послушать подсказку")}</button>`:""}
  <div class="qopts">${q.order.map(j=>`<button class="qopt" type="button" data-j="${j}">${esc(q.a[j])}</button>`).join("")}</div>
  <div class="qfeed" id="qFeed" hidden></div>`;
 box.querySelectorAll(".qopt").forEach(b=>b.addEventListener("click",()=>{if(q.answered)return;q.answered=true;const j=+b.dataset.j,ok=j===0;if(ok)s.score++;
  box.querySelectorAll(".qopt").forEach(o=>{const jj=+o.dataset.j;o.disabled=true;if(jj===0)o.classList.add("right");else if(jj===j)o.classList.add("wrong")});
  const f=document.getElementById("qFeed");f.hidden=false;
  f.innerHTML=`<b class="${ok?"ok":"no"}">${tt(ok?"Верно!":"Не совсем.")}</b> ${esc(q.e||(ok?"":tf("Правильный ответ: {0}.",q.a[0])))} <button class="btn primary" id="qNext" type="button">${tt(s.i+1<s.qs.length?"Дальше →":"Итог")}</button>`;
  document.getElementById("qNext").onclick=()=>{s.i++;renderQuiz()}}));
}

/* ---------- WWOZ ---------- */
const radio=new Audio();radio.preload="none";
/* Ветка может задать свои станции и часовой пояс: const RADIO={tz:"Europe/Paris",stations:[...]} в data.js */
const STATIONS=TX((typeof RADIO!=="undefined"&&RADIO.stations&&RADIO.stations.length)?RADIO.stations:[
 {name:"WWOZ 90.7 FM",freq:"90.7",tag:"джаз · блюз · брасс · фанк · индейцы",url:"https://wwoz-sc.streamguys1.com/wwoz-hi.mp3",site:"https://www.wwoz.org/",
  d:"Главная станция новоорлеанской музыки: некоммерческая, живёт на пожертвования слушателей. В эфире с 4 декабря 1980 года, первые студии были над клубом Tipitina's. Позывной расшифровывают как «Wonderful Wizard of OZ». Ведёт трансляции с Jazz Fest."},
 {name:"Jazz WWNO",freq:"89.9",tag:"джаз круглые сутки",url:"https://tektite.streamguys1.com:5145/wwnojazz",site:"https://www.wwno.org/listen",
  d:"Джазовый канал общественного радио Нового Орлеана WWNO, которое принадлежит Университету Нового Орлеана и вещает с 1972 года. На приёмнике с HD Radio — 89.9 HD3."},
 {name:"WTUL 91.5 FM",freq:"91.5",tag:"студенческое радио · от джаза до электроники",url:"https://stream.wtulneworleans.com",site:"https://wtulneworleans.com/",
  d:"Независимая станция Тулейнского университета, в эфире с 1959 года. Прогрессивная и альтернативная музыка самых разных жанров. Во время Катрины ушла из эфира 28 августа 2005 года."}
]);
let stIdx=0;
function radioUI(state){document.body.classList.toggle("oz-on",state==="play");const st=document.getElementById("ozState"),live=state==="play"||state==="load";
 document.querySelectorAll(".st").forEach((el,i)=>{const on=i===stIdx&&live;el.classList.toggle("on",on);el.querySelector(".st-play").setAttribute("aria-label",tf(on?"Остановить {0}":"Слушать {0}",STATIONS[i].name))});
 document.getElementById("ozFreq").textContent=STATIONS[stIdx].freq;
 st.textContent={play:tf("В эфире: {0}",STATIONS[stIdx].name),load:tf("Подключаемся к {0}…",STATIONS[stIdx].name),stop:tt("Радио выключено"),idle:tt("Выберите станцию"),err:tf("Поток {0} не отвечает. Попробуйте ещё раз или откройте сайт станции.",STATIONS[stIdx].name)}[state]||"";
 st.dataset.s=state;document.getElementById("moreLive").hidden=!live}
function radioPlay(i){if(typeof i==="number")stIdx=i;pauseYT();radio.src=STATIONS[stIdx].url;radioUI("load");radio.play().catch(()=>radioUI("err"))}
function radioStop(){radio.pause();radio.removeAttribute("src");radio.load();radioUI("stop")}
radio.addEventListener("playing",()=>radioUI("play"));radio.addEventListener("error",()=>{if(radio.getAttribute("src"))radioUI("err")});
document.getElementById("stations").innerHTML=STATIONS.map((x,i)=>`<div class="st" data-i="${i}"><button class="st-play" type="button" data-i="${i}" aria-label="${esc(tf("Слушать {0}",x.name))}"><span class="ico"></span></button><div class="st-body"><div class="st-top"><b>${esc(x.name)}</b><span class="st-tag">${esc(x.tag)}</span></div><p>${esc(x.d)}</p><a href="${x.site}" target="_blank" rel="noopener">${tt("Сайт станции ↗")}</a></div></div>`).join("");
document.querySelectorAll(".st-play").forEach(b=>b.addEventListener("click",()=>{const i=+b.dataset.i,s=document.getElementById("ozState").dataset.s;if(i===stIdx&&(s==="play"||s==="load"))radioStop();else radioPlay(i)}));
radioUI("idle");
document.getElementById("ozVol").addEventListener("input",e=>{radio.volume=+e.target.value});
document.getElementById("moreLive").addEventListener("click",e=>{e.stopPropagation();radioStop()});
function tickClock(){try{document.getElementById("ozTime").textContent=new Intl.DateTimeFormat(LANG==="en"?"en-US":"ru-RU",{timeZone:(typeof RADIO!=="undefined"&&RADIO.tz)||"America/Chicago",hour:"2-digit",minute:"2-digit",weekday:"long"}).format(new Date())}catch(e){}}
setInterval(tickClock,30000);tickClock();

/* ---------- кнопка «Больше Джаза» и блёстки ---------- */
(function(){
 const more=document.getElementById("more"),btn=document.getElementById("moreBtn");
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;let timer=null;
 const cols=["#e7ae45","#ffd77a","#ec5f86","#46bfa3","#9d8cff","#ffffff"];
 function burst(n){if(reduce)return;const r=btn.getBoundingClientRect();
  for(let i=0;i<n;i++){const s=document.createElement("i");s.className="spark";
   const x=Math.random()*r.width,y=Math.random()*r.height,a=Math.random()*Math.PI*2,d=24+Math.random()*46;
   s.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-10}px;--s:${.5+Math.random()*.9};--r:${Math.random()*180}deg;background:${cols[i%cols.length]};animation-duration:${700+Math.random()*600}ms`;
   btn.appendChild(s);s.addEventListener("animationend",()=>s.remove())}}
 more.addEventListener("mouseenter",()=>{burst(16);clearInterval(timer);timer=setInterval(()=>burst(3),220)});
 more.addEventListener("mouseleave",()=>{clearInterval(timer);more.classList.remove("open")});
 btn.addEventListener("click",()=>{more.classList.toggle("open");btn.setAttribute("aria-expanded",more.classList.contains("open"));burst(12)});
 document.addEventListener("click",e=>{if(!more.contains(e.target))more.classList.remove("open")});
})();

/* ---------- музыка эпох ---------- */
let eraMusic=true,userActed=false,ytState=-1;
try{const v=localStorage.getItem("nola-era-music");if(v!==null)eraMusic=v==="1"}catch(e){}
["pointerdown","keydown"].forEach(ev=>document.addEventListener(ev,()=>{userActed=true},{once:true,capture:true}));
function eraUI(){const b=document.getElementById("eraMusic");b.classList.toggle("on",eraMusic);b.setAttribute("aria-pressed",eraMusic);
 b.querySelector(".lbl").textContent=tt(eraMusic?"Музыка эпох":"Музыка эпох выкл.");b.classList.toggle("playing",eraMusic&&ytState===1)}
function playEra(i){const keys=(ERAS[i]&&ERAS[i].tracks)||[];if(!keys.length)return;const L=listId(keys);
 if(Q&&Q.L===L&&!document.getElementById("dock").hidden)return;playList(L,0)}
function maybeEra(i){if(eraMusic&&userActed&&!openSheet)playEra(i)}
document.getElementById("eraMusic").addEventListener("click",()=>{eraMusic=!eraMusic;try{localStorage.setItem("nola-era-music",eraMusic?"1":"0")}catch(e){}
 if(eraMusic)playEra(idx);else closeDock();eraUI()});
function pauseYT(){try{ytPlayer&&ytPlayer.pauseVideo&&ytPlayer.pauseVideo()}catch(e){}}
document.getElementById("dPlay").addEventListener("click",()=>{if(!ytPlayer||!ytPlayer.getPlayerState)return;
 if(ytPlayer.getPlayerState()===1)ytPlayer.pauseVideo();else{if(!radio.paused)radioStop();ytPlayer.playVideo()}});
eraUI();
function dockState(){const b=document.getElementById("dPlay");if(b){b.textContent=ytState===1?"⏸":"▶";b.setAttribute("aria-label",tt(ytState===1?"Пауза":"Играть"))}eraUI()}
routeHash();

/* ---------- Подсказка у кнопок эпох ---------- */
(function(){const tip=document.createElement("div");tip.className="chiptip";tip.hidden=true;document.body.appendChild(tip);
 const hover=matchMedia("(hover: hover)").matches;if(!hover)return;
 chipEls.forEach((c,i)=>{const e=ERAS[i];
  c.addEventListener("mouseenter",()=>{const first=((e.text[0]||"").match(/^.*?[.!?](\s|$)/)||[e.text[0]||""])[0];
   const ppl=(PEOPLE[e.id]||[]).slice(0,4).map(id=>M[id]?esc(M[id].name):"").filter(Boolean).join(" · ");
   tip.innerHTML=`<div class="tr">${esc(e.range)} · ${e.tracks.length} ${plr(e.tracks.length,"трек|трека|треков","track|tracks")}</div><b>${esc(e.title)}</b><p>${esc(first)}</p><div class="tp">${ppl}</div><div class="th">${tt(eraMusic?"Нажмите — откроется глава и заиграет её музыка":"Нажмите, чтобы открыть главу")}</div>`;
   tip.hidden=false;const r=c.getBoundingClientRect(),w=tip.offsetWidth;tip.style.left=Math.min(Math.max(8,r.left+r.width/2-w/2),innerWidth-w-8)+"px";tip.style.top=(r.bottom+10)+"px";
   requestAnimationFrame(()=>tip.classList.add("show"))});
  c.addEventListener("mouseleave",()=>{tip.classList.remove("show");tip.hidden=true})});
 chips.addEventListener("scroll",()=>{tip.classList.remove("show");tip.hidden=true},{passive:true});
})();
resolvePhotos();

/* ---------- Предпоказ музыканта при наведении на карте ---------- */
(function(){
 if(!matchMedia("(hover: hover)").matches)return;
 const tip=document.createElement("div");tip.className="mtip";tip.hidden=true;tip.setAttribute("aria-hidden","true");document.body.appendChild(tip);
 const ru=(n,f)=>{const a=n%10,b=n%100;return f[a===1&&b!==11?0:a>=2&&a<=4&&(b<12||b>14)?1:2]};
 let cur=null,hideT=null;
 function clearPeek(){net.classList.remove("peeking");net.querySelectorAll(".pk,.pkm").forEach(e=>e.classList.remove("pk","pkm"))}
 function peek(id){clearPeek();
  EDGES.forEach(([a,b],k)=>{if(a===id||b===id){const e=net.querySelector(`.edge[data-k="${k}"]`);if(e)e.classList.add("pk");
   const o=a===id?b:a,n=net.querySelector(`.node[data-m="${o}"]`);if(n)n.classList.add("pk")}});
  const me=net.querySelector(`.node[data-m="${id}"]`);if(me)me.classList.add("pk","pkm");net.classList.add("peeking")}
 function place(n){const c=n.querySelector("circle").getBoundingClientRect(),t=n.querySelector(".nm").getBoundingClientRect();
  const w=tip.offsetWidth,h=tip.offsetHeight;let x=t.right+16;if(x+w>innerWidth-10)x=c.left-w-14;if(x<10)x=Math.max(10,Math.min(innerWidth-w-10,c.left));
  let y=c.top+c.height/2-h/2;y=Math.max(10,Math.min(innerHeight-h-10,y));tip.style.left=x+"px";tip.style.top=y+"px"}
 function show(n){const id=n.dataset.m,m=M[id];if(!m)return;clearTimeout(hideT);
  if(cur!==id){cur=id;
   const links=EDGES.filter(e=>e[0]===id||e[1]===id).length,tr=(AT[id]||[]).length;
   const first=((m.bio||"").match(/^.*?[.!?»”](\s|$)/)||[m.bio||""])[0];
   tip.style.setProperty("--c",BC(m.b)==="var(--cream)"?"var(--brass)":BC(m.b));
   tip.innerHTML=`<figure class="pol" style="--r:${rot(id)}deg">${photo(id)}<figcaption>${esc(m.name)}<small>${m.life}</small></figcaption></figure><div class="mt-body"><div class="mt-role">${esc(m.role)}</div><h5>${esc(m.name)}</h5><p>${esc(first)}</p><div class="mt-meta">${links} ${plr(links,"связь|связи|связей","connection|connections")}${tr?` · ${tr} ${plr(tr,"трек|трека|треков","track|tracks")}`:""}</div><div class="mt-hint">${tt("Нажмите — откроется полная карточка")}</div></div>`;
   tip.hidden=false;tip.classList.remove("in");void tip.offsetWidth;tip.classList.add("in");peek(id)}
  else tip.hidden=false;
  place(n)}
 function hide(){hideT=setTimeout(()=>{tip.hidden=true;tip.classList.remove("in");cur=null;clearPeek()},90)}
 net.querySelectorAll(".node").forEach(n=>{n.addEventListener("mouseenter",()=>show(n));n.addEventListener("mouseleave",hide);
  n.addEventListener("click",()=>{clearTimeout(hideT);tip.hidden=true;cur=null;clearPeek()})});
 addEventListener("scroll",()=>{if(!tip.hidden){tip.hidden=true;cur=null;clearPeek()}},{passive:true});
})();

/* ---------- Перья у «Индейцев» и ноты у «Музыки эпох» ---------- */
(function(){
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduce)return;
 const FC=["#ec5f86","#46bfa3","#e7ae45","#9d8cff","#ff8a5c","#f4ead6"];
 const feather=c=>`<svg viewBox="0 0 16 26" aria-hidden="true"><path d="M8 1C3 6 2 13 4 19c1 2 2 3 4 4 2-1 3-2 4-4 2-6 1-13-4-18z" fill="${c}"/><path d="M8 3v22" stroke="rgba(20,17,42,.55)" stroke-width="1"/><path d="M8 9l-3-2M8 13l-3.5-2M8 17l-3-2M8 9l3-2M8 13l3.5-2M8 17l3-2" stroke="rgba(20,17,42,.35)" stroke-width=".7"/></svg>`;
 const NOTES=["♪","♫","♬","♩"],NC=["#46bfa3","#e7ae45","#f4ead6","#9d8cff","#ec5f86"];
 function burst(btn,kind,n){const r=btn.getBoundingClientRect();
  for(let i=0;i<n;i++){const el=document.createElement("i");
   const x=r.width*(.15+Math.random()*.7),y=r.height*(.2+Math.random()*.5);
   if(kind==="f"){el.className="feath";el.innerHTML=feather(FC[(Math.random()*FC.length)|0]);
    const dx=(Math.random()-.5)*150,dy=-(28+Math.random()*48);
    el.style.cssText=`left:${x}px;top:${y}px;--dx:${dx}px;--dy:${dy}px;--s:${.7+Math.random()*.6};--r:${(Math.random()-.5)*260}deg;animation-duration:${1500+Math.random()*900}ms`}
   else{el.className="note";el.textContent=NOTES[(Math.random()*NOTES.length)|0];
    const dx=(Math.random()-.5)*110,dy=-(45+Math.random()*55);
    el.style.cssText=`left:${x}px;top:${y}px;color:${NC[(Math.random()*NC.length)|0]};--dx:${dx}px;--dy:${dy}px;--s:${.8+Math.random()*.7};--r:${(Math.random()-.5)*50}deg;animation-duration:${1100+Math.random()*700}ms`}
   btn.appendChild(el);el.addEventListener("animationend",()=>el.remove())}}
 function hook(btn,kind,first,more,every){let t=null;
  btn.addEventListener("mouseenter",()=>{burst(btn,kind,first);clearInterval(t);t=setInterval(()=>burst(btn,kind,more),every)});
  btn.addEventListener("mouseleave",()=>clearInterval(t));
  btn.addEventListener("click",()=>burst(btn,kind,Math.ceil(first/2)))}
 document.querySelectorAll(".mgi-btn").forEach(b=>hook(b,"f",8,2,320));
 const em=document.getElementById("eraMusic");if(em)hook(em,"n",7,2,280);
})();

/* ---------- Лента эпох: колесо мыши листает вбок, края гаснут ---------- */
(function(){const fade=()=>{const m=chips.scrollWidth-chips.clientWidth;chips.classList.toggle("fl",chips.scrollLeft>4);chips.classList.toggle("fr",chips.scrollLeft<m-4)};
 chips.addEventListener("scroll",fade,{passive:true});addEventListener("resize",fade);setTimeout(fade,300);
 chips.addEventListener("wheel",e=>{if(Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;const m=chips.scrollWidth-chips.clientWidth;if(m<2)return;
  const to=chips.scrollLeft+e.deltaY;if((e.deltaY<0&&chips.scrollLeft<=0)||(e.deltaY>0&&chips.scrollLeft>=m))return;
  e.preventDefault();chips.scrollLeft=Math.max(0,Math.min(m,to))},{passive:false});
})();

setIdx(0);chipEls[0].setAttribute("aria-current","true");
