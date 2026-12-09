/* Operatie Kerstavond – teksten en opdrachten (NL). MiniMystery, 6–10 jaar, kerst. Opvolger van Operatie Pakjesavond, zelfde opzet.
   Elf Twinkel is de pakjes-elf van de Kerstman. Haar sneeuwbol laat zien waar de cadeautjes liggen, maar rendier Flits moest niezen
   en alle sneeuwsterren vielen eruit. Op elke plek (buiten in de buurt of binnen in huis) ligt een sneeuwster; je verdient hem met een
   Elfenproef. De laatste aanwijzing komt van de ouders (knop Hoofdelf): waar de echte cadeautjes liggen.
   Twee niveaus: 0 = Elfje (6–7, voorgelezen, kiezen), 1 = Super-elf (8–10, pittiger, soms typen).
   Houd data-en.js gelijk: zelfde sleutels, zelfde lengtes, zelfde volgorde (de seed kiest op volgnummer). */
window.KA_DATA=(function(){
var T={
  today:"Start Operatie Kerstavond",extra:"Andere zaak",pro:"🎟 Feestpas",voice:"Voorlezen",voiceOn:"Twinkel leest alles voor",voiceOff:"Voorlezen staat uit",
  start:"Doe de Elfenproef",next:"Verder ▸",back:"Terug",close:"Sluiten",cancel:"Annuleren",ok:"Controleer ▸",listen:"Voorlezen",
  loc:"Waar zijn jullie? De telefoon vraagt om je locatie.",pois:"Twinkel zoekt plekken in de buurt waar de sneeuwsterren liggen…",nomap:"De kaartdienst is druk. We spelen op een getekende plattegrond.",
  noGps:"Deze telefoon heeft geen gps.",denied:"De locatie staat uit. Zet hem aan in de instellingen, of speel zonder kaart.",
  corner:"Hoek",task:"Sneeuwster {i} van {n}",clue:"Sneeuwster {n} van {t} gevonden",
  near:"Volgende sneeuwster op {d} m",warm:"Warm! Nog {d} m",hot:"Heet! Hier moet hij liggen",radarAll:"Alle sneeuwsterren gevonden! Vul de sneeuwbol.",
  here:"Hier ligt een sneeuwster",look:"Pak de sneeuwster",walk:"Loop erheen",gps:"We staan er echt (gps twijfelt)",
  notebook:"De sneeuwbol",nbZ:"Gevonden sneeuwsterren",nbNone:"Nog geen sneeuwster. Loop naar de eerste plek.",
  menu:"Menu",mBack:"Terug naar de zaak",mHome:"Pauze, later verder",mWipe:"Deze zaak wissen",mParent:"🎄 Hoofdelf (grote mensen)",mSkip:"Begeleider: deze proef overslaan",saved:"Opgeslagen. Je kunt later verdergaan.",
  wipe:"Wissen",wipeY:"Deze zaak wissen",wipeAll:"Alles wissen (ook het archief)",wipeQ:"Zaak wissen?",wipeT:"De voortgang van deze zaak is dan weg. De verstopplekken van de ouders blijven staan.",allQ:"Alles wissen?",allT:"Zaak, archief en instellingen worden gewist. De Hoofdelf-instellingen ook.",allY:"Ja, alles wissen",wiped:"Gewist",
  dH:"Zaakcode invullen",dT:"Met een zaakcode spelen meer telefoons dezelfde zaak: dezelfde plekken, dezelfde proeven. Handig met twee groepjes.",dGo:"Zaak ophalen",dBad:"Die code kennen we niet. Codes beginnen met KA.",
  demoCase:"Proefronde · getekende stad",demoTip:"Tik op een plek op de kaart: jullie lopen er vanzelf heen.",
  howH:"Hoe werkt het?",
  won:"Gelukt",dipBtn:"Speurelfen-diploma (A4)",dipH:"Speurelfen-diploma",dipNote:"Printen of opslaan. Print er voor elk kind een.",home:"Naar het begin",dl:"Opslaan",shareBtn:"Delen",copied:"Gekopieerd",
  shareTxt:"Wij hebben de sneeuwbol van Elf Twinkel gevuld en de cadeautjes gevonden! Zaak {c} · {s} · {m} min. ",
  missed1:"Zonder hints: drie sterren.",
  wrong:"Nog niet goed. Overleg nog eens.",wrongHint:"Nog niet goed. Pak de hint, of probeer het nog eens.",hintBtn:"💡 Hint van Twinkel",hintUsed:"Hint gebruikt",
  countGo:"Ingevuld ▸",photoGo:"📷 Maak de foto",photoAgain:"Nog een keer",photoOk:"Dit is hem! ▸",photoKeep:"De foto blijft op deze telefoon.",photoSkip:"Geen camera? Laat het aan de begeleider zien en ga verder",
  pieceGet:"Een sneeuwster voor de sneeuwbol!",pepGet:"+{n} kerstkoekjes",
  again:"▶ Nog een keer",go:"▶ Start",ready:"Klaar? Dan gaan we.",
  finH:"Vul de sneeuwbol",finNot:"Eerst alle sneeuwsterren vinden. Nog {n} te gaan.",
  finT:"Tik op elke sneeuwster: dan vliegt hij de sneeuwbol in.",finGo:"Schudden maar! ▸",
  shakeH:"Laat het sneeuwen!",shakeT:"Schud de telefoon, of veeg en tik met z'n allen over de sneeuwbol!",shakeOk:"Het sneeuwt! ❄️",shakeSkip:"Lukt schudden niet? Tik hier",
  letH:"De sneeuwbol werkt weer",
  trH:"De sneeuwbol laat zien",trRub:"Het glas is bevroren. Wrijf het schoon met je vinger!",trFound:"Gevonden! 🎉",trMore:"De sneeuwbol laat nog iets zien…",trHelp:"We vinden het niet",trExact:"Twinkel fluistert: {w}",
  prH:"Hoofdelf",prLead:"Voor de ouders. Vul dit in zonder dat de kinderen meekijken. Pas als de kinderen alle sneeuwsterren hebben, laat de sneeuwbol dit zien.",
  prPinNew:"Kies een elfencode van 4 cijfers, zodat de kinderen hier niet bij kunnen.",prPinAsk:"Elfencode",prPinBad:"Die code klopt niet.",prPinSet:"Code opslaan ▸",prPinGo:"Open ▸",prPinForgot:"Code vergeten? Wis alles (knop Wissen op het startscherm), dan kun je opnieuw beginnen.",
  prSpots:"De verstopplekken",prSpotsT:"Eén plek voor alle cadeautjes, of per kind een eigen plek. De sneeuwbol laat ze één voor één zien.",
  prWhat:"Wat ligt er?",prWhatP:"bijv. de cadeautjes voor Noor en Sam",prHint:"Aanwijzing (mag een raadsel zijn)",prHintP:"bijv. Waar het altijd warm is en de sokken drogen…",prWhere:"Precieze plek (alleen als ze het niet vinden)",prWhereP:"bijv. in de wasmand op zolder",prPhoto:"📷 Foto van de plek (mag): de kinderen wrijven hem vrij",prPhotoOk:"Foto staat erin ✓",prDel:"Weg",prAdd:"+ Nog een verstopplek",
  prSave:"Opslaan",prSaved:"Opgeslagen.",prEmpty:"Nog geen verstopplek ingevuld. Dan wijst de sneeuwbol aan het eind naar de kerstboom. Aanpassen kan altijd, ook tijdens het spel.",
  prAns:"Antwoorden van deze zaak",prAnsT:"Alleen voor de begeleider: de proeven van deze zaak en wat er uit moet komen.",prChange:"Elfencode veranderen",
  prBtn:"🎄 Hoofdelf (voor de grote mensen)",prBtnOk:"🎄 Hoofdelf · ingesteld ✓",
  teamBtn:"Teamkleur",teamH:"Teamkleur",teamT:"Spelen jullie met meer groepjes? Geef elke telefoon dezelfde zaakcode en een eigen kleur. Aan het eind krijgt elk groepje een uitslagcode en zie je de teamstand.",teamNone:"Geen",
  lvl:["Elfje","Super-elf"],lvlAge:["6–7 jaar","8–10 jaar"],
  nw:{6:"zes",8:"acht",10:"tien"},
  cine:["Kerstavond. Hoog boven jullie buurt vliegt de slee van de Kerstman.","HATSJOE! Rendier Flits moet niezen. De hele slee schudt!","Daar gaan ze: de sneeuwsterren vallen uit de sneeuwbol van Elf Twinkel.","Ze dwarrelen overal naartoe. Speurelfen, helpen jullie zoeken?"],
  kv:{fp:["Bakker","Brievenbus","Sneeuwpop","Sleeheuvel","Brug","Rendierstal","Kerk","Kerstboom","IJsbaan","Oliebollenkraam","Lichtjeslaan","Bankje"],
    all:"Alle sneeuwsterren gevonden! Vul de sneeuwbol.",near:"Sneeuwster op {d} m",cold:"Koud… loop een andere kant op",cool:"Lauw. Je komt dichterbij",warm:"Warm! Goed zo!",hot:"HEET! Kijk om je heen!",here:"Hier ligt de sneeuwster!",first:"Loop maar, het kompas wijst de weg",noDir:"Loop een stukje, dan weet het kompas de richting",
    map:"Plattegrond",kids:"Verhaalkaart",mapTip:"De echte plattegrond. Tik op Verhaalkaart voor de kindertekening.",goDemo:"Op weg naar: {p}…",inSteps:"Nog {n} stappen",inH:"Binnen: lopen op de plaats",inT:"Jullie lopen op de verhaalkaart. Loop op de plaats (of door de ruimte) met de telefoon in je hand; elke stap telt. Lukt dat niet, dan lopen de stappen vanzelf.",inSensor:"Echte stappen tellen",inTempo:"Stappen lopen vanzelf",inNoSensor:"Geen bewegingssensor gevonden. De stappen lopen nu vanzelf.",
    mNoMap:"Verder zonder kaart (zelfde zaak)",switched:"Verder zonder kaart. Dezelfde zaak, dezelfde proeven.",virtOut:"Geen plattegrond van de buurt gevonden. Jullie lopen op de verhaalkaart: de pijl en warm/koud wijzen de weg.",
    noMapQ:"Geen locatie vandaag?",noMapT:"De telefoon geeft geen locatie door. Jullie kunnen dezelfde zaak zonder kaart spelen: de sneeuwsterren komen dan achter elkaar en jullie lopen zelf naar een nieuwe plek.",noMapGo:"Verder zonder kaart"}
};
var X={hint:"Hint",of:"{i} van {n}",flipped:"{i} van {n} terug",allIn:"Alle sneeuwsterren zitten erin!",phWord:"woord",phRhyme:"rijmwoord",noteLine:"{i} van {n} sneeuwsterren · 🍪 {p} kerstkoekjes",
  aWord:"het woord: ",aPhoto:"foto van ",aKijk1:" → dat getal plus 3",aKijk0:" → even of oneven",aNeed:"minstens {n} in {s} seconden",aDak:"{n} keer raak tikken boven de schoorsteen",aRitme:"de bellen natikken, {n} rondes",aSort0:"van klein naar groot aantikken",aSort1:"van het laagste naar het hoogste getal",aMemory:"{n} paren vinden",aSchaduw:"de juiste naam bij de schaduw, {n} keer",aBoom:"op de lege plekken: ",
  ans:{tel:"het aantal pakjes dat valt (staat in beeld na het tellen)",verschil:"de kerstbal die anders is (de streep of het aantal stippen)",gym:"springen tot de tijd om is",ster:"de linkerkant spiegelen naar rechts",koor:"samen zingen tot de sneeuw van het dak is",pop:"de sneeuwballen op elkaar laten vallen"},
  cols:["Rood","Goud","Blauw","Wit","Paars"],teams:["Blauw","Rood","Geel","Groen","Paars","Oranje"],
  pieces:"{n} sneeuwsterren",mIn:"Binnen, door het huis",mStep:"Binnen, op de plaats",mSofa:"Op de bank",mStreet:"Buiten zonder kaart",mMap:"Buiten met kaart",
  warnPar:"<b>Voor de grote mensen:</b> tik eerst even op Hoofdelf, zonder dat de kinderen meekijken. Kan ook later, via het menu.",
  goRoom:"Loop samen naar {r}. ",goOut:"Loop samen naar een nieuwe plek in de buurt, bijvoorbeeld een hoek, een lantaarnpaal of een bankje. ",pieceThere:"Daar ligt sneeuwster {i}. Er hoort een Elfenproef bij: {t}.",
  turn:"Nu tikt:",
  telGo:"Tel mee…",telQ:"Hoeveel pakjes waren het?",vangGo:"Vang de pakjes, niet de sneeuwballen!",vangOk:"Gelukt! {n} pakjes.",vangNo:"Nog niet genoeg: {n} van de {m}.",
  dakGo:"Tik als de slee boven de schoorsteen is · 0 van {n}",dakHit:"Raak! {i} van {n}",dakMiss:"Mis! De slee vliegt door. {i} van {n}",dakNo:"Net ernaast. Wacht tot de slee precies boven het licht is.",
  listen:"Luister…",round:"Ronde {i} van {n}: luister…",yourTurn:"Nu jullie! Tik het na.",exact:"Precies goed!",good:"Goed zo!",ritmeNo:"Oeps, dat was een andere bel. Luister nog eens.",
  sort0:"Tik het kleinste pakje aan",sort1:"Tik het pakje met het laagste getal aan",sortOk:"Alles in de zak!",sortNext:"Goed! En nu de volgende.",sortNo:"Die is nog niet aan de beurt. Begin opnieuw.",
  typeNum:"Typ een getal",kijk0:"Jullie telden {n}. Is dat een even of een oneven getal?",kijk1:"Jullie telden {n}. Twinkel hangt bij elk ervan één kerstbal en houdt er nog 3 in haar zak. Hoeveel kerstballen heeft ze nodig?",evenOdd:["Even","Oneven"],other:"anders",
  secs:"seconden",jumps:"sprongen geteld",gymGo:"Springen maar! Tel hardop mee.",gymTop:"Wauw, {n} sprongen! Echte rendieren.",gymOk:"Goed gesprongen: {n} geteld. Jullie mogen voor de slee!",gymNoSens:"Goed gesprongen! Jullie mogen voor de slee.",
  boomGo:"Welke kleur hoort op de lege plek?",boomOk:"De boom is af! ✨",boomNo:"Die kleur past niet in het patroon. Kijk nog eens naar de rij.",
  sterGo:"Nog {n} vakjes aan de rechterkant",sterOk:"De sneeuwster is weer heel! ❄️",sterNo:"Dat vakje hoort er niet bij. Kijk in de spiegel.",
  sleeOk:"Goed gevlogen! {n} sterren.",sleeNo:"Nog niet genoeg: {n} van de {m}.",
  koorGo:"Zing maar! Hoe harder, hoe sneller.",koorOk:"De sneeuw is van het dak! 🎶",koorSkip:"Lukt het niet? Tik hier als jullie gezongen hebben",koorMic:"De telefoon luistert even mee met de microfoon. Er wordt niets opgenomen of verstuurd.",koorNoMic:"Geen microfoon? Zing maar gewoon: de sneeuw schuift vanzelf.",
  popGo:"Sneeuwbal {i} van {n}: tik als hij boven de stapel hangt",popOk:"Wat een mooie sneeuwpop! ⛄",popNo:"Hij rolde eraf! Probeer het nog eens.",
  nicePhoto:"Mooie foto!",skipT:"Sneeuwster {i} wordt dan zonder proef gegeven (telt als hint).",skipY:"Overslaan",onMap:"In de sneeuwbol zie ik: ",rubOk:"Het glas is schoon! Kijk goed…",
  streak:"{n} op rij zonder fout!",factH:"Wist je dat?",moveH:"Elfenfeestje!",hjHead:"🦌 Flits steekt zijn neus in beeld!",
  hint1:"1 hint",hintsN:"{n} hints",noHints:"geen hints",noHints2:"zonder hints",bonusN:"bonus {n}",bestN:"{n} op rij",teamDef:"De Speurelfen",print:"Printen",dipPic:"📷 Groepsfoto op het diploma",dipPicOk:"📷 Andere groepsfoto",dipFile:"speurelfen-diploma",
  dTop:"MINIMYSTERY · OPERATIE KERSTAVOND",dTitle:"Speurelfen-diploma",dIntro:"Hierbij benoemt de Kerstman tot officiële Speurelfen:",dTeam:"de Speurelfen van dit huis",dL1:"Zij vonden alle {n} sneeuwsterren van Elf Twinkel",dL2:"in {m} min · 🍪 {p} kerstkoekjes · {h} · niveau {l}",dL3:"en lieten het weer sneeuwen in de sneeuwbol.",dSign1:"De Kerstman",dSign2:"en Elf Twinkel",dFoot:"minimystery.nl · zaak ",
  archH:"Opgeloste zaken",archRow:"{m} min · zaak {c} · tik om dezelfde zaak nog eens te spelen",archNone:"Nog geen zaak opgelost op deze telefoon.",title:"Operatie Kerstavond"};
var TYPES={kerk:"de kerk",hotel:"het hotel",bank:"de bank",apotheek:"de apotheek",cafe:"het café",bieb:"de bibliotheek",park:"het park",school:"de school",kunst:"het kunstwerk",tank:"het tankstation",winkel:"de winkel",halte:"de bushalte",post:"de brievenbus",bankje:"het bankje",hoek:"de hoek"};
var TWINKEL="Elf Twinkel",KERSTMAN="De Kerstman",FLITS="Rendier Flits";
/* binnen: de kamers waar de sneeuwsterren liggen (de kinderen lopen er zelf heen) */
var ROOMS=[["keuken","de keuken","🍳"],["woonkamer","de woonkamer","🛋️"],["gang","de gang","🚪"],["trap","de trap","🪜"],["slaapkamer","een slaapkamer","🛏️"],["badkamer","de badkamer","🛁"],["voordeur","de voordeur","🏠"],["overloop","de overloop of de zolder","🌙"],["berging","de schuur of de berging","🧹"],["tuin","de tuin of het balkon (als dat kan)","🌲"]];
var OPEN={
  buiten:"Psst! Hier, achter de sneeuwpop. Ik ben Twinkel, de pakjes-elf van de Kerstman. De cadeautjes voor dit huis zijn goed verstopt. Waar? Dat laat mijn sneeuwbol zien. Maar Flits moest niezen, en alle {N} sneeuwsterren vielen eruit! Ze liggen overal in de buurt. Nu is de sneeuwbol donker. Helpen jullie mij, Speurelfen? Op elke plek ligt een sneeuwster. Je krijgt hem na een Elfenproef. Alle sterren terug in de bol: dan zien we waar de cadeautjes liggen.",
  binnen:"Psst! Hier, achter de kerstboom. Ik ben Twinkel, de pakjes-elf van de Kerstman. De cadeautjes voor dit huis zijn goed verstopt. Waar? Dat laat mijn sneeuwbol zien. Maar Flits moest niezen, en alle {N} sneeuwsterren vielen eruit! Ze liggen overal in huis. Nu is de sneeuwbol donker. Helpen jullie mij, Speurelfen? In elke kamer ligt een sneeuwster. Je krijgt hem na een Elfenproef. Alle sterren terug in de bol: dan zien we waar de cadeautjes liggen."
};
var CLIFF=["Goed gedaan, Speurelfen! Op naar de volgende sneeuwster.","Flits stampt van blijdschap. Verder!","De Kerstman kijkt stiekem mee en knikt. Door!","Weer een ster. De sneeuwbol begint al een beetje te gloeien…","Jullie zijn echte elfen. Nog even volhouden!","Ik hoor de bellen van de slee. Snel verder!","Kerstkoekjes voor iedereen! Nou ja, straks. Eerst zoeken."];
var CLIFFLAST="Dat was de laatste sneeuwster! Doe ze terug in de sneeuwbol: dan zien we waar de cadeautjes liggen.";
var LETTER="Lieve Speurelfen, zonder jullie was mijn sneeuwbol voor altijd donker gebleven. Nu sneeuwt het weer. Kijk goed: daar verschijnt iets…";
var KERSTTXT="Ho ho ho! Wat hoor ik daar? Alle sneeuwsterren terug? Dan zijn jullie vanaf nu officieel Speurelfen. Dank jullie wel, en een heel fijne kerst!";
/* zoekopdrachten (foto in het echt), per seed één */
var ZOEK=[["iets ROODS, zoals de muts van de Kerstman","Een jas, een bal, een kerstbal, een deur…"],["iets wat GLINSTERT of glimt, zoals een kerstbal","Een lepel, een lampje, een slinger, een rits…"],["een STER","In de boom, op een kaart, op een trui, in een boek…"],["iets GROENS, zoals de kerstboom","Een plant, een trui, een blad, een beker…"],["een LICHTJE of een kaars","Een lamp, een kaarsje, kerstlichtjes, een lantaarn…"],["iets ZACHTS en WITS, zoals sneeuw","Een kussen, watten, een knuffel, een sjaal…"],["iets RONDS, zoals een kerstbal","Een bal, een bord, een klok, een mandarijn…"]];
/* kijk-en-tel: eerst echt tellen, dan een vraag met dat getal */
var KIJK={
  buiten:[["Tel samen hoeveel RAMEN je ziet aan het huis of gebouw dat het dichtstbij is."],["Tel de LANTAARNPALEN die je vanaf hier kunt zien."],["Tel hoeveel DEUREN je vanaf deze plek ziet."],["Tel de plekken met KERSTLICHTJES of een kerstboom die je vanaf hier ziet. Nul kan ook!"]],
  binnen:[["Tel samen hoeveel STOELEN jullie hier zien (krukjes tellen mee). Nul kan ook!"],["Tel hoeveel DEUREN jullie hier zien (kastdeuren tellen mee)."],["Tel de LAMPEN die jullie hier zien. Een snoer kerstlichtjes telt als één."],["Tel de KAARSEN en waxinelichtjes die jullie hier zien. Nul kan ook!"]]};
/* quiz: Het Grote Kerstboek. Het goede antwoord staat steeds eerst; het spel husselt */
var BOEK=[[
  ["Welk dier trekt de slee van de Kerstman?",["Een rendier","Een paard","Een ijsbeer"],0],
  ["Wat staat er vaak boven in de kerstboom?",["Een piek of een ster","Een paraplu","Een schoen"],0],
  ["Welke kleur heeft het pak van de Kerstman?",["Rood","Paars","Geel"],0],
  ["Waar woont de Kerstman, zeggen ze?",["Op de Noordpool","In Spanje","Op de maan"],0],
  ["Wat hang je in de kerstboom?",["Kerstballen","Natte sokken","Pannenkoeken"],0],
  ["Wie helpen de Kerstman met pakjes maken?",["De elfen","De piraten","De brandweer"],0],
  ["Wat roept de Kerstman?",["Ho ho ho!","Miauw!","Tadaa!"],0]
 ],[
  ["Hoeveel punten heeft een sneeuwvlok?",["Zes","Vier","Tien"],0],
  ["Welke boom blijft in de winter groen?",["De spar","De eik","De appelboom"],0],
  ["Op welke datum is eerste kerstdag?",["25 december","5 december","31 december"],0],
  ["Hoe heet een slee die door een paard getrokken wordt?",["Een arrenslee","Een bakfiets","Een zeilwagen"],0],
  ["Wat is bijzonder aan vrouwtjes-rendieren?",["Ze hebben ook een gewei","Ze kunnen vliegen","Ze zijn blauw"],0],
  ["Waar is het met kerst zomer?",["In Australië","In Noorwegen","In Canada"],0],
  ["Wat is de Noordpool?",["Bevroren zee","Een hoge berg","Een eiland met bomen"],0]
 ]];
/* rijmen (eigen rijmpjes). c = keuzes op niveau 0; op niveau 1 typ je het rijmwoord */
var RIJM=[[
  ["Hoog in de boom, heel ver, schittert een gouden…","ster",["ster","bal","bel"]],
  ["Het rendier trekt de slee, alle pakjes mogen…","mee",["mee","weg","terug"]],
  ["Buiten valt de witte sneeuw, binnen brult mijn knuffel-…","leeuw",["leeuw","beer","hond"]],
  ["In de boom hangt een bal, pas maar op voor een…","val",["val","kat","bel"]],
  ["De elf heeft het zo koud, hij maakt een vuur van…","hout",["hout","sneeuw","ijs"]],
  ["Warme chocomelk in een kop, met een toef slagroom boven…","op",["op","in","aan"]]
 ],[
  ["De slee vliegt door de donkere nacht, wie houdt er bij de schoorsteen de…","wacht",["wacht"]],
  ["De sneeuwpop heeft een wortel als neus, met zijn hoed lijkt hij wel een…","reus",["reus"]],
  ["Kerstkransjes hangen aan een touw, ik eet er eentje op, heel…","gauw",["gauw"]],
  ["Rendier Flits heeft het zo druk, een worteltje brengt hem…","geluk",["geluk"]],
  ["De lichtjes in de boom zijn aan, wij blijven er nog even bij…","staan",["staan"]],
  ["De elf pakt in met strik en lint, een cadeau voor ieder…","kind",["kind"]]
 ]];
/* geheimschrift: elke letter een tekentje */
var SYM={a:"🎁",b:"🔔",c:"🍪",d:"🦌",e:"⭐",f:"🧣",g:"🧤",h:"🏠",i:"🕯️",k:"🎄",l:"🔑",m:"🌙",n:"⛄",o:"🎀",p:"🧦",r:"🛷",s:"❄️",t:"🎅",u:"🥕",w:"🧊",z:"🎈"};
var CODEW=[["ster",["ster","stal","slee"]],["bal",["bal","bel","bos"]],["slee",["slee","snoep","ster"]],["elf",["elf","ezel","eend"]],["boom",["boom","boek","bal"]],["muts",["muts","maan","mand"]]];
var CODEW1=["sneeuw","rendier","kaars","kerstbal","slee","cadeau"];
/* schaduwen en memory: [emoji, naam] */
var SHAD=[["🎁","het cadeau"],["🎄","de kerstboom"],["⭐","de ster"],["🔔","de bel"],["🕯️","de kaars"],["⛄","de sneeuwpop"],["🦌","het rendier"],["🧦","de sok"],["🧤","de want"],["🛷","de slee"],["🎅","de Kerstman"],["🍪","het koekje"],["🧣","de sjaal"],["❄️","de sneeuwvlok"]];
/* de proeven. ico = plaatje boven de proef zolang er geen artwork is. story = wat Twinkel zegt. lvl[0] = Elfje, lvl[1] = Super-elf */
var Z=[
 {id:"tel",ico:"🎁",title:"Pakjes tellen",story:"De slee vliegt over en er vallen pakjes uit! Tel ze allemaal, ook de snelle. Hoeveel waren het?",lvl:[{min:5,max:9,speed:1,choice:true,fade:false,hint:"Tel hardop met z'n allen mee, één pakje per tel."},{min:9,max:16,speed:1.5,choice:false,fade:true,hint:"Verdeel de groep: de ene helft telt links, de andere rechts. Tel daarna op."}]},
 {id:"vang",ico:"🎁",title:"Pakjes vangen",story:"Houd de zak onder de pakjes en vang ze! Maar niet de sneeuwballen, brr.",lvl:[{secs:20,need:8,rate:.9,bad:.15,hint:"Sleep met je vinger onder het pakje. Laat de sneeuwballen vallen."},{secs:20,need:12,rate:1.3,bad:.3,hint:"Kijk naar wat er bovenaan verschijnt, niet naar de zak."}]},
 {id:"memory",ico:"🧦",title:"Kerstsokken-memory",story:"In elke kerstsok zit iets. Vind de twee sokken met hetzelfde erin.",lvl:[{pairs:4,hint:"Zeg hardop wat er in elke sok zat en waar hij hing."},{pairs:6,hint:"Geef elk kind een rij om te onthouden."}]},
 {id:"dak",ico:"🏠",title:"Door de schoorsteen",story:"De slee vliegt heen en weer boven de daken. Tik precies als hij boven de schoorsteen met het licht is: dan valt het pakje erin.",lvl:[{hits:3,speed:1,hint:"Tik een heel klein beetje vóór de schoorsteen, dan zit je goed."},{hits:4,speed:1.6,hint:"Kijk naar het ritme. De slee gaat heen en weer, even snel."}]},
 {id:"ritme",ico:"🔔",title:"De bellen van de slee",story:"De bellen van de slee spelen een liedje. Luister en kijk goed, en tik het precies zo na.",lvl:[{rounds:[2,3,3],hint:"Zeg de kleuren hardop mee: dan onthoud je ze makkelijker."},{rounds:[3,4,5],hint:"Onthoud de eerste twee, dan de rest. Twee stukjes zijn makkelijker dan één lange."}]},
 {id:"sorteer",ico:"🎀",title:"De inpak-elf",story:"De pakjes moeten in de zak, in de goede volgorde. Tik ze één voor één aan.",lvl:[{n:4,by:"size",hint:"Zoek eerst het allerkleinste pakje."},{n:5,by:"num",hint:"Kijk naar het getal op het kaartje, niet naar de grootte."}]},
 {id:"verschil",ico:"🔍",title:"De verkeerde kerstbal",story:"Eén van deze kerstballen hoort er niet bij. Hij is net een beetje anders. Welke?",lvl:[{subtle:false,hint:"Kijk naar de kleur van de streep."},{subtle:true,hint:"Tel de witte stippen op elke bal."}]},
 {id:"code",ico:"🗝️",title:"Elfengeheimschrift",story:"Elfen schrijven in tekentjes. Hier is de sleutel. Welk woord staat er?",lvl:[{text:false,hint:"Zoek elk tekentje op in de sleutel en zeg de letter hardop."},{text:true,hint:"Schrijf de letters op volgorde op een papiertje."}]},
 {id:"rijm",ico:"✏️",title:"De Rijm-elf",story:"De Rijm-elf is zijn laatste woord kwijt. Maak het rijmpje af!",lvl:[{text:false,hint:"Zeg de regel hardop en luister naar de klank."},{text:true,hint:"Het rijmt op het laatste woord van het eerste stukje."}]},
 {id:"boek",ico:"📖",title:"Het Grote Kerstboek",story:"In het Grote Kerstboek staat alles over kerst en de winter. Weten jullie dit ook?",lvl:[{hint:"Overleg samen. Iemand weet het vast."},{hint:"Twijfel je? Streep eerst weg wat zeker niet kan."}]},
 {id:"zoek",ico:"📷",title:"Zoek en fotografeer",story:"Een echte speuropdracht. Zoek in het echt, hier om je heen: {z}. Maak er een foto van.",lvl:[{hint:"{h}"},{hint:"{h}"}]},
 {id:"kijk",ico:"👀",title:"Kijk en tel",story:"Elfen letten op alles. Kijk goed om je heen.",lvl:[{hint:"Tel samen hardop. Eén kind wijst, de rest telt."},{hint:"Tel twee keer, dan weet je het zeker."}]},
 {id:"gym",ico:"🦌",title:"Rendierengym",story:"Rendieren moeten sterk zijn om de slee te trekken! Houd de telefoon vast en spring met z'n allen: tel de sprongen hardop mee.",lvl:[{secs:15,target:10,hint:"Spring met de telefoon in je hand, dan telt hij mee."},{secs:15,target:15,hint:"Spring met de telefoon in je hand, dan telt hij mee."}]},
 {id:"schaduw",ico:"🌙",title:"Schaduwen in de sneeuw",story:"De maan schijnt op de sneeuw en ik zie alleen schaduwen. Welke schaduw is het?",lvl:[{opts:3,rounds:2,hint:"Kijk naar de vorm aan de buitenkant."},{opts:4,rounds:3,hint:"Let op de punten en de rondingen van de vorm."}]},
 {id:"boom",ico:"🎄",title:"De kerstboom versieren",story:"De slinger van kerstballen heeft een patroon. Maar er missen er een paar! Welke kleur hoort op de lege plek?",lvl:[{len:8,gaps:2,pats:["AB"],hint:"Zeg de kleuren hardop op een rij: dan hoor je welke mist."},{len:9,gaps:3,pats:["ABC","AAB","ABB"],hint:"Het patroon begint steeds opnieuw na drie ballen."}]},
 {id:"ster",ico:"❄️",title:"De sneeuwster",story:"Een sneeuwster is links en rechts precies gelijk. De rechterkant is weggewaaid! Tik de rechterkant erbij, als in een spiegel.",lvl:[{rows:4,half:2,cells:3,hint:"De gele lijn is de spiegel. Wat links vlak bij de lijn zit, zit rechts ook vlak bij de lijn."},{rows:5,half:3,cells:6,hint:"Tel de vakjes vanaf de gele lijn: even ver naar links als naar rechts."}]},
 {id:"slee",ico:"🛷",title:"De sleevlucht",story:"Flits mag oefenen met vliegen. Stuur de slee met je vinger: vang de sterren, maar ontwijk de wolken!",lvl:[{secs:25,need:8,speed:1,rate:1.5,cloud:.22,hint:"Sleep rustig heen en weer. Kijk ver vooruit: daar komen de sterren aan."},{secs:25,need:12,speed:1.3,rate:2,cloud:.34,hint:"Blijf in het midden en stuur pas op het laatst naar de ster."}]},
 {id:"koor",ico:"🎶",title:"Het kerstkoor",story:"Er ligt te veel sneeuw op het dak: zo kan de slee niet landen. Zing samen een kerstliedje, of roep: ho ho ho! Dan schuift de sneeuw eraf.",lvl:[{secs:6,hint:"Zing dicht bij de telefoon. Weet je geen liedje? Roep dan samen ho ho ho!"},{secs:9,hint:"Zing dicht bij de telefoon. Weet je geen liedje? Roep dan samen ho ho ho!"}]},
 {id:"pop",ico:"⛄",title:"Bouw de sneeuwpop",story:"Help mij een sneeuwpop bouwen. Tik als de sneeuwbal precies boven de stapel hangt: dan valt hij erop.",lvl:[{parts:3,speed:.8,tol:.7,hint:"Tik een heel klein beetje te vroeg. De bal valt recht naar beneden."},{parts:4,speed:1.25,tol:.55,hint:"Kijk naar het midden van de vorige bal, niet naar de bal die beweegt."}]}
];
/* wie mag er tikken? Zo komt iedereen aan de beurt */
var TURNS=["de jongste","de oudste","wie het laatst jarig was","wie iets roods aan heeft","wie de warmste sokken aan heeft","wie nog niet getikt heeft","wie het hardst ho ho ho kan roepen","wie vandaag het eerst wakker was"];
/* na een ster: een weetje (Super-elf) of een korte beweging (Elfje) */
var FACTS=["Een rendier heeft een vacht met holle haren. Daardoor blijft hij warm, zelfs als het heel hard vriest.","Bij rendieren hebben ook de vrouwtjes een gewei. Bij andere herten is dat niet zo.","Elke sneeuwvlok heeft zes punten of zes kanten.","In Australië is het met kerst hartje zomer. Daar vieren ze kerst soms op het strand.","De Noordpool is geen land, maar bevroren zee. Onder het ijs zit water.","De naalden van een kerstboom zijn eigenlijk heel smalle blaadjes. Daarom blijft hij ook in de winter groen.","Rond kerst zijn de dagen bij ons het kortst: het is maar ongeveer acht uur licht.","Rendieren kunnen goed zwemmen. Ze steken zelfs brede rivieren over.","Sneeuw is eigenlijk doorzichtig ijs. Het lijkt wit doordat het licht alle kanten op kaatst.","IJsberen wonen bij de Noordpool en pinguïns bij de Zuidpool. In het wild komen ze elkaar nooit tegen."];
var MOVES=["Geef elkaar een high five!","Doe samen een vreugdedansje.","Spring drie keer zo hoog als je kunt.","Roep samen: ho ho ho!","Draai een rondje op één been.","Geef jezelf een schouderklopje.","Maak met je armen een grote ster."];
/* Flits steekt zijn neus in beeld: een opdracht voor de hele groep */
var HIJACK=["Gewei op! Zet allemaal je handen als een gewei op je hoofd en stamp tien keer met je voeten.","Bevries! Sta allemaal doodstil als een ijspegel tot de tijd om is. Wie beweegt, moet lachen.","Sneeuwballengevecht in slow motion! Gooi heel langzaam nep-sneeuwballen naar elkaar.","Ho ho ho! Doe allemaal de Kerstman na: handen op je buik en lach zo laag als je kunt.","Maak samen een ster: ga in een kring staan, armen en benen wijd.","Elfensluip! Loop op je tenen een rondje, zo stil als een elf.","High five voor iedereen! En zeg erbij: fijne kerst!"];
var DEFSPOT={what:"de cadeautjes",hint:"Waar de lichtjes branden en iedereen vandaag bij elkaar zit. Zoek bij de kerstboom: ook eronder, erachter en ernaast!",where:"bij de kerstboom, of anders in de woonkamer"};
var LEADNOTE="Tip: speel de proeven één keer zelf voor, dan weet je hoe ze gaan. Hoofdelf blijft open: je kunt de verstopplekken ook tijdens het spel nog aanpassen. Het hoeft geen cadeau te zijn: een zak kerstkransjes of een beker warme chocomelk kan ook.";
return{lang:"nl",FREE:false,T:T,X:X,TYPES:TYPES,TWINKEL:TWINKEL,KERSTMAN:KERSTMAN,FLITS:FLITS,ROOMS:ROOMS,OPEN:OPEN,CLIFF:CLIFF,CLIFFLAST:CLIFFLAST,LETTER:LETTER,KERSTTXT:KERSTTXT,ZOEK:ZOEK,KIJK:KIJK,BOEK:BOEK,RIJM:RIJM,SYM:SYM,CODEW:CODEW,CODEW1:CODEW1,SHAD:SHAD,Z:Z,TURNS:TURNS,FACTS:FACTS,MOVES:MOVES,HIJACK:HIJACK,LEADNOTE:LEADNOTE,DEFSPOT:DEFSPOT};
})();
