/* Uitvinder Pip en de machine die stilstond – MiniMystery Educatie (techniek-proefjes, kleuters t/m groep 8). Teksten en proefstations (NL).
   De tandwielen zijn uit de Doe-machine gesprongen. Elk station is een proefje (voorspellen, proberen, verklaren) en geeft een tandwiel; finale: van klein naar groot.
   Elk station heeft een buiten- en een binnenproefje. Zelfde motor als games/reken (zie claude/techniek-proefjes.md). */
window.TP_DATA=(function(){
var Y=new Date().getFullYear();
var T={
  today:"Start de zaak van vandaag",extra:"Extra zaak",voice:"Voorlezen",voiceOn:"Voorlezen staat aan",voiceOff:"Voorlezen staat uit",
  start:"Open het proefstation",next:"Verder ▸",back:"Terug",close:"Sluiten",cancel:"Annuleren",ok:"Controleer ▸",listen:"Voorlezen",
  loc:"Waar zijn jullie? De telefoon vraagt om je locatie.",pois:"Juf Noor zoekt proefstations in de buurt…",nomap:"De kaartdienst is druk. We spelen op een getekende plattegrond.",
  noGps:"Deze telefoon heeft geen gps.",denied:"De locatie staat uit. Zet hem aan in de instellingen, of speel zonder kaart.",fail:"Dat lukte niet",
  corner:"Hoek",task:"Station {i} van {n}",clue:"Tandwiel {n} van {t}",
  near:"Volgend station op {d} m",warm:"Warm! Nog {d} m",hot:"Heet! Hier staat een station",radarAll:"Alle tandwielen! Naar de machine.",
  here:"Hier is een proefstation",look:"Open het station",walk:"Loop erheen",gps:"We staan er echt (gps twijfelt)",
  notebook:"Proefjesboek",nbK:"Tandwielen",nbM:"Jullie metingen",nbNone:"Nog niets gevonden. Loop naar het eerste station.",
  menu:"Menu",mBack:"Terug naar de zaak",mHome:"Pauze, later verder",mWipe:"Deze zaak wissen",mLead:"Begeleidersblad",saved:"Opgeslagen. Je kunt later verdergaan.",
  wipe:"Wissen",wipeY:"Deze zaak wissen",wipeAll:"Alles wissen (ook het archief)",wipeQ:"Zaak wissen?",wipeT:"De voortgang is dan weg.",allQ:"Alles wissen?",allT:"Zaak, archief en instellingen worden gewist.",allY:"Ja, alles wissen",wiped:"Gewist",
  dH:"Zaakcode invullen",dT:"Met een zaakcode spelen meer telefoons dezelfde zaak: dezelfde plekken, dezelfde stations. Elke klas of groep krijgt zo één zaak voor alle teams.",dGo:"Zaak ophalen",dBad:"Die code kennen we niet. Codes beginnen met TP.",
  demoCase:"Proefronde · getekende stad",demoTip:"Tik op een plek op de kaart: jullie groepje loopt er vanzelf heen.",
  howH:"Hoe werkt het?",
  won:"De machine draait weer",dipBtn:"Diploma (A4)",dipH:"Diploma Uitvinder",dipNote:"Printen of opslaan. Eén per team, of print er voor elk kind een.",leadBtn:"Begeleidersblad",home:"Naar het begin",dl:"Opslaan",shareBtn:"Delen",copied:"Gekopieerd",
  shareTxt:"Wij hebben de Doe-machine weer aan de praat! Zaak {c} · {s} · {m} min. ",missed1:"Zonder hints: drie sterren.",
  pzT:"Overleg samen. Eén iemand typt.",wrong:"Nog niet goed. Kijk nog eens samen.",wrongHint:"Nog niet goed. Pak de hint, of kijk nog eens samen.",hintBtn:"💡 Hint",hintUsed:"Hint gebruikt",
  countGo:"Ingevuld ▸",photoGo:"📷 Maak de foto",photoAgain:"Nog een keer",photoOk:"Dit is hem! ▸",photoKeep:"De foto blijft op deze telefoon.",
  keyGet:"Een tandwiel:",tipH:"Techniektip",
  finH:"De Doe-machine",finT:"Op elk tandwiel staat een getal of een maat. Tik ze aan van klein naar groot. Klopt de volgorde, dan draait de machine weer.",finT0:"Tik de tandwielen aan: eerst het kleinste getal.",finBad:"Dat is niet het kleinste tandwiel dat overblijft. Begin opnieuw.",finHint:"Let op de eenheid: 1 cm is 10 mm en 1 m is 1000 mm. Reken alles om naar millimeters.",finHint0:"Het kleinste getal eerst.",finNot:"Eerst alle stations doen. Nog {n} te gaan.",finOk:"Klik, klak, zoem! De Doe-machine draait weer.",
  stripT:"Zaak {c}",keysBar:"Tandwielen",
  gbH:"In het gebouw",gbT:"Kies de plekken in jullie school. De begeleider hangt op elke plek een kaartje met een code (printen via het begeleidersblad). Teams gaan naar de plek en typen de code.",gbNoCards:"Zonder kaartjes (teams drukken zelf op 'We zijn er')",gbGo:"Zaak starten",gbMin:"Kies minstens {n} plekken (of de plekken worden herhaald).",
  gbGoto:"Ga naar:",gbCode:"Typ de code van het kaartje op die plek",gbHere:"We zijn er ▸",gbBad:"Die code hoort niet bij deze plek. Kijk nog eens op het kaartje.",gbCards:"Plekkaartjes (ophangen)",gbCardT:"Proefstation",
  leadH:"Begeleidersblad",leadT:"Alleen voor de begeleider. Dit blad hoort bij deze zaakcode: alle teams met deze code krijgen precies deze stations.",leadTeams:"Teamstand (zelf bijhouden)",leadTeam:"Team",leadDone:"Klaar om",leadPrint:"Printen",leadCode:"Zaakcode",
  lvl:["groep 4","groep 5–6","groep 7–8","kleuters","groep 3"],
  nw:{6:"zes",8:"acht",10:"tien"},
  clockQ:["Hoe laat is het op deze klok?","Hoe laat is het op deze klok? Typ als uu:mm, bijvoorbeeld 8:15.","Hoe laat is het op deze klok? Typ als uu:mm, bijvoorbeeld 8:35."],
  kv:{fp:["Fietsenstalling","Bushalte","Speeltuin","Schoolplein","Brug","Park","Kerk","Plein","Winkel","Brievenbus","Kiosk","Bankje"],
    all:"Alle tandwielen! Naar de machine.",near:"Station op {d} m",cold:"Koud… loop een andere kant op",cool:"Lauw. Dichterbij komt-ie",warm:"Warm! Goed zo!",hot:"HEET! Kijk om je heen!",here:"Hier is een proefstation",first:"Loop maar, het kompas wijst de weg",noDir:"Loop een stukje, dan weet het kompas de richting",
    map:"Plattegrond",kids:"Verhaalkaart",mapTip:"De echte plattegrond. Tik op Verhaalkaart voor de kindertekening.",goDemo:"We lopen (nep) naar {p}…",inSteps:"Nog {n} stappen",
    mNoMap:"Verder zonder kaart (zelfde zaak)",switched:"Verder zonder kaart. Dezelfde zaak, dezelfde stations.",virtOut:"Geen plattegrond van de buurt gevonden. Jullie lopen op de verhaalkaart: de pijl en warm/koud wijzen de weg.",
    noMapQ:"Geen locatie vandaag?",noMapT:"De telefoon geeft geen locatie door. Jullie kunnen dezelfde zaak zonder kaart spelen: de stations komen dan achter elkaar en jullie lopen zelf naar een nieuwe plek.",noMapGo:"Verder zonder kaart",
    inH:"Binnen: lopen op de plaats",inT:"Jullie lopen op de verhaalkaart. Loop op de plaats (of door de ruimte) met de telefoon in je hand; elke stap telt. Lukt dat niet, dan lopen de stappen vanzelf.",inSensor:"Echte stappen tellen",inTempo:"Stappen lopen vanzelf",inNoSensor:"Geen bewegingssensor gevonden. De stappen lopen nu vanzelf."}
};
var TYPES={kerk:"de kerk",hotel:"het hotel",bank:"de bank",apotheek:"de apotheek",cafe:"het café",bieb:"de bibliotheek",park:"het park",school:"de school",kunst:"het kunstwerk",tank:"het tankstation",winkel:"de winkel",halte:"de bushalte",post:"de brievenbus",bankje:"het bankje",hoek:"de hoek"};
var TIK="Meneer Tik",NOOR="Juf Noor",NUL="Uitvinder Pip";
var ROOMS=["De hal bij de ingang","De aula","De gymzaal","De bibliotheek of leeshoek","De trap","Bij de lerarenkamer","De keuken","Het schoolplein","Een kleuterlokaal","Een bovenbouwlokaal","Bij de directiekamer","De fietsenstalling","Het speellokaal","De kapstokken"];
var OPEN={
  school:"KRAK! De grote Doe-machine van Uitvinder Pip staat stil. Alle tandwielen zijn eruit gesprongen en de buurt in gerold. \"Zonder tandwielen doet hij niets meer,\" zucht Pip. \"Maar wie denkt en doet als een uitvinder, vindt ze terug.\" Op {N} plekken staat een proefstation. Daar doen jullie een proefje: eerst voorspellen, dan proberen, dan uitleggen. Elk proefje geeft een tandwiel terug. Met alle tandwielen op volgorde, van klein naar groot, draait de machine weer.",
  bso:"KRAK! De Doe-machine van Uitvinder Pip staat stil. De tandwielen zijn eruit gesprongen! \"Wie helpt mij zoeken?\" roept Pip. Op {N} plekken staat een proefstation. Daar doen jullie een proefje: eerst voorspellen, dan proberen. Elk proefje geeft een tandwiel terug. Alle tandwielen van klein naar groot: dan draait de machine weer."
};
var OPEN0={
  school:"De Doe-machine van Uitvinder Pip staat stil! De tandwielen zijn eruit gesprongen. Op {N} plekken staat een proefstation. Daar doen jullie een proefje. Elk proefje geeft een tandwiel terug. Alle tandwielen op volgorde: dan draait de machine weer.",
  bso:"De Doe-machine van Uitvinder Pip staat stil! De tandwielen zijn weg. Op {N} plekken staat een proefstation. Elk proefje geeft een tandwiel terug. Alle tandwielen op volgorde: dan draait de machine weer!"
};
var CLIFF=["Uitvinder Pip klikt het tandwiel op zijn plaats.","Goed voorspeld, goed geprobeerd!","Weer een tandwiel. Bewaar het in het proefjesboek.","Daar, onder de struik, glimt nog een tandwiel!","Zo denkt een echte uitvinder.","De machine kraakt al een beetje. Verder!"];
var CLIFFLAST="Dat was het laatste proefstation! Nu alle tandwielen van klein naar groot.";
var REVEAL={
  school:"<p>Het laatste tandwiel klikt vast. Even is het stil. Dan: klik, klak, zoem! De Doe-machine draait weer.</p><p>\"Weten jullie wat het geheim van een uitvinder is?\" vraagt Pip. \"Eerst voorspellen, dan proberen. En als het anders gaat dan je dacht: nog een keer.\"</p><p>Juf Noor knikt. \"Zo werkt techniek.\"</p>",
  bso:"<p>Het laatste tandwiel klikt vast. Klik, klak, zoem! De Doe-machine draait weer!</p><p>\"Jullie zijn echte uitvinders!\" juicht Pip.</p><p>Meneer Tik drukt op de knop. Er komt limonade uit.</p>"
};
var REVEAL0={
  school:"<p>Klik, klak, zoem! De machine draait weer.</p><p>\"Jullie zijn echte uitvinders,\" zegt Pip. \"Eerst denken, dan doen!\"</p><p>Juf Noor steekt haar duim op.</p>",
  bso:"<p>Klik, klak, zoem! De machine draait weer.</p><p>\"Jullie zijn echte uitvinders!\" roept Pip.</p><p>Meneer Tik juicht!</p>"
};
var st=function(id,ico,dom,title,intro,out,inn,tip,lvl,more){return{id:id,ico:ico,dom:dom,title:title,intro:intro,act:{out:out,in:inn||out},tip:tip,lvl:lvl,more:more}};
var tx=function(q,a,hint){return{kind:"text",q:q,a:[].concat(a),hint:hint}};
var KEYS=[[6,8,10,12,15,18,20,24,30,36,40].map(function(n){return{s:n+" tanden",v:n}}),
 [12,18,24,32,36,48,54,60,72,84,96].map(function(n){return{s:n+" tanden",v:n}}),
 [["45 mm", 45], ["0,3 m", 300], ["8 cm", 80], ["12 cm", 120], ["9 mm", 9], ["1,5 m", 1500], ["250 mm", 250], ["3 cm", 30], ["60 cm", 600], ["0,75 m", 750], ["1 m", 1000], ["20 mm", 20]].map(function(a){return{s:a[0],v:a[1]}})];
var ch=function(q,a,hint,opts){return{kind:"choice",q:q,c:opts,a:a,hint:hint}};
var pics=function(q,a,hint,o1,o2){return{kind:"choice",q:q,c:[{e:o1[0],t:o1[1]},{e:o2[0],t:o2[1]}],a:a,hint:hint}};

var S=[
st("vallen","🍂","zwaartekracht","Alles valt naar beneden","KRAK! De Doe-machine van Uitvinder Pip staat stil. Alle tandwielen zijn eruit gesprongen. Wie proefjes doet als een echte uitvinder, vindt ze terug. Eerst: voorspellen. Dan: proberen!",
 "Pak een steentje en een blaadje. Voorspel: welke ligt het eerst op de grond? Laat ze tegelijk los van dezelfde hoogte.","Pak een gum en een vel papier. Voorspel: welke ligt het eerst op de grond? Laat ze tegelijk los. Maak daarna een prop van het papier en doe het nog eens.",
 ["Alles valt naar beneden. Dat komt door de zwaartekracht.","De aarde trekt aan alles. Lucht remt lichte, platte dingen af: daarom dwarrelt een blaadje.","Zonder lucht vallen alle dingen even snel, zwaar of licht. Op de maan landen een hamer en een veer tegelijk."],
 [pics("Wat ligt het eerst op de grond?",0,"Probeer het maar.",["🪨","het steentje"],["🍂","het blaadje"]),
  ch("Waarom valt een blaadje langzamer dan een steentje?",1,"Het blaadje is plat en licht.",["De aarde trekt er niet aan","De lucht remt het af","Het is groen"]),
  ch("Je laat op de maan een hamer en een veer tegelijk vallen. Wat gebeurt er?",2,"Op de maan is geen lucht.",["De hamer is eerst","De veer is eerst","Ze landen tegelijk"])],
 [[["Welke kant valt een appel op?",["naar beneden","omhoog"],"De aarde trekt alles naar zich toe."]],[["Wat valt sneller: een prop papier of een vel papier?",["de prop","het vel"],"De prop vangt minder lucht."]],[["Hoe heet de kracht waarmee de aarde aan je trekt?",["zwaartekracht","wrijving","magnetisme"],"Zonder zwaartekracht zou je zweven."]]]),
st("evenwicht","⚖️","evenwicht","Blijf in evenwicht","Een machine die omvalt, doet niets. Uitvinders zoeken daarom altijd het evenwicht.",
 "Ga op één been staan en tel tot tien. Doe nu je armen wijd: gaat het makkelijker? Probeer het ook met je ogen dicht.","Leg een liniaal of potlood op één vinger. Zoek het punt waar hij blijft liggen. Dat punt heet het zwaartepunt.",
 ["Met je armen wijd blijf je beter staan.","Elk ding heeft een zwaartepunt. Ondersteun je het daar, dan blijft het in evenwicht.","Hoe lager het zwaartepunt en hoe breder de voet, hoe stabieler. Daarom heeft een hijskraan een zwaar contragewicht."],
 [pics("Hoe sta je het stevigst?",0,"Probeer het allebei.",["🧍","op twee benen"],["🦩","op één been"]),
  ch("Waar moet je vinger onder een liniaal om hem in evenwicht te houden?",0,"Aan beide kanten even zwaar.",["in het midden","aan het uiteinde","maakt niet uit"]),
  ch("Waarom valt een racewagen niet snel om?",1,"Kijk hoe laag hij is.",["Hij is licht","Hij is laag en breed","Hij heeft vier wielen"])],
 [[["Wat doet een koorddanser met zijn armen?",["wijd houden","in zijn zakken stoppen"],"Zo houdt hij zijn evenwicht."]],[["Wat staat steviger?",["een brede lage vaas","een hoge smalle vaas"],"Laag en breed valt niet snel om."]],[["Waar ligt het zwaartepunt van een gelijkmatige liniaal van 30 cm?",["bij 15 cm","bij 10 cm","bij 30 cm"],"Precies in het midden."]]]),
st("wrijving","👟","wrijving","Glad of stroef?","Tandwielen moeten soepel draaien, maar je schoenen moeten juist grip hebben. Dat heeft allebei met wrijving te maken.",
 "Schuif met je schoen over de tegels en daarna over gras of zand. Waar gaat het stroef en waar glad?","Schuif een boek over de tafel en daarna over een kleed of je trui. Waar gaat het makkelijker?",
 ["Op glad glijd je, op ruw blijf je staan.","Wrijving is de kracht die schuiven tegenwerkt. Ruw geeft veel wrijving, glad weinig.","Wrijving maakt warmte: wrijf je handen maar. Smeerolie en kogellagers maken de wrijving in machines kleiner."],
 [pics("Waar glijd je het makkelijkst?",0,"Denk aan de winter.",["🧊","op ijs"],["🌱","op gras"]),
  ch("Waarom heeft een fietsband ribbels?",0,"Denk aan een natte weg.",["voor meer grip","om sneller te gaan","omdat het mooi is"]),
  ch("Wat doet olie in een machine?",1,"Onderdelen schuiven langs elkaar.",["Het maakt meer wrijving","Het maakt minder wrijving","Het geeft stroom"])],
 [[["Wrijf je handen snel over elkaar. Wat voel je?",["ze worden warm","ze worden koud"],"Wrijving maakt warmte."]],[["Wat remt een fiets af?",["wrijving van de remblokjes","de bel","het licht"],"De remblokjes drukken tegen de velg of de schijf."]],[["Waarom strooien we zand als het glad is?",["voor meer grip","voor de kleur"],"Zand maakt de weg ruw."]]]),
st("geluid","🎵","geluid","Geluid is trillen","De Doe-machine maakte altijd een vrolijk geluid. Maar wat is geluid eigenlijk?",
 "Leg je hand op je keel en neurie. Voel je het trillen? Tik daarna met een stokje tegen een hek, een paal en een boom: wat klinkt het hoogst?","Leg een liniaal half over de tafelrand, houd hem stevig vast en tokkel. Maak het stuk dat uitsteekt korter: wat hoor je?",
 ["Geluid is trillen. Voel maar aan je keel!","Trilt iets snel, dan hoor je een hoge toon. Trilt het langzaam, dan een lage.","Geluid reist door lucht met ongeveer 340 meter per seconde. Door water en staal gaat het nog sneller."],
 [pics("Wat voel je aan je keel als je neuriet?",0,"Leg je hand erop.",["〰️","het trilt"],["🧊","het wordt koud"]),
  ch("De liniaal steekt korter uit. Hoe klinkt de toon?",0,"Kort trilt snel.",["hoger","lager","hetzelfde"]),
  tx("Geluid gaat 340 meter per seconde. Je hoort de donder 3 seconden na de bliksem. Hoeveel meter ver is het onweer?",["1020"],"3 keer 340.")],
 [[["Kun je geluid voelen?",["ja, als trilling","nee, nooit"],"Geluid is trillende lucht."]],[["Wat klinkt lager?",["een dikke lange snaar","een dunne korte snaar"],"Groot en lang trilt langzaam."]],[["Waarom hoor je in de ruimte niets?",["er is geen lucht om te trillen","het is er te koud","het is te ver"],"Geluid heeft een stof nodig om doorheen te reizen."]]]),
st("bouwen","🏗️","stevig bouwen","De sterke driehoek","Een machine heeft een stevig frame nodig. Welke vorm is het sterkst?",
 "Zoek driehoeken in bouwwerken: een hek, een brug, een hijskraan, een dak, een fiets. Hoeveel kun je er vinden?","Leg een vel papier als brug tussen twee boeken: het zakt door. Vouw het nu als een harmonica en probeer het weer. Wat kan het dragen?",
 ["Een driehoek is een sterke vorm.","Een vierkant kun je scheef duwen, een driehoek niet. Daarom zitten er schuine balken in hekken en bruggen.","Vorm geeft sterkte: een gevouwen of gebogen plaat draagt veel meer dan een vlakke. Zo werken golfkarton en boogbruggen."],
 [pics("Welke vorm is het sterkst?",0,"Kijk naar een dak.",["🔺","de driehoek"],["⬜","het vierkant"]),
  ch("Waarom zit er een schuine balk in een hek?",1,"Zo ontstaan er driehoeken.",["voor de sier","dan kan het niet scheefzakken","dan is het lichter"]),
  ch("Waarom is golfkarton sterker dan een vlak vel karton?",0,"Kijk naar de zijkant.",["door de gevouwen laag ertussen","het is zwaarder","het is natter"])],
 [[["Waar zie je een driehoek?",["in een dak","in een bal"],"Een puntdak is een driehoek."]],[["Wat draagt meer: een plat vel of een harmonica-vel?",["het harmonica-vel","het platte vel"],"De vouwen maken het stijf."]],[["Welke brug gebruikt kabels om het wegdek te dragen?",["een hangbrug","een boogbrug","een ophaalbrug"],"De kabels hangen aan hoge torens."]]]),
{id:"wiel",ico:"🚲",dom:"het wiel",title:"Het wiel",intro:"Het wiel is een van de slimste uitvindingen ooit. Rollen gaat veel lichter dan schuiven.",
 act:{out:"Tel samen alle wielen die je vanaf hier kunt zien: fietsen, auto's, kinderwagens, containers.",in:"Tel alle wielen in het lokaal of de gang: stoelen, karretjes, kasten, speelgoed."},
 tip:["Rollen gaat makkelijker dan schuiven.","Een wiel draait om een as. Door te rollen is er veel minder wrijving dan bij schuiven.","Een groot wiel komt per rondje verder dan een klein wiel: de omtrek is ruim 3 keer de diameter."],
 lvl:[{kind:"count",pre:"Hoeveel wielen telden jullie?",fn:function(x){return{kind:"choice",q:x+" wielen. Is dat meer of minder dan 10?",c:[{e:"🔼",t:"Meer dan 10"},{e:"🔽",t:"Minder dan 10"}],a:x>10?0:1}},hint:"Tel tot 10. Had je er meer?"},
      {kind:"count",pre:"Hoeveel wielen telden jullie?",fn:function(x){return{q:"Stel: er staan "+x+" fietsen. Hoeveel wielen is dat?",a:[String(x*2)]}},hint:"Elke fiets heeft twee wielen."},
      {kind:"count",pre:"Hoeveel wielen telden jullie?",fn:function(x){return{q:"Een fietswiel heeft 36 spaken. Hoeveel spaken hebben "+x+" wielen?",a:[String(x*36)]}},hint:"Wielen keer 36."}],
 more:[[["Wat rolt?",["een bal","een doos"],"Rond rolt."]],[["Hoeveel wielen heeft een driewieler?",["3","2","4"],"Drie: het zit in de naam."]],[["Een wiel heeft een diameter van 1 meter. Hoe ver rolt het ongeveer in één rondje?",["ruim 3 meter","1 meter","10 meter"],"De omtrek is pi (3,14) keer de diameter."]]]},
st("hefboom","🎢","de hefboom","De wip","Met een hefboom til je iets zwaars op met weinig kracht. Een wip is er een, en een schaar en een deurklink ook.",
 "Duw een hek of deur open vlak bij het scharnier, en daarna bij de klink. Wat gaat lichter? Is er een wip in de buurt: waar moet de zwaarste zitten?","Duw de deur open vlak bij het scharnier, en daarna bij de klink. Wat gaat lichter? Maak daarna een wip van een liniaal over een potlood.",
 ["Met een lange stok til je iets zwaars makkelijk op.","Een hefboom heeft een draaipunt. Hoe verder van het draaipunt je duwt, hoe minder kracht je nodig hebt.","Hefboomwet: kracht keer arm is aan beide kanten gelijk. Twee keer zo ver van het draaipunt is half zo veel kracht."],
 [pics("Op de wip: wie gaat omlaag?",0,"De zwaarste.",["🐘","de olifant"],["🐭","de muis"]),
  ch("Waar duw je een zware deur het makkelijkst open?",1,"Ver van het draaipunt.",["bij het scharnier","bij de klink","in het midden"]),
  tx("Op een wip zit een kind van 40 kilo op 1 meter van het midden. Op hoeveel meter moet een kind van 20 kilo zitten voor evenwicht?",["2"],"Kracht keer arm: 40 × 1 = 20 × ?")],
 [[["Wat is een wip?",["een plank die kantelt","een glijbaan"],"De wip draait om het midden."]],[["Welk gereedschap is een hefboom?",["een schaar","een spijker","een liniaal"],"Een schaar bestaat uit twee hefbomen met één draaipunt."]],[["Waarom heeft een kruiwagen lange handvatten?",["dan til je met minder kracht","dan is hij mooier","dan rolt hij sneller"],"De handvatten zijn de lange arm van de hefboom."]]]),
st("lucht","🎈","lucht","Lucht kan duwen","Je ziet hem niet, maar hij is overal: lucht. Uitvinders gebruiken lucht voor ballonnen, parachutes en vliegtuigen.",
 "Ren met je jas open of met een groot blad voor je: voel je de lucht duwen? Blaas daarna een blaadje van je hand.","Wapper met een schrift: voel je de wind? Laat een vel papier plat vallen en daarna als prop. Wat is het verschil?",
 ["Lucht zie je niet, maar je kunt hem voelen.","Lucht neemt ruimte in en kan duwen. Daarom zakt een parachute langzaam.","Snel stromende lucht heeft een lagere druk. Zo krijgt een vliegtuigvleugel zijn draagkracht."],
 [pics("Wat zit er in een ballon?",0,"Je blaast het erin.",["💨","lucht"],["💧","water"]),
  ch("Waarom zakt een parachutist langzaam?",0,"Het doek is heel groot.",["De parachute vangt veel lucht","De parachute is licht","Het waait altijd"]),
  ch("Wat houdt een vliegtuig in de lucht?",2,"Kijk naar de vorm van de vleugel.",["de motoren duwen het omhoog","het is lichter dan lucht","de lucht die langs de vleugels stroomt"])],
 [[["Kun je lucht voelen?",["ja, als het waait","nee, nooit"],"Wind is bewegende lucht."]],[["Wat vangt de meeste lucht?",["een open paraplu","een dichte paraplu"],"Een groot oppervlak vangt veel lucht."]],[["Waarom zit een wielrenner diep gebogen?",["voor minder luchtweerstand","om beter te zien","om warm te blijven"],"Klein oppervlak, minder lucht om weg te duwen."]]]),
st("licht","🔦","licht en schaduw","Licht en schaduw","Licht gaat altijd rechtdoor. Staat er iets in de weg, dan krijg je een schaduw.",
 "Zoek je schaduw, of die van een paal. Maak hem zo groot en zo klein als je kunt. Geen zon? Zoek dan drie dingen waar je doorheen kunt kijken.","Schijn met de lamp van de telefoon op je hand bij de muur. Houd je hand dicht bij de lamp en daarna ver weg. Wat doet de schaduw?",
 ["Licht gaat rechtdoor. Waar het niet bij kan, is schaduw.","Dicht bij de lamp is je schaduw groot, ver weg klein. Door glas gaat licht heen, door hout niet.","Een spiegel kaatst licht terug onder dezelfde hoek als waarmee het aankomt. Licht gaat 300.000 kilometer per seconde."],
 [pics("Wat heb je nodig voor een schaduw?",0,"Zonder dit is het donker.",["💡","licht"],["🌧️","regen"]),
  ch("Je houdt je hand dichter bij de lamp. Wat doet de schaduw op de muur?",0,"Probeer het met de telefoonlamp.",["Hij wordt groter","Hij wordt kleiner","Hij verdwijnt"]),
  ch("Een lichtstraal valt onder een hoek van 30 graden op een spiegel. Onder welke hoek kaatst hij terug?",0,"Hoek van inval is hoek van terugkaatsing.",["30 graden","60 graden","90 graden"])],
 [[["Wanneer zie je je schaduw?",["als de zon schijnt","in het donker"],"Zonder licht geen schaduw."]],[["Hoe heet iets waar licht doorheen gaat?",["doorzichtig","ondoorzichtig"],"Glas en water zijn doorzichtig."]],[["Wat is sneller: licht of geluid?",["licht","geluid"],"Daarom zie je de bliksem eerst en hoor je de donder later."]]]),
st("stroom","⚡","elektriciteit","Stroom","De Doe-machine draait op stroom. Stroom is handig, maar ook gevaarlijk: kom nooit aan stopcontacten, kasten of draden.",
 "Zoek vijf dingen die op stroom werken: een lantaarnpaal, een stoplicht, een deurbel, een laadpaal. Blijf van kasten en draden af!","Wrijf een liniaal of ballon over je trui of je haar en houd hem bij kleine snippers papier. Wat gebeurt er? Steek nooit iets in een stopcontact!",
 ["Een lamp heeft stroom nodig. Kom nooit aan een stopcontact.","Stroom loopt alleen in een gesloten kring: van de batterij door de lamp en weer terug. Een schakelaar opent of sluit de kring.","Metalen geleiden stroom, plastic en rubber isoleren. Daarom zit er plastic om een snoer."],
 [pics("Wat heeft stroom nodig?",0,"Het geeft licht.",["💡","een lamp"],["🪨","een steen"]),
  ch("Wanneer brandt het lampje?",0,"De stroom moet rond kunnen.",["als de kring gesloten is","als de kring open is","altijd"]),
  ch("Waarom zit er plastic om een stroomdraad?",1,"Plastic geleidt niet.",["voor de kleur","plastic houdt de stroom binnen","plastic maakt de stroom sterker"])],
 [[["Waar zit stroom in?",["in een batterij","in een boterham"],"Een batterij is een doosje met energie."]],[["Wat doet een schakelaar?",["hij opent en sluit de kring","hij maakt stroom"],"Uit: de kring is open en er loopt geen stroom."]],[["Welke stof geleidt stroom goed?",["koper","rubber","glas"],"Daarom zijn stroomdraden van koper."]]]),
st("water","💧","drijven en zinken","Drijven of zinken?","Sommige dingen blijven drijven en andere zinken als een baksteen. Hoe zit dat?",
 "Zoek een plas of een emmer water (blijf weg van sloten en vijvers). Voorspel en probeer: drijft een blaadje? Een takje? Een steentje? Geen water: voorspel het dan samen.","Vul een bekertje met water. Voorspel en probeer: drijft een paperclip? Een potloodstompje? Een gum? Een propje papier?",
 ["Sommige dingen drijven, andere zinken.","Het gaat niet om groot of klein: hout drijft, steen zinkt. Het gaat om hoe zwaar iets is voor zijn grootte.","Iets drijft als het een lagere dichtheid heeft dan water. Een stalen schip drijft doordat het hol is en veel water wegduwt."],
 [pics("Wat blijft drijven?",0,"Denk aan een bootje.",["🪵","een takje"],["🪨","een steentje"]),
  ch("Een grote boomstam en een kleine knikker gaan het water in. Wat gebeurt er?",1,"Het gaat niet om groot of klein.",["Allebei zinken","De stam drijft, de knikker zinkt","De stam zinkt, de knikker drijft"]),
  ch("Waarom drijft een zwaar stalen schip?",0,"Het is hol.",["Het duwt veel water weg","Staal is lichter dan water","Het vaart heel snel"])],
 [[["Wat doet een badeendje in bad?",["drijven","zinken"],"Het zit vol lucht."]],[["Wat drijft op water?",["olie","zand"],"Olie is lichter dan water."]],[["Waarin drijf je makkelijker?",["in zout zeewater","in zoet water"],"Zout water heeft een hogere dichtheid."]]]),
st("duwen","💪","krachten","Duwen en trekken","Niets beweegt vanzelf. Er is altijd een kracht nodig: duwen, trekken, tillen.",
 "Duw met twee handen tegen een muur of boom. Beweegt hij? Voel je dat de muur terugduwt? Doe daarna met z'n tweeën handje-drukken met gestrekte armen.","Duw met twee handen tegen de muur. Beweegt hij? Voel je dat de muur terugduwt? Doe daarna met z'n tweeën handje-drukken met gestrekte armen.",
 ["Duwen en trekken zijn krachten.","Een kracht kan iets laten bewegen, afremmen of van vorm veranderen. Duw jij tegen de muur, dan duwt de muur even hard terug.","Krachten meet je in newton. Om 1 kilo op te tillen heb je op aarde ongeveer 10 newton nodig."],
 [pics("Hoe krijg je een deur open?",0,"Gebruik je handen.",["👐","duwen of trekken"],["👀","ernaar kijken"]),
  ch("Twee teams trekken even hard aan een touw. Wat gebeurt er?",2,"De krachten zijn gelijk.",["Links wint","Rechts wint","Het touw blijft op zijn plek"]),
  tx("Voor 1 kilo heb je ongeveer 10 newton nodig. Hoeveel newton heb je nodig om een tas van 6 kilo op te tillen?",["60"],"6 keer 10.")],
 [[["Wat doe je met een slee in de sneeuw?",["trekken","opeten"],"Trekken is een kracht."]],[["Wat kan een kracht doen met klei?",["de vorm veranderen","de kleur veranderen"],"Duwen vervormt de klei."]],[["In welke eenheid meet je kracht?",["newton","meter","liter"],"Genoemd naar Isaac Newton."]]]),
st("helling","⛰️","de helling","De helling","Een helling is een slimme uitvinding: je komt omhoog zonder te tillen.",
 "Zoek een helling: een oprit, een rolstoelhelling, een glijbaan. Loop erover omhoog en stap daarna ergens in één keer een trede op. Wat is lichter?","Leg een boek schuin tegen een stapel en laat een potlood of knikker rollen. Maak de helling steiler: wat gebeurt er?",
 ["Over een helling ga je makkelijk omhoog.","Een helling maakt tillen lichter, maar de weg wordt wel langer.","Wat je wint aan kracht, verlies je aan afstand. Een schroef is een helling die om een pen is gewikkeld."],
 [pics("Waar rolt een bal vanzelf?",0,"Hij gaat naar beneden.",["⛰️","van een helling"],["⬜","op een vlakke vloer"]),
  ch("Waarom heeft een gebouw een rolstoelhelling?",0,"Een trap kan een rolstoel niet op.",["Omhoog rollen kost minder kracht dan tillen","Het is korter dan de trap","Het staat mooi"]),
  ch("Je maakt een helling twee keer zo lang voor dezelfde hoogte. Wat gebeurt er met de kracht die je nodig hebt?",1,"Langer is lichter.",["Die wordt twee keer zo groot","Die wordt ongeveer half zo groot","Die blijft gelijk"])],
 [[["Wat is een glijbaan?",["een helling","een wip"],"Je glijdt schuin naar beneden."]],[["Hoe rolt een bal op een steile helling?",["sneller","langzamer"],"Hoe steiler, hoe sneller."]],[["Welk voorwerp is eigenlijk een helling?",["een schroef","een hamer","een liniaal"],"De schroefdraad is een helling die ronddraait."]]]),
st("magneet","🧲","magneten","De magneet","In de motor van de Doe-machine zitten magneten. Waar plakt een magneet aan, en waaraan niet?",
 "Met een magneet: test een hek, een lantaarnpaal, een blikje, een sleutel. Zonder magneet: wijs vijf dingen aan en voorspel of een magneet eraan blijft plakken.","Met een magneet: test paperclips, een schaar, een gum, een sleutel. Zonder magneet: zoek de magneetjes op het whiteboard en voorspel waar ze nog meer blijven plakken.",
 ["Een magneet plakt aan ijzer.","Een magneet trekt ijzer en staal aan, maar geen hout, plastic, papier of aluminium. Hij heeft twee polen: noord en zuid.","Gelijke polen stoten elkaar af, ongelijke trekken elkaar aan. Met stroom maak je een elektromagneet, zoals in een motor."],
 [pics("Wat plakt aan een magneet?",0,"Het is van ijzer.",["📎","een paperclip"],["📄","een vel papier"]),
  ch("Wat trekt een magneet niet aan?",2,"Niet elk metaal is ijzer.",["een stalen schaar","een ijzeren spijker","aluminiumfolie"]),
  ch("Je houdt twee noordpolen bij elkaar. Wat gebeurt er?",0,"Gelijk stoot af.",["Ze stoten elkaar af","Ze trekken elkaar aan","Er gebeurt niets"])],
 [[["Plakt een magneet aan hout?",["nee","ja"],"Alleen aan ijzer en staal."]],[["Hoeveel polen heeft een magneet?",["2","1","4"],"Een noordpool en een zuidpool."]],[["Waar zit een elektromagneet in?",["in een elektromotor","in een potlood","in een fietsband"],"Stroom door een spoel maakt een magneet die je aan en uit kunt zetten."]]])
];
var ORDER_KORT=["vallen","evenwicht","wrijving","geluid","bouwen","wiel"];
return{lang:"nl",T:T,TYPES:TYPES,TIK:TIK,NOOR:NOOR,NUL:NUL,ROOMS:ROOMS,OPEN:OPEN,OPEN0:OPEN0,CLIFF:CLIFF,CLIFFLAST:CLIFFLAST,REVEAL:REVEAL,REVEAL0:REVEAL0,S:S,KORT:ORDER_KORT,KEYS:KEYS,FREE:false,
  LEADNOTE:"Proefjestas per team (mag, hoeft niet): een vel papier, een liniaal, een potlood, een bekertje of flesje water en als het kan een magneet en een ballon. Elk station heeft een buiten- en een binnenproefje; zonder spullen kan het team voorspellen en overleggen. Veiligheid: niet bij sloten of vijvers, van stopcontacten, kasten en draden afblijven, geen proefjes met vuur. Laat kinderen steeds eerst voorspellen en pas daarna proberen. Kleuters en groep 3 doen op elke plek een doe-opdracht en drie spelletjes zonder leeswerk. Bij 'Het wiel' typt het team zijn eigen telling.",
  LES:[
   {intro:["Vraag: wat is een uitvinder? Welke uitvinding gebruik jij elke dag?","Oefen het woord voorspellen: laat een vel papier en een gum vallen. Wat denken de kinderen vooraf?","Teams van 4–6 met een volwassene, één telefoon per team, zaakcode invullen. Zet voorlezen aan."],
    na:["Welk proefje was het leukst? Wat gebeurde er?","Wat ging anders dan je dacht? Bespreek dat een foute voorspelling ook iets leert.","Bouw samen een brug van papier tussen twee stapels boeken. Welke draagt de meeste gummen?","Thuisopdracht: zoek thuis drie dingen met een wiel."],
    doelen:"Groep 4 (kleuters en groep 3 spelen de spelversie): ervaren van zwaartekracht, evenwicht, wrijving, geluid en stevige vormen; voorspellen en uitproberen."},
   {intro:["Bespreek de stappen van een proefje: vraag, voorspelling, proberen, kijken, uitleggen.","Laat een hefboom zien met een liniaal en een potlood. Waar moet je duwen?","Teams van 4–6, één telefoon per team, zaakcode invullen. Afspraak: iedereen voorspelt eerst hardop."],
    na:["Laat elk team één proefje aan de klas uitleggen: wat dachten we, wat zagen we, hoe komt het?","Onderzoek drijven en zinken met tien voorwerpen en een tabel: voorspelling en uitkomst.","Bouw een stroomkring met batterij, lampje en schakelaar als de school die heeft.","Verdieping: ontwerp een knikkerbaan met een helling, een bocht en een wip."],
    doelen:"Groep 5–6: krachten (zwaartekracht, wrijving, hefboom, helling), geluid en licht, drijven en zinken, de gesloten stroomkring, magnetisme; onderzoeken volgens voorspellen, proberen en verklaren."},
   {intro:["Vraag: wat is het verschil tussen een mening en een meting? Bespreek eerlijk testen: één ding tegelijk veranderen.","Herhaal de eenheden: newton, meter per seconde, millimeter, centimeter, meter.","Teams van 4–6, één telefoon per team, zaakcode invullen. Wie niet typt, controleert de berekening."],
    na:["Laat teams de hefboomwet testen met een liniaal en muntjes en de uitkomst in een tabel zetten.","Bespreek dichtheid: waarom drijft een stalen schip en zinkt een stalen kogel?","Ontwerpopdracht: bouw van drie vellen papier en plakband de sterkste brug. Test eerlijk en verbeter het ontwerp.","Verdieping: zoek uit hoe een elektromotor werkt en waar thuis motoren in zitten."],
    doelen:"Groep 7–8: hefboomwet en hellend vlak, luchtweerstand, geluidssnelheid, terugkaatsing van licht, dichtheid, geleiders en isolatoren, elektromagneet; rekenen met kracht en snelheid; onderzoeken en ontwerpen."}
  ]}
})();
