/* MiniMystery Educatie – uitbreiding van de oefenspelletjes (6 dec 2026). Hoort bij shared/speel.js, na speel-nl.js.
   plus = het derde spelletje per plek voor kleuters (k) en groep 3 (3): stippen verbinden, getallenlijn, weegschaal, betalen en meer.
   x7   = het spelletje na de bonusvraag voor groep 7–8. */
(function(){
"use strict";
var D=window.MW&&MW.SpeelData&&MW.SpeelData.nl;if(!D)return;
function X(o,x){if(x)for(var k in x)o[k]=x[k];return o}
function G(g,x){return X({g:g},x)}
function tel(e,nm,max,x){return X({g:"tel",e:e,nm:nm,max:max},x)}
function kies(R,x){return X({g:"kies",R:R},x)}
function sort(q,a,b,it,x){return X({g:"sort",q:q,a:a,b:b,it:it},x)}
function mem(p,x){return X({g:"mem",p:p},x)}
function rij(q,it,x){return X({g:"rij",q:q,it:it},x)}
function vang(q,good,bad,x){return X({g:"vang",q:q,good:good,bad:bad},x)}
function bouw(w,x){return X({g:"bouw",w:w},x)}
function som(t,x){return X({g:"som",t:t},x)}
function pat(set,x){return X({g:"patroon",set:set},x)}
function E(c){c.sl="en";c.so="en";return c}
function put(s,plus,x7){if(!D[s])return;if(plus)D[s].plus=plus;if(x7)D[s].x7={_:x7}}

var FR=mem([["1/2","50%"],["1/4","25%"],["3/4","75%"],["1/5","20%"],["1/10","10%"],["1/1","100%"]],{q:"Zoek de breuk en het percentage."});
var PRIEM=sort("Priemgetal of niet?","priem","niet priem",["2","3","5","7","11","13","4!","6!","9!","12!","15!","21!"]);
var GELUID=kies([["Zoem, zoem! Wie ben ik?","🐝 bij*","🐸 kikker","🐦 vogel"],["Kwaak, kwaak! Wie ben ik?","🐸 kikker*","🐝 bij","🐑 schaap"],["Tjilp, tjilp! Wie ben ik?","🐦 vogel*","🐄 koe","🐸 kikker"],["Mèèh! Wie ben ik?","🐑 schaap*","🐦 vogel","🐝 bij"],["Boe! Wie ben ik?","🐄 koe*","🐑 schaap","🐈 kat"],["Miauw! Wie ben ik?","🐈 kat*","🐕 hond","🐄 koe"]]);
var DT7=kies([["Hij … het antwoord. (vinden)","vindt*","vind","vint"],["Gisteren … ik naar huis. (fietsen)","fietste*","fietsde","fietstte"],["Zij heeft hard …. (werken)","gewerkt*","gewerkd","gewerkdt"],["Jij … morgen tien. (worden)","wordt*","word","wort"],["… jij vaak ziek? (worden)","Word*","Wordt","Wort"],["Het is gisteren …. (gebeuren)","gebeurd*","gebeurt","gebeurdt"]]);
var VERKEER7=kies([["Wie gaat voor op een gelijke kruising?","rechts*","links","de snelste"],["Wat betekent een rond bord met een rode rand?","verboden*","verplicht","let op"],["Wat betekent een blauw rond bord?","verplicht*","verboden","einde"],["Waar steek je het veiligst over?","zebrapad*","in de bocht","tussen auto's"],["Wat doe je bij oranje licht?","stoppen*","gas geven","toeteren"]]);
put("rk",{k:[G("spoor"),G("lijn",{max:10}),G("betaal"),G("weeg",{max:5})],"3":[G("spoor"),G("spoor",{of:[2]}),G("lijn",{max:10}),G("betaal"),G("weeg",{max:10})]},
 [som("proc",{max:200,p:[10,25,50,20,75]}),som("breuk",{max:100,d:[2,4,5,10]}),som("kw",{max:12}),som("groot"),G("lijn",{max:1}),G("weeg",{t:"keer",of:[6,7,8,9]}),G("betaal"),G("spoor",{of:[6,7,8,9]}),FR,PRIEM]);
put("nt",{k:[G("spoor"),GELUID,pat(["🐝","🌸","🦋"]),tel("🐝","bijen",6)],"3":[G("spoor"),GELUID,bouw(["🐝 bij","🐟 vis","🌳 boom","🦆 eend","🐸 kikker","🌹 roos"]),G("lijn",{max:10,q:"De bij vliegt naar bloem {n}. Welke is dat?"})]},
 [sort("Schone energie of fossiele brandstof?","♻️ schoon","🛢️ fossiel",["☀️ zon","💨 wind","💧 waterkracht","🌱 biomassa","🌊 getijden","🛢️ olie!","⛽ benzine!","🪨 steenkool!","🔥 aardgas!","🚢 stookolie!"]),
  mem([["🫁 longen","ademen"],["❤️ hart","bloed pompen"],["🧠 hersenen","denken"],["🦴 botten","stevigheid"],["👂 oor","horen"],["🦷 tanden","kauwen"]],{q:"Zoek het lichaamsdeel en wat het doet."}),
  sort("Maakt het zijn eigen voedsel, of eet het?","🌱 maakt voedsel","🍽️ eet",["🌳 eik","🌻 zonnebloem","🌿 varen","🌾 gras","🌷 tulp","🐝 bij!","🐦 merel!","🦊 vos!","🐛 rups!","🍄 paddenstoel!"]),
  rij("Van klein naar groot.",["🦠 bacterie","🐜 mier","🐁 muis","🐕 hond","🐘 olifant","🐋 walvis"],{loose:1}),
  kies([["Welk gas nemen planten op?","CO₂*","zuurstof","stikstof"],["Wat maken planten met zonlicht?","suiker*","zand","steen"],["Een dier dat alleen planten eet is een…","herbivoor*","carnivoor","omnivoor"],["Wat brengt een bestuiver van bloem naar bloem?","stuifmeel*","honing","water"],["Wat is het broeikaseffect?","warmte blijft*","meer regen","minder wind"]]),
  vang("Vang alle zoogdieren!",["🦔 egel","🦊 vos","🐁 muis","🦇 vleermuis","🐄 koe"],["🐦 merel","🐸 kikker","🐟 baars","🐝 bij","🐍 slang"])]);
put("tl",{k:[G("spoor",{abc:true}),GELUID,pat(["a","b","c"]),kies([["Welk woord is het langst?","🐘 olifant*","🐟 vis","🐈 kat"],["Welk woord is het kortst?","🥚 ei*","🍌 banaan","🐊 krokodil"],["Welk woord is het langst?","🦋 vlinder*","🧦 sok","🌳 boom"],["Welk woord is het kortst?","🐝 bij*","🐘 olifant","🍅 tomaat"]])],
  "3":[G("spoor",{abc:true}),bouw(["🐝 bij","🦆 eend","🏠 huis","🚪 deur","🌹 roos","🐸 kikker"]),kies([["Welk woord heeft een lange klank?","maan*","man","mat"],["Welk woord heeft een korte klank?","bos*","boos","boot"],["Welk woord heeft een lange klank?","vuur*","vul","vis"],["Welk woord heeft een korte klank?","pen*","peer","been"]])]},
 [DT7,sort("Letterlijk of figuurlijk?","📏 letterlijk","💭 figuurlijk",["🧱 een stenen muur","🚪 de deur openen","🐟 een vis vangen","📕 een boek lezen","💔 een hart van steen!","🧺 door de mand vallen!","🧈 boter op je hoofd!","🐱 de kat uit de boom kijken!"]),
  mem([["enorm","reusachtig"],["snel","vlug"],["starten","beginnen"],["fout","onjuist"],["dapper","moedig"],["vaak","dikwijls"]],{q:"Zoek woorden die hetzelfde betekenen."}),
  vang("Vang alle voorzetsels!",["op","onder","naast","tussen","achter","in"],["loopt","groen","tafel","snel","wij","en"]),
  rij("Zet op alfabet. Let goed op!",["schaap","school","schrift","schuur","slak","sloot"],{loose:1}),
  sort("Klinkt de c als een s of als een k?","s","k",["citroen","cent","cirkel","cijfer","centrum","cactus!","computer!","café!","camera!","cola!"])]);
put("tr",{k:[G("spoor"),rij("Van oud naar nieuw.",["🥁 trommel","✉️ brief","☎️ telefoon","📱 mobiel"],{n:4,r:1}),pat(["🏰","🐎","👑"]),kies([["Wat is het oudst?","🦣 mammoet*","🚗 auto","📱 telefoon"],["Wat is het nieuwst?","🚀 raket*","🏰 kasteel","🐎 paard"],["Wat is het oudst?","🏹 pijl en boog*","📺 tv","🚂 trein"]])],
  "3":[G("spoor"),rij("Van oud naar nieuw.",["🕯️ kaars","🪔 olielamp","💡 gloeilamp","🔦 zaklamp"],{n:4,r:1}),G("lijn",{max:10,q:"De tijdlijn: waar staat {n}?"})]},
 [rij("Zet op de tijdlijn: het oudste eerst.",["🏛️ Romeinen","⚔️ Karel de Grote","📖 boekdrukkunst","⛵ VOC","🚂 eerste trein","🕊️ bevrijding","💶 de euro"],{loose:1}),
  mem([["1945","bevrijding"],["1602","VOC"],["1839","eerste trein"],["2002","de euro"],["1568","de Opstand"],["800","Karel de Grote"]],{q:"Zoek het jaartal en de gebeurtenis."}),
  sort("Vóór of na 1800?","⬅️ vóór 1800","➡️ na 1800",["🎨 Rembrandt","⛵ VOC","🏰 ridders","📖 boekdrukkunst","🌷 tulpenhandel","🚂 stoomtrein!","💡 gloeilamp!","📺 televisie!","🚗 auto!","📱 internet!"]),
  kies([["Wie schilderde De Nachtwacht?","Rembrandt*","Van Gogh","Vermeer"],["Wie drukte boeken met losse letters?","Gutenberg*","Erasmus","Columbus"],["In welke eeuw ligt 1650?","de 17e*","de 16e","de 18e"],["Waar handelde de VOC?","in Azië*","op de maan","in Noorwegen"],["Wanneer eindigde WO II?","1945*","1918","1960"]]),
  som("mix",{q:"Reken met jaartallen.",mix:[{t:"min",max:100},{t:"plus",max:100}]})]);
put("en",{k:[E(G("spoor",{q:"Tap the dots. Count in English!"})),E(tel(["🍎","🍌","🍓"],"fruits",5,{q:"How many? Count in English!"})),E(pat(["🐕","🦴","🎾"]))],"3":[E(G("spoor",{q:"Tap the dots. Count in English!"})),E(bouw(["🐕 dog","🐈 cat","☀️ sun","🎩 hat"],{q:"Build the word."})),E(G("lijn",{max:10,q:"Where is number {n}?"}))]},
 [E(kies([["Yesterday I … to school.","went*","go","goed"],["She … a book last night.","read*","readed","reads"],["We … pizza on Friday.","ate*","eated","eat"],["He … very happy.","was*","were","is"],["They … football.","played*","plaied","play"]])),
  E(mem([["go","went"],["see","saw"],["eat","ate"],["have","had"],["make","made"],["buy","bought"]],{q:"Find the verb and its past."})),
  E(sort("A or an?","a","an",["dog","book","tree","car","house","apple!","egg!","orange!","umbrella!","elephant!"])),
  E(rij("Months of the year. Put them in order.",["January","February","March","April","May","June","July","August"],{n:5})),
  E(bouw(["🐘 elephant","🌈 rainbow","🧀 cheese","🍊 orange","🪟 window","🌼 flower"],{q:"Build the word."})),
  E(vang("Catch the verbs!",["run","eat","sleep","jump","read","swim"],["table","tree","red","big","house","fast"]))]);
put("vm",{k:[G("spoor"),G("lijn",{max:10}),G("weeg",{max:5})],"3":[G("lijn",{max:10}),G("weeg",{max:10}),G("betaal"),G("spoor",{of:[2]})]},null);
put("kl",{k:[G("spoor"),G("lijn",{max:10}),pat(["🕐","🔔","🏫"])],"3":[G("spoor",{of:[5],q:"Tel met sprongen van 5, net als de klok. Begin bij {a}."}),G("weeg",{max:10}),G("lijn",{max:10})]},
 [som("proc",{max:200}),DT7,G("weeg",{t:"keer",of:[6,7,8,9]}),G("betaal"),VERKEER7,FR]);

/* ================= KLOKKIJKEN – Koekoek! Hoe laat is het? (subj kk) ================= */
(function(){
function K(step,x){return X({g:"klok",step:step},x)}
function Z(step,x){return X({g:"zet",step:step},x)}
function rijN(lo,hi,x){return X({g:"rij",num:[lo,hi]},x)}
var W={open:"Koekoek is weg! Hij woonde in de grote klok. Nu staan alle klokken stil. Helpen jullie de klok weer te laten lopen?",reveal:"Tik, tak! De klok loopt weer en Koekoek is terug. Jullie zijn echte klokkijkers!",
 d:["Maak met je armen een klok. Zet hem op 3 uur!","Wijs met één arm recht naar beneden. Dat is half!","Arm naar rechts: kwart over. Arm naar links: kwart voor!","Speel het na: opstaan, eten en slapen.","Roep samen de dagen van de week!","Kijk naar de bomen. Welk seizoen is het?","Zoek een klok met cijfers. Wijs hem aan!","Loop een rondje, net als een wijzer!","Ga op één been staan. Tel samen hoe lang het lukt!","Tel samen tot twaalf en klap bij elk getal.","Speel de bus: instappen, rijden, uitstappen!","Wanneer ben jij jarig? Vertel het elkaar.","Zoek je schaduw en spring erop!","Doe je ogen dicht en tel zachtjes tot tien."],
 memk:"Zoek de klok en het uur.",jaar:"Het jaar rond.",seiz:["🌷 lente","☀️ zomer","🍂 herfst","⛄ winter"],dagrij:"Zet de dag op volgorde.",dag5:["🌅 opstaan","🥣 ontbijt","🏫 school","🍽️ avondeten","🛏️ slapen"],weekq:"Zet de dagen op volgorde.",week:["maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag","zondag"],
 dn:"Dag of nacht?",dnA:"☀️ dag",dnB:"🌙 nacht",dnIt:["🌞 zon","🏫 school","⚽ buiten spelen","🥪 lunch","🚲 fietsen","🌙 maan!","⭐ sterren!","😴 slapen!","🛏️ bed!","🦉 uil!"],
 lang:[["Wat duurt het langst?","😴 slapen*","👏 klappen","🤧 niezen"],["Wat duurt het kortst?","👏 één klap*","🎬 een film","🏫 school"],["Wat duurt het langst?","🎂 een jaar*","📅 een week","☀️ een dag"],["Wat duurt het kortst?","⏱️ één tel*","🍽️ eten","🛁 in bad"]],
 wanneer:[["Wanneer eet je ontbijt?","🌅 ochtend*","🌙 nacht"],["Wanneer slaap je?","🌙 nacht*","☀️ middag"],["Wanneer schijnt de maan?","🌙 nacht*","🌅 ochtend"],["Wanneer ga je naar school?","🌅 ochtend*","🌙 nacht"]],
 seizk:[["Wanneer vallen de blaadjes?","🍂 herfst*","🌷 lente","☀️ zomer"],["Wanneer ligt er sneeuw?","⛄ winter*","☀️ zomer","🌷 lente"],["Wanneer komen de bloemen?","🌷 lente*","⛄ winter","🍂 herfst"],["Wanneer is het lekker warm?","☀️ zomer*","⛄ winter","🍂 herfst"]],
 zon:[["Wanneer schijnt de zon?","☀️ overdag*","🌙 's nachts"],["Wat zie je 's nachts?","⭐ sterren*","🌈 regenboog"],["Wat geeft schaduw?","🌳 boom*","💨 wind"],["Wanneer is je schaduw lang?","🌅 's ochtends*","☀️ 's middags"]],
 weekk:[["Welke dag komt na maandag?","dinsdag*","zondag","vrijdag"],["Welke dag komt na vrijdag?","zaterdag*","donderdag","maandag"],["Welke dag komt voor woensdag?","dinsdag*","donderdag","zondag"],["Welke dag komt na zondag?","maandag*","zaterdag","dinsdag"]],
 klokken:"klokken",dagen:"dagen",zand:"zandlopers",taart:"taarten",na:"Welk uur komt hierna?",vang:"Vang alle klokken!",spoor5:"Tel de minuten in sprongen van 5. Begin bij {a}.",lijn:"Waar staat {n} uur?",
 mem4:[["🌷","lente"],["☀️","zomer"],["🍂","herfst"],["⛄","winter"],["🌅","ochtend"],["🌙","nacht"]],mem4q:"Zoek het plaatje en het woord.",
 mem5:[["kwart over 3","3:15"],["half 5","4:30"],["kwart voor 7","6:45"],["10 over 8","8:10"],["5 voor 2","1:55"],["half 12","11:30"]],mem5q:"Zoek twee tijden die hetzelfde zijn.",
 mem7:[["15:00","3 uur"],["20:30","half 9"],["19:15","kwart over 7"],["23:45","kwart voor 12"],["13:10","10 over 1"],["18:50","10 voor 7"]],
 maandq:"Zet de maanden op volgorde.",maanden:["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],min5:"De grote wijzer: elk cijfer is 5 minuten.",
 om:[["Hoeveel minuten is 1,5 uur?","90*","150","65"],["Hoeveel seconden is 5 minuten?","300*","500","50"],["Hoeveel uur is 180 minuten?","3*","2","18"],["Hoeveel dagen is 72 uur?","3*","7","2"],["Hoeveel minuten is 3/4 uur?","45*","75","34"]],
 kortlang:"Van kort naar lang.",eenh:["seconde","minuut","uur","dag","week","maand","jaar","eeuw"],uurq:"Korter of langer dan een uur?",uurA:"⏱️ korter",uurB:"🕰️ langer",uurIt:["🦷 tandenpoetsen","🥚 een ei koken","🎵 één liedje","🚿 douchen","👟 veters strikken","🎬 een film!","🏫 een schooldag!","😴 een nacht slapen!","✈️ vliegen naar Spanje!","⚽ een voetbalwedstrijd!"],keer60:"Uren naar minuten: keer 60."};
var MEMK=mem([["🕐","1"],["🕒","3"],["🕕","6"],["🕘","9"],["🕛","12"],["🕓","4"]],{q:W.memk}),SEIZ=rij(W.jaar,W.seiz,{n:4,r:1}),DAGRIJ=rij(W.dagrij,W.dag5,{n:4}),WEEK=rij(W.weekq,W.week,{n:4}),
 DAGS=sort(W.dn,W.dnA,W.dnB,W.dnIt),LANG=kies(W.lang),WANNEER=kies(W.wanneer,{lab:true}),SEIZK=kies(W.seizk,{lab:true}),ZON=kies(W.zon,{lab:true}),WEEKK=kies(W.weekk);
D.kk={open:W.open,reveal:W.reveal,
st:{
wijzers:{d:W.d[0],k:[K(60),MEMK],3:[K(60),Z(60)]},
half:{d:W.d[1],k:[Z(60),tel("🕐",W.klokken,6)],3:[K(30),Z(30)]},
kwart:{d:W.d[2],k:[K(60),pat(["🕐","🕒","🕕"])],3:[K(15),Z(30)]},
dag:{d:W.d[3],k:[DAGS,WANNEER],3:[DAGS,DAGRIJ]},
week:{d:W.d[4],k:[WANNEER,tel("📅",W.dagen,7)],3:[WEEK,WEEKK]},
maand:{d:W.d[5],k:[SEIZK,SEIZ]},
digitaal:{d:W.d[6],k:[rijN(1,12,{n:4}),MEMK],3:[K(60,{digi:1}),rijN(1,12,{n:5})]},
later:{d:W.d[7],k:[som("na",{max:11,r:3,q:W.na}),Z(60)],3:[som("na",{max:11,q:W.na}),Z(30)]},
duur:{d:W.d[8],k:[LANG,tel("⏳",W.zand,5)],3:[LANG,som("plus",{max:10})]},
uur24:{d:W.d[9],k:[DAGS,rijN(1,12,{n:3})],3:[K(60,{pick:false}),DAGS]},
bus:{d:W.d[10],k:[vang(W.vang,["🕐","⏰","🕰️"],["🚌","🌳","⚽","🍎"]),K(60)],3:[K(30),Z(60)]},
kalender:{d:W.d[11],k:[tel("🎂",W.taart,5),SEIZK],3:[WEEK,SEIZ]},
zon:{d:W.d[12],k:[ZON,DAGS]},
secmin:{d:W.d[13],k:[LANG,rijN(1,10)],3:[LANG,G("spoor",{of:[5],q:W.spoor5})]}
},
plus:{k:[G("spoor"),MEMK,G("lijn",{max:10,q:W.lijn})],"3":[G("spoor",{of:[5],q:W.spoor5}),G("lijn",{max:10,q:W.lijn}),G("weeg",{max:10})]},
x4:{wijzers:K(30,{pick:false}),half:Z(30),kwart:K(15,{pick:false}),digitaal:K(30,{digi:1}),later:Z(30),
  _:[rij(W.weekq,W.week,{n:5}),DAGRIJ,K(15),Z(15),G("spoor",{of:[5],q:W.spoor5}),som("sprong",{of:[5],max:9}),mem(W.mem4,{q:W.mem4q})]},
x5:{digitaal:K(5,{digi:1}),uur24:K(15,{digi:1,h24:1}),
  _:[Z(5),K(5,{pick:false}),mem(W.mem5,{q:W.mem5q}),rij(W.maandq,W.maanden,{n:5}),som("tafel",{of:[5],q:W.min5}),K(15,{digi:1,h24:1})]},
x7:{_:[K(5,{digi:1,h24:1}),Z(5),mem(W.mem7,{q:W.mem5q}),kies(W.om),rij(W.kortlang,W.eenh,{loose:1}),sort(W.uurq,W.uurA,W.uurB,W.uurIt),som("keer10",{max:9,by:[60],q:W.keer60})]}
};
})();

/* ================= VERKEER – Zebra Zoë en de weggewaaide borden (subj vk) ================= */
(function(){
var W={open:"De storm heeft alle borden weggeblazen! Zebra Zoë kan niemand meer helpen oversteken. Kennen jullie de regels? Help haar!",reveal:"Klik! Alle borden hangen weer. Jullie weten het: stilstaan, kijken en dan pas gaan!",
 d:["Ga stilstaan bij de streep. Kijk links, rechts en weer links!","Speel stoplicht: bij rood sta je stil als een standbeeld!","Loop als een zebra over de strepen. Eerst wachten!","Maak met je armen een rondje. En een driehoek!","Wie het eerst bij de streep is, wacht op de ander.","Rinkel als een fietsbel: tring, tring!","Zoek iets dat glimt of licht geeft. Wijs het aan!","Maak je zo groot als een vrachtwagen. En zo klein als een muis!","Steek je linkerarm uit. En nu je rechterarm!","Loop over de stoep. Blijf ver van de rand!","Doe alsof je je gordel omdoet. Klik!","Speel slagboom: armen omlaag, de trein komt eraan!","Doe een sirene na: tatuu, tatuu! Iedereen aan de kant.","Tel samen wat er voorbijkomt. Turf met je vingers!"],
 eerst:[["Wat doe je eerst bij het oversteken?","👀 kijken*","🏃 rennen"],["Het licht is rood. Wat doe je?","✋ wachten*","🚶 lopen"],["Wie mag eerst?","🚑 ambulance*","🚗 auto"],["Hoe steek je over?","🚶 rustig lopen*","🏃 hard rennen"],["Er komt een auto aan. Wat doe je?","✋ wachten*","🚶 oversteken"],["Wat doe je om in de auto?","🔗 gordel*","🧣 sjaal"]],
 bord:[["Welk bord zegt: pas op?","🔺*","🟦","🟢"],["Welk bord zegt: stop?","🛑*","🟦","🔺"],["Welke is rond?","⭕*","🔺","🟦"],["Welk bord zegt: hier mag je niet in?","⛔*","🟦","🅿️"],["Waar mag je parkeren?","🅿️*","⛔","🛑"]],
 bordm:[["🛑","stop"],["⚠️","pas op"],["🚫","verboden"],["🅿️","parkeren"],["🚸","kinderen"],["⛔","niet inrijden"]],bordq:"Zoek het bord en wat het betekent.",
 fiets:[["Wat hoort op een fiets?","🔔 bel*","🎺 trompet","🥁 trommel"],["Wat zet je op je hoofd op de fiets?","⛑️ helm*","👑 kroon","🎩 hoed"],["Welke kleur is het achterlicht?","🔴 rood*","🟢 groen","🔵 blauw"],["Wat heeft een fiets nodig in het donker?","💡 licht*","🎈 ballon","🌂 paraplu"],["Waarmee stop je je fiets?","✋ remmen*","🔔 bellen","👋 zwaaien"]],
 zq:"Zie je het goed in het donker?",zA:"👀 goed",zB:"🌑 slecht",zIt:["💡 lamp","🦺 hesje","⚪ witte jas","🔦 zaklamp","🟡 gele jas","⚫ zwarte jas!","🟤 bruine jas!","🕶️ donkere bril!","🎒 donkere tas!","🟣 paarse jas!"],
 gq:"Groot of klein in het verkeer?",gA:"🚛 groot",gB:"🚲 klein",gIt:["🚛 vrachtwagen","🚌 bus","🚜 tractor","🚒 brandweerauto","🚚 bestelbus","🚲 fiets!","🛴 step!","🚶 voetganger!","🛹 skateboard!","🐕 hond!"],
 lr:[["Tik links aan!","⬅️ links*","➡️ rechts"],["Tik rechts aan!","➡️ rechts*","⬅️ links"],["Je gaat naar links. Welke arm?","⬅️ links*","➡️ rechts"],["Je gaat naar rechts. Welke arm?","➡️ rechts*","⬅️ links"]],
 pq:"Waar hoort het?",pA:"🚶 stoep",pB:"🚗 rijbaan",pIt:["🚶 voetganger","👶 kinderwagen","🐕 hond aan de lijn","🧓 oma","🧒 kind","🚗 auto!","🚌 bus!","🚚 vrachtwagen!","🏍️ motor!","🚓 politieauto!"],
 trein:[["De bel rinkelt. Wat doe je?","✋ wachten*","🏃 rennen"],["Wat rijdt er over het spoor?","🚆 trein*","🚲 fiets","🚗 auto"],["Welke kleur is het licht als de trein komt?","🔴 rood*","🟢 groen"],["De slagboom is dicht. Wat doe je?","✋ wachten*","🤸 eronderdoor"]],
 sirq:"Vang de auto's met een sirene!",hulp:[["🚑 ambulance"],["🚒 brandweer"],["🚓 politie"],["🚲 fiets"],["🚌 bus"],["🚛 vrachtwagen"]],volgq:"Oversteken: zet op volgorde.",volg:["🛑 stilstaan","👀 kijken","🚶 lopen"],
 autos:"auto's",fietsen:"fietsen",fq:"Vang alle fietsen!",tq:"Vang alle treinen!",fvq:"Vang wat op een veilige fiets hoort!",fvG:["🔔 bel","💡 voorlicht","🔴 achterlicht","🟡 reflector"],fvB:["📱 telefoon","🎧 oortjes","🎈 ballon","🧸 knuffel"],
 mq:"Mag het of mag het niet?",mA:"✅ mag",mB:"❌ mag niet",mIt:["met licht aan fietsen","hand uitsteken","afstappen bij het zebrapad","rechts fietsen","stoppen voor rood","appen op de fiets!","door rood rijden!","zonder licht in het donker!","onder de slagboom door!","met z'n drieën naast elkaar!"],
 vorm:[["🔺 rode rand","pas op"],["⭕ rode rand","verboden"],["🔵 rond","verplicht"],["🟦 vierkant","informatie"],["🛑 achthoek","stop"],["🦈 tanden","voorrang geven"]],vormq:"Zoek het bord en de betekenis.",afq:"Afslaan: zet op volgorde.",af:["👀 omkijken","👉 hand uitsteken","↪️ afslaan"],
 voor:[["Haaientanden voor je. Wat doe je?","wachten*","doorrijden","bellen"],["Geen borden. Wie gaat voor?","van rechts*","van links","de snelste"],["Jij gaat rechtdoor, de auto slaat af.","jij gaat voor*","de auto gaat voor","niemand"],["Een ambulance met sirene komt eraan.","die gaat voor*","jij gaat voor","wie groen heeft"]],
 exam:[["Gelijkwaardig kruispunt, van rechts komt een fietser.","fietser eerst*","jij eerst","de snelste"],["Hoe hard mag een snorfiets?","25 km/u*","45 km/u","30 km/u"],["Hoe hard mag je in de bebouwde kom, als er niets anders staat?","50 km/u*","30 km/u","80 km/u"],["Wat is de stopafstand?","reageren + remmen*","alleen remmen","alleen sturen"],["Hoe hard mag een bromfiets op de rijbaan?","45 km/u*","25 km/u","60 km/u"]],
 snel:[["🏘️ erf","15"],["🏫 schoolzone","30"],["🏙️ in de kom","50"],["🛣️ buiten de kom","80"],["🛣️ snelweg overdag","100"],["🛵 bromfiets","45"]],snelq:"Zoek de plek en de maximumsnelheid.",lsq:"Van langzaam naar snel.",ls:["🚶 voetganger","🚲 fiets","🛵 snorfiets","🚗 auto in de stad","🚆 trein"],keer60:"Per minuut naar per uur: keer 60."};
var ST=G("steek"),STL=G("steek",{licht:1}),STZ=G("steek",{zebra:1}),LICHT=pat(["🔴","🟡","🟢"]),EERST=kies(W.eerst,{lab:true}),BORD=kies(W.bord),BORDM=mem(W.bordm,{q:W.bordq}),FIETS=kies(W.fiets),ZICHT=sort(W.zq,W.zA,W.zB,W.zIt),
 GROOT=sort(W.gq,W.gA,W.gB,W.gIt),LR=kies(W.lr,{keep:1,lab:true}),PLEK=sort(W.pq,W.pA,W.pB,W.pIt),TREIN=kies(W.trein,{lab:true}),SIR=vang(W.sirq,["🚑","🚒","🚓"],["🚗","🚌","🚜","🚕"]),HULP=mem(W.hulp),VOLG=rij(W.volgq,W.volg,{n:3,r:1}),
 MAG=sort(W.mq,W.mA,W.mB,W.mIt),VORM=mem(W.vorm,{q:W.vormq}),AF=rij(W.afq,W.af,{n:3,r:1});
D.vk={open:W.open,reveal:W.reveal,
st:{
oversteken:{d:W.d[0],k:[ST,EERST],3:[ST,VOLG]},
stoplicht:{d:W.d[1],k:[STL,LICHT],3:[STL,EERST]},
zebra:{d:W.d[2],k:[STZ,tel("🚗",W.autos,5)],3:[STZ,VOLG]},
borden:{d:W.d[3],k:[BORD,pat(["🔺","🟦","⭕"])],3:[BORDM,BORD]},
voorrang:{d:W.d[4],k:[EERST,pat(["🔺","🚲","🚗"])],3:[EERST,BORDM]},
fiets:{d:W.d[5],k:[FIETS,tel("🚲",W.fietsen,6)],3:[FIETS,vang(W.fvq,W.fvG,W.fvB)]},
zichtbaar:{d:W.d[6],k:[ZICHT,FIETS]},
dodehoek:{d:W.d[7],k:[GROOT,EERST]},
hand:{d:W.d[8],k:[LR,pat(["⬅️","➡️","⬆️"])]},
plek:{d:W.d[9],k:[PLEK,vang(W.fq,["🚲"],["🚗","🚌","🛴","🚚"])]},
auto:{d:W.d[10],k:[EERST,tel("🚗",W.autos,6)],3:[PLEK,som("plus",{max:10})]},
overweg:{d:W.d[11],k:[TREIN,vang(W.tq,["🚆","🚂","🚃"],["🚗","🚲","🚌","✈️"])]},
sirene:{d:W.d[12],k:[SIR,HULP]},
tellen:{d:W.d[13],k:[tel("🚗",W.autos,6),X({g:"meer",e:"🚲",max:6,e2:"🚗"})],3:[tel("🚗",W.autos,10,{grp:5}),som("plus",{max:10})]}
},
plus:{k:[ST,G("spoor"),LICHT],"3":[STL,BORDM,G("spoor",{of:[5]})]},
x4:{oversteken:ST,stoplicht:STL,zebra:STZ,_:[BORDM,PLEK,FIETS,SIR,VOLG,ZICHT,STZ]},
x5:{oversteken:ST,stoplicht:STL,zebra:STZ,_:[MAG,VORM,AF,vang(W.fvq,W.fvG,W.fvB),kies(W.voor),STL]},
x7:{_:[kies(W.exam),MAG,mem(W.snel,{q:W.snelq}),rij(W.lsq,W.ls,{loose:1}),STL,VORM,som("keer10",{max:9,by:[60],q:W.keer60})]}
};
})();

/* ================= KAART EN KOMPAS – Kapitein Kompas en de verloren kaart (subj ko) ================= */
(function(){
var W={open:"RATS! De schatkaart van Kapitein Kompas is gescheurd en weggewaaid. Kunnen jullie de weg vinden? Help hem!",reveal:"De kaart is weer heel! Jullie weten het: noord, oost, zuid, west. Jullie verdwalen nooit meer!",
 d:["Wijs met je arm: voor, achter, links en rechts!","Maak een grote zon met je armen. Laat hem opkomen en ondergaan!","Zwaai met je linkerhand. En nu met je rechterhand!","Vlieg als een vogel en kijk naar beneden. Wat zie je?","Zoek iets blauws en iets groens. Wijs het aan!","Spring van vak naar vak, als op een hinkelbaan!","Maak je heel klein. En nu heel groot!","Zet tien grote stappen en tel hardop!","Loop naar de deur of de boom en weer terug. Zelfde weg!","Draai een rondje als een kompasnaald en wijs één kant op!","Maak golven met je armen: dat is de zee!","Maak met je armen een grote ronde wereldbol!","Wijs schuin naar voren. En schuin naar achteren!","Kijk als een piraat door je verrekijker. Waar is de schat?"],
 lr:[["Tik links aan!","⬅️ links*","➡️ rechts"],["Tik rechts aan!","➡️ rechts*","⬅️ links"],["Welke pijl wijst naar boven?","⬆️ boven*","⬇️ onder"],["Welke pijl wijst naar beneden?","⬇️ onder*","⬆️ boven"],["Welke pijl wijst naar links?","⬅️ links*","➡️ rechts"],["Welke pijl wijst naar rechts?","➡️ rechts*","⬅️ links"]],
 zon:[["Wanneer komt de zon op?","🌅 in de ochtend*","🌙 in de nacht"],["Wat zie je in de nacht?","🌙 de maan*","☀️ de zon"],["Wat maakt de zon als jij ervoor staat?","👤 een schaduw*","🌧️ regen"],["Wanneer gaat de zon onder?","🌇 in de avond*","🌅 in de ochtend"],["Wat geeft ons licht overdag?","☀️ de zon*","⭐ een ster ver weg"]],
 boven:[["Wie ziet de wereld van boven?","🐦 vogel*","🐛 worm","🐟 vis"],["Hoe ziet een bal er van boven uit?","⚪ rondje*","⬜ vierkant","🔺 driehoek"],["Hoe ziet een doos er van boven uit?","⬜ vierkant*","⚪ rondje","⭐ ster"],["Waarmee teken je een plattegrond?","✏️ potlood*","🥄 lepel","🧦 sok"],["Wat staat er op een plattegrond?","🏠 huizen en wegen*","🎵 liedjes","🍎 fruit"]],
 leg:[["🟦","water"],["🟩","gras en bos"],["🅿️","parkeren"],["⛪","kerk"],["🚉","station"],["🏥","ziekenhuis"]],legq:"Zoek het teken en wat het betekent.",
 kq:"Blauw of groen op de kaart?",kA:"🟦 blauw",kB:"🟩 groen",kIt:["🌊 zee","🏞️ meer","💧 sloot","🛶 rivier","🏊 zwembad","🌳 bos!","🌱 gras!","🌲 park!","🍀 weiland!","🌿 tuin!"],
 verq:"Van dichtbij naar ver weg.",ver:["👃 je neus","🚪 de deur","🌙 de maan"],
 ned:[["Wat is er veel in Nederland?","💧 water*","🏔️ hoge bergen"],["Wat houdt het water tegen?","🧱 een dijk*","🧺 een mand"],["Wat draait er in de wind?","🌬️ een molen*","🪨 een steen"],["Aan welke zee ligt Nederland?","🌊 Noordzee*","🏝️ Zuidzee"],["Welke bloem hoort bij Nederland?","🌷 tulp*","🌵 cactus"]],
 wq:"Land of zee?",wA:"⛰️ land",wB:"🌊 zee",wIt:["🏠 huis","🌳 boom","🐄 koe","🚗 auto","🦒 giraf","🐋 walvis!","🐙 inktvis!","🚢 schip!","🐬 dolfijn!","🦈 haai!"],
 mq:"Plakt het aan een magneet?",mA:"🧲 ja",mB:"❌ nee",mIt:["📎 paperclip","🔩 schroef","🔑 ijzeren sleutel","🥄 stalen lepel","🪛 schroevendraaier","📄 papier!","🪵 hout!","🧦 sok!","🍎 appel!","🥤 plastic beker!"],
 sq:"Vang de schat!",tegen:[["noord","zuid"],["oost","west"],["links","rechts"],["boven","onder"],["voor","achter"],["dichtbij","ver"]],tegenq:"Zoek het tegenovergestelde.",
 pq:"Is het een goed herkenningspunt?",pA:"👍 blijft staan",pB:"👋 gaat weg",pIt:["⛪ kerk","🌉 brug","🌳 grote boom","🗼 toren","🏫 school","🚗 auto!","🐦 vogel!","☁️ wolk!","🐈 kat!","🚲 fiets!"],
 stapq:"De weg zoeken: zet op volgorde.",stap:["🗺️ kaart pakken","🧭 noorden zoeken","🚶 gaan lopen"],
 vakjes:"vakjes",stappen:"stappen",bq:"Vang alles wat vaart!",
 sch5:[["Schaal 1 : 100. 3 cm op de kaart is in het echt…","3 meter*","30 meter","3 centimeter"],["Schaal 1 : 100. 10 cm op de kaart is in het echt…","10 meter*","1 meter","100 meter"],["Wat is een schaal?","hoeveel kleiner de kaart is*","hoe oud de kaart is","hoe duur de kaart is"],["Op welke kaart past meer land?","de wereldkaart*","de plattegrond van school","allebei evenveel"],["Schaal 1 : 100. 1 meter in het echt is op de kaart…","1 cm*","10 cm","1 mm"]],
 prov:[["Groningen","Groningen"],["Friesland","Leeuwarden"],["Drenthe","Assen"],["Zeeland","Middelburg"],["Limburg","Maastricht"],["Noord-Brabant","Den Bosch"]],provq:"Zoek de provincie en de hoofdstad.",
 sch7:[["Schaal 1 : 25.000. 4 cm op de kaart is…","1 km*","4 km","100 m"],["Schaal 1 : 50.000. 1 cm op de kaart is…","500 m*","50 m","5 km"],["Schaal 1 : 10.000. 5 cm op de kaart is…","500 m*","50 m","5 km"],["Schaal 1 : 100.000. 3 cm op de kaart is…","3 km*","300 m","30 km"],["Welke kaart laat het meeste detail zien?","1 : 10.000*","1 : 50.000","1 : 250.000"]],
 grad:[["noord","0°"],["oost","90°"],["zuid","180°"],["west","270°"],["noordoost","45°"],["zuidwest","225°"]],gradq:"Zoek de windrichting en de graden.",
 hoofd:[["Nederland","Amsterdam"],["België","Brussel"],["Duitsland","Berlijn"],["Frankrijk","Parijs"],["Spanje","Madrid"],["Italië","Rome"]],hoofdq:"Zoek het land en de hoofdstad.",
 hq:"Noordelijk of zuidelijk halfrond?",hA:"⬆️ noord",hB:"⬇️ zuid",hIt:["Nederland","Canada","Japan","Noorwegen","Egypte","Australië!","Nieuw-Zeeland!","Argentinië!","Zuid-Afrika!","Antarctica!"],keer100:"Schaal 1 : 100. Centimeters op de kaart naar centimeters in het echt: keer 100."};
var K4=G("kompas",{d8:0,lab:1}),KB=G("kompas",{d8:0,lab:0}),K8=G("kompas",{d8:1,lab:1}),K8B=G("kompas",{d8:1,lab:0}),DRAAI=G("kompas",{draai:1,d8:0,lab:1}),
 LOOP=G("kaart",{m:"loop"}),LOOP4=G("kaart",{m:"loop",n:4}),VAK=G("kaart",{m:"vak"}),VAK4=G("kaart",{m:"vak",n:4}),ROUTE=G("kaart",{m:"route"}),
 LR=kies(W.lr,{keep:1,lab:true}),ZON=kies(W.zon,{lab:true}),BOVEN=kies(W.boven),LEG=mem(W.leg,{q:W.legq}),KLEUR=sort(W.kq,W.kA,W.kB,W.kIt),VER=rij(W.verq,W.ver,{n:3,r:1}),
 NED=kies(W.ned,{lab:true}),WER=sort(W.wq,W.wA,W.wB,W.wIt),MAGN=sort(W.mq,W.mA,W.mB,W.mIt),SCHAT=vang(W.sq,["💰","💎","👑","🗝️"],["🪨","🍂","🥾","🦀"]),TEGEN=mem(W.tegen,{q:W.tegenq}),
 PUNT=sort(W.pq,W.pA,W.pB,W.pIt),STAP=rij(W.stapq,W.stap,{n:3,r:1});
D.ko={open:W.open,reveal:W.reveal,
st:{
windroos:{d:W.d[0],k:[K4,LOOP4],3:[K4,LOOP]},
zon:{d:W.d[1],k:[ZON,pat(["🌅","☀️","🌇"])],3:[ZON,K4]},
linksrechts:{d:W.d[2],k:[LR,LOOP4],3:[LR,LOOP]},
plattegrond:{d:W.d[3],k:[BOVEN,LOOP4],3:[BOVEN,VAK4]},
legenda:{d:W.d[4],k:[KLEUR,pat(["🟦","🟩","⬜"])],3:[LEG,KLEUR]},
vakken:{d:W.d[5],k:[LOOP4,tel("🟩",W.vakjes,6)],3:[VAK4,LOOP]},
schaal:{d:W.d[6],k:[VER,X({g:"meer",e:"🏠",max:6,e2:"🌳"})],3:[VER,som("plus",{max:10})]},
stappen:{d:W.d[7],k:[tel("👣",W.stappen,6),LOOP4],3:[tel("👣",W.stappen,10,{grp:5}),som("plus",{max:10})]},
route:{d:W.d[8],k:[LOOP4,PUNT],3:[LOOP,STAP]},
kompas:{d:W.d[9],k:[K4,MAGN],3:[KB,MAGN]},
nederland:{d:W.d[10],k:[NED,vang(W.bq,["⛵","🚢","🛶"],["🚗","🚲","🚌","✈️"])],3:[NED,LEG]},
wereld:{d:W.d[11],k:[WER,pat(["🌍","🌊","⛰️"])],3:[WER,K4]},
tussen:{d:W.d[12],k:[K4,LOOP4],3:[K8,LOOP]},
schat:{d:W.d[13],k:[LOOP4,SCHAT],3:[LOOP,VAK4]}
},
plus:{k:[LOOP4,G("spoor"),K4],"3":[LOOP,KB,G("spoor",{of:[5]})]},
x4:{windroos:KB,vakken:VAK,route:LOOP,schat:LOOP,_:[KB,VAK,LOOP,LEG,TEGEN,DRAAI,PUNT,STAP]},
x5:{windroos:K8,vakken:VAK,route:ROUTE,schat:ROUTE,tussen:K8B,_:[K8,ROUTE,VAK,DRAAI,TEGEN,kies(W.sch5),mem(W.prov,{q:W.provq}),LEG]},
x7:{_:[K8B,ROUTE,kies(W.sch7),mem(W.grad,{q:W.gradq}),mem(W.hoofd,{q:W.hoofdq}),sort(W.hq,W.hA,W.hB,W.hIt),som("keer10",{max:9,by:[100],q:W.keer100})]}
};
})();

/* ================= TECHNIEK-PROEFJES – Uitvinder Pip en de machine die stilstond (subj tp) ================= */
(function(){
var W={open:"KRAK! De Doe-machine van Uitvinder Pip staat stil. De tandwielen zijn eruit gesprongen! Doe de proefjes en help Pip.",reveal:"Klik, klak, zoem! De machine draait weer. Jullie zijn echte uitvinders: eerst denken, dan doen!",
 d:["Spring zo hoog als je kunt. Je komt altijd weer naar beneden!","Ga op één been staan als een flamingo. Armen wijd!","Schuifel als een schaatser over de grond. Glijdt het?","Leg je hand op je keel en brom als een beer. Voel je het?","Maak met z'n tweeën een dak van je armen. Stevig!","Rol met je armen als wielen: rond en rond!","Maak een wip met je armen: links omlaag, rechts omhoog!","Blaas op je hand. Voel je de lucht?","Maak een schaduwdier met je handen!","Tril als een robot die stroom krijgt. Bzzz!","Drijf als een bootje: armen wijd en wiegen!","Duw met je handen tegen elkaar. Zo hard als je kunt!","Laat je hand als een autootje van je arm naar beneden rijden!","Plak je handen aan elkaar als twee magneten. Klik!"],
 val:[["Wat valt het snelst?","🪨 steen*","🪶 veer"],["Wat dwarrelt naar beneden?","🍂 blaadje*","🔨 hamer"],["Wat valt langzaam?","🪂 parachute*","🧱 baksteen"],["Welke kant valt een bal op?","⬇️ naar beneden*","⬆️ omhoog"],["Wat valt het snelst?","🍎 appel*","🎈 ballon"]],
 dq:"Drijven of zinken?",dA:"⛵ drijft",dB:"⚓ zinkt",dIt:["🪵 takje","🍂 blaadje","🦆 badeend","⛵ bootje","🏐 bal","🪨 steen!","🔑 sleutel!","🪙 muntje!","🔩 schroef!","🥄 lepel!"],
 mq:"Plakt het aan een magneet?",mA:"🧲 ja",mB:"❌ nee",mIt:["📎 paperclip","🔩 schroef","🪛 schroevendraaier","✂️ schaar","📌 punaise","📄 papier!","🪵 hout!","🧦 sok!","🍎 appel!","🥤 plastic beker!"],
 gq:"Glad of stroef?",gA:"🧊 glad",gB:"🧱 stroef",gIt:["🧊 ijs","🪞 spiegel","🧼 natte zeep","🎢 glijbaan","🍌 bananenschil","🧱 baksteen!","🌱 gras!","🧽 spons!","🪨 ruwe steen!","🧶 wollen kleed!"],
 hq:"Hard of zacht geluid?",hA:"📢 hard",hB:"🤫 zacht",hIt:["🥁 trommel","🚒 sirene","✈️ vliegtuig","🎺 trompet","⛈️ donder","🐭 muis!","🍃 ritselend blad!","🪶 vallende veer!","🐈 spinnende kat!","❄️ sneeuw!"],
 sq:"Werkt het op stroom?",sA:"⚡ ja",sB:"❌ nee",sIt:["💡 lamp","📱 telefoon","📺 televisie","🚦 stoplicht","🧊 koelkast","🪁 vlieger!","⚽ bal!","📕 boek!","🪵 blok hout!","🕯️ kaars!"],
 rq:"Rolt het of rolt het niet?",rA:"⚽ rolt",rB:"📦 rolt niet",rIt:["⚽ bal","⭕ wiel","🍊 sinaasappel","🔮 knikker","🥫 blik op zijn kant","📦 doos!","📕 boek!","🧱 baksteen!","🧊 ijsblokje!","🎲 dobbelsteen!"],
 duw:[["Een deur met een klink: wat doe je?","👐 duwen of trekken*","👃 ruiken"],["Wat doe je met een slee?","🪢 trekken*","😴 slapen"],["Wat doe je met een kinderwagen?","👐 duwen*","🎵 zingen"],["Touwtrekken is…","🪢 trekken*","👐 duwen"],["Een bal wegschoppen is…","👐 duwen*","🪢 trekken"]],
 licht:[["Wat geeft licht?","☀️ zon*","🪨 steen"],["Waar kun je doorheen kijken?","🪟 raam*","🧱 muur"],["Wat maakt een schaduw?","🌳 boom in de zon*","🌙 donkere nacht"],["Wat geeft licht in het donker?","🔦 zaklamp*","🥄 lepel"],["Waarin zie je jezelf?","🪞 spiegel*","📕 boek"]],
 vorm:[["Welke vorm is het sterkst?","🔺 driehoek*","⬜ vierkant","⭕ rondje"],["Welke vorm heeft een puntdak?","🔺 driehoek*","⭕ rondje","⬜ vierkant"],["Welke vorm rolt?","⚽ bol*","🧊 kubus","🔺 piramide"],["Waarmee bouw je een toren?","🧱 blokken*","🎈 ballonnen","💧 water"],["Wat is het stevigst?","🏰 dikke muur*","📄 vel papier","🕸️ spinnenweb"]],
 lq:"Vang wat op de lucht blijft zweven!",pq:"Een proefje doen: zet op volgorde.",proef:["🤔 voorspellen","🧪 proberen","💬 uitleggen"],
 ger:[["🔨","hamer"],["🪛","schroevendraaier"],["🪚","zaag"],["🔧","sleutel"],["📏","liniaal"],["✂️","schaar"]],gerq:"Zoek het gereedschap en de naam.",
 cq:"Geleidt het stroom?",cA:"⚡ geleider",cB:"🧤 isolator",cIt:["koperdraad","ijzeren spijker","aluminiumfolie","stalen lepel","muntje","plastic liniaal!","houten stokje!","rubberen laars!","glas!","papier!"],
 kring:[["De schakelaar staat uit. Brandt het lampje?","nee*","ja","een beetje"],["Wat heb je nodig voor een stroomkring?","batterij, draad en lampje*","alleen een lampje","water en zout"],["De draad is doorgeknipt. Wat gebeurt er?","het lampje gaat uit*","het lampje brandt feller","er gebeurt niets"],["Wat levert de energie in een zaklamp?","de batterij*","het lampje","de schakelaar"],["Waarom raak je een kapot snoer nooit aan?","je kunt een schok krijgen*","het is vies","het maakt lawaai"]],
 eenh:[["kracht","newton"],["lengte","meter"],["tijd","seconde"],["massa","kilogram"],["temperatuur","graden Celsius"],["snelheid","meter per seconde"]],eenhq:"Zoek de grootheid en de eenheid.",
 eq:"Raakt het op, of niet?",eA:"♻️ raakt niet op",eB:"⛽ raakt op",eIt:["zon","wind","stromend water","aardwarmte","getijden","aardgas!","steenkool!","aardolie!","benzine!","bruinkool!"],
 hef:[["Welke is een hefboom?","koevoet*","spijker","touw"],["Waar zit bij een schaar het draaipunt?","bij het schroefje*","bij de punt","bij de ogen"],["Je duwt twee keer zo ver van het draaipunt. De kracht die je nodig hebt wordt…","de helft*","het dubbele","niet anders"],["Wat is geen hefboom?","een bal*","een wip","een notenkraker"],["Een flesopener is een…","hefboom*","helling","katrol"]],
 driehoeken:"driehoeken",wielen:"wielen",bq:"Vang alles wat blijft drijven!",keer10:"Van kilo naar newton: keer 10."};
var WIP0=G("wip",{m:"zwaar"}),WIPS=G("wip",{m:"spiegel"}),WIP=G("wip",{m:"wet"}),TAND=G("tandwiel"),TAND2=G("tandwiel",{n:[2,3]}),
 VAL=kies(W.val,{lab:true}),DRIJF=sort(W.dq,W.dA,W.dB,W.dIt),MAGN=sort(W.mq,W.mA,W.mB,W.mIt),GLAD=sort(W.gq,W.gA,W.gB,W.gIt),HARD=sort(W.hq,W.hA,W.hB,W.hIt),STROOM=sort(W.sq,W.sA,W.sB,W.sIt),
 ROL=sort(W.rq,W.rA,W.rB,W.rIt),DUW=kies(W.duw,{lab:true}),LICHT=kies(W.licht,{lab:true}),VORM=kies(W.vorm),LUCHT=vang(W.lq,["🎈","🪁","🪂","✈️"],["🪨","🧱","🔨","⚓"]),PROEF=rij(W.pq,W.proef,{n:3,r:1}),
 GEREED=mem(W.ger,{q:W.gerq}),GELEID=sort(W.cq,W.cA,W.cB,W.cIt),KRING=kies(W.kring),EENH=mem(W.eenh,{q:W.eenhq}),ENERGIE=sort(W.eq,W.eA,W.eB,W.eIt),HEF=kies(W.hef);
D.tp={open:W.open,reveal:W.reveal,
st:{
vallen:{d:W.d[0],k:[VAL,LUCHT],3:[VAL,PROEF]},
evenwicht:{d:W.d[1],k:[WIP0,pat(["🧍","🦩","🤸"])],3:[WIP0,VAL]},
wrijving:{d:W.d[2],k:[GLAD,ROL],3:[GLAD,ROL]},
geluid:{d:W.d[3],k:[HARD,pat(["🥁","🔔","🎺"])],3:[HARD,PROEF]},
bouwen:{d:W.d[4],k:[VORM,pat(["🔺","⬜","🔺"])],3:[VORM,tel("🔺",W.driehoeken,8)]},
wiel:{d:W.d[5],k:[tel("⭕",W.wielen,6),ROL],3:[tel("⭕",W.wielen,10,{grp:5}),TAND2]},
hefboom:{d:W.d[6],k:[WIP0,TAND2],3:[WIP0,WIPS]},
lucht:{d:W.d[7],k:[LUCHT,VAL],3:[LUCHT,VAL]},
licht:{d:W.d[8],k:[LICHT,pat(["☀️","🌙","⭐"])],3:[LICHT,STROOM]},
stroom:{d:W.d[9],k:[STROOM,LICHT],3:[STROOM,PROEF]},
water:{d:W.d[10],k:[DRIJF,vang(W.bq,["⛵","🦆","🛶","🍂"],["🪨","🔩","🪙","⚓"])],3:[DRIJF,PROEF]},
duwen:{d:W.d[11],k:[DUW,WIP0],3:[DUW,WIPS]},
helling:{d:W.d[12],k:[ROL,DUW],3:[ROL,TAND2]},
magneet:{d:W.d[13],k:[MAGN,VAL],3:[MAGN,STROOM]}
},
plus:{k:[TAND2,WIP0,G("spoor")],"3":[TAND2,WIPS,G("spoor",{of:[5]})]},
x4:{evenwicht:WIPS,hefboom:WIPS,wiel:TAND,_:[TAND,WIPS,DRIJF,MAGN,GEREED,PROEF,GLAD,STROOM]},
x5:{evenwicht:WIP,hefboom:WIP,wiel:TAND,stroom:KRING,_:[WIP,TAND,GELEID,KRING,GEREED,DRIJF,MAGN,HEF]},
x7:{_:[WIP,TAND,EENH,ENERGIE,GELEID,HEF,som("keer10",{max:9,by:[10],q:W.keer10})]}
};
})();

/* ================= ROBOTJE – Robot Bliep en het verdwenen programma (subj rb) ================= */
(function(){
var W={open:"PIEP… Robot Bliep staat stil. Zijn programma is weg! Speel robot en programmeur en help Bliep.",reveal:"Piep-piep! Programma geladen. Jullie hebben Bliep geprogrammeerd: stap voor stap!",
 d:["Loop als een robot: stijve armen, stijve benen. Piep!","Doe alsof je je jas aantrekt: eerst de ene mouw, dan de andere!","Spring vier keer. Tel hardop mee!","Als ik klap, dan spring jij. Klaar? Klap!","Loop achteruit als een robot die een foutje maakt. Oeps! En weer vooruit.","Zet vijf robotstappen en tel hardop!","Klap, stamp, klap, stamp. Ga zo door!","Ga op een rij staan van klein naar groot!","Doe je ogen dicht en wijs waar je een geluid hoort!","Knipper met je ogen als een lampje: aan, uit, aan, uit!","Fluister een geheim woord in iemands oor. Sst!","Geef een high five door in de kring, van kind tot kind!","Bedenk een robotdansje en geef het een naam!","Speel een schuifdeur: ga open als er iemand aankomt!"],
 vq:"Aankleden: zet op volgorde.",volg:["🧦 sokken","👟 schoenen","🚶 naar buiten"],vq2:"Tandenpoetsen: zet op volgorde.",volg2:["🪥 tandpasta erop","😁 poetsen","💧 spoelen"],
 als:[["Als het regent, dan pak je…","☂️ paraplu*","🕶️ zonnebril"],["Als het licht rood is, dan…","✋ wachten*","🚶 lopen"],["Als het donker is, dan doe je…","💡 de lamp aan*","🚪 de deur dicht"],["Als je dorst hebt, dan ga je…","🥤 drinken*","😴 slapen"],["Als het koud is, dan pak je…","🧣 een sjaal*","🩳 een korte broek"]],
 rq:"Is het geprogrammeerd of leeft het?",rA:"🤖 geprogrammeerd",rB:"🌱 leeft",rIt:["🤖 robot","🚦 stoplicht","💻 computer","📱 telefoon","🕹️ spelcomputer","🐶 hond!","🌳 boom!","🐦 vogel!","🌷 bloem!","🐟 vis!"],
 fout:[["Wat klopt hier niet?","👟 schoenen aan, dan sokken*","🧦 sokken aan, dan schoenen"],["Wat doe je als het misgaat?","🔍 de fout zoeken*","🗑️ alles weggooien"],["De robot botst tegen de muur. Wat nu?","🔧 het programma verbeteren*","😡 boos worden"],["Wat klopt hier niet?","🍽️ eerst eten, dan koken*","🍳 eerst koken, dan eten"],["Hoe heet een fout in een programma?","🐞 een bug*","🐘 een olifant"]],
 sens:[["👀","zien"],["👂","horen"],["👃","ruiken"],["✋","voelen"],["👅","proeven"],["🌡️","warmte meten"]],sensq:"Zoek wat erbij hoort.",
 gq:"Van klein naar groot.",groot:["🐭 muis","🐶 hond","🐘 olifant"],
 net:[["Waarmee kun je bellen?","📱 telefoon*","🥄 lepel"],["Waarmee stuur je een bericht?","💬 een appje*","🧱 een baksteen"],["Wat heb je nodig voor internet?","📶 wifi*","🌧️ regen"],["Wie mag je wachtwoord weten?","👪 papa of mama*","📢 iedereen"],["Waarmee typ je?","⌨️ toetsenbord*","🥁 trommel"]],
 geh:[["Wat houdt een geheim veilig?","🔒 een slot*","📢 een toeter"],["Waarmee open je een slot?","🔑 een sleutel*","🥄 een lepel"],["Wat is een goed wachtwoord?","🔐 moeilijk te raden*","1️⃣ gewoon 1234"],["Wat doe je met een geheim?","🤫 bewaren*","📣 rondroepen"]],
 sq:"Aan of uit?",sA:"💡 aan",sB:"🌑 uit",sIt:["☀️ dag","💡 lamp brandt","📺 tv speelt","🔦 zaklamp schijnt","🚦 groen licht","🌑 donker!","😴 slapen!","🕯️ kaars uitgeblazen!","📴 telefoon uit!","🔌 stekker eruit!"],
 cq:"Vang alles met een computer erin!",stappen:"stappen",
 term:[["algoritme","stappenplan"],["bug","fout in een programma"],["lus","herhalen"],["voorwaarde","als… dan…"],["functie","opdrachten met een naam"],["sensor","meet iets"]],termq:"Zoek het woord en de betekenis.",
 iq:"Invoer of uitvoer?",iA:"⌨️ invoer",iB:"🖥️ uitvoer",iIt:["toetsenbord","muis","microfoon","camera","sensor","beeldscherm!","luidspreker!","printer!","lampje!","motor!"],
 wq:"Sterk of zwak wachtwoord?",wA:"💪 sterk",wB:"🙈 zwak",wIt:["Paarse-Olifant-eet-42-taarten","mijnFietsRijdt3xSnellerDanJij","K0ekje$BijDeThee#77","Regen+Zon=Regenboog!9","4BlauweKikkersSpringenVer#","123456!","wachtwoord!","qwerty!","je eigen naam!","000000!"],
 lus:[["Herhaal 3 keer: 2 stappen. Hoeveel stappen?","6*","5","3"],["Herhaal 4 keer: vooruit, kwartslag. Welke vorm?","vierkant*","driehoek","lijn"],["Wat maakt een programma korter?","een lus*","een bug","een scherm"],["Herhaal 5 keer: klap 2 keer. Hoe vaak klap je?","10*","7","5"],["Herhaal 2 keer: herhaal 3 keer: spring. Hoe vaak spring je?","6*","5","3"]],
 binm:[["0011","3"],["0101","5"],["0110","6"],["1000","8"],["1001","9"],["1100","12"]],binq:"Zoek het binaire getal en het gewone getal.",keer8:"Een byte is 8 bits. Hoeveel bits zijn dat?"};
var BOT=G("robot"),BOTA=G("robot",{rel:false}),BIT=G("bit"),BITT=G("bit",{m:"tel"}),BITB=G("bit",{m:"bin"}),
 VOLG=rij(W.vq,W.volg,{n:3,r:1}),VOLG2=rij(W.vq2,W.volg2,{n:3,r:1}),ALS=kies(W.als,{lab:true}),ROB=sort(W.rq,W.rA,W.rB,W.rIt),FOUT=kies(W.fout),SENS=mem(W.sens,{q:W.sensq}),
 GROOT=rij(W.gq,W.groot,{n:3,r:1}),NET=kies(W.net,{lab:true}),GEH=kies(W.geh,{lab:true}),STROOM=sort(W.sq,W.sA,W.sB,W.sIt),VANG=vang(W.cq,["🤖","💻","📱","🕹️"],["🍎","🌳","🐶","⚽"]),
 TERM=mem(W.term,{q:W.termq}),IO=sort(W.iq,W.iA,W.iB,W.iIt),WW=sort(W.wq,W.wA,W.wB,W.wIt),LUS=kies(W.lus),BINM=mem(W.binm,{q:W.binq});
D.rb={open:W.open,reveal:W.reveal,
st:{
opdracht:{d:W.d[0],k:[BOT,ROB],3:[BOT,ROB]},
volgorde:{d:W.d[1],k:[VOLG,BOT],3:[VOLG,VOLG2]},
herhaling:{d:W.d[2],k:[pat(["👏","👏","🦶"],{k:["AAB"]}),BOT],3:[pat(["👏","🦶","🙌"]),BOT]},
alsdan:{d:W.d[3],k:[ALS,BOT],3:[ALS,BOT]},
fout:{d:W.d[4],k:[FOUT,BOT],3:[FOUT,BOT]},
tellen:{d:W.d[5],k:[tel("👣",W.stappen,6),BOT],3:[tel("👣",W.stappen,10,{grp:5}),BOT]},
patroon:{d:W.d[6],k:[pat(["🔴","🔵"]),pat(["⭐","🌙","☀️"])],3:[pat(["🔴","🔵","🟡"]),BITT]},
sorteren:{d:W.d[7],k:[GROOT,X({g:"meer",e:"🤖",max:6,e2:"⚙️"})],3:[GROOT,VOLG2]},
sensor:{d:W.d[8],k:[SENS,BOT],3:[SENS,BOT]},
binair:{d:W.d[9],k:[BITT,STROOM],3:[BITT,STROOM]},
geheim:{d:W.d[10],k:[GEH,pat(["🔑","🔒"])],3:[GEH,G("spoor",{of:[5]})]},
netwerk:{d:W.d[11],k:[NET,VANG],3:[NET,VANG]},
functie:{d:W.d[12],k:[VOLG2,BOT],3:[VOLG2,BOT]},
slim:{d:W.d[13],k:[ROB,VANG],3:[ROB,ALS]}
},
plus:{k:[BOT,BITT,G("spoor")],"3":[BOT,BITT,G("spoor",{of:[5]})]},
x4:{binair:G("bit",{m:"bin",n:3}),_:[BOT,BOT,G("bit",{m:"bin",n:3}),VOLG2,ALS,FOUT,SENS,BOT]},
x5:{binair:BITB,_:[BOT,BOT,BITB,TERM,LUS,IO,BOT,FOUT]},
x7:{_:[BOT,BITB,BINM,TERM,IO,WW,LUS,som("keer10",{max:9,by:[8],q:W.keer8})]}
};
})();
})();
