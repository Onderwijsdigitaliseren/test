/* Kapitein Kompas en de verloren kaart – MiniMystery Educatie (kaart en kompas, kleuters t/m groep 8). Teksten en kaartstations (NL).
   De wind heeft de schatkaart van Kapitein Kompas in stukken gescheurd. Elk station geeft een kaartstuk met een afstand; finale: van dichtbij naar ver.
   Elk station heeft een buiten- en een binnenopdracht. Zelfde motor als games/reken (zie claude/kaart-en-kompas.md). */
window.KO_DATA=(function(){
var Y=new Date().getFullYear();
var T={
  today:"Start de zaak van vandaag",extra:"Extra zaak",voice:"Voorlezen",voiceOn:"Voorlezen staat aan",voiceOff:"Voorlezen staat uit",
  start:"Open het kaartstation",next:"Verder ▸",back:"Terug",close:"Sluiten",cancel:"Annuleren",ok:"Controleer ▸",listen:"Voorlezen",
  loc:"Waar zijn jullie? De telefoon vraagt om je locatie.",pois:"Juf Noor zoekt kaartstations in de buurt…",nomap:"De kaartdienst is druk. We spelen op een getekende plattegrond.",
  noGps:"Deze telefoon heeft geen gps.",denied:"De locatie staat uit. Zet hem aan in de instellingen, of speel zonder kaart.",fail:"Dat lukte niet",
  corner:"Hoek",task:"Station {i} van {n}",clue:"Kaartstuk {n} van {t}",
  near:"Volgend station op {d} m",warm:"Warm! Nog {d} m",hot:"Heet! Hier staat een station",radarAll:"Alle kaartstukken! Naar de schatkaart.",
  here:"Hier is een kaartstation",look:"Open het station",walk:"Loop erheen",gps:"We staan er echt (gps twijfelt)",
  notebook:"Logboek",nbK:"Kaartstukken",nbM:"Jullie metingen",nbNone:"Nog niets gevonden. Loop naar het eerste station.",
  menu:"Menu",mBack:"Terug naar de zaak",mHome:"Pauze, later verder",mWipe:"Deze zaak wissen",mLead:"Begeleidersblad",saved:"Opgeslagen. Je kunt later verdergaan.",
  wipe:"Wissen",wipeY:"Deze zaak wissen",wipeAll:"Alles wissen (ook het archief)",wipeQ:"Zaak wissen?",wipeT:"De voortgang is dan weg.",allQ:"Alles wissen?",allT:"Zaak, archief en instellingen worden gewist.",allY:"Ja, alles wissen",wiped:"Gewist",
  dH:"Zaakcode invullen",dT:"Met een zaakcode spelen meer telefoons dezelfde zaak: dezelfde plekken, dezelfde stations. Elke klas of groep krijgt zo één zaak voor alle teams.",dGo:"Zaak ophalen",dBad:"Die code kennen we niet. Codes beginnen met KO.",
  demoCase:"Proefronde · getekende stad",demoTip:"Tik op een plek op de kaart: jullie groepje loopt er vanzelf heen.",
  howH:"Hoe werkt het?",
  won:"De kaart is weer heel",dipBtn:"Diploma (A4)",dipH:"Diploma Kaartlezer",dipNote:"Printen of opslaan. Eén per team, of print er voor elk kind een.",leadBtn:"Begeleidersblad",home:"Naar het begin",dl:"Opslaan",shareBtn:"Delen",copied:"Gekopieerd",
  shareTxt:"Wij hebben de schatkaart weer heel! Zaak {c} · {s} · {m} min. ",missed1:"Zonder hints: drie sterren.",
  pzT:"Overleg samen. Eén iemand typt.",wrong:"Nog niet goed. Kijk nog eens samen.",wrongHint:"Nog niet goed. Pak de hint, of kijk nog eens samen.",hintBtn:"💡 Hint",hintUsed:"Hint gebruikt",
  countGo:"Ingevuld ▸",photoGo:"📷 Maak de foto",photoAgain:"Nog een keer",photoOk:"Dit is hem! ▸",photoKeep:"De foto blijft op deze telefoon.",
  keyGet:"Een kaartstuk:",tipH:"Kaarttip",
  finH:"De schatkaart",finT:"Op elk kaartstuk staat een afstand. Tik ze aan van dichtbij naar ver. Klopt de volgorde, dan is de kaart weer heel.",finT0:"Tik de stukken aan: eerst het kleinste aantal stappen.",finBad:"Dat is niet de kortste afstand die overblijft. Begin opnieuw.",finHint:"Let op de eenheid: 1 km is 1000 m. Reken alles om naar meters.",finHint0:"Het kleinste getal eerst.",finNot:"Eerst alle stations doen. Nog {n} te gaan.",finOk:"De kaart is weer heel! Het kruis wijst de schat aan.",
  stripT:"Zaak {c}",keysBar:"Kaartstukken",
  gbH:"In het gebouw",gbT:"Kies de plekken in jullie school. De begeleider hangt op elke plek een kaartje met een code (printen via het begeleidersblad). Teams gaan naar de plek en typen de code.",gbNoCards:"Zonder kaartjes (teams drukken zelf op 'We zijn er')",gbGo:"Zaak starten",gbMin:"Kies minstens {n} plekken (of de plekken worden herhaald).",
  gbGoto:"Ga naar:",gbCode:"Typ de code van het kaartje op die plek",gbHere:"We zijn er ▸",gbBad:"Die code hoort niet bij deze plek. Kijk nog eens op het kaartje.",gbCards:"Plekkaartjes (ophangen)",gbCardT:"Kaartstation",
  leadH:"Begeleidersblad",leadT:"Alleen voor de begeleider. Dit blad hoort bij deze zaakcode: alle teams met deze code krijgen precies deze stations.",leadTeams:"Teamstand (zelf bijhouden)",leadTeam:"Team",leadDone:"Klaar om",leadPrint:"Printen",leadCode:"Zaakcode",
  lvl:["groep 4","groep 5–6","groep 7–8","kleuters","groep 3"],
  nw:{6:"zes",8:"acht",10:"tien"},
  clockQ:["Hoe laat is het op deze klok?","Hoe laat is het op deze klok? Typ als uu:mm, bijvoorbeeld 8:15.","Hoe laat is het op deze klok? Typ als uu:mm, bijvoorbeeld 8:35."],
  kv:{fp:["Fietsenstalling","Bushalte","Speeltuin","Schoolplein","Brug","Park","Kerk","Plein","Winkel","Brievenbus","Kiosk","Bankje"],
    all:"Alle kaartstukken! Naar de schatkaart.",near:"Station op {d} m",cold:"Koud… loop een andere kant op",cool:"Lauw. Dichterbij komt-ie",warm:"Warm! Goed zo!",hot:"HEET! Kijk om je heen!",here:"Hier is het station!",first:"Loop maar, het kompas wijst de weg",noDir:"Loop een stukje, dan weet het kompas de richting",
    map:"Plattegrond",kids:"Verhaalkaart",mapTip:"De echte plattegrond. Tik op Verhaalkaart voor de kindertekening.",goDemo:"We lopen (nep) naar {p}…",inSteps:"Nog {n} stappen",
    mNoMap:"Verder zonder kaart (zelfde zaak)",switched:"Verder zonder kaart. Dezelfde zaak, dezelfde stations.",virtOut:"Geen plattegrond van de buurt gevonden. Jullie lopen op de verhaalkaart: de pijl en warm/koud wijzen de weg.",
    noMapQ:"Geen locatie vandaag?",noMapT:"De telefoon geeft geen locatie door. Jullie kunnen dezelfde zaak zonder kaart spelen: de stations komen dan achter elkaar en jullie lopen zelf naar een nieuwe plek.",noMapGo:"Verder zonder kaart",
    inH:"Binnen: lopen op de plaats",inT:"Jullie lopen op de verhaalkaart. Loop op de plaats (of door de ruimte) met de telefoon in je hand; elke stap telt. Lukt dat niet, dan lopen de stappen vanzelf.",inSensor:"Echte stappen tellen",inTempo:"Stappen lopen vanzelf",inNoSensor:"Geen bewegingssensor gevonden. De stappen lopen nu vanzelf."}
};
var TYPES={kerk:"de kerk",hotel:"het hotel",bank:"de bank",apotheek:"de apotheek",cafe:"het café",bieb:"de bibliotheek",park:"het park",school:"de school",kunst:"het kunstwerk",tank:"het tankstation",winkel:"de winkel",halte:"de bushalte",post:"de brievenbus",bankje:"het bankje",hoek:"de hoek"};
var TIK="Meneer Tik",NOOR="Juf Noor",NUL="Kapitein Kompas";
var ROOMS=["De hal bij de ingang","De aula","De gymzaal","De bibliotheek of leeshoek","De trap","Bij de lerarenkamer","De keuken","Het schoolplein","Een kleuterlokaal","Een bovenbouwlokaal","Bij de directiekamer","De fietsenstalling","Het speellokaal","De kapstokken"];
var OPEN={
  school:"Kapitein Kompas stond op het dek met zijn schatkaart toen er een windvlaag kwam. RATS! De kaart scheurde in stukken en waaide alle kanten op: naar het noorden, het oosten, het zuiden en het westen. \"Zonder kaart vind ik mijn schat nooit terug,\" zucht hij. \"Maar wie kan kaartlezen, kan mij helpen.\" Op {N} plekken staat een kaartstation. Daar laten jullie zien dat jullie de weg kunnen vinden. Elk station geeft een kaartstuk terug. Met alle stukken op volgorde, van dichtbij naar ver, is de kaart weer heel.",
  bso:"RATS! Een windvlaag scheurt de schatkaart van Kapitein Kompas in stukken. Ze waaien alle kanten op! \"Mijn schat!\" roept hij. \"Wie helpt mij?\" Op {N} plekken staat een kaartstation. Daar laten jullie zien dat jullie de weg kunnen vinden. Elk station geeft een kaartstuk terug. Alle stukken van dichtbij naar ver: dan is de kaart weer heel."
};
var OPEN0={
  school:"De schatkaart van Kapitein Kompas is gescheurd! De stukken zijn weggewaaid. Op {N} plekken staat een kaartstation. Daar laten jullie zien dat jullie de weg kunnen vinden. Elk station geeft een stuk terug. Alle stukken op volgorde: dan is de kaart weer heel.",
  bso:"De schatkaart van Kapitein Kompas is gescheurd! De stukken zijn weggewaaid. Op {N} plekken staat een kaartstation. Elk station geeft een stuk terug. Alle stukken op volgorde: dan is de kaart weer heel!"
};
var CLIFF=["Kapitein Kompas plakt het stuk op zijn plaats.","Goed gekeken. Zo vind je de weg.","Weer een kaartstuk. Bewaar het in het logboek.","Daar, in de struiken, wappert nog een stuk!","De wind draait. Op naar het volgende station!","Recht zo die gaat!"];
var CLIFFLAST="Dat was het laatste station! Nu alle kaartstukken van dichtbij naar ver.";
var REVEAL={
  school:"<p>Het laatste stuk past. Kapitein Kompas strijkt de kaart glad en daar is het: een dik rood kruis.</p><p>\"Tien stappen naar het noorden vanaf de oude boom,\" leest hij. Hij kijkt jullie aan. \"Maar weet je wat de echte schat is? Dat jullie nooit meer verdwalen.\"</p><p>Juf Noor lacht. \"Noord, oost, zuid, west: jullie weten de weg.\"</p>",
  bso:"<p>Het laatste stuk past! Kapitein Kompas springt een gat in de lucht: daar is het rode kruis.</p><p>\"Jullie kunnen kaartlezen als echte zeelieden!\"</p><p>Meneer Tik wijst. \"Het noorden is die kant op. En de limonade ook.\"</p>"
};
var REVEAL0={
  school:"<p>De kaart is weer heel! Daar is het rode kruis.</p><p>\"Jullie weten de weg,\" zegt Kapitein Kompas. \"Noord, oost, zuid, west!\"</p><p>Juf Noor steekt haar duim op.</p>",
  bso:"<p>De kaart is weer heel! Daar is het rode kruis.</p><p>\"Jullie weten de weg!\" roept Kapitein Kompas.</p><p>Meneer Tik juicht!</p>"
};
var st=function(id,ico,dom,title,intro,out,inn,tip,lvl,more){return{id:id,ico:ico,dom:dom,title:title,intro:intro,act:{out:out,in:inn||out},tip:tip,lvl:lvl,more:more}};
var tx=function(q,a,hint){return{kind:"text",q:q,a:[].concat(a),hint:hint}};
var KEYS=[[5,8,10,12,15,20,25,30,40,50,60].map(function(n){return{s:n+" stappen",v:n}}),
 [["20 m",20],["50 m",50],["75 m",75],["100 m",100],["250 m",250],["400 m",400],["750 m",750],["1 km",1000],["2 km",2000],["5 km",5000],["10 km",10000]].map(function(a){return{s:a[0],v:a[1]}}),
 [["450 m",450],["0,3 km",300],["800 m",800],["1,2 km",1200],["900 m",900],["1,5 km",1500],["2500 m",2500],["3 km",3000],["6000 m",6000],["7,5 km",7500],["10 km",10000],["12 km",12000]].map(function(a){return{s:a[0],v:a[1]}})];
var ch=function(q,a,hint,opts){return{kind:"choice",q:q,c:opts,a:a,hint:hint}};
var pics=function(q,a,hint,o1,o2){return{kind:"choice",q:q,c:[{e:o1[0],t:o1[1]},{e:o2[0],t:o2[1]}],a:a,hint:hint}};

var S=[
st("windroos","🧭","windrichtingen","De windroos","Kapitein Kompas is zijn schatkaart kwijt: de wind heeft hem in stukken gescheurd. Wie de weg wil vinden, begint bij de vier windrichtingen: noord, oost, zuid en west.",
 "Ga in een kring staan. Eén kind wijst waar volgens hem het noorden is. Op een kaart-app staat het noorden bovenaan: klopt het? Wijs daarna samen oost, zuid en west aan.","Hang vier briefjes op de muren: N, O, Z en W (de begeleider weet waar het noorden is). Roep een richting: iedereen wijst of loopt erheen.",
 ["Noord, oost, zuid, west. Onthoud: Nooit Opstaan Zonder Wekker.","Sta je met je neus naar het noorden, dan is het oosten rechts en het westen links.","Op bijna elke kaart is het noorden boven. Een windroos of noordpijl laat het zien."],
 [pics("Welke letter staat bovenaan op een kompas?",0,"Nooit Opstaan Zonder Wekker begint met…",["⬆️","de N van noord"],["⬇️","de Z van zuid"]),
  ch("Je kijkt naar het noorden. Welke richting is rechts van je?",0,"Met de klok mee: noord, …",["oost","west","zuid"]),
  ch("Je loopt naar het zuidwesten. Tussen welke twee richtingen is dat?",1,"De naam zegt het al.",["noord en west","zuid en west","zuid en oost"])],
 [[["Hoeveel windrichtingen zijn er: noord, oost, zuid en…?",["west","boven"],"Vier hoofdrichtingen."]],[["Welke richting ligt tegenover het oosten?",["west","zuid","noord"],"Oost en west staan tegenover elkaar."]],[["Hoeveel graden is het oosten op een kompas?",["90","180","45"],"Noord is 0, oost 90, zuid 180, west 270 graden."]]]),
st("zon","🌅","de zon als kompas","De zon wijst de weg","Zonder kompas kun je naar de zon kijken. Hij komt op in het oosten, staat midden op de dag in het zuiden en gaat onder in het westen.",
 "Zoek de zon (kijk er nooit recht in!) of je schaduw. Is het ochtend of middag? Wijs dan aan waar het oosten en het westen ongeveer zijn.","Kijk bij het raam: valt er zonlicht naar binnen? Dan kijkt dat raam naar de zon. Bedenk samen: is het ochtend of middag, en welke kant is dat dus?",
 ["De zon komt op in het oosten en gaat onder in het westen.","Midden op de dag staat de zon in het zuiden. Je schaduw wijst dan naar het noorden.","'s Nachts wijst de Poolster het noorden aan. Zeelieden gebruikten hem eeuwenlang."],
 [pics("Waar komt de zon 's ochtends op?",0,"Daar begint de dag.",["🌅","in het oosten"],["🌇","in het westen"]),
  ch("Het is midden op de dag. Waar staat de zon in Nederland?",2,"Niet recht boven je hoofd.",["in het noorden","in het oosten","in het zuiden"]),
  ch("Het is 12 uur 's middags. Naar welke kant wijst je schaduw?",0,"De schaduw valt van de zon af.",["naar het noorden","naar het zuiden","naar het westen"])],
 [[["Waar gaat de zon onder?",["in het westen","in het oosten"],"Op in het oosten, onder in het westen."]],[["Wanneer is je schaduw het langst?",["'s ochtends vroeg en 's avonds","midden op de dag"],"Dan staat de zon laag."]],[["Welke ster wijst het noorden aan?",["de Poolster","de Avondster","de zon"],"De Poolster staat bijna precies boven de noordpool."]]]),
st("linksrechts","↪️","links, rechts en draaien","Links, rechts, rechtdoor","Een route bestaat uit stukjes: rechtdoor, linksaf, rechtsaf. Wie die drie kent, kan elke weg uitleggen.",
 "Eén kind is de robot, een ander geeft opdrachten: drie stappen vooruit, linksaf, twee stappen. Breng de robot naar een boom of paal.","Eén kind is de robot, een ander geeft opdrachten: drie stappen vooruit, linksaf, twee stappen. Breng de robot naar de deur.",
 ["Links is de kant van de hand waarmee de meeste kinderen niet schrijven. Maak een L met je linkerhand!","Een kwartslag is een hoek van 90 graden. Twee kwartslagen is omdraaien.","Links en rechts hangen af van waar je naar kijkt. Noord en zuid blijven altijd gelijk."],
 [pics("Welke hand maakt een L met duim en wijsvinger?",0,"L van…",["🤛","je linkerhand"],["🤜","je rechterhand"]),
  ch("Je draait twee kwartslagen naar rechts. Waar kijk je nu heen?",1,"Twee kwart is een half.",["dezelfde kant","de andere kant op","naar links"]),
  ch("Je kijkt naar het westen en draait een kwartslag naar rechts. Waar kijk je nu heen?",0,"Met de klok mee: west, …",["noord","zuid","oost"])],
 [[["Je draait helemaal rond. Waar kijk je dan heen?",["dezelfde kant","de andere kant"],"Een heel rondje brengt je terug."]],[["Hoeveel kwartslagen is een heel rondje?",["4","2","3"],"Vier kwarten maken een heel."]],[["Hoeveel graden is een halve draai?",["180","90","360"],"Een heel rondje is 360 graden."]]]),
st("plattegrond","🗺️","de plattegrond","Kijken als een vogel","Een plattegrond is een tekening van bovenaf, alsof je een vogel bent. Een tafel wordt een rechthoek, een boom een rondje.",
 "Kijk om je heen en teken met je vinger in de lucht hoe deze plek er van boven uitziet. Waar staat de boom, waar het gebouw?","Kijk naar het lokaal en teken met je vinger op tafel hoe het er van boven uitziet. Waar staat de deur, waar het bord?",
 ["Op een plattegrond kijk je van boven. Je ziet de bovenkant van de dingen.","Een plattegrond is kleiner dan de echte plek, maar alles staat op de goede plaats ten opzichte van elkaar.","Een goede plattegrond heeft een noordpijl, een schaal en een legenda."],
 [pics("Hoe ziet een ronde tafel er van boven uit?",0,"Je ziet alleen het blad.",["⚪","een rondje"],["📏","een streep"]),
  ch("Wat is een plattegrond?",1,"Je kijkt naar beneden.",["een foto van opzij","een tekening van bovenaf","een verhaal over een plek"]),
  ch("Welke drie dingen horen op een goede kaart?",0,"Richting, grootte en uitleg.",["noordpijl, schaal en legenda","titel, kleur en lijst","foto, naam en datum"])],
 [[["Wie ziet de wereld van boven?",["een vogel","een mol"],"Daarom heet het vogelvlucht."]],[["Hoe ziet een huis eruit op een plattegrond?",["als een blokje van boven","met deur en ramen"],"Van boven zie je alleen het dak."]],[["Wat is het verschil tussen een kaart en een luchtfoto?",["een kaart laat alleen het belangrijke zien, met symbolen","er is geen verschil","een kaart is altijd ouder"],"De kaartenmaker kiest wat erop komt en tekent het vereenvoudigd."]]]),
st("legenda","🔑","de legenda","De legenda","Op een kaart staan tekens: blauw voor water, groen voor gras en bos, een kruisje voor een kerk. In de legenda staat wat elk teken betekent.",
 "Zoek om je heen drie dingen die op een kaart zouden staan: water, een weg, een gebouw, groen. Welke kleur zouden ze krijgen?","Bedenk samen een teken voor de wc, de gymzaal en de bibliotheek. Teken ze met je vinger. Dat is jullie eigen legenda.",
 ["Blauw is water. Groen is gras of bos.","De legenda is de sleutel van de kaart: daar staat wat elk teken en elke kleur betekent.","Op een wandelkaart zie je hoogtelijnen: hoe dichter de lijnen bij elkaar, hoe steiler de helling."],
 [pics("Welke kleur heeft water op een kaart?",0,"Denk aan de zee.",["🟦","blauw"],["🟥","rood"]),
  ch("Waar vind je wat de tekens op een kaart betekenen?",0,"Het is de sleutel van de kaart.",["in de legenda","in de titel","op de achterkant"]),
  ch("Op een kaart liggen de hoogtelijnen heel dicht bij elkaar. Wat betekent dat?",1,"Veel hoogteverschil op een klein stukje.",["Het is er vlak","Het is er steil","Er is water"])],
 [[["Welke kleur heeft een bos op een kaart?",["groen","blauw"],"Groen voor alles wat groeit."]],[["Wat betekent een P op een kaart?",["parkeerplaats","politie","park"],"Net als op het blauwe bord."]],[["Waarom gebruikt een kaart symbolen in plaats van woorden?",["ze nemen weinig ruimte en iedereen begrijpt ze","woorden zijn verboden","dat is goedkoper"],"Een symbool lees je in één oogopslag, in elke taal."]]]),
st("vakken","🔠","vakken op de kaart","Vak B3","Een kaart is verdeeld in vakken met letters en cijfers. Zo kun je precies zeggen waar iets is: het zwembad ligt in vak B3.",
 "Zoek tegels of een hek met vakken. Eén kind bedenkt een vak (tweede rij, derde tegel). De anderen springen erheen.","Het lokaal is een kaart: de rijen tafels zijn letters, de plaatsen cijfers. Wie zit er in B2? Roep vakken en laat kinderen opstaan.",
 ["Eerst de letter, dan het cijfer. Net als bij zeeslag.","De letters staan langs de bovenkant, de cijfers langs de zijkant. Waar ze elkaar kruisen, is jouw vak.","Op echte kaarten staan coördinaten in graden: de breedte (noord of zuid) en de lengte (oost of west)."],
 [pics("Bij welk spel gebruik je ook vakken als B3?",0,"Je zoekt elkaars schepen.",["🚢","zeeslag"],["⚽","voetbal"]),
  ch("Je zoekt vak C2. Wat lees je eerst af?",0,"Zo staat het er ook.",["de letter C","het cijfer 2","maakt niet uit"]),
  ch("Wat geven de coördinaten van een plek op aarde aan?",1,"Twee getallen in graden.",["de hoogte en de temperatuur","de breedte en de lengte","de afstand tot de zee"])],
 [[["Wat komt na de A?",["B","D"],"A, B, C, D…"]],[["Hoeveel vakken heeft een kaart van 4 bij 4?",["16","8","44"],"4 × 4 = 16."]],[["Welke lijn loopt op de breedte van 0 graden om de aarde?",["de evenaar","de nulmeridiaan","de poolcirkel"],"De evenaar verdeelt de aarde in een noordelijke en een zuidelijke helft."]]]),
st("schaal","📏","de schaal","Hoe groot is het echt?","Een kaart is veel kleiner dan de echte wereld. De schaal vertelt hoeveel kleiner: bij schaal 1 op 100 is één centimeter op de kaart één meter in het echt.",
 "Schat samen: hoeveel grote stappen is het naar de overkant van het plein of naar de volgende lantaarnpaal? Op een kaart is dat maar een paar millimeter.","Meet met je handen: hoeveel handen breed is de tafel? Teken hem in het klein op je hand. Dat is tekenen op schaal.",
 ["Op een kaart is alles kleiner getekend dan het echt is.","Schaal 1 : 100 betekent: 1 centimeter op de kaart is 100 centimeter in het echt. Dat is 1 meter.","Bij 1 : 25.000 is 4 centimeter op de kaart 1 kilometer in het echt. Zo zijn veel wandelkaarten."],
 [pics("Is een huis op een kaart groter of kleiner dan in het echt?",0,"De kaart past in je hand.",["🤏","kleiner"],["🏠","even groot"]),
  tx("De schaal is 1 op 100. Op de kaart is de gang 5 centimeter. Hoeveel meter is de gang in het echt?",["5"],"Elke centimeter is één meter."),
  tx("De schaal is 1 op 25.000. Hoeveel meter is 1 centimeter op de kaart in het echt?",["250"],"25.000 centimeter. Deel door 100 voor meters.")],
 [[["Past de hele stad op één blad papier?",["ja, in het klein","nee, nooit"],"Dat is het knappe van een kaart."]],[["Op welke kaart zie je meer details?",["schaal 1 : 1000","schaal 1 : 100.000"],"Hoe kleiner het getal, hoe meer je ziet van een klein gebied."]],[["Schaal 1 : 50.000. Hoeveel centimeter op de kaart is 2 kilometer?",["4","2","10"],"1 cm is 500 meter, dus 2 km is 4 cm."]]]),
{id:"stappen",ico:"👣",dom:"afstand meten",title:"Meten met stappen",intro:"Ontdekkingsreizigers maten afstanden met stappen. Wie weet hoe groot zijn stap is, kan elke afstand schatten.",
 act:{out:"Kies een punt vlakbij: een paal, een boom of een hek. Loop erheen met grote stappen en tel hardop.",in:"Loop de gang of het lokaal van muur tot muur met grote stappen en tel hardop."},
 tip:["Tel je stappen hardop, dan vergeet je er geen.","Een grote stap van een kind is ongeveer een halve meter. Twee stappen is één meter.","Een stap van 60 centimeter: 100 stappen is 60 meter. Zo schat je afstanden zonder meetlint."],
 lvl:[{kind:"count",pre:"Hoeveel stappen waren het?",fn:function(x){return{kind:"choice",q:x+" stappen. Is dat meer of minder dan 10?",c:[{e:"🔼",t:"Meer dan 10"},{e:"🔽",t:"Minder dan 10"}],a:x>10?0:1}},hint:"Tel tot 10. Had je er meer?"},
      {kind:"count",pre:"Hoeveel grote stappen waren het?",fn:function(x){return{q:x+" stappen heen. Hoeveel stappen is het heen en terug?",a:[String(x*2)]}},hint:"Twee keer dezelfde afstand."},
      {kind:"count",pre:"Hoeveel grote stappen waren het?",fn:function(x){return{q:x+" stappen van ongeveer 60 cm. Hoeveel centimeter is dat?",a:[String(x*60)]}},hint:"Stappen keer 60."}],
 more:[[["Waarmee meet je hier de afstand?",["met stappen","met een weegschaal"],"Je eigen stap is je meetlat."]],[["Twee stappen is ongeveer één meter. Hoeveel stappen is 10 meter?",["20","5","12"],"Tien keer twee."]],[["Hoeveel meter is een kilometer?",["1000","100","10.000"],"Kilo betekent duizend."]]]},
st("route","🚩","een route volgen","De routebeschrijving","Een route vertel je in stappen: ga rechtdoor tot de kerk, sla linksaf, de tweede straat rechts. Herkenningspunten helpen: een brug, een toren, een rode deur.",
 "Eén kind beschrijft een route naar iets wat je kunt zien, zonder te wijzen: 'loop naar de lantaarnpaal, sla rechtsaf…'. De rest raadt het einddoel.","Eén kind beschrijft de route van het lokaal naar de wc of de gymzaal, zonder te wijzen. Klopt het? Loop hem na.",
 ["Een route heeft een begin, een eind en stappen ertussen.","Noem herkenningspunten: bij de brug linksaf. Dat is duidelijker dan: na een tijdje linksaf.","Een goede route noemt richting, afstand en herkenningspunt: 200 meter naar het noorden, bij de toren rechtsaf."],
 [pics("Wat helpt je om de weg te vinden?",0,"Iets wat je van ver ziet.",["⛪","een hoge toren"],["☁️","een wolk"]),
  ch("Wat is een goed herkenningspunt?",0,"Het moet er morgen ook nog staan.",["een brug","een geparkeerde auto","een vogel"]),
  ch("Je loopt 3 vakken naar het noorden en 3 terug naar het zuiden. Waar ben je?",1,"Heen en terug.",["3 vakken verder","terug bij het begin","6 vakken verder"])],
 [[["Staat een boom er morgen nog?",["ja","nee"],"Daarom is een boom een goed herkenningspunt."]],[["De heenweg was: linksaf, dan rechtsaf. Wat is de terugweg?",["linksaf, dan rechtsaf","rechtsaf, dan linksaf"],"Op de terugweg kom je de bochten in omgekeerde volgorde tegen, en elke bocht gaat de andere kant op: het wordt dus weer linksaf, dan rechtsaf."]],[["Je loopt 4 km per uur. Hoe lang doe je over 6 km?",["anderhalf uur","een uur","twee uur"],"6 gedeeld door 4 is 1,5 uur."]]]),
st("kompas","🧲","het kompas","De naald wijst naar het noorden","In een kompas zit een magneetje. De aarde is zelf ook een grote magneet, en daardoor wijst de naald altijd naar het noorden.",
 "Heeft de begeleider een kompas of kompas-app? Kijk samen waar het noorden is en draai langzaam rond: de naald blijft staan. Geen kompas? Wijs het noorden aan met de zon.","Heeft de begeleider een kompas of kompas-app? Draai langzaam rond: de naald blijft naar dezelfde muur wijzen. Houd hem bij iets van ijzer: wat gebeurt er?",
 ["De rode punt van de naald wijst naar het noorden.","Draai jij rond, dan blijft de naald naar het noorden wijzen. Zo weet je altijd alle richtingen.","IJzer en magneten in de buurt brengen een kompas in de war. Het magnetische noorden ligt ook niet precies op de noordpool."],
 [pics("Waar wijst de naald van een kompas heen?",0,"Altijd dezelfde kant.",["⬆️","naar het noorden"],["☀️","naar de zon"]),
  ch("Wat zit er in een kompas?",1,"Het wordt aangetrokken door de aarde.",["een batterij","een magneetje","een veertje"]),
  ch("Je houdt een kompas vlak naast een ijzeren hek. Wat kan er gebeuren?",0,"IJzer en magneten trekken elkaar aan.",["De naald wijst verkeerd","Het kompas gaat sneller","Er gebeurt niets"])],
 [[["Draait de naald mee als jij ronddraait?",["nee, hij blijft naar het noorden wijzen","ja"],"Dat is het handige van een kompas."]],[["Wie gebruikten al heel vroeg een kompas?",["zeelieden","bakkers"],"Op zee zijn er geen herkenningspunten."]],[["Waarom wijst een kompas niet precies naar de geografische noordpool?",["het magnetische noorden ligt ergens anders","de naald is te kort","de aarde draait te snel"],"De magnetische pool ligt een stuk van de echte noordpool en verschuift elk jaar."]]]),
st("nederland","🇳🇱","Nederland op de kaart","Nederland","Op de kaart van Nederland zie je twaalf provincies, veel water en de Noordzee in het westen en noorden.",
 "Wijs aan waar jullie denken dat de zee is. En waar ligt Duitsland ongeveer? Gebruik de windrichtingen!","Zoek een kaart of wereldbol in de school. Wijs jullie eigen plaats aan. In welke provincie wonen jullie?",
 ["Nederland ligt aan de zee. Die heet de Noordzee.","Nederland heeft twaalf provincies. De hoofdstad is Amsterdam; de regering zit in Den Haag.","Ongeveer een kwart van Nederland ligt onder zeeniveau. Dijken en duinen houden het water tegen."],
 [pics("Aan welke zee ligt Nederland?",0,"De naam is een windrichting.",["🌊","de Noordzee"],["🏝️","de Zuidzee"]),
  tx("Hoeveel provincies heeft Nederland?",["12","twaalf"],"Flevoland kwam er als laatste bij."),
  ch("Welke twee landen grenzen aan Nederland?",0,"Eén in het oosten, één in het zuiden.",["Duitsland en België","Frankrijk en België","Duitsland en Denemarken"])],
 [[["Wat is de hoofdstad van Nederland?",["Amsterdam","Rotterdam"],"De regering zit wel in Den Haag."]],[["Welk land ligt ten oosten van Nederland?",["Duitsland","België","Engeland"],"België ligt in het zuiden."]],[["Welke provincie is de jongste van Nederland?",["Flevoland","Zeeland","Drenthe"],"Flevoland is ingepolderd land en werd in 1986 een provincie."]]]),
st("wereld","🌍","de wereld","De wereldbol","De aarde is een bol. Op een wereldkaart is hij platgemaakt. Je ziet zeven werelddelen en heel veel zee.",
 "Wijs naar het noorden en vertel: als je die kant op blijft gaan, kom je bij de noordpool. Welke kant is Afrika? (het zuiden)","Zoek een wereldbol of wereldkaart. Wijs Nederland aan. Wat is het verst weg dat je kunt vinden?",
 ["De aarde is rond als een bal.","Er zijn zeven werelddelen: Europa, Azië, Afrika, Noord-Amerika, Zuid-Amerika, Oceanië en Antarctica.","De evenaar verdeelt de aarde in een noordelijk en een zuidelijk halfrond. Daar is het het hele jaar warm."],
 [pics("Welke vorm heeft de aarde?",0,"Kijk naar een wereldbol.",["🌍","een bol"],["⬜","een vierkant"]),
  ch("In welk werelddeel ligt Nederland?",0,"Net als Frankrijk en Duitsland.",["Europa","Azië","Afrika"]),
  ch("Hoe heet de lijn die de aarde in een noordelijke en zuidelijke helft verdeelt?",2,"Hij maakt beide helften even groot.",["de noordpool","de dijk","de evenaar"])],
 [[["Is er meer land of meer zee op aarde?",["meer zee","meer land"],"Ongeveer driekwart van de aarde is water."]],[["Waar is het het koudst?",["op de polen","op de evenaar"],"Daar staat de zon altijd laag."]],[["Als het in Nederland middag is, wat is het dan in Australië?",["avond of nacht","ook middag"],"De aarde draait, dus niet overal is het tegelijk dag."]]]),
st("tussen","↗️","tussenrichtingen","Noordoost en zuidwest","Tussen noord en oost ligt noordoost. Zo zijn er vier tussenrichtingen. In het weerbericht hoor je ze: de wind komt uit het zuidwesten.",
 "Voel waar de wind vandaan komt (maak je vinger nat of kijk naar een vlag). Uit welke richting waait hij ongeveer?","Ga met je gezicht naar het noorden-briefje staan. Wijs met je armen: noordoost, zuidwest. Eén kind roept, de rest wijst.",
 ["Tussen twee richtingen ligt een tussenrichting.","Noordoost ligt precies tussen noord en oost. De naam begint altijd met noord of zuid.","De wind krijgt de naam van de kant waar hij vandaan komt: westenwind waait van west naar oost."],
 [pics("Wat ligt er tussen noord en oost?",0,"Plak de twee namen aan elkaar.",["↗️","noordoost"],["↙️","zuidwest"]),
  ch("Welke richting ligt tegenover het noordoosten?",0,"Draai allebei de woorden om.",["zuidwest","noordwest","zuidoost"]),
  ch("Er staat een westenwind. Waar waait de wind naartoe?",1,"Hij is genoemd naar waar hij vandaan komt.",["naar het westen","naar het oosten","naar het noorden"])],
 [[["Hoeveel tussenrichtingen zijn er?",["4","2"],"Noordoost, zuidoost, zuidwest en noordwest."]],[["Waar komt een noordenwind vandaan?",["uit het noorden","uit het zuiden"],"Daarom is hij meestal koud."]],[["Hoeveel graden is het zuidwesten op een kompas?",["225","135","315"],"Zuid is 180 en west 270; precies daartussen ligt 225."]]]),
st("schat","💰","de schatkaart","Het kruis op de kaart","Alle stukken komen samen: richting, afstand en herkenningspunten. Zo werkt een schatkaart: tien stappen naar het noorden vanaf de oude boom.",
 "Verstop samen iets kleins (een steentje, een blaadje) en bedenk de aanwijzing: vanaf welk punt, welke richting, hoeveel stappen?","Verstop samen iets kleins in het lokaal en bedenk de aanwijzing: vanaf de deur, welke richting, hoeveel stappen?",
 ["Een schatkaart heeft een begin, een richting en een aantal stappen.","Begin altijd bij een vast punt. Dan komt iedereen op dezelfde plek uit.","Met een richting en een afstand vanaf een bekend punt kun je elke plek op aarde vastleggen."],
 [pics("Wat staat er op een schatkaart waar de schat ligt?",0,"Piraten tekenen het altijd.",["❌","een kruis"],["⭕","een rondje"]),
  ch("Wat heb je nodig om de schat te vinden?",2,"Drie dingen samen.",["alleen een schep","alleen het aantal stappen","beginpunt, richting en afstand"]),
  ch("Vanaf de boom: 10 stappen noord, dan 10 stappen oost. Waar ligt de schat ten opzichte van de boom?",0,"Tussen de twee richtingen in.",["in het noordoosten","in het noordwesten","in het zuiden"])],
 [[["Wie zoekt er naar een schat?",["een piraat","een bakker"],"Met een kaart en een kompas."]],[["Waarom begin je bij een vast punt?",["anders komt iedereen ergens anders uit","dat is gezelliger"],"Een route zonder begin kun je niet volgen."]],[["Je loopt 30 m noord en 40 m oost. Hoe ver ben je in een rechte lijn van het begin?",["50 meter","70 meter","35 meter"],"De stelling van Pythagoras: 30, 40, 50."]]])
];
var ORDER_KORT=["windroos","linksrechts","plattegrond","legenda","vakken","stappen"];
return{lang:"nl",T:T,TYPES:TYPES,TIK:TIK,NOOR:NOOR,NUL:NUL,ROOMS:ROOMS,OPEN:OPEN,OPEN0:OPEN0,CLIFF:CLIFF,CLIFFLAST:CLIFFLAST,REVEAL:REVEAL,REVEAL0:REVEAL0,S:S,KORT:ORDER_KORT,KEYS:KEYS,FREE:false,
  LEADNOTE:"Tip: zoek vooraf op waar het noorden is (kaart-app of kompas) en neem als het kan een kompas mee. Binnen spelen: hang vier briefjes N, O, Z en W op de goede muren; alle stations hebben een binnenopdracht. Buiten: spreek het speelgebied (ongeveer 300 meter) en een eindtijd af. Kleuters en groep 3 doen op elke plek een doe-opdracht en drie spelletjes zonder leeswerk. Bij 'Meten met stappen' typt het team zijn eigen telling.",
  LES:[
   {intro:["Laat een plattegrond van de school of de klas zien. Wat herkennen de kinderen?","Oefen samen: wijs links, rechts, voor en achter aan. Hang de vier windrichtingen op in de klas.","Teams van 4–6 met een volwassene, één telefoon per team, zaakcode invullen. Zet voorlezen aan."],
    na:["Welk station was het leukst? Wat hebben jullie daar gedaan?","Teken samen de klas van bovenaf op het bord. Waar zit iedereen?","Speel robot: één kind geeft opdrachten, een ander loopt ze precies na.","Thuisopdracht: teken je slaapkamer van bovenaf."],
    doelen:"Groep 4 (kleuters en groep 3 spelen de spelversie): links en rechts, de vier windrichtingen, een plattegrond herkennen als bovenaanzicht, een eenvoudige route volgen."},
   {intro:["Laat een kaart van de eigen wijk zien. Waar is het noorden? Wat staat er in de legenda?","Oefen vakken aanwijzen op een kaart of met zeeslag op het bord.","Teams van 4–6, één telefoon per team, zaakcode invullen. Afspraak: om de beurt antwoorden."],
    na:["Laat teams de route van het spel op een kaart natekenen.","Maak in tweetallen een plattegrond van het plein met legenda en noordpijl.","Reken met schaal 1 : 100: hoe lang is het lokaal op papier?","Verdieping: schrijf een routebeschrijving van school naar huis met herkenningspunten en windrichtingen."],
    doelen:"Groep 5–6: kaartvaardigheden (legenda, vakken, noordpijl, eenvoudige schaal), tussenrichtingen, routebeschrijvingen, Nederland en de provincies."},
   {intro:["Vraag: hoe vond je de weg voordat er telefoons waren? Bespreek kompas, zon en sterren.","Herhaal schaal met een echte kaart 1 : 25.000: hoe ver is 4 centimeter?","Teams van 4–6, één telefoon per team, zaakcode invullen. Wie niet typt, schat of het antwoord kan kloppen."],
    na:["Laat teams een afstand op een kaart meten en omrekenen naar meters en looptijd.","Bespreek coördinaten: zoek de breedte en lengte van je eigen woonplaats.","Maak een schatkaart voor een andere groep met richting, afstand en herkenningspunten.","Verdieping: waarom lijkt Groenland op een wereldkaart zo groot? Vergelijk kaart en wereldbol."],
    doelen:"Groep 7–8: rekenen met schaal, windrichtingen in graden, coördinaten, hoogtelijnen, topografie van Nederland, Europa en de wereld."}
  ]}
})();
