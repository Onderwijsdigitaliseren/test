/* MiniMystery Educatie – uitbreiding van de oefenspelletjes (6 dec 2026). Hoort bij shared/speel.js, na speel-en.js.
   plus = het derde spelletje per plek voor kleuters (k) en groep 3 (3): stippen verbinden, getallenlijn, weegschaal, betalen en meer.
   x7   = het spelletje na de bonusvraag voor groep 7–8. */
(function(){
"use strict";
var D=window.MW&&MW.SpeelData&&MW.SpeelData.en;if(!D)return;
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

var FR=mem([["1/2","50%"],["1/4","25%"],["3/4","75%"],["1/5","20%"],["1/10","10%"],["1/1","100%"]],{q:"Find the fraction and the percentage."});
var PRIME=sort("Prime number or not?","prime","not prime",["2","3","5","7","11","13","4!","6!","9!","12!","15!","21!"]);
var SOUND=kies([["Buzz, buzz! Who am I?","🐝 bee*","🐸 frog","🐦 bird"],["Ribbit, ribbit! Who am I?","🐸 frog*","🐝 bee","🐑 sheep"],["Tweet, tweet! Who am I?","🐦 bird*","🐄 cow","🐸 frog"],["Baa! Who am I?","🐑 sheep*","🐦 bird","🐝 bee"],["Moo! Who am I?","🐄 cow*","🐑 sheep","🐈 cat"],["Miaow! Who am I?","🐈 cat*","🐕 dog","🐄 cow"]]);
var GRAM=kies([["She … to school every day.","goes*","go","going"],["We … there yesterday.","were*","was","been"],["… book is this?","Whose*","Who's","Whos"],["I have … my homework.","done*","did","do"],["One leaf, two…","leaves*","leafs","leafes"],["He ran … than me.","faster*","more fast","fastest"]]);
var TRAFFIC7=kies([["At an equal junction, who goes first?","from the right*","from the left","the fastest"],["A round sign with a red border means…","not allowed*","you must","look out"],["A round blue sign means…","you must*","not allowed","the end"],["Where is the safest place to cross?","zebra crossing*","on a bend","between cars"],["What do you do at an amber light?","stop*","speed up","sound a horn"]]);
put("rk",{k:[G("spoor"),G("lijn",{max:10}),G("betaal"),G("weeg",{max:5})],"3":[G("spoor"),G("spoor",{of:[2]}),G("lijn",{max:10}),G("betaal"),G("weeg",{max:10})]},
 [som("proc",{max:200,p:[10,25,50,20,75]}),som("breuk",{max:100,d:[2,4,5,10]}),som("kw",{max:12}),som("groot"),G("lijn",{max:1}),G("weeg",{t:"keer",of:[6,7,8,9]}),G("betaal"),G("spoor",{of:[6,7,8,9]}),FR,PRIME]);
put("nt",{k:[G("spoor"),SOUND,pat(["🐝","🌸","🦋"]),tel("🐝","bees",6)],"3":[G("spoor"),SOUND,bouw(["🐝 bee","🐟 fish","🌳 tree","🦆 duck","🐸 frog","🌹 rose"]),G("lijn",{max:10,q:"The bee flies to flower {n}. Which one is that?"})]},
 [sort("Clean energy or fossil fuel?","♻️ clean","🛢️ fossil",["☀️ sun","💨 wind","💧 water power","🌱 biomass","🌊 tides","🛢️ oil!","⛽ petrol!","🪨 coal!","🔥 natural gas!","🚢 fuel oil!"]),
  mem([["🫁 lungs","breathing"],["❤️ heart","pumps blood"],["🧠 brain","thinking"],["🦴 bones","support"],["👂 ear","hearing"],["🦷 teeth","chewing"]],{q:"Find the body part and what it does."}),
  sort("Does it make its own food, or does it eat?","🌱 makes food","🍽️ eats",["🌳 oak","🌻 sunflower","🌿 fern","🌾 grass","🌷 tulip","🐝 bee!","🐦 blackbird!","🦊 fox!","🐛 caterpillar!","🍄 mushroom!"]),
  rij("From small to big.",["🦠 bacterium","🐜 ant","🐁 mouse","🐕 dog","🐘 elephant","🐋 whale"],{loose:1}),
  kies([["Which gas do plants take in?","CO₂*","oxygen","nitrogen"],["What do plants make with sunlight?","sugar*","sand","stone"],["An animal that only eats plants is a…","herbivore*","carnivore","omnivore"],["What does a pollinator carry from flower to flower?","pollen*","honey","water"],["What is the greenhouse effect?","heat stays in*","more rain","less wind"]]),
  vang("Catch all the mammals!",["🦔 hedgehog","🦊 fox","🐁 mouse","🦇 bat","🐄 cow"],["🐦 blackbird","🐸 frog","🐟 perch","🐝 bee","🐍 snake"])]);
put("tl",{k:[G("spoor",{abc:true}),SOUND,pat(["a","b","c"]),kies([["Which word is the longest?","🐘 elephant*","🐟 fish","🐈 cat"],["Which word is the shortest?","🥚 egg*","🍌 banana","🐊 crocodile"],["Which word is the longest?","🦋 butterfly*","🧦 sock","🌳 tree"],["Which word is the shortest?","🐝 bee*","🐘 elephant","🍅 tomato"]])],
  "3":[G("spoor",{abc:true}),bouw(["🐝 bee","🦆 duck","🐸 frog","🚢 ship","🌹 rose","🐟 fish"]),kies([["Which word has a long vowel sound?","cake*","cat","cap"],["Which word has a short vowel sound?","hop*","hope","home"],["Which word has a long vowel sound?","kite*","kit","kid"],["Which word has a short vowel sound?","pet*","Pete","feet"]])]},
 [GRAM,sort("Literal or figurative?","📏 literal","💭 figurative",["🧱 a stone wall","🚪 open the door","🐟 catch a fish","📕 read a book","💔 a heart of stone!","🌧️ raining cats and dogs!","🥶 get cold feet!","🐘 an elephant in the room!"]),
  mem([["huge","enormous"],["begin","start"],["brave","courageous"],["often","frequently"],["wrong","incorrect"],["quick","rapid"]],{q:"Find words that mean the same."}),
  vang("Catch all the prepositions!",["on","under","beside","between","behind","in"],["runs","green","table","fast","we","and"]),
  rij("Put them in ABC order. Look carefully!",["scarf","school","scissors","screen","sleep","slide"],{loose:1}),
  sort("Does the c sound like s or like k?","s","k",["city","cent","circle","cycle","centre","cactus!","computer!","café!","camera!","cola!"])]);
put("tr",{k:[G("spoor"),rij("From old to new.",["🥁 drum","✉️ letter","☎️ telephone","📱 mobile"],{n:4,r:1}),pat(["🏰","🐎","👑"]),kies([["Which is the oldest?","🦣 mammoth*","🚗 car","📱 phone"],["Which is the newest?","🚀 rocket*","🏰 castle","🐎 horse"],["Which is the oldest?","🏹 bow and arrow*","📺 TV","🚂 train"]])],
  "3":[G("spoor"),rij("From old to new.",["🕯️ candle","🪔 oil lamp","💡 light bulb","🔦 torch"],{n:4,r:1}),G("lijn",{max:10,q:"The timeline: where is {n}?"})]},
 [rij("Put them on the timeline: the oldest first.",["🏛️ Romans","⚔️ Charlemagne","📖 printing press","⛵ Dutch East India Co.","🚂 first train","🕊️ liberation","💶 the euro"],{loose:1}),
  mem([["1945","liberation"],["1602","East India Co."],["1839","first train"],["2002","the euro"],["1568","Dutch Revolt"],["800","Charlemagne"]],{q:"Find the year and the event."}),
  sort("Before or after 1800?","⬅️ before 1800","➡️ after 1800",["🎨 Rembrandt","⛵ East India Co.","🏰 knights","📖 printing press","🌷 tulip trade","🚂 steam train!","💡 light bulb!","📺 television!","🚗 car!","📱 internet!"]),
  kies([["Who painted The Night Watch?","Rembrandt*","Van Gogh","Vermeer"],["Who printed books with movable type?","Gutenberg*","Erasmus","Columbus"],["Which century is 1650 in?","the 17th*","the 16th","the 18th"],["Where did the East India Company trade?","in Asia*","on the moon","in Norway"],["When did World War II end?","1945*","1918","1960"]]),
  som("mix",{q:"Calculate with years.",mix:[{t:"min",max:100},{t:"plus",max:100}]})]);
put("vm",{k:[G("spoor"),G("lijn",{max:10}),G("weeg",{max:5})],"3":[G("lijn",{max:10}),G("weeg",{max:10}),G("betaal"),G("spoor",{of:[2]})]},null);
put("kl",{k:[G("spoor"),G("lijn",{max:10}),pat(["🕐","🔔","🏫"])],"3":[G("spoor",{of:[5],q:"Count in fives, just like the clock. Start at {a}."}),G("weeg",{max:10}),G("lijn",{max:10})]},
 [som("proc",{max:200}),GRAM,G("weeg",{t:"keer",of:[6,7,8,9]}),G("betaal"),TRAFFIC7,FR]);

/* ================= KLOKKIJKEN – Koekoek! Hoe laat is het? (subj kk) ================= */
(function(){
function K(step,x){return X({g:"klok",step:step},x)}
function Z(step,x){return X({g:"zet",step:step},x)}
function rijN(lo,hi,x){return X({g:"rij",num:[lo,hi]},x)}
var W={open:"Cuckoo is gone! He lived in the big clock. Now every clock has stopped. Will you help make the clock run again?",reveal:"Tick, tock! The clock is running again and Cuckoo is back. You are real time tellers!",
 d:["Make a clock with your arms. Set it to 3 o'clock!","Point one arm straight down. That is half past!","Arm to the right: quarter past. Arm to the left: quarter to!","Act it out: getting up, eating and sleeping.","Call out the days of the week together!","Look at the trees. Which season is it?","Find a clock with numbers. Point at it!","Walk in a circle, just like a clock hand!","Stand on one leg. Count together how long you can do it!","Count to twelve together and clap at every number.","Play buses: get on, ride, get off!","When is your birthday? Tell each other.","Find your shadow and jump on it!","Close your eyes and count quietly to ten."],
 memk:"Find the clock and the hour.",jaar:"All year round.",seiz:["🌷 spring","☀️ summer","🍂 autumn","⛄ winter"],dagrij:"Put the day in order.",dag5:["🌅 get up","🥣 breakfast","🏫 school","🍽️ dinner","🛏️ sleep"],weekq:"Put the days in order.",week:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
 dn:"Day or night?",dnA:"☀️ day",dnB:"🌙 night",dnIt:["🌞 sun","🏫 school","⚽ playing outside","🥪 lunch","🚲 cycling","🌙 moon!","⭐ stars!","😴 sleeping!","🛏️ bed!","🦉 owl!"],
 lang:[["Which takes the longest?","😴 sleeping*","👏 clapping","🤧 sneezing"],["Which is the shortest?","👏 one clap*","🎬 a film","🏫 school"],["Which takes the longest?","🎂 a year*","📅 a week","☀️ a day"],["Which is the shortest?","⏱️ one count*","🍽️ eating","🛁 a bath"]],
 wanneer:[["When do you eat breakfast?","🌅 morning*","🌙 night"],["When do you sleep?","🌙 night*","☀️ afternoon"],["When does the moon shine?","🌙 night*","🌅 morning"],["When do you go to school?","🌅 morning*","🌙 night"]],
 seizk:[["When do the leaves fall?","🍂 autumn*","🌷 spring","☀️ summer"],["When is there snow?","⛄ winter*","☀️ summer","🌷 spring"],["When do the flowers come?","🌷 spring*","⛄ winter","🍂 autumn"],["When is it nice and warm?","☀️ summer*","⛄ winter","🍂 autumn"]],
 zon:[["When does the sun shine?","☀️ in the day*","🌙 at night"],["What can you see at night?","⭐ stars*","🌈 rainbow"],["What makes a shadow?","🌳 tree*","💨 wind"],["When is your shadow long?","🌅 early morning*","☀️ midday"]],
 weekk:[["Which day comes after Monday?","Tuesday*","Sunday","Friday"],["Which day comes after Friday?","Saturday*","Thursday","Monday"],["Which day comes before Wednesday?","Tuesday*","Thursday","Sunday"],["Which day comes after Sunday?","Monday*","Saturday","Tuesday"]],
 klokken:"clocks",dagen:"days",zand:"hourglasses",taart:"cakes",na:"Which hour comes next?",vang:"Catch all the clocks!",spoor5:"Count the minutes in fives. Start at {a}.",lijn:"Where is {n} o'clock?",
 mem4:[["🌷","spring"],["☀️","summer"],["🍂","autumn"],["⛄","winter"],["🌅","morning"],["🌙","night"]],mem4q:"Find the picture and the word.",
 mem5:[["quarter past 3","3:15"],["half past 4","4:30"],["quarter to 7","6:45"],["10 past 8","8:10"],["5 to 2","1:55"],["half past 11","11:30"]],mem5q:"Find two times that are the same.",
 mem7:[["15:00","3 o'clock"],["20:30","half past 8"],["19:15","quarter past 7"],["23:45","quarter to 12"],["13:10","10 past 1"],["18:50","10 to 7"]],
 maandq:"Put the months in order.",maanden:["January","February","March","April","May","June","July","August","September","October","November","December"],min5:"The long hand: every number is 5 minutes.",
 om:[["How many minutes is 1.5 hours?","90*","150","65"],["How many seconds is 5 minutes?","300*","500","50"],["How many hours is 180 minutes?","3*","2","18"],["How many days is 72 hours?","3*","7","2"],["How many minutes is 3/4 of an hour?","45*","75","34"]],
 kortlang:"From short to long.",eenh:["second","minute","hour","day","week","month","year","century"],uurq:"Shorter or longer than an hour?",uurA:"⏱️ shorter",uurB:"🕰️ longer",uurIt:["🦷 brushing teeth","🥚 boiling an egg","🎵 one song","🚿 a shower","👟 tying laces","🎬 a film!","🏫 a school day!","😴 a night's sleep!","✈️ flying to Spain!","⚽ a football match!"],keer60:"Hours to minutes: times 60."};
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
var W={open:"The storm has blown all the signs away! Zebra Zoe can't help anyone cross any more. Do you know the rules? Help her!",reveal:"Click! All the signs are back up. You know it: stop, look and only then go!",
 d:["Stand still at the line. Look left, right and left again!","Play traffic lights: on red you freeze like a statue!","Walk like a zebra across the stripes. Wait first!","Make a circle with your arms. And a triangle!","Whoever reaches the line first waits for the other.","Ring like a bike bell: ding, ding!","Find something that shines or gives light. Point at it!","Make yourself as big as a lorry. And as small as a mouse!","Put your left arm out. And now your right arm!","Walk along the pavement. Stay far from the edge!","Pretend to put your seat belt on. Click!","Play barriers: arms down, the train is coming!","Be a siren: nee-naw, nee-naw! Everyone to the side.","Count together what goes past. Tally on your fingers!"],
 eerst:[["What do you do first when you cross?","👀 look*","🏃 run"],["The light is red. What do you do?","✋ wait*","🚶 walk"],["Who goes first?","🚑 ambulance*","🚗 car"],["How do you cross?","🚶 walk calmly*","🏃 run fast"],["A car is coming. What do you do?","✋ wait*","🚶 cross"],["What do you put on in the car?","🔗 seat belt*","🧣 scarf"]],
 bord:[["Which sign says: watch out?","🔺*","🟦","🟢"],["Which sign says: stop?","🛑*","🟦","🔺"],["Which one is round?","⭕*","🔺","🟦"],["Which sign says: no entry?","⛔*","🟦","🅿️"],["Where may you park?","🅿️*","⛔","🛑"]],
 bordm:[["🛑","stop"],["⚠️","watch out"],["🚫","not allowed"],["🅿️","parking"],["🚸","children"],["⛔","no entry"]],bordq:"Find the sign and what it means.",
 fiets:[["What belongs on a bike?","🔔 bell*","🎺 trumpet","🥁 drum"],["What do you wear on your head on a bike?","⛑️ helmet*","👑 crown","🎩 top hat"],["What colour is the back light?","🔴 red*","🟢 green","🔵 blue"],["What does a bike need in the dark?","💡 light*","🎈 balloon","🌂 umbrella"],["How do you stop your bike?","✋ brake*","🔔 ring","👋 wave"]],
 zq:"Is it easy to see in the dark?",zA:"👀 easy",zB:"🌑 hard",zIt:["💡 lamp","🦺 hi-vis vest","⚪ white coat","🔦 torch","🟡 yellow coat","⚫ black coat!","🟤 brown coat!","🕶️ dark glasses!","🎒 dark bag!","🟣 purple coat!"],
 gq:"Big or small in traffic?",gA:"🚛 big",gB:"🚲 small",gIt:["🚛 lorry","🚌 bus","🚜 tractor","🚒 fire engine","🚚 van","🚲 bike!","🛴 scooter!","🚶 pedestrian!","🛹 skateboard!","🐕 dog!"],
 lr:[["Tap left!","⬅️ left*","➡️ right"],["Tap right!","➡️ right*","⬅️ left"],["You are going left. Which arm?","⬅️ left*","➡️ right"],["You are going right. Which arm?","➡️ right*","⬅️ left"]],
 pq:"Where does it belong?",pA:"🚶 pavement",pB:"🚗 road",pIt:["🚶 pedestrian","👶 pushchair","🐕 dog on a lead","🧓 grandma","🧒 child","🚗 car!","🚌 bus!","🚚 lorry!","🏍️ motorbike!","🚓 police car!"],
 trein:[["The bell is ringing. What do you do?","✋ wait*","🏃 run"],["What runs on the railway?","🚆 train*","🚲 bike","🚗 car"],["What colour is the light when the train comes?","🔴 red*","🟢 green"],["The barrier is down. What do you do?","✋ wait*","🤸 duck under"]],
 sirq:"Catch the vehicles with a siren!",hulp:[["🚑 ambulance"],["🚒 fire engine"],["🚓 police"],["🚲 bike"],["🚌 bus"],["🚛 lorry"]],volgq:"Crossing: put it in order.",volg:["🛑 stop","👀 look","🚶 walk"],
 autos:"cars",fietsen:"bikes",fq:"Catch all the bikes!",tq:"Catch all the trains!",fvq:"Catch what belongs on a safe bike!",fvG:["🔔 bell","💡 front light","🔴 back light","🟡 reflector"],fvB:["📱 phone","🎧 earphones","🎈 balloon","🧸 teddy"],
 mq:"Allowed or not allowed?",mA:"✅ allowed",mB:"❌ not allowed",mIt:["cycling with lights on","putting your arm out","walking your bike over the zebra","cycling on the right","stopping at red","texting while cycling!","going through red!","no lights in the dark!","ducking under the barrier!","riding three abreast!"],
 vorm:[["🔺 red border","watch out"],["⭕ red border","not allowed"],["🔵 round","you must"],["🟦 square","information"],["🛑 octagon","stop"],["🦈 teeth","give way"]],vormq:"Find the sign and its meaning.",afq:"Turning: put it in order.",af:["👀 look behind","👉 arm out","↪️ turn"],
 voor:[["Shark's teeth in front of you. What do you do?","wait*","ride on","ring"],["No signs. Who goes first?","from the right*","from the left","the fastest"],["You go straight on, the car turns.","you go first*","the car goes first","nobody"],["An ambulance with its siren on is coming.","it goes first*","you go first","whoever has green"]],
 exam:[["Equal junction, a cyclist comes from the right.","cyclist first*","you first","the fastest"],["How fast may a light moped (snorfiets) go?","25 km/h*","45 km/h","30 km/h"],["How fast may you go in a built-up area, unless signed otherwise?","50 km/h*","30 km/h","80 km/h"],["What is stopping distance?","reacting + braking*","only braking","only steering"],["How fast may a moped go on the carriageway?","45 km/h*","25 km/h","60 km/h"]],
 snel:[["🏘️ home zone","15"],["🏫 school zone","30"],["🏙️ built-up area","50"],["🛣️ outside town","80"],["🛣️ motorway by day","100"],["🛵 moped","45"]],snelq:"Find the place and the speed limit.",lsq:"From slow to fast.",ls:["🚶 pedestrian","🚲 bike","🛵 light moped","🚗 car in town","🚆 train"],keer60:"Per minute to per hour: times 60."};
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
var W={open:"RIP! Captain Compass's treasure map is torn and has blown away. Can you find the way? Help him!",reveal:"The map is whole again! You know it: north, east, south, west. You will never get lost again!",
 d:["Point with your arm: in front, behind, left and right!","Make a big sun with your arms. Let it rise and set!","Wave your left hand. And now your right hand!","Fly like a bird and look down. What do you see?","Find something blue and something green. Point at it!","Jump from square to square, like hopscotch!","Make yourself very small. And now very big!","Take ten big steps and count out loud!","Walk to the door or the tree and back again. Same way!","Spin round like a compass needle and point one way!","Make waves with your arms: that's the sea!","Make a big round globe with your arms!","Point diagonally forwards. And diagonally backwards!","Look through your telescope like a pirate. Where is the treasure?"],
 lr:[["Tap left!","⬅️ left*","➡️ right"],["Tap right!","➡️ right*","⬅️ left"],["Which arrow points up?","⬆️ up*","⬇️ down"],["Which arrow points down?","⬇️ down*","⬆️ up"],["Which arrow points left?","⬅️ left*","➡️ right"],["Which arrow points right?","➡️ right*","⬅️ left"]],
 zon:[["When does the sun rise?","🌅 in the morning*","🌙 at night"],["What do you see at night?","🌙 the moon*","☀️ the sun"],["What does the sun make when you stand in front of it?","👤 a shadow*","🌧️ rain"],["When does the sun set?","🌇 in the evening*","🌅 in the morning"],["What gives us light in the daytime?","☀️ the sun*","⭐ a faraway star"]],
 boven:[["Who sees the world from above?","🐦 bird*","🐛 worm","🐟 fish"],["What does a ball look like from above?","⚪ circle*","⬜ square","🔺 triangle"],["What does a box look like from above?","⬜ square*","⚪ circle","⭐ star"],["What do you draw a plan with?","✏️ pencil*","🥄 spoon","🧦 sock"],["What is on a plan?","🏠 houses and roads*","🎵 songs","🍎 fruit"]],
 leg:[["🟦","water"],["🟩","grass and woods"],["🅿️","parking"],["⛪","church"],["🚉","station"],["🏥","hospital"]],legq:"Find the sign and what it means.",
 kq:"Blue or green on the map?",kA:"🟦 blue",kB:"🟩 green",kIt:["🌊 sea","🏞️ lake","💧 ditch","🛶 river","🏊 swimming pool","🌳 wood!","🌱 grass!","🌲 park!","🍀 meadow!","🌿 garden!"],
 verq:"From near to far away.",ver:["👃 your nose","🚪 the door","🌙 the moon"],
 ned:[["What is there a lot of in the Netherlands?","💧 water*","🏔️ high mountains"],["What keeps the water out?","🧱 a dyke*","🧺 a basket"],["What turns in the wind?","🌬️ a windmill*","🪨 a stone"],["Which sea is the Netherlands on?","🌊 North Sea*","🏝️ South Sea"],["Which flower belongs to the Netherlands?","🌷 tulip*","🌵 cactus"]],
 wq:"Land or sea?",wA:"⛰️ land",wB:"🌊 sea",wIt:["🏠 house","🌳 tree","🐄 cow","🚗 car","🦒 giraffe","🐋 whale!","🐙 octopus!","🚢 ship!","🐬 dolphin!","🦈 shark!"],
 mq:"Does it stick to a magnet?",mA:"🧲 yes",mB:"❌ no",mIt:["📎 paper clip","🔩 screw","🔑 iron key","🥄 steel spoon","🪛 screwdriver","📄 paper!","🪵 wood!","🧦 sock!","🍎 apple!","🥤 plastic cup!"],
 sq:"Catch the treasure!",tegen:[["north","south"],["east","west"],["left","right"],["above","below"],["in front","behind"],["near","far"]],tegenq:"Find the opposite.",
 pq:"Is it a good landmark?",pA:"👍 stays put",pB:"👋 moves away",pIt:["⛪ church","🌉 bridge","🌳 big tree","🗼 tower","🏫 school","🚗 car!","🐦 bird!","☁️ cloud!","🐈 cat!","🚲 bike!"],
 stapq:"Finding the way: put in order.",stap:["🗺️ get the map","🧭 find north","🚶 start walking"],
 vakjes:"squares",stappen:"steps",bq:"Catch everything that sails!",
 sch5:[["Scale 1 : 100. 3 cm on the map is really…","3 metres*","30 metres","3 centimetres"],["Scale 1 : 100. 10 cm on the map is really…","10 metres*","1 metre","100 metres"],["What is a scale?","how much smaller the map is*","how old the map is","how much the map costs"],["Which map fits more land?","the world map*","the school plan","both the same"],["Scale 1 : 100. 1 metre in real life is on the map…","1 cm*","10 cm","1 mm"]],
 prov:[["Groningen","Groningen"],["Friesland","Leeuwarden"],["Drenthe","Assen"],["Zeeland","Middelburg"],["Limburg","Maastricht"],["North Brabant","Den Bosch"]],provq:"Find the province and its capital.",
 sch7:[["Scale 1 : 25,000. 4 cm on the map is…","1 km*","4 km","100 m"],["Scale 1 : 50,000. 1 cm on the map is…","500 m*","50 m","5 km"],["Scale 1 : 10,000. 5 cm on the map is…","500 m*","50 m","5 km"],["Scale 1 : 100,000. 3 cm on the map is…","3 km*","300 m","30 km"],["Which map shows the most detail?","1 : 10,000*","1 : 50,000","1 : 250,000"]],
 grad:[["north","0°"],["east","90°"],["south","180°"],["west","270°"],["north-east","45°"],["south-west","225°"]],gradq:"Find the direction and the degrees.",
 hoofd:[["Netherlands","Amsterdam"],["Belgium","Brussels"],["Germany","Berlin"],["France","Paris"],["Spain","Madrid"],["Italy","Rome"]],hoofdq:"Find the country and its capital.",
 hq:"Northern or southern hemisphere?",hA:"⬆️ north",hB:"⬇️ south",hIt:["Netherlands","Canada","Japan","Norway","Egypt","Australia!","New Zealand!","Argentina!","South Africa!","Antarctica!"],keer100:"Scale 1 : 100. Centimetres on the map to centimetres in real life: times 100."};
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
var W={open:"CRACK! Inventor Pip's Do-machine has stopped. The gears have jumped out! Do the experiments and help Pip.",reveal:"Click, clack, whirr! The machine is running again. You are real inventors: think first, then do!",
 d:["Jump as high as you can. You always come down again!","Stand on one leg like a flamingo. Arms out wide!","Shuffle across the ground like a skater. Does it slide?","Put your hand on your throat and growl like a bear. Can you feel it?","In pairs, make a roof with your arms. Sturdy!","Roll your arms like wheels: round and round!","Make a seesaw with your arms: left down, right up!","Blow on your hand. Can you feel the air?","Make a shadow animal with your hands!","Shake like a robot getting electricity. Bzzz!","Float like a little boat: arms wide and rock!","Push your hands against each other. As hard as you can!","Let your hand drive down your arm like a little car!","Stick your hands together like two magnets. Click!"],
 val:[["Which falls fastest?","🪨 stone*","🪶 feather"],["Which flutters down?","🍂 leaf*","🔨 hammer"],["Which falls slowly?","🪂 parachute*","🧱 brick"],["Which way does a ball fall?","⬇️ down*","⬆️ up"],["Which falls fastest?","🍎 apple*","🎈 balloon"]],
 dq:"Float or sink?",dA:"⛵ floats",dB:"⚓ sinks",dIt:["🪵 twig","🍂 leaf","🦆 rubber duck","⛵ boat","🏐 ball","🪨 stone!","🔑 key!","🪙 coin!","🔩 screw!","🥄 spoon!"],
 mq:"Does it stick to a magnet?",mA:"🧲 yes",mB:"❌ no",mIt:["📎 paper clip","🔩 screw","🪛 screwdriver","✂️ scissors","📌 drawing pin","📄 paper!","🪵 wood!","🧦 sock!","🍎 apple!","🥤 plastic cup!"],
 gq:"Slippery or grippy?",gA:"🧊 slippery",gB:"🧱 grippy",gIt:["🧊 ice","🪞 mirror","🧼 wet soap","🎢 slide","🍌 banana skin","🧱 brick!","🌱 grass!","🧽 sponge!","🪨 rough stone!","🧶 woolly rug!"],
 hq:"Loud or quiet sound?",hA:"📢 loud",hB:"🤫 quiet",hIt:["🥁 drum","🚒 siren","✈️ aeroplane","🎺 trumpet","⛈️ thunder","🐭 mouse!","🍃 rustling leaf!","🪶 falling feather!","🐈 purring cat!","❄️ snow!"],
 sq:"Does it run on electricity?",sA:"⚡ yes",sB:"❌ no",sIt:["💡 lamp","📱 phone","📺 television","🚦 traffic light","🧊 fridge","🪁 kite!","⚽ ball!","📕 book!","🪵 block of wood!","🕯️ candle!"],
 rq:"Does it roll or not?",rA:"⚽ rolls",rB:"📦 doesn't roll",rIt:["⚽ ball","⭕ wheel","🍊 orange","🔮 marble","🥫 can on its side","📦 box!","📕 book!","🧱 brick!","🧊 ice cube!","🎲 dice!"],
 duw:[["A door with a handle: what do you do?","👐 push or pull*","👃 smell it"],["What do you do with a sledge?","🪢 pull*","😴 sleep"],["What do you do with a pram?","👐 push*","🎵 sing"],["Tug of war is…","🪢 pulling*","👐 pushing"],["Kicking a ball away is…","👐 pushing*","🪢 pulling"]],
 licht:[["What gives light?","☀️ sun*","🪨 stone"],["What can you see through?","🪟 window*","🧱 wall"],["What makes a shadow?","🌳 tree in the sun*","🌙 dark night"],["What gives light in the dark?","🔦 torch*","🥄 spoon"],["Where do you see yourself?","🪞 mirror*","📕 book"]],
 vorm:[["Which shape is strongest?","🔺 triangle*","⬜ square","⭕ circle"],["What shape is a pitched roof?","🔺 triangle*","⭕ circle","⬜ square"],["Which shape rolls?","⚽ sphere*","🧊 cube","🔺 pyramid"],["What do you build a tower with?","🧱 blocks*","🎈 balloons","💧 water"],["Which is sturdiest?","🏰 thick wall*","📄 sheet of paper","🕸️ spider's web"]],
 lq:"Catch what stays up in the air!",pq:"Doing an experiment: put in order.",proef:["🤔 predict","🧪 try","💬 explain"],
 ger:[["🔨","hammer"],["🪛","screwdriver"],["🪚","saw"],["🔧","spanner"],["📏","ruler"],["✂️","scissors"]],gerq:"Find the tool and its name.",
 cq:"Does it conduct electricity?",cA:"⚡ conductor",cB:"🧤 insulator",cIt:["copper wire","iron nail","aluminium foil","steel spoon","coin","plastic ruler!","wooden stick!","rubber boot!","glass!","paper!"],
 kring:[["The switch is off. Is the bulb lit?","no*","yes","a little"],["What do you need for a circuit?","battery, wire and bulb*","only a bulb","water and salt"],["The wire has been cut. What happens?","the bulb goes out*","the bulb gets brighter","nothing happens"],["What supplies the energy in a torch?","the battery*","the bulb","the switch"],["Why should you never touch a damaged cable?","you can get a shock*","it is dirty","it makes a noise"]],
 eenh:[["force","newton"],["length","metre"],["time","second"],["mass","kilogram"],["temperature","degrees Celsius"],["speed","metres per second"]],eenhq:"Find the quantity and its unit.",
 eq:"Does it run out, or not?",eA:"♻️ doesn't run out",eB:"⛽ runs out",eIt:["sun","wind","flowing water","geothermal heat","tides","natural gas!","coal!","crude oil!","petrol!","lignite!"],
 hef:[["Which is a lever?","crowbar*","nail","rope"],["Where is the pivot on a pair of scissors?","at the screw*","at the tip","at the handles"],["You push twice as far from the pivot. The force you need becomes…","half*","double","no different"],["Which is not a lever?","a ball*","a seesaw","a nutcracker"],["A bottle opener is a…","lever*","ramp","pulley"]],
 driehoeken:"triangles",wielen:"wheels",bq:"Catch everything that floats!",keer10:"From kilos to newtons: times 10."};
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
var W={open:"BEEP… Robot Bleep is standing still. His program is gone! Play robot and programmer and help Bleep.",reveal:"Beep-beep! Program loaded. You programmed Bleep: step by step!",
 d:["Walk like a robot: stiff arms, stiff legs. Beep!","Pretend to put your coat on: first one sleeve, then the other!","Jump four times. Count out loud!","If I clap, then you jump. Ready? Clap!","Walk backwards like a robot making a mistake. Oops! And forwards again.","Take five robot steps and count out loud!","Clap, stamp, clap, stamp. Keep going!","Line up from shortest to tallest!","Close your eyes and point to where you hear a sound!","Blink your eyes like a lamp: on, off, on, off!","Whisper a secret word in someone's ear. Shh!","Pass a high five round the circle, from child to child!","Make up a robot dance and give it a name!","Play a sliding door: open when someone walks up!"],
 vq:"Getting dressed: put in order.",volg:["🧦 socks","👟 shoes","🚶 go outside"],vq2:"Brushing your teeth: put in order.",volg2:["🪥 toothpaste on","😁 brush","💧 rinse"],
 als:[["If it rains, then you take…","☂️ umbrella*","🕶️ sunglasses"],["If the light is red, then you…","✋ wait*","🚶 walk"],["If it is dark, then you switch…","💡 the lamp on*","🚪 the door shut"],["If you are thirsty, then you…","🥤 drink*","😴 sleep"],["If it is cold, then you take…","🧣 a scarf*","🩳 shorts"]],
 rq:"Is it programmed or is it alive?",rA:"🤖 programmed",rB:"🌱 alive",rIt:["🤖 robot","🚦 traffic light","💻 computer","📱 phone","🕹️ games console","🐶 dog!","🌳 tree!","🐦 bird!","🌷 flower!","🐟 fish!"],
 fout:[["What is wrong here?","👟 shoes on, then socks*","🧦 socks on, then shoes"],["What do you do when it goes wrong?","🔍 look for the mistake*","🗑️ throw it all away"],["The robot bumps into the wall. What now?","🔧 fix the program*","😡 get angry"],["What is wrong here?","🍽️ eat first, then cook*","🍳 cook first, then eat"],["What is a mistake in a program called?","🐞 a bug*","🐘 an elephant"]],
 sens:[["👀","seeing"],["👂","hearing"],["👃","smelling"],["✋","feeling"],["👅","tasting"],["🌡️","measuring heat"]],sensq:"Find what goes together.",
 gq:"From small to big.",groot:["🐭 mouse","🐶 dog","🐘 elephant"],
 net:[["What can you make a call with?","📱 phone*","🥄 spoon"],["What do you send a message with?","💬 a text*","🧱 a brick"],["What do you need for the internet?","📶 wifi*","🌧️ rain"],["Who may know your password?","👪 mum or dad*","📢 everyone"],["What do you type with?","⌨️ keyboard*","🥁 drum"]],
 geh:[["What keeps a secret safe?","🔒 a lock*","📢 a horn"],["What do you open a lock with?","🔑 a key*","🥄 a spoon"],["What is a good password?","🔐 hard to guess*","1️⃣ just 1234"],["What do you do with a secret?","🤫 keep it*","📣 shout it out"]],
 sq:"On or off?",sA:"💡 on",sB:"🌑 off",sIt:["☀️ daytime","💡 lamp is lit","📺 TV is playing","🔦 torch is shining","🚦 green light","🌑 dark!","😴 asleep!","🕯️ candle blown out!","📴 phone off!","🔌 unplugged!"],
 cq:"Catch everything with a computer inside!",stappen:"steps",
 term:[["algorithm","step-by-step plan"],["bug","mistake in a program"],["loop","repeating"],["condition","if… then…"],["function","commands with a name"],["sensor","measures something"]],termq:"Find the word and its meaning.",
 iq:"Input or output?",iA:"⌨️ input",iB:"🖥️ output",iIt:["keyboard","mouse","microphone","camera","sensor","screen!","loudspeaker!","printer!","lamp!","motor!"],
 wq:"Strong or weak password?",wA:"💪 strong",wB:"🙈 weak",wIt:["Purple-Elephant-eats-42-cakes","myBikeGoes3xFasterThanYours","C00kie$WithMyTea#77","Rain+Sun=Rainbow!9","4BlueFrogsJumpFar#","123456!","password!","qwerty!","your own name!","000000!"],
 lus:[["Repeat 3 times: 2 steps. How many steps?","6*","5","3"],["Repeat 4 times: forward, quarter turn. What shape?","square*","triangle","line"],["What makes a program shorter?","a loop*","a bug","a screen"],["Repeat 5 times: clap twice. How many claps?","10*","7","5"],["Repeat 2 times: repeat 3 times: jump. How many jumps?","6*","5","3"]],
 binm:[["0011","3"],["0101","5"],["0110","6"],["1000","8"],["1001","9"],["1100","12"]],binq:"Find the binary number and the ordinary number.",keer8:"A byte is 8 bits. How many bits is that?"};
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
