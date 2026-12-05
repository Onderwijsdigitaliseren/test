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
})();
