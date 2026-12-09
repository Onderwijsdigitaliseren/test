/* Robot Bliep en het verdwenen programma – MiniMystery Educatie (programmeren zonder computer, kleuters t/m groep 8). Teksten en codestations (NL).
   De opdrachtblokken zijn uit het geheugen van Bliep gevallen. Elk station geeft een blok met een regelnummer; finale: van klein naar groot (groep 7–8: binair).
   Elk station heeft een buiten- en een binnenopdracht. Zelfde motor als games/reken (zie claude/robotje.md). */
window.RB_DATA=(function(){
var Y=new Date().getFullYear();
var T={
  today:"Start de zaak van vandaag",extra:"Extra zaak",voice:"Voorlezen",voiceOn:"Voorlezen staat aan",voiceOff:"Voorlezen staat uit",
  start:"Open het codestation",next:"Verder ▸",back:"Terug",close:"Sluiten",cancel:"Annuleren",ok:"Controleer ▸",listen:"Voorlezen",
  loc:"Waar zijn jullie? De telefoon vraagt om je locatie.",pois:"Juf Noor zoekt codestations in de buurt…",nomap:"De kaartdienst is druk. We spelen op een getekende plattegrond.",
  noGps:"Deze telefoon heeft geen gps.",denied:"De locatie staat uit. Zet hem aan in de instellingen, of speel zonder kaart.",fail:"Dat lukte niet",
  corner:"Hoek",task:"Station {i} van {n}",clue:"Opdrachtblok {n} van {t}",
  near:"Volgend station op {d} m",warm:"Warm! Nog {d} m",hot:"Heet! Hier staat een station",radarAll:"Alle opdrachtblokken! Naar het programma.",
  here:"Hier is een codestation",look:"Open het station",walk:"Loop erheen",gps:"We staan er echt (gps twijfelt)",
  notebook:"Codeboek",nbK:"Opdrachtblokken",nbM:"Jullie metingen",nbNone:"Nog niets gevonden. Loop naar het eerste station.",
  menu:"Menu",mBack:"Terug naar de zaak",mHome:"Pauze, later verder",mWipe:"Deze zaak wissen",mLead:"Begeleidersblad",saved:"Opgeslagen. Je kunt later verdergaan.",
  wipe:"Wissen",wipeY:"Deze zaak wissen",wipeAll:"Alles wissen (ook het archief)",wipeQ:"Zaak wissen?",wipeT:"De voortgang is dan weg.",allQ:"Alles wissen?",allT:"Zaak, archief en instellingen worden gewist.",allY:"Ja, alles wissen",wiped:"Gewist",
  dH:"Zaakcode invullen",dT:"Met een zaakcode spelen meer telefoons dezelfde zaak: dezelfde plekken, dezelfde stations. Elke klas of groep krijgt zo één zaak voor alle teams.",dGo:"Zaak ophalen",dBad:"Die code kennen we niet. Codes beginnen met RB.",
  demoCase:"Proefronde · getekende stad",demoTip:"Tik op een plek op de kaart: jullie groepje loopt er vanzelf heen.",
  howH:"Hoe werkt het?",
  won:"Bliep doet het weer",dipBtn:"Diploma (A4)",dipH:"Diploma Programmeur",dipNote:"Printen of opslaan. Eén per team, of print er voor elk kind een.",leadBtn:"Begeleidersblad",home:"Naar het begin",dl:"Opslaan",shareBtn:"Delen",copied:"Gekopieerd",
  shareTxt:"Wij hebben Robot Bliep weer geprogrammeerd! Zaak {c} · {s} · {m} min. ",missed1:"Zonder hints: drie sterren.",
  pzT:"Overleg samen. Eén iemand typt.",wrong:"Nog niet goed. Kijk nog eens samen.",wrongHint:"Nog niet goed. Pak de hint, of kijk nog eens samen.",hintBtn:"💡 Hint",hintUsed:"Hint gebruikt",
  countGo:"Ingevuld ▸",photoGo:"📷 Maak de foto",photoAgain:"Nog een keer",photoOk:"Dit is hem! ▸",photoKeep:"De foto blijft op deze telefoon.",
  keyGet:"Een opdrachtblok:",tipH:"Codetip",
  finH:"Het programma van Bliep",finT:"Op elk opdrachtblok staat een regelnummer. Tik ze aan van klein naar groot. Klopt de volgorde, dan start Bliep weer op.",finT0:"Tik de blokken aan: eerst het kleinste nummer.",finBad:"Dat is niet het kleinste nummer dat overblijft. Begin opnieuw.",finHint:"Het kleinste nummer eerst. Staan er alleen enen en nullen? Dan is het binair: de plaatsen zijn van rechts naar links 1, 2, 4, 8 en 16 waard.",finHint0:"Het kleinste nummer eerst.",finNot:"Eerst alle stations doen. Nog {n} te gaan.",finOk:"Piep-piep! Programma geladen. Bliep doet het weer.",
  stripT:"Zaak {c}",keysBar:"Opdrachtblokken",
  gbH:"In het gebouw",gbT:"Kies de plekken in jullie school. De begeleider hangt op elke plek een kaartje met een code (printen via het begeleidersblad). Teams gaan naar de plek en typen de code.",gbNoCards:"Zonder kaartjes (teams drukken zelf op 'We zijn er')",gbGo:"Zaak starten",gbMin:"Kies minstens {n} plekken (of de plekken worden herhaald).",
  gbGoto:"Ga naar:",gbCode:"Typ de code van het kaartje op die plek",gbHere:"We zijn er ▸",gbBad:"Die code hoort niet bij deze plek. Kijk nog eens op het kaartje.",gbCards:"Plekkaartjes (ophangen)",gbCardT:"Codestation",
  leadH:"Begeleidersblad",leadT:"Alleen voor de begeleider. Dit blad hoort bij deze zaakcode: alle teams met deze code krijgen precies deze stations.",leadTeams:"Teamstand (zelf bijhouden)",leadTeam:"Team",leadDone:"Klaar om",leadPrint:"Printen",leadCode:"Zaakcode",
  lvl:["groep 4","groep 5–6","groep 7–8","kleuters","groep 3"],
  nw:{6:"zes",8:"acht",10:"tien"},
  clockQ:["Hoe laat is het op deze klok?","Hoe laat is het op deze klok? Typ als uu:mm, bijvoorbeeld 8:15.","Hoe laat is het op deze klok? Typ als uu:mm, bijvoorbeeld 8:35."],
  kv:{fp:["Fietsenstalling","Bushalte","Speeltuin","Schoolplein","Brug","Park","Kerk","Plein","Winkel","Brievenbus","Kiosk","Bankje"],
    all:"Alle opdrachtblokken! Naar het programma.",near:"Station op {d} m",cold:"Koud… loop een andere kant op",cool:"Lauw. Dichterbij komt-ie",warm:"Warm! Goed zo!",hot:"HEET! Kijk om je heen!",here:"Hier is een codestation",first:"Loop maar, het kompas wijst de weg",noDir:"Loop een stukje, dan weet het kompas de richting",
    map:"Plattegrond",kids:"Verhaalkaart",mapTip:"De echte plattegrond. Tik op Verhaalkaart voor de kindertekening.",goDemo:"We lopen (nep) naar {p}…",inSteps:"Nog {n} stappen",
    mNoMap:"Verder zonder kaart (zelfde zaak)",switched:"Verder zonder kaart. Dezelfde zaak, dezelfde stations.",virtOut:"Geen plattegrond van de buurt gevonden. Jullie lopen op de verhaalkaart: de pijl en warm/koud wijzen de weg.",
    noMapQ:"Geen locatie vandaag?",noMapT:"De telefoon geeft geen locatie door. Jullie kunnen dezelfde zaak zonder kaart spelen: de stations komen dan achter elkaar en jullie lopen zelf naar een nieuwe plek.",noMapGo:"Verder zonder kaart",
    inH:"Binnen: lopen op de plaats",inT:"Jullie lopen op de verhaalkaart. Loop op de plaats (of door de ruimte) met de telefoon in je hand; elke stap telt. Lukt dat niet, dan lopen de stappen vanzelf.",inSensor:"Echte stappen tellen",inTempo:"Stappen lopen vanzelf",inNoSensor:"Geen bewegingssensor gevonden. De stappen lopen nu vanzelf."}
};
var TYPES={kerk:"de kerk",hotel:"het hotel",bank:"de bank",apotheek:"de apotheek",cafe:"het café",bieb:"de bibliotheek",park:"het park",school:"de school",kunst:"het kunstwerk",tank:"het tankstation",winkel:"de winkel",halte:"de bushalte",post:"de brievenbus",bankje:"het bankje",hoek:"de hoek"};
var TIK="Meneer Tik",NOOR="Juf Noor",NUL="Robot Bliep";
var ROOMS=["De hal bij de ingang","De aula","De gymzaal","De bibliotheek of leeshoek","De trap","Bij de lerarenkamer","De keuken","Het schoolplein","Een kleuterlokaal","Een bovenbouwlokaal","Bij de directiekamer","De fietsenstalling","Het speellokaal","De kapstokken"];
var OPEN={
  school:"PIEP… piep… Robot Bliep staat stil midden op het plein. Zijn programma is weg: alle opdrachtblokken zijn uit zijn geheugen gevallen en de buurt in gerold. \"Zonder programma weet ik niet wat ik moet doen,\" zegt hij zacht. Een robot doet alleen wat je hem precies vertelt. Op {N} plekken staat een codestation. Daar leren jullie denken als een programmeur: stap voor stap, in de goede volgorde, en fouten verbeteren. Elk station geeft een opdrachtblok terug. Met alle blokken op volgorde, van klein naar groot, start Bliep weer op.",
  bso:"PIEP… piep… Robot Bliep staat stil. Zijn programma is weg! De opdrachtblokken zijn uit zijn geheugen gevallen. \"Wie programmeert mij opnieuw?\" Op {N} plekken staat een codestation. Daar denken jullie als een programmeur: stap voor stap. Elk station geeft een opdrachtblok terug. Alle blokken van klein naar groot: dan doet Bliep het weer."
};
var OPEN0={
  school:"Robot Bliep staat stil! Zijn programma is weg. Op {N} plekken staat een codestation. Daar spelen jullie robot en programmeur. Elk station geeft een blok terug. Alle blokken op volgorde: dan doet Bliep het weer.",
  bso:"Robot Bliep staat stil! Zijn programma is weg. Op {N} plekken staat een codestation. Elk station geeft een blok terug. Alle blokken op volgorde: dan doet Bliep het weer!"
};
var CLIFF=["Bliep slaat het blok op in zijn geheugen. Piep!","Goed gedacht, stap voor stap.","Weer een opdrachtblok. Bewaar het in het codeboek.","Daar, achter de paal, knippert nog een blok!","Zo denkt een echte programmeur.","De oogjes van Bliep gaan al een beetje branden. Verder!"];
var CLIFFLAST="Dat was het laatste codestation! Nu alle opdrachtblokken van klein naar groot.";
var REVEAL={
  school:"<p>Het laatste blok klikt op zijn plaats. De oogjes van Bliep springen aan. \"Piep-piep! Programma geladen.\"</p><p>Hij draait een rondje, zet drie stappen en maakt een buiging. \"Jullie hebben mij niet gerepareerd,\" zegt hij. \"Jullie hebben mij geprogrammeerd. Dat is veel knapper.\"</p><p>Juf Noor lacht. \"Stap voor stap. Zo doe je dat.\"</p>",
  bso:"<p>Het laatste blok klikt vast. \"Piep-piep! Programma geladen.\" Bliep doet een dansje!</p><p>\"Jullie zijn echte programmeurs!\"</p><p>Meneer Tik geeft de opdracht: \"Bliep, haal limonade.\" En dat doet hij.</p>"
};
var REVEAL0={
  school:"<p>Piep-piep! Bliep doet het weer.</p><p>\"Jullie hebben mij geprogrammeerd,\" zegt hij. \"Stap voor stap!\"</p><p>Juf Noor steekt haar duim op.</p>",
  bso:"<p>Piep-piep! Bliep doet het weer.</p><p>\"Jullie zijn echte programmeurs!\" roept hij.</p><p>Meneer Tik juicht!</p>"
};
var st=function(id,ico,dom,title,intro,out,inn,tip,lvl,more){return{id:id,ico:ico,dom:dom,title:title,intro:intro,act:{out:out,in:inn||out},tip:tip,lvl:lvl,more:more}};
var tx=function(q,a,hint){return{kind:"text",q:q,a:[].concat(a),hint:hint}};
var KEYS=[[2,3,5,6,8,9,11,12,14,15,17].map(function(n){return{s:"regel "+n,v:n}}),
 [10,20,35,40,55,60,75,80,95,110,125].map(function(n){return{s:"regel "+n,v:n}}),
 [["00011", 3], ["00101", 5], ["00110", 6], ["01001", 9], ["01010", 10], ["01100", 12], ["10001", 17], ["10010", 18], ["10100", 20], ["11000", 24], ["11011", 27], ["11110", 30]].map(function(a){return{s:a[0],v:a[1]}})];
var ch=function(q,a,hint,opts){return{kind:"choice",q:q,c:opts,a:a,hint:hint}};
var pics=function(q,a,hint,o1,o2){return{kind:"choice",q:q,c:[{e:o1[0],t:o1[1]},{e:o2[0],t:o2[1]}],a:a,hint:hint}};

var S=[
st("opdracht","🤖","opdrachten geven","Speel robot","PIEP! Robot Bliep is zijn programma kwijt: alle opdrachtblokken zijn uit zijn geheugen gevallen. Een robot doet precies wat je zegt, niet meer en niet minder. Kunnen jullie denken als een programmeur?",
 "Eén kind is de robot, een ander de programmeur. Stuur de robot naar een boom of paal met alleen deze opdrachten: stap vooruit, draai links, draai rechts. De robot doet niets uit zichzelf!","Eén kind is de robot, een ander de programmeur. Stuur de robot naar de deur met alleen deze opdrachten: stap vooruit, draai links, draai rechts. De robot doet niets uit zichzelf!",
 ["Een robot doet precies wat je zegt.","Een programma is een rij opdrachten die een computer stap voor stap uitvoert.","Een stappenplan dat altijd tot de oplossing leidt heet een algoritme. Een recept en een routebeschrijving zijn ook algoritmes."],
 [pics("Wat doet een robot?",0,"Hij denkt niet zelf na.",["📋","wat jij zegt"],["💭","wat hij zelf wil"]),
  ch("Wat is een programma?",1,"Stap voor stap.",["een soort robot","een rij opdrachten voor een computer","een beeldscherm"]),
  ch("Hoe heet een stappenplan dat altijd tot de oplossing leidt?",0,"Een recept is er ook een.",["een algoritme","een bug","een pixel"])],
 [[["Kan een robot zelf bedenken wat hij moet doen?",["nee, iemand programmeert hem","ja, altijd"],"Een mens schrijft het programma."]],[["Wie schrijft een programma?",["een programmeur","een postbode"],"Programmeren is opdrachten bedenken en opschrijven."]],[["Wat is ook een algoritme?",["een recept voor pannenkoeken","een foto van een pannenkoek"],"Een recept is een stappenplan."]]]),
st("volgorde","🔢","de goede volgorde","Eerst dit, dan dat","Bliep deed alles door elkaar: eerst zijn schoenen, dan zijn sokken. In een programma telt de volgorde.",
 "Speel 'jas aantrekken' in stappen. Eén kind zegt de stappen, de ander doet ze precies in die volgorde. Wat gebeurt er als je twee stappen omdraait?","Speel 'handen wassen' in stappen. Eén kind zegt de stappen, de ander doet ze precies in die volgorde. Wat gebeurt er als je twee stappen omdraait?",
 ["Eerst je sokken, dan je schoenen.","In een programma telt de volgorde. Draai je twee stappen om, dan gaat het mis.","Een computer voert opdrachten uit van boven naar beneden, één voor één. Dat heet een sequentie."],
 [pics("Wat doe je eerst aan?",0,"Anders past het niet.",["🧦","je sokken"],["👟","je schoenen"]),
  ch("Je maakt een boterham met kaas. Wat is de eerste stap?",0,"Zonder dit heb je niets om te beleggen.",["brood pakken","kaas erop leggen","opeten"]),
  ch("Een programma zegt: 1. loop 2 stappen, 2. draai om, 3. loop 2 stappen. Waar eindig je?",1,"Speel het na.",["2 stappen verder","op de plek waar je begon","4 stappen verder"])],
 [[["Wat doe je eerst?",["tandpasta op de borstel","poetsen"],"Anders poets je zonder tandpasta."]],[["Wat gebeurt er als je twee stappen omdraait?",["het kan misgaan","er verandert nooit iets"],"De volgorde telt."]],[["Hoe voert een computer een programma uit?",["stap voor stap, van boven naar beneden","alles tegelijk door elkaar"],"Dat heet een sequentie."]]]),
st("herhaling","🔁","herhalen","Nog een keer!","Een robot wordt nooit moe. Hij kan iets honderd keer doen zonder te mopperen. Programmeurs gebruiken dat slim.",
 "Voer dit programma uit: herhaal 4 keer: 2 stappen vooruit, kwartslag naar rechts. Welke vorm heb je gelopen?","Voer dit programma uit: herhaal 4 keer: 1 stap vooruit, kwartslag naar rechts. Welke vorm heb je gelopen?",
 ["Nog een keer, en nog een keer: dat is herhalen.","Met 'herhaal 4 keer' hoef je een opdracht maar één keer op te schrijven. Dat heet een lus.","Een lus maakt een programma korter en duidelijker. Vier keer vooruit-en-draai tekent een vierkant."],
 [pics("Wat is herhalen?",0,"Steeds hetzelfde.",["🔁","nog een keer doen"],["🛑","stoppen"]),
  tx("Herhaal 3 keer: klap 2 keer. Hoe vaak klap je in totaal?",["6"],"3 keer 2."),
  ch("Herhaal 4 keer: loop vooruit, draai een kwartslag. Welke vorm loop je?",0,"Vier gelijke zijden, vier hoeken.",["een vierkant","een driehoek","een cirkel"])],
 [[["Spring 3 keer. Hoe vaak spring je?",["3 keer","1 keer"],"Herhalen is tellen."]],[["Hoe heet een stukje programma dat zich herhaalt?",["een lus","een knoop"],"In het Engels: loop."]],[["Herhaal 3 keer: loop vooruit, draai 120 graden. Welke vorm?",["een driehoek","een vierkant","een zeshoek"],"3 keer 120 is 360 graden."]]]),
st("alsdan","🚦","als… dan…","Als… dan…","Een slimme robot kan kiezen. Als er een muur staat, dan draait hij om. Anders rijdt hij door.",
 "Spreek af: als ik klap, dan spring je. Als ik stamp, dan hurk je. Anders sta je stil. Speel het en maak het steeds sneller. Bedenk er zelf een regel bij.","Spreek af: als ik klap, dan sta je op. Als ik stamp, dan ga je zitten. Anders blijf je stil. Speel het en maak het steeds sneller. Bedenk er zelf een regel bij.",
 ["Als het regent, dan pak je een paraplu.","Een computer kan kiezen met als… dan… Anders doet hij iets anders. Dat heet een voorwaarde.","Een voorwaarde is waar of niet waar. Daarmee reageert een programma op wat er gebeurt: als de sensor iets ziet, dan stopt de robot."],
 [pics("Als het regent, dan pak je…",0,"Je wilt droog blijven.",["☂️","een paraplu"],["🕶️","een zonnebril"]),
  ch("Als het licht rood is, dan…",0,"Denk aan het verkeer.",["wacht je","loop je door","ga je rennen"]),
  ch("Regel: als het getal even is, dan klap je, anders stamp je. Het getal is 7. Wat doe je?",1,"Is 7 even?",["klappen","stampen","niets"])],
 [[["Als je honger hebt, dan ga je…",["eten","slapen"],"Als… dan…"]],[["Als de deur dicht is, dan…",["doe je hem eerst open","loop je er dwars doorheen"],"De robot moet eerst kijken."]],[["Wat kan een voorwaarde zijn?",["waar of niet waar","een beetje waar"],"Een computer kent alleen ja of nee."]]]),
st("fout","🐞","fouten zoeken","De bug","Zelfs de beste programmeur maakt fouten. Het geheim: de fout zoeken, verbeteren en opnieuw proberen.",
 "Eén kind geeft een route in opdrachten naar iets wat je kunt zien, maar stopt er stiekem één fout in. De robot loopt hem na. Wie vindt de fout?","Eén kind geeft een route in opdrachten naar de deur of het bord, maar stopt er stiekem één fout in. De robot loopt hem na. Wie vindt de fout?",
 ["Fout? Niet erg! Zoek hem en maak hem beter.","Een fout in een programma heet een bug. Fouten zoeken en oplossen heet debuggen.","Programmeurs testen hun programma stap voor stap. Zo zie je precies bij welke regel het misgaat."],
 [pics("Het gaat mis. Wat doe je?",0,"Opgeven hoeft niet.",["🔍","de fout zoeken"],["😭","huilen"]),
  ch("Hoe heet een fout in een programma?",2,"Het is ook een beestje.",["een muis","een virus","een bug"]),
  ch("De robot moet 3 stappen naar de deur, maar botst na 2 stappen tegen een tafel. Wat is een goede oplossing?",1,"Verander het programma.",["Harder duwen","Hem eerst om de tafel heen sturen","De robot uitzetten"])],
 [[["Is een fout maken erg?",["nee, je leert ervan","ja, heel erg"],"Elke programmeur maakt fouten."]],[["Wat is debuggen?",["fouten zoeken en oplossen","een spel spelen"],"Bug betekent beestje."]],[["Hoe vind je een fout het snelst?",["stap voor stap testen","alles weggooien en opnieuw beginnen"],"Dan zie je bij welke stap het misgaat."]]]),
{id:"tellen",ico:"👣",dom:"een route programmeren",title:"Hoeveel stappen?",intro:"Een robot weet niet waar de deur is. Jij moet precies zeggen hoeveel stappen hij moet zetten.",
 act:{out:"Kies een punt vlakbij: een paal, een boom of een hek. De robot (een kind) loopt erheen met gewone stappen. De programmeur telt hardop.",in:"De robot (een kind) loopt met gewone stappen van de ene muur naar de andere. De programmeur telt hardop."},
 tip:["Tel de stappen hardop.","In een programma staat een getal: loop 8 stappen. Zo weet de robot precies hoe ver.","Een getal dat je in een opdracht invult heet een parameter. Verander je het getal, dan doet hetzelfde programma iets anders."],
 lvl:[{kind:"count",pre:"Hoeveel stappen zette de robot?",fn:function(x){return{kind:"choice",q:x+" stappen. Is dat meer of minder dan 10?",c:[{e:"🔼",t:"Meer dan 10"},{e:"🔽",t:"Minder dan 10"}],a:x>10?0:1}},hint:"Tel tot 10. Had je er meer?"},
      {kind:"count",pre:"Hoeveel stappen zette de robot?",fn:function(x){return{q:"De robot loopt "+x+" stappen heen en "+x+" stappen terug. Hoeveel stappen is dat samen?",a:[String(x*2)]}},hint:"Twee keer dezelfde afstand."},
      {kind:"count",pre:"Hoeveel stappen zette de robot?",fn:function(x){return{q:"Herhaal 4 keer: loop "+x+" stappen. Hoeveel stappen loopt de robot in totaal?",a:[String(x*4)]}},hint:"4 keer het aantal stappen."}],
 more:[[["Wat moet de robot weten?",["hoeveel stappen","welke kleur de lucht heeft"],"Anders loopt hij te ver."]],[["De robot liep te ver. Wat verander je?",["het getal in de opdracht","de kleur van de robot"],"Minder stappen."]],[["Hoe heet het getal in 'loop 8 stappen'?",["een parameter","een pixel","een bug"],"Je kunt het aanpassen zonder de opdracht te veranderen."]]]},
st("patroon","🧩","patronen","Zie je het patroon?","Computers zijn dol op patronen. Wie het patroon ziet, weet wat er komt.",
 "Zoek een patroon om je heen: tegels, een hek, ramen, strepen. Wat herhaalt zich? Maak daarna zelf een klappatroon: klap, klap, stamp…","Zoek een patroon in het lokaal: de vloer, de gordijnen, een trui. Wat herhaalt zich? Maak daarna zelf een klappatroon: klap, klap, stamp…",
 ["Rood, blauw, rood, blauw: dat is een patroon.","Wie een patroon ziet, kan voorspellen wat er komt. Computers zijn daar heel goed in.","Patronen herkennen is de basis van slimme computers: zo leert een computer een kat van een hond te onderscheiden."],
 [pics("Rood, blauw, rood, blauw. Wat komt er nu?",0,"Het begint steeds opnieuw.",["🔴","rood"],["🟢","groen"]),
  tx("2, 4, 6, 8… Welk getal komt er nu?",["10"],"Steeds 2 erbij."),
  tx("1, 2, 4, 8, 16… Welk getal komt er nu?",["32"],"Steeds keer 2.")],
 [[["Wat is een patroon?",["iets wat zich herhaalt","iets wat nooit terugkomt"],"Zoals de strepen van een zebra."]],[["5, 10, 15, 20… Wat komt er nu?",["25","21","30"],"Steeds 5 erbij."]],[["1, 4, 9, 16… Wat komt er nu?",["25","20","32"],"De kwadraten: 5 × 5."]]]),
st("sorteren","📊","sorteren","Op een rij","Een computer zoekt in een oogwenk één naam tussen miljoenen. Dat kan alleen als alles netjes gesorteerd is.",
 "Ga zonder te praten op een rij staan van klein naar groot. Lukt het ook op verjaardag, met januari vooraan? Hoe hebben jullie het aangepakt?","Ga zonder te praten op een rij staan van klein naar groot. Lukt het ook op verjaardag, met januari vooraan? Hoe hebben jullie het aangepakt?",
 ["Van klein naar groot: dat is sorteren.","Een computer sorteert door steeds twee dingen te vergelijken en zo nodig om te wisselen.","Er zijn veel manieren om te sorteren. Een slimme manier heeft bij duizend dingen veel minder vergelijkingen nodig dan een domme."],
 [pics("Van klein naar groot: wie staat vooraan?",0,"De kleinste eerst.",["🐭","de muis"],["🐘","de olifant"]),
  ch("Hoe sorteert een computer?",0,"Hij kan maar twee dingen tegelijk bekijken.",["door steeds twee dingen te vergelijken","door te raden","door alles tegelijk te bekijken"]),
  ch("Je zoekt een woord in een woordenboek. Wat is het snelst?",1,"Het boek staat op alfabet.",["Bij bladzijde 1 beginnen","In het midden openslaan en kiezen: ervoor of erna","Willekeurig bladeren"])],
 [[["Wat is groter?",["een olifant","een muis"],"Vergelijken is de eerste stap."]],[["Waarom is een gesorteerde lijst handig?",["je vindt iets sneller","hij is langer"],"Denk aan de klassenlijst op alfabet."]],[["Hoe vaak moet je een lijst van 16 halveren tot er 1 over is?",["4 keer","8 keer","16 keer"],"16, 8, 4, 2, 1."]]]),
st("sensor","👁️","sensoren","Voelen, zien, horen","Bliep heeft geen ogen en oren, maar sensoren. Daarmee merkt hij wat er om hem heen gebeurt.",
 "Eén kind is de robot met de ogen dicht. Een ander is de sensor en zegt 'piep' als er iets in de weg staat. De robot stopt bij elke piep. Loop zo rustig vijf stappen.","Eén kind is de robot met de ogen dicht. Een ander is de sensor en zegt 'piep' als er iets in de weg staat. De robot stopt bij elke piep. Loop zo rustig vijf stappen.",
 ["Een robot voelt met sensoren, zoals jij met je ogen en oren.","Een sensor meet iets: licht, afstand, geluid of warmte. Het programma beslist wat de robot daarmee doet.","Invoer, verwerking, uitvoer: de sensor geeft invoer, het programma verwerkt en de motor of het scherm geeft uitvoer."],
 [pics("Waarmee zie jij?",0,"Je hebt er twee.",["👀","met je ogen"],["👂","met je oren"]),
  ch("Welke sensor laat een buitenlamp aangaan als het donker wordt?",0,"Hij meet hoe licht het is.",["een lichtsensor","een thermometer","een microfoon"]),
  ch("Een robotstofzuiger botst en draait om. Wat is hier de invoer?",1,"Wat neemt hij waar?",["het omdraaien","de botssensor die iets voelt","de stofzak"])],
 [[["Waarmee hoor jij?",["met je oren","met je neus"],"Je oren zijn jouw geluidssensoren."]],[["Wat meet een thermometer?",["de temperatuur","het geluid"],"Een sensor voor warm en koud."]],[["Wat is uitvoer bij een computer?",["het beeldscherm","het toetsenbord","de muis"],"Toetsenbord en muis zijn invoer."]]]),
st("binair","💡","aan en uit","Aan of uit","Diep vanbinnen kent een computer maar twee dingen: aan en uit. Daarmee maakt hij alle getallen, letters en plaatjes.",
 "Tel met je vingers als een computer: duim = 1, wijsvinger = 2, middelvinger = 4, ringvinger = 8. Steek de goede vingers op voor het getal 3. En voor 5? En 9?","Tel met je vingers als een computer: duim = 1, wijsvinger = 2, middelvinger = 4, ringvinger = 8. Steek de goede vingers op voor het getal 3. En voor 5? En 9?",
 ["Een lamp is aan of uit.","Een computer rekent met alleen 1 en 0: aan en uit. Dat heet binair.","In het binaire stelsel is elke plaats twee keer zo veel waard: 1, 2, 4, 8, 16. Het getal 101 is 4 + 1 = 5."],
 [pics("Het is donker in de kamer. De lamp is…",0,"Je ziet niets.",["🌑","uit"],["💡","aan"]),
  ch("Met welke twee cijfers rekent een computer?",0,"Aan en uit.",["0 en 1","1 en 2","0 en 9"]),
  tx("Binair: de plaatsen zijn 8, 4, 2 en 1 waard. Welk gewoon getal is 1010?",["10"],"8 + 2.")],
 [[["Hoeveel standen heeft een lichtknop?",["2","5"],"Aan en uit."]],[["Hoe heet één aan/uit-stukje in een computer?",["een bit","een bot","een bat"],"Acht bits samen heten een byte."]],[["Hoeveel verschillende getallen maak je met 3 bits?",["8","3","6"],"2 × 2 × 2: van 0 tot en met 7."]]]),
st("geheim","🔐","geheimschrift","Geheimschrift","Bliep stuurt zijn berichten in geheimschrift. Alleen wie de sleutel kent, kan ze lezen.",
 "Maak een geheimschrift: elke letter schuift één plaats op (A wordt B, B wordt C). Fluister een kort woord in geheimschrift naar een ander. Kan die het kraken?","Maak een geheimschrift: elke letter schuift één plaats op (A wordt B, B wordt C). Schrijf een kort woord in geheimschrift met je vinger op tafel. Kan een ander het kraken?",
 ["Een geheim bericht kan alleen lezen wie de sleutel weet.","Bij versleutelen verander je een bericht met een regel: de sleutel. Zonder de sleutel is het onleesbaar.","Computers versleutelen berichten en wachtwoorden zodat niemand kan meelezen. Een sterk wachtwoord is lang en niet te raden."],
 [pics("Wie mag jouw geheim weten?",0,"Niet iedereen.",["🤝","wie jij vertrouwt"],["📢","iedereen"]),
  tx("Elke letter schuift één plaats op in het alfabet. Wat wordt KAT?",["LBU"],"K wordt L, A wordt B, T wordt U."),
  ch("Welk wachtwoord is het sterkst?",2,"Lang en niet te raden.",["123456","de naam van je huisdier","een lange zin met cijfers en tekens"])],
 [[["Vertel je je wachtwoord aan iedereen?",["nee","ja"],"Alleen aan je ouders of verzorgers."]],[["Wat heb je nodig om een geheimschrift te lezen?",["de sleutel","een bril"],"De sleutel is de regel van het geheimschrift."]],[["Elke letter is 1 plaats opgeschoven. Het geheime woord is IBM. Wat stond er eerst?",["HAL","JCN","IBM"],"I was H, B was A, M was L."]]]),
st("netwerk","🌐","het netwerk","Bericht onderweg","Bliep praat met andere robots via een netwerk. Zo reist een bericht in een tel de hele wereld over.",
 "Speel internet: ga in een rij staan. Geef een bericht van drie woorden fluisterend door, van kind tot kind. Komt het goed aan? Probeer het daarna woord voor woord.","Speel internet: ga in een rij staan. Geef een bericht van drie woorden fluisterend door, van kind tot kind. Komt het goed aan? Probeer het daarna woord voor woord.",
 ["Een bericht reist van de ene computer naar de andere.","Internet is een netwerk: heel veel computers die met elkaar verbonden zijn en berichten doorgeven.","Een bericht wordt in kleine pakketjes geknipt. Elk pakketje zoekt zijn eigen weg en bij de ontvanger worden ze weer in elkaar gezet."],
 [pics("Waarmee kun je videobellen met oma?",0,"Het heeft een scherm.",["📱","een telefoon"],["🥄","een lepel"]),
  ch("Wat is internet?",1,"Niet één ding.",["één hele grote computer","heel veel computers die verbonden zijn","een wolk in de lucht"]),
  ch("Hoe reist een foto over internet?",0,"Niet in één stuk.",["in kleine pakketjes die weer in elkaar gezet worden","als één groot stuk door een buis","met de post"])],
 [[["Wat kan er gebeuren met een bericht in de rij?",["het kan veranderen","het wordt altijd beter"],"Daarom controleren computers elk bericht."]],[["Wat verbindt computers zonder draad?",["wifi","een elastiekje"],"Wifi gebruikt radiogolven."]],[["Wat zet je nooit zomaar op internet?",["je adres en je wachtwoord","een tekening van een boom"],"Wat online staat, krijg je moeilijk weer weg."]]]),
st("functie","📦","een opdracht met een naam","De Bliep-dans","Slimme programmeurs zijn een beetje lui: wat ze vaak nodig hebben, geven ze een naam. Dan hoeven ze het maar één keer te schrijven.",
 "Bedenk samen een dansje van drie bewegingen en geef het een naam, bijvoorbeeld 'de Bliep'. Vanaf nu roept de programmeur alleen de naam. Voer uit: Bliep, stap, Bliep.","Bedenk samen een dansje van drie bewegingen en geef het een naam, bijvoorbeeld 'de Bliep'. Vanaf nu roept de programmeur alleen de naam. Voer uit: Bliep, stap, Bliep.",
 ["Eén woord voor een heel dansje: handig!","Een rijtje opdrachten kun je een naam geven. Roep je de naam, dan worden alle opdrachten uitgevoerd.","Zo'n benoemd stuk programma heet een functie. Je schrijft het één keer en gebruikt het zo vaak je wilt."],
 [pics("Wat is makkelijker te onthouden?",0,"Kort is handig.",["🏷️","één naam"],["📜","tien losse opdrachten"]),
  ch("Waarom geef je een rijtje opdrachten een naam?",0,"Je gebruikt het vaak.",["dan hoef je het maar één keer te schrijven","dan wordt de computer sneller","dat is verplicht"]),
  tx("De functie 'vierkant' bestaat uit 8 opdrachten. Je roept hem 3 keer aan. Hoeveel opdrachten voert de robot uit?",["24"],"3 keer 8.")],
 [[["Wat doe je bij het woord 'zwaai'?",["zwaaien","springen"],"Eén woord, één afgesproken beweging."]],[["Wat is 'tandenpoetsen' eigenlijk?",["een naam voor een rijtje stappen","één enkele stap"],"Pakken, tandpasta, poetsen, spoelen."]],[["Hoe heet een stuk programma met een naam?",["een functie","een bit","een sensor"],"Je roept de functie aan met zijn naam."]]]),
st("slim","🧠","programma's om ons heen","Overal programma's","Niet alleen robots zijn geprogrammeerd. Kijk om je heen: overal zitten kleine computers in.",
 "Zoek drie dingen die geprogrammeerd zijn: een stoplicht, een schuifdeur, een pinautomaat, een parkeerautomaat. Welke regel zit erin? Als…, dan…","Zoek drie dingen die geprogrammeerd zijn: de schoolbel, het digibord, de verwarming, de lift. Welke regel zit erin? Als…, dan…",
 ["Een schuifdeur gaat vanzelf open: iemand heeft dat geprogrammeerd.","Veel apparaten hebben een kleine computer met een programma: een wasmachine, een stoplicht, een lift.","Een computer is snel en maakt geen rekenfouten, maar hij begrijpt niets: hij doet alleen wat het programma zegt. Mensen blijven verantwoordelijk."],
 [pics("Welke deur gaat vanzelf open?",0,"Bij de supermarkt.",["🛒","de schuifdeur van de winkel"],["🏠","de voordeur thuis"]),
  ch("Een schuifdeur gaat open als je eraan komt. Welke regel zit erin?",0,"Als… dan…",["Als de sensor iemand ziet, dan open","Als het regent, dan open","Elke minuut open"]),
  ch("Wat kan een computer beter dan een mens?",1,"Denk aan sommen.",["begrijpen waarom iets grappig is","heel snel rekenen zonder fouten","zelf bedenken wat goed is"])],
 [[["Wie heeft de schuifdeur slim gemaakt?",["een mens","de deur zelf"],"Iemand schreef het programma."]],[["Wat zit er in een wasmachine?",["een kleine computer met een programma","een klein mannetje"],"Daarom kun je een wasprogramma kiezen."]],[["Wie is verantwoordelijk voor wat een robot doet?",["de mensen die hem maken en gebruiken","de robot zelf"],"Een robot voert alleen zijn programma uit."]]])
];
var ORDER_KORT=["opdracht","volgorde","herhaling","alsdan","fout","tellen"];
return{lang:"nl",T:T,TYPES:TYPES,TIK:TIK,NOOR:NOOR,NUL:NUL,ROOMS:ROOMS,OPEN:OPEN,OPEN0:OPEN0,CLIFF:CLIFF,CLIFFLAST:CLIFFLAST,REVEAL:REVEAL,REVEAL0:REVEAL0,S:S,KORT:ORDER_KORT,KEYS:KEYS,FREE:false,
  LEADNOTE:"Programmeren zonder computer: er is niets nodig behalve ruimte om te lopen. Alle opdrachten kunnen buiten en binnen. Bij het robotspel loopt de robot rustig en doet hij de ogen alleen dicht als er een maatje naast loopt. Laat kinderen opdrachten letterlijk uitvoeren, ook als het misgaat: de fout zoeken en verbeteren hoort erbij. Kleuters en groep 3 doen op elke plek een doe-opdracht en drie spelletjes zonder leeswerk. Bij 'Hoeveel stappen?' typt het team zijn eigen telling.",
  LES:[
   {intro:["Vraag: wat is een robot? Wat kan hij wel en wat niet zelf?","Speel kort 'juf is de robot': de kinderen geven opdrachten, u voert ze letterlijk uit.","Teams van 4–6 met een volwassene, één telefoon per team, zaakcode invullen. Zet voorlezen aan."],
    na:["Welk station was het leukst? Wat moest de robot doen?","Wat ging er mis en hoe hebben jullie dat opgelost?","Leg een route met pijlkaartjes op de grond en laat een kind hem lopen.","Thuisopdracht: vertel in stappen hoe je je tanden poetst."],
    doelen:"Groep 4 (kleuters en groep 3 spelen de spelversie): opdrachten geven en opvolgen, de goede volgorde, herhalen, als-dan, fouten zoeken. Sluit aan bij computational thinking in digitale geletterdheid."},
   {intro:["Bespreek: wat is een programma? Waar zitten programma's in?","Schrijf samen een programma van vijf opdrachten om van de deur naar het bord te lopen. Test het.","Teams van 4–6, één telefoon per team, zaakcode invullen. Afspraak: wisselen van robot en programmeur."],
    na:["Laat elk team een programma schrijven voor een ander team en test het: waar zit de bug?","Maak een programma korter met 'herhaal … keer'.","Bedenk drie als-dan-regels voor een robot die de klas opruimt.","Verdieping: programmeer een echt robotje of een blokkenprogramma (bijvoorbeeld Scratch) als de school dat heeft."],
    doelen:"Groep 5–6: algoritme, sequentie, lus, voorwaarde, debuggen, parameter, patronen herkennen, sorteren, sensoren, het netwerk. Computational thinking binnen digitale geletterdheid."},
   {intro:["Vraag: kan een computer denken? Bespreek het verschil tussen rekenen en begrijpen.","Herhaal binair tellen met vier kinderen als bits (staan = 1, zitten = 0).","Teams van 4–6, één telefoon per team, zaakcode invullen. Wie niet typt, test het antwoord."],
    na:["Laat teams hun naam in binair of in een schuifcode schrijven en elkaars code kraken.","Vergelijk twee manieren om tien kaarten te sorteren: welke heeft minder stappen nodig?","Bespreek sterke wachtwoorden en wat je wel en niet online zet.","Verdieping: schrijf een functie 'vierkant' en gebruik hem om een patroon te tekenen."],
    doelen:"Groep 7–8: algoritme en functie, lussen en voorwaarden combineren, binaire getallen, versleutelen en veilige wachtwoorden, invoer-verwerking-uitvoer, netwerken en pakketjes, verantwoordelijkheid bij technologie."}
  ]}
})();
