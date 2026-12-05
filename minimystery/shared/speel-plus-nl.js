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
})();
