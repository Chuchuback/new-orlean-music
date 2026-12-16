/* Ветка «Новый Орлеан»: раздел об индейцах Марди Гра */
/* ---------- Раздел: индейцы Марди Гра ---------- */
(function(){
 const roles=[
  ["Big Chief","Вождь","Ведёт племя и решает, куда оно идёт. У него самый роскошный костюм."],
  ["Spy Boy","Разведчик","Идёт на несколько кварталов впереди и высматривает другие племена."],
  ["Flag Boy","Знаменосец","Несёт флаг племени и передаёт сигналы от разведчика вождю."],
  ["Wild Man","Дикарь","Расчищает дорогу вождю на улице."],
  ["Big Queen","Королева","Идёт рядом с вождём в собственном костюме."],
  ["Trail Chief","Замыкающий вождь","Прикрывает вождя сзади. Бывают ещё Second Chief и принцессы."]
 ];
 TX(roles);document.getElementById("mgiRoles").innerHTML=roles.map(r=>`<div class="role"><b>${r[0]}</b><span>${r[1]}</span><p>${r[2]}</p></div>`).join("");
 const days=[
  ["Марди Гра","Жирный вторник","Главный день: племена выходят в новых костюмах, и вожди встречаются на улицах."],
  ["Ночь Святого Иосифа","19 марта","Выход после заката. Бисер и стразы горят под уличными фонарями."],
  ["Super Sunday","воскресенье около 19 марта","Дневное шествие племён. Традиция появилась в 1970-х."]
 ];
 TX(days);document.getElementById("mgiDays").innerHTML=days.map(d=>`<div class="day"><span>${d[1]}</span><b>${d[0]}</b><p>${d[2]}</p></div>`).join("");
 const line=[
  ["1953","Дэнни Баркер выпускает четыре песни по мотивам песен индейцев, среди них «Chocko Mo Feendo Hey».","barker-chockomo"],
  ["1953","Sugar Boy Crawford соединяет два клича в песню «Jock-A-Mo».","sugarboy-jockamo"],
  ["1964","Профессор Лонгхэр записывает «Big Chief» Эрла Кинга — карнавальный гимн.","longhair-bigchief"],
  ["1965","The Dixie Cups перепевают «Jock-A-Mo» как «Iko Iko».","dixiecups-iko"],
  ["1970","Wild Magnolias выпускают сингл «Handa Wanda» и выступают на первом Jazz Fest.","wildmag-handa"],
  ["1974","Альбом The Wild Magnolias с группой Вилли Ти: песни индейцев становятся фанком.","wildmag-peacepipe"],
  ["1976","Биг Чиф Джолли, его племянники Невиллы и The Meters записывают The Wild Tchoupitoulas.","jolly-indianred"],
  ["1992","Биг Чиф Дональд Харрисон-младший и Dr. John: альбом «Indian Blues».","harrison-indianblues"],
  ["2018","Cha Wa — альбом «Spyboy», номинация на «Грэмми».","chawa-mypeople"]
 ];
 TX(line);const L=listId(line.map(x=>x[2]));
 document.getElementById("mgiLine").innerHTML=line.map((x,i)=>`<li><span class="yr">${x[0]}</span><p>${esc(x[1])}</p><button class="trk mini-play" type="button" data-l="${L}" data-i="${LISTS[L].indexOf(x[2])}" data-k="${x[2]}" aria-label="${tt("Слушать")}"><span class="pl" aria-hidden="true"></span></button></li>`).join("");
 const tribes=[["Creole Wild West","старейшее известное племя, 1880-е"],["Yellow Pocahontas","племя Тути Монтаны"],["Wild Magnolias","Биг Чиф Бо Доллис"],["Golden Eagles","Биг Чиф Монк Будро"],["Wild Tchoupitoulas","Биг Чиф Джолли"],["Guardians of the Flame","Биг Чиф Дональд Харрисон-старший"],["Congo Square Nation","Биг Чиф Дональд Харрисон-младший, с 1999 года"],["Golden Blades","одно из племён Аптауна"],["Comanche Hunters","племя Девятого округа"]];
 TX(tribes);document.getElementById("mgiTribes").innerHTML=tribes.map(t=>`<li><b>${t[0]}</b><span>${t[1]}</span></li>`).join("");
 const ppl=["bodollis","monk","jolly","harrison","willietee","sugarboy","dixiecups","chawa","barker"];
 document.getElementById("mgiCards").innerHTML=ppl.map(id=>{const m=M[id];return `<article class="mcard" style="--c:${BC(m.b)==="var(--cream)"?"var(--brass)":BC(m.b)}">
   ${bigPolaroid(id).replace('class="pol drop"','class="pol"')}
   <div class="mbody"><div class="meta">${m.life} · ${esc(m.role)}</div><h3>${esc(m.name)}</h3><p>${esc(m.bio)}</p></div>
   <div class="mtracks">${playAllBtn(AT[id]||[],"Слушать")}${trackRows(AT[id]||[])}<button class="tomap" type="button" data-m="${id}">${tt("Связи на карте ↓")}</button></div></article>`}).join("");
 document.getElementById("mgiPlay").outerHTML=playAllBtn(MGI_LIST,"Слушать подборку индейцев");
 document.querySelectorAll("#mgiCards .tomap").forEach(b=>b.addEventListener("click",()=>{hideSheet();selectM(b.dataset.m);setTimeout(()=>document.getElementById("panel").scrollIntoView({behavior:"smooth",block:"start"}),60)}));
})();
