/* MiniMystery Education – content of the mini games (EN). Belongs to shared/speel.js; same structure as shared/speel-nl.js.
   The Letter Thief has its own English literacy content (not a translation). Charlie is Dutch only. */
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

var DICE=[["1","⚀"],["2","⚁"],["3","⚂"],["4","⚃"],["5","⚄"],["6","⚅"]];
var SHAPE=kies([["Which one is round?","⚽ ball*","📦 box","📕 book"],["Which one is a square?","🟦*","🔺","🟢"],["Which one is a triangle?","🔺*","🟦","🟢"],["Which one is a circle?","🟢*","🟥","🔺"],["What is round?","🍊 orange*","🧱 brick","🚪 door"]]);
var ROUND=sort("Round or with corners?","⚪ round","⬜ corners",["⚽ ball","🍊 orange","🪙 coin","🕐 clock","🍪 biscuit","📦 box!","📕 book!","🚪 door!","🪟 window!","🧱 brick!"]);
var SMALL=rij("From small to big.",["🐜 ant","🐁 mouse","🐈 cat","🐕 dog","🐄 cow","🐘 elephant"],{loose:1});
var LETTERS=kies([["Which letter is the m in moon?","m*","s","k"],["Which letter is the s in sock?","s*","m","r"],["Which letter is the r in rose?","r*","v","m"],["Which letter is the f in fish?","f*","s","k"],["Which letter is the c in cat?","c*","m","r"],["Which letter is the b in ball?","b*","s","v"]]);
var RHYMEK=kies([["🐈 What rhymes with cat?","🎩 hat*","🐕 dog","🌳 tree"],["🌳 What rhymes with tree?","🐝 bee*","🌷 tulip","🐟 fish"],["🐟 What rhymes with fish?","🍽️ dish*","⭐ star","☀️ sun"],["🐻 What rhymes with bear?","🍐 pear*","🍎 apple","🐺 wolf"],["🏠 What rhymes with house?","🐁 mouse*","🚪 door","🏫 school"],["⭐ What rhymes with star?","🚗 car*","🌙 moon","☁️ cloud"]]);
var RHYMEM=mem([["🐈 cat","🎩 hat"],["🌳 tree","🐝 bee"],["🐻 bear","🍐 pear"],["🏠 house","🐁 mouse"],["⭐ star","🚗 car"],["🐟 fish","🍽️ dish"]],{q:"Find two words that rhyme."});
var CLAP=kies([["🐘 Clap the word: elephant. How many claps?","3*","1","2"],["🐟 Clap the word: fish. How many claps?","1*","2","3"],["🍎 Clap the word: apple. How many claps?","2*","1","3"],["🍌 Clap the word: banana. How many claps?","3*","1","2"],["🐊 Clap the word: crocodile. How many claps?","3*","1","2"],["🌳 Clap the word: tree. How many claps?","1*","2","3"]]);
var BEGIN=kies([["Which word starts with m?","🌙 moon*","🐟 fish","🧦 sock"],["Which word starts with s?","🧦 sock*","🐈 cat","🌙 moon"],["Which word starts with c?","🐈 cat*","🌹 rose","🐟 fish"],["Which word starts with r?","🌹 rose*","🧦 sock","🐈 cat"],["Which word starts with f?","🐟 fish*","🌙 moon","🌹 rose"],["Which word starts with b?","🚌 bus*","🐈 cat","🧦 sock"]]);
var BUILD3=bouw(["🐈 cat","🐕 dog","☀️ sun","🚌 bus","🐖 pig","🎩 hat","🛏️ bed","🦊 fox","🥚 egg","🐝 bee"]);
var SPELL3=kies([["🐟 Which word is right?","fish*","fich","fis"],["🧦 Which word is right?","sock*","sok","soc"],["🌙 Which word is right?","moon*","mun","mone"],["🚌 Which word is right?","bus*","buss","bos"],["🌳 Which word is right?","tree*","tre","trea"],["🐸 Which word is right?","frog*","frogg","forg"]]);
var VERBS=vang("Catch all the verbs: things you can do!",["run","eat","sleep","jump","read","swim"],["table","tree","red","big","house","fast"]);
var ABC=rij("Put them in ABC order.",["apple","bear","cat","door","egg","fish","grass","house"],{loose:1});
var AAN=sort("A or an?","a","an",["dog","book","tree","car","house","apple!","egg!","orange!","umbrella!","elephant!"]);
var ALIVE=sort("Is it alive?","🌱 alive","🪨 not alive",["🌳 tree","🌸 flower","🐞 beetle","🐦 bird","🐌 snail","🧱 brick!","🚗 car!","🪨 rock!","🏠 house!","⚽ ball!"]);
var HOT=sort("Hot or cold?","☀️ hot","❄️ cold",["🍦 ice cream","🩳 shorts","🏖️ beach","🕶️ sunglasses","🌻 sunflower","⛄ snowman!","🧤 gloves!","🧣 scarf!","⛸️ ice skates!","🛷 sledge!"]);
var LONGAGO=sort("From long ago or from now?","🏹 long ago","📱 now",["🏹 bow and arrow","⛺ hut","🔥 campfire","🪨 flint","🦣 mammoth","📱 phone!","🚗 car!","📺 TV!","💡 lamp!","🚀 rocket!"]);
var EVEN=sort("Even or odd?","even","odd",["2","4","6","8","10","12","1!","3!","5!","7!","9!","11!"]);
var TRAFFIC=kies([["Which light means walk?","🟢 green*","🔴 red"],["Which light means stop?","🔴 red*","🟢 green"],["What do you wear on your head on a bike?","⛑️ helmet*","👑 crown","🎩 top hat"],["Who helps you cross the road?","👮 officer*","🐕 dog","🐦 bird"],["What does a bike need in the dark?","💡 light*","🎈 balloon","🌂 umbrella"],["Where do you wait for the bus?","🚏 bus stop*","🌳 tree","🏊 pool"]]);
var ONROAD=sort("Does it drive on the road?","🛣️ on the road","🚫 not on the road",["🚗 car","🚌 bus","🚲 bike","🚚 lorry","🚓 police car","⛵ boat!","✈️ plane!","🚀 rocket!","🚂 train!","🚁 helicopter!"]);

/* ================= MATHS – Professor Zero ================= */
var rk={
open:"All the numbers are gone! Professor Zero has hidden them. Will you help find them?",
reveal:"Hooray! The lock is open and all the numbers are back. You are real number detectives!",
st:{
stappen:{d:"Take ten big steps. Count out loud!",k:[tel("👣","footprints",5),rijN(1,6)],3:[tel("👣","footprints",12),som("plus",{max:10})]},
ramen:{d:"Find some windows. Count them together.",k:[tel("🪟","windows",5),meer("🪟",5)],3:[tel("🪟","windows",15,{grp:5}),som("dubbel",{max:5})]},
nummer:{d:"Find a house number. Which digits can you see?",k:[mem(DICE,{q:"Find the number and the dots that match."}),kies([["Tap the three.","3*","5","8"],["Tap the five.","5*","2","6"],["Tap the one.","1*","7","4"],["Tap the four.","4*","9","1"],["Tap the two.","2*","5","3"]])],3:[rijN(1,20),som("na",{max:19})]},
palen:{d:"Find a lamp post. Walk around it together.",k:[pat(["💡","🌳","🏠"]),tel("💡","lamps",5)],3:[pat(["💡","🌳","🏠","🚗"]),som("sprong",{of:2,max:6})]},
klok:{d:"Find a clock. Where are the hands pointing?",k:[klok(60),rijN(1,12,{n:3})],3:[klok(60),klok(60,{pick:false})]},
kassa:{d:"Play shops. How much is an apple?",k:[tel("🪙","coins",5),meer("🪙",6)],3:[som("geld",{max:5}),tel("🪙","coins",10,{grp:5})]},
tegels:{d:"Hop from slab to slab. Count your hops.",k:[tel("🟫","slabs",6),pat(["🟫","⬜","🟧"])],3:[tel("🟫","slabs",20,{grp:5}),som("sprong",{of:2,max:8})]},
verkeer:{d:"Look at the street. What drives past?",k:[vang("Catch all the cars!",["🚗","🚙","🚕"],["🚲","🐕","🌳","🚌"]),tel("🚗","cars",5)],3:[tel("🚗","cars",12,{grp:5}),meer("🚗",9,{e2:"🚲"})]},
koekjes:{d:"Share fairly: give everyone the same.",k:[tel("🍪","biscuits",6),meer("🍪",6,{less:true,q2:"Who has fewer biscuits?"})],3:[som("helft",{max:5}),som("dubbel",{max:5})]},
hoogte:{d:"What is taller: you or the tree? Stand on tiptoe!",k:[kies([["Which is the tallest?","🌳 tree*","🌷 flower","🍄 mushroom"],["Which is the smallest?","🐜 ant*","🦒 giraffe","🐘 elephant"],["Which is the tallest?","🏢 tower block*","🏠 house","⛺ tent"],["Which is the biggest?","🐘 elephant*","🐈 cat","🐁 mouse"],["Which is the smallest?","🐁 mouse*","🐕 dog","🐄 cow"]]),SMALL],3:[SMALL,som("min",{max:10})]},
vormen:{d:"Find something round. And something with four corners.",k:[SHAPE,ROUND],3:[ROUND,pat(["🔺","🟦","🟢","⭐"])]},
getallenjacht:{d:"Find a number near you. Point at it!",k:[vang("Catch all the numbers!",["1","2","3","4","5"],["a","k","m","🐱","s"]),rijN(1,10)],3:[vang("Catch the numbers bigger than ten!",["12","15","18","11","20","14"],["3","8","5","9","2","7"]),rijN(1,20)]},
schaal:{d:"What is near? What is far away? Point at it.",k:[kies([["What fits in your hand?","🪙 coin*","🚗 car","🏠 house"],["What fits in your bag?","📕 book*","🚌 bus","🌳 tree"],["What is bigger than you?","🏠 house*","🍎 apple","⚽ ball"],["What is smaller than you?","🐈 cat*","🐘 elephant","🚌 bus"]]),meer("⭐",6)],3:[SMALL,som("plus",{max:10})]},
verdiepingen:{d:"Look up. How many floors can you count?",k:[rijN(1,5,{desc:true}),tel("🪜","ladders",6)],3:[som("min",{max:10}),rijN(1,20,{desc:true})]}
},
x4:{klok:klok(15,{pick:false}),kassa:som("geld",{max:10}),koekjes:som("helft",{max:10}),ramen:som("tafel",{of:[2,5,10]}),tegels:som("sprong",{of:[2,5,10],max:8}),vormen:ROUND,nummer:EVEN,
  _:[som("plus",{max:20}),som("tien"),som("min",{max:20}),som("splits",{of:10}),rijN(10,100,{n:5}),mem([["5 + 5","10"],["6 + 6","12"],["7 + 7","14"],["8 + 8","16"],["9 + 9","18"],["4 + 4","8"]],{q:"Find the sum and its answer."}),EVEN]},
x5:{klok:klok(5,{pick:false}),kassa:som("keer10",{max:9,by:[10,100]}),koekjes:som("deel",{of:[2,3,4,5]}),ramen:som("tafel",{of:[3,4,6]}),
  _:[som("tafel",{of:[6,7,8,9]}),som("deel",{of:[5,6,7,8]}),rijN(100,1000,{n:5}),mem([["6 × 7","42"],["7 × 8","56"],["8 × 8","64"],["6 × 9","54"],["9 × 7","63"],["4 × 8","32"]],{q:"Find the sum and its answer."}),vang("Catch the 6 times table!",["6","12","18","24","30","36","42","48","54","60"],["7","14","20","26","33","40","50"]),som("keer10",{max:12,by:[10,100]})]}
};

/* ================= NATURE – The Missing Bees ================= */
var ANIMEM=mem([["🐝 bee"],["🐞 ladybird"],["🦋 butterfly"],["🐦 bird"],["🦔 hedgehog"],["🐌 snail"]]);
var LITTERV=vang("Clear up the litter!",["🥤","🧃","🥫","📰"],["🌸","🐞","🦋","🍂"]);
var nt={
open:"The bees are gone! They need flowers, water and a cosy place. Will you help look?",
reveal:"Buzz, buzz! The bees are back. Thanks to you this is a lovely place for animals again!",
st:{
bloemen:{d:"Find a flower. What colour is it?",k:[tel(["🌸","🌼","🌷"],"flowers",5),kies([["Which flower is yellow?","🌼*","🌷","🌸"],["Which flower is red?","🌹*","🌼","🌸"],["Which one is a flower?","🌷*","🍄","🍂"],["Which flower is pink?","🌸*","🌻","🌹"],["Which one is a sunflower?","🌻*","🌷","🌹"]],{lab:false})],3:[tel(["🌸","🌼","🌷"],"flowers",12,{grp:5}),meer("🌸",9,{e2:"🌼"})]},
bomen:{d:"Find a tree. Feel the bark.",k:[kies([["What grows on a tree?","🍎 apple*","🧀 cheese","🥕 carrot"],["Which one is a tree?","🌳*","🌷","🍄"],["What falls from the tree in autumn?","🍂 leaf*","⭐ star","🐟 fish"],["Who lives in a tree?","🐿️ squirrel*","🐟 fish","🐄 cow"]]),rij("From seed to tree.",["🌰 seed","🌱 shoot","🌿 plant","🌳 tree"],{n:4,r:1})]},
beestjes:{d:"Gently lift a stone. What can you see?",k:[tel(["🐞","🐜","🐌"],"minibeasts",5),vang("Catch all the ladybirds!",["🐞"],["🐜","🐌","🦋","🍂"])],3:[sort("Can it fly?","🦋 flies","🐌 does not fly",["🐝 bee","🦋 butterfly","🐞 ladybird","🪰 fly","🐦 bird","🐌 snail!","🐜 ant!","🪱 worm!","🕷️ spider!","🐛 caterpillar!"]),tel(["🐞","🐜"],"minibeasts",10,{grp:5})]},
vogels:{d:"Be very quiet. Can you hear a bird?",k:[kies([["Who can fly?","🐦 bird*","🐟 fish","🐌 snail"],["Who lays an egg?","🐔 hen*","🐄 cow","🐕 dog"],["What does a bird eat?","🪱 worm*","🍕 pizza","🧦 sock"],["Where does a bird build its nest?","🌳 tree*","🚗 car","💧 water"],["Who has feathers?","🦆 duck*","🐸 frog","🐇 rabbit"]]),mem([["🐦 bird"],["🦆 duck"],["🦉 owl"],["🐔 hen"],["🦢 swan"],["🦜 parrot"]])]},
water:{d:"Find some water. A puddle, a ditch or a tap.",k:[sort("Who lives in the water?","💧 in the water","🌳 on land",["🐟 fish","🐸 frog","🐙 octopus","🐳 whale","🦀 crab","🐈 cat!","🐄 cow!","🐿️ squirrel!","🐇 rabbit!","🐞 beetle!"]),tel("💧","drops",5)]},
bodem:{d:"Feel the ground. Is it wet or dry?",k:[kies([["Who lives under the ground?","🪱 worm*","🐦 bird","🐟 fish"],["Who lives under the ground?","🐜 ant*","🦋 butterfly","🦆 duck"],["What grows in the ground?","🥕 carrot*","🍞 bread","🧀 cheese"],["Who digs a burrow?","🐇 rabbit*","🐄 cow","🐦 bird"]]),tel("🪱","worms",5)]},
weer:{d:"Look at the sky. What is the weather like?",k:[kies([["What do you need when it rains?","☂️ umbrella*","🕶️ sunglasses","🩳 shorts"],["What do you wear when it is cold?","🧤 gloves*","🩴 flip-flops","🕶️ sunglasses"],["What shines in the daytime?","☀️ sun*","🌙 moon","⭐ star"],["Where does rain come from?","☁️ cloud*","🌳 tree","🏠 house"],["What falls in winter?","❄️ snow*","🍂 leaf","🌸 blossom"]]),HOT]},
afval:{d:"Can you see litter? Point at it. Do not pick it up!",k:[sort("Does it belong in nature?","🌳 nature","🗑️ bin",["🌸 flower","🍂 leaf","🪨 stone","🐞 beetle","🌰 nut","🥤 cup!","🍬 sweet wrapper!","📰 newspaper!","🧃 juice box!","🥫 can!"]),LITTERV]},
sporen:{d:"Find a track: a feather, a paw print or a little hole.",k:[kies([["🪶 Whose feather is this?","🐦 bird*","🐈 cat","🐟 fish"],["🕸️ Who makes a web?","🕷️ spider*","🐝 bee","🐌 snail"],["Who leaves a slime trail?","🐌 snail*","🐦 bird","🐇 rabbit"],["🐾 Whose paws are these?","🐕 dog*","🐟 fish","🪱 worm"],["🍯 Who makes honey?","🐝 bee*","🐞 ladybird","🦋 butterfly"]]),ANIMEM]},
seizoen:{d:"Look at the trees. Do they have leaves?",k:[kies([["When do the leaves fall?","🍂 autumn*","🌷 spring","☀️ summer"],["When is there snow?","⛄ winter*","☀️ summer","🌷 spring"],["When do the flowers come?","🌷 spring*","⛄ winter","🍂 autumn"],["When is it nice and warm?","☀️ summer*","⛄ winter","🍂 autumn"]],{lab:true}),rij("All year round.",["🌷 spring","☀️ summer","🍂 autumn","⛄ winter"],{n:4,r:1})]},
schuil:{d:"Find a good hiding place for a hedgehog.",k:[kies([["Where does a hedgehog sleep?","🍂 leaves*","🛏️ bed","🚗 car"],["Where does a bird live?","🌳 tree*","🕳️ burrow","💧 water"],["Where does a rabbit live?","🕳️ burrow*","🌳 tree","☁️ cloud"],["Where does a fish live?","💧 water*","🌳 tree","🍂 leaves"],["Where does a bee live?","🍯 beehive*","🕳️ burrow","💧 water"]]),ANIMEM]},
bestuiving:{d:"Buzz like a bee from flower to flower!",k:[vang("Catch all the bees!",["🐝"],["🦋","🐞","🪰","🌸"]),rij("What does the bee do?",["🌸 flower","🐝 bee","🍯 honey"],{n:3,r:1})]},
groen:{d:"Find something green. And something made of stone.",k:[ALIVE,tel("🌳","trees",5)],3:[ALIVE,tel("🌳","trees",12,{grp:5})]},
helpen:{d:"What can you do for the bees? Tell each other.",k:[kies([["What is good for bees?","🌻 flowers*","🥤 litter","🚗 cars"],["Where do you put litter?","🗑️ bin*","🌳 woods","💧 ditch"],["What do you give a plant?","💧 water*","🍬 sweets","🧃 juice"],["What is good for birds?","🌳 trees*","🧱 bricks","🥫 cans"]]),LITTERV]},
ketting:{d:"Act it out: the bird catches the worm!",k:[kies([["What does a bird eat?","🪱 worm*","🌳 tree","🪨 stone"],["What does a rabbit eat?","🥕 carrot*","🐟 fish","🧀 cheese"],["What does a cat eat?","🐁 mouse*","🌸 flower","🍂 leaf"],["What does a caterpillar eat?","🍃 leaf*","🐟 fish","🥚 egg"],["What does a squirrel eat?","🌰 nut*","🐞 beetle","🧦 sock"]]),rij("Who eats whom?",["🍃 leaf","🐛 caterpillar","🐦 bird","🐈 cat"],{n:4,r:1})]}
},
x4:{weer:HOT,groen:ALIVE,afval:LITTERV,
  _:[sort("Insect or not an insect?","🐝 insect","🚫 not an insect",["🐝 bee","🐞 ladybird","🦋 butterfly","🐜 ant","🪰 fly","🕷️ spider!","🐌 snail!","🪱 worm!","🐦 bird!","🐸 frog!"]),
     rij("From egg to butterfly.",["🥚 egg","🐛 caterpillar","🟤 pupa","🦋 butterfly"],{n:4,r:1}),
     mem([["🐝","🌸"],["🐦","🪱"],["🐇","🥕"],["🐿️","🌰"],["🐈","🐁"],["🐸","🪰"]],{q:"Who eats what? Find the pairs."}),
     sort("Plant or animal?","🌱 plant","🐾 animal",["🌳 tree","🌸 flower","🌻 sunflower","🌵 cactus","🌿 fern","🐝 bee!","🐦 bird!","🐌 snail!","🐸 frog!","🦔 hedgehog!"]),
     rij("All year round.",["🌷 spring","☀️ summer","🍂 autumn","⛄ winter"],{n:4,r:1}),
     vang("Catch everything that can fly!",["🐝 bee","🦋 butterfly","🐦 bird","🪰 fly"],["🐌 snail","🪱 worm","🦔 hedgehog","🐸 frog"])]},
x5:{_:[rij("The food chain: who is eaten by whom?",["🍃 leaf","🐛 caterpillar","🐦 blue tit","🦅 sparrowhawk"],{n:4,r:1}),
     sort("Does it have a backbone?","🦴 yes","🐌 no",["🐦 bird","🐸 frog","🐟 fish","🦔 hedgehog","🐈 cat","🐝 bee!","🐌 snail!","🪱 worm!","🕷️ spider!","🦋 butterfly!"]),
     mem([["🐸 frog","amphibian"],["🐦 blackbird","bird"],["🐝 bee","insect"],["🦔 hedgehog","mammal"],["🐟 perch","fish"],["🕷️ spider","arachnid"]],{q:"Find the animal and its group."}),
     sort("Does it rot quickly, or does it stay for years?","🍂 rots quickly","🥫 stays for years",["🍎 apple core","🍂 leaf","🍌 peel","📰 newspaper","🥤 plastic cup!","🥫 can!","🍾 glass!","🧃 juice box!"]),
     rij("The water cycle.",["🌊 sea","☁️ cloud","🌧️ rain","🏞️ river"],{n:4,r:1}),
     vang("Catch all the pollinators!",["🐝 bee","🦋 butterfly","🐝 bumblebee","🪰 hoverfly"],["🕷️ spider","🐌 snail","🪱 worm","🦔 hedgehog"])]}
};

/* ================= LITERACY – The Letter Thief (English literacy) ================= */
var OPPM=mem([["☀️ day","🌙 night"],["🔥 hot","🧊 cold"],["🐘 big","🐁 small"],["😀 happy","😢 sad"],["🚀 fast","🐌 slow"],["⬆️ up","⬇️ down"]],{q:"Find the opposite."});
var PLURAL=kies([["One tree, two…","trees*","treeses","tree"],["One box, two…","boxes*","boxs","boxen"],["One child, two…","children*","childs","childes"],["One mouse, two…","mice*","mouses","mices"],["One foot, two…","feet*","foots","feets"],["One baby, two…","babies*","babys","babyes"]]);
var tl={
open:"The Letter Thief has stolen letters! At every spot you win one back. Will you join in?",
reveal:"You did it! The Letter Thief gives all the letters back. You are real word detectives!",
st:{
bord:{d:"Find a sign with letters. Point at a letter you know.",k:[vang("Catch all the letters!",["a","k","s","m","o"],["1","5","⭐","🐱","3"]),LETTERS],3:[BUILD3,vang("Catch the words with ee!",["tree","bee","feet","green","sleep"],["cat","sun","dog","hat","pig"])]},
klap:{d:"Clap your name in parts. How many claps?",k:[CLAP,sort("One clap or more claps?","👏 one clap","👏👏 more",["🐟 fish","🌳 tree","🐈 cat","🚌 bus","🧦 sock","🐘 elephant!","🍌 banana!","🐊 crocodile!","🦋 butterfly!","🍅 tomato!"])]},
rijm:{d:"Think of a word that rhymes with tree.",k:[RHYMEK,RHYMEM]},
samen:{d:"Stick two words together: foot and ball!",k:[kies([["Foot and ball. Together that is…","⚽ football*","🚲 bike","🍎 apple"],["Tooth and brush. Together that is…","🪥 toothbrush*","🧼 soap","🧦 sock"],["Sun and flower. Together that is…","🌻 sunflower*","🌷 tulip","🌳 tree"],["Snow and man. Together that is…","⛄ snowman*","🧸 teddy","☂️ umbrella"],["Rain and bow. Together that is…","🌈 rainbow*","☁️ cloud","☀️ sun"]]),mem([["🧦","👟"],["🔑","🚪"],["☔","🌧️"],["🪥","🦷"],["✏️","📄"],["🥄","🥣"]],{q:"What goes together?"})]},
tegen:{d:"Act it out: big and small. High and low!",k:[kies([["What is big?","🐘 elephant*","🐁 mouse"],["What is hot?","☀️ sun*","⛄ snowman"],["What is fast?","🚀 rocket*","🐌 snail"],["What is heavy?","🪨 rock*","🪶 feather"],["What is wet?","🌧️ rain*","🏜️ desert"],["What is high?","🏔️ mountain*","🕳️ hole"]]),OPPM]},
soort:{d:"Copy what you see: jump, wave, clap!",k:[kies([["Who is running?","🏃 running*","😴 sleeping","🏊 swimming"],["Who is swimming?","🏊 swimming*","🚴 cycling","💃 dancing"],["Who is cycling?","🚴 cycling*","🏃 running","😴 sleeping"],["Who is dancing?","💃 dancing*","🏊 swimming","🚴 cycling"],["Who is sleeping?","😴 sleeping*","💃 dancing","🏃 running"]]),sort("Animal or thing?","🐾 animal","📦 thing",["🐈 cat","🐕 dog","🐟 fish","🐦 bird","🐄 cow","🪑 chair!","🚗 car!","📕 book!","⚽ ball!","🥄 spoon!"])],3:[sort("Can you do it? Or is it a thing?","🏃 do","📦 thing",["run","walk","eat","sleep","read","chair!","book!","ball!","bag!","coat!"]),BUILD3]},
spel:{d:"Write a letter in the air with your finger.",k:[kies([["Which one is the same? a","a*","o","e"],["Which one is the same? b","b*","d","p"],["Which one is the same? m","m*","n","w"],["Which one is the same? s","s*","z","c"],["Which one is the same? k","k*","h","t"]]),mem([["a"],["k"],["s"],["m"],["o"],["r"]],{q:"Find two letters that are the same."})],3:[BUILD3,SPELL3]},
abc:{d:"Sing the ABC song together!",k:[rij("What comes first in the ABC?",["a","b","c","d","e","f"],{n:3}),vang("Catch a, b and c!",["a","b","c"],["x","s","m","o","k"])],3:[rij("Put the letters in ABC order.",["a","b","c","d","e","f","g","h","i","j","k","l","m"],{loose:1}),kies([["Which letter comes after b?","c*","a","e"],["Which letter comes after e?","f*","d","h"],["Which letter comes before d?","c*","e","b"],["Which letter comes after k?","l*","j","m"],["Which letter comes before b?","a*","c","d"]])]},
teken:{d:"Shout happily: hooray! And ask: who are you?",k:[kies([["Who is happy?","😀*","😢","😠"],["Who is angry?","😠*","😀","😴"],["Who is sad?","😢*","😀","😮"],["Who is surprised?","😮*","😴","😀"],["Who is tired?","😴*","😠","😀"]]),pat(["❗","❓","⭐"])],3:[kies([["What goes at the end? What is your name","?*","!","."],["What goes at the end? Look out","!*","?",","],["What goes at the end? I walk to school","full stop .*","?","!"],["What goes at the end? Where is the cat","?*",".","!"],["What goes at the end? Hooray, it is my birthday","!*","?",","]]),SPELL3]},
zin:{d:"Make a sentence together about what you see.",k:[kies([["The cat drinks…","🥛 milk*","🪨 a stone","👟 a shoe"],["I sleep in my…","🛏️ bed*","🚗 car","🍽️ plate"],["The bird sits in the…","🌳 tree*","🥣 soup","🧦 sock"],["I eat an…","🍎 apple*","🪑 chair","📕 book"],["It is raining. I take my…","☂️ umbrella*","🕶️ sunglasses","🍦 ice cream"]]),rij("Put the story in order.",["🥚","🐣","🐥","🐔"],{n:4,r:1})],3:[rij("Make the sentence. Tap the words in order.",["I","see","a","red","ball"],{n:5,r:1}),rij("Make the sentence. Tap the words in order.",["the","cat","sat","on","a","mat"],{n:6,r:1})]},
verklein:{d:"One hand. Two hands. Lots of hands!",k:[sort("One or lots?","1️⃣ one","➕ lots",["🍎","🐕","⭐","🚗","🌳","🍎🍎🍎!","🐕🐕!","⭐⭐⭐!","🚗🚗!","🌳🌳🌳!"]),mem([["🐔","🐥"],["🐕","🐶"],["🐈","🐱"],["🐖","🐷"],["🐄","🐮"],["🐇","🐰"]],{q:"Find the mummy and the baby."})],3:[PLURAL,BUILD3]},
spreek:{d:"Look angry. Look happy. Look surprised!",k:[kies([["He gets a present. How does he feel?","😀 happy*","😢 sad","😠 angry"],["His ice cream falls. How does he feel?","😢 sad*","😀 happy","😴 tired"],["Someone takes his ball. How does he feel?","😠 angry*","😀 happy","😴 tired"],["It is very late. How does he feel?","😴 tired*","😠 angry","😀 happy"],["Boo! Someone makes him jump.","😮 surprised*","😴 tired","😀 happy"]]),OPPM]},
leen:{d:"Say hello in another language!",k:[kies([["Which one is an animal?","🐕*","🚗","🍎"],["What can you eat?","🍌*","👟","🔑"],["What can you ride in?","🚗*","🐟","🌳"],["What goes on your foot?","👟*","🧢","🧤"],["What can you draw with?","✏️*","🥄","🔑"]]),sort("Food or toy?","🍎 food","🧸 toy",["🍌 banana","🍞 bread","🧀 cheese","🥕 carrot","🍇 grapes","⚽ ball!","🪁 kite!","🧩 puzzle!","🚂 train!","🪀 yo-yo!"])]},
brief:{d:"Draw a letter in the air with your finger. Who is it for?",k:[rij("The letter goes on a journey.",["✏️ write","✉️ envelope","📮 postbox","🏠 delivered"],{n:4,r:1}),vang("Catch all the letters!",["✉️","📮","💌"],["⚽","🍎","🧦","🔑"])]}
},
x4:{abc:ABC,verklein:PLURAL,soort:VERBS,tegen:mem([["big","small"],["high","low"],["fat","thin"],["wet","dry"],["early","late"],["open","closed"]],{q:"Find the opposite."}),zin:rij("Make the sentence. Tap the words in order.",["the","dog","runs","through","our","park"],{n:6,r:1}),rijm:mem([["tree","bee"],["house","mouse"],["cat","hat"],["night","light"],["train","rain"],["boat","coat"]],{q:"Find two words that rhyme."}),
  _:[bouw(["🌳 tree","🐟 fish","🏠 house","🚲 bike","🍞 bread","🪑 chair","🚪 door","🐁 mouse","🐍 snake","☁️ cloud"]),VERBS,AAN,ABC,sort("sh or ch?","sh","ch",["🐑 __eep","🚢 __ip","🐚 __ell","👟 __oe","🦈 __ark","🧀 __eese!","🪑 __air!","🍒 __erry!","🐔 __icken!","⛪ __urch!"])]},
x5:{abc:rij("Put them in ABC order. Look at the second letter!",["bag","bed","bike","boat","bread","bus"],{loose:1}),
  _:[sort("Noun or verb? A thing or something you do?","📦 noun","🏃 verb",["table","garden","school","window","friend","jump!","write!","build!","dream!","carry!"]),
     kies([["He … a book every week.","reads*","read","readed"],["Yesterday we … to school.","walked*","walk","walks"],["They … playing outside now.","are*","is","am"],["She … an apple yesterday.","ate*","eated","eat"],["I … my bike last week.","rode*","rided","ride"],["The dog … very fast.","runs*","run","runned"]]),
     vang("Catch all the adjectives: they tell you what something is like!",["big","red","soft","tiny","old","happy"],["run","table","bike","eat","tree","swims"]),
     mem([["happy","glad"],["angry","cross"],["fast","quick"],["pretty","lovely"],["scared","afraid"],["tired","sleepy"]],{q:"Find words that mean the same."}),PLURAL,
     sort("their or there?","their","there",["__ dog is big","__ house is old","I like __ cat","__ names are long","Put it over __!","__ is a bird!","Look over __!","Is anyone __?!"])]}
};

/* ================= HISTORY – The Time Travellers ================= */
var tr={
open:"The clock is gone! Now time is all mixed up. Will you travel back in time with us?",
reveal:"Tick, tock! The clock is back and time is right again. You are real time travellers!",
st:{
jagers:{d:"Creep through the grass like a hunter!",k:[kies([["Where did people live very long ago?","⛺ hut*","🏢 tower block","🏰 castle"],["How did they make fire?","🪨 stones*","💡 lamp","📱 phone"],["What did the hunters eat?","🐟 fish*","🍕 pizza","🍦 ice cream"],["Which animal lived back then?","🦣 mammoth*","🐈 cat","🐩 poodle"]]),LONGAGO]},
romeinen:{d:"March like a Roman soldier: left, right!",k:[kies([["What did a Roman soldier carry?","🛡️ shield*","🎒 rucksack","🧢 cap"],["What did the Romans ride?","🐎 horse*","🚲 bike","🚗 car"],["What did the Romans build?","🛣️ roads*","✈️ planes","🚀 rockets"],["What did a soldier wear on his head?","⛑️ helmet*","👑 crown","🎩 top hat"]]),tel("🏛️","temples",5)]},
ridders:{d:"Bow to the king like a knight!",k:[kies([["Where does a knight live?","🏰 castle*","⛺ tent","🏢 tower block"],["What does the king wear?","👑 crown*","🧢 cap","⛑️ helmet"],["What does a knight ride?","🐎 horse*","🚲 bike","🛴 scooter"],["What does a knight carry?","🛡️ shield*","📱 phone","🎒 rucksack"]]),mem([["🏰 castle"],["⚔️ swords"],["🛡️ shield"],["👑 crown"],["🐎 horse"],["🐉 dragon"]])]},
steden:{d:"Shout like a market trader: fresh apples!",k:[sort("Can you buy it at the market?","🧺 at the market","🚫 no",["🍎 apple","🧀 cheese","🐟 fish","🍞 bread","🥕 carrot","🚗 car!","📺 TV!","🏠 house!","🚀 rocket!","🌙 moon!"]),tel("🏠","houses",6)]},
ontdekkers:{d:"Look through your telescope. Land ahoy!",k:[kies([["How did explorers travel?","⛵ sailing ship*","✈️ plane","🚗 car"],["What helps you find the way?","🧭 compass*","🥄 spoon","🧦 sock"],["Which one is a map?","🗺️ map*","📕 book","📺 TV"],["What pushes a sailing ship along?","💨 wind*","🔥 fire","🧱 brick"]]),rij("The explorer's journey.",["🏠 home","⛵ ship","🌊 sea","🏝️ island"],{n:4,r:1})]},
regenten:{d:"Turn your arms like a windmill!",k:[tel("⛵","ships",5),pat(["⛵","🌷","🧀"])]},
pruiken:{d:"Walk very poshly, nose in the air!",k:[kies([["What did posh people wear on their heads?","🎩 hat*","⛑️ helmet","🎧 headphones"],["What did they write with?","🪶 feather*","⌨️ keyboard","📱 phone"],["What gave light at home?","🕯️ candle*","💡 lamp","🔦 torch"],["How did they travel?","🐎 horse*","🚆 train","✈️ plane"]]),sort("From long ago or from now?","🕯️ long ago","💡 now",["🕯️ candle","🪶 quill","🐎 horse","⛵ sailing ship","👑 crown","💡 lamp!","⌨️ keyboard!","🚆 train!","✈️ plane!","📱 phone!"])]},
stoom:{d:"Be a steam train: choo-choo!",k:[vang("Catch all the trains!",["🚂","🚃","🚆"],["🐎","⛵","🚗","✈️"]),rij("From slow to fast.",["🚶 walking","🐎 horse","🚂 train","✈️ plane","🚀 rocket"],{loose:1})]},
oorlogen:{d:"Shake hands with each other. Peace!",k:[kies([["🕊️ What does the dove mean?","🤝 peace*","😠 fighting","😴 sleeping"],["What do you do after an argument?","🤝 make up*","😠 stay angry","🏃 run away"],["How do you help someone who is sad?","🤗 comfort them*","😂 laugh at them","🙈 look away"],["What is playing together?","🤝 sharing*","😠 grabbing","🙈 looking away"]],{lab:true}),mem([["🕊️ dove"],["🤝 hands"],["❤️ heart"],["🌍 world"],["🌷 tulip"],["🎈 balloon"]])]},
tv:{d:"Pretend you are on TV. Wave at the camera!",k:[sort("From grandma and grandpa, or from now?","📻 long ago","📱 now",["📻 radio","☎️ dial phone","📼 video tape","📠 fax","🎞️ film reel","📱 mobile!","💻 laptop!","🎮 games console!","🎧 headphones!","⌚ smartwatch!"]),rij("From old to new.",["📻 radio","📺 TV","💻 computer","📱 mobile"],{n:4,r:1})]},
nu:{d:"What is your favourite toy? Tell each other.",k:[kies([["What do you use to make a call?","📱 phone*","📕 book","🥄 spoon"],["How do you get to school?","🚲 bike*","🚀 rocket","⛵ sailing boat"],["Where do you watch videos?","📺 screen*","📕 book","🪨 stone"],["Which one is from now?","💻 laptop*","🏹 bow and arrow","🛡️ shield"]]),mem([["📱 phone"],["🚲 bike"],["💻 laptop"],["🎮 games console"],["🚗 car"],["✈️ plane"]])]},
toekomst:{d:"Walk like a robot!",k:[vang("Catch all the robots and rockets!",["🤖","🚀","🛸"],["🐎","🏰","⛵","🕯️"]),pat(["🤖","🚀","⭐"])]}
},
x4:{_:[rij("From long ago to now.",["🏹 hunters","🏛️ Romans","🏰 knights","⛵ explorers","🚂 steam train","📺 television","📱 now"],{loose:1}),LONGAGO,
     mem([["🏰 castle","⚔️ knight"],["⛵ ship","🧭 compass"],["🚂 train","💨 steam"],["🏛️ temple","🛡️ Roman"],["🏹 bow","🦣 mammoth"],["📺 TV","📻 radio"]],{q:"What goes together?"}),
     rij("From slow to fast.",["🚶 walking","🐎 horse","🚂 train","✈️ plane","🚀 rocket"],{n:5,r:1}),
     kies([["What gave light before there were lamps?","🕯️ candle*","💡 lamp","📱 phone"],["What did people write with before pens?","🪶 quill*","⌨️ keyboard","🖊️ biro"],["How did people travel before cars?","🐎 horse*","🚗 car","✈️ plane"],["Where did a knight live?","🏰 castle*","🏢 tower block","⛺ tent"],["What showed the way at sea?","🧭 compass*","📱 phone","🔦 torch"]])]},
x5:{_:[rij("Put the eras in order: the oldest first.",["hunters and farmers","Greeks and Romans","monks and knights","cities and states","explorers and reformers","regents and monarchs","wigs and revolutions","citizens and steam engines","world wars","television and computers"],{loose:1}),
     mem([["🏹","hunters and farmers"],["🏛️","Greeks and Romans"],["🏰","monks and knights"],["🧭","explorers"],["🚂","steam engines"],["📺","television"]],{q:"Find the era that goes with the picture."}),
     rij("Put the years in order.",["50 BC","800","1300","1600","1800","1945","2000"],{loose:1}),
     sort("Before or after the year 1500?","⬅️ before 1500","➡️ after 1500",["🏰 knights","🏛️ Romans","🏹 hunters","⚔️ Charlemagne","⛪ monasteries","🚂 steam train!","📺 television!","🎨 Rembrandt!","💡 light bulb!","✈️ aeroplane!"]),
     vang("Catch the inventions from after 1900!",["📺 TV","💻 computer","📱 mobile","🚀 rocket","✈️ plane"],["🏹 bow","⛵ sailing ship","🕯️ candle","🛡️ shield","🪶 quill"])]}
};

/* ================= MIXED – The Missing School Clock ================= */
var CLOCKP=[klok(60),pat(["🕐","⭐","🌙"])];
var kl={
open:"The school clock is gone! At every spot you find a letter or a number. Will you help search?",
reveal:"Ding, dong! The clock is back in the hall. Well done, detectives!",
st:{
kijk:{d:"Look around you carefully. Count something you can see!",k:[tel("🪟","windows",5),meer("🏠",5),pat(["💡","🌳","🏠"]),rijN(1,6),klok(60),SHAPE],3:[tel("🪟","windows",15,{grp:5}),som("plus",{max:10}),klok(60),rijN(1,20),som("dubbel",{max:5}),ROUND]},
taal:{d:"Look for letters around you. Point at one!",k:[LETTERS,RHYMEK,CLAP,RHYMEM,BEGIN],3:[BUILD3,SPELL3,RHYMEM,CLAP]},
verkeer:{d:"Stand still at the kerb. Look left, right and left again.",k:[TRAFFIC,ONROAD,vang("Catch all the bikes!",["🚲"],["🚗","🚌","🛴","🚚"]),pat(["🔴","🟡","🟢"]),mem([["🚗 car"],["🚲 bike"],["🚌 bus"],["🚓 police"],["🚑 ambulance"],["🚒 fire engine"]])]},
plek:{d:"Look carefully at this place. What can you see?",k:[ALIVE,tel("🌳","trees",5),HOT,klok(60),SMALL,mem([["🌳 tree"],["🏠 house"],["🚲 bike"],["🐦 bird"],["⛪ church"],["🚌 bus"]])]},
foto:{d:"Make a clock together with your arms!",k:CLOCKP}
},
pool:{k:CLOCKP,"3":CLOCKP},
x4:{_:[som("plus",{max:20}),klok(15,{pick:false}),AAN,ONROAD,EVEN,som("tafel",{of:[2,5,10]}),VERBS]},
x5:{_:[som("tafel",{of:[3,4,6,7,8]}),klok(5,{pick:false}),PLURAL,som("deel",{of:[2,3,4,5]}),ABC]}
};

/* ================= FLUENCY – The Sum Sprint (ages 4–6 and 6–7 only; older levels keep the three rounds) ================= */
var BONDS10=mem([["1","9"],["2","8"],["3","7"],["4","6"],["5","5"],["0","10"]],{q:"Find two numbers that make ten together."});
var vm={
open:"Mr Tik's bike is locked! He has lost the code. At every spot you win one number.",
reveal:"Click! The lock is open. Mr Tik can ride his bike again. Thank you!",
st:{
splits:{d:"Hold up ten fingers together!",k:[tel("🟡","circles",5),meer("🟡",5)],3:[som("splits",{of:[5,10]}),BONDS10]},
dubbel:{d:"Jump twice. And twice again!",k:[kies([["Where do you see two the same?","🍎🍎*","🍎🍌","🍌🍐"],["Where do you see two the same?","🐶🐶*","🐶🐱","🐱🐭"],["Where do you see two the same?","⭐⭐*","⭐🌙","🌙☀️"],["Where do you see two the same?","🚗🚗*","🚗🚲","🚲🚌"]]),tel("👟","shoes",6,{grp:2})],3:[som("dubbel",{max:5}),som("helft",{max:5})]},
tien:{d:"Count to ten together and clap at every number.",k:[tel("⭐","stars",10,{grp:5}),rijN(1,10)],3:[som("plus",{max:10}),rijN(1,20)]},
min:{d:"Take one step back. And one more!",k:[tel("🎈","balloons",5),meer("🎈",6,{less:true})],3:[som("min",{max:10}),som("voor",{max:19})]},
sprong:{d:"Jump like a frog and count: two, four, six!",k:[pat(["🐸","🍃","💧"]),rijN(1,6)],3:[som("sprong",{of:2,max:8}),tel("🐸","frogs",20,{grp:2})]},
tafela:{d:"Give each other a high five. How many hands together?",k:[tel("✋","hands",5),tel("👟","shoes",6,{grp:2})],3:[som("sprong",{of:[2,5,10],max:6}),som("dubbel",{max:10})]},
tafelb:{d:"Jump three times and count out loud!",k:[tel("🍒","cherries",6),pat(["🍒","🍋","🍇"])],3:[som("sprong",{of:[2,5],max:8}),som("dubbel",{max:10})]},
deel:{d:"Share fairly: everyone gets the same!",k:[meer("🍕",6,{less:2}),tel("🍕","slices",6)],3:[som("helft",{max:10}),som("min",{max:10})]},
nul:{d:"Count down from ten to zero. And then: blast off!",k:[rijN(1,5,{desc:true}),tel("🚀","rockets",5)],3:[rijN(0,10,{desc:true,n:5}),rij("Count in tens.",["10","20","30","40","50","60","70","80","90","100"],{n:4})]},
weet:{d:"Throw a pretend dice in the air. What did you throw?",k:[mem(DICE,{q:"Find the number and the dots that match."}),kies([["Where do you see four?","⚃*","⚁","⚄"],["Where do you see two?","⚁*","⚂","⚅"],["Where do you see five?","⚄*","⚃","⚀"],["Where do you see three?","⚂*","⚁","⚅"],["Where do you see six?","⚅*","⚃","⚄"]])],3:[mem([["5 + 5","10"],["2 + 2","4"],["3 + 3","6"],["4 + 4","8"],["1 + 1","2"],["10 + 10","20"]],{q:"Find the sum and its answer."}),som("mix",{mix:[{t:"plus",max:10},{t:"dubbel",max:5}]})]},
woord:{d:"Say your name. Which sound does it start with?",k:[BEGIN,RHYMEM],3:[bouw(["🐱 cat","🐶 dog","☀️ sun","🐷 pig","🦊 fox","🐟 fish","🌙 moon","🐝 bee"]),SPELL3]},
buur:{d:"Stand in a row. Who is next to you?",k:[som("na",{max:5,r:3}),rijN(1,8)],3:[som("na",{max:19}),som("voor",{max:19})]},
mix:{d:"Do five jumps and count out loud!",k:[tel(["🍎","⭐","🐞"],"things",8,{grp:5}),meer("🍓",7,{less:2})],3:[som("mix",{mix:[{t:"plus",max:10},{t:"min",max:10},{t:"dubbel",max:5}]}),BONDS10]}
}};

MW.SpeelData.en={rk:rk,nt:nt,tl:tl,tr:tr,kl:kl,vm:vm};
})();
