/* Operation Christmas Eve – English texts and trials. MiniMystery, ages 6–10, Christmas. Successor to Operation Sinterklaas Eve, same set-up.
   Twinkle the Elf is Santa's present elf. Her snow globe shows where the presents are, but Dash the reindeer sneezed and all the snow
   stars fell out. A snow star waits at every place (outdoors in the neighbourhood or indoors around the house); you earn it with an
   elf trial. The last clue comes from the parents (the Head Elf button): where the real presents are.
   Two levels: 0 = Little Elf (6–7, read aloud, multiple choice), 1 = Super Elf (8–10, trickier, sometimes typing).
   Keep in step with data-nl.js: same keys, same array lengths, same order (the seed picks by index). */
window.KA_DATA=(function(){
var T={
  today:"Start Operation Christmas Eve",extra:"Another case",pro:"🎟 Party Pass",voice:"Read aloud",voiceOn:"Twinkle reads everything aloud",voiceOff:"Reading aloud is off",
  start:"Do the elf trial",next:"Next ▸",back:"Back",close:"Close",cancel:"Cancel",ok:"Check ▸",listen:"Read aloud",
  loc:"Where are you? The phone will ask for your location.",pois:"Twinkle is looking for places nearby where the snow stars landed…",nomap:"The map service is busy. We'll play on a drawn map.",
  noGps:"This phone has no GPS.",denied:"Location is switched off. Turn it on in the settings, or play without a map.",
  corner:"Corner",task:"Snow star {i} of {n}",clue:"Snow star {n} of {t} found",
  near:"Next snow star in {d} m",warm:"Warm! {d} m to go",hot:"Hot! It must be here",radarAll:"All snow stars found! Fill the snow globe.",
  here:"A snow star is here",look:"Pick up the snow star",walk:"Walk there",gps:"We're really here (GPS is unsure)",
  notebook:"The snow globe",nbZ:"Snow stars found",nbNone:"No snow star yet. Walk to the first place.",
  menu:"Menu",mBack:"Back to the case",mHome:"Pause, continue later",mWipe:"Delete this case",mParent:"🎄 Head Elf (grown-ups)",mSkip:"Grown-up: skip this trial",saved:"Saved. You can continue later.",
  wipe:"Delete",wipeY:"Delete this case",wipeAll:"Delete everything (archive too)",wipeQ:"Delete this case?",wipeT:"The progress of this case will be gone. The parents' hiding places stay.",allQ:"Delete everything?",allT:"Case, archive and settings will be deleted. The Head Elf settings too.",allY:"Yes, delete everything",wiped:"Deleted",
  dH:"Enter a case code",dT:"With a case code, several phones play the same case: the same places, the same trials. Handy with two groups.",dGo:"Load case",dBad:"We don't know that code. Codes start with KA.",
  demoCase:"Practice round · drawn town",demoTip:"Tap a place on the map: you'll walk there by yourselves.",
  howH:"How does it work?",
  won:"Done it",dipBtn:"Elf Detective diploma (A4)",dipH:"Elf Detective diploma",dipNote:"Print or save. Print one for every child.",home:"Back to the start",dl:"Save",shareBtn:"Share",copied:"Copied",
  shareTxt:"We filled Twinkle the Elf's snow globe and found the presents! Case {c} · {s} · {m} min. ",
  missed1:"No hints: three stars.",
  wrong:"Not yet. Talk it over again.",wrongHint:"Not yet. Take the hint, or try again.",hintBtn:"💡 Hint from Twinkle",hintUsed:"Hint used",
  countGo:"Done ▸",photoGo:"📷 Take the photo",photoAgain:"Once more",photoOk:"That's the one! ▸",photoKeep:"The photo stays on this phone.",photoSkip:"No camera? Show it to the grown-up and carry on",
  pieceGet:"A snow star for the snow globe!",pepGet:"+{n} Christmas cookies",
  again:"▶ Once more",go:"▶ Start",ready:"Ready? Here we go.",
  finH:"Fill the snow globe",finNot:"Find all the snow stars first. {n} to go.",
  finT:"Tap each snow star: it flies into the snow globe.",finGo:"Time to shake! ▸",
  shakeH:"Make it snow!",shakeT:"Shake the phone, or all swipe and tap on the snow globe together!",shakeOk:"It's snowing! ❄️",shakeSkip:"Shaking not working? Tap here",
  letH:"The snow globe works again",
  trH:"The snow globe shows",trRub:"The glass is frozen. Rub it clean with your finger!",trFound:"Found it! 🎉",trMore:"The snow globe shows something else…",trHelp:"We can't find it",trExact:"Twinkle whispers: {w}",
  prH:"Head Elf",prLead:"For the parents. Fill this in while the children aren't looking. The snow globe only shows it once the children have every snow star.",
  prPinNew:"Choose a 4-digit elf code so the children can't get in here.",prPinAsk:"Elf code",prPinBad:"That code isn't right.",prPinSet:"Save code ▸",prPinGo:"Open ▸",prPinForgot:"Forgot the code? Delete everything (Delete button on the start screen) and start again.",
  prSpots:"The hiding places",prSpotsT:"One place for all the presents, or a place for each child. The snow globe shows them one by one.",
  prWhat:"What's there?",prWhatP:"e.g. the presents for Noor and Sam",prHint:"Clue (can be a riddle)",prHintP:"e.g. Where it's always warm and the socks get dry…",prWhere:"Exact place (only if they can't find it)",prWhereP:"e.g. in the laundry basket in the attic",prPhoto:"📷 Photo of the place (optional): the children rub it clear",prPhotoOk:"Photo added ✓",prDel:"Remove",prAdd:"+ Another hiding place",
  prSave:"Save",prSaved:"Saved.",prEmpty:"No hiding place filled in yet. Then the snow globe points to the Christmas tree at the end. You can change it any time, even during the game.",
  prAns:"Answers for this case",prAnsT:"For the grown-up only: the trials in this case and what the answer is.",prChange:"Change elf code",
  prBtn:"🎄 Head Elf (for the grown-ups)",prBtnOk:"🎄 Head Elf · set ✓",
  teamBtn:"Team colour",teamH:"Team colour",teamT:"Playing with more than one group? Give every phone the same case code and its own colour. At the end each group gets a result code and you can see the team standings.",teamNone:"None",
  lvl:["Little Elf","Super Elf"],lvlAge:["ages 6–7","ages 8–10"],
  nw:{6:"six",8:"eight",10:"ten"},
  cine:["Christmas Eve. High above your neighbourhood flies Santa's sleigh.","ATISHOO! Dash the reindeer has to sneeze. The whole sleigh shakes!","There they go: the snow stars fall out of Twinkle the Elf's snow globe.","They drift down everywhere. Elf Detectives, will you help to find them?"],
  kv:{fp:["Bakery","Postbox","Snowman","Sledging hill","Bridge","Reindeer stable","Church","Christmas tree","Ice rink","Doughnut stall","Fairy-light lane","Bench"],
    all:"All snow stars found! Fill the snow globe.",near:"Snow star in {d} m",cold:"Cold… try another way",cool:"Lukewarm. Getting closer",warm:"Warm! Well done!",hot:"HOT! Look around you!",here:"The snow star is here!",first:"Off you go, the compass shows the way",noDir:"Walk a little, then the compass knows the direction",
    map:"Street map",kids:"Story map",mapTip:"The real street map. Tap Story map for the children's drawing.",goDemo:"On the way to: {p}…",inSteps:"{n} steps to go",inH:"Indoors: walking on the spot",inT:"You're walking on the story map. Walk on the spot (or around the room) with the phone in your hand; every step counts. If that doesn't work, the steps will walk by themselves.",inSensor:"Count real steps",inTempo:"Steps walk by themselves",inNoSensor:"No motion sensor found. The steps will now walk by themselves.",
    mNoMap:"Continue without map (same case)",switched:"Continuing without a map. Same case, same trials.",virtOut:"No street map of the area found. You walk on the story map: the arrow and warm/cold show the way.",
    noMapQ:"No location today?",noMapT:"The phone isn't sharing a location. You can play the same case without a map: the snow stars come one after another and you walk to a new place yourselves.",noMapGo:"Continue without map"}
};
var X={hint:"Hint",of:"{i} of {n}",flipped:"{i} of {n} back",allIn:"All the snow stars are in!",phWord:"word",phRhyme:"rhyming word",noteLine:"{i} of {n} snow stars · 🍪 {p} Christmas cookies",
  aWord:"the word: ",aPhoto:"photo of ",aKijk1:" → that number plus 3",aKijk0:" → odd or even",aNeed:"at least {n} in {s} seconds",aDak:"tap {n} times right above the chimney",aRitme:"tap the bells back, {n} rounds",aSort0:"tap from small to large",aSort1:"from the lowest to the highest number",aMemory:"find {n} pairs",aSchaduw:"the right name for the shadow, {n} times",aBoom:"in the empty places: ",
  ans:{tel:"the number of presents that fall (shown on screen after counting)",verschil:"the bauble that is different (the stripe or the number of dots)",gym:"jumping until the time is up",ster:"mirror the left side onto the right",koor:"singing together until the snow is off the roof",pop:"dropping the snowballs on top of each other"},
  cols:["Red","Gold","Blue","White","Purple"],teams:["Blue","Red","Yellow","Green","Purple","Orange"],
  pieces:"{n} snow stars",mIn:"Indoors, around the house",mStep:"Indoors, on the spot",mSofa:"On the sofa",mStreet:"Outdoors without map",mMap:"Outdoors with map",
  warnPar:"<b>For the grown-ups:</b> tap Head Elf first, while the children aren't looking. You can also do it later, from the menu.",
  goRoom:"Walk together to {r}. ",goOut:"Walk together to a new place nearby, for example a corner, a lamp post or a bench. ",pieceThere:"Snow star {i} is there. It comes with an elf trial: {t}.",
  turn:"Tapping now:",
  telGo:"Count along…",telQ:"How many presents were there?",vangGo:"Catch the presents, not the snowballs!",vangOk:"Well done! {n} presents.",vangNo:"Not enough yet: {n} of the {m}.",
  dakGo:"Tap when the sleigh is above the chimney · 0 of {n}",dakHit:"Got it! {i} of {n}",dakMiss:"Missed! The sleigh flies on. {i} of {n}",dakNo:"Just off. Wait until the sleigh is right above the light.",
  listen:"Listen…",round:"Round {i} of {n}: listen…",yourTurn:"Your turn! Tap it back.",exact:"Exactly right!",good:"Well done!",ritmeNo:"Oops, that was a different bell. Listen again.",
  sort0:"Tap the smallest present",sort1:"Tap the present with the lowest number",sortOk:"Everything is in the sack!",sortNext:"Good! Now the next one.",sortNo:"It's not that one's turn yet. Start again.",
  typeNum:"Type a number",kijk0:"You counted {n}. Is that an even or an odd number?",kijk1:"You counted {n}. Twinkle hangs one bauble on each of them and keeps 3 more in her pocket. How many baubles does she need?",evenOdd:["Even","Odd"],other:"change",
  secs:"seconds",jumps:"jumps counted",gymGo:"Jump away! Count out loud.",gymTop:"Wow, {n} jumps! Real reindeer.",gymOk:"Great jumping: {n} counted. You may pull the sleigh!",gymNoSens:"Great jumping! You may pull the sleigh.",
  boomGo:"Which colour belongs in the empty place?",boomOk:"The tree is finished! ✨",boomNo:"That colour doesn't fit the pattern. Look at the row again.",
  sterGo:"{n} more squares on the right-hand side",sterOk:"The snow star is whole again! ❄️",sterNo:"That square doesn't belong. Look in the mirror.",
  sleeOk:"Great flying! {n} stars.",sleeNo:"Not enough yet: {n} of the {m}.",
  koorGo:"Sing away! The louder, the faster.",koorOk:"The snow is off the roof! 🎶",koorSkip:"Not working? Tap here once you've sung",koorMic:"The phone listens in with the microphone for a moment. Nothing is recorded or sent.",koorNoMic:"No microphone? Just sing: the snow will slide off by itself.",
  popGo:"Snowball {i} of {n}: tap when it hangs above the pile",popOk:"What a lovely snowman! ⛄",popNo:"It rolled off! Try again.",
  nicePhoto:"Lovely photo!",skipT:"Snow star {i} is then given without a trial (counts as a hint).",skipY:"Skip",onMap:"In the snow globe I can see: ",rubOk:"The glass is clean! Look closely…",
  streak:"{n} in a row without a mistake!",factH:"Did you know?",moveH:"Elf party!",hjHead:"🦌 Dash pokes his nose in!",
  hint1:"1 hint",hintsN:"{n} hints",noHints:"no hints",noHints2:"without hints",bonusN:"bonus {n}",bestN:"{n} in a row",teamDef:"The Elf Detectives",print:"Print",dipPic:"📷 Group photo on the diploma",dipPicOk:"📷 Different group photo",dipFile:"elf-detective-diploma",
  dTop:"MINIMYSTERY · OPERATION CHRISTMAS EVE",dTitle:"Elf Detective diploma",dIntro:"Santa hereby appoints as official Elf Detectives:",dTeam:"the Elf Detectives of this house",dL1:"They found all {n} of Twinkle the Elf's snow stars",dL2:"in {m} min · 🍪 {p} Christmas cookies · {h} · level {l}",dL3:"and made it snow again in the snow globe.",dSign1:"Santa",dSign2:"and Twinkle the Elf",dFoot:"minimystery.nl · case ",
  archH:"Solved cases",archRow:"{m} min · case {c} · tap to play the same case again",archNone:"No case solved on this phone yet.",title:"Operation Christmas Eve"};
var TYPES={kerk:"the church",hotel:"the hotel",bank:"the bank",apotheek:"the pharmacy",cafe:"the café",bieb:"the library",park:"the park",school:"the school",kunst:"the artwork",tank:"the petrol station",winkel:"the shop",halte:"the bus stop",post:"the postbox",bankje:"the bench",hoek:"the corner"};
var TWINKEL="Twinkle the Elf",KERSTMAN="Santa",FLITS="Dash the Reindeer";
/* indoors: the rooms where the snow stars are (the children walk there themselves) */
var ROOMS=[["kitchen","the kitchen","🍳"],["living room","the living room","🛋️"],["hall","the hall","🚪"],["stairs","the stairs","🪜"],["bedroom","a bedroom","🛏️"],["bathroom","the bathroom","🛁"],["front door","the front door","🏠"],["landing","the landing or the attic","🌙"],["shed","the shed or the store room","🧹"],["garden","the garden or the balcony (if you can)","🌲"]];
var OPEN={
  buiten:"Psst! Over here, behind the snowman. I'm Twinkle, Santa's present elf. The presents for this house are well hidden. Where? My snow globe shows that. But Dash had to sneeze, and all {N} snow stars fell out! They are scattered around the neighbourhood. Now the snow globe is dark. Will you help me, Elf Detectives? A snow star waits at every place. You get it after an elf trial. All the stars back in the globe: then we'll see where the presents are.",
  binnen:"Psst! Over here, behind the Christmas tree. I'm Twinkle, Santa's present elf. The presents for this house are well hidden. Where? My snow globe shows that. But Dash had to sneeze, and all {N} snow stars fell out! They are scattered around the house. Now the snow globe is dark. Will you help me, Elf Detectives? A snow star waits in every room. You get it after an elf trial. All the stars back in the globe: then we'll see where the presents are."
};
var CLIFF=["Well done, Elf Detectives! On to the next snow star.","Dash stamps his hooves with joy. On we go!","Santa is secretly watching, and he nods. Keep going!","Another star. The snow globe is starting to glow a little…","You are real elves. Keep it up!","I can hear the sleigh bells. Quick, on we go!","Christmas cookies for everyone! Well, later. First we search."];
var CLIFFLAST="That was the last snow star! Put them back in the snow globe: then we'll see where the presents are.";
var LETTER="Dear Elf Detectives, without you my snow globe would have stayed dark for ever. Now it is snowing again. Look closely: something is appearing…";
var KERSTTXT="Ho ho ho! What's that I hear? All the snow stars back? Then from now on you are official Elf Detectives. Thank you, and a very merry Christmas!";
/* search tasks (a photo in real life), one per seed */
var ZOEK=[["something RED, like Santa's hat","A coat, a ball, a bauble, a door…"],["something that SPARKLES or shines, like a bauble","A spoon, a lamp, tinsel, a zip…"],["a STAR","On the tree, on a card, on a jumper, in a book…"],["something GREEN, like the Christmas tree","A plant, a jumper, a leaf, a mug…"],["a LIGHT or a candle","A lamp, a candle, fairy lights, a lantern…"],["something SOFT and WHITE, like snow","A cushion, cotton wool, a cuddly toy, a scarf…"],["something ROUND, like a bauble","A ball, a plate, a clock, a satsuma…"]];
/* look and count: first really count, then a question using that number */
var KIJK={
  buiten:[["Count together how many WINDOWS you can see on the nearest house or building."],["Count the LAMP POSTS you can see from here."],["Count how many DOORS you can see from this spot."],["Count the places with CHRISTMAS LIGHTS or a Christmas tree that you can see from here. Zero is fine too!"]],
  binnen:[["Count together how many CHAIRS you can see here (stools count too). Zero is fine too!"],["Count how many DOORS you can see here (cupboard doors count too)."],["Count the LAMPS you can see here. A string of fairy lights counts as one."],["Count the CANDLES and tea lights you can see here. Zero is fine too!"]]};
/* quiz: The Big Christmas Book. The right answer always comes first; the game shuffles */
var BOEK=[[
  ["Which animal pulls Santa's sleigh?",["A reindeer","A horse","A polar bear"],0],
  ["What often sits at the top of the Christmas tree?",["A star","An umbrella","A shoe"],0],
  ["What colour is Santa's suit?",["Red","Purple","Yellow"],0],
  ["Where does Santa live, people say?",["At the North Pole","In Spain","On the moon"],0],
  ["What do you hang on the Christmas tree?",["Baubles","Wet socks","Pancakes"],0],
  ["Who helps Santa make the presents?",["The elves","The pirates","The fire brigade"],0],
  ["What does Santa shout?",["Ho ho ho!","Miaow!","Ta-da!"],0]
 ],[
  ["How many points does a snowflake have?",["Six","Four","Ten"],0],
  ["Which tree stays green in winter?",["The fir tree","The oak","The apple tree"],0],
  ["What is the date of Christmas Day?",["25 December","5 December","31 December"],0],
  ["What is the day after Christmas Day called in Britain?",["Boxing Day","Wrapping Day","Pudding Day"],0],
  ["What is special about female reindeer?",["They have antlers too","They can fly","They are blue"],0],
  ["Where is it summer at Christmas?",["In Australia","In Norway","In Canada"],0],
  ["What is the North Pole?",["Frozen sea","A high mountain","An island with trees"],0]
 ]];
/* rhymes (our own). c = choices on level 0; on level 1 you type the rhyming word */
var RIJM=[[
  ["High in the tree, shining far, sits a golden…","star",["star","ball","bell"]],
  ["The reindeer pulls the sleigh, hooray! The presents are all on their…","way",["way","roof","own"]],
  ["Outside the snow is falling slow, inside the fire is all a-…","glow",["glow","light","flame"]],
  ["The bauble on the tree is small, be careful not to let it…","fall",["fall","drop","roll"]],
  ["The little elf feels very cold, his woolly hat is green and…","gold",["gold","red","blue"]],
  ["Hot chocolate in my cup, I drink it all, I drink it…","up",["up","in","out"]]
 ],[
  ["The sleigh flies through the dark of night, the stars above are shining…","bright",["bright"]],
  ["The snowman has a carrot nose, but he has got no feet or…","toes",["toes"]],
  ["Mince pies are cooling on a tray, I'd like to eat one right…","away",["away"]],
  ["Dash the reindeer's in a hurry, a crunchy carrot stops his…","worry",["worry"]],
  ["The lights are twinkling on the tree, come and sit right here with…","me",["me"]],
  ["The elf ties ribbon, bow and string, what will Christmas morning…","bring",["bring"]]
 ]];
/* secret code: every letter is a little picture */
var SYM={a:"🎁",b:"🔔",c:"🍪",d:"🦌",e:"⭐",f:"🧣",g:"🧤",h:"🏠",i:"🕯️",k:"🎄",l:"🔑",m:"🌙",n:"⛄",o:"🎀",p:"🧦",r:"🛷",s:"❄️",t:"🎅",u:"🥕",w:"🧊",z:"🎈"};
var CODEW=[["star",["star","sock","snow"]],["bell",["bell","ball","bird"]],["snow",["snow","star","sock"]],["elf",["elf","egg","eel"]],["tree",["tree","toad","tent"]],["hat",["hat","ham","hut"]]];
var CODEW1=["snowman","reindeer","candle","bauble","sleigh","present"];
/* shadows and memory: [emoji, name] */
var SHAD=[["🎁","the present"],["🎄","the Christmas tree"],["⭐","the star"],["🔔","the bell"],["🕯️","the candle"],["⛄","the snowman"],["🦌","the reindeer"],["🧦","the sock"],["🧤","the mitten"],["🛷","the sledge"],["🎅","Santa"],["🍪","the cookie"],["🧣","the scarf"],["❄️","the snowflake"]];
/* the trials. ico = picture above the trial as long as there is no artwork. story = what Twinkle says. lvl[0] = Little Elf, lvl[1] = Super Elf */
var Z=[
 {id:"tel",ico:"🎁",title:"Counting presents",story:"The sleigh flies over and presents fall out! Count them all, even the fast ones. How many were there?",lvl:[{min:5,max:9,speed:1,choice:true,fade:false,hint:"Count out loud all together, one present per count."},{min:9,max:16,speed:1.5,choice:false,fade:true,hint:"Split the group: one half counts on the left, the other on the right. Then add them up."}]},
 {id:"vang",ico:"🎁",title:"Catch the presents",story:"Hold the sack under the presents and catch them! But not the snowballs, brr.",lvl:[{secs:20,need:8,rate:.9,bad:.15,hint:"Drag your finger under the present. Let the snowballs fall."},{secs:20,need:12,rate:1.3,bad:.3,hint:"Watch what appears at the top, not the sack."}]},
 {id:"memory",ico:"🧦",title:"Christmas stocking memory",story:"There is something in every Christmas stocking. Find the two stockings with the same thing inside.",lvl:[{pairs:4,hint:"Say out loud what was in each stocking and where it hung."},{pairs:6,hint:"Give each child one row to remember."}]},
 {id:"dak",ico:"🏠",title:"Down the chimney",story:"The sleigh flies to and fro above the rooftops. Tap exactly when it is above the chimney with the light: then the present drops in.",lvl:[{hits:3,speed:1,hint:"Tap just a tiny bit before the chimney and you'll get it."},{hits:4,speed:1.6,hint:"Watch the rhythm. The sleigh goes to and fro at the same speed."}]},
 {id:"ritme",ico:"🔔",title:"The sleigh bells",story:"The sleigh bells play a little tune. Listen and watch closely, then tap it back exactly.",lvl:[{rounds:[2,3,3],hint:"Say the colours out loud: that makes them easier to remember."},{rounds:[3,4,5],hint:"Remember the first two, then the rest. Two short bits are easier than one long one."}]},
 {id:"sorteer",ico:"🎀",title:"The wrapping elf",story:"The presents must go into the sack, in the right order. Tap them one by one.",lvl:[{n:4,by:"size",hint:"Look for the very smallest present first."},{n:5,by:"num",hint:"Look at the number on the label, not at the size."}]},
 {id:"verschil",ico:"🔍",title:"The odd bauble",story:"One of these baubles doesn't belong. It is just a little bit different. Which one?",lvl:[{subtle:false,hint:"Look at the colour of the stripe."},{subtle:true,hint:"Count the white dots on each bauble."}]},
 {id:"code",ico:"🗝️",title:"Elf secret code",story:"Elves write in little pictures. Here is the key. Which word does it say?",lvl:[{text:false,hint:"Look up each picture in the key and say the letter out loud."},{text:true,hint:"Write the letters down in order on a piece of paper."}]},
 {id:"rijm",ico:"✏️",title:"The Rhyme Elf",story:"The Rhyme Elf has lost his last word. Finish the rhyme!",lvl:[{text:false,hint:"Say the line out loud and listen to the sound."},{text:true,hint:"It rhymes with the last word of the first part."}]},
 {id:"boek",ico:"📖",title:"The Big Christmas Book",story:"The Big Christmas Book has everything about Christmas and winter. Do you know this too?",lvl:[{hint:"Talk it over. Somebody is sure to know."},{hint:"Not sure? First cross out what it certainly can't be."}]},
 {id:"zoek",ico:"📷",title:"Find and photograph",story:"A real detective task. Find it for real, here around you: {z}. Take a photo of it.",lvl:[{hint:"{h}"},{hint:"{h}"}]},
 {id:"kijk",ico:"👀",title:"Look and count",story:"Elves notice everything. Take a good look around you.",lvl:[{hint:"Count out loud together. One child points, the others count."},{hint:"Count twice, then you know for sure."}]},
 {id:"gym",ico:"🦌",title:"Reindeer gym",story:"Reindeer have to be strong to pull the sleigh! Hold the phone and all jump together: count the jumps out loud.",lvl:[{secs:15,target:10,hint:"Jump with the phone in your hand, then it counts along."},{secs:15,target:15,hint:"Jump with the phone in your hand, then it counts along."}]},
 {id:"schaduw",ico:"🌙",title:"Shadows in the snow",story:"The moon shines on the snow and all I can see is shadows. Which shadow is it?",lvl:[{opts:3,rounds:2,hint:"Look at the shape on the outside."},{opts:4,rounds:3,hint:"Look at the points and the curves of the shape."}]},
 {id:"boom",ico:"🎄",title:"Decorate the Christmas tree",story:"The string of baubles has a pattern. But a few are missing! Which colour belongs in the empty place?",lvl:[{len:8,gaps:2,pats:["AB"],hint:"Say the colours out loud in a row: then you can hear which one is missing."},{len:9,gaps:3,pats:["ABC","AAB","ABB"],hint:"The pattern starts again after every three baubles."}]},
 {id:"ster",ico:"❄️",title:"The snow star",story:"A snow star is exactly the same on the left and on the right. The right-hand side has blown away! Tap the right-hand side back, like in a mirror.",lvl:[{rows:4,half:2,cells:3,hint:"The yellow line is the mirror. What sits close to the line on the left also sits close to the line on the right."},{rows:5,half:3,cells:6,hint:"Count the squares from the yellow line: just as far to the left as to the right."}]},
 {id:"slee",ico:"🛷",title:"The sleigh flight",story:"Dash is allowed to practise flying. Steer the sleigh with your finger: catch the stars, but dodge the clouds!",lvl:[{secs:25,need:8,speed:1,rate:1.5,cloud:.22,hint:"Drag gently to and fro. Look far ahead: that's where the stars come from."},{secs:25,need:12,speed:1.3,rate:2,cloud:.34,hint:"Stay in the middle and only steer to the star at the last moment."}]},
 {id:"koor",ico:"🎶",title:"The Christmas choir",story:"There is too much snow on the roof: the sleigh can't land like this. Sing a Christmas song together, or shout: ho ho ho! Then the snow slides off.",lvl:[{secs:6,hint:"Sing close to the phone. Don't know a song? Then shout ho ho ho together!"},{secs:9,hint:"Sing close to the phone. Don't know a song? Then shout ho ho ho together!"}]},
 {id:"pop",ico:"⛄",title:"Build the snowman",story:"Help me to build a snowman. Tap when the snowball hangs exactly above the pile: then it drops on top.",lvl:[{parts:3,speed:.8,tol:.7,hint:"Tap just a tiny bit early. The ball falls straight down."},{parts:4,speed:1.25,tol:.55,hint:"Look at the middle of the last ball, not at the ball that is moving."}]}
];
/* who gets to tap? This way everyone has a turn */
var TURNS=["the youngest","the oldest","whoever had a birthday last","whoever is wearing something red","whoever has the warmest socks on","whoever hasn't tapped yet","whoever can shout ho ho ho the loudest","whoever woke up first today"];
/* after a star: a fact (Super Elf) or a short move (Little Elf) */
var FACTS=["A reindeer has a coat of hollow hairs. That keeps it warm, even when it is freezing hard.","With reindeer, the females have antlers too. That is not so with other deer.","Every snowflake has six points or six sides.","In Australia, Christmas falls in the middle of summer. People there sometimes celebrate Christmas on the beach.","The North Pole is not land, but frozen sea. Under the ice there is water.","The needles of a Christmas tree are really very narrow leaves. That is why it stays green in winter too.","Around Christmas the days are at their shortest in the north of the world. In the Netherlands it is light for only about eight hours.","Reindeer are good swimmers. They even cross wide rivers.","Snow is really see-through ice. It looks white because the light bounces off in all directions.","Polar bears live near the North Pole and penguins near the South Pole. In the wild they never meet."];
var MOVES=["Give each other a high five!","Do a happy dance together.","Jump three times, as high as you can.","Shout together: ho ho ho!","Spin round once on one leg.","Give yourself a pat on the back.","Make a big star with your arms."];
/* Dash pokes his nose in: a task for the whole group */
var HIJACK=["Antlers up! Everybody put your hands on your head like antlers and stamp your feet ten times.","Freeze! Everybody stand as still as an icicle until the time is up. Whoever moves has to laugh.","Snowball fight in slow motion! Throw pretend snowballs at each other, very slowly.","Ho ho ho! Everybody copy Santa: hands on your tummy and laugh as low as you can.","Make a star together: stand in a circle, arms and legs wide.","Elf sneak! Walk a little circle on tiptoe, as quiet as an elf.","High five for everyone! And say: merry Christmas!"];
var DEFSPOT={what:"the presents",hint:"Where the lights are on and everybody is together today. Look by the Christmas tree: under it, behind it and next to it too!",where:"by the Christmas tree, or else in the living room"};
var LEADNOTE="Tip: play the trials through once yourself, then you know how they go. Head Elf stays open: you can still change the hiding places during the game. It doesn't have to be a present: a bag of Christmas biscuits or a mug of hot chocolate works too.";
return{lang:"en",FREE:false,T:T,X:X,TYPES:TYPES,TWINKEL:TWINKEL,KERSTMAN:KERSTMAN,FLITS:FLITS,ROOMS:ROOMS,OPEN:OPEN,CLIFF:CLIFF,CLIFFLAST:CLIFFLAST,LETTER:LETTER,KERSTTXT:KERSTTXT,ZOEK:ZOEK,KIJK:KIJK,BOEK:BOEK,RIJM:RIJM,SYM:SYM,CODEW:CODEW,CODEW1:CODEW1,SHAD:SHAD,Z:Z,TURNS:TURNS,FACTS:FACTS,MOVES:MOVES,HIJACK:HIJACK,LEADNOTE:LEADNOTE,DEFSPOT:DEFSPOT};
})();
