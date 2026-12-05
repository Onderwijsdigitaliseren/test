/* MiniMystery Educatie – inhoud van de oefenspelletjes (NL). Hoort bij shared/speel.js.
   Per vak:  open / reveal = het verhaal in twee zinnen voor kleuters en groep 3
             st[plek] = {d: doe-opdracht (voorgelezen), k: spelletjes kleuters, 3: spelletjes groep 3 (ontbreekt die, dan de kleuterlijst)}
             x4 / x5  = het spelletje na de hoofdvraag voor groep 4 en groep 5–6: per plek, of anders uit de lijst "_".
   Plaatjes zijn emoji: "🍎 appel*" = plaatje + woord, * = het goede antwoord, ! = de tweede bak bij sorteren. */
(function(){
"use strict";
var MW=window.MW=window.MW||{};MW.SpeelData=MW.SpeelData||{};
function X(o,x){if(x)for(var k in x)o[k]=x[k];return o}
function tel(e,nm,max,x){return X({g:"tel",e:e,nm:nm,max:max},x)}
function meer(e,max,x){return X({g:"meer",e:e,max:max},x)}
function kies(R,x){return X({g:"kies",R:R},x)}
function sort(q,a,b,it,x){return X({g:"sort",q:q,a:a,b:b,it:it},x)}
function mem(p,x){return X({g:"mem",p:p},x)}
function rij(q,it,x){return X({g:"rij",q:q,it:it},x)}
function rijN(lo,hi,x){return X({g:"rij",num:[lo,hi]},x)}
function vang(q,good,bad,x){return X({g:"vang",q:q,good:good,bad:bad},x)}
function bouw(w,x){return X({g:"bouw",w:w},x)}
function som(t,x){return X({g:"som",t:t},x)}
function klok(step,x){return X({g:"klok",step:step},x)}
function pat(set,x){return X({g:"patroon",set:set},x)}
function E(c){c.sl="en";c.so="en";return c}

/* ---------- vaak gebruikt ---------- */
var DOBBEL=[["1","⚀"],["2","⚁"],["3","⚂"],["4","⚃"],["5","⚄"],["6","⚅"]];
var VORM=kies([["Welke is rond?","⚽ bal*","📦 doos","📕 boek"],["Welke is een vierkant?","🟦*","🔺","🟢"],["Welke is een driehoek?","🔺*","🟦","🟢"],["Welke is een cirkel?","🟢*","🟥","🔺"],["Wat is rond?","🍊 sinaasappel*","🧱 steen","🚪 deur"]]);
var ROND=sort("Rond of hoekig?","⚪ rond","⬜ hoekig",["⚽ bal","🍊 sinaasappel","🪙 munt","🕐 klok","🍪 koekje","📦 doos!","📕 boek!","🚪 deur!","🪟 raam!","🧱 steen!"]);
var KLEIN=rij("Van klein naar groot.",["🐜 mier","🐁 muis","🐈 kat","🐕 hond","🐄 koe","🐘 olifant"],{loose:1});
var LETTERS=kies([["Welke letter is de m van maan?","m*","s","k"],["Welke letter is de s van sok?","s*","m","r"],["Welke letter is de r van roos?","r*","v","m"],["Welke letter is de v van vis?","v*","s","k"],["Welke letter is de k van kat?","k*","m","r"],["Welke letter is de b van bal?","b*","s","v"]]);
var RIJMK=kies([["🐈 Wat rijmt op kat?","🐀 rat*","🐕 hond","🌳 boom"],["🌹 Wat rijmt op roos?","📦 doos*","🌷 tulp","🐟 vis"],["🌙 Wat rijmt op maan?","🍌 banaan*","⭐ ster","☀️ zon"],["🐻 Wat rijmt op beer?","🍐 peer*","🍎 appel","🐺 wolf"],["🏠 Wat rijmt op huis?","🐁 muis*","🚪 deur","🏫 school"],["📕 Wat rijmt op boek?","🍪 koek*","✏️ pen","📰 krant"]]);
var RIJMM=mem([["🐈 kat","🐀 rat"],["🌹 roos","📦 doos"],["🐻 beer","🍐 peer"],["🏠 huis","🐁 muis"],["📕 boek","🍪 koek"],["🌙 maan","🍌 banaan"]],{q:"Zoek twee woorden die rijmen."});
var KLAP=kies([["🐘 Klap het woord: olifant. Hoeveel keer klap je?","3*","1","2"],["🐟 Klap het woord: vis. Hoeveel keer?","1*","2","3"],["🍎 Klap het woord: appel. Hoeveel keer?","2*","1","3"],["🍌 Klap het woord: banaan. Hoeveel keer?","2*","1","3"],["🐊 Klap het woord: krokodil. Hoeveel keer?","3*","1","2"],["🌳 Klap het woord: boom. Hoeveel keer?","1*","2","3"]]);
var BEGIN=kies([["Welk woord begint met de m?","🌙 maan*","🐟 vis","🧦 sok"],["Welk woord begint met de s?","🧦 sok*","🐈 kat","🌙 maan"],["Welk woord begint met de k?","🐈 kat*","🌹 roos","🐟 vis"],["Welk woord begint met de r?","🌹 roos*","🧦 sok","🐈 kat"],["Welk woord begint met de v?","🐟 vis*","🌙 maan","🌹 roos"],["Welk woord begint met de b?","🚌 bus*","🐈 kat","🧦 sok"]]);
var BOUW3=bouw(["🌹 roos","🐟 vis","🌙 maan","🧦 sok","🐈 kat","🚌 bus","🐻 beer","🌳 boom","🐄 koe","🍐 peer"]);
var SPEL3=kies([["🐟 Welk woord is goed?","vis*","fis","viz"],["🧦 Welk woord is goed?","sok*","zok","sock"],["🌙 Welk woord is goed?","maan*","man","maen"],["🐻 Welk woord is goed?","beer*","ber","bear"],["🚌 Welk woord is goed?","bus*","bos","buz"],["🌳 Welk woord is goed?","boom*","bom","boem"]]);
var EIIJ=sort("ei of ij?","ei","ij",["🚂 tr__n","🥚 __","🐐 g__t","🤏 kl__n","⛲ pl__n","🍦 __s!","🐝 b__!","🏆 pr__s!","⏰ t__d!","5️⃣ v__f!"]);
var DEHET=sort("De of het?","de","het",["boom","stoel","kat","fiets","deur","huis!","boek!","paard!","kind!","raam!"]);
var DT=kies([["Hij … een boek.","leest*","lees","leezt"],["Zij … naar school.","loopt*","loop","loopd"],["Hij … de bal.","vindt*","vind","vint"],["Jij … hard.","rent*","ren","rend"],["Het paard … door de wei.","draaft*","draafd","draaf"],["Oma … een taart.","bakt*","bakd","bak"]]);
var LEEFT=sort("Leeft het?","🌱 leeft","🪨 leeft niet",["🌳 boom","🌸 bloem","🐞 kever","🐦 vogel","🐌 slak","🧱 steen!","🚗 auto!","🪨 kei!","🏠 huis!","⚽ bal!"]);
var WARM=sort("Warm of koud?","☀️ warm","❄️ koud",["🍦 ijsje","🩳 korte broek","🏖️ strand","🕶️ zonnebril","🌻 zonnebloem","⛄ sneeuwpop!","🧤 handschoenen!","🧣 sjaal!","⛸️ schaatsen!","🛷 slee!"]);
var VROEGER=sort("Van heel vroeger of van nu?","🏹 vroeger","📱 nu",["🏹 pijl en boog","⛺ hut","🔥 kampvuur","🪨 vuursteen","🦣 mammoet","📱 telefoon!","🚗 auto!","📺 tv!","💡 lamp!","🚀 raket!"]);
var EVEN=sort("Even of oneven?","even","oneven",["2","4","6","8","10","12","1!","3!","5!","7!","9!","11!"]);
var VERKEER=kies([["Bij welk licht mag je lopen?","🟢 groen*","🔴 rood"],["Bij welk licht moet je stoppen?","🔴 rood*","🟢 groen"],["Wat zet je op je hoofd op de fiets?","⛑️ helm*","👑 kroon","🎩 hoed"],["Wie helpt je met oversteken?","👮 agent*","🐕 hond","🐦 vogel"],["Wat heeft een fiets in het donker nodig?","💡 licht*","🎈 ballon","🌂 paraplu"],["Waar wacht je op de bus?","🚏 halte*","🌳 boom","🏊 zwembad"]]);
var OPWEG=sort("Rijdt het op de weg?","🛣️ op de weg","🚫 niet op de weg",["🚗 auto","🚌 bus","🚲 fiets","🚚 vrachtwagen","🚓 politieauto","⛵ boot!","✈️ vliegtuig!","🚀 raket!","🚂 trein!","🚁 helikopter!"]);

/* ================= REKENEN – Professor Nul ================= */
var rk={
open:"Alle cijfers zijn weg! Professor Nul heeft ze verstopt. Helpen jullie ze terug te vinden?",
reveal:"Hoera! Het slot is open en alle cijfers zijn terug. Jullie zijn echte rekenspeurders!",
st:{
stappen:{d:"Loop tien grote stappen. Tel hardop mee!",k:[tel("👣","voetstappen",5),rijN(1,6)],3:[tel("👣","voetstappen",12),som("plus",{max:10})]},
ramen:{d:"Zoek ramen. Tel ze samen hardop.",k:[tel("🪟","ramen",5),meer("🪟",5)],3:[tel("🪟","ramen",15,{grp:5}),som("dubbel",{max:5})]},
nummer:{d:"Zoek een huisnummer. Welke cijfers zie je?",k:[mem(DOBBEL,{q:"Zoek het cijfer en de stippen die erbij horen."}),kies([["Tik de drie aan.","3*","5","8"],["Tik de vijf aan.","5*","2","6"],["Tik de één aan.","1*","7","4"],["Tik de vier aan.","4*","9","1"],["Tik de twee aan.","2*","5","3"]])],3:[rijN(1,20),som("na",{max:19})]},
palen:{d:"Zoek een lantaarnpaal. Loop er samen omheen.",k:[pat(["💡","🌳","🏠"]),tel("💡","lampen",5)],3:[pat(["💡","🌳","🏠","🚗"]),som("sprong",{of:2,max:6})]},
klok:{d:"Zoek een klok. Waar staan de wijzers?",k:[klok(60),rijN(1,12,{n:3})],3:[klok(60),klok(60,{pick:false})]},
kassa:{d:"Speel winkeltje. Wat kost een appel?",k:[tel("🪙","munten",5),meer("🪙",6)],3:[som("geld",{max:5}),tel("🪙","munten",10,{grp:5})]},
tegels:{d:"Spring van tegel naar tegel. Tel je sprongen.",k:[tel("🟫","tegels",6),pat(["🟫","⬜","🟧"])],3:[tel("🟫","tegels",20,{grp:5}),som("sprong",{of:2,max:8})]},
verkeer:{d:"Kijk naar de straat. Wat rijdt er voorbij?",k:[vang("Vang alle auto's!",["🚗","🚙","🚕"],["🚲","🐕","🌳","🚌"]),tel("🚗","auto's",5)],3:[tel("🚗","auto's",12,{grp:5}),meer("🚗",9,{e2:"🚲"})]},
koekjes:{d:"Deel eerlijk: geef iedereen evenveel.",k:[tel("🍪","koekjes",6),meer("🍪",6,{less:true,q2:"Wie heeft minder koekjes?"})],3:[som("helft",{max:5}),som("dubbel",{max:5})]},
hoogte:{d:"Wat is hoger: jij of de boom? Ga op je tenen staan!",k:[kies([["Wat is het hoogst?","🌳 boom*","🌷 bloem","🍄 paddenstoel"],["Wat is het laagst?","🐜 mier*","🦒 giraf","🐘 olifant"],["Wat is het hoogst?","🏢 flat*","🏠 huis","⛺ tent"],["Wat is het grootst?","🐘 olifant*","🐈 kat","🐁 muis"],["Wat is het kleinst?","🐁 muis*","🐕 hond","🐄 koe"]]),KLEIN],3:[KLEIN,som("min",{max:10})]},
vormen:{d:"Zoek iets ronds. En iets met vier hoeken.",k:[VORM,ROND],3:[ROND,pat(["🔺","🟦","🟢","⭐"])]},
getallenjacht:{d:"Zoek een cijfer om je heen. Wijs het aan!",k:[vang("Vang alle cijfers!",["1","2","3","4","5"],["a","k","m","🐱","s"]),rijN(1,10)],3:[vang("Vang de getallen groter dan tien!",["12","15","18","11","20","14"],["3","8","5","9","2","7"]),rijN(1,20)]},
schaal:{d:"Wat is dichtbij? Wat is ver weg? Wijs het aan.",k:[kies([["Wat past in je hand?","🪙 munt*","🚗 auto","🏠 huis"],["Wat past in je tas?","📕 boek*","🚌 bus","🌳 boom"],["Wat is groter dan jij?","🏠 huis*","🍎 appel","⚽ bal"],["Wat is kleiner dan jij?","🐈 kat*","🐘 olifant","🚌 bus"]]),meer("⭐",6)],3:[KLEIN,som("plus",{max:10})]},
verdiepingen:{d:"Kijk omhoog. Hoeveel verdiepingen tel je?",k:[rijN(1,5,{desc:true}),tel("🪜","ladders",6)],3:[som("min",{max:10}),rijN(1,20,{desc:true})]}
},
x4:{klok:klok(15,{pick:false}),kassa:som("geld",{max:10}),koekjes:som("helft",{max:10}),ramen:som("tafel",{of:[2,5,10]}),tegels:som("sprong",{of:[2,5,10],max:8}),vormen:ROND,nummer:EVEN,
  _:[som("plus",{max:20}),som("tien"),som("min",{max:20}),som("splits",{of:10}),rijN(10,100,{n:5}),mem([["5 + 5","10"],["6 + 6","12"],["7 + 7","14"],["8 + 8","16"],["9 + 9","18"],["4 + 4","8"]],{q:"Zoek de som en het antwoord."}),EVEN]},
x5:{klok:klok(5,{pick:false}),kassa:som("keer10",{max:9,by:[10,100]}),koekjes:som("deel",{of:[2,3,4,5]}),ramen:som("tafel",{of:[3,4,6]}),
  _:[som("tafel",{of:[6,7,8,9]}),som("deel",{of:[5,6,7,8]}),rijN(100,1000,{n:5}),mem([["6 × 7","42"],["7 × 8","56"],["8 × 8","64"],["6 × 9","54"],["9 × 7","63"],["4 × 8","32"]],{q:"Zoek de som en het antwoord."}),vang("Vang de tafel van 6!",["6","12","18","24","30","36","42","48","54","60"],["7","14","20","26","33","40","50"]),som("keer10",{max:12,by:[10,100]})]}
};

/* ================= NATUUR – De verdwenen bijen ================= */
var DIERMEM=mem([["🐝 bij"],["🐞 lieveheersbeestje"],["🦋 vlinder"],["🐦 vogel"],["🦔 egel"],["🐌 slak"]]);
var AFVALV=vang("Ruim het afval op!",["🥤","🧃","🥫","📰"],["🌸","🐞","🦋","🍂"]);
var nt={
open:"De bijen zijn weg! Ze zoeken bloemen, water en een fijn plekje. Gaan jullie mee zoeken?",
reveal:"Zoem, zoem! De bijen zijn terug. Dankzij jullie is het hier weer fijn voor alle dieren!",
st:{
bloemen:{d:"Zoek een bloem. Welke kleur heeft hij?",k:[tel(["🌸","🌼","🌷"],"bloemen",5),kies([["Welke bloem is geel?","🌼*","🌷","🌸"],["Welke bloem is rood?","🌹*","🌼","🌸"],["Welke is een bloem?","🌷*","🍄","🍂"],["Welke bloem is roze?","🌸*","🌻","🌹"],["Welke is een zonnebloem?","🌻*","🌷","🌹"]],{lab:false})],3:[tel(["🌸","🌼","🌷"],"bloemen",12,{grp:5}),meer("🌸",9,{e2:"🌼"})]},
bomen:{d:"Zoek een boom. Voel aan de stam.",k:[kies([["Wat groeit aan een boom?","🍎 appel*","🧀 kaas","🥕 wortel"],["Wat is een boom?","🌳*","🌷","🍄"],["Wat valt in de herfst van de boom?","🍂 blad*","⭐ ster","🐟 vis"],["Wie woont in een boom?","🐿️ eekhoorn*","🐟 vis","🐄 koe"]]),rij("Van zaadje tot boom.",["🌰 zaadje","🌱 kiem","🌿 plantje","🌳 boom"],{n:4,r:1})]},
beestjes:{d:"Til voorzichtig een steen op. Wat zie je?",k:[tel(["🐞","🐜","🐌"],"beestjes",5),vang("Vang alle lieveheersbeestjes!",["🐞"],["🐜","🐌","🦋","🍂"])],3:[sort("Kan het vliegen?","🦋 vliegt","🐌 vliegt niet",["🐝 bij","🦋 vlinder","🐞 lieveheersbeestje","🪰 vlieg","🐦 vogel","🐌 slak!","🐜 mier!","🪱 worm!","🕷️ spin!","🐛 rups!"]),tel(["🐞","🐜"],"beestjes",10,{grp:5})]},
vogels:{d:"Wees heel stil. Hoor je een vogel?",k:[kies([["Wie kan vliegen?","🐦 vogel*","🐟 vis","🐌 slak"],["Wie legt een ei?","🐔 kip*","🐄 koe","🐕 hond"],["Wat eet een vogel?","🪱 worm*","🍕 pizza","🧦 sok"],["Waar bouwt een vogel zijn nest?","🌳 boom*","🚗 auto","💧 water"],["Wie heeft veren?","🦆 eend*","🐸 kikker","🐇 konijn"]]),mem([["🐦 vogel"],["🦆 eend"],["🦉 uil"],["🐔 kip"],["🦢 zwaan"],["🦜 papegaai"]])]},
water:{d:"Zoek water. Een plas, een sloot of een kraan.",k:[sort("Wie woont in het water?","💧 in het water","🌳 op het land",["🐟 vis","🐸 kikker","🐙 inktvis","🐳 walvis","🦀 krab","🐈 kat!","🐄 koe!","🐿️ eekhoorn!","🐇 konijn!","🐞 kever!"]),tel("💧","druppels",5)]},
bodem:{d:"Voel aan de grond. Is hij nat of droog?",k:[kies([["Wie woont onder de grond?","🪱 worm*","🐦 vogel","🐟 vis"],["Wie woont onder de grond?","🐜 mier*","🦋 vlinder","🦆 eend"],["Wat groeit in de grond?","🥕 wortel*","🍞 brood","🧀 kaas"],["Wie graaft een hol?","🐇 konijn*","🐄 koe","🐦 vogel"]]),tel("🪱","wormen",5)]},
weer:{d:"Kijk naar de lucht. Wat voor weer is het?",k:[kies([["Wat heb je nodig als het regent?","☂️ paraplu*","🕶️ zonnebril","🩳 korte broek"],["Wat doe je aan als het koud is?","🧤 handschoenen*","🩴 slippers","🕶️ zonnebril"],["Wat schijnt overdag?","☀️ zon*","🌙 maan","⭐ ster"],["Waar komt regen uit?","☁️ wolk*","🌳 boom","🏠 huis"],["Wat valt er in de winter?","❄️ sneeuw*","🍂 blad","🌸 bloesem"]]),WARM]},
afval:{d:"Zie je afval liggen? Wijs het aan. Niet oppakken!",k:[sort("Hoort het in de natuur?","🌳 natuur","🗑️ afvalbak",["🌸 bloem","🍂 blad","🪨 steen","🐞 kever","🌰 noot","🥤 beker!","🍬 snoeppapier!","📰 krant!","🧃 pakje!","🥫 blik!"]),AFVALV]},
sporen:{d:"Zoek een spoor: een veer, een pootafdruk of een gaatje.",k:[kies([["🪶 Van wie is deze veer?","🐦 vogel*","🐈 kat","🐟 vis"],["🕸️ Wie maakt een web?","🕷️ spin*","🐝 bij","🐌 slak"],["Wie laat een slijmspoor achter?","🐌 slak*","🐦 vogel","🐇 konijn"],["🐾 Van wie zijn deze pootjes?","🐕 hond*","🐟 vis","🪱 worm"],["🍯 Wie maakt honing?","🐝 bij*","🐞 lieveheersbeestje","🦋 vlinder"]]),DIERMEM]},
seizoen:{d:"Kijk naar de bomen. Hebben ze blaadjes?",k:[kies([["Wanneer vallen de blaadjes?","🍂 herfst*","🌷 lente","☀️ zomer"],["Wanneer ligt er sneeuw?","⛄ winter*","☀️ zomer","🌷 lente"],["Wanneer komen de bloemen?","🌷 lente*","⛄ winter","🍂 herfst"],["Wanneer is het lekker warm?","☀️ zomer*","⛄ winter","🍂 herfst"]],{lab:true}),rij("Het jaar rond.",["🌷 lente","☀️ zomer","🍂 herfst","⛄ winter"],{n:4,r:1})]},
schuil:{d:"Zoek een goede schuilplek voor een egel.",k:[kies([["Waar slaapt een egel?","🍂 bladeren*","🛏️ bed","🚗 auto"],["Waar woont een vogel?","🌳 boom*","🕳️ hol","💧 water"],["Waar woont een konijn?","🕳️ hol*","🌳 boom","☁️ wolk"],["Waar woont een vis?","💧 water*","🌳 boom","🍂 bladeren"],["Waar woont een bij?","🍯 bijenkast*","🕳️ hol","💧 water"]]),DIERMEM]},
bestuiving:{d:"Zoem als een bij van bloem naar bloem!",k:[vang("Vang alle bijen!",["🐝"],["🦋","🐞","🪰","🌸"]),rij("Wat doet de bij?",["🌸 bloem","🐝 bij","🍯 honing"],{n:3,r:1})]},
groen:{d:"Zoek iets groens. En iets van steen.",k:[LEEFT,tel("🌳","bomen",5)],3:[LEEFT,tel("🌳","bomen",12,{grp:5})]},
helpen:{d:"Wat kun jij doen voor de bijen? Vertel het elkaar.",k:[kies([["Wat is goed voor de bijen?","🌻 bloemen*","🥤 afval","🚗 auto's"],["Waar gooi je afval?","🗑️ afvalbak*","🌳 bos","💧 sloot"],["Wat geef je een plant?","💧 water*","🍬 snoep","🧃 sap"],["Wat is goed voor vogels?","🌳 bomen*","🧱 stenen","🥫 blik"]]),AFVALV]},
ketting:{d:"Speel het na: de vogel vangt de worm!",k:[kies([["Wat eet een vogel?","🪱 worm*","🌳 boom","🪨 steen"],["Wat eet een konijn?","🥕 wortel*","🐟 vis","🧀 kaas"],["Wat eet een kat?","🐁 muis*","🌸 bloem","🍂 blad"],["Wat eet een rups?","🍃 blad*","🐟 vis","🥚 ei"],["Wat eet een eekhoorn?","🌰 noot*","🐞 kever","🧦 sok"]]),rij("Wie eet wie?",["🍃 blad","🐛 rups","🐦 vogel","🐈 kat"],{n:4,r:1})]}
},
x4:{weer:WARM,groen:LEEFT,afval:AFVALV,
  _:[sort("Insect of geen insect?","🐝 insect","🚫 geen insect",["🐝 bij","🐞 lieveheersbeestje","🦋 vlinder","🐜 mier","🪰 vlieg","🕷️ spin!","🐌 slak!","🪱 worm!","🐦 vogel!","🐸 kikker!"]),
     rij("Van eitje tot vlinder.",["🥚 eitje","🐛 rups","🟤 pop","🦋 vlinder"],{n:4,r:1}),
     mem([["🐝","🌸"],["🐦","🪱"],["🐇","🥕"],["🐿️","🌰"],["🐈","🐁"],["🐸","🪰"]],{q:"Wie eet wat? Zoek de paren."}),
     sort("Plant of dier?","🌱 plant","🐾 dier",["🌳 boom","🌸 bloem","🌻 zonnebloem","🌵 cactus","🌿 varen","🐝 bij!","🐦 vogel!","🐌 slak!","🐸 kikker!","🦔 egel!"]),
     rij("Het jaar rond.",["🌷 lente","☀️ zomer","🍂 herfst","⛄ winter"],{n:4,r:1}),
     vang("Vang alles wat kan vliegen!",["🐝 bij","🦋 vlinder","🐦 vogel","🪰 vlieg"],["🐌 slak","🪱 worm","🦔 egel","🐸 kikker"])]},
x5:{_:[rij("De voedselketen: wie wordt door wie gegeten?",["🍃 blad","🐛 rups","🐦 mees","🦅 sperwer"],{n:4,r:1}),
     sort("Heeft het een ruggengraat?","🦴 wel","🐌 niet",["🐦 vogel","🐸 kikker","🐟 vis","🦔 egel","🐈 kat","🐝 bij!","🐌 slak!","🪱 worm!","🕷️ spin!","🦋 vlinder!"]),
     mem([["🐸 kikker","amfibie"],["🐦 merel","vogel"],["🐝 bij","insect"],["🦔 egel","zoogdier"],["🐟 baars","vis"],["🕷️ spin","spinachtige"]],{q:"Zoek het dier en de groep."}),
     sort("Vergaat het snel, of blijft het heel lang liggen?","🍂 vergaat snel","🥫 blijft lang",["🍎 klokhuis","🍂 blad","🍌 schil","📰 krant","🥤 plastic beker!","🥫 blik!","🍾 glas!","🧃 drinkpakje!"]),
     rij("De kringloop van water.",["🌊 zee","☁️ wolk","🌧️ regen","🏞️ rivier"],{n:4,r:1}),
     vang("Vang alle bestuivers!",["🐝 bij","🦋 vlinder","🐝 hommel","🪰 zweefvlieg"],["🕷️ spin","🐌 slak","🪱 worm","🦔 egel"])]}
};

/* ================= TAAL – De Letterdief ================= */
var TEGENM=mem([["☀️ dag","🌙 nacht"],["🔥 warm","🧊 koud"],["🐘 groot","🐁 klein"],["😀 blij","😢 verdrietig"],["🚀 snel","🐌 langzaam"],["⬆️ omhoog","⬇️ omlaag"]],{q:"Zoek het tegenovergestelde."});
var VERKLEIN=kies([["Hoe zeg je een kleine boom?","boompje*","boomje","boometje"],["Een kleine kat?","katje*","kattje","katpje"],["Een klein huis?","huisje*","huizje","huistje"],["Een kleine bal?","balletje*","balje","baltje"],["Een kleine bloem?","bloemetje*","bloemje","bloemtje"],["Een kleine ring?","ringetje*","ringje","rinkje"]]);
var WERKW=vang("Vang alle werkwoorden: dingen die je kunt doen!",["lopen","eten","slapen","rennen","lezen","zwemmen"],["tafel","boom","rood","groot","huis","snel"]);
var ALFA=rij("Zet op alfabet.",["appel","beer","citroen","deur","egel","fiets","gras","huis"],{loose:1});
var tl={
open:"De Letterdief heeft letters gestolen! Op elke plek halen jullie er eentje terug. Doen jullie mee?",
reveal:"Gelukt! De Letterdief geeft alle letters terug. Jullie zijn echte woordspeurders!",
st:{
bord:{d:"Zoek een bord met letters. Wijs een letter aan die je kent.",k:[vang("Vang alle letters!",["a","k","s","m","o"],["1","5","⭐","🐱","3"]),LETTERS],3:[BOUW3,vang("Vang de woorden met aa!",["maan","kaas","raam","haas","jaar"],["man","kas","ram","bos","vis"])]},
klap:{d:"Klap je naam in stukjes. Hoeveel klappen?",k:[KLAP,sort("Eén klap of meer klappen?","👏 één klap","👏👏 meer",["🐟 vis","🌳 boom","🐈 kat","🚌 bus","🧦 sok","🐘 olifant!","🍌 banaan!","🐊 krokodil!","🦋 vlinder!","🍅 tomaat!"])]},
rijm:{d:"Bedenk een woord dat rijmt op boom.",k:[RIJMK,RIJMM]},
samen:{d:"Plak twee woorden aan elkaar: voet en bal!",k:[kies([["Voet en bal. Dat is samen…","⚽ voetbal*","🚲 fiets","🍎 appel"],["Tanden en borstel. Dat is samen…","🪥 tandenborstel*","🧼 zeep","🧦 sok"],["Zon en bloem. Dat is samen…","🌻 zonnebloem*","🌷 tulp","🌳 boom"],["Sneeuw en pop. Dat is samen…","⛄ sneeuwpop*","🧸 beer","☂️ paraplu"],["Brand en weer. Dat is samen…","🚒 brandweer*","🚓 politie","🚑 ambulance"]]),mem([["🧦","👟"],["🔑","🚪"],["☔","🌧️"],["🪥","🦷"],["✏️","📄"],["🥄","🥣"]],{q:"Wat hoort bij elkaar?"})]},
tegen:{d:"Doe het na: groot en klein. Hoog en laag!",k:[kies([["Wat is groot?","🐘 olifant*","🐁 muis"],["Wat is warm?","☀️ zon*","⛄ sneeuwpop"],["Wat is snel?","🚀 raket*","🐌 slak"],["Wat is zwaar?","🪨 steen*","🪶 veer"],["Wat is nat?","🌧️ regen*","🏜️ woestijn"],["Wat is hoog?","🏔️ berg*","🕳️ kuil"]]),TEGENM]},
soort:{d:"Doe na wat je ziet: springen, zwaaien, klappen!",k:[kies([["Wie rent?","🏃 rennen*","😴 slapen","🏊 zwemmen"],["Wie zwemt?","🏊 zwemmen*","🚴 fietsen","💃 dansen"],["Wie fietst?","🚴 fietsen*","🏃 rennen","😴 slapen"],["Wie danst?","💃 dansen*","🏊 zwemmen","🚴 fietsen"],["Wie slaapt?","😴 slapen*","💃 dansen","🏃 rennen"]]),sort("Dier of ding?","🐾 dier","📦 ding",["🐈 kat","🐕 hond","🐟 vis","🐦 vogel","🐄 koe","🪑 stoel!","🚗 auto!","📕 boek!","⚽ bal!","🥄 lepel!"])],3:[sort("Kun je het doen? Of is het een ding?","🏃 doen","📦 ding",["rennen","lopen","eten","slapen","lezen","stoel!","boek!","bal!","tas!","jas!"]),BOUW3]},
spel:{d:"Schrijf met je vinger een letter in de lucht.",k:[kies([["Welke is dezelfde? a","a*","o","e"],["Welke is dezelfde? b","b*","d","p"],["Welke is dezelfde? m","m*","n","w"],["Welke is dezelfde? s","s*","z","c"],["Welke is dezelfde? k","k*","h","t"]]),mem([["a"],["k"],["s"],["m"],["o"],["r"]],{q:"Zoek twee dezelfde letters."})],3:[BOUW3,SPEL3]},
abc:{d:"Zing samen het abc-lied!",k:[rij("Wat komt eerst in het abc?",["a","b","c","d","e","f"],{n:3}),vang("Vang de a, de b en de c!",["a","b","c"],["x","s","m","o","k"])],3:[rij("Zet de letters op abc-volgorde.",["a","b","c","d","e","f","g","h","i","j","k","l","m"],{loose:1}),kies([["Welke letter komt na de b?","c*","a","e"],["Welke letter komt na de e?","f*","d","h"],["Welke letter komt voor de d?","c*","e","b"],["Welke letter komt na de k?","l*","j","m"],["Welke letter komt voor de b?","a*","c","d"]])]},
teken:{d:"Roep heel blij: hoera! En vraag: wie ben jij?",k:[kies([["Wie is blij?","😀*","😢","😠"],["Wie is boos?","😠*","😀","😴"],["Wie is verdrietig?","😢*","😀","😮"],["Wie schrikt?","😮*","😴","😀"],["Wie is moe?","😴*","😠","😀"]]),pat(["❗","❓","⭐"])],3:[kies([["Wat hoort erachter? Hoe heet jij","?*","!","."],["Wat hoort erachter? Kijk uit","!*","?",","],["Wat hoort erachter? Ik loop naar school","punt .*","?","!"],["Wat hoort erachter? Waar is de kat","?*",".","!"],["Wat hoort erachter? Hoera, ik ben jarig","!*","?",","]]),SPEL3]},
zin:{d:"Maak samen een zin over wat je ziet.",k:[kies([["De kat drinkt…","🥛 melk*","🪨 een steen","👟 een schoen"],["Ik slaap in mijn…","🛏️ bed*","🚗 auto","🍽️ bord"],["De vogel zit in de…","🌳 boom*","🥣 soep","🧦 sok"],["Ik eet een…","🍎 appel*","🪑 stoel","📕 boek"],["Het regent. Ik pak mijn…","☂️ paraplu*","🕶️ zonnebril","🍦 ijsje"]]),rij("Zet het verhaal op volgorde.",["🥚","🐣","🐥","🐔"],{n:4,r:1})],3:[rij("Maak de zin. Tik de woorden op volgorde.",["ik","zie","een","rode","bal"],{n:5,r:1}),rij("Maak de zin. Tik de woorden op volgorde.",["de","kat","zit","op","een","mat"],{n:6,r:1})]},
verklein:{d:"Maak het klein: boom wordt boompje!",k:[sort("Groot of klein?","🐘 groot","🐁 klein",["🐘 olifant","🦒 giraf","🐄 koe","🚌 bus","🏠 huis","🐁 muis!","🐜 mier!","🐞 kever!","🔑 sleutel!","🍒 kers!"]),mem([["🐔","🐥"],["🐕","🐶"],["🐈","🐱"],["🐖","🐷"],["🐄","🐮"],["🐇","🐰"]],{q:"Zoek de mama en het kindje."})],3:[VERKLEIN,BOUW3]},
spreek:{d:"Kijk boos. Kijk blij. Kijk verbaasd!",k:[kies([["Hij krijgt een cadeau. Hoe voelt hij zich?","😀 blij*","😢 verdrietig","😠 boos"],["Zijn ijsje valt. Hoe voelt hij zich?","😢 verdrietig*","😀 blij","😴 moe"],["Iemand pakt zijn bal af. Hoe voelt hij zich?","😠 boos*","😀 blij","😴 moe"],["Het is al heel laat. Hoe voelt hij zich?","😴 moe*","😠 boos","😀 blij"],["Boe! Iemand laat hem schrikken.","😮 geschrokken*","😴 moe","😀 blij"]]),TEGENM]},
leen:{d:"Zeg hallo in een andere taal!",k:[kies([["Wat is een dier?","🐕*","🚗","🍎"],["Wat kun je eten?","🍌*","👟","🔑"],["Waar kun je in rijden?","🚗*","🐟","🌳"],["Wat doe je aan je voet?","👟*","🧢","🧤"],["Waarmee kun je tekenen?","✏️*","🥄","🔑"]]),sort("Eten of speelgoed?","🍎 eten","🧸 speelgoed",["🍌 banaan","🍞 brood","🧀 kaas","🥕 wortel","🍇 druiven","⚽ bal!","🪁 vlieger!","🧩 puzzel!","🚂 trein!","🪀 jojo!"])]},
brief:{d:"Teken met je vinger een brief in de lucht. Voor wie is hij?",k:[rij("De brief gaat op reis.",["✏️ schrijven","✉️ in de envelop","📮 in de brievenbus","🏠 bezorgd"],{n:4,r:1}),vang("Vang alle brieven!",["✉️","📮","💌"],["⚽","🍎","🧦","🔑"])]}
},
x4:{abc:ALFA,spel:EIIJ,verklein:VERKLEIN,soort:WERKW,tegen:mem([["groot","klein"],["hoog","laag"],["dik","dun"],["nat","droog"],["vroeg","laat"],["open","dicht"]],{q:"Zoek het tegenovergestelde."}),zin:rij("Maak de zin. Tik de woorden op volgorde.",["de","hond","rent","door","het","park"],{n:6,r:1}),rijm:mem([["boom","droom"],["huis","muis"],["zee","thee"],["bank","plank"],["nacht","zacht"],["trein","klein"]],{q:"Zoek twee woorden die rijmen."}),
  _:[bouw(["🌳 boom","🐟 vis","🏠 huis","🚲 fiets","🧀 kaas","🍞 brood","🪑 stoel","🚪 deur","🐁 muis","🐍 slang"]),WERKW,DEHET,EIIJ,ALFA]},
x5:{abc:rij("Zet op alfabet. Let op de tweede letter!",["bal","beer","bijl","boek","brood","bus"],{loose:1}),
  _:[sort("Ding of doen? Zelfstandig naamwoord of werkwoord?","📦 ding","🏃 doen",["tafel","fiets","school","regen","vriend","fietsen!","schrijven!","regenen!","dromen!","bouwen!"]),DT,
     vang("Vang alle bijvoeglijke naamwoorden: ze zeggen hoe iets is!",["groot","rode","mooie","snelle","oud","zachte"],["lopen","tafel","fiets","eten","boom","zwemt"]),
     mem([["blij","vrolijk"],["boos","kwaad"],["snel","vlug"],["mooi","prachtig"],["bang","angstig"],["moe","vermoeid"]],{q:"Zoek woorden die hetzelfde betekenen."}),
     kies([["Eén boek, twee…","boeken*","boeks","boekken"],["Eén kind, twee…","kinderen*","kinden","kinds"],["Eén stad, twee…","steden*","stadden","staden"],["Eén ei, twee…","eieren*","eien","eis"],["Eén schip, twee…","schepen*","schippen","schips"]]),
     sort("au of ou?","au","ou",["bl__w","p__w","__to","kl__w","fl__w","k__d!","__d!","z__t!","h__t!","g__d!"])]}
};

/* ================= GESCHIEDENIS – De Tijdreizigers ================= */
var tr={
open:"De klok is weg! Nu loopt de tijd door elkaar. Gaan jullie mee op reis naar vroeger?",
reveal:"Tik, tak! De klok is terug en de tijd klopt weer. Jullie zijn echte tijdreizigers!",
st:{
jagers:{d:"Sluip als een jager door het gras!",k:[kies([["Waar woonden mensen heel lang geleden?","⛺ hut*","🏢 flat","🏰 kasteel"],["Waarmee maakten ze vuur?","🪨 stenen*","💡 lamp","📱 telefoon"],["Wat aten de jagers?","🐟 vis*","🍕 pizza","🍦 ijsje"],["Welk dier leefde toen?","🦣 mammoet*","🐈 kat","🐩 poedel"]]),VROEGER]},
romeinen:{d:"Marcheer als een Romeinse soldaat: links, rechts!",k:[kies([["Wat droeg een Romeinse soldaat?","🛡️ schild*","🎒 rugzak","🧢 pet"],["Waar reden de Romeinen op?","🐎 paard*","🚲 fiets","🚗 auto"],["Wat bouwden de Romeinen?","🛣️ wegen*","✈️ vliegtuigen","🚀 raketten"],["Wat had een soldaat op zijn hoofd?","⛑️ helm*","👑 kroon","🎩 hoed"]]),tel("🏛️","tempels",5)]},
ridders:{d:"Buig als een ridder voor de koning!",k:[kies([["Waar woont een ridder?","🏰 kasteel*","⛺ tent","🏢 flat"],["Wat draagt de koning?","👑 kroon*","🧢 pet","⛑️ helm"],["Waar rijdt een ridder op?","🐎 paard*","🚲 fiets","🛴 step"],["Wat heeft een ridder bij zich?","🛡️ schild*","📱 telefoon","🎒 rugzak"]]),mem([["🏰 kasteel"],["⚔️ zwaarden"],["🛡️ schild"],["👑 kroon"],["🐎 paard"],["🐉 draak"]])]},
steden:{d:"Roep als een marktkoopman: verse appels!",k:[sort("Koop je het op de markt?","🧺 op de markt","🚫 niet",["🍎 appel","🧀 kaas","🐟 vis","🍞 brood","🥕 wortel","🚗 auto!","📺 tv!","🏠 huis!","🚀 raket!","🌙 maan!"]),tel("🏠","huizen",6)]},
ontdekkers:{d:"Kijk door je verrekijker. Land in zicht!",k:[kies([["Waarmee gingen ontdekkers op reis?","⛵ zeilschip*","✈️ vliegtuig","🚗 auto"],["Wat helpt je de weg te vinden?","🧭 kompas*","🥄 lepel","🧦 sok"],["Welke is een kaart?","🗺️ kaart*","📕 boek","📺 tv"],["Wat blaast een zeilschip vooruit?","💨 wind*","🔥 vuur","🧱 steen"]]),rij("De reis van de ontdekker.",["🏠 thuis","⛵ schip","🌊 zee","🏝️ eiland"],{n:4,r:1})]},
regenten:{d:"Draai als een molen met je armen!",k:[tel("⛵","schepen",5),pat(["⛵","🌷","🧀"])]},
pruiken:{d:"Loop heel deftig, met je neus in de lucht!",k:[kies([["Wat droegen deftige mensen op hun hoofd?","🎩 hoed*","⛑️ helm","🎧 koptelefoon"],["Waarmee schreven ze?","🪶 veer*","⌨️ toetsenbord","📱 telefoon"],["Wat gaf licht in huis?","🕯️ kaars*","💡 lamp","🔦 zaklamp"],["Waarmee reisden ze?","🐎 paard*","🚆 trein","✈️ vliegtuig"]]),sort("Van vroeger of van nu?","🕯️ vroeger","💡 nu",["🕯️ kaars","🪶 ganzenveer","🐎 paard","⛵ zeilschip","👑 kroon","💡 lamp!","⌨️ toetsenbord!","🚆 trein!","✈️ vliegtuig!","📱 telefoon!"])]},
stoom:{d:"Doe de stoomtrein na: tsjoeke-tsjoek!",k:[vang("Vang alle treinen!",["🚂","🚃","🚆"],["🐎","⛵","🚗","✈️"]),rij("Van langzaam naar snel.",["🚶 lopen","🐎 paard","🚂 trein","✈️ vliegtuig","🚀 raket"],{loose:1})]},
oorlogen:{d:"Geef elkaar een hand. Vrede!",k:[kies([["🕊️ Wat betekent de duif?","🤝 vrede*","😠 ruzie","😴 slapen"],["Wat doe je na een ruzie?","🤝 goedmaken*","😠 boos blijven","🏃 wegrennen"],["Hoe help je iemand die verdrietig is?","🤗 troosten*","😂 uitlachen","🙈 wegkijken"],["Wat is samen spelen?","🤝 delen*","😠 afpakken","🙈 wegkijken"]],{lab:true}),mem([["🕊️ duif"],["🤝 hand"],["❤️ hart"],["🌍 wereld"],["🌷 tulp"],["🎈 ballon"]])]},
tv:{d:"Speel dat je op tv bent. Zwaai naar de camera!",k:[sort("Van opa en oma, of van nu?","📻 vroeger","📱 nu",["📻 radio","☎️ draaitelefoon","📼 videoband","📠 fax","🎞️ filmrol","📱 mobiel!","💻 laptop!","🎮 spelcomputer!","🎧 koptelefoon!","⌚ slim horloge!"]),rij("Van oud naar nieuw.",["📻 radio","📺 tv","💻 computer","📱 mobiel"],{n:4,r:1})]},
nu:{d:"Wat is jouw lievelingsspeelgoed? Vertel het elkaar.",k:[kies([["Wat gebruik je om te bellen?","📱 telefoon*","📕 boek","🥄 lepel"],["Waarmee ga je naar school?","🚲 fiets*","🚀 raket","⛵ zeilboot"],["Waar kijk je filmpjes op?","📺 scherm*","📕 boek","🪨 steen"],["Wat is van nu?","💻 laptop*","🏹 pijl en boog","🛡️ schild"]]),mem([["📱 telefoon"],["🚲 fiets"],["💻 laptop"],["🎮 spelcomputer"],["🚗 auto"],["✈️ vliegtuig"]])]},
toekomst:{d:"Loop als een robot!",k:[vang("Vang alle robots en raketten!",["🤖","🚀","🛸"],["🐎","🏰","⛵","🕯️"]),pat(["🤖","🚀","⭐"])]}
},
x4:{_:[rij("Van vroeger naar nu.",["🏹 jagers","🏛️ Romeinen","🏰 ridders","⛵ ontdekkers","🚂 stoomtrein","📺 televisie","📱 nu"],{loose:1}),VROEGER,
     mem([["🏰 kasteel","⚔️ ridder"],["⛵ schip","🧭 kompas"],["🚂 trein","💨 stoom"],["🏛️ tempel","🛡️ Romein"],["🏹 boog","🦣 mammoet"],["📺 tv","📻 radio"]],{q:"Wat hoort bij elkaar?"}),
     rij("Van langzaam naar snel.",["🚶 lopen","🐎 paard","🚂 trein","✈️ vliegtuig","🚀 raket"],{n:5,r:1}),
     kies([["Wat gaf licht voordat er lampen waren?","🕯️ kaars*","💡 lamp","📱 telefoon"],["Waarmee schreef je voordat er pennen waren?","🪶 ganzenveer*","⌨️ toetsenbord","🖊️ balpen"],["Hoe reisde je voordat er auto's waren?","🐎 paard*","🚗 auto","✈️ vliegtuig"],["Waar woonde een ridder?","🏰 kasteel*","🏢 flat","⛺ tent"],["Wat vond je weg op zee?","🧭 kompas*","📱 telefoon","🔦 zaklamp"]])]},
x5:{_:[rij("Zet de tijdvakken op volgorde: het oudste eerst.",["jagers en boeren","Grieken en Romeinen","monniken en ridders","steden en staten","ontdekkers en hervormers","regenten en vorsten","pruiken en revoluties","burgers en stoommachines","wereldoorlogen","televisie en computer"],{loose:1}),
     mem([["🏹","jagers en boeren"],["🏛️","Grieken en Romeinen"],["🏰","monniken en ridders"],["🧭","ontdekkers"],["🚂","stoom-machines"],["📺","televisie"]],{q:"Zoek het tijdvak bij het plaatje."}),
     rij("Zet de jaartallen op volgorde.",["50 v.Chr.","800","1300","1600","1800","1945","2000"],{loose:1}),
     sort("Vóór of na het jaar 1500?","⬅️ vóór 1500","➡️ na 1500",["🏰 ridders","🏛️ Romeinen","🏹 jagers","⚔️ Karel de Grote","⛪ kloosters","🚂 stoomtrein!","📺 televisie!","🎨 Rembrandt!","💡 gloeilamp!","✈️ vliegtuig!"]),
     vang("Vang de uitvindingen van na 1900!",["📺 tv","💻 computer","📱 mobiel","🚀 raket","✈️ vliegtuig"],["🏹 boog","⛵ zeilschip","🕯️ kaars","🛡️ schild","🪶 ganzenveer"])]}
};

/* ================= ENGELS – Charlie is zijn hond kwijt (de spelletjes zijn in het Engels) ================= */
var ECOL=[["🔴 red"],["🔵 blue"],["🟢 green"],["🟡 yellow"],["🟣 purple"],["🟠 orange"]],EANI=[["🐕 dog"],["🐈 cat"],["🐦 bird"],["🐟 fish"],["🐎 horse"],["🐄 cow"]];
var en={
open:"Charlie is zijn hond Biscuit kwijt! Charlie praat Engels. Helpen jullie hem zoeken, in het Engels?",
reveal:"Woef! Daar is Biscuit! Charlie zegt: thank you! Jullie zijn echte English detectives!",
st:{
colours:{d:"Zoek iets roods. Zeg: red!",k:[E(kies([["Touch red!","🔴 red*","🔵 blue","🟢 green"],["Touch blue!","🔵 blue*","🟡 yellow","🔴 red"],["Touch green!","🟢 green*","🟠 orange","🔵 blue"],["Touch yellow!","🟡 yellow*","🟣 purple","🟢 green"],["Touch orange!","🟠 orange*","🔴 red","🟡 yellow"]])),E(mem(ECOL))]},
numbers:{d:"Tel samen in het Engels: one, two, three!",k:[E(tel("🐶","dogs",5,{q:"How many dogs?"})),E(rijN(1,5,{q:"One, two, three! Tap the numbers."}))],3:[E(tel("🐶","dogs",10,{q:"How many dogs?"})),E(mem([["1","one"],["2","two"],["3","three"],["4","four"],["5","five"],["6","six"]]))]},
animals:{d:"Doe een dier na. Hoe heet het in het Engels?",k:[E(kies([["Where is the dog?","🐕 dog*","🐈 cat","🐦 bird"],["Where is the cat?","🐈 cat*","🐟 fish","🐕 dog"],["Where is the bird?","🐦 bird*","🐎 horse","🐈 cat"],["Where is the fish?","🐟 fish*","🐄 cow","🐦 bird"],["Where is the horse?","🐎 horse*","🐕 dog","🐖 pig"]])),E(mem(EANI))]},
where:{d:"Hand op je hoofd: on. Hand onder je voet: under!",k:[E(kies([["Touch big!","🐘 big*","🐁 small"],["Touch small!","🐁 small*","🐘 big"],["Touch up!","⬆️ up*","⬇️ down"],["Touch down!","⬇️ down*","⬆️ up"]])),E(vang("Catch the dogs!",["🐕","🐶"],["🐈","🐦","🐟"]))]},
directions:{d:"Wijs naar links: left. En naar rechts: right!",k:[E(kies([["Touch left!","⬅️ left*","➡️ right"],["Touch right!","➡️ right*","⬅️ left"],["Touch up!","⬆️ up*","⬇️ down"],["Touch down!","⬇️ down*","⬆️ up"]],{keep:1})),E(pat(["⬅️","➡️","⬆️"]))]},
time:{d:"Tel de klok mee: one o'clock, two o'clock!",k:[E(sort("Day or night?","☀️ day","🌙 night",["🌞 sun","🏫 school","⚽ football","🚲 bike","🍽️ lunch","🌙 moon!","⭐ star!","😴 sleep!","🛏️ bed!","🦉 owl!"])),E(rijN(1,6,{q:"Tap the numbers. Smallest first."}))]},
food:{d:"Wrijf over je buik en zeg: yummy!",k:[E(kies([["Where is the apple?","🍎 apple*","🍌 banana","🍞 bread"],["Where is the banana?","🍌 banana*","🧀 cheese","🍎 apple"],["Where is the milk?","🥛 milk*","💧 water","🍞 bread"],["Where is the bread?","🍞 bread*","🥚 egg","🧀 cheese"],["Where is the egg?","🥚 egg*","🍎 apple","🥛 milk"]])),E(mem([["🍎 apple"],["🍌 banana"],["🍞 bread"],["🧀 cheese"],["🥛 milk"],["🥚 egg"]]))]},
weather:{d:"Kijk omhoog. Sun of rain?",k:[E(kies([["Touch the sun!","☀️ sun*","🌧️ rain","❄️ snow"],["Touch the rain!","🌧️ rain*","☀️ sun","💨 wind"],["Touch the snow!","❄️ snow*","☁️ cloud","☀️ sun"],["Touch the cloud!","☁️ cloud*","🌧️ rain","❄️ snow"]])),E(sort("Hot or cold?","☀️ hot","❄️ cold",["🍦 ice cream","🏖️ beach","🔥 fire","🕶️ sunglasses","🌵 desert","⛄ snowman!","🧊 ice!","🧤 gloves!","🧣 scarf!","🐧 penguin!"]))]},
body:{d:"Simon says: touch your nose!",k:[E(kies([["Touch the nose!","👃 nose*","👂 ear","👁️ eye"],["Touch the ear!","👂 ear*","👄 mouth","👃 nose"],["Touch the eye!","👁️ eye*","✋ hand","👂 ear"],["Touch the hand!","✋ hand*","🦶 foot","👄 mouth"],["Touch the foot!","🦶 foot*","✋ hand","👁️ eye"]])),E(mem([["👃 nose"],["👂 ear"],["👁️ eye"],["✋ hand"],["🦶 foot"],["👄 mouth"]]))]},
clothes:{d:"Wijs je schoenen aan: shoes!",k:[E(kies([["Where are the shoes?","👟 shoes*","🧦 socks","🧢 cap"],["Where is the T-shirt?","👕 T-shirt*","👖 jeans","🧥 jacket"],["Where are the socks?","🧦 socks*","👟 shoes","🧤 gloves"],["Where is the jacket?","🧥 jacket*","👕 T-shirt","👗 dress"],["Where is the cap?","🧢 cap*","🧣 scarf","👖 jeans"]])),E(mem([["👟 shoes"],["🧦 socks"],["👕 T-shirt"],["🧥 jacket"],["🧢 cap"],["👗 dress"]]))]},
questions:{d:"Vraag aan elkaar: what's your name?",k:[E(kies([["🐕 Is this a dog?","👍 yes*","👎 no"],["🐟 Is this a cat?","👎 no*","👍 yes"],["🍎 Is this an apple?","👍 yes*","👎 no"],["🚗 Is this a bird?","👎 no*","👍 yes"],["🍌 Is this a banana?","👍 yes*","👎 no"]],{lab:true})),E(vang("Catch the apples!",["🍎","🍏"],["🍌","🍞","🧀"]))]},
family:{d:"Wie hoort er bij jouw familie? Zeg: mum, dad!",k:[E(kies([["Where is the baby?","👶 baby*","👵 grandma","👨 dad"],["Where is mum?","👩 mum*","👨 dad","👶 baby"],["Where is dad?","👨 dad*","👧 girl","👩 mum"],["Where is grandma?","👵 grandma*","👦 boy","👶 baby"],["Where is the boy?","👦 boy*","👧 girl","👴 grandpa"]])),E(mem([["👩 mum"],["👨 dad"],["👶 baby"],["👵 grandma"],["👴 grandpa"],["👧 girl"]]))]},
school:{d:"Pak iets uit je tas en zeg hoe het heet.",k:[E(kies([["Where is the book?","📕 book*","✏️ pencil","🎒 bag"],["Where is the pencil?","✏️ pencil*","📕 book","🪑 chair"],["Where is the bag?","🎒 bag*","✂️ scissors","📕 book"],["Where is the chair?","🪑 chair*","🚪 door","✏️ pencil"],["Where is the door?","🚪 door*","🪑 chair","🎒 bag"]])),E(mem([["📕 book"],["✏️ pencil"],["🎒 bag"],["🪑 chair"],["🚪 door"],["✂️ scissors"]]))]},
greetings:{d:"Zwaai en roep: hello! En: goodbye!",k:[E(kies([["Who says hello?","👋 hello*","😴 good night"],["It is night. Good night!","😴 good night*","👋 hello"],["Who is happy?","😀 happy*","😢 sad"],["Who is sad?","😢 sad*","😀 happy"]],{lab:true})),E(pat(["👋","😀","❤️"]))]}
},
x4:{colours:E(mem([["🔴","red"],["🔵","blue"],["🟢","green"],["🟡","yellow"],["🟣","purple"],["🟠","orange"]])),numbers:E(mem([["1","one"],["2","two"],["3","three"],["4","four"],["5","five"],["6","six"]])),animals:E(mem([["🐕","dog"],["🐈","cat"],["🐦","bird"],["🐟","fish"],["🐎","horse"],["🐄","cow"]])),
  _:[E(bouw(["🐕 dog","🐈 cat","☀️ sun","🚌 bus","🐖 pig","🎩 hat","🛏️ bed","🥚 egg"],{q:"Build the word."})),E(vang("Catch the animals!",["🐕 dog","🐈 cat","🐦 bird","🐟 fish"],["🍎 apple","🚗 car","📕 book","👟 shoe"])),
     E(sort("Food or animal?","🍎 food","🐾 animal",["🍌 banana","🍞 bread","🧀 cheese","🥚 egg","🥛 milk","🐕 dog!","🐈 cat!","🐎 horse!","🐄 cow!","🐖 pig!"]))]},
x5:{_:[E(mem([["dog","hond"],["bird","vogel"],["window","raam"],["tree","boom"],["bike","fiets"],["shop","winkel"]],{q:"Find the English word and the Dutch word."})),
     E(bouw(["🍎 apple","🏫 school","🌳 tree","🚲 bike","🏠 house","💧 water","🧀 cheese","👟 shoe"],{q:"Build the word."})),
     E(kies([["The opposite of big is…","small*","tall","happy"],["The opposite of hot is…","cold*","warm","wet"],["The opposite of left is…","right*","up","back"],["The opposite of open is…","closed*","door","out"],["The opposite of happy is…","sad*","fun","mad"]])),
     E(sort("One or more?","1️⃣ one","➕ more",["dog","cat","book","tree","apple","dogs!","cats!","books!","trees!","apples!"])),
     E(vang("Catch the colours!",["red","blue","green","yellow","purple"],["dog","seven","apple","window","Monday"])),
     E(rij("Days of the week. Put them in order.",["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],{n:5})),
     E(rij("Small to big. Tap the numbers.",["one","two","three","four","five","six","seven","eight","nine","ten"],{loose:1}))]}
};

/* ================= AUTOMATISEREN – De Sommensprint (alleen kleuters en groep 3; daarboven blijven de drie rondes) ================= */
var SAMEN10=mem([["1","9"],["2","8"],["3","7"],["4","6"],["5","5"],["0","10"]],{q:"Zoek twee getallen die samen tien zijn."});
var vm={
open:"De fiets van meneer Tik zit op slot! Hij is de code kwijt. Op elke plek winnen jullie één getal.",
reveal:"Klik! Het slot is open. Meneer Tik kan weer fietsen. Dank jullie wel!",
st:{
splits:{d:"Steek samen tien vingers op!",k:[tel("🟡","rondjes",5),meer("🟡",5)],3:[som("splits",{of:[5,10]}),SAMEN10]},
dubbel:{d:"Spring twee keer. En nog twee keer!",k:[kies([["Waar zie je twee dezelfde?","🍎🍎*","🍎🍌","🍌🍐"],["Waar zie je twee dezelfde?","🐶🐶*","🐶🐱","🐱🐭"],["Waar zie je twee dezelfde?","⭐⭐*","⭐🌙","🌙☀️"],["Waar zie je twee dezelfde?","🚗🚗*","🚗🚲","🚲🚌"]]),tel("👟","schoenen",6,{grp:2})],3:[som("dubbel",{max:5}),som("helft",{max:5})]},
tien:{d:"Tel samen tot tien en klap bij elk getal.",k:[tel("⭐","sterren",10,{grp:5}),rijN(1,10)],3:[som("plus",{max:10}),rijN(1,20)]},
min:{d:"Doe één stap terug. En nog één!",k:[tel("🎈","ballonnen",5),meer("🎈",6,{less:true})],3:[som("min",{max:10}),som("voor",{max:19})]},
sprong:{d:"Spring als een kikker en tel: twee, vier, zes!",k:[pat(["🐸","🍃","💧"]),rijN(1,6)],3:[som("sprong",{of:2,max:8}),tel("🐸","kikkers",20,{grp:2})]},
tafela:{d:"Geef elkaar een high five. Hoeveel handen samen?",k:[tel("✋","handen",5),tel("👟","schoenen",6,{grp:2})],3:[som("sprong",{of:[2,5,10],max:6}),som("dubbel",{max:10})]},
tafelb:{d:"Spring drie keer en tel hardop!",k:[tel("🍒","kersen",6),pat(["🍒","🍋","🍇"])],3:[som("sprong",{of:[2,5],max:8}),som("dubbel",{max:10})]},
deel:{d:"Deel eerlijk: iedereen evenveel!",k:[meer("🍕",6,{less:2}),tel("🍕","stukken",6)],3:[som("helft",{max:10}),som("min",{max:10})]},
nul:{d:"Tel af van tien naar nul. En dan: raket!",k:[rijN(1,5,{desc:true}),tel("🚀","raketten",5)],3:[rijN(0,10,{desc:true,n:5}),rij("Tel met tien tegelijk.",["10","20","30","40","50","60","70","80","90","100"],{n:4})]},
weet:{d:"Gooi een dobbelsteen in de lucht. Hoeveel gooi je?",k:[mem(DOBBEL,{q:"Zoek het cijfer en de stippen die erbij horen."}),kies([["Waar zie je vier?","⚃*","⚁","⚄"],["Waar zie je twee?","⚁*","⚂","⚅"],["Waar zie je vijf?","⚄*","⚃","⚀"],["Waar zie je drie?","⚂*","⚁","⚅"],["Waar zie je zes?","⚅*","⚃","⚄"]])],3:[mem([["5 + 5","10"],["2 + 2","4"],["3 + 3","6"],["4 + 4","8"],["1 + 1","2"],["10 + 10","20"]],{q:"Zoek de som en het antwoord."}),som("mix",{mix:[{t:"plus",max:10},{t:"dubbel",max:5}]})]},
woord:{d:"Zeg je naam. Met welke letter begint hij?",k:[BEGIN,RIJMM],3:[bouw(["🐄 koe","🌹 roos","🍐 peer","🦉 uil","🐟 vis","🧦 sok","🌙 maan","🐈 kat"]),SPEL3]},
buur:{d:"Ga op een rij staan. Wie staat er naast jou?",k:[som("na",{max:5,r:3}),rijN(1,8)],3:[som("na",{max:19}),som("voor",{max:19})]},
mix:{d:"Doe vijf sprongen en tel hardop!",k:[tel(["🍎","⭐","🐞"],"dingen",8,{grp:5}),meer("🍓",7,{less:2})],3:[som("mix",{mix:[{t:"plus",max:10},{t:"min",max:10},{t:"dubbel",max:5}]}),SAMEN10]}
}};

/* ================= MIX – De verdwenen schoolklok (per soort zaak: kijk, taal, verkeer, plek, foto) ================= */
var KLOKP=[klok(60),pat(["🕐","⭐","🌙"])];
var kl={
open:"De schoolklok is weg! Op elke plek vinden jullie een letter of een cijfer. Zoeken jullie mee?",
reveal:"Ding, dong! De klok hangt weer in de hal. Goed gedaan, speurders!",
st:{
kijk:{d:"Kijk goed om je heen. Tel iets wat je ziet!",k:[tel("🪟","ramen",5),meer("🏠",5),pat(["💡","🌳","🏠"]),rijN(1,6),klok(60),VORM],3:[tel("🪟","ramen",15,{grp:5}),som("plus",{max:10}),klok(60),rijN(1,20),som("dubbel",{max:5}),ROND]},
taal:{d:"Zoek letters om je heen. Wijs er één aan!",k:[LETTERS,RIJMK,KLAP,RIJMM,BEGIN],3:[BOUW3,SPEL3,RIJMM,KLAP]},
verkeer:{d:"Sta stil bij de stoeprand. Kijk links, rechts en nog eens links.",k:[VERKEER,OPWEG,vang("Vang alle fietsen!",["🚲"],["🚗","🚌","🛴","🚚"]),pat(["🔴","🟡","🟢"]),mem([["🚗 auto"],["🚲 fiets"],["🚌 bus"],["🚓 politie"],["🚑 ambulance"],["🚒 brandweer"]])]},
plek:{d:"Kijk goed naar deze plek. Wat zie je allemaal?",k:[LEEFT,tel("🌳","bomen",5),WARM,klok(60),KLEIN,mem([["🌳 boom"],["🏠 huis"],["🚲 fiets"],["🐦 vogel"],["⛪ kerk"],["🚌 bus"]])]},
foto:{d:"Maak samen een klok met je armen!",k:KLOKP}
},
pool:{k:KLOKP,"3":KLOKP},
x4:{_:[som("plus",{max:20}),klok(15,{pick:false}),EIIJ,DEHET,OPWEG,EVEN,som("tafel",{of:[2,5,10]})]},
x5:{_:[som("tafel",{of:[3,4,6,7,8]}),klok(5,{pick:false}),DT,som("deel",{of:[2,3,4,5]}),ALFA]}
};

MW.SpeelData.nl={rk:rk,nt:nt,tl:tl,tr:tr,en:en,vm:vm,kl:kl};
})();
