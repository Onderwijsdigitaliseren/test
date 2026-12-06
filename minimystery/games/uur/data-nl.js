/* Koekoek! Hoe laat is het? – MiniMystery Educatie (klokkijken en tijd, kleuters t/m groep 8). Teksten en tijdstations (NL).
   Koekoek, de vogel van de grote klok, is weggevlogen omdat niemand meer op de klok keek. Alle klokken staan stil.
   Op elke plek laat het team zien dat het de tijd kan lezen en ermee kan rekenen. Elk station geeft een tijdsleutel (een tijd);
   in de finale zetten ze de tijden van vroeg naar laat: dan loopt de klok weer.
   Zelfde motor en opbouw als games/reken (dit bestand wordt gemaakt uit de reken-data: zie claude/klokkijken.md). */
window.KK_DATA=(function(){
var Y=new Date().getFullYear();
var T={
  today:"Start de zaak van vandaag",extra:"Extra zaak",voice:"Voorlezen",voiceOn:"Voorlezen staat aan",voiceOff:"Voorlezen staat uit",
  start:"Open het tijdstation",next:"Verder ▸",back:"Terug",close:"Sluiten",cancel:"Annuleren",ok:"Controleer ▸",listen:"Voorlezen",
  loc:"Waar zijn jullie? De telefoon vraagt om je locatie.",pois:"Juf Noor zoekt rekenstations in de buurt…",nomap:"De kaartdienst is druk. We spelen op een getekende plattegrond.",
  noGps:"Deze telefoon heeft geen gps.",denied:"De locatie staat uit. Zet hem aan in de instellingen, of speel zonder kaart.",fail:"Dat lukte niet",
  corner:"Hoek",task:"Station {i} van {n}",clue:"Tijdsleutel {n} van {t}",
  near:"Volgend station op {d} m",warm:"Warm! Nog {d} m",hot:"Heet! Hier staat een station",radarAll:"Alle tijdsleutels! Naar de grote klok.",
  here:"Hier is een rekenstation",look:"Open het station",walk:"Loop erheen",gps:"We staan er echt (gps twijfelt)",
  notebook:"Tijdboekje",nbK:"Tijdsleutels",nbM:"Jullie metingen",nbNone:"Nog niets gevonden. Loop naar het eerste station.",
  menu:"Menu",mBack:"Terug naar de zaak",mHome:"Pauze, later verder",mWipe:"Deze zaak wissen",mLead:"Begeleidersblad",saved:"Opgeslagen. Je kunt later verdergaan.",
  wipe:"Wissen",wipeY:"Deze zaak wissen",wipeAll:"Alles wissen (ook het archief)",wipeQ:"Zaak wissen?",wipeT:"De voortgang is dan weg.",allQ:"Alles wissen?",allT:"Zaak, archief en instellingen worden gewist.",allY:"Ja, alles wissen",wiped:"Gewist",
  dH:"Zaakcode invullen",dT:"Met een zaakcode spelen meer telefoons dezelfde zaak: dezelfde plekken, dezelfde stations. Elke klas of groep krijgt zo één zaak voor alle teams.",dGo:"Zaak ophalen",dBad:"Die code kennen we niet. Codes beginnen met KK.",
  demoCase:"Proefronde · getekende stad",demoTip:"Tik op een plek op de kaart: jullie groepje loopt er vanzelf heen.",
  howH:"Hoe werkt het?",
  won:"Cijfers terug",dipBtn:"Diploma (A4)",dipH:"Diploma Rekenspeurder",dipNote:"Printen of opslaan. Eén per team, of print er voor elk kind een.",leadBtn:"Begeleidersblad",home:"Naar het begin",dl:"Opslaan",shareBtn:"Delen",copied:"Gekopieerd",
  shareTxt:"Wij hebben Koekoek teruggehaald! Zaak {c} · {s} · {m} min. ",missed1:"Zonder hints: drie sterren.",
  pzT:"Overleg samen. Eén iemand typt.",wrong:"Nog niet goed. Reken nog eens samen.",wrongHint:"Nog niet goed. Pak de hint, of reken nog eens samen.",hintBtn:"💡 Hint",hintUsed:"Hint gebruikt",
  countGo:"Ingevuld ▸",photoGo:"📷 Maak de foto",photoAgain:"Nog een keer",photoOk:"Dit is hem! ▸",photoKeep:"De foto blijft op deze telefoon.",
  keyGet:"Een tijdsleutel:",tipH:"Kloktip",
  finH:"De grote klok",finT:"Tik jullie tijdsleutels aan van vroeg naar laat. Klopt de volgorde, dan loopt de klok weer.",finT0:"Tik de tijden aan: eerst de vroegste, dan steeds een latere.",finBad:"Die is niet de vroegste die overblijft. Begin opnieuw.",finHint:"Kijk eerst naar het uur. Zijn de uren gelijk? Kijk dan naar de minuten.",finHint0:"De vroegste tijd eerst. Welke komt het eerst op de klok?",finNot:"Eerst alle stations doen. Nog {n} te gaan.",finOk:"TIK, TAK! De grote klok loopt weer. Koekoek is terug!",
  stripT:"Zaak {c}",keysBar:"Tijdsleutels",
  gbH:"In het gebouw",gbT:"Kies de plekken in jullie school. De begeleider hangt op elke plek een kaartje met een code (printen via het begeleidersblad). Teams gaan naar de plek en typen de code.",gbNoCards:"Zonder kaartjes (teams drukken zelf op 'We zijn er')",gbGo:"Zaak starten",gbMin:"Kies minstens {n} plekken (of de plekken worden herhaald).",
  gbGoto:"Ga naar:",gbCode:"Typ de code van het kaartje op die plek",gbHere:"We zijn er ▸",gbBad:"Die code hoort niet bij deze plek. Kijk nog eens op het kaartje.",gbCards:"Plekkaartjes (ophangen)",gbCardT:"Rekenstation",
  leadH:"Begeleidersblad",leadT:"Alleen voor de begeleider. Dit blad hoort bij deze zaakcode: alle teams met deze code krijgen precies deze stations.",leadTeams:"Teamstand (zelf bijhouden)",leadTeam:"Team",leadDone:"Klaar om",leadPrint:"Printen",leadCode:"Zaakcode",
  lvl:["groep 4","groep 5–6","groep 7–8","kleuters","groep 3"],
  nw:{6:"zes",8:"acht",10:"tien"},
  clockQ:["Hoe laat is het op deze klok?","Hoe laat is het op deze klok? Typ als uu:mm, bijvoorbeeld 8:15.","Hoe laat is het op deze klok? Typ als uu:mm, bijvoorbeeld 8:35."],
  kv:{fp:["Fietsenstalling","Bushalte","Speeltuin","Schoolplein","Brug","Park","Kerk","Plein","Winkel","Brievenbus","Kiosk","Bankje"],
    all:"Alle tijdsleutels! Naar de klok.",near:"Station op {d} m",cold:"Koud… loop een andere kant op",cool:"Lauw. Dichterbij komt-ie",warm:"Warm! Goed zo!",hot:"HEET! Kijk om je heen!",here:"Hier is het station!",first:"Loop maar, het kompas wijst de weg",noDir:"Loop een stukje, dan weet het kompas de richting",
    map:"Plattegrond",kids:"Verhaalkaart",mapTip:"De echte plattegrond. Tik op Verhaalkaart voor de kindertekening.",goDemo:"We lopen (nep) naar {p}…",inSteps:"Nog {n} stappen",
    mNoMap:"Verder zonder kaart (zelfde zaak)",switched:"Verder zonder kaart. Dezelfde zaak, dezelfde stations.",virtOut:"Geen plattegrond van de buurt gevonden. Jullie lopen op de verhaalkaart: de pijl en warm/koud wijzen de weg.",
    noMapQ:"Geen locatie vandaag?",noMapT:"De telefoon geeft geen locatie door. Jullie kunnen dezelfde zaak zonder kaart spelen: de stations komen dan achter elkaar en jullie lopen zelf naar een nieuwe plek.",noMapGo:"Verder zonder kaart",
    inH:"Binnen: lopen op de plaats",inT:"Jullie lopen op de verhaalkaart. Loop op de plaats (of door de ruimte) met de telefoon in je hand; elke stap telt. Lukt dat niet, dan lopen de stappen vanzelf.",inSensor:"Echte stappen tellen",inTempo:"Stappen lopen vanzelf",inNoSensor:"Geen bewegingssensor gevonden. De stappen lopen nu vanzelf."}
};
var TYPES={kerk:"de kerk",hotel:"het hotel",bank:"de bank",apotheek:"de apotheek",cafe:"het café",bieb:"de bibliotheek",park:"het park",school:"de school",kunst:"het kunstwerk",tank:"het tankstation",winkel:"de winkel",halte:"de bushalte",post:"de brievenbus",bankje:"het bankje",hoek:"de hoek"};
var TIK="Meneer Tik",NOOR="Juf Noor",NUL="Koekoek";
var ROOMS=["De hal bij de ingang","De aula","De gymzaal","De bibliotheek of leeshoek","De trap","Bij de lerarenkamer","De keuken","Het schoolplein","Een kleuterlokaal","Een bovenbouwlokaal","Bij de directiekamer","De fietsenstalling","Het speellokaal","De kapstokken"];
var OPEN={
  school:"Vanmorgen bleef het stil in de toren. Geen koekoek om negen uur, geen koekoek om tien uur. Op de deur van de grote klok hing een briefje: \"Niemand kijkt nog naar mij. Iedereen vraagt het aan een telefoon. Ik ben weg. – Koekoek.\" En nu staan alle klokken stil. Jullie gaan Koekoek laten zien dat jullie de klok wél kunnen lezen. Op {N} plekken staat een tijdstation. Elk station geeft een tijdsleutel. Met alle sleutels op volgorde, van vroeg naar laat, loopt de grote klok weer.",
  bso:"Het is stil in de toren. Geen koekoek! Op de deur van de grote klok hangt een briefje: \"Niemand kijkt nog naar mij. Ik ben weg. – Koekoek.\" En nu staan alle klokken stil. Hoe laat is het? Geen idee! Jullie gaan Koekoek terughalen. Op {N} plekken staat een tijdstation. Elk station geeft een tijdsleutel. Alle sleutels van vroeg naar laat: dan tikt de klok weer."
};
var OPEN0={
  school:"Koekoek is weg! Hij woonde in de grote klok. Maar niemand keek meer op de klok. Nu staan alle klokken stil. Op {N} plekken staat een tijdstation. Daar laten jullie zien dat jullie kunnen klokkijken. Elk station geeft een tijd. Alle tijden van vroeg naar laat: dan loopt de klok weer.",
  bso:"Koekoek is weg! Hij woonde in de grote klok. Nu staan alle klokken stil. Op {N} plekken staat een tijdstation. Daar kijken jullie op de klok. Elk station geeft een tijd. Alle tijden van vroeg naar laat: dan loopt de klok weer!"
};
var CLIFF=["Hoor je dat? Heel in de verte: koekoek!","Goed gekeken. Zo lees je de klok.","Weer een tijdsleutel. Bewaar hem in het tijdboekje.","Er zit een veertje op de stoep. Koekoek is hier geweest.","De wijzers trillen al een beetje.","Op naar het volgende station!"];
var CLIFFLAST="Dat was het laatste station! Nu alle tijdsleutels van vroeg naar laat, dan loopt de klok weer.";
var REVEAL={
  school:"<p>TIK. TAK. De wijzers van de grote klok komen in beweging. Het luikje klapt open en daar is hij: \"Koekoek! Koekoek!\"</p><p>\"Jullie kunnen het dus wel,\" zegt Koekoek. \"Hele uren, halve uren, kwartieren, zelfs de tijd op het station. Dan blijf ik.\"</p><p>Juf Noor kijkt omhoog. \"Precies op tijd,\" zegt ze. \"Het is pauze.\"</p>",
  bso:"<p>TIK. TAK! De wijzers draaien weer. Het luikje vliegt open: \"Koekoek! Koekoek!\"</p><p>\"Jullie kunnen klokkijken!\" roept Koekoek. \"Dan blijf ik in mijn klok.\"</p><p>Meneer Tik kijkt op zijn horloge en grijnst. \"Precies op tijd voor limonade.\"</p>"
};
var REVEAL0={
  school:"<p>TIK, TAK! De klok loopt weer. Het luikje gaat open: \"Koekoek!\"</p><p>\"Jullie kunnen klokkijken,\" zegt Koekoek. \"Dan blijf ik.\"</p><p>Juf Noor lacht. Het is precies pauze!</p>",
  bso:"<p>TIK, TAK! De klok loopt weer. Het luikje gaat open: \"Koekoek!\"</p><p>\"Jullie kunnen klokkijken! Dan blijf ik.\"</p><p>Meneer Tik grijnst. Tijd voor limonade!</p>"
};
var st=function(id,ico,dom,title,intro,out,inn,tip,lvl,more){return{id:id,ico:ico,dom:dom,title:title,intro:intro,act:{out:out,in:inn||out},tip:tip,lvl:lvl,more:more}};
var tx=function(q,a,hint){return{kind:"text",q:q,a:[].concat(a),hint:hint}};
var mins=function(h,m){return h*60+m};
var K0=[],hh;for(hh=1;hh<=11;hh++){K0.push({s:hh+" uur",v:mins(hh,0)});K0.push({s:"half "+(hh+1),v:mins(hh,30)})}
var KEYS=[K0,
  [["5 over 1",1,5],["kwart over 2",2,15],["10 voor 3",2,50],["kwart voor 4",3,45],["20 over 4",4,20],["half 6",5,30],["5 voor 6",5,55],["kwart over 7",7,15],["10 over 8",8,10],["kwart voor 9",8,45],["half 10",9,30],["5 over 10",10,5],["20 voor 11",10,40],["kwart over 11",11,15],["10 voor 12",11,50]].map(function(a){return{s:a[0],v:mins(a[1],a[2])}}),
  ["00:20","06:35","07:50","09:05","10:40","11:55","12:20","13:10","14:45","15:25","16:30","17:55","18:15","19:40","20:05","21:50","22:35","23:10"].map(function(t){var p=t.split(":");return{s:t,v:mins(+p[0],+p[1])}})
];
var ch=function(q,a,hint,opts){return{kind:"choice",q:q,c:opts,a:a,hint:hint}};
var pics=function(q,a,hint,o1,o2){return{kind:"choice",q:q,c:[{e:o1[0],t:o1[1]},{e:o2[0],t:o2[1]}],a:a,hint:hint}};

var S=[
st("wijzers","🕐","klokkijken","De twee wijzers","Koekoek is weggevlogen en nu kijkt niemand meer op de klok. Laat zien dat jullie het nog kunnen! De kleine wijzer wijst het uur aan, de grote wijzer de minuten.",
 "Maak samen een klok: ga in een kring staan, twee kinderen zijn de wijzers. Zet de klok op 3 uur. En op 9 uur.","",
 ["De kleine wijzer is de uurwijzer. Staat de grote op de 12, dan is het een heel uur.","De grote wijzer op de 3 is kwart over, op de 6 half, op de 9 kwart voor.","Elk cijfer is 5 minuten voor de grote wijzer. Op de 7: 7 × 5 = 35 minuten."],
 [{kind:"clock",hint:"Kijk naar de korte wijzer: op welk cijfer wijst hij?"},{kind:"clock",hint:"Korte wijzer = uur. Lange wijzer op 3 = kwart over, op 6 = half, op 9 = kwart voor."},{kind:"clock",hint:"Lange wijzer: elk cijfer is 5 minuten. Tel in sprongen van 5."}],
 [[["Welke wijzer is het kortst?",["de uurwijzer","de minutenwijzer"],"De kleine wijzer wijst het uur aan."]],[["Hoe vaak gaat de grote wijzer rond in één uur?",["1 keer","12 keer","60 keer"],"Eén rondje van de grote wijzer is precies een uur."]],[["Hoeveel graden draait de grote wijzer in een kwartier?",["90 graden","45 graden","15 graden"],"Een heel rondje is 360 graden. Een kwart daarvan is 90."]]]),
st("half","🕧","halve uren","Half","Bij 'half' zijn we in het Nederlands al op weg naar het volgende uur. Half vier is een half uur vóór vier. De grote wijzer staat dan recht naar beneden, op de 6.",
 "Wijs met je arm recht naar beneden: dat is de grote wijzer bij 'half'. Wijs nu met je andere arm tussen twee cijfers in.","",
 ["Half vier: de grote wijzer op de 6, de kleine tussen de 3 en de 4.","Half acht is 7:30. Half is altijd 30 minuten vóór het uur dat je noemt.","In het Engels is 'half past seven' ook 7:30. Zij tellen vanaf het uur dat geweest is, wij naar het uur dat komt."],
 [pics("De grote wijzer staat op de 6. De kleine wijzer staat tussen de 3 en de 4. Hoe laat is het?",0,"Het is nog geen 4 uur. Een half uur ervoor.",["🕞","half 4"],["🕝","half 3"]),
  ch("Het is half 8. Wat staat er op een digitale klok?",0,"Half 8 is een half uur vóór 8.",["7:30","8:30","7:50"]),
  ch("Op het station staat 19:30. Hoe zeg je dat?",0,"19 uur is 7 uur 's avonds. En dan een half uur verder.",["half 8 's avonds","half 7 's avonds","half 9 's avonds"])],
 [[["Half 3. Is het dan al 3 uur geweest?",["nee","ja"],"Half 3 is een half uur vóór 3 uur."]],[["Hoeveel minuten is een half uur?",["30","50","15"],"Een uur is 60 minuten. De helft is 30."]],[["Hoeveel halve uren zitten er in een dag?",["48","24","12"],"24 uur, en elk uur heeft twee halve uren."]]]),
st("kwart","🕒","kwartieren","Kwart over en kwart voor","Een kwartier is een kwart van een uur: 15 minuten. Staat de grote wijzer op de 3, dan is het kwart óver. Op de 9 is het kwart vóór.",
 "Strek je arm naar rechts: kwart over. Strek je arm naar links: kwart voor. Laat één kind een tijd roepen, de rest wijst.","",
 ["Kwart over: de grote wijzer wijst naar rechts. Kwart voor: naar links.","Kwart voor 6 is 5:45. Je bent er nog een kwartier vóór.","Vier kwartieren maken een uur: 4 × 15 = 60."],
 [pics("De grote wijzer wijst naar de 3. Wat is dat?",0,"De 3 staat rechts op de klok.",["➡️","kwart over"],["⬅️","kwart voor"]),
  ch("Het is kwart voor 6. Wat staat er op een digitale klok?",0,"Een kwartier vóór 6 uur.",["5:45","6:15","6:45"]),
  tx("Hoeveel minuten is drie kwartier?",["45"],"Eén kwartier is 15 minuten.")],
 [[["Hoeveel kwartieren zitten er in een uur?",["4","2"],"Kwart over, half, kwart voor en het hele uur."]],[["Kwart over 2. Hoeveel minuten nog tot half 3?",["15","30","45"],"Van kwart over naar half is één kwartier."]],[["Welke breuk hoort bij een kwartier?",["1/4 uur","1/15 uur","1/2 uur"],"Een kwartier is een kwart van een uur."]]]),
st("dag","🌅","dagdelen","Ochtend, middag, avond, nacht","Een dag heeft vier delen. 's Ochtends sta je op, 's middags ben je op school of buiten, 's avonds eet je en 's nachts slaap je.",
 "Speel het na zonder woorden: opstaan, lunchen, tandenpoetsen, slapen. De rest raadt welk dagdeel het is.","",
 ["Ochtend, middag, avond, nacht. Zo gaat elke dag.","De ochtend is tot 12 uur, de middag tot 6 uur, de avond tot middernacht.","Een etmaal is een dag en een nacht samen: 24 uur."],
 [pics("Wanneer eet je ontbijt?",0,"Ontbijt eet je na het opstaan.",["🌅","'s ochtends"],["🌙","'s avonds"]),
  ch("Het is 15:00. Welk dagdeel is dat?",1,"15 uur is 3 uur. Na de lunch.",["de ochtend","de middag","de nacht"]),
  tx("Hoeveel uur duurt een etmaal?",["24"],"Een dag en een nacht samen.")],
 [[["Wanneer is het donker?",["'s nachts","'s middags"],"'s Nachts is de zon aan de andere kant van de aarde."]],[["Hoe laat is het midden op de dag?",["12 uur","6 uur","9 uur"],"Twaalf uur 's middags. Daarna begint de middag."]],[["Waardoor wordt het dag en nacht?",["de aarde draait om haar as","de zon draait om de aarde","de maan schuift ervoor"],"De aarde draait in 24 uur één keer rond."]]]),
st("week","📅","dagen van de week","De dagen van de week","Zeven dagen maken een week. Na zondag begint de week opnieuw. Koekoek riep elke dag de uren; nu moeten jullie zelf bijhouden welke dag het is.",
 "Ga in een rij staan. De eerste roept maandag, de volgende dinsdag, en zo verder. Hoe snel halen jullie de hele week?","",
 ["Maandag, dinsdag, woensdag, donderdag, vrijdag, zaterdag, zondag.","Over een week is het weer dezelfde dag. Reken dus alleen de dagen die overblijven.","Zeven dagen verder is dezelfde dag. Tien dagen terug is dus drie dagen terug."],
 [pics("Welke dag komt na maandag?",0,"Zeg de dagen op: maandag, …",["2️⃣","dinsdag"],["7️⃣","zondag"]),
  ch("Vandaag is het woensdag. Welke dag is het over 3 dagen?",2,"Tel verder: donderdag, vrijdag, …",["vrijdag","zondag","zaterdag"]),
  ch("Vandaag is het donderdag. Welke dag was het 10 dagen geleden?",0,"Zeven dagen terug is ook donderdag. Dan nog drie.",["maandag","dinsdag","zondag"])],
 [[["Hoeveel dagen heeft een week?",["7","5"],"Vijf schooldagen en twee dagen weekend."]],[["Welke dagen zijn het weekend?",["zaterdag en zondag","vrijdag en zaterdag","zondag en maandag"],"Zaterdag en zondag zijn de meeste kinderen vrij."]],[["Hoeveel uur zit er in een week?",["168","148","240"],"7 × 24 = 168."]]]),
st("maand","🍂","maanden en seizoenen","Maanden en seizoenen","Een jaar heeft twaalf maanden en vier seizoenen. Kijk om je heen: aan de bomen, het licht en de lucht zie je welk seizoen het is.",
 "Kijk naar de bomen en de lucht. Welk seizoen is het nu? Noem samen drie dingen waaraan je dat ziet.","Kijk naar buiten. Welk seizoen is het nu? Noem samen drie dingen waaraan je dat ziet.",
 ["Lente, zomer, herfst, winter. Elk seizoen duurt drie maanden.","Dertig dagen hebben november, april, juni en september. De rest heeft er 31, behalve februari.","Een schrikkeljaar heeft 366 dagen: februari krijgt er dan een dag bij."],
 [pics("In welk seizoen ligt er sneeuw?",0,"Dan is het koud.",["⛄","winter"],["☀️","zomer"]),
  tx("Hoeveel maanden heeft een jaar?",["12","twaalf"],"Van januari tot en met december."),
  tx("Hoeveel dagen heeft februari in een schrikkeljaar?",["29"],"Normaal 28. In een schrikkeljaar één meer.")],
 [[["Welk seizoen komt na de zomer?",["herfst","lente"],"Dan vallen de blaadjes."]],[["Welke maand komt na maart?",["april","mei","februari"],"Januari, februari, maart, april."]],[["Om de hoeveel jaar is het een schrikkeljaar?",["4","2","10"],"Een jaar duurt eigenlijk 365 en een kwart dag. Na vier jaar is dat een hele dag."]]]),
st("digitaal","⏰","digitale tijd","De digitale klok","Op een wekker, een telefoon en de oven staat de tijd in cijfers. Voor de dubbele punt staan de uren, erna de minuten.",
 "Zoek een digitale klok om je heen: op een telefoon, een bushalte of een winkel. Lees de tijd hardop voor.","",
 ["7:00 is zeven uur. Staan er twee nullen achter, dan is het een heel uur.","08:15 is kwart over acht. 08:45 is kwart voor negen.","Tien voor half vier is 20 over drie: 15:20 in de middag."],
 [pics("Op de wekker staat 7:00. Hoe laat is het?",0,"Het getal vóór de puntjes is het uur.",["⏰","7 uur"],["🕛","12 uur"]),
  ch("Op de wekker staat 08:15. Hoe zeg je dat?",0,"15 minuten is een kwartier.",["kwart over 8","kwart voor 8","half 9"]),
  ch("Het is tien voor half vier 's middags. Wat staat er op een digitale klok?",0,"Half vier is 15:30. Tien minuten eerder.",["15:20","15:40","14:20"])],
 [[["Op de klok staat 3:00. Is het een heel uur?",["ja","nee"],"Twee nullen achter de puntjes: een heel uur."]],[["Wat betekent 09:30?",["half 10","half 9","kwart over 9"],"Dertig minuten ná 9 is een half uur vóór 10."]],[["Wat staat er één minuut na 09:59?",["10:00","09:60","10:59"],"Na 59 minuten begint een nieuw uur."]]]),
st("later","⏩","tijd verder rekenen","Even later","Hoe laat is het over een uur? En over een half uur? Dat is rekenen met de klok: je schuift de wijzers in je hoofd vooruit.",
 "Loop als een wijzer een rondje om een paal of boom. Eén rondje is een uur. Hoe laat is het na twee rondjes als je om 1 uur begon?","Loop als een wijzer een rondje om een stoel. Eén rondje is een uur. Hoe laat is het na twee rondjes als je om 1 uur begon?",
 ["Een uur later: de kleine wijzer schuift één cijfer op.","Een half uur later: de grote wijzer draait een half rondje.","Reken eerst de uren, dan de minuten. Meer dan 60 minuten? Dan komt er een uur bij."],
 [pics("Het is 2 uur. Hoe laat is het een uur later?",0,"Tel één verder.",["🕒","3 uur"],["🕐","1 uur"]),
  ch("Het is kwart over 4. Hoe laat is het een half uur later?",0,"Kwart over, half, kwart voor…",["kwart voor 5","5 uur","half 5"]),
  tx("De film begint om 19:45 en duurt 1 uur en 35 minuten. Hoe laat is hij afgelopen? Typ als uu:mm.",["21:20","21.20","2120"],"19:45 + 1 uur = 20:45. Dan nog 35 minuten.")],
 [[["Het is 5 uur. Hoe laat was het een uur eerder?",["4 uur","6 uur"],"Eerder is terugtellen."]],[["Het is half 3. Hoe laat is het over een uur?",["half 4","3 uur","half 2"],"De minuten blijven gelijk, het uur gaat één verder."]],[["Het is 23:40. Hoe laat is het 45 minuten later?",["00:25","24:25","23:85"],"Na 23:59 begint de dag opnieuw bij 00:00."]]]),
{id:"duur",ico:"⏱️",dom:"tijdsduur",title:"Hoe lang duurt het?",intro:"Tijd kun je voelen. Een minuut lijkt kort als je speelt en lang als je wacht. Jullie gaan zelf een tijd meten.",
 act:{out:"Eén kind gaat op één been staan. De anderen tellen rustig hardop de seconden: eenentwintig, tweeëntwintig… Hoeveel tellen houdt hij het vol?",in:"Eén kind gaat op één been staan. De anderen tellen rustig hardop de seconden: eenentwintig, tweeëntwintig… Hoeveel tellen houdt hij het vol?"},
 tip:["Eén tel is ongeveer een seconde, als je rustig telt.","Zestig seconden is een minuut. Zestig minuten is een uur.","Seconden naar minuten: delen door 60. Minuten naar seconden: keer 60."],
 lvl:[{kind:"count",pre:"Hoeveel tellen was het?",fn:function(x){return{kind:"choice",q:x+" tellen. Is dat langer of korter dan 10 tellen?",c:[{e:"🔼",t:"Langer dan 10"},{e:"🔽",t:"Korter dan 10"}],a:x>10?0:1}},hint:"Tel tot 10. Was jullie getal groter?"},
      {kind:"count",pre:"Hoeveel seconden was het?",fn:function(x){return{q:x+" seconden. Er komt een halve minuut bij. Hoeveel seconden is het samen?",a:[String(x+30)]}},hint:"Een halve minuut is 30 seconden."},
      {kind:"count",pre:"Hoeveel seconden was het?",fn:function(x){return{q:"Stel dat het geen "+x+" seconden waren, maar "+x+" minuten. Hoeveel seconden is dat?",a:[String(x*60)]}},hint:"Elke minuut heeft 60 seconden. Dus keer 60."}],
 more:[[["Wat duurt langer?",["een minuut","een tel"],"Een minuut is zestig tellen."]],[["Hoeveel seconden zitten er in een minuut?",["60","100","30"],"Net als minuten in een uur."]],[["Hoeveel seconden zitten er in een uur?",["3600","360","6000"],"60 × 60 = 3600."]]]},
st("uur24","🌙","de 24-uursklok","Vierentwintig uur","Een klok heeft twaalf cijfers, maar een dag heeft 24 uur. Daarom gaat de kleine wijzer twee keer rond. Op een station of in de bus tellen ze door: na 12 uur komt 13 uur.",
 "Tel samen hardop van 12 tot 24, en klap bij elk uur dat je al slaapt.","",
 ["8 uur 's ochtends ga je naar school. 8 uur 's avonds ga je bijna naar bed.","Na 12 uur 's middags tel je door: 13 uur is 1 uur, 14 uur is 2 uur.","Trek er 12 af: 21:30 is half 10 's avonds."],
 [pics("Het is 8 uur 's avonds. Wat doe je dan?",0,"'s Avonds is het donker.",["🛏️","bijna naar bed"],["🥣","ontbijten"]),
  ch("14:00 is hetzelfde als…",0,"Trek er 12 af.",["2 uur 's middags","4 uur 's middags","12 uur"]),
  ch("Hoe laat is 21:30?",0,"21 − 12 = 9. En dan een half uur verder.",["half 10 's avonds","half 9 's avonds","kwart over 9"])],
 [[["Hoe vaak is het op één dag 7 uur?",["2 keer","1 keer"],"'s Ochtends en 's avonds."]],[["Hoe laat is 13:00?",["1 uur 's middags","3 uur 's middags","11 uur"],"13 − 12 = 1."]],[["Hoeveel uur zit er tussen 09:00 en 17:00?",["8","7","12"],"Van 9 tot 12 is 3 uur, van 12 tot 17 is 5 uur."]]]),
st("bus","🚌","vertrektijden","De bus halen","Op de bushalte hangt een bord met tijden. Zo weet je hoe lang je moet wachten. Kijken op de klok is hier echt nodig!",
 "Zoek een bushalte, een winkel met openingstijden of een bord met tijden. Lees samen één tijd hardop voor.","Zoek het rooster van de klas of de openingstijden van de school. Lees samen één tijd hardop voor.",
 ["Komt de bus later dan nu? Dan moet je wachten.","Van 10:25 tot 10:40: tel de minuten verder. Dat is 15.","Over het hele uur heen: eerst tot het uur, dan de rest. 13:52 → 14:00 is 8, en dan nog 17."],
 [pics("De bus komt om 3 uur. Het is nu 2 uur. Wat doe je?",0,"3 uur is later dan 2 uur.",["⏳","een uur wachten"],["🏃","hij is al weg"]),
  tx("De bus vertrekt om 10:40. Het is nu 10:25. Hoeveel minuten moet je wachten?",["15"],"Tel van 25 naar 40."),
  tx("De trein vertrekt om 13:52 en komt aan om 14:17. Hoeveel minuten duurt de reis?",["25"],"Eerst naar 14:00, dat is 8 minuten. Dan nog 17.")],
 [[["De winkel gaat om 9 uur open. Het is 8 uur. Is hij open?",["nee","ja"],"Je bent een uur te vroeg."]],[["De bus rijdt elk kwartier. Hoe vaak komt hij in een uur?",["4 keer","15 keer","2 keer"],"Vier kwartieren in een uur."]],[["Elke 20 minuten een bus, de eerste om 7:10. Wanneer komt de vierde?",["8:10","8:30","7:50"],"7:10, 7:30, 7:50, 8:10."]]]),
st("kalender","🗓️","de kalender","De kalender","Op een kalender staan alle dagen van het jaar. Elke dag heeft een datum: een dag, een maand en een jaar.",
 "Vertel elkaar wanneer je jarig bent. Wie is het eerst jarig vanaf vandaag?","",
 ["Een week heeft zeven dagen. Volgende week is het weer dezelfde dag.","Twee weken is 14 dagen. Een maand is ongeveer vier weken.","Tel je over het eind van de maand heen? Kijk dan hoeveel dagen de maand heeft."],
 [pics("Hoeveel dagen heeft een week?",0,"Tel ze: maandag, dinsdag, …",["7️⃣","zeven"],["5️⃣","vijf"]),
  tx("Hoeveel dagen zijn twee weken samen?",["14"],"Twee keer zeven."),
  ch("Vandaag is het 28 mei. Welke datum is het over een week?",0,"Mei heeft 31 dagen.",["4 juni","5 juni","35 mei"])],
 [[["Wat komt na 31 december?",["1 januari","32 december"],"Dan begint een nieuw jaar."]],[["Hoeveel dagen heeft een jaar?",["365","356","300"],"En in een schrikkeljaar één meer."]],[["Hoeveel weken heeft een jaar ongeveer?",["52","48","60"],"365 gedeeld door 7 is iets meer dan 52."]]]),
st("zon","☀️","zon en schaduw","De zon als klok","Lang geleden hadden mensen geen klok. Ze keken naar de zon en naar hun schaduw. Een zonnewijzer is de oudste klok die er is.",
 "Ga in de zon staan en zoek je schaduw. Is hij langer of korter dan jij? Wijs aan waar de zon staat. Kijk nooit recht in de zon!","Zoek een raam waar licht door valt. Waar valt de schaduw van het kozijn? Die schuift de hele dag op.",
 ["'s Middags staat de zon hoog. 's Ochtends en 's avonds staat hij laag.","Staat de zon hoog, dan is je schaduw kort. Midden op de dag is hij het kortst.","In de zomertijd zetten we de klok een uur vooruit. Dan is het 's avonds langer licht."],
 [pics("Waar staat de zon midden op de dag?",0,"Dan is het het lichtst.",["⬆️","hoog in de lucht"],["⬇️","laag bij de grond"]),
  ch("Wanneer is je schaduw het kortst?",1,"Dan staat de zon het hoogst.",["'s ochtends vroeg","midden op de dag","'s avonds"]),
  ch("Wat doen we met de klok als de zomertijd begint?",0,"In het voorjaar gaat de klok vooruit.",["een uur vooruit","een uur achteruit","niets"])],
 [[["Wanneer komt de zon op?",["'s ochtends","'s avonds"],"De zon komt op in het oosten."]],[["Waar gaat de zon onder?",["in het westen","in het oosten","in het noorden"],"Op in het oosten, onder in het westen."]],[["Hoe laat staat de zon in de winter ongeveer het hoogst?",["rond 12:40","precies om 12:00","om 15:00"],"Onze klok loopt niet precies gelijk met de zon: in Nederland ongeveer 40 minuten voor."]]]),
st("secmin","⌛","seconden, minuten, uren","Seconden, minuten en uren","Zestig seconden maken een minuut. Zestig minuten maken een uur. Waarom zestig? Dat bedachten de Babyloniërs, vierduizend jaar geleden.",
 "Doe allemaal je ogen dicht. Steek je hand op als je denkt dat er een halve minuut voorbij is. De begeleider kijkt op de klok. Wie zat het dichtst bij?","",
 ["Een minuut duurt veel langer dan een seconde.","Een minuut is 60 seconden. Een uur is 60 minuten.","Anderhalf uur is 90 minuten. Tweeënhalf uur is 150 minuten."],
 [pics("Wat duurt langer?",0,"In een minuut kun je tot zestig tellen.",["⏱️","een minuut"],["👏","een seconde"]),
  tx("Hoeveel seconden zitten er in een minuut?",["60","zestig"],"Net zo veel als minuten in een uur."),
  tx("Hoeveel minuten is tweeënhalf uur?",["150"],"Twee uur is 120 minuten. Dan nog een half uur.")],
 [[["Wat duurt het kortst?",["een seconde","een uur"],"Een seconde is één tel."]],[["Hoeveel minuten is een kwartier?",["15","25","10"],"Een kwart van 60."]],[["Hoeveel minuten is 0,25 uur?",["15","25","2,5"],"0,25 is een kwart. Een kwart van 60 is 15."]]])
];
var ORDER_KORT=["wijzers","half","kwart","dag","later","digitaal"];
return{lang:"nl",T:T,TYPES:TYPES,TIK:TIK,NOOR:NOOR,NUL:NUL,ROOMS:ROOMS,OPEN:OPEN,OPEN0:OPEN0,CLIFF:CLIFF,CLIFFLAST:CLIFFLAST,REVEAL:REVEAL,REVEAL0:REVEAL0,S:S,KORT:ORDER_KORT,KEYS:KEYS,FREE:false,
  LEADNOTE:"Tip: neem een echte wijzerklok mee, of gebruik de klok op het scherm. Spreek het speelgebied af (buiten: alles binnen ongeveer 300 meter) en een eindtijd. Kleuters en groep 3 doen op elke plek een doe-opdracht en drie spelletjes, zonder leeswerk. Vanaf groep 4 beantwoordt het team per station een vraag en speelt daarna een spelletje. Bij het station 'Hoe lang duurt het?' typt het team eerst zijn eigen meting.",
  LES:[
   {intro:["Laat een wijzerklok zien en vraag: wie weet hoe laat het nu is? Wat gebeurt er als niemand meer kan klokkijken?","Oefen samen de hele uren: zet de klok op 3 uur, 7 uur, 12 uur. Twee kinderen spelen de wijzers.","Teams van 4–6 met een volwassene, één telefoon per team, zaakcode invullen. Zet voorlezen aan."],
    na:["Welk station was het leukst? Wat hebben jullie daar gedaan?","Zet samen de dag op volgorde: opstaan, school, eten, slapen. Hoe laat is dat ongeveer?","Laat ieder kind één tijd noemen die voor hem belangrijk is, en zet de klok erop.","Thuisopdracht: kijk vanavond op de klok als je naar bed gaat. Hoe laat is het?"],
    doelen:"Groep 4 (kleuters en groep 3 spelen de spelversie): hele en halve uren aflezen op een wijzerklok, dagdelen, dagen van de week, seizoenen, begrippen vroeger en later."},
   {intro:["Vraag: hoe laat begint de school? Hoe zeg je dat, en hoe staat het op een digitale klok?","Herhaal kwart over, half en kwart voor met de armen als wijzers.","Teams van 4–6, één telefoon per team, zaakcode invullen. Afspraak: om de beurt antwoorden."],
    na:["Welke tijd vonden jullie het lastigst? Laat een team uitleggen hoe ze eruit kwamen.","Maak samen een dagrooster met digitale tijden en wijzerklokken naast elkaar.","Reken met de klas: hoeveel minuten duurt de pauze, de gymles, de hele schooldag?","Verdieping: laat kinderen een dienstregeling of tv-gids lezen en vragen voor elkaar bedenken."],
    doelen:"Groep 5–6: kwartieren en minuten aflezen, analoog en digitaal koppelen, tijdsduur uitrekenen binnen het uur, kalender en maanden, seconden en minuten."},
   {intro:["Vraag: waarom staat er op het station 15:20 en niet 'tien voor half vier'? Bespreek de 24-uursklok.","Laat leerlingen schatten hoe lang een minuut duurt met de ogen dicht.","Teams van 4–6, één telefoon per team, zaakcode invullen. Wie niet typt, schat of het antwoord kan kloppen."],
    na:["Reken samen een reis uit met overstap: vertrektijd, reistijd, wachttijd, aankomsttijd.","Bespreek zomertijd en wintertijd: wat verandert er, en waarom doen we dat?","Laat teams een eigen tijdsom maken over het uur heen en die aan een ander team geven.","Verdieping: tijdzones. Hoe laat is het nu in New York en in Tokio?"],
    doelen:"Groep 7–8: de 24-uursklok, rekenen met tijd over het hele uur heen, omrekenen tussen seconden, minuten en uren, dienstregelingen lezen, kalenderrekenen, zomertijd."}
  ]}
})();
