/* Ветка «Новый Орлеан»: данные */
const ART={
congo:()=>`<circle cx="310" cy="70" r="40" fill="var(--brass)" opacity=".22"/>
 <path d="M58 280C70 220 60 170 82 118" stroke="#2f6b5f" stroke-width="12" fill="none"/>
 <circle cx="70" cy="96" r="54" fill="var(--jade)" opacity=".28"/><circle cx="118" cy="74" r="40" fill="var(--jade)" opacity=".22"/><circle cx="40" cy="70" r="34" fill="var(--jade)" opacity=".2"/>
 <ellipse cx="200" cy="160" rx="60" ry="18" fill="none" stroke="var(--cream)" stroke-width="2" class="pulse"/>
 <ellipse cx="200" cy="160" rx="60" ry="18" fill="none" stroke="var(--rose)" stroke-width="2" class="pulse" style="animation-delay:-1.2s"/>
 <path d="M158 160L242 160L230 272L170 272Z" fill="var(--rose)"/><ellipse cx="200" cy="160" rx="42" ry="12" fill="var(--cream)"/>
 <polyline points="160,170 174,262 188,170 202,262 216,170 230,262 240,172" fill="none" stroke="var(--cream)" stroke-width="2.5"/>
 <path d="M262 200L318 200L310 274L270 274Z" fill="var(--brass)"/><ellipse cx="290" cy="200" rx="28" ry="8" fill="var(--cream)"/>
 <polyline points="266,208 278,268 290,208 302,268 314,208" fill="none" stroke="var(--night)" stroke-width="2"/>
 ${ground}`,
brass:()=>`<g class="float"><path d="M226 112Q296 20 372 112Z" fill="var(--rose)"/>
 <path d="M226 112q12 10 24 0q12 10 24 0q12 10 24 0q12 10 24 0q12 10 24 0q12 10 24 0" fill="none" stroke="var(--brass)" stroke-width="3"/>
 <path d="M299 112V210q0 14-12 14" stroke="var(--cream)" stroke-width="4" fill="none"/><circle cx="299" cy="54" r="5" fill="var(--brass)"/></g>
 <circle cx="150" cy="200" r="58" fill="none" stroke="var(--brass)" stroke-width="16"/>
 <circle cx="130" cy="112" r="62" fill="var(--brass)"/><circle cx="130" cy="112" r="46" fill="#b07a22"/><circle cx="130" cy="112" r="30" fill="#5a3d12"/>
 <rect x="178" y="178" width="12" height="38" rx="3" fill="var(--cream)"/><rect x="196" y="178" width="12" height="38" rx="3" fill="var(--cream)"/><rect x="214" y="178" width="12" height="38" rx="3" fill="var(--cream)"/>
 ${note(330,250,"var(--cream)",.9)}${note(40,240,"var(--jade)",.8)}${ground}`,
jazz:()=>`<circle cx="330" cy="86" r="70" fill="var(--brass)" opacity=".16" class="pulse" style="animation-duration:4s"/>
 <path d="M330 278V96" stroke="var(--cream)" stroke-width="6"/><path d="M308 96H352L344 66H316Z" fill="var(--cream)"/><rect x="316" y="72" width="28" height="22" fill="var(--brass)"/>
 <path d="M30 120Q100 168 30 216L176 176V160Z" fill="var(--brass)"/><rect x="170" y="158" width="118" height="20" rx="8" fill="var(--brass)"/>
 <rect x="200" y="132" width="12" height="28" rx="3" fill="var(--cream)"/><rect x="222" y="132" width="12" height="28" rx="3" fill="var(--cream)"/><rect x="244" y="132" width="12" height="28" rx="3" fill="var(--cream)"/>
 <rect x="286" y="162" width="18" height="12" rx="3" fill="var(--cream)"/>
 <g class="float">${note(120,90,"var(--jade)")}${note(176,66,"var(--rose)")}${note(232,96,"var(--cream)",.8)}</g>${ground}`,
armstrong:()=>`<g class="spin" style="animation-duration:5s"><circle cx="96" cy="104" r="64" fill="#0d0b1c"/>${grooves(96,104,30,62,8)}<circle cx="96" cy="104" r="24" fill="var(--rose)"/><circle cx="96" cy="104" r="4" fill="var(--night)"/><path d="M84 96h24" stroke="var(--cream)" stroke-width="2"/></g>
 <rect x="168" y="208" width="150" height="70" rx="6" fill="#8a5a1f"/><rect x="178" y="218" width="130" height="50" rx="4" fill="none" stroke="var(--brass)" stroke-width="2"/>
 <ellipse cx="243" cy="208" rx="70" ry="10" fill="#0d0b1c"/>
 <path d="M226 200L236 192Q286 150 318 40Q382 92 372 152Q300 168 246 204Z" fill="var(--brass)"/><path d="M318 40Q382 92 372 152Q350 120 318 40Z" fill="#b07a22"/>
 ${note(150,70,"var(--cream)",.85)}${ground}`,
rnb:()=>`<g class="spin" style="animation-duration:3s"><circle cx="282" cy="104" r="78" fill="#0d0b1c"/>${grooves(282,104,34,76,9)}<circle cx="282" cy="104" r="30" fill="var(--brass)"/><circle cx="282" cy="104" r="11" fill="var(--ink2)"/></g>
 ${keys()}
 <g class="float">${note(60,110,"var(--rose)")}${note(120,80,"var(--jade)")}${note(170,130,"var(--cream)",.8)}</g>`,
soul:()=>`${[0,1,2].map(i=>`<path d="M${130-i*26} ${70-i*6}Q${100-i*30} 120 ${130-i*26} ${170+i*6}" fill="none" stroke="var(--rose)" stroke-width="4" opacity="${.9-i*.25}"/><path d="M${270+i*26} ${70-i*6}Q${300+i*30} 120 ${270+i*26} ${170+i*6}" fill="none" stroke="var(--jade)" stroke-width="4" opacity="${.9-i*.25}"/>`).join("")}
 <rect x="160" y="40" width="80" height="132" rx="40" fill="var(--brass)"/>
 ${[0,1,2,3,4,5,6].map(i=>`<path d="M168 ${70+i*12}H232" stroke="#6b4a14" stroke-width="3"/>`).join("")}
 <rect x="186" y="172" width="28" height="18" fill="var(--cream)"/><path d="M200 190V268" stroke="var(--cream)" stroke-width="6"/><ellipse cx="200" cy="272" rx="52" ry="8" fill="var(--cream)"/>`,
funk:()=>`<circle cx="200" cy="140" r="120" fill="var(--rose)" opacity=".1" class="pulse" style="animation-duration:3.2s"/>${feathers()}
 <rect x="150" y="236" width="100" height="44" rx="8" fill="var(--ink2)" stroke="var(--brass)" stroke-width="3"/>
 ${[0,1,2,3,4].map(i=>`<circle cx="${166+i*17}" cy="258" r="5" fill="${["var(--rose)","var(--jade)","var(--brass)","var(--jade)","var(--rose)"][i]}"/>`).join("")}`,
newbrass:()=>`<circle cx="100" cy="196" r="66" fill="none" stroke="var(--brass)" stroke-width="18"/>
 <path d="M132 150Q180 70 250 60" stroke="var(--brass)" stroke-width="22" fill="none"/>
 <circle cx="282" cy="108" r="86" fill="var(--brass)"/><circle cx="282" cy="108" r="68" fill="#b07a22"/><circle cx="282" cy="108" r="44" fill="#5a3d12"/><circle cx="282" cy="108" r="20" fill="#2a1b07"/>
 <g class="float"><path d="M20 70Q60 20 100 70Z" fill="var(--jade)"/><path d="M60 70V120" stroke="var(--cream)" stroke-width="3"/>
 <path d="M150 230q14-18 30 0q-8 22-30 0Z" fill="var(--cream)" opacity=".8"/></g>${note(220,250,"var(--rose)")}${ground}`,
bounce:()=>`<rect x="40" y="70" width="150" height="208" rx="10" fill="#0d0b1c" stroke="var(--line)" stroke-width="2"/>
 <circle cx="115" cy="122" r="34" fill="#2c2655"/><circle cx="115" cy="122" r="14" fill="var(--jade)" class="pulse" style="animation-duration:.6s"/><circle cx="115" cy="122" r="10" fill="#3a335f"/>
 <circle cx="115" cy="218" r="46" fill="#2c2655"/><circle cx="115" cy="218" r="20" fill="var(--rose)" class="pulse" style="animation-duration:.6s;animation-delay:-.3s"/><circle cx="115" cy="218" r="14" fill="#3a335f"/>
 ${pads()}${ground}`,
katrina:()=>`<path d="${spiral(250,96,3.2,96)}" fill="none" stroke="var(--mute)" stroke-width="5" stroke-linecap="round" opacity=".7" class="spin" style="animation-duration:14s"/>
 <path d="M48 196H132V158L90 126L48 158Z" fill="var(--cream)" opacity=".92"/><rect x="80" y="168" width="20" height="28" fill="var(--night)"/>
 <path d="M56 196V236M124 196V236" stroke="var(--cream)" stroke-width="5"/>
 ${[0,1,2].map(i=>`<path d="M0 ${228+i*18}q25-12 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0" fill="none" stroke="var(--jade)" stroke-width="3" opacity="${.8-i*.2}"/>`).join("")}
 ${note(180,190,"var(--brass)",.9)}`,
today:()=>`<path d="M60 0L140 220H-20Z" fill="var(--brass)" opacity=".08"/><path d="M340 0L420 220H260Z" fill="var(--rose)" opacity=".08"/>
 ${house(20,"#4a4380",150)}${house(152,"#2f6b5f",170)}${house(284,"#7a3552",150)}
 <g class="float"><path d="M60 230H300" stroke="var(--brass)" stroke-width="7" stroke-linecap="round"/><path d="M90 252H280" stroke="var(--brass)" stroke-width="7" stroke-linecap="round"/>
 <path d="M300 230q16 11 0 22" stroke="var(--brass)" stroke-width="7" fill="none"/><path d="M40 216L76 241L40 266Z" fill="var(--brass)"/></g>`
};

/* ---------- Главы ---------- */
const yt=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
const ERAS=[
{id:"congo",year:"1718",range:"1718 – 1860",label:"Конго-сквер",c:"var(--rose)",
 title:"Конго-сквер и креольская опера",
 text:["Город основан французами в 1718 году и с первых лет живёт на перекрёстке Франции, Испании, Африки и Карибов. По воскресеньям порабощённые африканцы собирались на Конго-сквер и танцевали бамбулу и калинду под барабаны. Больше нигде в Северной Америке африканские ритмы не звучали так открыто.","В это же время Новый Орлеан становится оперной столицей страны. Креольский пианист Луи Моро Готшалк вплетает ритмы площади в салонную музыку."],
 facts:[["1718","основание города"],["1796","первая опера в США"],["1819","Латроб описывает танцы на площади"],["1859","Французский оперный театр"]],
 songs:[["Луи Моро Готшалк","Bamboula","1840-е","Gottschalk Bamboula"],["Луи Моро Готшалк","Le Bananier","1840-е","Gottschalk Le Bananier"],["Барабаны Конго-сквер","современная реконструкция","","Congo Square drum circle New Orleans"]],
 beat:{bpm:104,sw:0,k:"x.......x.......",t:"x..x..x.x..x..x.",s:"....x.......x..x",bell:"x..x..x...x.x..."}},
{id:"brass",year:"1865",range:"1865 – 1895",label:"Брасс-бэнды",c:"var(--brass)",
 title:"Духовые оркестры и «вторая линия»",
 text:["После Гражданской войны в городе осталось много дешёвых армейских духовых инструментов. Чернокожие и креольские музыканты собирают оркестры для парадов, пикников и похорон, которые устраивали общества взаимопомощи.","Так рождаются джазовые похороны: на кладбище идут медленно, под гимн, а обратно весело и в пляс. Толпу, которая танцует за оркестром с зонтиками и платками, называют «второй линией» (second line)."],
 facts:[["1865","конец Гражданской войны"],["1880-е","оркестры Excelsior и Onward"],["1890-е","регтайм в барах и салунах"]],
 songs:[["Традиционный гимн","Just a Closer Walk with Thee","","Just a Closer Walk with Thee New Orleans brass band"],["Традиционная","Didn't He Ramble","","Didn't He Ramble New Orleans brass band"],["Традиционная","When the Saints Go Marching In","","When the Saints Go Marching In New Orleans brass band"]],
 beat:{bpm:112,sw:0,root:41,k:"x.......x.......",s:"....x.x.....x.x.",bass:"0.......7.......",horn:"....x.......x...",chord:[0,4,7]}},
{id:"jazz",year:"1895",range:"1895 – 1917",label:"Рождение джаза",c:"var(--jade)",
 title:"Бадди Болден и Сторивилл",
 text:["Корнетист Бадди Болден играл блюз и госпел громко, свободно и с импровизацией. Его считают первым джазменом, хотя ни одной его записи не сохранилось. В 1897 году открывается квартал Сторивилл, и молодые музыканты находят там работу каждую ночь.","В 1917 году новоорлеанский Original Dixieland Jass Band записывает в Нью-Йорке первую джазовую пластинку. В том же году Сторивилл закрывают, и музыканты разъезжаются на север."],
 facts:[["~1895","оркестр Болдена"],["1897","открытие Сторивилла"],["1917","первая джазовая пластинка"],["1917","Сторивилл закрыт"]],
 songs:[["Original Dixieland Jass Band","Livery Stable Blues","1917","Original Dixieland Jass Band Livery Stable Blues"],["Original Dixieland Jass Band","Tiger Rag","1918","Original Dixieland Jass Band Tiger Rag 1918"],["Джелли Ролл Мортон","Buddy Bolden's Blues","1939","Jelly Roll Morton Buddy Bolden's Blues"]],
 beat:{bpm:120,sw:.2,root:39,k:"x.......x.......",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",bass:"0.......7.......",horn:"x.....x.....x...",chord:[0,4,7,10]}},
{id:"armstrong",year:"1923",range:"1918 – 1930",label:"Армстронг",c:"var(--brass)",
 title:"Эпоха Армстронга",
 text:["Новоорлеанцы увозят джаз в Чикаго. Кинг Оливер зовёт к себе молодого Луи Армстронга, и в 1923 году его Creole Jazz Band делает записи, которые до сих пор считаются эталоном коллективной импровизации.","В 1925–1928 годах Армстронг записывается со своими Hot Five и Hot Seven, и джаз из коллективной музыки становится искусством солиста. В эти же годы Джелли Ролл Мортон пишет первые продуманные джазовые аранжировки."],
 facts:[["1918","Оливер уезжает в Чикаго"],["1922","Армстронг у Оливера"],["1923","записи Creole Jazz Band"],["1928","«West End Blues»"]],
 songs:[["King Oliver's Creole Jazz Band","Dipper Mouth Blues","1923","King Oliver Dipper Mouth Blues 1923"],["Джелли Ролл Мортон","Black Bottom Stomp","1926","Jelly Roll Morton Black Bottom Stomp"],["Луи Армстронг","Potato Head Blues","1927","Louis Armstrong Potato Head Blues"],["Луи Армстронг","West End Blues","1928","Louis Armstrong West End Blues 1928"]],
 beat:{bpm:150,sw:.3,root:41,k:"x...x...x...x...",h:"x...x.x.x...x.x.",bass:"0...4...7...9...",horn:"......x.......x.",chord:[0,4,9]}},
{id:"rnb",year:"1949",range:"1945 – 1959",label:"R&B",c:"var(--rose)",
 title:"Ритм-энд-блюз и рождение рок-н-ролла",
 text:["В 1945 году Косимо Матасса открывает маленькую студию J&M на Рампарт-стрит. Здесь пианисты играют «румба-буги», смесь блюза с карибским ритмом, а барабанщик Эрл Палмер ставит тот самый бэкбит.","Песню Фэтса Домино «The Fat Man» (1949) часто называют одной из первых рок-н-ролльных пластинок. На студии записываются Ллойд Прайс и Литтл Ричард, а Профессор Лонгхэр на десятилетия вперёд задаёт фортепианный стиль города."],
 facts:[["1945","студия J&M"],["1949","«The Fat Man»"],["1952","«Lawdy Miss Clawdy»"],["1955","«Tutti Frutti»"]],
 songs:[["Фэтс Домино","The Fat Man","1949","Fats Domino The Fat Man"],["Профессор Лонгхэр","Tipitina","1953","Professor Longhair Tipitina"],["Литтл Ричард","Tutti Frutti","1955","Little Richard Tutti Frutti"],["Фэтс Домино","Blueberry Hill","1956","Fats Domino Blueberry Hill"]],
 beat:{bpm:116,sw:.3,root:40,k:"x...x...x...x...",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",bass:"0..4..7.9..7..4.",horn:"x.x.x.x.x.x.x.x.",chord:[0,4,7,10],hl:1}},
{id:"soul",year:"1961",range:"1960 – 1968",label:"Соул 60-х",c:"var(--jade)",
 title:"Соул Аллена Туссена",
 text:["Пианист, автор песен и продюсер Аллен Туссен становится главным архитектором новоорлеанского звука 60-х: лёгкого, игривого, с хитрыми партиями духовых. Его песни поют Ли Дорси, Ирма Томас и Эрни Кей-Доу.","В 1961 году «Mother-in-Law» Кей-Доу поднимается на первое место в чартах, и в том же году открывается Preservation Hall, где до сих пор каждый вечер играют традиционный джаз. В 1968 году Dr. John выпускает психоделический вуду-альбом «Gris-Gris»."],
 facts:[["1961","«Mother-in-Law» — №1"],["1961","открыт Preservation Hall"],["1964","«Chapel of Love»"],["1968","«Gris-Gris»"]],
 songs:[["Эрни Кей-Доу","Mother-in-Law","1961","Ernie K-Doe Mother-in-Law"],["Ирма Томас","Time Is on My Side","1964","Irma Thomas Time Is on My Side"],["The Dixie Cups","Iko Iko","1965","The Dixie Cups Iko Iko"],["Ли Дорси","Working in the Coal Mine","1966","Lee Dorsey Working in the Coal Mine"]],
 beat:{bpm:100,sw:.1,root:43,k:"x......x..x.....",s:"....x.......x...",h:"x.x.x.x.x.x.x.x.",bass:"0......7..5...7.",horn:"....x.......x...",chord:[0,4,7]}},
{id:"funk",year:"1969",range:"1965 – 1979",label:"Фанк",c:"var(--rose)",
 title:"Фанк и индейцы Марди Гра",
 text:["The Meters, бывшая ритм-секция Туссена, выходят на первый план. Их скупой «рваный» грув вырос из уличных парадных ритмов и потом стал одним из самых сэмплируемых в хип-хопе.","В 1970 году проходит первый Jazz & Heritage Festival. В 1976 году выходит альбом The Wild Tchoupitoulas: песни индейцев Марди Гра под аккомпанемент The Meters. Так называют чернокожие общины, которые шьют огромные карнавальные костюмы из перьев и бисера. Через год братья Невилл собирают The Neville Brothers."],
 facts:[["1969","«Cissy Strut»"],["1970","первый Jazz Fest"],["1976","The Wild Tchoupitoulas"],["1977","The Neville Brothers"]],
 songs:[["The Meters","Cissy Strut","1969","The Meters Cissy Strut"],["Dr. John","Right Place Wrong Time","1973","Dr. John Right Place Wrong Time"],["The Meters","Hey Pocky A-Way","1974","The Meters Hey Pocky A-Way"],["The Wild Tchoupitoulas","Brother John","1976","The Wild Tchoupitoulas Brother John"]],
 beat:{bpm:96,sw:.12,root:40,k:"x..x..x...x..x..",s:"....x.....x.x...",h:"xxxxxxxxxxxxxxxx",bass:"0..0..a.0..3.5.."}},
{id:"newbrass",year:"1977",range:"1977 – 1990",label:"Новый брасс",c:"var(--brass)",
 title:"Новые брасс-бэнды и молодые львы джаза",
 text:["Dirty Dozen Brass Band добавляет в уличный оркестр бибоп и фанк. В 1983 году братья Фрейзер собирают Rebirth Brass Band, громкий, танцевальный и хулиганский. С этих двух оркестров начинается современная сцена брасс-бэндов.","Тогда же трубач Уинтон Марсалис из музыкальной семьи Марсалисов становится лицом нового акустического джаза. В 1984 году он первым получает «Грэмми» одновременно за джаз и за классику."],
 facts:[["1977","Dirty Dozen Brass Band"],["1982","дебют Уинтона Марсалиса"],["1983","Rebirth Brass Band"],["1984","две «Грэмми» Марсалиса"]],
 songs:[["Dirty Dozen Brass Band","My Feet Can't Fail Me Now","1984","Dirty Dozen Brass Band My Feet Can't Fail Me Now"],["Уинтон Марсалис","Black Codes (From the Underground)","1985","Wynton Marsalis Black Codes From the Underground"],["Rebirth Brass Band","Do Whatcha Wanna","1991","Rebirth Brass Band Do Whatcha Wanna"]],
 beat:{bpm:108,sw:.15,root:41,k:"x..x....x..x.x..",s:"..x.x.xx..x.x.x.",bass:"0..0..7.5..5.7..",horn:"x.......x..x....",chord:[0,4,7,10],hl:3}},
{id:"bounce",year:"1991",range:"1991 – 2004",label:"Баунс",c:"var(--jade)",
 title:"Баунс и южный хип-хоп",
 text:["В 1991 году трек «Where Dey At» MC T Tucker и DJ Irv запускает баунс, местный хип-хоп с кричалками, построенный на сэмпле «Triggerman» из трека Show Boys «Drag Rap». Под него танцуют на блок-пати по всему городу.","Лейблы Cash Money (основан в 1991 году) и No Limit Мастера Пи превращают город в одну из столиц южного рэпа. Juvenile, Лил Уэйн и B.G. становятся известны по всей стране."],
 facts:[["1991","«Where Dey At»"],["1991","Cash Money Records"],["1997","«Make 'Em Say Uhh!»"],["1998","«400 Degreez»"]],
 songs:[["MC T Tucker & DJ Irv","Where Dey At","1991","MC T Tucker DJ Irv Where Dey At"],["Master P","Make 'Em Say Uhh!","1997","Master P Make Em Say Uhh"],["Juvenile","Ha","1998","Juvenile Ha 1998"]],
 beat:{bpm:98,sw:0,root:36,k:"x..x..x...x.....",s:"....x.......x..x",h:"x.x.x.x.x.x.x.x.",bass:"0.........3.....",bl:6}},
{id:"katrina",year:"2005",range:"2005 – 2009",label:"Катрина",c:"var(--mute)",
 title:"Катрина и возвращение",
 text:["29 августа 2005 года ураган «Катрина» и прорывы дамб затопили около 80% города. Тысячи музыкантов потеряли дома и инструменты, и их разбросало по всей стране.","Музыка стала способом вернуться. Гарри Конник-младший и Брэнфорд Марсалис строят «Музыкальную деревню», посёлок для музыкантов, а клубы на Френчмен-стрит открываются снова. Теренс Бланшар записывает реквием «A Tale of God's Will»."],
 facts:[["2005","ураган «Катрина»"],["2006","Jazz Fest проходит снова"],["2007","«A Tale of God's Will»"],["2008","«Tha Carter III» Лил Уэйна"]],
 songs:[["Луи Армстронг","Do You Know What It Means to Miss New Orleans","1947","Louis Armstrong Do You Know What It Means to Miss New Orleans"],["Теренс Бланшар","A Tale of God's Will (A Requiem for Katrina)","2007","Terence Blanchard A Tale of God's Will"],["Лил Уэйн","Tie My Hands","2008","Lil Wayne Tie My Hands"]],
 beat:{bpm:64,sw:0,root:38,k:"x.......x.......",bell:"x...............",bass:"0.......3.......",horn:"x.......x.......",chord:[0,3,7],hl:7}},
{id:"today",year:"2010",range:"2010 – сегодня",label:"Сегодня",c:"var(--brass)",
 title:"Город, который снова звучит",
 text:["Сериал HBO «Тримей» (2010) показал миру, как музыка держит город после катастрофы. Тромбонист Trombone Shorty смешивает брасс, фанк и рок, Big Freedia выводит баунс на мировые сцены, а Tank and the Bangas в 2017 году побеждают в конкурсе NPR Tiny Desk.","В 2022 году Джон Батист получает «Грэмми» за альбом года «We Are». А на Френчмен-стрит, как и сто лет назад, музыка звучит каждую ночь."],
 facts:[["2010","«Тримей» и «Backatown»"],["2017","Tank and the Bangas"],["2018","городу 300 лет"],["2022","«Грэмми» Джону Батисту"]],
 songs:[["Trombone Shorty","Hurricane Season","2010","Trombone Shorty Hurricane Season"],["Big Freedia","Explode","2014","Big Freedia Explode"],["Tank and the Bangas","Quick","2017","Tank and the Bangas Quick"],["Jon Batiste","Freedom","2021","Jon Batiste Freedom"]],
 beat:{bpm:112,sw:.1,root:41,k:"x..x..x.x..x.x..",s:"....x..x....x.x.",h:"x.xxx.xxx.xxx.xx",bass:"0..0..7.5..3.5..",horn:"..x...x.x.....x.",chord:[0,4,7,10],hl:1}}
];

/* ---------- Музыканты ---------- */
const BANDS=[
 {x:20,w:280,t:"Ранний джаз",c:"var(--brass)"},
 {x:310,w:340,t:"R&B · 1940–50-е",c:"var(--rose)"},
 {x:660,w:390,t:"Соул, фанк, индейцы · 60–70-е",c:"var(--jade)"},
 {x:1060,w:370,t:"Брасс и новый джаз · 70-е →",c:"var(--cream)"},
 {x:1440,w:340,t:"Хип-хоп и баунс · 90-е →",c:"var(--violet)"}
];
const M={
 ory:{name:"Кид Ори",ini:"КО",x:90,y:260,b:0,life:"1886–1973",role:"тромбон, бэндлидер",ch:"jazz",
  bio:"Руководил одним из главных оркестров Нового Орлеана 1910-х. В разные годы у него играли Кинг Оливер и Луи Армстронг. Его тромбон слышен на записях Hot Five Армстронга и Red Hot Peppers Мортона.",
  songs:[["Muskrat Ramble","Hot Five, 1926","Louis Armstrong Hot Five Muskrat Ramble 1926"],["Ory's Creole Trombone","1922","Kid Ory Ory's Creole Trombone 1922"]]},
 oliver:{name:"Кинг Оливер",ini:"КОл",x:100,y:120,b:0,life:"1881–1938",role:"корнет, бэндлидер",ch:"armstrong",
  bio:"Корнетист, которого в Новом Орлеане называли «королём». В 1918 году уехал в Чикаго, а в 1922-м позвал туда Армстронга второй трубой. Записи его Creole Jazz Band 1923 года — первые великие пластинки чёрного новоорлеанского джаза.",
  songs:[["Dipper Mouth Blues","1923","King Oliver Dipper Mouth Blues 1923"],["Snake Rag","1923","King Oliver Snake Rag 1923"]]},
 morton:{name:"Джелли Ролл Мортон",ini:"ДМ",x:200,y:380,b:0,life:"1890–1941",role:"фортепиано, композитор",ch:"armstrong",
  bio:"Креольский пианист, называвший себя изобретателем джаза. Он преувеличивал, но первым стал записывать джаз как продуманную композицию с аранжировкой. В 1926–1927 годах записывался в Чикаго со своим ансамблем Red Hot Peppers.",
  songs:[["Black Bottom Stomp","1926","Jelly Roll Morton Black Bottom Stomp"],["King Porter Stomp","1923","Jelly Roll Morton King Porter Stomp"]]},
 armstrong:{name:"Луи Армстронг",ini:"ЛА",x:230,y:190,b:0,life:"1901–1971",role:"труба, вокал",ch:"armstrong",
  bio:"Вырос в бедном районе Нового Орлеана и научился играть на корнете в приюте для мальчиков. Ученик Кинга Оливера. Записи Hot Five и Hot Seven 1925–1928 годов сделали джаз искусством солиста, а его голос и улыбка сделали джаз мировой музыкой.",
  songs:[["West End Blues","1928","Louis Armstrong West End Blues 1928"],["What a Wonderful World","1967","Louis Armstrong What a Wonderful World"]]},
 bechet:{name:"Сидни Беше",ini:"СБ",x:100,y:500,b:0,life:"1897–1959",role:"кларнет, сопрано-саксофон",ch:"jazz",
  bio:"Первый великий джазовый солист на сопрано-саксофоне. В 1924 году записывался вместе с Армстронгом в ансамбле Clarence Williams' Blue Five. В 1950 году переехал во Францию и стал там звездой.",
  songs:[["Petite Fleur","1952","Sidney Bechet Petite Fleur"],["Summertime","1939","Sidney Bechet Summertime 1939"]]},

 bartholomew:{name:"Дейв Бартоломью",ini:"ДБ",x:400,y:130,b:1,life:"1918–2019",role:"труба, продюсер, автор песен",ch:"rnb",
  bio:"Трубач и бэндлидер, ставший главным продюсером Нового Орлеана 1950-х. Вместе с Фэтсом Домино написал «The Fat Man», «Ain't That a Shame» и десятки других хитов. Продюсировал «Lawdy Miss Clawdy» Ллойда Прайса и «I Hear You Knocking» Смайли Льюиса.",
  songs:[["The Monkey","1957","Dave Bartholomew The Monkey"],["Ain't That a Shame","Фэтс Домино, 1955","Fats Domino Ain't That a Shame"]]},
 matassa:{name:"Косимо Матасса",ini:"КМ",x:455,y:250,b:1,life:"1926–2014",role:"звукоинженер, владелец студии J&M",ch:"rnb",
  bio:"Владелец студии J&M, где записан почти весь новоорлеанский R&B 1950-х: Фэтс Домино, Литтл Ричард, Ллойд Прайс, Guitar Slim. Именно он познакомил Арта Рупа с лейбла Specialty с Дейвом Бартоломью. Его называют одним из создателей звука рок-н-ролла.",
  songs:[["Lawdy Miss Clawdy","записано на J&M, 1952","Lloyd Price Lawdy Miss Clawdy"],["The Things That I Used to Do","записано на J&M, 1953","Guitar Slim The Things That I Used to Do"]]},
 fats:{name:"Фэтс Домино",ini:"ФД",x:560,y:120,b:1,life:"1928–2017",role:"фортепиано, вокал",ch:"rnb",
  bio:"Пианист из Нижнего Девятого района и одна из главных звёзд рок-н-ролла 1950-х. Все главные хиты записал с Дейвом Бартоломью на студии Косимо Матассы. Сыграл вступление на фортепиано в «Lawdy Miss Clawdy» Ллойда Прайса. Во время Катрины его сначала считали пропавшим, но спасатели нашли его живым.",
  songs:[["The Fat Man","1949","Fats Domino The Fat Man"],["Blueberry Hill","1956","Fats Domino Blueberry Hill"]]},
 lloydprice:{name:"Ллойд Прайс",ini:"ЛП",x:590,y:265,b:1,life:"1933–2021",role:"вокал, автор песен",ch:"rnb",
  bio:"Совсем юным записал на студии J&M «Lawdy Miss Clawdy» (1952): продюсер — Дейв Бартоломью, на фортепиано — Фэтс Домино, на барабанах — Эрл Палмер. Песня стала первой в R&B-чарте. Позже — хит «Stagger Lee».",
  songs:[["Lawdy Miss Clawdy","1952","Lloyd Price Lawdy Miss Clawdy"],["Stagger Lee","1958","Lloyd Price Stagger Lee"]]},
 palmer:{name:"Эрл Палмер",ini:"ЭП",x:380,y:330,b:1,life:"1924–2008",role:"барабаны",ch:"rnb",
  bio:"Барабанщик оркестра Бартоломью и студии J&M, которого считают одним из авторов рок-н-ролльного бэкбита. Играл у Фэтса Домино, Литтл Ричарда и Ллойда Прайса. В 1957 году переехал в Лос-Анджелес и стал одним из самых востребованных сессионных музыкантов Голливуда.",
  songs:[["Tutti Frutti","Литтл Ричард, 1955","Little Richard Tutti Frutti"],["Lawdy Miss Clawdy","Ллойд Прайс, 1952","Lloyd Price Lawdy Miss Clawdy"]]},
 richard:{name:"Литтл Ричард",ini:"ЛР",x:570,y:380,b:1,life:"1932–2020",role:"вокал, фортепиано",ch:"rnb",
  bio:"Родом из Джорджии, но свои главные хиты, «Tutti Frutti» (1955) и «Long Tall Sally», записал в Новом Орлеане на студии J&M с местными студийными музыкантами.",
  songs:[["Tutti Frutti","1955","Little Richard Tutti Frutti"],["Long Tall Sally","1956","Little Richard Long Tall Sally"]]},
 smiley:{name:"Смайли Льюис",ini:"СЛ",x:390,y:460,b:1,life:"1913–1966",role:"вокал, гитара",ch:"rnb",
  bio:"Его главный хит «I Hear You Knocking» (1955) написал и спродюсировал Дейв Бартоломью, а знаменитую партию фортепиано сыграл Хьюи «Пиано» Смит. Песню потом пели многие, от Гейл Сторм до Дейва Эдмундса.",
  songs:[["I Hear You Knocking","1955","Smiley Lewis I Hear You Knocking"],["One Night","1956","Smiley Lewis One Night"]]},
 huey:{name:"Хьюи «Пиано» Смит",ini:"ХС",x:520,y:500,b:1,life:"1934–2023",role:"фортепиано",ch:"rnb",
  bio:"Сессионный пианист, учившийся на манере Профессора Лонгхэра. Играл на «I Hear You Knocking» Смайли Льюиса и «Those Lonely Lonely Nights» Эрла Кинга, был пианистом первых сессий Литтл Ричарда для Specialty. В 1957 году со своей группой The Clowns выпустил хит «Rockin' Pneumonia and the Boogie Woogie Flu».",
  songs:[["Rockin' Pneumonia and the Boogie Woogie Flu","1957","Huey Piano Smith Rockin Pneumonia and the Boogie Woogie Flu"],["Don't You Just Know It","1958","Huey Piano Smith Don't You Just Know It"]]},
 longhair:{name:"Профессор Лонгхэр",ini:"ПЛ",x:610,y:600,b:1,life:"1918–1980",role:"фортепиано, вокал",ch:"rnb",
  bio:"Генри Роланд Бёрд смешал блюз с румбой и калипсо, и его манера стала основой новоорлеанского фортепиано. Аллен Туссен, Dr. John и Хьюи Смит учились на его игре. В 1964 году записал карнавальный гимн Эрла Кинга «Big Chief». Клуб Tipitina's назван в честь его песни.",
  songs:[["Tipitina","1953","Professor Longhair Tipitina"],["Big Chief","1964","Professor Longhair Big Chief"],["Go to the Mardi Gras","1959","Professor Longhair Go to the Mardi Gras"]]},
 guitarslim:{name:"Guitar Slim",ini:"GS",x:390,y:600,b:1,life:"1926–1959",role:"гитара, вокал",ch:"rnb",
  bio:"Эдди Джонс, шоумен в ярких костюмах и с крашеными в тон волосами. «The Things That I Used to Do» (1953) записал на студии Матассы: аранжировку и фортепиано сделал молодой Рэй Чарльз. Песня стала одним из главных R&B-хитов десятилетия.",
  songs:[["The Things That I Used to Do","1953","Guitar Slim The Things That I Used to Do"],["The Story of My Life","1954","Guitar Slim The Story of My Life"]]},
 earlking:{name:"Эрл Кинг",ini:"ЭК",x:500,y:700,b:1,life:"1934–2003",role:"гитара, вокал, автор песен",ch:"soul",
  bio:"Ученик Guitar Slim: однажды даже подменял его на гастролях, и публика не заметила. Написал «Come On» (её потом записал Джими Хендрикс), «Trick Bag» и карнавальный гимн «Big Chief», который в 1964 году записал Профессор Лонгхэр с вокалом и свистом самого Кинга. Писал для Ли Дорси и Вилли Ти.",
  songs:[["Come On (Let the Good Times Roll)","1960","Earl King Come On Let the Good Times Roll"],["Trick Bag","1962","Earl King Trick Bag"]]},

 toussaint:{name:"Аллен Туссен",ini:"АТ",x:810,y:330,b:2,life:"1938–2015",role:"фортепиано, продюсер, автор песен",ch:"soul",
  bio:"Скромный гений за кадром. Написал и спродюсировал «Mother-in-Law» Эрни Кей-Доу, «Ooh Poo Pah Doo» Джесси Хилла, «I Like It Like That» Криса Кеннера, хиты Ли Дорси и Ирмы Томас. С The Meters в роли студийной группы спродюсировал «Right Place Wrong Time» Dr. John и «Lady Marmalade» группы Labelle. В 2006 году записал альбом с Элвисом Костелло.",
  songs:[["Southern Nights","1975","Allen Toussaint Southern Nights"],["Working in the Coal Mine","Ли Дорси, 1966","Lee Dorsey Working in the Coal Mine"]]},
 irma:{name:"Ирма Томас",ini:"ИТ",x:725,y:235,b:2,life:"р. 1941",role:"вокал",ch:"soul",
  bio:"Её называют «королевой соула Нового Орлеана». Ранние хиты для неё писал и продюсировал Аллен Туссен. Песню «Time Is on My Side» из её репертуара в том же 1964 году записали Rolling Stones. Ирма до сих пор выступает на Jazz Fest.",
  songs:[["It's Raining","1962","Irma Thomas It's Raining"],["Time Is on My Side","1964","Irma Thomas Time Is on My Side"]]},
 kdoe:{name:"Эрни Кей-Доу",ini:"КД",x:700,y:420,b:2,life:"1933–2001",role:"вокал",ch:"soul",
  bio:"«Mother-in-Law» (1961) — песню написал, спродюсировал и сыграл в ней соло на фортепиано Аллен Туссен — поднялась на первое место и в поп-, и в R&B-чарте. Басом «mother-in-law» поёт Бенни Спеллман. Сам Кей-Доу называл себя «императором вселенной».",
  songs:[["Mother-in-Law","1961","Ernie K-Doe Mother-in-Law"],["Here Come the Girls","1970","Ernie K-Doe Here Come the Girls"]]},
 kenner:{name:"Крис Кеннер",ini:"КК",x:820,y:470,b:2,life:"1929–1976",role:"вокал, автор песен",ch:"soul",
  bio:"Автор «Land of 1000 Dances», которую потом пели Уилсон Пикетт и многие другие. С Алленом Туссеном записал свой главный хит «I Like It Like That» (1961), поднявшийся на второе место.",
  songs:[["I Like It Like That","1961","Chris Kenner I Like It Like That"],["Land of 1000 Dances","1962","Chris Kenner Land of 1000 Dances"]]},
 dorsey:{name:"Ли Дорси",ini:"ЛД",x:940,y:400,b:2,life:"1924–1986",role:"вокал",ch:"soul",
  bio:"Бывший боксёр. Почти все его хиты — «Ya Ya» (1961), «Ride Your Pony», «Working in the Coal Mine» (1966), «Yes We Can» — спродюсировал Аллен Туссен, а аккомпанировали The Meters. «Do-Re-Mi» для него написал Эрл Кинг.",
  songs:[["Ya Ya","1961","Lee Dorsey Ya Ya"],["Ride Your Pony","1965","Lee Dorsey Ride Your Pony"],["Yes We Can Can","1970","Lee Dorsey Yes We Can Can"]]},
 jessiehill:{name:"Джесси Хилл",ini:"ДХ",x:710,y:580,b:2,life:"1932–1996",role:"вокал, барабаны",ch:"soul",
  bio:"Был барабанщиком у Профессора Лонгхэра и Хьюи «Пиано» Смита. Его «Ooh Poo Pah Doo» (1960), спродюсированная Алленом Туссеном, стала карнавальным гимном. Дед трубача Джеймса Эндрюса и Trombone Shorty.",
  songs:[["Ooh Poo Pah Doo","1960","Jessie Hill Ooh Poo Pah Doo"]]},
 drjohn:{name:"Dr. John",ini:"DJ",x:760,y:110,b:2,life:"1941–2019",role:"фортепиано, гитара, вокал",ch:"funk",
  bio:"Мак Ребеннак подростком начинал сессионным гитаристом на студии Косимо Матассы. После того как в 1961 году ему прострелили палец, перешёл на фортепиано. Учителем считал Профессора Лонгхэра. Образ «Night Tripper» с вуду-психоделией появился на альбоме «Gris-Gris» (1968). На «Gumbo» (1972) он перепел классику города, а «Right Place Wrong Time» (1973) записал с Туссеном и The Meters. Шесть «Грэмми», Зал славы рок-н-ролла с 2011 года.",
  songs:[["Right Place Wrong Time","1973","Dr. John Right Place Wrong Time"],["Such a Night","1973","Dr. John Such a Night"],["I Walk on Guilded Splinters","1968","Dr. John I Walk on Guilded Splinters"]]},
 meters:{name:"The Meters",ini:"M",x:890,y:200,b:2,life:"с 1965",role:"фанк-группа",ch:"funk",
  bio:"Арт Невилл (клавишные), Лео Ноцентелли (гитара), Джордж Портер-младший (бас) и Зигабу Модалисте (барабаны). Были студийной группой Аллена Туссена и аккомпанировали Ли Дорси, Dr. John и Labelle. В 1975 году открывали концерты Rolling Stones. Их грув — один из самых сэмплируемых в хип-хопе.",
  songs:[["Cissy Strut","1969","The Meters Cissy Strut"],["Look-Ka Py Py","1969","The Meters Look-Ka Py Py"]]},
 nevilles:{name:"The Neville Brothers",ini:"NB",x:960,y:90,b:2,life:"с 1977",role:"семейная группа",ch:"funk",
  bio:"Арт, Чарльз, Аарон и Сирил Невиллы. Их дядя Джордж Лэндри, Биг Чиф Джолли из племени Wild Tchoupitoulas, собрал племянников и The Meters для альбома 1976 года, и после этого братья создали свою группу. У Аарона Невилла был хит «Tell It Like It Is» (1966) и дуэты с Линдой Ронстадт.",
  songs:[["Yellow Moon","1989","The Neville Brothers Yellow Moon"],["Tell It Like It Is","Аарон Невилл, 1966","Aaron Neville Tell It Like It Is"]]},
 jolly:{name:"Биг Чиф Джолли",ini:"БЧ",x:1000,y:250,b:2,life:"Wild Tchoupitoulas",role:"вокал, Биг Чиф",ch:"funk",
  bio:"Джордж Лэндри, вождь племени индейцев Марди Гра Wild Tchoupitoulas и дядя братьев Невилл. В 1976 году записал альбом The Wild Tchoupitoulas с The Meters и племянниками. После этой записи братья собрали The Neville Brothers.",
  songs:[["Brother John","1976","The Wild Tchoupitoulas Brother John"],["Meet de Boys on the Battlefront","1976","The Wild Tchoupitoulas Meet de Boys on the Battlefront"]]},
 willietee:{name:"Вилли Ти",ini:"ВТ",x:900,y:560,b:2,life:"1944–2007",role:"клавишные, продюсер",ch:"funk",
  bio:"Уилсон Тёрбинтон. Записал соул-песню Эрла Кинга «Teasin' You» (1965), а в 1974 году спродюсировал и сыграл на альбоме The Wild Magnolias — одном из первых, где песни индейцев Марди Гра прозвучали как фанк.",
  songs:[["Teasin' You","1965","Willie Tee Teasin' You"],["Smoke My Peace Pipe","The Wild Magnolias, 1974","Wild Magnolias Smoke My Peace Pipe"]]},
 bodollis:{name:"Бо Доллис",ini:"БД",x:1000,y:500,b:2,life:"1944–2015",role:"вокал, Биг Чиф Wild Magnolias",ch:"funk",
  bio:"Биг Чиф племени Wild Magnolias. Вместе с Монком Будро вывел песни индейцев Марди Гра на пластинки: сингл «Handa Wanda» (1970), выступление на первом Jazz Fest и альбом 1974 года с группой Вилли Ти, после которого Wild Magnolias выступили в Карнеги-холле.",
  songs:[["Handa Wanda","1970","Wild Magnolias Handa Wanda"],["Smoke My Peace Pipe","1974","Wild Magnolias Smoke My Peace Pipe"]]},
 monk:{name:"Монк Будро",ini:"МБ",x:1000,y:660,b:2,life:"р. 1941",role:"вокал, Биг Чиф Golden Eagles",ch:"funk",
  bio:"Биг Чиф племени Golden Eagles и друг детства Бо Доллиса. Вместе с ним вёл Wild Magnolias и записал знаменитый альбом 1974 года.",
  songs:[["Indian Red","Монк Будро","Monk Boudreaux Indian Red"]]},
 booker:{name:"Джеймс Букер",ini:"ДжБ",x:820,y:720,b:2,life:"1939–1983",role:"фортепиано",ch:"newbrass",
  bio:"Виртуоз по прозвищу «Пиано-принц Нового Орлеана», соединявший классическую технику с блюзом и буги. Гарри Конник-младший мальчиком брал у него уроки.",
  songs:[["Junco Partner","1976","James Booker Junco Partner"],["Gonzo","1960","James Booker Gonzo 1960"]]},

 barker:{name:"Дэнни Баркер",ini:"ДнБ",x:1120,y:110,b:3,life:"1909–1994",role:"банджо, гитара, педагог",ch:"newbrass",
  bio:"Банджоист и гитарист, игравший с Джелли Ролл Мортоном, Сидни Беше и много лет в оркестре Кэба Кэллоуэя. Вернувшись в Новый Орлеан, в 1970 году собрал детский оркестр при баптистской церкви Fairview. Через него прошли Уинтон и Брэнфорд Марсалисы, а выпускники основали Dirty Dozen Brass Band. Без него новой волны брасс-бэндов могло бы не случиться.",
  songs:[["My Indian Red","Дэнни Баркер","Danny Barker My Indian Red"],["Don't You Feel My Leg","Blue Lu Barker, 1938","Blue Lu Barker Don't You Feel My Leg"]]},
 dirtydozen:{name:"Dirty Dozen Brass Band",ini:"DD",x:1350,y:110,b:3,life:"с 1977",role:"брасс-бэнд",ch:"newbrass",
  bio:"Выросли из детского оркестра Дэнни Баркера: бывшие участники Fairview и Hurricane Brass Band в 1977 году собрали новый оркестр. Добавили в уличную музыку бибоп, фанк и R&B и снова сделали брасс-бэнды модными.",
  songs:[["My Feet Can't Fail Me Now","1984","Dirty Dozen Brass Band My Feet Can't Fail Me Now"],["Voodoo","1989","Dirty Dozen Brass Band Voodoo"]]},
 wynton:{name:"Уинтон Марсалис",ini:"УМ",x:1250,y:190,b:3,life:"р. 1961",role:"труба",ch:"newbrass",
  bio:"Подростком играл в детском оркестре Дэнни Баркера. В 18 лет попал в Jazz Messengers Арта Блейки, а в 1980-х стал лидером «молодых львов», вернувших моду на акустический джаз. В 1984 году первым получил «Грэмми» одновременно за джаз и за классику, в 1997-м первым из джазменов получил Пулитцеровскую премию. Руководит Jazz at Lincoln Center.",
  songs:[["Black Codes (From the Underground)","1985","Wynton Marsalis Black Codes From the Underground"],["Blood on the Fields","1997","Wynton Marsalis Blood on the Fields"]]},
 blanchard:{name:"Теренс Бланшар",ini:"ТБ",x:1130,y:290,b:3,life:"р. 1962",role:"труба, композитор",ch:"katrina",
  bio:"Ученик Эллиса Марсалиса. В 1982 году вместе с Дональдом Харрисоном сменил братьев Марсалисов в Jazz Messengers, потом они вели общий квинтет. Пишет музыку к фильмам Спайка Ли, а реквием «A Tale of God's Will» (2007) вырос из музыки к его фильму о Катрине «When the Levees Broke». В 2021 году его «Fire Shut Up in My Bones» стала первой оперой чернокожего композитора в Метрополитен-опере.",
  songs:[["A Tale of God's Will","2007","Terence Blanchard A Tale of God's Will"],["Black Pearl","с Дональдом Харрисоном, 1988","Donald Harrison Terence Blanchard Black Pearl"]]},
 ellis:{name:"Эллис Марсалис",ini:"ЭМ",x:1250,y:340,b:3,life:"1934–2020",role:"фортепиано, педагог",ch:"newbrass",
  bio:"Пианист и, пожалуй, самый влиятельный джазовый педагог города. Отец Уинтона, Брэнфорда, Делфейо и Джейсона Марсалисов. Среди его учеников Гарри Конник-младший, Теренс Бланшар и Дональд Харрисон.",
  songs:[["Swingin' at the Haven","Эллис Марсалис","Ellis Marsalis Swingin' at the Haven"]]},
 branford:{name:"Брэнфорд Марсалис",ini:"БМ",x:1370,y:260,b:3,life:"р. 1960",role:"саксофон",ch:"katrina",
  bio:"Старший брат Уинтона, тоже прошёл через оркестр Дэнни Баркера. Играл в квинтете брата, потом в группе Стинга, в 1992–1995 годах руководил оркестром The Tonight Show. После Катрины вместе с Гарри Конником-младшим придумал «Музыкальную деревню» для музыкантов.",
  songs:[["Englishman in New York","Стинг, саксофон — Брэнфорд, 1987","Sting Englishman in New York"],["Branford Marsalis Quartet","концерт","Branford Marsalis Quartet live"]]},
 harrison:{name:"Дональд Харрисон-мл.",ini:"ДХм",x:1140,y:460,b:3,life:"р. 1960",role:"альт-саксофон, Биг Чиф",ch:"newbrass",
  bio:"Саксофонист и Биг Чиф Congo Square Nation. Сын Биг Чифа Дональда Харрисона-старшего, в костюме индейца Марди Гра выходил с двух лет. В 1980-х вместе с Теренсом Бланшаром играл в Jazz Messengers Арта Блейки, потом они вели общий квинтет. Наставник Christian Scott, Trombone Shorty и Джона Батиста; NEA Jazz Master.",
  songs:[["Black Pearl","с Теренсом Бланшаром, 1988","Donald Harrison Terence Blanchard Black Pearl"],["Nouveau Swing","1996","Donald Harrison Nouveau Swing"]]},
 connick:{name:"Гарри Конник-мл.",ini:"ГК",x:1370,y:420,b:3,life:"р. 1967",role:"фортепиано, вокал",ch:"katrina",
  bio:"Мальчиком брал уроки у Джеймса Букера и учился у Эллиса Марсалиса. Прославился саундтреком к фильму «Когда Гарри встретил Салли» (1989). После Катрины вместе с Брэнфордом Марсалисом основал «Музыкальную деревню».",
  songs:[["It Had to Be You","1989","Harry Connick Jr It Had to Be You"]]},
 shorty:{name:"Trombone Shorty",ini:"TS",x:1260,y:520,b:3,life:"р. 1986",role:"тромбон, труба, вокал",ch:"today",
  bio:"Трой Эндрюс, внук Джесси Хилла и младший брат трубача Джеймса Эндрюса. Наставниками называет Сирила Невилла, Уинтона Марсалиса, Кермита Раффинса, Аллена Туссена и Ленни Кравица. Учился в NOCCA вместе с Джоном Батистом. Смешивает брасс, фанк, хип-хоп и рок; прорывом стал альбом «Backatown» (2010).",
  songs:[["Hurricane Season","2010","Trombone Shorty Hurricane Season"],["Backatown","2010","Trombone Shorty Backatown"]]},
 rebirth:{name:"Rebirth Brass Band",ini:"RB",x:1380,y:590,b:3,life:"с 1983",role:"брасс-бэнд",ch:"newbrass",
  bio:"Основан в 1983 году школьниками из Треме: братьями Филипом и Китом Фрейзерами и трубачом Кермитом Раффинсом. Их вдохновил успех Dirty Dozen. Смешивают вторую линию с фанком и хип-хопом. «Do Whatcha Wanna» написал Раффинс, и она стала классикой брасс-бэндов.",
  songs:[["Do Whatcha Wanna","1991","Rebirth Brass Band Do Whatcha Wanna"],["Feel Like Funkin' It Up","1989","Rebirth Brass Band Feel Like Funkin' It Up"]]},
 kermit:{name:"Кермит Раффинс",ini:"КР",x:1270,y:660,b:3,life:"р. 1964",role:"труба, вокал",ch:"newbrass",
  bio:"Сооснователь Rebirth Brass Band. В 1990-х ушёл в традиционный джаз и собрал квинтет Barbecue Swingers; главным влиянием называет Луи Армстронга. Один из наставников Trombone Shorty.",
  songs:[["Do Whatcha Wanna","Rebirth Brass Band","Rebirth Brass Band Do Whatcha Wanna"],["Kermit Ruffins & the Barbecue Swingers","концерт","Kermit Ruffins Barbecue Swingers live"]]},
 christian:{name:"Christian Scott",ini:"CS",x:1130,y:620,b:3,life:"р. 1983",role:"труба",ch:"today",
  bio:"Сейчас выступает как Chief Xian aTunde Adjuah. Внук Биг Чифа Дональда Харрисона-старшего. Джазу начал учиться у дяди, Дональда Харрисона-младшего, в 12 лет, а в 16 уже играл в его квинтете. Сыграл на дебютном альбоме Джона Батиста.",
  songs:[["Ruler Rebel","2017","Christian Scott aTunde Adjuah Ruler Rebel"],["Kind of New","с Дональдом Харрисоном, 2002","Donald Harrison Kind of New"]]},
 batiste:{name:"Джон Батист",ini:"JB",x:1210,y:760,b:3,life:"р. 1986",role:"фортепиано, вокал",ch:"today",
  bio:"Из музыкальной династии Батистов: среди родных — Лайонел Батист из Treme Brass Band и Рассел Батист-младший из Funky Meters. Учился в NOCCA вместе с Trombone Shorty, потом в Джульярде; наставником называет Уинтона Марсалиса. Дебютный альбом записал в 17 лет с Дональдом Харрисоном и Christian Scott. «Оскар» за музыку к «Душе» и «Грэмми» за альбом года «We Are» (2022).",
  songs:[["Freedom","2021","Jon Batiste Freedom"],["Cry","2021","Jon Batiste Cry"]]},
 booker2:null,

 mannie:{name:"Mannie Fresh",ini:"MF",x:1520,y:150,b:4,life:"р. 1969",role:"продюсер, диджей",ch:"bounce",
  bio:"Главный продюсер Cash Money Records в 1990-х. Его биты с баунс-ритмом определили звук лейбла: «400 Degreez» Juvenile, ранние альбомы Лил Уэйна, группа Hot Boys. Вместе с Birdman выступал дуэтом Big Tymers.",
  songs:[["Still Fly","Big Tymers, 2002","Big Tymers Still Fly"]]},
 birdman:{name:"Birdman",ini:"BM",x:1680,y:120,b:4,life:"р. 1969",role:"рэп, сооснователь Cash Money",ch:"bounce",
  bio:"Брайан Уильямс в 1991 году вместе с братом Рональдом «Слимом» Уильямсом основал Cash Money Records. С Mannie Fresh выступал дуэтом Big Tymers, с Лил Уэйном записал совместный альбом.",
  songs:[["Still Fly","Big Tymers, 2002","Big Tymers Still Fly"],["Stuntin' Like My Daddy","с Лил Уэйном, 2006","Birdman Lil Wayne Stuntin Like My Daddy"]]},
 juvenile:{name:"Juvenile",ini:"J",x:1530,y:310,b:4,life:"р. 1975",role:"рэп",ch:"bounce",
  bio:"Начинал на баунс-сцене начала 90-х. Альбом «400 Degreez» (1998), спродюсированный Mannie Fresh, стал многократно платиновым. Вместе с Лил Уэйном, B.G. и Turk входил в группу Hot Boys.",
  songs:[["Ha","1998","Juvenile Ha 1998"],["Slow Motion","2004","Juvenile Slow Motion"]]},
 wayne:{name:"Лил Уэйн",ini:"LW",x:1690,y:300,b:4,life:"р. 1982",role:"рэп",ch:"katrina",
  bio:"Подписал контракт с Cash Money в 11 лет и начинал в Hot Boys. «Tha Carter III» (2008) разошёлся тиражом больше миллиона копий за первую неделю, а песня с него «Tie My Hands» — о городе после Катрины. На его лейбле Young Money начинали Дрейк и Ники Минаж.",
  songs:[["A Milli","2008","Lil Wayne A Milli"],["Tie My Hands","2008","Lil Wayne Tie My Hands"]]},
 masterp:{name:"Master P",ini:"MP",x:1530,y:470,b:4,life:"р. 1970",role:"рэп, основатель No Limit",ch:"bounce",
  bio:"Перси Миллер основал No Limit Records и превратил его в империю южного рэпа: диски расходились без радио и MTV, за счёт продаж на местах. В 1997–1998 годах на лейбле вышли платиновые альбомы Mystikal.",
  songs:[["Make 'Em Say Uhh!","1997","Master P Make Em Say Uhh"],["I Miss My Homies","1997","Master P I Miss My Homies"]]},
 mystikal:{name:"Mystikal",ini:"My",x:1690,y:500,b:4,life:"р. 1970",role:"рэп",ch:"bounce",
  bio:"Самый напористый рэпер No Limit: в 1997 году лейбл Master P выпустил его альбом «Unpredictable», в 1998-м — «Ghetto Fabulous». В 2000 году записал хит «Shake Ya Ass».",
  songs:[["Ain't No Limit","1997","Mystikal Ain't No Limit"],["Shake Ya Ass","2000","Mystikal Shake Ya Ass"]]},
 katey:{name:"Katey Red",ini:"KR",x:1530,y:650,b:4,life:"р. 1983",role:"баунс",ch:"bounce",
  bio:"Одна из первых трансгендерных исполнительниц баунса, с неё начинается стиль sissy bounce. Альбом «Melpomene Block Party» (1999) вышел на главном баунс-лейбле города Take Fo' Records. Big Freedia начинала у неё бэк-вокалисткой.",
  songs:[["Melpomene Block Party","1999","Katey Red Melpomene Block Party"]]},
 freedia:{name:"Big Freedia",ini:"BF",x:1690,y:700,b:4,life:"р. 1978",role:"баунс",ch:"today",
  bio:"«Королева баунса». Начинала бэк-вокалисткой и танцовщицей у Katey Red, а после Катрины стала главным послом жанра: снималась в «Тримее», вела своё реалити-шоу, её голос звучит в песне Бейонсе «Formation».",
  songs:[["Explode","2014","Big Freedia Explode"],["Azz Everywhere","2010","Big Freedia Azz Everywhere"]]}
};
delete M.booker2;
const EDGES=[
 ["ory","oliver","Оливер играл в оркестре Ори в 1910-х"],
 ["ory","armstrong","Армстронг играл у Ори в 1919 году, а Ори — тромбонист в Hot Five"],
 ["ory","morton","Ори — тромбонист в Red Hot Peppers Мортона (1926)"],
 ["oliver","armstrong","Армстронг — ученик Оливера и вторая труба в его Creole Jazz Band (1922–1924)"],
 ["bechet","armstrong","Вместе записывались в Clarence Williams' Blue Five (1924)"],
 ["bartholomew","fats","Соавтор и продюсер почти всех хитов Домино, начиная с «The Fat Man»"],
 ["bartholomew","palmer","Палмер — барабанщик оркестра Бартоломью"],
 ["palmer","fats","Палмер играл на барабанах на ранних записях Домино"],
 ["palmer","richard","Палмер играл на барабанах на «Tutti Frutti» и других хитах Ричарда"],
 ["matassa","fats","Хиты Домино записаны на студии Матассы"],
 ["matassa","bartholomew","Матасса познакомил Арта Рупа из Specialty с Бартоломью"],
 ["matassa","guitarslim","«The Things That I Used to Do» записан на студии Матассы"],
 ["matassa","drjohn","Мак Ребеннак подростком начинал сессионным гитаристом на студии Матассы"],
 ["lloydprice","fats","Домино играет вступление на фортепиано в «Lawdy Miss Clawdy»"],
 ["lloydprice","bartholomew","Бартоломью спродюсировал «Lawdy Miss Clawdy» (1952)"],
 ["lloydprice","palmer","Палмер — барабанщик на «Lawdy Miss Clawdy»"],
 ["smiley","bartholomew","Бартоломью написал и спродюсировал «I Hear You Knocking»"],
 ["smiley","huey","Смит сыграл фортепиано в «I Hear You Knocking»"],
 ["huey","richard","Смит — пианист первых сессий Ричарда для Specialty (1955)"],
 ["huey","longhair","Смит учился на манере Лонгхэра"],
 ["huey","earlking","Смит играет на «Those Lonely Lonely Nights» Кинга"],
 ["guitarslim","earlking","Кинг — ученик Slim и однажды подменял его на гастролях"],
 ["earlking","longhair","Кинг написал «Big Chief», Лонгхэр записал её в 1964 году"],
 ["earlking","dorsey","Кинг написал для Дорси «Do-Re-Mi»"],
 ["earlking","willietee","Кинг написал для Вилли Ти «Teasin' You»"],
 ["earlking","meters","The Meters записали его «Trick Bag»"],
 ["longhair","drjohn","Dr. John считал Лонгхэра учителем и перепел «Tipitina» на альбоме «Gumbo» (1972)"],
 ["longhair","toussaint","Туссен называл Лонгхэра своим главным влиянием"],
 ["jessiehill","longhair","Хилл был барабанщиком у Лонгхэра"],
 ["jessiehill","huey","Хилл играл на барабанах в группе Смита"],
 ["jessiehill","toussaint","Туссен спродюсировал «Ooh Poo Pah Doo» (1960)"],
 ["jessiehill","shorty","Дед и внук"],
 ["toussaint","irma","Туссен писал и продюсировал ранние хиты Ирмы"],
 ["toussaint","meters","The Meters — студийная группа Туссена"],
 ["toussaint","drjohn","Туссен спродюсировал альбом «In the Right Place» (1973)"],
 ["kdoe","toussaint","Туссен написал, спродюсировал и сыграл соло в «Mother-in-Law»"],
 ["kenner","toussaint","Вместе сделали «I Like It Like That» (1961)"],
 ["dorsey","toussaint","Туссен спродюсировал почти все хиты Дорси"],
 ["dorsey","meters","The Meters аккомпанировали Дорси на записях и гастролях"],
 ["meters","drjohn","The Meters аккомпанируют на «In the Right Place»"],
 ["meters","nevilles","Арт и Сирил Невиллы играли в обеих группах"],
 ["jolly","nevilles","Джолли — дядя братьев Невилл"],
 ["jolly","meters","The Meters аккомпанируют на альбоме The Wild Tchoupitoulas (1976)"],
 ["willietee","bodollis","Вилли Ти спродюсировал альбом The Wild Magnolias (1974)"],
 ["bodollis","monk","Друзья детства, вместе вели Wild Magnolias"],
 ["booker","connick","Букер давал Коннику уроки фортепиано"],
 ["barker","morton","Баркер играл с Мортоном в Нью-Йорке"],
 ["barker","bechet","Баркер играл с Беше"],
 ["barker","wynton","Уинтон подростком играл в детском оркестре Баркера"],
 ["barker","branford","Брэнфорд тоже прошёл через оркестр Fairview"],
 ["barker","dirtydozen","Dirty Dozen выросли из оркестра Fairview"],
 ["barker","drjohn","Баркер записал монологи для альбома Dr. John «Going Back to New Orleans»"],
 ["dirtydozen","rebirth","Успех Dirty Dozen вдохновил основателей Rebirth"],
 ["rebirth","kermit","Раффинс — сооснователь Rebirth (1983)"],
 ["kermit","shorty","Раффинс — один из наставников Шорти"],
 ["ellis","wynton","Отец и учитель"],
 ["ellis","branford","Отец и учитель"],
 ["ellis","blanchard","Бланшар учился у Эллиса Марсалиса"],
 ["ellis","connick","Конник учился у Эллиса Марсалиса"],
 ["ellis","harrison","Харрисон учился у Эллиса Марсалиса"],
 ["wynton","branford","Братья. Брэнфорд играл в квинтете Уинтона в начале 1980-х"],
 ["wynton","blanchard","Бланшар сменил Уинтона в Jazz Messengers Арта Блейки (1982)"],
 ["branford","connick","Вместе основали «Музыкальную деревню» после Катрины"],
 ["harrison","blanchard","Вместе в Jazz Messengers, потом общий квинтет"],
 ["harrison","christian","Дядя и первый учитель"],
 ["harrison","batiste","Харрисон — наставник Батиста и играл на его дебютном альбоме"],
 ["harrison","shorty","Харрисон — один из наставников Шорти"],
 ["christian","batiste","Играл на дебютном альбоме Батиста «Times in New Orleans»"],
 ["shorty","batiste","Учились вместе в NOCCA"],
 ["shorty","toussaint","Туссен — один из наставников Шорти"],
 ["shorty","nevilles","Сирил Невилл — один из наставников Шорти"],
 ["shorty","wynton","Уинтон — один из наставников Шорти"],
 ["batiste","wynton","Батист называет Уинтона своим наставником"],
 ["mannie","juvenile","Спродюсировал «400 Degreez» (1998)"],
 ["mannie","wayne","Продюсер ранних альбомов Уэйна на Cash Money"],
 ["juvenile","wayne","Вместе в группе Hot Boys (с 1997)"],
 ["birdman","mannie","Вместе — дуэт Big Tymers"],
 ["birdman","wayne","Подписал Уэйна на Cash Money, записали совместный альбом"],
 ["birdman","juvenile","Juvenile выпускался на Cash Money"],
 ["masterp","mystikal","Mystikal выпускал альбомы на No Limit (1997–1998)"],
 ["katey","freedia","Freedia начинала бэк-вокалисткой у Katey Red"]
];
const PEOPLE={
 jazz:["ory","morton","bechet"],
 armstrong:["oliver","armstrong","morton","ory","barker"],
 rnb:["bartholomew","matassa","fats","palmer","lloydprice","smiley","huey","guitarslim","longhair","richard"],
 soul:["toussaint","irma","kdoe","jessiehill","kenner","dorsey","earlking","drjohn"],
 funk:["meters","drjohn","nevilles","jolly","bodollis","monk","willietee"],
 newbrass:["barker","dirtydozen","rebirth","kermit","ellis","wynton","branford","blanchard","harrison"],
 bounce:["mannie","birdman","juvenile","wayne","masterp","mystikal","katey"],
 katrina:["blanchard","connick","branford","wayne","fats"],
 today:["shorty","batiste","christian","harrison","freedia","kermit"]
};

/* ---------- Расширение глав ---------- */
(function(){
 const X={
  rnb:{text:"Гитарист Guitar Slim записывает на студии Матассы «The Things That I Used to Do» (1953): аранжировку и фортепиано делает молодой Рэй Чарльз. Его ученик Эрл Кинг станет одним из главных авторов города, а сессионный пианист Хьюи «Пиано» Смит сыграет на чужих хитах и в 1957 году выпустит свой — «Rockin' Pneumonia».",
   facts:[["1953","«The Things That I Used to Do»"],["1957","«Rockin' Pneumonia»"]],
   songs:[["Ллойд Прайс","Lawdy Miss Clawdy","1952","Lloyd Price Lawdy Miss Clawdy"],["Guitar Slim","The Things That I Used to Do","1953","Guitar Slim The Things That I Used to Do"],["Смайли Льюис","I Hear You Knocking","1955","Smiley Lewis I Hear You Knocking"],["Хьюи «Пиано» Смит","Rockin' Pneumonia and the Boogie Woogie Flu","1957","Huey Piano Smith Rockin Pneumonia"]]},
  soul:{text:"Туссен и лейбл Minit выпускают хит за хитом: «Ooh Poo Pah Doo» Джесси Хилла (1960), «Ya Ya» Ли Дорси и «I Like It Like That» Криса Кеннера (1961). Эрл Кинг дарит Профессору Лонгхэру карнавальный гимн «Big Chief» (1964).",
   facts:[["1960","«Ooh Poo Pah Doo»"],["1964","«Big Chief» Лонгхэра"]],
   songs:[["Джесси Хилл","Ooh Poo Pah Doo","1960","Jessie Hill Ooh Poo Pah Doo"],["Ли Дорси","Ya Ya","1961","Lee Dorsey Ya Ya"],["Крис Кеннер","I Like It Like That","1961","Chris Kenner I Like It Like That"],["Профессор Лонгхэр","Big Chief","1964","Professor Longhair Big Chief"]]},
  funk:{text:"Индейцы Марди Гра выходят на большую сцену. Биг Чифы Бо Доллис и Монк Будро выпускают сингл «Handa Wanda» (1970), выступают на первом Jazz Fest, а в 1974 году записывают альбом The Wild Magnolias с группой Вилли Ти.",
   facts:[["1970","«Handa Wanda»"],["1974","альбом The Wild Magnolias"]],
   songs:[["The Wild Magnolias","Handa Wanda","1970","Wild Magnolias Handa Wanda"],["The Wild Magnolias","Smoke My Peace Pipe","1974","Wild Magnolias Smoke My Peace Pipe"],["Ли Дорси и The Meters","Yes We Can Can","1970","Lee Dorsey Yes We Can Can"]]},
  newbrass:{text:"Корни этого возрождения — в детском оркестре, который банджоист Дэнни Баркер собрал в 1970 году при баптистской церкви Fairview. Через него прошли Уинтон и Брэнфорд Марсалисы, а выпускники основали Dirty Dozen. В те же годы Биг Чиф Дональд Харрисон-младший вместе с Теренсом Бланшаром играет в Jazz Messengers Арта Блейки.",
   facts:[["1970","оркестр Fairview Дэнни Баркера"]],
   songs:[["Rebirth Brass Band","Feel Like Funkin' It Up","1989","Rebirth Brass Band Feel Like Funkin' It Up"],["Дональд Харрисон и Теренс Бланшар","Black Pearl","1988","Donald Harrison Terence Blanchard Black Pearl"]]},
  bounce:{text:"Параллельно растёт No Limit Мастера Пи: в 1997 году на лейбле выходит альбом Mystikal «Unpredictable». В конце 90-х Katey Red, одна из первых трансгендерных исполнительниц баунса, выпускает «Melpomene Block Party», а её бэк-вокалистка Big Freedia позже выведет жанр на мировые сцены.",
   facts:[["1998","Big Tymers"],["1999","«Melpomene Block Party»"]],
   songs:[["Big Tymers","Still Fly","2002","Big Tymers Still Fly"],["Mystikal","Shake Ya Ass","2000","Mystikal Shake Ya Ass"]]},
  today:{text:"Новое поколение выросло на тех же традициях. Trombone Shorty — внук Джесси Хилла. Christian Scott, теперь Chief Xian aTunde Adjuah, — племянник и ученик Биг Чифа Дональда Харрисона-младшего. Джон Батист и Шорти учились вместе в NOCCA.",
   facts:[],
   songs:[["Christian Scott aTunde Adjuah","Ruler Rebel","2017","Christian Scott aTunde Adjuah Ruler Rebel"],["Kermit Ruffins","концерт","Kermit Ruffins Barbecue Swingers live"]]}
 };
 ERAS.forEach(e=>{const x=X[e.id];if(!x)return;e.text.push(x.text);e.facts.push(...x.facts);e.facts.sort((a,b)=>parseInt(a[0].replace(/\D/g,""))-parseInt(b[0].replace(/\D/g,"")));
  const have=new Set(e.songs.map(s=>s[3]));x.songs.forEach(s=>{if(!have.has(s[3]))e.songs.push(s)})});
})();


/* ---------- Новые исполнители (индейцы Марди Гра и вокруг) ---------- */
Object.assign(M,{
 sugarboy:{name:"Sugar Boy Crawford",ini:"SB",x:410,y:800,b:1,life:"1934–2012",role:"вокал, фортепиано",ch:"rnb",
  bio:"Джеймс Кроуфорд в 1953 году положил на музыку два клича индейцев Марди Гра и выпустил песню «Jock-A-Mo» со своей группой Cane Cutters. Тогда она не попала в чарты, но через двенадцать лет The Dixie Cups перепели её как «Iko Iko», и песня облетела мир."},
 dixiecups:{name:"The Dixie Cups",ini:"DC",x:690,y:790,b:2,life:"1960-е",role:"вокальное трио",ch:"soul",
  bio:"Сёстры Барбара и Роза Хокинс и их двоюродная сестра Джоан Джонсон. В 1964 году их «Chapel of Love» возглавила чарт США, а в 1965-м они записали «Iko Iko» — почти случайно, дурачась в студии. В 1967 году по соглашению с Sugar Boy Crawford авторство песни разделили."},
 chawa:{name:"Cha Wa",ini:"CW",x:1370,y:780,b:3,life:"2010-е →",role:"фанк-группа индейцев Марди Гра",ch:"today",
  bio:"Название — клич индейцев Марди Гра: «мы идём за вами». Группу собрал барабанщик Джо Джелини, игравший с Wild Magnolias Бо Доллиса и с Монком Будро. Поёт Джуан Будро — внук Монка и Spy Boy племени Golden Eagles. Альбомы «Spyboy» (2018) и «My People» номинировались на «Грэмми» в категории Best Regional Roots."}
});
EDGES.push(
 ["sugarboy","dixiecups","The Dixie Cups перепели «Jock-A-Mo» как «Iko Iko» (1965)"],
 ["chawa","monk","Вокалист Джуан Будро — внук Монка; Джелини играл с ним"],
 ["chawa","bodollis","Основатели Cha Wa играли с Wild Magnolias Бо Доллиса"],
 ["harrison","drjohn","Dr. John играет на альбоме Харрисона «Indian Blues» (1992)"]
);
PEOPLE.rnb.push("sugarboy");PEOPLE.soul.push("dixiecups");PEOPLE.today.push("chawa");

/* ---------- Треки: исполнители, главы, подборка индейцев ---------- */
const AT={
 ory:["ory-creole","hot5-muskrat","hot5-savoy"],
 oliver:["oliver-dipper","oliver-snake","oliver-canal"],
 morton:["morton-blackbottom","morton-kingporter","morton-deadman","morton-bolden"],
 armstrong:["armstrong-westend","armstrong-potato","armstrong-wonderful","armstrong-miss"],
 bechet:["bechet-petite","bechet-summertime","cw-wildcat"],
 bartholomew:["bartholomew-country","bartholomew-monkey","fats-shame"],
 matassa:["lloydprice-lawdy","guitarslim-things","richard-tutti"],
 fats:["fats-fatman","fats-shame","fats-blueberry","fats-walkin"],
 lloydprice:["lloydprice-lawdy","lloydprice-stagger","lloydprice-personality"],
 palmer:["richard-tutti","fats-walkin","lloydprice-lawdy"],
 richard:["richard-tutti","richard-sally","richard-molly"],
 smiley:["smiley-knocking","smiley-onenight","smiley-shame"],
 huey:["huey-pneumonia","huey-justknow","huey-blood"],
 longhair:["longhair-tipitina","longhair-bigchief","longhair-mardigras"],
 guitarslim:["guitarslim-things","guitarslim-story","guitarslim-overit"],
 earlking:["earlking-comeon","earlking-trickbag","earlking-lonely"],
 toussaint:["toussaint-southern","toussaint-onyourway","toussaint-java"],
 irma:["irma-raining","irma-timeside","irma-ruler"],
 kdoe:["kdoe-motherinlaw","kdoe-girls","kdoe-certain"],
 kenner:["kenner-likeit","kenner-1000","kenner-something"],
 dorsey:["dorsey-yaya","dorsey-coalmine","dorsey-pony","dorsey-yeswecan"],
 jessiehill:["jessiehill-oohpoo","jessiehill-whip","jessiehill-oogsey"],
 drjohn:["drjohn-rightplace","drjohn-suchanight","drjohn-splinters","harrison-indianblues"],
 meters:["meters-cissy","meters-lookka","meters-pocky"],
 nevilles:["nevilles-yellowmoon","nevilles-sisterrosa","aaron-tellit"],
 jolly:["jolly-indianred","jolly-brotherjohn","jolly-battlefront"],
 willietee:["willietee-teasin","willietee-oneway","wildmag-peacepipe"],
 bodollis:["wildmag-handa","wildmag-peacepipe","wildmag-crown"],
 monk:["monk-wontbow","monk-mardigras","monk-wwoz"],
 booker:["booker-junco","booker-gonzo","booker-classified"],
 barker:["barker-chockomo","barker-indianred","barker-leg"],
 dirtydozen:["dd-feet","dd-voodoo","dd-liza"],
 wynton:["wynton-blackcodes","wynton-blood","wynton-django"],
 blanchard:["blanchard-congo","blanchard-levees","harrison-alabama"],
 ellis:["ellis-haven","ellis-twelves","ellis-lorraine"],
 branford:["sting-englishman","branford-dreamblue","ellis-lorraine"],
 harrison:["harrison-indianblues","harrison-nouveau","harrison-hutanay","harrison-alabama"],
 connick:["connick-ithadtobe","connick-recipe","connick-donotget"],
 shorty:["shorty-hurricane","shorty-backatown","shorty-dirtywater"],
 rebirth:["rebirth-dowhatcha","rebirth-funkin","rebirth-casanova"],
 kermit:["kermit-dropme","kermit-treme","kermit-marie","brass-closerwalk"],
 christian:["christian-ruler","christian-yesterday","christian-kkpd"],
 batiste:["batiste-freedom","batiste-cry","batiste-butterfly"],
 mannie:["bigtymers-stillfly","juvenile-backthat","mannie-realbig"],
 birdman:["bigtymers-stillfly","birdman-stuntin","birdman-stunna"],
 juvenile:["juvenile-ha","juvenile-backthat","juvenile-slowmotion"],
 wayne:["wayne-amilli","wayne-tiemyhands","wayne-lollipop"],
 masterp:["masterp-uhh","masterp-homies","masterp-icecream"],
 mystikal:["mystikal-shake","mystikal-nolimit","mystikal-danger"],
 katey:["katey-tiddy","katey-ready"],
 freedia:["freedia-explode","freedia-rent","freedia-azz"],
 sugarboy:["sugarboy-jockamo","sugarboy-bowed","sugarboy-cried"],
 dixiecups:["dixiecups-iko","dixiecups-chapel","dixiecups-peoplesay"],
 chawa:["chawa-mypeople","chawa-heybaby","chawa-tinydesk"]
};
const CH={
 congo:["gottschalk-bamboula","gottschalk-bananier","gottschalk-banjo"],
 brass:["brass-closerwalk","brass-ramble","brass-saints"],
 jazz:["odjb-livery","odjb-tiger","ory-creole","morton-bolden"],
 armstrong:["oliver-dipper","oliver-canal","cw-wildcat","morton-blackbottom","armstrong-potato","armstrong-westend"],
 rnb:["fats-fatman","lloydprice-lawdy","guitarslim-things","sugarboy-jockamo","longhair-tipitina","richard-tutti","smiley-knocking","fats-blueberry","huey-pneumonia"],
 soul:["jessiehill-oohpoo","kdoe-motherinlaw","dorsey-yaya","kenner-likeit","irma-timeside","longhair-bigchief","dixiecups-iko","dorsey-coalmine"],
 funk:["meters-cissy","wildmag-handa","drjohn-rightplace","meters-pocky","wildmag-peacepipe","jolly-brotherjohn","dorsey-yeswecan"],
 newbrass:["barker-chockomo","dd-feet","wynton-blackcodes","harrison-alabama","rebirth-funkin","rebirth-dowhatcha"],
 bounce:["bounce-wheredeyat","masterp-uhh","juvenile-ha","juvenile-backthat","bigtymers-stillfly","mystikal-shake","katey-tiddy"],
 katrina:["armstrong-miss","blanchard-congo","wayne-tiemyhands","shorty-hurricane"],
 today:["shorty-hurricane","freedia-explode","tank-quick","christian-ruler","batiste-freedom","chawa-mypeople","kermit-dropme"]
};
const MGI_LIST=["barker-chockomo","sugarboy-jockamo","longhair-bigchief","dixiecups-iko","wildmag-handa","wildmag-peacepipe","wildmag-crown","jolly-indianred","jolly-brotherjohn","jolly-battlefront","meters-pocky","harrison-indianblues","monk-wontbow","monk-mardigras","chawa-mypeople"];


const CHIPNAMES={congo:"Готшалк · калинда",brass:"вторая линия",jazz:"Болден · ODJB",armstrong:"Оливер · Армстронг",rnb:"Домино · Лонгхэр",soul:"Туссен · Ирма Томас",funk:"Meters · Dr. John",newbrass:"Rebirth · Марсалисы",bounce:"Juvenile · Freedia",katrina:"Бланшар · Уэйн",today:"Шорти · Батист"};
const INS={sugarboy:"piano",dixiecups:"mic",chawa:"feather",ory:"trombone",oliver:"trumpet",morton:"piano",armstrong:"trumpet",bechet:"clarinet",bartholomew:"trumpet",matassa:"turntable",fats:"piano",lloydprice:"mic",palmer:"drums",richard:"mic",smiley:"bass",huey:"piano",longhair:"piano",guitarslim:"bass",earlking:"bass",toussaint:"piano",irma:"mic",kdoe:"mic",kenner:"mic",dorsey:"mic",jessiehill:"drums",drjohn:"piano",meters:"bass",nevilles:"feather",jolly:"feather",willietee:"piano",bodollis:"feather",monk:"feather",booker:"piano",barker:"banjo",dirtydozen:"trumpet",wynton:"trumpet",blanchard:"trumpet",ellis:"piano",branford:"sax",harrison:"sax",connick:"piano",shorty:"trombone",rebirth:"drums",kermit:"trumpet",christian:"trumpet",batiste:"piano",mannie:"turntable",birdman:"mic",juvenile:"mic",wayne:"mic",masterp:"mic",mystikal:"mic",katey:"mic",freedia:"mic"};
const GLOSS=[
 ["Second line","Вторая линия","Толпа, которая танцует за брасс-бэндом во время парада, и сам такой парад. «Первая линия» — оркестр и члены клуба, «вторая» — все, кто присоединился."],
 ["Social Aid & Pleasure Club","Клуб взаимопомощи","Общества, которые с XIX века помогали своим членам с лечением и похоронами. Сегодня они устраивают воскресные парады second line с брасс-бэндами."],
 ["Jazz funeral","Джазовые похороны","Похоронная процессия с оркестром: к кладбищу идут под медленные гимны, обратно — под весёлую музыку и танцы."],
 ["Brass band","Брасс-бэнд","Уличный духовой оркестр: трубы, тромбоны, саксофоны, сузафон и барабаны. Из таких оркестров вырос джаз."],
 ["Sousaphone","Сузафон","Туба, которая обвивает музыканта и смотрит раструбом вперёд. Играет бас в брасс-бэнде."],
 ["Mardi Gras","Марди Гра","«Жирный вторник» — последний день карнавала перед Великим постом и главный праздник города."],
 ["Krewe","Крю","Карнавальное общество, которое устраивает парады и балы Марди Гра. Самые известные — Rex и Zulu."],
 ["Masking","Выход в костюме","Так индейцы Марди Гра называют выход на улицу в новом костюме: «to mask Indian»."],
 ["Big Chief","Биг Чиф","Вождь племени индейцев Марди Гра. Ведёт племя, у него самый роскошный костюм."],
 ["Spy Boy","Разведчик","Идёт впереди племени и высматривает другие племена."],
 ["Flag Boy","Знаменосец","Несёт флаг племени и передаёт сигналы от разведчика вождю."],
 ["Wild Man","Дикарь","Расчищает дорогу вождю на улице."],
 ["Big Queen","Королева","Идёт рядом с вождём в собственном костюме."],
 ["Indian Red","Индиан Ред","Песня-молитва, которой племена открывают и закрывают свой выход."],
 ["Super Sunday","Супер-воскресенье","Дневное шествие индейцев Марди Гра в воскресенье около 19 марта."],
 ["Congo Square","Конго-сквер","Площадь, где в XVIII–XIX веках по воскресеньям собирались порабощённые африканцы, чтобы танцевать и играть на барабанах. Сейчас это часть парка Луи Армстронга."],
 ["Storyville","Сторивилл","Квартал развлечений (1897–1917), где по ночам работали первые джазмены."],
 ["Treme","Треме","Один из старейших чёрных районов Америки, родина многих брасс-бэндов. Так же называется сериал HBO."],
 ["Frenchmen Street","Френчмен-стрит","Улица клубов в районе Марини, где живая музыка звучит каждый вечер."],
 ["Spanish tinge","«Испанский оттенок»","Выражение Джелли Ролла Мортона: карибские и латинские ритмы, без которых, по его словам, нет настоящего джаза."],
 ["Tresillo","Тресильо","Ритмическая фигура 3+3+2 кубинского происхождения. Её слышно от регтайма до фанка и баунса."],
 ["Bounce","Баунс","Новоорлеанский хип-хоп с кличами и танцевальным битом. Появился в начале 1990-х."],
 ["Triggerman","Триггермен","Бит из трека Show Boys «Drag Rap», на котором построен почти весь баунс."],
 ["Sissy bounce","Сисси-баунс","Ветвь баунса, которую создали квир-исполнители, например Katey Red и Big Freedia."],
 ["Creole","Креолы","Потомки французских и испанских колонистов, африканцев и выходцев с Карибов. Креольская культура — основа музыки и кухни города."],
 ["Gumbo","Гамбо","Густой суп из всего сразу и символ смешения культур. Так называется и альбом Dr. John 1972 года."],
 ["Jazz Fest","Джаз-фест","New Orleans Jazz & Heritage Festival. Проходит весной, впервые прошёл в 1970 году."],
 ["Preservation Hall","Презервейшн-холл","Маленький зал во Французском квартале, где с 1961 года каждый вечер играют традиционный джаз."],
 ["Tipitina's","Типитинас","Клуб, названный в честь песни Профессора Лонгхэра."],
 ["NOCCA","Школа искусств","New Orleans Center for Creative Arts — школа, где учились многие музыканты новых поколений."],
 ["Crescent City / Big Easy","«Город-полумесяц» / «Биг Изи»","Прозвища Нового Орлеана. Первое — из-за изгиба Миссисипи, вдоль которого стоит город."],
 ["Lagniappe","Ланьяп","Местное словечко: маленький бонус «сверху», который дарит продавец."],
 ["Who Dat","«Ху дат»","Клич болельщиков футбольной команды New Orleans Saints."]
];
const ROOTS=[
 {t:"Iko Iko",d:"Два клича индейцев Марди Гра, которые стали мировым хитом.",items:[
  ["sugarboy-jockamo","Sugar Boy Crawford соединяет два клича индейцев в песню «Jock-A-Mo». В чарты она не попала."],
  ["dixiecups-iko","The Dixie Cups записывают её почти случайно, дурачась в студии, и получают международный хит."],
  ["drjohn-iko","Dr. John берёт её в «Gumbo» — альбом, посвящённый музыке его детства."],
  ["bellestars-iko","Британская версия 1982 года. В 1989-м, после фильма «Человек дождя», она поднялась на 14-е место в США."],
  ["wellington-iko","Версия с Папуа — Новой Гвинеи и Соломоновых островов: вышла в 2017 году, а в 2021-м разлетелась по TikTok."]]},
 {t:"Hey Pocky Way",d:"Клич индейцев, ставший фанком.",items:[
  ["meters-pocky","The Meters строят песню на кличах индейцев Марди Гра (альбом «Rejuvenation», 1974)."],
  ["jolly-pocky","Через два года её поёт Биг Чиф Джолли с племянниками Невиллами и The Meters."],
  ["nevilles-pocky","The Neville Brothers берут её в альбом «Fiyo on the Bayou» (1981). Здесь — их концертная версия."],
  ["dead-pocky","Grateful Dead играли её на концертах в 1987–1990 годах, около тридцати раз."]]},
 {t:"Junco Partner",d:"Старый блюз новоорлеанских улиц: Dr. John называл его гимном городского дна.",items:[
  ["waynes-junco","Первая запись (1951). К тому времени песню давно знали музыканты Нового Орлеана."],
  ["drjohn-junko","Dr. John перепевает её на «Gumbo» (1972)."],
  ["booker-junco","Джеймс Букер делает её заглавной песней своего альбома 1976 года. Здесь — его концертная версия."],
  ["clash-junco","The Clash записывают регги-версию для альбома «Sandinista!» (1980)."]]},
 {t:"I Hear You Knocking",d:"Песня Дейва Бартоломью, которая трижды стала хитом.",items:[
  ["smiley-knocking","Смайли Льюис, на фортепиано — Хьюи «Пиано» Смит (1955)."],
  ["gale-knocking","В том же году свою поп-версию выпускает Гейл Сторм — так тогда часто поступали с хитами чёрных артистов."],
  ["edmunds-knocking","Дэйв Эдмундс в 1970 году поднимает песню на первое место в Великобритании."]]},
 {t:"Land of 1000 Dances",d:"Песня-перечень танцев, которую подхватила вся Америка.",items:[
  ["kenner-1000","Крис Кеннер пишет и записывает её (1962)."],
  ["cannibal-1000","Cannibal & the Headhunters из Лос-Анджелеса добавляют знаменитое «на-на-на-на-на» (1965)."],
  ["pickett-1000","Уилсон Пикетт превращает её в соул-хит 1966 года."]]},
 {t:"Ya Ya",d:"Первый хит Ли Дорси и шутка Джона Леннона.",items:[
  ["dorsey-yaya","Ли Дорси, 1961."],
  ["lennon-yaya","Джон Леннон записывает короткую версию для альбома «Walls and Bridges» (1974). На барабанах — его сын Джулиан."]]},
 {t:"Working in the Coal Mine",d:"От новоорлеанского соула к нью-вейву.",items:[
  ["dorsey-coalmine","Песню пишет и продюсирует Аллен Туссен, поёт Ли Дорси (1966)."],
  ["devo-coalmine","Devo делают из неё нью-вейв (1981)."]]},
 {t:"Southern Nights",d:"Песня Туссена о детстве в Луизиане.",items:[
  ["toussaint-southern","Аллен Туссен поёт сам (1975)."],
  ["campbell-southern","Глен Кэмпбелл в 1977 году выводит её на первое место в США."]]},
 {t:"Lady Marmalade",d:"Хит, записанный в Новом Орлеане, — дважды номер один.",items:[
  ["labelle-marmalade","Туссен приносит песню группе Labelle и записывает её на своей студии Sea-Saint. В 1975 году она на первом месте."],
  ["moulin-marmalade","Кристина Агилера, Lil' Kim, Mýa и Pink перепевают её для фильма «Мулен Руж!» (2001) и снова занимают первое место."]]},
 {t:"Indian Red",d:"Песня-молитва индейцев Марди Гра.",items:[
  ["barker-indianred","Версия Дэнни Баркера."],
  ["jolly-indianred","The Wild Tchoupitoulas, 1976."]]}
];
const QUIZ=[
 {q:"Как называлась студия Косимо Матассы, где записывались Фэтс Домино и Литтл Ричард?",a:["J&M","Sea-Saint","Sun","Chess"]},
 {q:"Кто написал карнавальный гимн «Big Chief»?",a:["Эрл Кинг","Профессор Лонгхэр","Dr. John","Аллен Туссен"],e:"Песню написал Эрл Кинг, а записал в 1964 году Профессор Лонгхэр.",k:"longhair-bigchief"},
 {q:"Из какой песни выросла «Iko Iko»?",a:["«Jock-A-Mo»","«Hey Pocky Way»","«Indian Red»","«Handa Wanda»"],k:"sugarboy-jockamo"},
 {q:"Кто в 1970 году собрал детский оркестр при церкви Fairview?",a:["Дэнни Баркер","Эллис Марсалис","Аллен Туссен","Кид Ори"],e:"Через него прошли Уинтон и Брэнфорд Марсалисы, а выпускники основали Dirty Dozen."},
 {q:"Внуком какого музыканта является Trombone Shorty?",a:["Джесси Хилла","Ли Дорси","Фэтса Домино","Эрни Кей-Доу"],k:"jessiehill-oohpoo"},
 {q:"Кто в племени индейцев Марди Гра идёт впереди и высматривает другие племена?",a:["Spy Boy","Flag Boy","Wild Man","Big Queen"]},
 {q:"Кого называли «вождём вождей»?",a:["Тути Монтану","Бо Доллиса","Монка Будро","Биг Чифа Джолли"]},
 {q:"Какая группа была студийной командой Аллена Туссена?",a:["The Meters","Dirty Dozen Brass Band","Rebirth Brass Band","The Dixie Cups"],k:"meters-cissy"},
 {q:"В каком году прошёл первый Jazz Fest?",a:["1970","1961","1977","1983"]},
 {q:"Кто первым записал «Junco Partner»?",a:["Джеймс Уэйнс","Dr. John","The Clash","Джеймс Букер"],k:"waynes-junco"},
 {q:"Кого Кинг Оливер позвал в Чикаго второй трубой?",a:["Луи Армстронга","Кида Ори","Сидни Беше","Джелли Ролла Мортона"],k:"oliver-dipper"},
 {q:"Что такое second line?",a:["Толпа, которая танцует за брасс-бэндом","Второй голос в хоре","Запасной состав оркестра","Название ночного клуба"]},
 {q:"Кто спродюсировал «Lady Marmalade» группы Labelle?",a:["Аллен Туссен","Дейв Бартоломью","Mannie Fresh","Косимо Матасса"],k:"labelle-marmalade"},
 {q:"Какой лейбл в 1991 году основали Birdman и его брат Слим?",a:["Cash Money","No Limit","Minit","Specialty"]},
 {q:"На каком бите построен почти весь баунс?",a:["«Triggerman» из «Drag Rap»","«Cissy Strut»","«Funky Drummer»","«Iko Iko»"]},
 {q:"Когда индейцы Марди Гра выходят после заката 19 марта?",a:["В ночь Святого Иосифа","В Super Sunday","На Марди Гра","На Хэллоуин"]},
 {q:"Какой квартал закрыли в 1917 году?",a:["Сторивилл","Треме","Френчмен-стрит","Марини"]},
 {q:"Кто первым записал «Hey Pocky A-Way»?",a:["The Meters","The Neville Brothers","The Wild Magnolias","Dirty Dozen Brass Band"],k:"meters-pocky"},
 {q:"Кто сыграл фортепиано в «I Hear You Knocking» Смайли Льюиса?",a:["Хьюи «Пиано» Смит","Фэтс Домино","Аллен Туссен","Джеймс Букер"],k:"smiley-knocking"},
 {q:"Чем знаменита улица Френчмен-стрит?",a:["Клубами с живой музыкой","Карнавальным парадом Rex","Студией J&M","Кладбищем Сент-Луис"]}
];


/* ---------- Порядок на карте ---------- */
const MAP_ORDER=[["oliver","ory","armstrong","morton","bechet"],
   ["bartholomew","fats","matassa","lloydprice","palmer","richard","smiley","huey","longhair","guitarslim","earlking","sugarboy"],
   ["drjohn","toussaint","irma","kdoe","kenner","dorsey","jessiehill","meters","nevilles","jolly","willietee","bodollis","monk","dixiecups","booker"],
   ["barker","dirtydozen","rebirth","kermit","ellis","wynton","branford","blanchard","harrison","christian","connick","shorty","batiste","chawa"],
   ["mannie","birdman","juvenile","wayne","masterp","mystikal","katey","freedia"]];
const DEFAULT_M="drjohn";
