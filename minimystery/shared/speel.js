/* MiniMystery Educatie – oefenspelletjes per leeftijd (sinds 2 dec 2026).
   Kellie: de educatiespellen per leeftijd, ook voor de kleintjes; niet alleen tekst maar leuke oefeningen en spelletjes.

   Niveaus in de spellen (G.age):  3 = kleuters · 4 = groep 3 · 0 = groep 4 · 1 = groep 5–6 · 2 = groep 7–8
   (0, 1 en 2 zijn de oude niveaus; oude zaakcodes blijven dus werken.)
   - Kleuters en groep 3: een plek = één doe-opdracht (voorgelezen) + twee spelletjes. Geen leeswerk, geen typen.
   - Groep 4 en groep 5–6: na de hoofdvraag één spelletje (in plaats van de getypte bonusvraag).
   - Groep 7–8: ongewijzigd.
   De inhoud per vak en per plek staat in shared/speel-nl.js en shared/speel-en.js (MW.SpeelData).

   Spelsoorten (cfg.g): tel · meer · kies · sort · mem · rij · vang · bouw · som · klok · patroon
   Aansluiten in een game.js:
     MW.Speel.station({subj,id,key,lv,lang,seed,box,voice,beep,buzz,done})   kleuters / groep 3: de hele plek
     MW.Speel.extra({...zelfde...})                                           groep 4 / 5–6: één spelletje
     MW.Speel.finale({keys,lv,lang,box,voice,beep,buzz,done})                 kleuters / groep 3: het slot
     MW.Speel.story(subj,lang,"open"|"reveal")   MW.Speel.lead(subj,id,key,lv,lang,seed)   MW.Speel.young(lv) */
(function(){
"use strict";
var MW=window.MW=window.MW||{};
var TX={
nl:{doe:"Eerst doen!",done:"Gedaan",next:"Verder",game:"Spelletje",again:"Nog een keer",ready:"Klaar!",
  tel:"Hoeveel {nm} tel je?",telTap:"Tik ze aan en tel mee.",meer:"Waar zijn er meer?",minder:"Waar zijn er minder?",
  mem:"Zoek twee kaartjes die bij elkaar horen.",rijN:"Tik de getallen aan. Eerst het kleinste.",rijD:"Tel af! Eerst het grootste.",
  som:"Welke ballon klopt?",klokA:"Welke klok staat op {t}?",klokB:"Hoe laat is het?",pat:"Wat komt er nu?",bouw:"Maak het woord.",
  half:"de helft van {n}",good:["Goed zo!","Knap!","Ja!","Top!","Super!"],fin:"Tik alle sleutels aan!",finOk:"Het slot is open!",
  names:{tel:"tellen",meer:"meer of minder",kies:"kies het goede plaatje",sort:"sorteren",mem:"memory",rij:"op volgorde",vang:"vangen",bouw:"woord bouwen",som:"ballonsommen",klok:"klokkijken",patroon:"patronen",spoor:"stippen verbinden",lijn:"getallenlijn",weeg:"weegschaal",betaal:"betalen",zet:"klok zetten",steek:"oversteken in 3D",kompas:"kompasroos",kaart:"plattegrond",wip:"de wip",tandwiel:"tandwielen",robot:"robot programmeren",bit:"lampjes en getallen"},
  steekQ:"Steek veilig over. Kijk eerst links, rechts en weer links!",steekRedQ:"Steek over bij groen. Kijk toch eerst links, rechts en links!",steekL:"👀 links",steekR:"👀 rechts",steekGo:"🚶 Oversteken",steekWait:"Wacht! Er komt iets aan.",steekRed:"Wacht op groen!",steekLook:"Eerst kijken!",steekFb:[["Wat doe je eerst bij het oversteken?","👀 kijken*","🏃 rennen"],["Het licht is rood. Wat doe je?","✋ wachten*","🚶 lopen"],["Hoe steek je over?","🚶 rustig lopen*","🏃 hard rennen"]],rwS:"Nieuwe sticker!",rwB:"Nieuwe badge!",rwAlb:"Jullie stickers",rwFact:"Wist je dat?",rwNext:"Verder",rwRow:"{n} op rij!",rwBest:"Langste reeks: {n} goed op rij",party:["Geef elkaar een high five!", "Doe een vreugdedansje!", "Spring drie keer in de lucht!", "Geef jezelf een schouderklopje!", "Roep samen: hoera!", "Maak een rondje om je as!"],who:["wie het laatst jarig was", "wie nog niet getikt heeft", "de jongste van het team", "de oudste van het team", "wie de langste naam heeft", "wie vandaag het vroegst op was", "wie iets roods aan heeft", "wie het langst op één been kan staan", "wie de kleinste schoenen heeft", "wie het dichtst bij school woont"],turnL:"Nu tikt:",botQ:"Breng de robot naar de ster. Zet de opdrachten klaar en druk op Start.",fwd:"vooruit",tl:"draai links",tr:"draai rechts",go:"Start",bitQ:"Maak het getal {n}. Zet de goede lampjes aan.",bitQ0:"Zet {n} lampjes aan.",wipQ0:"Welke kant gaat omlaag?",wipQ:"Maak de wip recht. Op welke plek leg je de blokken rechts?",tandQ:"Het rode tandwiel draait met de klok mee. Hoe draait het blauwe?",cw:"met de klok mee",ccw:"tegen de klok in",kompasQ:"Tik het {d} aan.",draaiQ:"Je kijkt naar het {a}. Draai een {t}. Waar kijk je nu heen?",wind:{N:"noorden",E:"oosten",S:"zuiden",W:"westen",NE:"noordoosten",SE:"zuidoosten",SW:"zuidwesten",NW:"noordwesten"},windL:{N:"N",E:"O",S:"Z",W:"W",NE:"NO",SE:"ZO",SW:"ZW",NW:"NW"},turn:{1:"kwartslag naar rechts",3:"kwartslag naar links",2:"halve slag"},loopQ:"Loop naar de schat. Gebruik de windrichtingen!",vakQ:"Tik vak {v} aan.",routeQ:"Start bij de wandelaar. Ga {r}. Waar kom je uit?",leg:"{n} naar het {d}",vakW:["vak","vakken"],en:" en dan ",zetQ:"Zet de klok op {t}.",zetH:"uur",zetM:"min",klokD:"Wat staat er op de digitale klok?",klokPM:"Het is middag. Wat staat er op de digitale klok?",spoorQ:"Tik de stippen op volgorde aan. Begin bij {a}.",lijnQ:"Waar staat {n} op de getallenlijn?",weegQ:"Maak de weegschaal recht.",betaalQ:"Betaal precies {n}.",of:"van",cineGo:"▶ Start",cineSkip:"Overslaan",
  leadDo:"Doe-opdracht",leadG:"Spelletjes",leadX:"Spelletje na de vraag",
  uur:"{h} uur",halfT:"half {h}",ko:"kwart over {h}",kv:"kwart voor {h}",over:"{m} over {h}",voor:"{m} voor {h}",vh:"{m} voor half {h}",oh:"{m} over half {h}"},
en:{doe:"First, do this!",done:"Done",next:"Next",game:"Mini game",again:"Once more",ready:"Finished!",
  tel:"How many {nm} can you count?",telTap:"Tap them and count along.",meer:"Which side has more?",minder:"Which side has fewer?",
  mem:"Find two cards that belong together.",rijN:"Tap the numbers. Smallest first.",rijD:"Count down! Biggest first.",
  som:"Which balloon is right?",klokA:"Which clock shows {t}?",klokB:"What time is it?",pat:"What comes next?",bouw:"Build the word.",
  half:"half of {n}",good:["Well done!","Yes!","Great!","Super!","Nice!"],fin:"Tap all the keys!",finOk:"The lock is open!",
  names:{tel:"counting",meer:"more or fewer",kies:"pick the right picture",sort:"sorting",mem:"memory",rij:"put in order",vang:"catching",bouw:"word building",som:"balloon sums",klok:"telling the time",patroon:"patterns",spoor:"dot to dot",lijn:"number line",weeg:"balance scales",betaal:"paying",zet:"setting the clock",steek:"crossing the road in 3D",kompas:"compass rose",kaart:"map grid",wip:"the seesaw",tandwiel:"gears",robot:"program the robot",bit:"lamps and numbers"},
  steekQ:"Cross safely. First look left, right and left again!",steekRedQ:"Cross on green. Still look left, right and left first!",steekL:"👀 left",steekR:"👀 right",steekGo:"🚶 Cross",steekWait:"Wait! Something is coming.",steekRed:"Wait for green!",steekLook:"Look first!",steekFb:[["What do you do first when you cross?","👀 look*","🏃 run"],["The light is red. What do you do?","✋ wait*","🚶 walk"],["How do you cross?","🚶 walk calmly*","🏃 run fast"]],rwS:"New sticker!",rwB:"New badge!",rwAlb:"Your stickers",rwFact:"Did you know?",rwNext:"Next",rwRow:"{n} in a row!",rwBest:"Longest streak: {n} right in a row",party:["Give each other a high five!", "Do a happy dance!", "Jump in the air three times!", "Give yourself a pat on the back!", "Shout together: hooray!", "Spin round once!"],who:["whoever had their birthday most recently", "whoever hasn't tapped yet", "the youngest in the team", "the oldest in the team", "whoever has the longest name", "whoever got up earliest today", "whoever is wearing something red", "whoever can stand on one leg longest", "whoever has the smallest shoes", "whoever lives closest to school"],turnL:"Tapping now:",botQ:"Get the robot to the star. Line up the commands and press Start.",fwd:"forward",tl:"turn left",tr:"turn right",go:"Start",bitQ:"Make the number {n}. Switch the right lamps on.",bitQ0:"Switch {n} lamps on.",wipQ0:"Which side goes down?",wipQ:"Make the seesaw level. Where do you put the blocks on the right?",tandQ:"The red gear turns clockwise. Which way does the blue one turn?",cw:"clockwise",ccw:"anticlockwise",kompasQ:"Tap {d}.",draaiQ:"You are facing {a}. Make a {t}. Which way are you facing now?",wind:{N:"north",E:"east",S:"south",W:"west",NE:"north-east",SE:"south-east",SW:"south-west",NW:"north-west"},windL:{N:"N",E:"E",S:"S",W:"W",NE:"NE",SE:"SE",SW:"SW",NW:"NW"},turn:{1:"quarter turn to the right",3:"quarter turn to the left",2:"half turn"},loopQ:"Walk to the treasure. Use the compass directions!",vakQ:"Tap square {v}.",routeQ:"Start at the walker. Go {r}. Where do you end up?",leg:"{n} {d}",vakW:["square","squares"],en:" and then ",zetQ:"Set the clock to {t}.",zetH:"hour",zetM:"min",klokD:"What does the digital clock show?",klokPM:"It is the afternoon. What does the digital clock show?",spoorQ:"Tap the dots in order. Start at {a}.",lijnQ:"Where is {n} on the number line?",weegQ:"Make the scales balance.",betaalQ:"Pay exactly {n}.",of:"of",cineGo:"▶ Start",cineSkip:"Skip",
  leadDo:"Activity",leadG:"Mini games",leadX:"Mini game after the question",
  uur:"{h} o'clock",halfT:"half past {h}",ko:"quarter past {h}",kv:"quarter to {h}",over:"{m} past {h}",voor:"{m} to {h}"}
};
var NUM={nl:["nul","één","twee","drie","vier","vijf","zes","zeven","acht","negen","tien","elf","twaalf","dertien","veertien","vijftien","zestien","zeventien","achttien","negentien","twintig"],
         en:["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"]};
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function hash(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){var a=seed>>>0||1;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuf(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function ri(r,lo,hi){return lo+Math.floor(r()*(hi-lo+1))}
function pick(a,r){return a[Math.floor(r()*a.length)]}
function tierOf(lv){lv=+lv;return lv===3?"k":lv===4?"3":lv===0?"4":lv===1?"5":lv===7?"7":null}
function young(lv){lv=+lv;return lv===3||lv===4}
function dataOf(subj,lang){var D=MW.SpeelData||{};return (D[lang]&&D[lang][subj])||(D.nl&&D.nl[subj])||null}
/* "🍎 appel*" → {e:"🍎",t:"appel",ok:true}; zonder plaatje: {e:"",t:"kat"}; "!" achteraan = bak b bij sorteren */
function opt(s){s=String(s);var ok=/\*$/.test(s),b=/!$/.test(s);s=s.replace(/[*!]$/,"");var m=/^(\S+)\s+(.+)$/.exec(s);
  if(m&&/[^\u0000-ɏ]/.test(m[1]))return{e:m[1],t:m[2],ok:ok,b:b};
  if(/^[^\u0000-ɏ]+$/.test(s))return{e:s,t:"",ok:ok,b:b};
  return{e:"",t:s,ok:ok,b:b}}
function face(o,lab){return (o.e?'<span class="sp-e">'+o.e+'</span>':'')+(o.t&&(lab||!o.e)?'<span class="sp-t'+(o.e?'':' big'+(o.t.length>6?' long':''))+'">'+esc(o.t)+'</span>':'')}

/* ---------- stem: bij kleuters altijd aan ---------- */
function speak(txt,lang,cut){try{var ss=window.speechSynthesis;if(!ss||!txt)return;if(cut!==false)ss.cancel();
  var u=new SpeechSynthesisUtterance(String(txt).replace(/[“”"*_]/g,"").replace(/…/g," ").replace(/[^\u0000-\u024f€]/g," ").replace(/\s+/g," "));u.lang=lang==="en"?"en-GB":"nl-NL";u.rate=.88;u.pitch=1.08;ss.speak(u)}catch(e){}}

/* ---------- confetti ---------- */
function confetti(host){if(!host||!host.isConnected)return;var cv=document.createElement("canvas");cv.className="sp-conf";host.appendChild(cv);
  var W=cv.width=host.clientWidth||320,H=cv.height=Math.max(220,host.clientHeight||260),g=cv.getContext("2d"),cols=["#ff6b6b","#ffd93d","#6bcb77","#4d96ff","#b983ff","#ff9f43"],ps=[],i;
  for(i=0;i<70;i++)ps.push({x:W/2,y:H*.55,vx:(Math.random()-.5)*9,vy:-Math.random()*9-3,r:4+Math.random()*5,c:cols[i%cols.length],a:Math.random()*6,s:Math.random()<.5});
  var t0=Date.now();(function fr(){var dt=Date.now()-t0;g.clearRect(0,0,W,H);ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.28;p.a+=.2;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;g.globalAlpha=Math.max(0,1-dt/1600);
    if(p.s)g.fillRect(-p.r,-p.r/2,p.r*2,p.r);else{g.beginPath();g.arc(0,0,p.r*.7,0,7);g.fill()}g.restore()});
    if(dt<1600&&cv.isConnected)requestAnimationFrame(fr);else cv.remove()})()}

/* ---------- extra's voor alle spellen: reeks, wie tikt er, stickers en weetjes ---------- */
var RUN=0,BEST=0,FACTS={"nl": {"rk": ["Tel je alle ogen van een dobbelsteen op, dan krijg je 21.", "De tegenoverliggende kanten van een dobbelsteen zijn samen altijd 7.", "Een googol is een 1 met honderd nullen.", "Het getal nul is meer dan duizend jaar geleden in India bedacht.", "Een honingraat bestaat uit zeshoeken: die passen precies tegen elkaar zonder gaten.", "111.111.111 × 111.111.111 = 12.345.678.987.654.321."], "vm": ["In de tafel van 9 zijn de cijfers van de uitkomst samen steeds 9: 18, 27, 36…", "De tafel van 5 eindigt altijd op een 5 of een 0.", "Keer 4 is twee keer verdubbelen.", "Een even getal plus een even getal is altijd even.", "7 × 8 = 56. Onthoud: 5, 6, 7, 8.", "Bij keer 10 schuift elk cijfer één plaats op."], "nt": ["Een honingbij slaat ruim 200 keer per seconde met haar vleugels.", "Bijen vertellen elkaar met een dansje waar de bloemen staan.", "Voor één pot honing vliegen bijen samen ongeveer twee keer de aarde rond.", "Een regenworm heeft geen ogen, maar voelt wel of het licht is.", "Een eik kan meer dan 500 jaar oud worden.", "Een lieveheersbeestje eet tientallen bladluizen op een dag."], "tl": ["De letter e komt in het Nederlands het vaakst voor.", "Een palindroom lees je van achter naar voor hetzelfde: lepel, negen, parterretrap.", "Het woord 'angstschreeuw' heeft acht medeklinkers achter elkaar.", "Op de wereld worden ongeveer 7000 talen gesproken.", "De meeste Nederlandse woorden krijgen 'de' en niet 'het'.", "Het Nederlandse alfabet heeft 26 letters."], "tr": ["De hunebedden in Drenthe zijn ouder dan de piramides van Egypte.", "De eerste trein in Nederland reed in 1839 tussen Amsterdam en Haarlem.", "In de middeleeuwen aten mensen vaak van een dikke snee oud brood in plaats van een bord.", "Voor de boekdrukkunst werd elk boek met de hand overgeschreven.", "Een ridderharnas woog ruim 20 kilo.", "Sommige Romeinse wegen liggen er na 2000 jaar nog steeds."], "en": ["Het Engelse woord 'cookie' komt van het Nederlandse 'koekje'.", "Ook 'boss' (baas) en 'yacht' (jacht) komen uit het Nederlands.", "In Engeland rijden auto's aan de linkerkant van de weg.", "In de zin 'The quick brown fox jumps over the lazy dog' zitten alle letters van het alfabet.", "Een hond zegt in het Engels niet 'waf' maar 'woof'.", "Engels is in meer dan vijftig landen een officiële taal."], "kl": ["Een dag heeft 86.400 seconden.", "Je hart klopt ongeveer 100.000 keer per dag.", "Een giraf heeft net zo veel nekwervels als een mens: zeven.", "Honing bederft bijna nooit.", "Met één potlood kun je een lijn van tientallen kilometers trekken.", "In Nederland moeten kinderen sinds 1901 naar school."], "kk": ["De wijzers draaien 'met de klok mee' omdat de schaduw van een zonnewijzer hier ook zo draait.", "Een dag heeft 1440 minuten.", "De koekoeksklok komt uit het Zwarte Woud in Duitsland.", "De kleine wijzer gaat twee keer per dag helemaal rond.", "In een schrikkeljaar heeft februari 29 dagen.", "Een dag duurt 24 uur omdat de aarde in die tijd één keer om haar as draait."], "vk": ["Het eerste verkeerslicht stond in 1868 in Londen en brandde op gas.", "Nederland heeft meer fietsen dan inwoners.", "Bij 50 kilometer per uur leg je elke seconde bijna 14 meter af.", "Een reflector geeft zelf geen licht: hij kaatst het licht van een lamp terug.", "Het stopbord is het enige verkeersbord met acht hoeken.", "Een zebrapad heet zo door de strepen van een zebra."], "ko": ["Het hoogste punt van het Nederlandse vasteland is de Vaalserberg: 322 meter.", "Het laagste punt van Nederland ligt bijna 7 meter onder zeeniveau, bij Nieuwerkerk aan den IJssel.", "Rond de evenaar is de aarde ongeveer 40.000 kilometer.", "Trekvogels vinden de weg met de zon, de sterren en het magneetveld van de aarde.", "Mos groeit niet altijd aan de noordkant van een boom. Gebruik het dus niet als kompas!", "Een kompasnaald wijst naar het magnetische noorden, niet precies naar de noordpool."], "tp": ["Geluid gaat in water ruim vier keer zo snel als in lucht.", "Op de maan weeg je zes keer zo weinig als op aarde.", "Het wiel is meer dan 5000 jaar geleden uitgevonden.", "De Eiffeltoren is in de zomer een paar centimeter hoger dan in de winter: staal zet uit door warmte.", "Een bliksemflits is heter dan het oppervlak van de zon.", "Spinnendraad is bij hetzelfde gewicht sterker dan staal."], "rb": ["Het woord 'robot' komt uit een Tsjechisch toneelstuk uit 1920.", "De bekendste computerbug was een echt beestje: een mot in een computer, in 1947.", "Ada Lovelace schreef al in 1843 een programma voor een rekenmachine die nog niet bestond.", "Een byte is 8 bits. Daarmee maak je 256 verschillende waarden.", "De eerste computers waren zo groot als een klaslokaal.", "Op Mars rijden robotwagens rond die hun opdrachten vanaf de aarde krijgen."]}, "en": {"rk": ["Add up all the dots on a dice and you get 21.", "Opposite sides of a dice always add up to 7.", "A googol is a 1 followed by a hundred zeros.", "The number zero was invented in India more than a thousand years ago.", "A honeycomb is made of hexagons: they fit together exactly with no gaps.", "111,111,111 × 111,111,111 = 12,345,678,987,654,321."], "vm": ["In the 9 times table the digits of the answer always add up to 9: 18, 27, 36…", "The 5 times table always ends in a 5 or a 0.", "Times 4 is doubling twice.", "An even number plus an even number is always even.", "7 × 8 = 56. Remember: 5, 6, 7, 8.", "When you multiply by 10 every digit moves one place along."], "nt": ["A honey bee beats its wings more than 200 times a second.", "Bees tell each other where the flowers are with a little dance.", "For one jar of honey, bees together fly about twice round the Earth.", "An earthworm has no eyes, but it can sense whether it is light.", "An oak tree can live for more than 500 years.", "A ladybird eats dozens of greenfly a day."], "tl": ["The letter e is the most common letter in English.", "A palindrome reads the same backwards: level, noon, racecar.", "The word 'rhythms' has no a, e, i, o or u.", "About 7000 languages are spoken in the world.", "The dot on an i is called a tittle.", "'Bookkeeper' has three double letters in a row."], "tr": ["The dolmens in Drenthe are older than the pyramids of Egypt.", "The first train in the Netherlands ran in 1839 between Amsterdam and Haarlem.", "In the Middle Ages people often ate off a thick slice of old bread instead of a plate.", "Before printing, every book was copied out by hand.", "A knight's suit of armour weighed more than 20 kilos.", "Some Roman roads are still there after 2000 years."], "kl": ["A day has 86,400 seconds.", "Your heart beats about 100,000 times a day.", "A giraffe has the same number of neck bones as a person: seven.", "Honey almost never goes off.", "With one pencil you can draw a line tens of kilometres long.", "In the Netherlands children have had to go to school since 1901."], "kk": ["Clock hands turn 'clockwise' because the shadow on a sundial turns that way here too.", "A day has 1440 minutes.", "The cuckoo clock comes from the Black Forest in Germany.", "The short hand goes all the way round twice a day.", "In a leap year February has 29 days.", "A day lasts 24 hours because the Earth turns once on its axis in that time."], "vk": ["The first traffic light stood in London in 1868 and ran on gas.", "The Netherlands has more bikes than people.", "At 50 kilometres per hour you travel almost 14 metres every second.", "A reflector gives no light of its own: it bounces a lamp's light back.", "The stop sign is the only road sign with eight sides.", "A zebra crossing is named after a zebra's stripes."], "ko": ["The highest point of the Dutch mainland is the Vaalserberg: 322 metres.", "The lowest point of the Netherlands is almost 7 metres below sea level, near Nieuwerkerk aan den IJssel.", "Round the equator the Earth measures about 40,000 kilometres.", "Migrating birds find their way using the sun, the stars and the Earth's magnetic field.", "Moss doesn't always grow on the north side of a tree. So don't use it as a compass!", "A compass needle points to magnetic north, not exactly to the North Pole."], "tp": ["Sound travels more than four times as fast in water as in air.", "On the Moon you weigh six times less than on Earth.", "The wheel was invented more than 5000 years ago.", "The Eiffel Tower is a few centimetres taller in summer than in winter: steel expands in the heat.", "A flash of lightning is hotter than the surface of the Sun.", "Weight for weight, spider silk is stronger than steel."], "rb": ["The word 'robot' comes from a Czech play from 1920.", "The most famous computer bug was a real one: a moth inside a computer, in 1947.", "Ada Lovelace wrote a program in 1843 for a calculating machine that didn't exist yet.", "A byte is 8 bits. That gives 256 different values.", "The first computers were as big as a classroom.", "On Mars there are robot rovers that get their commands from Earth."]}},STK={"rk": ["🔢", "➕", "✖️", "📐", "⚖️", "🧮", "💯", "🎲", "📏", "💰", "➗", "🏆"], "vm": ["🚲", "🔒", "⚡", "🏁", "🔢", "➕", "✖️", "🥇", "🚀", "⭐", "💯", "🏆"], "nt": ["🐝", "🌻", "🦋", "🐞", "🌳", "🍯", "🐛", "🌼", "🐦", "🍄", "🌈", "🏆"], "tl": ["📚", "✏️", "🔤", "📖", "🖋️", "💬", "📝", "🦉", "🎭", "📰", "🔡", "🏆"], "tr": ["🏰", "⚔️", "🏺", "👑", "⛵", "🗿", "📜", "🛡️", "🚂", "🕰️", "🏛️", "🏆"], "en": ["🐶", "🇬🇧", "🦴", "🎾", "🏠", "🍎", "🚌", "☂️", "🎩", "☕", "📮", "🏆"], "kl": ["🔔", "🏫", "🎒", "📓", "✏️", "⚽", "🍎", "🎨", "🎵", "🧩", "⏰", "🏆"], "kk": ["🕐", "⏰", "🐦", "🕰️", "⌚", "⏳", "🌅", "🌙", "☀️", "🔔", "🕛", "🏆"], "vk": ["🚦", "🦓", "🚲", "🛑", "🚸", "⛑️", "🚌", "🚗", "🔔", "👀", "🚧", "🏆"], "ko": ["🧭", "🗺️", "⛵", "🏝️", "⚓", "🔭", "🌍", "⛰️", "📍", "💰", "🧲", "🏆"], "tp": ["⚙️", "🔧", "💡", "🧲", "🎈", "🔋", "🔩", "🚀", "🔬", "⚡", "🏗️", "🏆"], "rb": ["🤖", "💾", "🕹️", "💡", "🔁", "🐞", "🔐", "📡", "⌨️", "🖥️", "🧩", "🏆"]};
function album(o){var all={},key=o.subj+"|"+o.seed;try{all=JSON.parse(localStorage.getItem("sp_stk")||"{}")||{}}catch(e){}var a=all[key]||(all[key]={ids:[],em:[],t:0});
  return{a:a,save:function(){a.t=Date.now();var ks=Object.keys(all).sort(function(p,q){return (all[q].t||0)-(all[p].t||0)}),out={};ks.slice(0,8).forEach(function(k){out[k]=all[k]});try{localStorage.setItem("sp_stk",JSON.stringify(out))}catch(e){}}}}
/* na elke plek: een sticker voor het album, de langste reeks, en voor wie kan lezen een weetje; de jongsten krijgen een beweegfeestje */
function reward(o,st,cb){var box=o.box,lang=o.lang==="en"?"en":"nl",t=TX[lang],tier=tierOf(o.lv)||"5",yng=tier==="k"||tier==="3",set=STK[o.subj];
  if(!box||!box.isConnected||!set||o.noReward||window.MW_NO_REWARD)return cb();
  var al=album(o),a=al.a,id=String(o.key||o.id),ix=a.ids.indexOf(id),em;
  if(ix<0){var left=set.filter(function(e){return a.em.indexOf(e)<0&&e!=="🏆"});em=left.length?left[hash(o.seed+"|stk|"+id)%left.length]:"🏆";a.ids.push(id);a.em.push(em);al.save()}else em=a.em[ix];
  var fs=(FACTS[lang]||{})[o.subj]||FACTS.nl[o.subj]||[],fact=!yng&&fs.length?fs[(hash(o.seed+"|fact")+a.ids.indexOf(id))%fs.length]:"",party=yng?t.party[hash(o.seed+"|party|"+id)%t.party.length]:"",best=BEST;BEST=0;
  box.innerHTML='<div class="speel t'+tier+' sp-rw"><div class="sp-rw-h">'+esc(tier==="5"||tier==="7"?t.rwB:t.rwS)+'</div><div class="sp-rw-big"><span>'+em+'</span></div>'+stars(st)+
    (best>=4?'<div class="sp-rw-run">🔥 '+esc(t.rwBest.replace("{n}",best))+'</div>':'')+
    (party?'<div class="sp-rw-party">🎉 '+esc(party)+'</div>':'')+
    (fact?'<div class="sp-fact"><b>💡 '+esc(t.rwFact)+'</b> '+esc(fact)+'</div>':'')+
    '<div class="sp-rw-alb"><small>'+esc(t.rwAlb)+' ('+a.em.length+')</small><div>'+a.em.map(function(e,i){return '<i'+(i===a.em.indexOf(em)?' class="new"':'')+'>'+e+'</i>'}).join("")+'</div></div>'+
    '<button type="button" class="sp-go" id="spGo">'+esc(t.rwNext)+' ➜</button></div>';
  confetti(box.querySelector(".speel"));if(yng)speak(t.rwS+" "+party,lang);try{o.beep&&o.beep(784,.1);setTimeout(function(){o.beep&&o.beep(1047,.18)},120)}catch(e){}
  try{box.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(e){}
  var done=false;box.querySelector("#spGo").onclick=function(){if(done)return;done=true;cb()}}

/* ---------- de speelomgeving van één spelletje ---------- */
function Ctx(o,cfg,play,onEnd){
  var lang=o.lang==="en"?"en":"nl",t=TX[cfg.sl||lang]||TX[lang],tier=tierOf(o.lv)||"5",self=this,last="",lastL=lang;
  this.t=t;this.lang=lang;this.tier=tier;this.cfg=cfg;this.el=play;this.miss=0;
  this.r=rng(hash(o.seed+"|"+(o.key||o.id)+"|"+cfg.g+"|"+(o.n||0))^(o.again||0));
  this.R=cfg.r||{k:3,"3":4,"4":4,"5":5,"7":5}[tier];
  this.alive=function(){return play.isConnected};
  this.voice=function(){return tier==="k"||tier==="3"||o.voice};
  this.say=function(s,l,cut){if(self.voice())speak(s,l||cfg.sl||lang,cut)};
  this.ask=function(s,l){last=s;lastL=l||cfg.sl||lang;var q=play.parentNode.querySelector(".sp-q span");if(q)q.textContent=s;self.say(s,lastL)};
  this.again=function(){speak(last,lastL)};
  this.ok=function(el){try{o.beep&&o.beep(660,.1);o.buzz&&o.buzz(25)}catch(e){}if(el){el.classList.add("sp-ok")}};
  this.bad=function(el){self.miss++;RUN=0;try{o.beep&&o.beep(190,.18);o.buzz&&o.buzz(90)}catch(e){}if(el){el.classList.remove("sp-no");void el.offsetWidth;el.classList.add("sp-no")}};
  this.cheer=function(){var w=pick(t.good,Math.random);RUN++;if(RUN>BEST)BEST=RUN;if(RUN===3||(RUN>=5&&RUN%5===0))w="🔥 "+t.rwRow.replace("{n}",RUN);var c=play.parentNode.querySelector(".sp-cheer");if(c){c.textContent=w;c.classList.remove("on");void c.offsetWidth;c.classList.add("on")}};
  var ended=false;this.lock=false;
  this.end=function(){if(ended)return;ended=true;onEnd(self.miss)};
  /* een ronde is gewonnen: tot de volgende ronde telt tikken niet (dubbel tikken slaat anders rondes over) */
  this.win=function(fn,ms){if(self.lock)return;self.lock=true;setTimeout(function(){if(!play.isConnected)return;self.lock=false;fn()},ms)};
  this.mark=function(el,v){if(window.MW_SPEEL_TEST&&el){if(v===false)el.removeAttribute("data-ok");else el.setAttribute("data-ok",v==null?"1":v)}};
  this.later=function(fn,ms){setTimeout(function(){if(play.isConnected)fn()},ms)};
  this.num=function(n){return NUM[cfg.sl||lang][n]||String(n)};
}

/* ================= de spelletjes ================= */
var GAMES={};

/* tel: n dingen in het veld; aantikken telt hardop mee; kies het getal */
GAMES.tel=function(c,x){var es=[].concat(c.e),min=c.min||1,max=c.max||5,used={},k=0;
  function round(){var n,g=0;do{n=ri(x.r,min,max)}while(used[n]&&g++<20);used[n]=1;var e=pick(es,x.r),grp=c.grp||(n>10?5:0),cnt=0;
    var objs="";for(var i=0;i<n;i++)objs+='<button type="button" class="sp-obj" style="animation-delay:'+(i*70%900)+'ms">'+e+'<i></i></button>'+(grp&&(i+1)%grp===0&&i<n-1?'<span class="sp-br"></span>':'');
    var os={};os[n]=1;var cand=shuf([n-1,n+1,n-2,n+2,n+3].filter(function(v){return v>=(min>0?1:0)}),x.r);while(Object.keys(os).length<3)os[cand.shift()]=1;
    var opts=Object.keys(os).map(Number).sort(function(a,b){return a-b});
    x.el.innerHTML='<div class="sp-field'+(grp?' rows':'')+(n>12?' sm':'')+'">'+objs+'</div><div class="sp-nums">'+opts.map(function(v){return '<button type="button" data-v="'+v+'">'+v+'</button>'}).join("")+'</div>';
    x.ask((c.q||x.t.tel).replace("{nm}",c.nm||""));
    [].forEach.call(x.el.querySelectorAll(".sp-obj"),function(b){b.onclick=function(){if(x.lock)return;if(b.classList.contains("cnt"))return;cnt++;b.classList.add("cnt");b.querySelector("i").textContent=cnt;x.say(x.num(cnt));try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}}});
    var wr=0;[].forEach.call(x.el.querySelectorAll(".sp-nums button"),function(b){if(+b.dataset.v===n)x.mark(b);b.onclick=function(){if(x.lock)return;
      if(+b.dataset.v===n){x.ok(b);x.cheer();x.say(x.num(n)+"!");x.win(function(){++k>=x.R?x.end():round()},900)}
      else{x.bad(b);b.disabled=true;if(++wr>=1)x.say(x.t.telTap)}}})}
  round()};

/* meer: twee groepen; tik de groep met de meeste (of de minste) */
GAMES.meer=function(c,x){var k=0,max=c.max||6;
  function round(){var a=ri(x.r,1,max),b;do{b=ri(x.r,1,max)}while(b===a||(x.tier!=="k"&&Math.abs(a-b)>3));var less=c.less===2?x.r()<.5:!!c.less,e=pick([].concat(c.e),x.r),e2=c.e2?pick([].concat(c.e2),x.r):e;
    var grp=function(n,ee){var s="";for(var i=0;i<n;i++)s+='<span>'+ee+'</span>';return s};
    x.el.innerHTML='<div class="sp-two"><button type="button" data-n="'+a+'">'+grp(a,e)+'</button><button type="button" data-n="'+b+'">'+grp(b,e2)+'</button></div>';
    x.ask(less?(c.q2||x.t.minder):(c.q||x.t.meer));var good=less?Math.min(a,b):Math.max(a,b);
    [].forEach.call(x.el.querySelectorAll("button"),function(bt){if(+bt.dataset.n===good)x.mark(bt);bt.onclick=function(){if(x.lock)return;if(+bt.dataset.n===good){x.ok(bt);x.cheer();x.win(function(){++k>=x.R?x.end():round()},800)}else x.bad(bt)}})}
  round()};

/* kies: een vraag (voorgelezen) en 2–4 plaatjes */
GAMES.kies=function(c,x){var rs=shuf(c.R,x.r).slice(0,Math.max(x.R,c.all?c.R.length:0)),k=0;if(c.keep)rs=c.R.slice(0,x.R);
  function round(){var R=rs[k],os=shuf(R.slice(1).map(opt),x.r),wr=0,lab=c.lab!=null?c.lab:x.tier!=="k";
    x.el.innerHTML='<div class="sp-pick n'+os.length+'">'+os.map(function(o,i){return '<button type="button" data-i="'+i+'">'+face(o,lab)+'</button>'}).join("")+'</div>';
    x.ask(R[0]);
    [].forEach.call(x.el.querySelectorAll("button"),function(b){var o=os[+b.dataset.i];if(o.ok)x.mark(b);b.onclick=function(){if(x.lock)return;
      if(c.so&&o.t)x.say(o.t,c.so,true);
      if(o.ok){x.ok(b);x.cheer();x.win(function(){++k>=rs.length?x.end():round()},c.so?1300:800)}
      else{x.bad(b);if(++wr>=2)[].forEach.call(x.el.querySelectorAll("button"),function(bb){if(os[+bb.dataset.i].ok)bb.classList.add("sp-hint")})}}})}
  round()};

/* sort: dingen één voor één in de goede bak */
GAMES.sort=function(c,x){var A=opt(c.a),B=opt(c.b),n={k:5,"3":6,"4":7,"5":8,"7":8}[x.tier],its=shuf(c.it.map(opt),x.r).slice(0,n),k=0;
  x.el.innerHTML='<div class="sp-card" id="spC"></div><div class="sp-bins"><button type="button" data-b="0">'+face(A,1)+'<em></em></button><button type="button" data-b="1">'+face(B,1)+'<em></em></button></div>';
  x.ask(c.q);var card=x.el.querySelector("#spC"),bins=x.el.querySelectorAll(".sp-bins button");
  var shown=false;function show(){shown=true;var o=its[k];card.className="sp-card";void card.offsetWidth;card.className="sp-card in";card.innerHTML=face(o,x.tier!=="k"||!o.e);x.mark(bins[0],o.b?false:"1");x.mark(bins[1],o.b?"1":false);if(x.tier==="k"&&o.t)x.say(o.t,null,k>0)}
  [].forEach.call(bins,function(b){b.onclick=function(){if(x.lock||!shown)return;var o=its[k];if(!o)return;
    if((+b.dataset.b===1)===!!o.b){x.ok();b.querySelector("em").innerHTML+='<span>'+(o.e||esc(o.t))+'</span>';b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop");if(++k>=its.length){x.cheer();card.innerHTML="🎉";x.win(x.end,700)}else show()}
    else x.bad(card)}});
  x.later(show,x.voice()?1500:100)};

/* mem: memory met paren (plaatje–plaatje, getal–stippen, woord–plaatje, som–antwoord) */
GAMES.mem=function(c,x){var n={k:3,"3":4,"4":5,"5":6,"7":6}[x.tier];if(c.n)n=Math.min(n,c.n);var ps=shuf(c.p,x.r).slice(0,n),cards=[];
  ps.forEach(function(p,i){cards.push({k:i,v:p[0]});cards.push({k:i,v:p[1]==null?p[0]:p[1]})});cards=shuf(cards,x.r);
  var open=[],lock=false,found=0,seen={},mis=0;
  x.el.innerHTML='<div class="sp-mem c'+(cards.length<=6?3:cards.length<=8?4:4)+'">'+cards.map(function(cd,i){var o=opt(cd.v);return '<button type="button" data-i="'+i+'"'+(window.MW_SPEEL_TEST?' data-k="'+cd.k+'"':'')+'><span class="bk">?</span><span class="ft'+(o.e?'':' tx')+'">'+(o.e||esc(o.t))+'</span></button>'}).join("")+'</div>';
  x.ask(c.q||x.t.mem);var bs=[].slice.call(x.el.querySelectorAll("button"));
  if(x.tier==="k"){lock=true;bs.forEach(function(b){b.classList.add("on")});x.later(function(){bs.forEach(function(b){b.classList.remove("on")});lock=false},2200)}
  bs.forEach(function(b){b.onclick=function(){if(x.lock)return;var i=+b.dataset.i;if(lock||b.classList.contains("on"))return;b.classList.add("on");open.push(i);
    var o=opt(cards[i].v);if(o.t&&(c.so||(o.e&&x.tier==="k")))x.say(o.t,c.so,true);
    if(open.length<2)return;var a=open[0],d=open[1];open=[];
    if(cards[a].k===cards[d].k){x.ok();bs[a].classList.add("hit");bs[d].classList.add("hit");if(++found>=ps.length){x.cheer();x.win(x.end,900)}}
    else{lock=true;if(seen[a]||seen[d]){mis++;if(mis>2)x.miss++}seen[a]=seen[d]=1;x.later(function(){bs[a].classList.remove("on");bs[d].classList.remove("on");lock=false},x.tier==="k"?1300:900)}}})};

/* rij: tik de dingen in de goede volgorde aan */
GAMES.rij=function(c,x){var n=c.n||{k:3,"3":4,"4":5,"5":5,"7":5}[x.tier],rounds=c.r||2,k=0;
  function round(){var its;
    if(c.num){var set={},g=0;while(Object.keys(set).length<n&&g++<200)set[ri(x.r,c.num[0],c.num[1])]=1;its=Object.keys(set).map(Number).sort(function(a,b){return a-b});if(c.desc)its.reverse();its=its.map(String)}
    else{var all=c.it,st=all.length>n?ri(x.r,0,all.length-n):0;its=c.loose&&all.length>n?shuf(all.map(function(v,i){return i}),x.r).slice(0,n).sort(function(a,b){return a-b}).map(function(i){return all[i]}):all.slice(st,st+n)}
    var os=its.map(opt),ord=shuf(os.map(function(o,i){return i}),x.r),pos=0;if(ord.join()===os.map(function(o,i){return i}).join())ord.reverse();
    x.el.innerHTML='<div class="sp-line">'+os.map(function(){return '<i></i>'}).join("")+'</div><div class="sp-pool">'+ord.map(function(i){return '<button type="button" data-i="'+i+'">'+face(os[i],x.tier!=="k")+'</button>'}).join("")+'</div>';
    x.ask(c.q||(c.desc?x.t.rijD:x.t.rijN));var slots=x.el.querySelectorAll(".sp-line i");
    [].forEach.call(x.el.querySelectorAll(".sp-pool button"),function(b){b.onclick=function(){if(x.lock)return;var i=+b.dataset.i;
      if(i===pos){x.ok();slots[pos].innerHTML=face(os[i],x.tier!=="k");slots[pos].classList.add("on");b.classList.add("gone");if(c.num)x.say(x.num(+its[i]),null,true);pos++;
        if(pos>=os.length){x.cheer();x.win(function(){++k>=rounds?x.end():round()},900)}}
      else x.bad(b)}})}
  round()};

/* vang: dingen zweven voorbij; tik alleen de goede */
GAMES.vang=function(c,x){var need=c.n||{k:5,"3":6,"4":8,"5":8,"7":8}[x.tier],got=0,good=c.good.map(opt),bad=c.bad.map(opt),slow=x.tier==="k"?9:x.tier==="3"?7.5:6,since=0,lane=0;
  x.el.innerHTML='<div class="sp-sky"></div><div class="sp-bar"><i></i></div>';var sky=x.el.querySelector(".sp-sky"),bar=x.el.querySelector(".sp-bar i");
  x.ask(c.q);
  function spawn(){if(!x.alive()||got>=need)return;var isG=since>=2||x.r()<.5;since=isG?0:since+1;var o=pick(isG?good:bad,x.r),b=document.createElement("button");b.type="button";b.className="sp-fl";
    lane=(lane+1+Math.floor(x.r()*2))%4;b.style.left=(4+lane*24+x.r()*6)+"%";b.style.animationDuration=(slow+x.r()*2)+"s";b.innerHTML=face(o,1);if(isG)x.mark(b);
    b.onclick=function(){if(x.lock)return;if(b.classList.contains("pop"))return;if(isG){b.removeAttribute("data-ok");b.classList.add("pop");x.ok();got++;bar.style.width=Math.round(got/need*100)+"%";setTimeout(function(){b.remove()},350);if(got>=need){x.cheer();x.win(x.end,800)}}else x.bad(b)};
    b.addEventListener("animationend",function(e){if(e.animationName==="spFloat")b.remove()});sky.appendChild(b);
    setTimeout(spawn,x.tier==="k"?1500:1150)}
  x.later(spawn,x.voice()?1200:200)};

/* bouw: maak het woord met lettertegels */
GAMES.bouw=function(c,x){var ws=shuf(c.w,x.r).slice(0,Math.min(x.R,4)),k=0,extra={k:0,"3":1,"4":2,"5":3,"7":3}[x.tier],abc=c.abc||"aeioustnrklmdpb";
  function round(){var w=ws[k],o=opt(w),word=o.t,ls=word.split(""),pool=ls.slice(),g=0;while(pool.length<ls.length+extra&&g++<40){var ch=abc.charAt(Math.floor(x.r()*abc.length));if(ls.indexOf(ch)<0&&pool.indexOf(ch)<0)pool.push(ch)}
    pool=shuf(pool,x.r);var pos=0;
    x.el.innerHTML='<div class="sp-big">'+o.e+'</div><div class="sp-slots">'+ls.map(function(){return '<i></i>'}).join("")+'</div><div class="sp-tiles">'+pool.map(function(ch,i){return '<button type="button" data-c="'+esc(ch)+'">'+esc(ch)+'</button>'}).join("")+'</div>';
    x.ask(c.q||x.t.bouw);x.say(word,c.so||null,false);x.mark(x.el,word);var slots=x.el.querySelectorAll(".sp-slots i");
    x.el.querySelector(".sp-big").onclick=function(){if(x.lock)return;x.say(word,c.so||null)};
    [].forEach.call(x.el.querySelectorAll(".sp-tiles button"),function(b){b.onclick=function(){if(x.lock)return;
      if(b.dataset.c===ls[pos]){x.ok();slots[pos].textContent=ls[pos];slots[pos].classList.add("on");b.classList.add("gone");pos++;
        if(pos>=ls.length){x.cheer();x.say(word,c.so||null);x.win(function(){++k>=ws.length?x.end():round()},1200)}}
      else x.bad(b)}})}
  round()};

/* som: de som staat boven, tik de ballon met het goede antwoord */
function somGen(c,x){var r=x.r,t=c.t,max=c.max||10,a,b,of=c.of?pick([].concat(c.of),r):0,mul=x.lang==="en"?"×":"×",div=x.lang==="en"?"÷":":";
  if(t==="plus"){a=ri(r,1,max-1);b=ri(r,1,max-a);return{q:a+" + "+b,a:a+b}}
  if(t==="tien"){a=ri(r,6,9);b=ri(r,11-a,9);return{q:a+" + "+b,a:a+b}}
  if(t==="min"){a=ri(r,2,max);b=ri(r,1,a-(c.nz?1:0)||1);return{q:a+" − "+b,a:a-b}}
  if(t==="splits"){a=ri(r,0,of);return{q:a+" + … = "+of,a:of-a}}
  if(t==="dubbel"){a=ri(r,1,max);return{q:a+" + "+a,a:2*a}}
  if(t==="helft"){a=ri(r,1,max);return{q:x.t.half.replace("{n}",2*a),a:a}}
  if(t==="tafel"){a=ri(r,1,10);return{q:a+" "+mul+" "+of,a:a*of}}
  if(t==="deel"){a=ri(r,1,10);return{q:(a*of)+" "+div+" "+of,a:a}}
  if(t==="keer10"){a=ri(r,1,max);b=pick(c.by||[10],r);return{q:a+" "+mul+" "+b,a:a*b}}
  if(t==="na"){a=ri(r,c.min||1,max);return{q:(a-1)+", "+a+", …",a:a+1}}
  if(t==="voor"){a=ri(r,(c.min||1)+1,max);return{q:"…, "+a+", "+(a+1),a:a-1}}
  if(t==="sprong"){a=ri(r,0,max);return{q:(a*of)+", "+((a+1)*of)+", …",a:(a+2)*of}}
  if(t==="geld"){a=ri(r,1,max);b=ri(r,1,max);return{q:"€ "+a+" + € "+b,a:a+b,pre:"€ "}}
  if(t==="proc"){b=pick(c.p||[10,25,50],r);a=ri(r,1,max/ (b===25||b===75?4:b===20?5:b===10?10:2))*(b===25||b===75?4:b===20?5:b===10?10:2);return{q:b+"% "+x.t.of+" "+a,a:a*b/100}}
  if(t==="breuk"){b=pick(c.d||[2,4],r);a=ri(r,1,Math.floor(max/b))*b;return{q:"1/"+b+" "+x.t.of+" "+a,a:a/b}}
  if(t==="kw"){a=ri(r,2,max);return{q:a+" "+mul+" "+a,a:a*a}}
  if(t==="groot"){a=pick([25,50,125,250],r);b=ri(r,2,8);return{q:b+" "+mul+" "+a,a:a*b}}
  if(t==="mix"){return somGen(pick(c.mix,r),x)}
  a=ri(r,1,max);return{q:a+" + 1",a:a+1}}
GAMES.som=function(c,x){var k=0,seen={},nOpt=x.tier==="5"?4:3,cols=["#ff6b6b","#4d96ff","#6bcb77","#ffb020","#b983ff"];
  function round(){var s,g=0;do{s=somGen(c,x)}while(seen[s.q]&&g++<30);seen[s.q]=1;var os={};os[s.a]=1;
    var cand=shuf([s.a+1,s.a-1,s.a+2,s.a-2,s.a+10,s.a-10,s.a+3].filter(function(v){return v>=0}),x.r);while(Object.keys(os).length<nOpt)os[cand.shift()]=1;
    var opts=shuf(Object.keys(os).map(Number),x.r),c0=Math.floor(x.r()*5);
    x.el.innerHTML='<div class="sp-sum">'+esc(s.q)+(/…/.test(s.q)||/[a-z]/i.test(s.q)?'':' = ?')+'</div><div class="sp-bal">'+opts.map(function(v,i){return '<button type="button" data-v="'+v+'" style="--c:'+cols[(c0+i)%5]+';animation-delay:-'+(i*.7)+'s"><b>'+(s.pre||"")+v+'</b></button>'}).join("")+'</div>';
    x.ask(c.q||x.t.som);
    [].forEach.call(x.el.querySelectorAll(".sp-bal button"),function(b){if(+b.dataset.v===s.a)x.mark(b);b.onclick=function(){if(x.lock)return;
      if(+b.dataset.v===s.a){x.ok();b.classList.add("pop");x.cheer();x.win(function(){++k>=x.R?x.end():round()},750)}else{x.bad(b);b.disabled=true}}})}
  round()};

/* klok: kies de goede klok bij een tijd, of de goede tijd bij een klok */
function timeTxt(h,m,t,lang){var n=h%12+1,H=function(s,hh,mm){return s.replace("{h}",hh).replace("{m}",mm)};
  if(m===0)return H(t.uur,h);if(m===15)return H(t.ko,h);if(m===45)return H(t.kv,n);
  if(lang==="en"){if(m===30)return H(t.halfT,h);return m<30?H(t.over,h,m):H(t.voor,n,60-m)}
  if(m===30)return H(t.halfT,n);if(m<20)return H(t.over,h,m);if(m<30)return H(t.vh,n,30-m);if(m<45)return H(t.oh,n,m-30);return H(t.voor,n,60-m)}
function clockSVG(h,m){var s='<svg viewBox="0 0 100 100" class="sp-clk"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#3a6fd8" stroke-width="5"/>';
  for(var i=1;i<=12;i++){var a=i/12*Math.PI*2;s+='<text x="'+(50+Math.sin(a)*36).toFixed(1)+'" y="'+(50-Math.cos(a)*36+4.5).toFixed(1)+'" font-size="11" font-weight="700" text-anchor="middle" fill="#2b3a67" font-family="Fredoka,Arial Rounded MT Bold,sans-serif">'+i+'</text>'}
  var ah=((h%12)+m/60)/12*Math.PI*2,am=m/60*Math.PI*2;
  s+='<line x1="50" y1="50" x2="'+(50+Math.sin(ah)*20).toFixed(1)+'" y2="'+(50-Math.cos(ah)*20).toFixed(1)+'" stroke="#2b3a67" stroke-width="5.5" stroke-linecap="round"/><line x1="50" y1="50" x2="'+(50+Math.sin(am)*29).toFixed(1)+'" y2="'+(50-Math.cos(am)*29).toFixed(1)+'" stroke="#ff6b6b" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#2b3a67"/></svg>';return s}
GAMES.klok=function(c,x){var step=c.step||60,k=0,seen={},pickClock=c.digi?false:(c.pick!=null?c.pick:(x.tier==="k"||x.tier==="3"));
  function tm(){return{h:ri(x.r,1,12),m:step>=60?0:step*ri(x.r,0,60/step-1)}}
  function round(){var a,g=0;do{a=tm()}while(seen[a.h+":"+a.m]&&g++<30);seen[a.h+":"+a.m]=1;var os=[a],key={};key[a.h+":"+a.m]=1;g=0;
    while(os.length<3&&g++<60){var b=g<3?{h:a.m===0?(a.h%12)+1:a.h,m:a.m===0?0:(a.m+step)%60}:tm();if(!key[b.h+":"+b.m]){key[b.h+":"+b.m]=1;os.push(b)}}
    os=shuf(os,x.r);var txt=function(o){if(c.digi){var H=c.h24?(o.h%12)+12:o.h;return (H<10?"0":"")+H+":"+(o.m<10?"0":"")+o.m}return timeTxt(o.h,o.m,x.t,x.lang)};
    if(pickClock){x.el.innerHTML='<div class="sp-pick n3 clk">'+os.map(function(o,i){return '<button type="button" data-i="'+i+'">'+clockSVG(o.h,o.m)+'</button>'}).join("")+'</div>';x.ask(x.t.klokA.replace("{t}",txt(a)))}
    else{x.el.innerHTML='<div class="sp-oneclk">'+clockSVG(a.h,a.m)+'</div><div class="sp-words">'+os.map(function(o,i){return '<button type="button" data-i="'+i+'">'+esc(txt(o))+'</button>'}).join("")+'</div>';x.ask(c.digi?(c.h24?x.t.klokPM:x.t.klokD):x.t.klokB)}
    [].forEach.call(x.el.querySelectorAll("button"),function(b){if(os[+b.dataset.i]===a)x.mark(b);b.onclick=function(){if(x.lock)return;if(os[+b.dataset.i]===a){x.ok(b);x.cheer();x.win(function(){++k>=x.R?x.end():round()},800)}else{x.bad(b);b.disabled=true}}})}
  round()};


/* zet: zet de klok zelf op de gevraagde tijd met de knoppen (uren, en minuten als step < 60) */
GAMES.zet=function(c,x){var step=c.step||60,k=0,seen={};
  function round(){var a,g=0;do{a={h:ri(x.r,1,12),m:step>=60?0:step*ri(x.r,0,60/step-1)}}while(seen[a.h+":"+a.m]&&g++<30);seen[a.h+":"+a.m]=1;
    var h,m=0;do{h=ri(x.r,1,12)}while(h===a.h);if(step<60&&a.m!==0&&x.r()<.5)m=0;else if(step<60)m=(a.m+step*ri(x.r,1,2))%60;
    x.el.innerHTML='<div class="sp-oneclk big"></div><div class="sp-set"><div><button type="button" data-d="-60">−</button><b>'+esc(x.t.zetH)+'</b><button type="button" data-d="60">+</button></div>'+(step<60?'<div><button type="button" data-d="-'+step+'">−</button><b>'+esc(x.t.zetM)+'</b><button type="button" data-d="'+step+'">+</button></div>':'')+'</div><button type="button" class="sp-go" data-d="0">✔</button>';
    x.ask((c.q||x.t.zetQ).replace("{t}",timeTxt(a.h,a.m,x.t,x.lang)));var face=x.el.querySelector(".sp-oneclk"),bs=[].slice.call(x.el.querySelectorAll("button"));
    function draw(){face.innerHTML=clockSVG(h,m);var ok=h===a.h&&m===a.m,dh=((a.h-h)+12)%12;
      bs.forEach(function(b){var d=+b.dataset.d,want=ok?d===0:(m!==a.m?(step<60&&d===(((a.m-m+60)%60)<=30?step:-step)):(d===(dh<=6?60:-60)));x.mark(b,want?"1":false)})}
    draw();
    bs.forEach(function(b){b.onclick=function(){if(x.lock)return;var d=+b.dataset.d;
      if(d===0){if(h===a.h&&m===a.m){x.ok(face);x.cheer();x.win(function(){++k>=Math.min(x.R,4)?x.end():round()},900)}else x.bad(face);return}
      if(Math.abs(d)===60){h=((h-1+(d>0?1:11))%12)+1}else{m=(m+d+60)%60}
      try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}draw()}})}
  round()};

/* steek: veilig oversteken in 3D (links-rechts-links, dan pas lopen); zonder 3D een paar keuzevragen */
GAMES.steek=function(c,x){var fb=function(){GAMES.kies({g:"kies",R:c.fb||x.t.steekFb,lab:true},x)};if(!MW.Speel3D||window.MW_NO3D||!MW.Speel3D.can())return fb();
  MW.Speel3D.ready(function(ok){if(!x.alive())return;if(ok)MW.Speel3D.games.steek(c,x);else fb()})};

/* robot: programmeren. Zet opdrachten klaar (kleuters en groep 3: pijlen; vanaf groep 4: vooruit, draai links, draai rechts) en druk op Start.
   De robot voert het programma stap voor stap uit op een schuin bord. Mislukt het, dan blijft het programma staan om te verbeteren (debuggen). */
GAMES.robot=function(c,x){var T=x.tier,rel=c.rel!=null?c.rel:(T==="4"||T==="5"||T==="7"),n=c.n||{k:3,"3":4,"4":4,"5":5,"7":5}[T],nob=c.ob!=null?c.ob:{k:0,"3":1,"4":2,"5":4,"7":6}[T],rg=c.len||{k:[2,3],"3":[3,5],"4":[3,6],"5":[5,9],"7":[6,11]}[T],
  k=0,R=Math.min(x.R,c.R||3),DX=[0,1,0,-1],DY=[-1,0,1,0],OB=["🪨","🌳","🧱","📦"],CMD=rel?["F","L","R"]:["0","1","2","3"],SYM={F:"⬆",L:"↶",R:"↷","0":"↑","1":"→","2":"↓","3":"←"},V3=c._v3||null,view=null,runId=0;
  function step(st,m,blk){var d=st[2],nx=st[0],ny=st[1];if(m==="L")d=(d+3)%4;else if(m==="R")d=(d+1)%4;else{var dd=m==="F"?d:+m;nx+=DX[dd];ny+=DY[dd];if(nx<0||ny<0||nx>=n||ny>=n||blk[nx+","+ny])return null}return[nx,ny,d]}
  function solve(s0,tx,ty,blk){var q=[[s0,[]]],seen={};seen[s0.join()]=1;while(q.length){var it=q.shift();if(it[0][0]===tx&&it[0][1]===ty)return it[1];if(it[1].length>12)continue;
      for(var i=0;i<CMD.length;i++){var ns=step(it[0],CMD[i],blk);if(ns&&!seen[ns.join()]){seen[ns.join()]=1;q.push([ns,it[1].concat(CMD[i])])}}}return null}
  function round(){var s0,tx,ty,blk,sol,g=0;
    do{blk={};s0=[ri(x.r,0,n-1),ri(x.r,0,n-1),rel?ri(x.r,0,3):0];tx=ri(x.r,0,n-1);ty=ri(x.r,0,n-1);for(var i=0;i<nob;i++){var bx=ri(x.r,0,n-1),by=ri(x.r,0,n-1);if((bx!==s0[0]||by!==s0[1])&&(bx!==tx||by!==ty))blk[bx+","+by]=pick(OB,x.r)}
      sol=(tx===s0[0]&&ty===s0[1])?null:solve(s0,tx,ty,blk)}while((!sol||sol.length<rg[0]||sol.length>rg[1])&&g++<400);
    if(!sol){blk={};s0=[0,n-1,0];tx=0;ty=n-3;sol=solve(s0,tx,ty,blk)}
    var prog=[],cur=s0.slice(),busy=false,max=sol.length+3,cells="";runId++;
    if(view){try{view.dispose()}catch(e){}view=null}
    if(!V3)for(var y=0;y<n;y++)for(var xx=0;xx<n;xx++)cells+='<span data-p="'+xx+","+y+'"><i></i></span>';
    x.el.innerHTML=(V3?'<div class="sp-3h"></div>':'<div class="sp-bot n'+n+'"><div class="g">'+cells+'</div></div>')+'<div class="sp-prog"></div><div class="sp-cmd">'+CMD.map(function(m){return '<button type="button" data-m="'+m+'">'+SYM[m]+(rel?'<small>'+x.t[m==="F"?"fwd":m==="L"?"tl":"tr"]+'</small>':'')+'</button>'}).join("")+
      '<button type="button" class="un" data-m="un">⌫</button><button type="button" class="go" data-m="go">▶ '+x.t.go+'</button></div>';
    if(V3){view=V3(x.el.firstChild,{n:n,blk:blk,s0:s0,tx:tx,ty:ty,rel:rel});if(!view){V3=null;return round()}}
    x.ask(c.q||x.t.botQ);var pr=x.el.querySelector(".sp-prog"),bts=[].slice.call(x.el.querySelectorAll(".sp-cmd button"));
    function cell(a,b){return view?null:x.el.querySelector('[data-p="'+a+","+b+'"]')}
    function draw(hi,ev){if(view)view.set(cur,ev);else{[].forEach.call(x.el.querySelectorAll(".g span"),function(sp){var p=sp.dataset.p,i=sp.querySelector("i");sp.className="";i.textContent=blk[p]||"";i.style.transform=""});
        var t=cell(tx,ty);t.classList.add("tg");t.querySelector("i").textContent="⭐";var me=cell(cur[0],cur[1]);me.classList.add("me");if(rel)me.classList.add("d"+cur[2]);me.querySelector("i").textContent=(cur[0]===tx&&cur[1]===ty)?"🎉":"🤖"}
      pr.innerHTML=prog.map(function(m,i){return '<b class="'+(i===hi?"on":"")+'">'+SYM[m]+'</b>'}).join("")||"<u>…</u>";
      var pre=prog.length<=sol.length&&prog.join()===sol.slice(0,prog.length).join(),want=!pre?"un":prog.length===sol.length?"go":sol[prog.length];bts.forEach(function(b){x.mark(b,b.dataset.m===want?"1":false)})}
    function back(){var id=runId;setTimeout(function(){if(id===runId&&x.el.isConnected){cur=s0.slice();draw(-1,"reset")}},view?950:700)}
    function run(){busy=true;runId++;cur=s0.slice();draw(-1,"reset");var i=0;(function nx(){if(!x.el.isConnected)return;draw(i);
        if(i>=prog.length){busy=false;if(cur[0]===tx&&cur[1]===ty){x.ok(cell(tx,ty));if(view)view.win();x.cheer();x.win(function(){++k>=R?x.end():round()},view?1500:1100)}else{x.bad(cell(cur[0],cur[1]));if(view)view.oops();back()}return}
        var ns=step(cur,prog[i],blk);if(!ns){busy=false;x.bad(cell(cur[0],cur[1]));if(view)view.bump(prog[i],cur);back();return}cur=ns;i++;setTimeout(nx,view?520:430)})()}
    bts.forEach(function(b){b.onclick=function(){if(x.lock||busy)return;var m=b.dataset.m;if(m==="go"){if(prog.length)run();return}if(m==="un"){prog.pop();runId++;cur=s0.slice();draw(-1,"reset");return}if(prog.length>=max)return x.bad(b);prog.push(m);draw()}});
    draw(-1,"reset")}
  round()};

/* bit: lampjes. tel = zet zoveel lampjes aan; anders binair: elke lamp is 1, 2, 4, 8 of 16 waard, maak het gevraagde getal. */
GAMES.bit=function(c,x){var tel=c.m==="tel"||(c.m==null&&(x.tier==="k"||x.tier==="3")),nb=c.n||{k:4,"3":5,"4":3,"5":4,"7":5}[x.tier],k=0,last=-1;
  function round(){var tg,g=0,st=[],i,h="";do{tg=tel?ri(x.r,1,nb):ri(x.r,1,(1<<nb)-1)}while(tg===last&&g++<9);last=tg;
    for(i=0;i<nb;i++){st.push(0);var v=1<<(nb-1-i);h+='<button type="button" data-i="'+i+'"><span>💡</span>'+(tel?'':'<small>'+v+'</small>')+'</button>'}
    x.el.innerHTML='<div class="sp-bit">'+h+'</div><div class="sp-bitsum">'+(tel?'':'= <b>0</b>')+'</div>';x.ask((tel?(c.q||x.t.bitQ0):(c.q||x.t.bitQ)).replace("{n}",tg));
    var bs=[].slice.call(x.el.querySelectorAll(".sp-bit button")),sum=x.el.querySelector(".sp-bitsum b");
    function val(){var s=0;for(var j=0;j<nb;j++)if(st[j])s+=tel?1:1<<(nb-1-j);return s}
    function hint(){var on=val(),done=false;bs.forEach(function(b,j){var w;if(tel)w=on<tg?!st[j]:on>tg?!!st[j]:false;else w=(!!st[j])!==!!(tg&(1<<(nb-1-j)));if(w&&!done){x.mark(b,"1");done=true}else x.mark(b,false)})}
    bs.forEach(function(b,j){b.onclick=function(){if(x.lock)return;st[j]=st[j]?0:1;b.classList.toggle("on",!!st[j]);if(sum)sum.textContent=val();hint();if(val()===tg){x.cheer();x.win(function(){++k>=x.R?x.end():round()},1000)}}});
    hint()}
  round()};

/* wip: de hefboom. zwaar = welke kant gaat omlaag; anders: leg de blokken rechts op de plek waar gewicht x afstand aan beide kanten gelijk is. */
GAMES.wip=function(c,x){var zwaar=c.m==="zwaar"||(c.m==null&&(x.tier==="k"||x.tier==="3")),spiegel=c.m==="spiegel"||(c.m==null&&x.tier==="4"),k=0,last="";
  function blk(n){var h="";for(var i=0;i<n;i++)h+="<u></u>";return h}
  function round(){var L,a,Rw,b,g=0,key;
    do{if(zwaar){a=b=2;L=ri(x.r,1,x.tier==="k"?4:6);do{Rw=ri(x.r,1,x.tier==="k"?4:6)}while(Rw===L)}
      else if(spiegel){L=Rw=ri(x.r,1,4);a=b=ri(x.r,1,3)}
      else{do{b=ri(x.r,1,3);Rw=ri(x.r,1,4);a=ri(x.r,1,3);L=Rw*b/a}while(L!==Math.floor(L)||L>6||(a===b&&g++<20))}
      key=L+"."+a+"."+Rw+"."+b}while(key===last&&g++<30);last=key;
    var slot=function(side,i){var has=side==="l"?i===a:(zwaar&&i===b);return '<span class="sl '+side+'" style="'+(side==="l"?"right":"left")+':'+(50+i*14)+'%">'+(side==="l"||zwaar?(has?'<b class="st">'+blk(side==="l"?L:Rw)+'</b>':''):'<button type="button" data-i="'+i+'">'+i+'</button>')+'<i>'+i+'</i></span>'};
    x.el.innerHTML='<div class="sp-wip"><div class="bm">'+[3,2,1].map(function(i){return slot("l",i)}).join("")+[1,2,3].map(function(i){return slot("r",i)}).join("")+'</div><div class="pv"></div></div>'+
      (zwaar?'<div class="sp-two2"><button type="button" data-s="l">⬅️</button><button type="button" data-s="r">➡️</button></div>':'<div class="sp-wipw"><b class="st">'+blk(Rw)+'</b></div>');
    var bm=x.el.querySelector(".bm");x.ask(zwaar?x.t.wipQ0:(c.q||x.t.wipQ));
    function tilt(d){bm.style.transform="rotate("+d+"deg)"}
    if(zwaar){var ans=L>Rw?"l":"r";[].forEach.call(x.el.querySelectorAll(".sp-two2 button"),function(bt){if(bt.dataset.s===ans)x.mark(bt);bt.onclick=function(){if(x.lock)return;
        if(bt.dataset.s===ans){tilt(ans==="l"?-11:11);x.ok(bt);x.cheer();x.win(function(){++k>=x.R?x.end():round()},1100)}else x.bad(bt)}})}
    else{tilt(-11);[].forEach.call(x.el.querySelectorAll(".sl.r button"),function(bt){var i=+bt.dataset.i;if(i===b)x.mark(bt);bt.onclick=function(){if(x.lock)return;
        if(i===b){bt.outerHTML='<b class="st">'+blk(Rw)+'</b>';var w=x.el.querySelector(".sp-wipw");if(w)w.innerHTML="";tilt(0);x.cheer();x.win(function(){++k>=x.R?x.end():round()},1200)}
        else{tilt(Rw*i>L*a?11:-11);x.bad(bt);setTimeout(function(){if(bm.isConnected)tilt(-11)},600)}}})}}
  round()};

/* tandwiel: een rij tandwielen. Het eerste draait met de klok mee; hoe draait het laatste? Na het antwoord gaan ze allemaal draaien. */
GAMES.tandwiel=function(c,x){var k=0,last=0,rng=c.n||{k:[2,3],"3":[2,3],"4":[2,4],"5":[3,5],"7":[3,6]}[x.tier];
  function round(){var n,g=0;do{n=ri(x.r,rng[0],rng[1])}while(n===last&&g++<9);last=n;var same=n%2===1,h="";
    for(var i=0;i<n;i++)h+='<span class="gw'+(i===0?" a on":i===n-1?" z":"")+(i%2?" rv":"")+'">⚙️</span>';
    x.el.innerHTML='<div class="sp-gear n'+n+'">'+h+'</div><div class="sp-two2 tx"><button type="button" data-a="1">↻<small>'+x.t.cw+'</small></button><button type="button" data-a="0">↺<small>'+x.t.ccw+'</small></button></div>';
    x.ask(c.q||x.t.tandQ);
    [].forEach.call(x.el.querySelectorAll(".sp-two2 button"),function(bt){var good=(bt.dataset.a==="1")===same;if(good)x.mark(bt);bt.onclick=function(){if(x.lock)return;
      if(good){[].forEach.call(x.el.querySelectorAll(".gw"),function(gw){gw.classList.add("on")});x.ok(bt);x.cheer();x.win(function(){++k>=x.R?x.end():round()},1700)}else x.bad(bt)}})}
  round()};

/* kompas: de windroos. Tik de gevraagde windrichting aan, of (c.draai) reken uit waar je na een draai heen kijkt. */
GAMES.kompas=function(c,x){var eight=c.d8!=null?c.d8:(x.tier==="5"||x.tier==="7"),KEYS=eight?["N","NE","E","SE","S","SW","W","NW"]:["N","E","S","W"],k=0,last="",lab=c.lab!=null?c.lab:(x.tier==="k"||x.tier==="3");
  function round(){var ans,q;if(c.draai){var a=ri(x.r,0,3),t=pick([1,2,3],x.r);ans=["N","E","S","W"][(a+t)%4];q=x.t.draaiQ.replace("{a}",x.t.wind[["N","E","S","W"][a]]).replace("{t}",x.t.turn[t])}
    else{var g=0;do{ans=pick(KEYS,x.r)}while(ans===last&&g++<9);q=(c.q||x.t.kompasQ).replace("{d}",x.t.wind[ans])}last=ans;
    x.el.innerHTML='<div class="sp-rose"><div class="ndl"></div>'+KEYS.map(function(d,i){var ang=i*(360/KEYS.length),r=d.length>1?36:41;return '<button type="button" data-d="'+d+'" class="'+(d.length>1?"sm":"")+'" style="left:'+(50+Math.sin(ang*Math.PI/180)*r)+'%;top:'+(50-Math.cos(ang*Math.PI/180)*r)+'%">'+((lab||d==="N")?x.t.windL[d]:"")+'</button>'}).join("")+'</div>';
    x.ask(q);var ndl=x.el.querySelector(".ndl");if(c.draai)ndl.style.transform="translate(-50%,-100%) rotate("+(a*90)+"deg)";
    [].forEach.call(x.el.querySelectorAll("button"),function(b){var d=b.dataset.d;if(d===ans)x.mark(b);b.onclick=function(){if(x.lock)return;ndl.style.transform="translate(-50%,-100%) rotate("+(KEYS.indexOf(d)*(360/KEYS.length))+"deg)";
      if(d===ans){x.ok(b);b.textContent=x.t.windL[d];x.cheer();x.win(function(){++k>=x.R?x.end():round()},900)}else x.bad(b)}})}
  round()};

/* kaart: een plattegrond met vakken. loop = stap voor stap met N/O/Z/W naar de schat; vak = tik vak B3 aan; route = lees de route en tik het eindpunt aan. */
GAMES.kaart=function(c,x){var n=c.n||(x.tier==="k"?4:5),m=c.m||"loop",k=0,R=m==="loop"?Math.min(x.R,3):Math.min(x.R,4),DEC=["🌳","🏠","⛲","🌊","🌳","⛰️","🌷"],AB="ABCDEF",V3=(c.m||"loop")==="loop"&&c._v3||null,view=null;
  function round(){var deco={},i,cells="",sx=ri(x.r,0,n-1),sy=ri(x.r,0,n-1),tx,ty,g=0,legs="";
    if(m==="route"){var dx,dy;do{dx=ri(x.r,-(n-1),n-1);dy=ri(x.r,-(n-1),n-1)}while((dx===0||dy===0||sx+dx<0||sx+dx>=n||sy+dy<0||sy+dy>=n)&&g++<200);if(g>=200){sx=0;sy=n-1;dx=2;dy=-2}tx=sx+dx;ty=sy+dy;
      var L=function(v,pos,neg){return x.t.leg.replace("{n}",Math.abs(v)+" "+x.t.vakW[Math.abs(v)===1?0:1]).replace("{d}",x.t.wind[v>0?pos:neg])};legs=L(dy,"S","N")+x.t.en+L(dx,"E","W")}
    else do{tx=ri(x.r,0,n-1);ty=ri(x.r,0,n-1)}while(Math.abs(tx-sx)+Math.abs(ty-sy)<(m==="vak"?0:2)&&g++<50);
    for(i=0;i<(m==="vak"?5:3);i++){var cx=ri(x.r,0,n-1),cy=ri(x.r,0,n-1);if((cx!==sx||cy!==sy)&&(cx!==tx||cy!==ty))deco[cx+","+cy]=pick(DEC,x.r)}
    var px=sx,py=sy,grid=m!=="loop";
    if(view){try{view.dispose()}catch(e){}view=null}
    if(!V3)for(var y=0;y<n;y++)for(var xx=0;xx<n;xx++)cells+='<button type="button" data-x="'+xx+'" data-y="'+y+'"'+(m==="loop"?' tabindex="-1"':'')+'><i>'+(deco[xx+","+y]||"")+'</i></button>';
    x.el.innerHTML=(V3?'<div class="sp-3h"></div>':'<div class="sp-map n'+n+(grid?" ax":"")+'"><b class="nn">'+x.t.windL.N+' ↑</b>'+(grid?'<div class="cx">'+AB.slice(0,n).split("").map(function(l){return '<span>'+l+'</span>'}).join("")+'</div><div class="cy">'+Array.apply(null,Array(n)).map(function(_,i){return '<span>'+(i+1)+'</span>'}).join("")+'</div>':'')+'<div class="g">'+cells+'</div></div>')+
      (m==="loop"?'<div class="sp-dir"><button type="button" data-d="N">↑<small>'+x.t.windL.N+'</small></button><button type="button" data-d="W">←<small>'+x.t.windL.W+'</small></button><button type="button" data-d="E">→<small>'+x.t.windL.E+'</small></button><button type="button" data-d="S">↓<small>'+x.t.windL.S+'</small></button></div>':'');
    if(V3){view=V3(x.el.firstChild,{n:n,sx:sx,sy:sy,tx:tx,ty:ty,N:x.t.windL.N});if(!view){V3=null;return round()}}
    var cs=[].slice.call(x.el.querySelectorAll(".g button")),at=function(a,b){return cs[b*n+a]};
    function draw(){if(view)view.set(px,py);else{cs.forEach(function(b){b.classList.remove("me","tg");var i=b.querySelector("i"),d=deco[b.dataset.x+","+b.dataset.y]||"";i.textContent=d});
      if(m!=="vak"){at(px,py).classList.add("me");at(px,py).querySelector("i").textContent="🚶"}}
      if(m==="loop"){if(!view){at(tx,ty).classList.add("tg");if(px!==tx||py!==ty)at(tx,ty).querySelector("i").textContent="💰"}
        var want=px<tx?"E":px>tx?"W":py<ty?"S":"N";[].forEach.call(x.el.querySelectorAll(".sp-dir button"),function(b){x.mark(b,b.dataset.d===want?"1":false)})}}
    draw();
    if(m==="loop"){x.ask(c.q||x.t.loopQ);[].forEach.call(x.el.querySelectorAll(".sp-dir button"),function(b){b.onclick=function(){if(x.lock)return;var d=b.dataset.d,nx=px+(d==="E"?1:d==="W"?-1:0),ny=py+(d==="S"?1:d==="N"?-1:0);
        if(nx<0||ny<0||nx>=n||ny>=n){if(view)view.no(d);return x.bad(b)}px=nx;py=ny;x.say(x.t.wind[d],null,true);draw();if(px===tx&&py===ty){if(view)view.win();else at(px,py).querySelector("i").textContent="🎉";x.ok(view?null:at(px,py));x.cheer();x.win(function(){++k>=R?x.end():round()},view?1450:1000)}}})}
    else{x.ask(m==="vak"?(c.q||x.t.vakQ).replace("{v}",AB.charAt(tx)+(ty+1)):x.t.routeQ.replace("{r}",legs));x.mark(at(tx,ty));
      cs.forEach(function(b){b.onclick=function(){if(x.lock)return;if(+b.dataset.x===tx&&+b.dataset.y===ty){b.querySelector("i").textContent="💰";x.ok(b);x.cheer();x.win(function(){++k>=R?x.end():round()},950)}else x.bad(b)}})}}
  round()};

/* patroon: wat komt er nu? */
GAMES.patroon=function(c,x){var k=0,kinds=c.k||{k:["AB"],"3":["AB","AAB","ABB"],"4":["ABC","AAB","AABB"],"5":["ABC","ABCB","AABC"],"7":["ABC","ABCB","AABC"]}[x.tier];
  function round(){var set=shuf(c.set,x.r).slice(0,3),kd=pick(kinds,x.r),len=kd.length<=2?5:kd.length===3?6:7,seq=[],i;
    for(i=0;i<=len;i++)seq.push(set[kd.charCodeAt(i%kd.length)-65]);var ans=seq.pop(),os=shuf(set,x.r);
    x.el.innerHTML='<div class="sp-pat">'+seq.map(function(e,i){return '<span style="animation-delay:'+i*80+'ms">'+e+'</span>'}).join("")+'<span class="q">?</span></div><div class="sp-pick n3">'+os.map(function(e){return '<button type="button" data-e="'+e+'"><span class="sp-e">'+e+'</span></button>'}).join("")+'</div>';
    x.ask(c.q||x.t.pat);
    [].forEach.call(x.el.querySelectorAll(".sp-pick button"),function(b){if(b.dataset.e===ans)x.mark(b);b.onclick=function(){if(x.lock)return;if(b.dataset.e===ans){x.ok(b);x.el.querySelector(".sp-pat .q").textContent=ans;x.cheer();x.win(function(){++k>=x.R?x.end():round()},850)}else x.bad(b)}})}
  round()};


/* spoor: stippen verbinden – tik de getallen (of letters) op volgorde; de lijn tekent een plaatje */
var SHAPES=[{e:"🏠",p:[[18,88],[82,88],[82,46],[50,14],[18,46]]},{e:"⛵",p:[[10,62],[44,62],[44,12],[82,54],[56,54],[56,62],[90,62],[72,88],[28,88]]},
  {e:"⭐",p:[[50,6],[61,36],[94,38],[68,58],[78,90],[50,72],[22,90],[32,58],[6,38],[39,36]]},{e:"🐟",p:[[8,50],[30,26],[58,22],[78,40],[94,24],[94,76],[78,60],[58,78],[30,74]]},
  {e:"💎",p:[[30,14],[70,14],[92,40],[50,92],[8,40]]},{e:"🚀",p:[[50,6],[70,34],[70,66],[86,90],[50,76],[14,90],[30,66],[30,34]]},{e:"🌳",p:[[42,92],[42,62],[14,62],[32,38],[22,38],[50,8],[78,38],[68,38],[86,62],[58,62],[58,92]]}];
GAMES.spoor=function(c,x){var rounds=c.r||2,k=0,used={};
  function round(){var maxN={k:5,"3":8,"4":10,"5":11,"7":11}[x.tier],cand=SHAPES.filter(function(s){return s.p.length<=maxN&&!used[s.e]});if(!cand.length){used={};cand=SHAPES.filter(function(s){return s.p.length<=maxN})}
    var sh=pick(cand,x.r);used[sh.e]=1;var P=sh.p,st=c.of?pick([].concat(c.of),x.r):(c.step||1),a0=c.abc?0:(c.from!=null?c.from:st),pos=0;
    var lab=function(i){return c.abc?"abcdefghijklmnop".charAt(i):String(a0+i*st)};
    x.el.innerHTML='<div class="sp-dots2"><svg viewBox="0 0 100 100"><polygon points="'+P.map(function(q){return q.join(",")}).join(" ")+'" class="fill"/><polyline points="" class="ln"/></svg>'+P.map(function(q,i){return '<button type="button" data-i="'+i+'" style="left:'+q[0]+'%;top:'+q[1]+'%">'+lab(i)+'</button>'}).join("")+'<span class="big"></span></div>';
    x.ask((c.q||x.t.spoorQ).replace("{a}",lab(0)));var ln=x.el.querySelector(".ln"),bs=[].slice.call(x.el.querySelectorAll("button")),pts=[];
    function mk(){bs.forEach(function(b,i){x.mark(b,i===pos?"1":false)})}mk();
    bs.forEach(function(b){b.onclick=function(){if(x.lock)return;var i=+b.dataset.i;if(i!==pos)return x.bad(b);x.ok(b);b.classList.add("on");pts.push(P[i].join(","));ln.setAttribute("points",pts.join(" "));x.say(lab(i),null,true);pos++;mk();
      if(pos>=P.length){ln.setAttribute("points",pts.concat(pts[0]).join(" "));x.el.querySelector(".sp-dots2").classList.add("done");x.el.querySelector(".big").textContent=sh.e;x.cheer();x.win(function(){++k>=rounds?x.end():round()},1300)}}})}
  round()};

/* lijn: de getallenlijn – tik de plek van het getal; de kikker springt erheen */
GAMES.lijn=function(c,x){var max=c.max||10,st=max/10,k=0,seen={},dec=max<10,f=function(v){return dec?String(Math.round(v*10)/10).replace(".",x.lang==="en"?".":","):String(v)};
  var show=c.lab||{k:1,"3":5,"4":5,"5":10,"7":10}[x.tier];
  function round(){var t,g=0;do{t=ri(x.r,(show===10?1:0),show===10?9:10)}while((seen[t]||(show!==1&&t%show===0&&show!==10))&&g++<30);seen[t]=1;
    x.el.innerHTML='<div class="sp-nl"><span class="frog">🐸</span><div class="bar"></div>'+Array.apply(null,Array(11)).map(function(_,i){var l=show===1||i%show===0||(show===10&&(i===0||i===10||i===5));return '<button type="button" data-i="'+i+'" style="left:'+(i*10)+'%"><i></i>'+(l?'<b>'+f(i*st)+'</b>':'')+'</button>'}).join("")+'</div>';
    x.ask((c.q||x.t.lijnQ).replace("{n}",f(t*st)));var frog=x.el.querySelector(".frog");
    [].forEach.call(x.el.querySelectorAll("button"),function(b){var i=+b.dataset.i;if(i===t)x.mark(b);b.onclick=function(){if(x.lock)return;frog.style.left=(i*10)+"%";frog.classList.remove("hop");void frog.offsetWidth;frog.classList.add("hop");
      if(i===t){x.ok();b.classList.add("hit");b.innerHTML='<i></i><b>'+f(t*st)+'</b>';x.cheer();x.win(function(){++k>=x.R?x.end():round()},900)}else x.bad(b)}})}
  round()};

/* weeg: de weegschaal – welk gewicht maakt beide kanten gelijk? */
GAMES.weeg=function(c,x){var k=0,seen={},max=c.max||10,keer=c.t==="keer";
  function round(){var N,a,b,L,Rt,g=0;do{if(keer){b=ri(x.r,2,9);a=pick(c.of||[2,3,4,6],x.r);L=a*b;Rt=a+" × ?"}else{N=ri(x.r,3,max);a=ri(x.r,1,N-1);b=N-a;L=N;Rt=a+" + ?"}}while(seen[L+"|"+a]&&g++<30);seen[L+"|"+a]=1;
    var os={};os[b]=1;var cand=shuf([b+1,b-1,b+2,b-2,b+3].filter(function(v){return v>0}),x.r);while(Object.keys(os).length<3)os[cand.shift()]=1;var opts=shuf(Object.keys(os).map(Number),x.r);
    x.el.innerHTML='<div class="sp-sc tl"><div class="beam"><div class="pan l"><b>'+L+'</b></div><div class="pan r"><b>'+Rt+'</b></div></div><div class="post"></div></div><div class="sp-nums">'+opts.map(function(v){return '<button type="button" data-v="'+v+'">'+v+'</button>'}).join("")+'</div>';
    x.ask(c.q||x.t.weegQ);var sc=x.el.querySelector(".sp-sc");
    [].forEach.call(x.el.querySelectorAll(".sp-nums button"),function(bt){if(+bt.dataset.v===b)x.mark(bt);bt.onclick=function(){if(x.lock)return;var v=+bt.dataset.v;
      if(v===b){x.ok(bt);sc.className="sp-sc ev";sc.querySelector(".pan.r b").textContent=Rt.replace("?",b);x.cheer();x.win(function(){++k>=x.R?x.end():round()},1100)}
      else{x.bad(bt);bt.disabled=true;sc.className="sp-sc "+(v>b?"tr":"tl");}}})}
  round()};

/* betaal: leg precies het bedrag neer met munten en briefjes */
GAMES.betaal=function(c,x){var k=0,seen={},cents=!!c.cents,coins=c.coins||{k:[1,2],"3":[1,2,5],"4":[1,2,5,10],"5":[1,2,5,10,20,50],"7":[5,10,20,50,100,200]}[x.tier],max=c.max||{k:5,"3":10,"4":20,"5":100,"7":500}[x.tier];if(x.tier==="7")cents=true;
  var f=function(v){return cents?"€ "+(v/100).toFixed(2).replace(".",x.lang==="en"?".":","):"€ "+v},cl=function(v){return cents?(v>=100?"€"+v/100:v+"c"):"€"+v};
  function round(){var T,g=0;do{T=cents?5*ri(x.r,3,max/5):ri(x.r,Math.min(3,max),max)}while(seen[T]&&g++<30);seen[T]=1;var sum=0;
    x.el.innerHTML='<div class="sp-pay"><div class="tgt">'+f(T)+'</div><div class="tray"></div><div class="tot">'+f(0)+'</div></div><div class="sp-coins">'+coins.map(function(v){return '<button type="button" data-v="'+v+'" class="'+((cents?v>=500:v>=5)?"note":"coin")+(cents&&v<100?" cu":"")+'">'+cl(v)+'</button>'}).join("")+'</div>';
    x.ask((c.q||x.t.betaalQ).replace("{n}",f(T)));var tray=x.el.querySelector(".tray"),tot=x.el.querySelector(".tot"),bs=[].slice.call(x.el.querySelectorAll(".sp-coins button"));
    function mk(){var best=0;coins.forEach(function(v){if(v<=T-sum&&v>best)best=v});bs.forEach(function(b){x.mark(b,+b.dataset.v===best?"1":false)})}mk();
    bs.forEach(function(b){b.onclick=function(){if(x.lock)return;var v=+b.dataset.v;sum+=v;tray.innerHTML+='<span class="'+b.className+'">'+cl(v)+'</span>';tot.textContent=f(sum);try{navigator.vibrate&&navigator.vibrate(10)}catch(e){}
      if(sum===T){x.ok(tot);x.cheer();x.win(function(){++k>=Math.min(x.R,4)?x.end():round()},1000)}
      else if(sum>T){x.bad(tot);sum=0;setTimeout(function(){if(!x.alive())return;tray.innerHTML="";tot.textContent=f(0);mk()},500)}else mk()}})}
  round()};

/* ================= verloop ================= */
function playOne(o,cfg,n,total,cb){var box=o.box,t=TX[o.lang==="en"?"en":"nl"];if(!box||!box.isConnected)return;
  var dots="";for(var i=0;i<total;i++)dots+='<i class="'+(i<n?"d":i===n?"c":"")+'"></i>';
  box.innerHTML='<div class="speel t'+(tierOf(o.lv)||"5")+'"><div class="sp-top"><span class="sp-tag">🎮 '+esc(t.game)+'</span>'+(total>1?'<span class="sp-dots">'+dots+'</span>':'')+'</div>'+(n===0&&!o.noTurn?'<div class="sp-turn">🙋 '+esc(t.turnL)+' <b>'+esc(t.who[hash(o.seed+"|turn|"+(o.key||o.id))%t.who.length])+'</b></div>':'')+
    '<div class="sp-q"><button type="button" class="sp-spk" aria-label="🔊">🔊</button><span></span></div><div class="sp-play"></div><div class="sp-cheer"></div></div>';
  var play=box.querySelector(".sp-play"),oo={};for(var k in o)oo[k]=o[k];oo.n=n;
  var x=new Ctx(oo,cfg,play,function(miss){var st=miss<=1?3:miss<=3?2:1;confetti(box.querySelector(".speel"));try{o.beep&&o.beep(880,.12);setTimeout(function(){o.beep&&o.beep(1175,.2)},130)}catch(e){}setTimeout(function(){cb(st)},1100)});
  box.querySelector(".sp-spk").onclick=function(){x.again()};
  try{box.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(e){}
  var k3=to3d(cfg,oo);
  if(k3)return MW.Speel3D.ready(function(ok){if(!play.isConnected)return;if(ok){box.querySelector(".speel").classList.add("d3");MW.Speel3D.games[k3](cfg,x)}else (GAMES[cfg.g]||GAMES.kies)(cfg,x)});
  (GAMES[cfg.g]||GAMES.kies)(cfg,x)}
/* welk spelletje kan in 3D: kiezen/sommen = stapstenen, tellen = zweefballonnen, sorteren = manden. Ongeveer zes op de tien. */
function to3d(cfg,o){if(!MW.Speel3D||o.no3d||window.MW_NO3D||!MW.Speel3D.can())return null;var g=cfg.g,k=null;
  if(g==="som")k="pad";else if(g==="kies"){k="pad";for(var i=0;i<cfg.R.length;i++){if(cfg.R[i].length>4)k=null;for(var j=1;j<cfg.R[i].length;j++)if(opt(cfg.R[i][j]).t.length>13)k=null}}
  else if(g==="tel"&&(cfg.max||5)<=10)k="tel";else if(g==="sort")k="mik";else if(g==="vang")k="vang";
  else if(g==="robot"||g==="tandwiel"||g==="wip"||g==="kompas"||g==="bit")return MW.Speel3D.games[g]?g:null;
  else if(g==="kaart")return (cfg.m||"loop")==="loop"&&MW.Speel3D.games.kaart?"kaart":null;
  if(!k||!MW.Speel3D.games[k])return null;if(o.force3d)return k;return hash(o.seed+"|"+(o.key||o.id)+"|3d|"+(o.n||0)+"|"+g)%10<6?k:null}

function pickCfgs(S,o){var tier=tierOf(o.lv),st=S&&S.st&&S.st[o.id],list=(st&&(st[tier]||st.k))||(S&&S.pool&&S.pool[tier])||[];
  var r=rng(hash(o.seed+"|"+(o.key||o.id)+"|"+tier)),two=list.length<=2?list.slice():shuf(list,r).slice(0,2),plus=S&&S.plus&&S.plus[tier];
  if(two.length&&plus&&plus.length)two.push(plus[hash(o.seed+"|"+(o.key||o.id)+"|plus")%plus.length]);return two}
function doeOf(S,o){var st=S&&S.st&&S.st[o.id];return st?(tierOf(o.lv)==="3"&&st.d3?st.d3:st.d):""}
function stars(n){return '<div class="sp-stars">'+"★".repeat(n)+'<s>'+"★".repeat(3-n)+'</s></div>'}

/* kleuters en groep 3: doe-opdracht, dan de spelletjes */
function station(o){var S=dataOf(o.subj,o.lang),lang=o.lang==="en"?"en":"nl",t=TX[lang],box=o.box,cfgs=pickCfgs(S,o),doe=o.doe||doeOf(S,o),tot=0,i=0;
  if(!box||!box.isConnected)return;if(!cfgs.length)return o.done(3);
  function next(){if(i>=cfgs.length){var st=Math.round(tot/cfgs.length);return chest(o,function(){reward(o,st,function(){o.done(st)})})}playOne(o,cfgs[i],i,cfgs.length,function(s){tot+=s;i++;next()})}
  if(!doe)return next();
  box.innerHTML='<div class="speel t'+tierOf(o.lv)+'"><div class="sp-doe"><span class="ico">'+(o.ico||"👀")+'</span><div><b>'+esc(t.doe)+'</b><p>'+esc(doe)+'</p></div><button type="button" class="sp-spk" aria-label="🔊">🔊</button></div><button type="button" class="sp-go" id="spGo">✔ '+esc(t.done)+'</button></div>';
  speak((o.title?o.title+". ":"")+doe,lang);box.querySelector(".sp-spk").onclick=function(){speak(doe,lang)};
  box.querySelector("#spGo").onclick=function(){next()}}

/* groep 4 en 5–6: één spelletje na de hoofdvraag */
function extraCfg(S,o){var tier=tierOf(o.lv);if(!S||!tier)return null;var X=S["x"+tier];if(!X)return null;if(X[o.id])return X[o.id];var p=X._||[];if(!p.length)return null;return p[hash(o.seed+"|"+(o.key||o.id))%p.length]}
function extra(o){var cfg=extraCfg(dataOf(o.subj,o.lang),o);if(!cfg||!o.box||!o.box.isConnected)return o.done(3);playOne(o,cfg,0,1,function(s){chest(o,function(){reward(o,s,function(){o.done(s)})})})}
/* groep 7–8: een spelletje na de bonusvraag (lijst x7) */
function extra7(o){var oo={};for(var k in o)oo[k]=o[k];oo.lv=7;extra(oo)}
function has7(subj,lang){var S=dataOf(subj,lang);return !!(S&&S.x7)}
/* filmpje: de schatkist gaat open (3D); zonder 3D meteen door */
function chest(o,cb){if(!MW.Speel3D||o.no3d||window.MW_NO3D||!MW.Speel3D.can()||!o.box||!o.box.isConnected)return cb();
  MW.Speel3D.ready(function(ok){if(!ok||!o.box.isConnected)return cb();MW.Speel3D.chest(o,cb)})}
/* filmische opening per zaak: één keer per zaak */
var cineSeen={};
function cine(subj,lang,lv,seed){var key=subj+"|"+seed;if(cineSeen[key]||window.MW_NO3D||!MW.Speel3D||!MW.Speel3D.can())return;cineSeen[key]=1;
  try{if(sessionStorage.getItem("sp_cine")===key)return;sessionStorage.setItem("sp_cine",key)}catch(e){}
  var txt=story(subj,lang,"open");if(!txt)return;lang=lang==="en"?"en":"nl";
  setTimeout(function(){MW.Speel3D.ready(function(ok){if(ok)MW.Speel3D.intro({subj:subj,lang:lang,text:txt,t:TX[lang],voice:young(lv),speak:speak})})},60)}

/* het slot: tik alle sleutels aan */
function finale(o){if(MW.Speel3D&&!o.no3d&&!window.MW_NO3D&&MW.Speel3D.can()&&!o._2d)return MW.Speel3D.ready(function(ok){var oo={};for(var k in o)oo[k]=o[k];oo._2d=1;oo.t=TX[o.lang==="en"?"en":"nl"];oo.speak=speak;oo.num=NUM[o.lang==="en"?"en":"nl"];oo.confetti=confetti;if(ok)MW.Speel3D.lock(oo);else finale(oo)});
  var lang=o.lang==="en"?"en":"nl",t=TX[lang],box=o.box,n=0,keys=o.keys||[];
  box.innerHTML='<div class="speel tk"><div class="sp-q"><button type="button" class="sp-spk">🔊</button><span>'+esc(t.fin)+'</span></div><div class="sp-lock" id="spL">🔒</div><div class="sp-keys">'+keys.map(function(k,i){return '<button type="button" style="animation-delay:-'+(i*.4)+'s"><span>🗝️</span><b>'+esc(k)+'</b></button>'}).join("")+'</div></div>';
  speak(t.fin,lang);box.querySelector(".sp-spk").onclick=function(){speak(t.fin,lang)};var L=box.querySelector("#spL");
  [].forEach.call(box.querySelectorAll(".sp-keys button"),function(b){b.onclick=function(){if(b.classList.contains("gone"))return;b.classList.add("gone");n++;try{o.beep&&o.beep(440+n*50,.1);o.buzz&&o.buzz(20)}catch(e){}speak(NUM[lang][n]||String(n),lang);
    L.classList.remove("bump");void L.offsetWidth;L.classList.add("bump");
    if(n>=keys.length){setTimeout(function(){if(!box.isConnected)return;L.textContent="🔓";L.classList.add("open");confetti(box.querySelector(".speel"));speak(t.finOk,lang);try{o.beep&&o.beep(660,.15);setTimeout(function(){o.beep&&o.beep(990,.3)},160);o.buzz&&o.buzz([60,40,200])}catch(e){}setTimeout(o.done,1600)},500)}}})}

function story(subj,lang,which){var S=dataOf(subj,lang);return S&&S[which]||""}
function describe(cfg,t){var s=t.names[cfg.g]||cfg.g;if(cfg.nm)s+=" ("+cfg.nm+")";else if(cfg.t)s+=" ("+cfg.t+(cfg.of?" "+[].concat(cfg.of).join(", "):cfg.max?" t/m "+cfg.max:"")+")";else if(cfg.step)s+=" ("+(cfg.step>=60?"hele uren":cfg.step+" min")+")";return s}
function lead(subj,id,key,lv,lang,seed){var S=dataOf(subj,lang),t=TX[lang==="en"?"en":"nl"],o={id:id,key:key,lv:lv,seed:seed,lang:lang};if(!S)return"";
  if(+lv===2){var c7=extraCfg(S,{id:id,key:key,lv:7,seed:seed,lang:lang});return c7?'<br><i>'+esc(t.leadX)+':</i> '+esc(describe(c7,t)):""}
  if(young(lv)){var d=doeOf(S,o),cs=pickCfgs(S,o);return (d?'<i>'+esc(t.leadDo)+':</i> '+esc(d)+'<br>':'')+'<i>'+esc(t.leadG)+':</i> '+esc(cs.map(function(c){return describe(c,t)}).join(" · "))}
  var c=extraCfg(S,o);return c?'<br><i>'+esc(t.leadX)+':</i> '+esc(describe(c,t)):""}
function has(subj,lang,lv){var S=dataOf(subj,lang),tier=tierOf(lv);if(!S||!tier)return false;return young(lv)?!!(S.st||S.pool):!!S["x"+tier]}

/* slotfilmpje voor groep 4 t/m 8 (speel3d.js): de sleutels smelten samen. Zonder 3D gaat het spel gewoon door. */
function outro(o){var lang=o.lang==="en"?"en":"nl";if(!MW.Speel3D||!MW.Speel3D.outro||o.no3d||window.MW_NO3D||!MW.Speel3D.can())return o.done();
  var went=false,tm=setTimeout(function(){if(!went){went=true;o.done()}},3000);   /* three.js laadt te traag: de ontknoping mag nooit blijven hangen */
  MW.Speel3D.ready(function(ok){if(went)return;went=true;clearTimeout(tm);if(!ok)return o.done();var oo={};for(var k in o)oo[k]=o[k];oo.t=TX[lang];oo.lang=lang;oo.speak=speak;oo.voice=o.voice||young(o.lv);try{MW.Speel3D.outro(oo)}catch(e){console.error(e);o.done()}})}

/* het gevonden ding per vak voor de 3D-beloning (fx3d.js): een sleutel met het getal, een verkeersbord, een tandwiel, een codeblok …
   Lange teksten ("kwart over 2", "1,2 km") komen eronder te staan, korte op het ding zelf. Zonder fx3d.js of zonder WebGL gebeurt er niets. */
var COL={
  rk:function(k){return{kind:"key",label:k.s}},
  vm:function(k){return{kind:"coin",label:k.s}},
  kl:function(k){return{kind:"coin",label:k.s}},
  nt:function(k){return{kind:"coin",color:"#58c26b",emoji:k.e||"🌱",title:k.s}},
  tl:function(k){return{kind:"card",color:"#fffbe8",color2:"#2f6fed",label:k.s,title:k.s.length>6?k.s:""}},
  en:function(k){return{kind:"card",color:"#fffbe8",color2:"#e0584f",label:k.s,title:k.s.length>6?k.s:""}},
  tr:function(k,m){return{kind:"coin",color:(m&&m.col)||"#b983ff",emoji:(m&&m.ico)||"⏳",title:(m&&m.era)||""}},
  kk:function(k){return k.s.length<=5?{kind:"coin",color:"#ffd45c",label:k.s}:{kind:"coin",color:"#ffd45c",emoji:"⏰",title:k.s}},
  vk:function(k){return{kind:"sign",label:k.s}},
  ko:function(k){return k.s.length<=5?{kind:"card",color:"#f6e7c1",color2:"#9a6b2f",label:k.s}:{kind:"card",color:"#f6e7c1",color2:"#9a6b2f",emoji:"🗺️",title:k.s}},
  tp:function(k){var n=/^\d+/.exec(k.s);return{kind:"gear",label:n&&/tanden|teeth/.test(k.s)?n[0]:"",title:k.s}},
  rb:function(k){return{kind:"block",label:k.s}}
};
function collect(o){try{if(!window.MW||!MW.FX||!MW.FX.collect)return;var k=o.key,f=COL[o.subj],c;
    if(o.subj==="tr"&&o.m)c=COL.tr(null,o.m);else if(k&&k.s!=null&&k.s!==""&&f)c=f({s:String(k.s),e:k.e},o.m);else c={kind:"star",emoji:(o.m&&o.m.ico)||""};
    c.n=o.n;c.total=o.total;c.to="#hS";MW.FX.collect(c)}catch(e){console.error(e)}}

MW.Speel={collect:collect,outro:outro,_reward:reward,_play:playOne,_chest:chest,extra7:extra7,has7:has7,cine:cine,_i:{opt:opt,face:face,somGen:somGen,shuf:shuf,ri:ri,pick:pick,esc:esc,hash:hash},young:young,tier:tierOf,station:station,extra:extra,finale:finale,story:story,lead:lead,has:has,speak:speak,stars:stars,games:GAMES,_opt:opt};
})();
