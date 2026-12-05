/* The Sum Sprint – MiniMystery Education (fluency: number facts, times tables, spelling). Texts and practice spots (EN).
   English version of data-nl.js (5 Dec 2026). Same structure and same spots; decimals with a point; the spelling spot uses English spelling.
   Story in two sentences: Mr Tik's bike is locked; every spot gives one number of the code.
   Every spot: one short line (kort[level]) → round 1 type → move (doe) → round 2 true or false → round 3 choose → stars → number.
   Levels: 0 = ages 7–8, 1 = ages 8–10, 2 = ages 10–12 (ages 4–6 and 6–7 play the mini games from shared/speel-en.js). A spot with from:1 is left out at level 0. */
window.VM_DATA=(function(){
var T={
  today:"Start today's case",extra:"Extra case",voice:"Read aloud",voiceOn:"Reading aloud is on",voiceOff:"Reading aloud is off",
  start:"Open the spot",next:"Next ▸",back:"Back",close:"Close",cancel:"Cancel",ok:"Check ▸",listen:"Read aloud",
  loc:"Where are you? The phone will ask for your location.",pois:"Miss Noor is looking for spots nearby…",nomap:"The map service is busy. We'll play on a drawn map.",
  noGps:"This phone has no GPS.",denied:"Location is switched off. Turn it on in the settings, or play without a map.",fail:"That didn't work",
  corner:"Corner",task:"Spot {i} of {n}",clue:"Number {n} of {t}",
  near:"Next spot in {d} m",warm:"Warm! {d} m to go",hot:"Hot! There's a spot here",radarAll:"All the numbers! Open the lock.",
  here:"There's a spot here",look:"Open the spot",walk:"Walk there",gps:"We're really there (GPS isn't sure)",
  notebook:"Score card",nbK:"Your numbers",nbM:"Your stars",nbNone:"Nothing yet. Walk to the first spot.",
  menu:"Menu",mBack:"Back to the case",mHome:"Pause, carry on later",mWipe:"Delete this case",mLead:"Leader's sheet",saved:"Saved. You can carry on later.",
  wipe:"Delete",wipeY:"Delete this case",wipeAll:"Delete everything (archive too)",wipeQ:"Delete the case?",wipeT:"Your progress will be gone.",allQ:"Delete everything?",allT:"Case, archive and settings will be deleted.",allY:"Yes, delete everything",wiped:"Deleted",
  dH:"Enter a case code",dT:"With a case code, several phones play the same case: the same spots and the same sums. Every class or group gets one case for all its teams.",dGo:"Load the case",dBad:"We don't know that code. Codes start with VM.",
  demoCase:"Trial round · drawn town",demoTip:"Tap a spot on the map: your group walks there by itself.",
  howH:"How does it work?",
  won:"The lock is open",dipBtn:"Certificate (A4)",dipH:"Sum Sprinter certificate",dipNote:"Print it or save it. One per team, or print one for every child.",leadBtn:"Leader's sheet",home:"Back to the start",dl:"Save",shareBtn:"Share",copied:"Copied",
  shareTxt:"We opened Mr Tik's bike lock! Case {c} · {s} · {m} min. ",missed1:"Practise again for three stars.",
  pzT:"Talk it over together. One person types.",wrong:"Not quite. Work it out again together.",wrongHint:"Not quite. Take the hint, or work it out again together.",hintBtn:"💡 Read the trick again",hintUsed:"Trick viewed",
  countGo:"Done ▸",photoGo:"📷 Take the photo",photoAgain:"Once more",photoOk:"That's the one! ▸",photoKeep:"The photo stays on this phone.",
  keyGet:"Your number:",tipH:"Did you know…",
  finH:"The lock",finT:"Put the numbers in order from smallest to biggest. Then the lock opens.",finT0:"Tap the smallest number first. Then the next one.",finBad:"No, not that one yet. Start again.",finHint:"Start with the smallest number.",finHint0:"Start with the smallest number.",finNot:"Do all the spots first. {n} to go.",finOk:"Click! The lock is open!",
  stripT:"Case {c}",keysBar:"Numbers",
  gbH:"In the building",gbT:"Choose the spots in your school. The leader puts a card with a code at every spot (print them from the leader's sheet). Teams go to the spot and type the code.",gbNoCards:"Without cards (teams press 'We're here' themselves)",gbGo:"Start the case",gbMin:"Choose at least {n} spots (or the spots will repeat).",
  gbGoto:"Go to:",gbCode:"Type the code on the card at that spot",gbHere:"We're here ▸",gbBad:"That code doesn't belong to this spot. Look at the card again.",gbCards:"Spot cards (to put up)",gbCardT:"Practice spot",
  leadH:"Leader's sheet",leadT:"For the leader only. This sheet belongs to this case code: every team with this code gets the same spots and the same sums.",leadTeams:"Team scores (keep track yourself)",leadTeam:"Team",leadDone:"Finished at",leadPrint:"Print",leadCode:"Case code",
  lvl:["ages 7–8","ages 8–10","ages 10–12","ages 4–6","ages 6–7"],
  nw:{6:"six",8:"eight",10:"ten"},
  trucH:"How to do it",actH:"Extra movement idea",
  rd:["Type the answer","True or false?","Choose the right answer"],rdN:"Round {k} of 3",
  flGo:"▶ Start",flAgain:"↻ Once more",flRevTag:"🔁 from the last spot",flBack:"↩ once more",flWas:"It is",
  flYes:"True",flNo:"False",doeH:"Time to move!",doeGo:"Done ▸",
  flDone:"Finished!",flScore:"{g} of the {n} right first time",flDel:"delete",flEnter:"OK",flLead:"The sums (rounds 1, 2 and 3)",flLeadRev:"in round 3 two from the previous spot are added",leadDoe:"Moving in between",leadTalk:"Talking it over (whole class)",
  kv:{fp:["Bike rack","Bus stop","Playground","School yard","Bridge","Park","Church","Square","Shop","Postbox","Kiosk","Bench"],
    all:"All the numbers! Open the lock.",near:"Spot in {d} m",cold:"Cold… try another way",cool:"Lukewarm. Getting closer",warm:"Warm! Well done!",hot:"HOT! Look around you!",here:"Here's the spot!",first:"Start walking, the compass shows the way",noDir:"Walk a little, then the compass knows the direction",
    map:"Map",kids:"Story map",mapTip:"The real map. Tap Story map for the children's drawing.",goDemo:"We're (pretend) walking to {p}…",inSteps:"{n} steps to go",
    mNoMap:"Carry on without a map (same case)",switched:"Carrying on without a map. Same case, same spots.",virtOut:"No map of the area found. You'll walk on the story map: the arrow and warm/cold show the way.",
    noMapQ:"No location today?",noMapT:"The phone isn't passing on a location. You can play the same case without a map: the spots come one after another and you walk to a new place yourselves.",noMapGo:"Carry on without a map",
    inH:"Indoors: walking on the spot",inT:"You walk on the story map. Walk on the spot (or around the room) with the phone in your hand; every step counts. If that doesn't work, the steps go by themselves.",inSensor:"Count real steps",inTempo:"Steps go by themselves",inNoSensor:"No motion sensor found. The steps now go by themselves."}
};
var TYPES={kerk:"the church",hotel:"the hotel",bank:"the bank",apotheek:"the chemist",cafe:"the café",bieb:"the library",park:"the park",school:"the school",kunst:"the artwork",tank:"the petrol station",winkel:"the shop",halte:"the bus stop",post:"the postbox",bankje:"the bench",hoek:"the corner"};
var TIK="Mr Tik",NOOR="Miss Noor";
var ROOMS=["The entrance hall","The assembly hall","The gym","The library or reading corner","The stairs","By the staff room","The kitchen","The playground","An infant classroom","A Year 6 classroom","By the head teacher's office","The bike shed","The play hall","The coat pegs"];
var OPEN={
  school:"Mr Tik's bike is locked. And he has lost the code! At {N} spots you practise sums. Every spot gives one number of the code. All the numbers? Then the lock opens.",
  bso:"Mr Tik's bike is locked. And he has lost the code! At {N} spots you practise sums. Every spot gives one number of the code. All the numbers? Then the lock opens."
};
var OPEN0={
  school:"Mr Tik's bike is locked. He has lost the code! You're going to practise sums. Every spot gives a number. With all the numbers the lock opens.",
  bso:"Mr Tik's bike is locked. He has lost the code! You're going to practise sums. Every spot gives a number. With all the numbers the lock opens."
};
var CLIFF=["Well done!"];
var CLIFFLAST="All the numbers! Now the lock.";
var REVEAL={
  school:"<p>Click! The lock springs open. Mr Tik climbs on his bike. \"Thank you!\" he calls.</p><p>\"See?\" says Miss Noor. \"Practise a little every day, and it comes by itself.\"</p>",
  bso:"<p>Click! The lock springs open. Mr Tik climbs on his bike. \"Thank you!\" he calls.</p><p>\"Well done,\" says Miss Noor. \"Again tomorrow?\"</p>"
};
var REVEAL0={
  school:"<p>Click! The lock is open. Mr Tik rides away. \"Thank you!\" Well done!</p>",
  bso:"<p>Click! The lock is open. Mr Tik rides away. \"Thank you!\" Well done!</p>"
};
var TAFELS=[[2,5,10],[3,4,6,7,8,9],[11,12,15,25]];

/* ---------- tools for the sums ---------- */
var ri=function(r,a,b){return a+Math.floor(r()*(b-a+1))},pk=function(r,a){return a[Math.floor(r()*a.length)]};
var fmt=function(v){return String(parseFloat((+v).toFixed(4)))};
var N=function(q,a){return{q:q,a:typeof a==="string"?a:fmt(a).replace("-","−")}};
var C=function(q,good,bad){return{q:q,c:[good,bad]}};
var W0=[["🐱","cat","kat"],["🐶","dog","dogg"],["☀️","sun","sunn"],["🐟","fish","fich"],["🚌","bus","buss"],["🎩","hat","hatt"],["🐷","pig","pigg"],["🛏️","bed","bedd"],["🦊","fox","focks"],["🥚","egg","eg"],["🐸","frog","frogg"],["🦆","duck","duk"],["🚢","ship","shipp"],["🌙","moon","mune"],["🌳","tree","tre"],["⛵","boat","bote"],["🌧️","rain","rane"],["📚","book","buk"],["🎂","cake","cak"],["🐝","bee","be"],["🐄","cow","cou"],["🧦","sock","sok"],["🔑","key","kee"],["🌹","rose","roze"]];
var W1=[["running","runing"],["swimming","swiming"],["sitting","siting"],["bigger","biger"],["happier","happyer"],["babies","babys"],["boxes","boxs"],["foxes","foxs"],["knife","nife"],["write","rite"],["lamb","lam"],["friend","freind"],["because","becuase"],["said","sed"],["people","peeple"],["little","littel"],["could","cud"],["school","skool"],["light","lite"],["night","nite"],["beautiful","beautifull"],["stopped","stoped"],["making","makeing"],["hoping","hopeing"],["cities","citys"],["wolves","wolfs"],["clapped","claped"],["Wednesday","Wensday"],["February","Febuary"],["thought","thort"]];
var W2=[["They left … bags here.","their","there"],["… going to be late.","They're","Their"],["The dog wagged … tail.","its","it's"],["… raining again.","It's","Its"],["I should … known.","have","of"],["Yesterday we … to the park.","went","goed"],["She … her homework already.","has done","has did"],["The book is over …","there","their"],["We walked … the house.","past","passed"],["I … my keys yesterday.","lost","losed"],["… coat is this?","Whose","Who's"],["… coming to the party?","Who's","Whose"],["The cake was … sweet.","too","to"],["I want … go home.","to","too"],["I have … cats.","two","too"],["We … been waiting.","have","of"],["… bike is red.","Your","You're"],["… very kind.","You're","Your"],["The children … playing.","were","was"],["I saw … elephant.","an","a"],["She … the race last week.","won","winned"],["They … their tea.","drank","drinked"],["He … his ball yesterday.","threw","throwed"],["The plants … water.","need","needs"],["Neither of them … here.","is","are"],["I … the answer now.","know","no"]];
var BPK=[["1/2","50","0.5"],["1/4","25","0.25"],["3/4","75","0.75"],["1/5","20","0.2"],["1/10","10","0.1"],["2/5","40","0.4"],["3/5","60","0.6"],["4/5","80","0.8"],["1/20","5","0.05"],["3/10","30","0.3"],["1/100","1","0.01"],["1/8","12.5","0.125"]];
var fl=function(h0,h1,h2){return[{kind:"flits",hint:h0},{kind:"flits",hint:h1},{kind:"flits",hint:h2}]};

var S=[
{id:"splits",ico:"💛",dom:"number bonds",title:"Ten together",
 truc:["Number bond pairs always make 10: 1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5. Hold up ten fingers and fold some down: what you see and what is folded make 10 together.",
       "Bonds to 10 also work for 100: 30 and 70 make 100. For 35 + … = 100, first go up to the next ten (35 + 5 = 40), then to 100 (40 + 60). That is 65 altogether.",
       "Counting on in two jumps always works: for 1000 − 375 go from 375 to 400 (25) and from 400 to 1000 (600). Decimals work the same: 0.35 to 0.4 is 0.05, then to 1 is 0.6. Together 0.65."],
 act:{out:"Find ten things in a row: paving slabs, railings, or lay down ten pebbles. One child jumps to a slab and calls out the number. The others call the partner as fast as they can: how many slabs are left to 10? Swap five times.",in:"Stand in a circle. One child holds up some fingers. The others hold up the partner as fast as they can, so that together it makes 10. Swap five times."},
 fl:[function(r){var t=r()<.7?10:ri(r,5,9),a=ri(r,0,t);return N(a+" + … = "+t,t-a)},
     function(r){var a=r()<.5?ri(r,1,19)*5:ri(r,11,89);return N(a+" + … = 100",100-a)},
     function(r){if(r()<.5){var a=ri(r,1,39)*25;return N(a+" + … = 1000",1000-a)}var x=ri(r,1,19)*5;return N(fmt(x/100)+" + … = 1",(100-x)/100)}],
 lvl:fl("Number bonds: 1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5.","First to the next ten, then to 100.","Count on in two jumps: first to the round number, then to the end."),
 tip:["Your ten fingers are your first calculator. That's why we count in tens.","Shop assistants often count change this way: counting on from the price to what you paid.","Computers don't subtract the way we do: they add the 'complement'. So counting on is the fastest route for a chip too."],
 more:[
  [["7 and how many make 10?",["3","4"],"7 and 3 are number bond partners. They always stick together."],
   ["You know 6 + 4 = 10. So what is 4 + 6?",["10 as well","9"],"You can swap the numbers round. One fact gives you two sums."]],
  [["You know 3 + 7 = 10. Which sum do you also know straight away?",["30 + 70 = 100","3 + 70 = 100","33 + 77 = 100"],"What works for ones works for tens. One fact, used twice."],
   ["Why is splitting useful for 8 + 6?",["Split 6 into 2 and 4: first to 10, then add 4","Add 1 six times","Swap the sum round"],"8 + 2 = 10, then 4 more: 14. That's bridging through ten, and it's only quick if you know the bonds."]],
  [["You pay £6.35 with a £10 note. What's the quickest way to work out the change?",["Count on: 6.35 → 7 → 10","Write it in columns and borrow","Estimating is enough"],"65p to £7, then £3 to £10: £3.65. Counting on causes fewer mistakes than borrowing."],
   ["Which two percentages always make the whole?",["For example 35% and 65%","For example 35% and 75%","For example 50% and 100%"],"Percentages are bonds to 100. If 35% is used, 65% is left."]]]},
{id:"dubbel",ico:"👯",dom:"doubling and halving",title:"Double and half",
 truc:["Double is the same thing twice. Look at your hands: 5 fingers and another 5 make 10. Half is sharing fairly between two. If you know 4 + 4 = 8, you also know half of 8 is 4.",
       "Double a big number in parts: double 35 is double 30 (60) plus double 5 (10): 70. Halving works the same way: half of 70 is 30 + 5.",
       "Doubling and halving makes hard sums easy: 16 × 25 is the same as 8 × 50 and as 4 × 100. Halve one side, double the other."],
 act:{out:"Find something with a mirror image: windows left and right of a door, two rows of bikes, your own shadow. One child does a number of jumps, the others do exactly double. Then the other way round: the others do half.",in:"Stand facing each other like mirrors. One child claps a number of times, the other claps double. Swap, and then do it with half."},
 fl:[function(r){var a=ri(r,1,10);return r()<.6?N("double "+a,2*a):N("half of "+2*a,a)},
     function(r){if(r()<.5){var a=ri(r,11,50);return N("double "+a,2*a)}var b=ri(r,10,50)*2;return N("half of "+b,b/2)},
     function(r){var k=ri(r,0,3);if(k===0){var a=ri(r,3,19)*25;return N("double "+a,2*a)}if(k===1){var b=ri(r,11,49);return N("double "+fmt(b/10),b/5)}if(k===2){var c=ri(r,11,99)*10;return N("half of "+c,c/2)}var d=ri(r,6,49);return N("half of "+fmt(d/5),d/10)}],
 lvl:fl("Double is the same thing twice. Use your hands.","Double the tens first, then the ones.","Split the number: double or halve each part on its own."),
 tip:["A butterfly is a double: the left wing is exactly the right wing in a mirror.","A sheet of paper folded in half 7 times is already 128 layers thick.","Double a grain of rice on every square of a chessboard and by the end you have more rice than the whole world grows. That's called exponential growth."],
 more:[
  [["You know 6 + 6 = 12. What is 6 + 7?",["13","12"],"6 + 7 is a near double: one more than 6 + 6."],
   ["Can you share 7 biscuits fairly between two without breaking one?",["no","yes"],"7 is odd. Even numbers can be halved; with odd numbers one is left over."]],
  [["You know 7 + 7 = 14. How do you work out 7 + 8 quickly?",["14 + 1","14 + 8","7 + 7 + 7"],"Near doubles: 7 + 8 is one more than 7 + 7. That makes the hardest sums to 20 easy."],
   ["How do you work out 4 × 15 using doubles?",["Double 15 is 30, double 30 is 60","15 + 4","Double 4 is 8"],"Times 4 is doubling twice. Times 8 is doubling three times."]],
  [["What is 12 × 50, worked out cleverly?",["6 × 100 = 600","12 × 5 = 60","10 × 50 + 50 = 550"],"Halve the 12, double the 50. The answer stays the same."],
   ["You can divide by 4 by…",["halving twice","halving and then doubling","taking 4 away"],"Half of a half is a quarter. 360 ÷ 4 is 180 and then 90."]]]},
{id:"tien",ico:"🌉",dom:"addition",title:"Over ten",
 truc:["For 8 + 5 make 10 first: 8 + 2 = 10. You've used 2 of the 5, so 3 are left. So 10 + 3 = 13. Fill up to ten first, then the rest.",
       "For 47 + 8 jump to the next ten first: 47 + 3 = 50, then add 5 more: 55. Taking away works the same: 63 − 7 is 63 − 3 = 60 and then 4 more: 56.",
       "For 398 + 25, 398 is nearly 400. Work out 400 + 25 = 425 and take away the 2 you added too many: 423. That's called compensating."],
 act:{out:"Find a line, a kerb or a mark on the playground: that's ten. One child calls a sum, for example 8 + 5. First jump to the line (how many jumps?) and then the rest after it. Call the answer as you land.",in:"Put a rope or a coat on the floor: that's ten. One child calls a sum. First step up to the rope and then the rest after it. Call the answer."},
 fl:[function(r){var a=ri(r,6,9),b=ri(r,11-a,9);return N(a+" + "+b,a+b)},
     function(r){if(r()<.5){var u=ri(r,5,9),a=ri(r,2,8)*10+u,b=ri(r,11-u,9);return N(a+" + "+b,a+b)}var v=ri(r,1,4),c=ri(r,3,9)*10+v,d=ri(r,v+1,9);return N(c+" − "+d,c-d)},
     function(r){if(r()<.5){var a=ri(r,1,8)*100+ri(r,88,99),b=ri(r,12,45);return N(a+" + "+b,a+b)}var c=ri(r,2,9)*100+ri(r,1,9),d=ri(r,11,30);return N(c+" − "+d,c-d)}],
 lvl:fl("Make 10 first. How many are left?","Jump to the next ten first, then the rest.","Make it a round number and take the difference away again."),
 tip:["We count in tens because we have ten fingers. With eight fingers we would have counted in eights.","Working with jumps on an empty number line is like threading beads on a string.","Shops ask £3.98 instead of £4. If you can compensate, you add up prices like that in two seconds."],
 more:[
  [["9 + 4. How many does 9 need to make 10?",["1","4"],"9 + 1 = 10. That leaves 3 of the 4: 13."],
   ["Which is easier to work out?",["10 + 3","8 + 5"],"They're the same! That's why we turn 8 + 5 into 10 + 3 first."]],
  [["What's the quickest way to do 56 + 9?",["56 + 10 − 1","56 + 4 + 4","50 + 9 + 6 + 1"],"9 is nearly 10. Add 10 and take 1 away: 65."],
   ["74 − 6: how many do you take away first to reach the ten?","4","74 − 4 = 70. That leaves 2 of the 6: 68."]],
  [["What's a clever way to do 503 − 198?",["503 − 200 + 2","500 − 198 − 3","503 − 100 − 98"],"Take away 200, that's 2 too many, so add 2 back: 305."],
   ["What is 2.98 + 4.50?","7.48","3 + 4.50 = 7.50, then take 2p away. Compensating works with decimals too."]]]},
{id:"min",ico:"🪜",dom:"subtraction",title:"Take away",
 truc:["Adding and taking away belong together. If you know 3 + 4 = 7, you also know 7 − 4 = 3 and 7 − 3 = 4. For 9 − 7 don't count back: think 7 and how many make 9? Two.",
       "If the numbers are close together, count on: 82 − 79 is from 79 to 82, so 3. If they're far apart, take away in jumps: 83 − 40 is eight tens minus four tens.",
       "Taking away is finding the difference. 1000 − 275: from 275 to 300 is 25, from 300 to 1000 is 700. Together 725. For 5 − 0.7 the same: from 0.7 to 1 is 0.3, then 4 more."],
 act:{out:"Find some steps, a kerb or a row of paving slabs. Start at the top at 10 (or 20). One child calls how many to take away, the others step back that many and call where they land. When you reach 0, start again.",in:"Find some stairs or count the floor tiles. Start at 10 (or 20). One child calls how many to take away, the others step back and call the answer."},
 fl:[function(r){if(r()<.7){var a=ri(r,4,10),b=ri(r,1,a);return N(a+" − "+b,a-b)}var c=ri(r,11,19),d=ri(r,1,c-10);return N(c+" − "+d,c-d)},
     function(r){if(r()<.5){var a=ri(r,11,89);return N("100 − "+a,100-a)}var c=ri(r,41,99),d=ri(r,1,Math.floor(c/10)-1)*10;return N(c+" − "+d,c-d)},
     function(r){if(r()<.5){var a=ri(r,5,39)*25;return N("1000 − "+a,1000-a)}var w=ri(r,2,9),t=ri(r,1,9);return N(w+" − "+fmt(t/10),(w*10-t)/10)}],
 lvl:fl("Think of the adding sum: how many do you add?","Close together: count on. Far apart: take tens away.","Find the difference in two jumps."),
 tip:["When a rocket counts down you count back: 10, 9, 8… That's one less every time.","A thermometer is a number line that goes below zero: from 3 degrees to −2 is a difference of 5 degrees.","A company's profit is a take-away sum: what comes in minus what goes out. It can come out negative too."],
 more:[
  [["You know 5 + 3 = 8. What is 8 − 3?",["5","3"],"The three numbers 3, 5 and 8 belong together. That's a fact family."],
   ["10 − 9. Do you count back 9, or think: 9 and how many make 10?",["9 and how many make 10","count back 9"],"Counting on is much quicker. The answer is 1."]],
  [["Which sum is easiest to work out by counting on?",["71 − 68","71 − 3","71 − 10"],"68 and 71 are close together: the difference is 3. Counting back would take 68 steps."],
   ["How do you check that 83 − 47 = 36 is right?",["36 + 47 should be 83","work out 83 + 47","work out 36 − 47"],"Adding is the check for taking away. That's how you catch your own mistakes."]],
  [["The temperature goes from 4 degrees to −3 degrees. How many degrees has it dropped?","7","From 4 to 0 is 4, from 0 to −3 is 3 more. The difference is 7."],
   ["Why would you rather do 2000 − 1 in your head than in columns?",["In columns you have to borrow three times, which is easy to get wrong","Because the answer is too big","Because you're allowed to leave out zeros"],"Look at the numbers before you choose a method. Mental maths is quicker and safer here."]]]},
{id:"sprong",ico:"🦘",dom:"counting in steps",title:"Jumps",
 truc:["Jumping in 2s you skip a number every time: 2, 4, 6, 8, 10. Jumping in 5s you land on a 5 and a 0 in turn. Jumping in 10s only the first digit changes.",
       "A row of jumps is a times table in disguise: 3, 6, 9, 12 is the 3 times table. Jumps of 25 go like quarters: 25, 50, 75, 100. Four jumps of 25 is always 100 more.",
       "Always look at the difference between two neighbours in the row first: that's the jump. A jump can be a decimal (0.25) or go backwards (minus 3). Four jumps of 0.25 make exactly 1."],
 act:{out:"Find a row of slabs or draw squares on the ground. Jump the row together: every jump is two slabs and you call 2, 4, 6… up to 20. Then in 5s up to 50 (walking, a number at every step). Who dares to do it backwards?",in:"Walk along the corridor or around the room. At every step you call the next number together: first in 2s to 20, then in 5s to 50, then in 10s to 100. Then backwards."},
 fl:[function(r){var st=pk(r,[2,5,10]),s=st*ri(r,1,6);return N(s+" · "+(s+st)+" · "+(s+2*st)+" · …",s+3*st)},
     function(r){var st=pk(r,[3,4,6,25,50]),s=st*ri(r,1,5);return N(s+" · "+(s+st)+" · "+(s+2*st)+" · …",s+3*st)},
     function(r){var k=ri(r,0,3),st,s;if(k===0){st=25;s=ri(r,1,8)*25;return N(fmt(s/100)+" · "+fmt((s+st)/100)+" · "+fmt((s+2*st)/100)+" · …",(s+3*st)/100)}
       if(k===1){st=pk(r,[125,250]);s=st*ri(r,1,4);return N(s+" · "+(s+st)+" · "+(s+2*st)+" · …",s+3*st)}
       if(k===2){st=pk(r,[3,4,6]);s=ri(r,7,12);var mm=function(v){return String(v).replace("-","−")};return N(mm(s)+" · "+mm(s-st)+" · "+mm(s-2*st)+" · …",s-3*st)}
       st=pk(r,[15,12]);s=st*ri(r,2,6);return N(s+" · "+(s+st)+" · "+(s+2*st)+" · …",s+3*st)}],
 lvl:fl("How big is the jump? Keep counting.","Look at the difference between two neighbours.","Find the jump first. It can go backwards or be a decimal."),
 tip:["A kangaroo can jump 9 metres. You get there quicker in jumps than in tiny steps.","Music counts in jumps too: in a waltz you count 1-2-3, 1-2-3. Every first beat is a jump of 3.","A formula for a row like this: start + jump × number of jumps. With it you know the hundredth number without counting them all."],
 more:[
  [["Count in 2s. Do you land on 7?",["no","yes"],"Counting in 2s from 2 you only land on even numbers: 2, 4, 6, 8."],
   ["You do 3 jumps of 5. Where are you?",["15","8"],"5, 10, 15. Three jumps of 5 is 3 times 5."]],
  [["You do 6 jumps of 4. Which times sum is that?",["6 × 4","6 + 4","4 × 4"],"Six jumps of 4 is 6 × 4 = 24. A times table is a row of jumps."],
   ["You know the row 25, 50, 75, 100 from…",["quarters: four in a whole","the 20 times table","the clock face"],"Four times 25 is 100. That's why a quarter is 25%."]],
  [["The row is 7, 11, 15, 19. What is the tenth number?","43","Start 7, jump 4. The tenth number is 7 + 9 × 4 = 43: nine jumps, because the first number is the start."],
   ["A row grows by equal jumps. What is that kind of pattern called?",["Linear","Exponential","Random"],"In a linear pattern the same amount is added every time. On a graph it's a straight line."]]]},
{id:"tafela",ico:"⚡",dom:"times tables",title:"The easy tables",
 truc:["Times 1 changes nothing. Times 2 is double. Times 10 puts a 0 on the end. Times 5 is half of times 10: 6 × 10 = 60, so 6 × 5 = 30.",
       "You only need to learn half: 3 × 4 is the same as 4 × 3. Times 4 is double and double again. Times 5 is half of times 10. Times 3 is double plus one more.",
       "You can get every table fact from a fact you know: 12 × 7 is 10 × 7 plus 2 × 7. Times 9 is times 10 minus one lot. Times 11 is times 10 plus one lot."],
 act:{out:"Find windows, slabs or bikes in rows. Point at a rectangle, for example 2 rows of 5. Stamp the table: one stamp at every step (5, 10) and jump at the answer. Do five different times sums you can see around you.",in:"Find rows: chairs, windows, cubbyholes. Point at a rectangle, for example 2 rows of 5, and stamp the table. Do five different times sums you can see in the room."},
 fl:[function(r){var t=pk(r,[1,2,5,10]),k=ri(r,1,10);return N(k+" × "+t,k*t)},
     function(r){var t=pk(r,[2,3,4,5,10]),k=ri(r,2,10);return r()<.5?N(k+" × "+t,k*t):N(t+" × "+k,k*t)},
     function(r){var t=ri(r,2,12),k=ri(r,3,12);return N(k+" × "+t,k*t)}],
 lvl:fl("Times 2 is double. Times 10 puts a 0 on the end. Times 5 is half of that.","Swap the sum round if that's easier.","Split it: first times 10, then add the rest."),
 tip:["An egg box is a times sum: 2 rows of 5 is 10 eggs.","If you use swapping and the easy tables (1, 2, 5 and 10) cleverly, only about twenty of the hundred table facts are really hard.","In Japan children learn the tables as a song, the kuku. Rhythm helps memory."],
 more:[
  [["3 × 2 means…",["3 groups of 2","3 and 2 together"],"3 × 2 is 2 + 2 + 2. That's 6."],
   ["What is 7 × 10?",["70","17"],"Times 10 moves the number up a place and puts a 0 on the end."]],
  [["You know 6 × 10 = 60. What is 6 × 5?",["30, half","65, five more","12, double"],"5 is half of 10, so the answer is half too."],
   ["Why is 3 × 8 the same as 8 × 3?",["3 rows of 8 is the same patch as 8 rows of 3","It's a coincidence","Because 3 and 8 are both small"],"Turn a rectangle of slabs a quarter turn: there are still the same number. That's the commutative law."]],
  [["How do you work out 12 × 8 in your head?",["10 × 8 + 2 × 8","12 + 8 × 2","8 × 8 + 12"],"80 + 16 = 96. Splitting into an easy part and a small part is the distributive law."],
   ["What is 9 × 15, using a fact you know?","135","10 × 15 = 150, and one 15 less: 135."]]]},
{id:"tafelb",from:1,ico:"🧗",dom:"times tables",title:"The tricky tables",
 truc:["A times sum is making groups. 3 × 4 is 3 groups of 4: 4, 8, 12. Lay them out or draw them. If you know 2 × 4 = 8, then 3 × 4 is just one more group.",
       "Only a few tricky table facts are really left. 7 × 8 = 56: think 5, 6, 7, 8. Times 9 with your fingers: for 4 × 9 fold down your fourth finger, 3 on the left and 6 on the right: 36. Times 6 is times 5 plus one more lot.",
       "Build big tables from small ones. Times 12 is times 10 plus times 2. Times 15 is times 10 plus half of that. Times 25 is times 100 divided by 4. Times 11 below 10: the digit twice (7 × 11 = 77)."],
 act:{out:"Do the finger trick for the 9 times table all together: hold up ten fingers, fold down the finger for the sum and read the tens on the left and the ones on the right. Then walk to a point 20 steps away and say an answer from the 6 or 7 times table at every step.",in:"Do the finger trick for the 9 times table all together. Then walk around the room and say an answer from the 6 or 7 times table at every step. If you get stuck, the team helps."},
 fl:[function(r){var t=pk(r,[2,3,4]),k=ri(r,1,5);return N(k+" × "+t,k*t)},
     function(r){var t=pk(r,[6,7,8,9]),k=r()<.7?ri(r,6,9):ri(r,2,10);return r()<.5?N(k+" × "+t,k*t):N(t+" × "+k,k*t)},
     function(r){var t=pk(r,[11,12,15,25]),k=ri(r,2,12);return N(k+" × "+t,k*t)}],
 lvl:fl("Make groups and add them up.","Use a fact you know and add or take away one lot.","Split it: times 10 and then the rest."),
 tip:["A spider has 8 legs. Three spiders together: 3 × 8 legs.","The digits of the answers in the 9 times table always add up to 9: 18 is 1 + 8, 27 is 2 + 7, 36 is 3 + 6.","A square number is a number times itself: 7 × 7 = 49. It's called that because you can lay it out as a square."],
 more:[
  [["2 × 3 = 6. Add another group of 3. What is 3 × 3?",["9","7"],"6 and 3 more is 9. One more group."],
   ["Which is more: 4 groups of 2, or 2 groups of 4?",["the same","4 groups of 2"],"Both are 8. You can swap a times sum round."]],
  [["You know 5 × 7 = 35. What's a quick way to get 6 × 7?",["35 + 7","35 + 6","35 × 2"],"One more 7: 42. So you don't have to remember 6 × 7 on its own."],
   ["Which sum goes with the memory trick 5-6-7-8?",["56 = 7 × 8","5 × 6 = 78","56 ÷ 7 = 78"],"Five, six, seven, eight: fifty-six is seven times eight."]],
  [["What is 16 × 25, worked out cleverly?","400","Four times 25 is 100. 16 is four fours, so 4 × 100."],
   ["Which square numbers are between 60 and 90?",["64 and 81","49 and 64","72 and 81"],"8 × 8 = 64 and 9 × 9 = 81. Square numbers are handy anchors in the tables."]]]},
{id:"deel",from:1,ico:"🍕",dom:"division",title:"Division facts",
 truc:["Dividing is sharing fairly. For 10 ÷ 2 you take turns: one for you, one for me, until they're all gone. Everyone gets 5. You can also ask: how many 2s make 10?",
       "Every division sum is a times sum backwards. For 42 ÷ 7 ask: how many 7s make 42? Six. One table fact gives you four sums: 6 × 7, 7 × 6, 42 ÷ 7 and 42 ÷ 6.",
       "Divide by a bigger number using a fact you know: 108 ÷ 12, how many 12s make 108? 10 × 12 = 120, that's one too many, so 9. Always check with the times sum."],
 act:{out:"Find a handful of pebbles, leaves or conkers (12 of them). Share them fairly between 2 children, then 3, then 4, then 6. Say the division sum and the times sum every time. Put everything back afterwards.",in:"Take 12 pencils, blocks or lids. Share them fairly between 2 children, then 3, then 4, then 6. Say the division sum and the times sum every time."},
 fl:[function(r){var t=pk(r,[2,5,10]),k=ri(r,1,5);return N((k*t)+" ÷ "+t,k)},
     function(r){var t=ri(r,2,10),k=ri(r,2,10);return N((k*t)+" ÷ "+t,k)},
     function(r){var t=ri(r,6,12),k=ri(r,6,12);return N((k*t)+" ÷ "+t,k)}],
 lvl:fl("Share fairly: one each in turn.","Which table fact goes with it?","Find the times sum that goes with it, using a fact you know."),
 tip:["Cutting a pizza into 8 slices is dividing: every slice is an eighth.","In some countries the division sign is a colon (:) or a slash (/). A fraction is a division sum too.","You can't divide by 0: however many 0s you take, you never reach 12. Calculators show an error."],
 more:[
  [["You have 6 apples for 2 children. How many does each get?",["3","4"],"3 and 3 make 6. Shared fairly."],
   ["You know 2 × 5 = 10. What is 10 ÷ 2?",["5","2"],"How many 2s make 10? Five."]],
  [["Which times sum helps you with 56 ÷ 8?",["7 × 8 = 56","5 × 6 = 30","8 × 8 = 64"],"How many 8s make 56? Seven."],
   ["You share 20 marbles between 6 children. How many are left over?","2","6 × 3 = 18. Each gets 3 and 2 are left over. That's the remainder."]],
  [["How do you work out 144 ÷ 12?",["How many 12s make 144? 12","144 − 12","12 ÷ 144"],"12 × 12 = 144. A square number backwards is a square root: the square root of 144 is 12."],
   ["What is 3 ÷ 4 as a decimal?","0.75","A fraction is a division sum. Three quarters is 0.75, or 75%."]]]},
{id:"nul",ico:"🚀",dom:"times 10, 100 and 1000",title:"Tens and zeros",
 truc:["Count tens like ordinary numbers: 3 + 2 = 5, so 30 + 20 = 50. And 10 more than 47? Only the first digit goes up by one: 57.",
       "Times 10 moves every digit one place to the left: 47 becomes 470. Times 100 two places: 4700. Dividing by 10 moves them back: 470 becomes 47.",
       "The digits move, the decimal point stays put. Times 10: one place to the left, so 3.4 becomes 34. Divided by 100: two places to the right, so 47 becomes 0.47. 'Add a zero' doesn't work with decimals."],
 act:{out:"Make a row of four children: you are the places thousands, hundreds, tens and ones. A fifth child is the digit and stands at 'ones'. Shout 'times 10!': the digit moves one place to the left. 'Divided by 10!': back again. Swap roles.",in:"Put four sheets of paper in a row: thousands, hundreds, tens, ones. One child is the digit and stands at 'ones'. At 'times 10!' it moves one place to the left, at 'divided by 10!' back. Swap roles."},
 fl:[function(r){var k=ri(r,0,2);if(k===0){var a=ri(r,1,8),b=ri(r,1,9-a);return N(a*10+" + "+b*10,(a+b)*10)}if(k===1){var c=ri(r,2,9),d=ri(r,1,c-1);return N(c*10+" − "+d*10,(c-d)*10)}var n=ri(r,11,89);return r()<.5?N("10 more than "+n,n+10):N("10 less than "+n,n-10)},
     function(r){var k=ri(r,0,2),n=ri(r,2,99);if(k===0)return N(n+" × 10",n*10);if(k===1)return N(n+" × 100",n*100);return N(n*10+" ÷ 10",n)},
     function(r){var k=ri(r,0,3),b;if(k===0){b=ri(r,11,99);return N(fmt(b/10)+" × 10",b)}if(k===1){b=ri(r,2,99);return N(fmt(b/100)+" × 100",b)}if(k===2){b=ri(r,11,999);return N(b+" ÷ 10",b/10)}b=ri(r,11,99)*10+ri(r,0,1)*5;return N(b+" ÷ 100",b/100)}],
 lvl:fl("Work with the tens like ordinary numbers.","The digits move up a place.","The digits move, the decimal point stays put."),
 tip:["The digit 0 is younger than the other digits. It was invented in India, about 1500 years ago.","Kilo means thousand: a kilometre is 1000 metres, a kilogram 1000 grams.","Scientists write big numbers with powers of 10: the distance to the sun is about 1.5 × 10⁸ kilometres."],
 more:[
  [["2 + 5 = 7. What is 20 + 50?",["70","25"],"Two tens and five tens make seven tens: 70."],
   ["Which number is 10 more than 32?",["42","33"],"The 3 becomes a 4. The 2 stays the same."]],
  [["What really happens in 36 × 10?",["Every digit is worth 10 times more and moves up a place","10 is added","The 6 becomes a 0"],"The 3 tens become 3 hundreds, the 6 ones become 6 tens. The empty place gets a 0."],
   ["What is 20 × 30?","600","2 × 3 = 6, and tens times tens give hundreds: 600."]],
  [["Why doesn't 'add a zero' work for 2.5 × 10?",["2.50 is the same as 2.5; the digits have to move","Because 2.5 is too small","Because you can't multiply decimals"],"2.5 × 10 = 25. A zero after a decimal doesn't change its value."],
   ["How many metres is 3.2 kilometres?","3200","Kilo is times 1000: the digits move three places."]]]},
{id:"weet",ico:"🗄️",dom:"known facts",title:"Clever maths",
 truc:["Near doubles: 6 + 7 is 6 + 6 and 1 more. You already know the doubles, so you know these too. 8 + 9 is 8 + 8 and 1 more: 17.",
       "Half is dividing by 2, a quarter is half of a half. A quarter of 100 is 25, a quarter of 60 is 15. Three quarters is three of those parts.",
       "Fraction, percentage and decimal are three names for the same thing. A half is 50% is 0.5. A quarter is 25% is 0.25. A fifth is 20% is 0.2. A tenth is 10% is 0.1. For 75% of 80 take three quarters: 3 × 20."],
 act:{out:"Find something you can divide up: a bench, a fence, a wall, the width of the pavement. With your team, point to half, then a quarter, then three quarters. Go and stand there. Is it right? Check with steps.",in:"Choose a table, a window or a wall. With your team, point to half, then a quarter, then three quarters. Check with hands or steps."},
 fl:[function(r){var a=ri(r,2,9);return r()<.5?N(a+" + "+(a+1),2*a+1):N((a+1)+" + "+a,2*a+1)},
     function(r){var k=ri(r,0,2),n;if(k===0){n=ri(r,5,50)*2;return N("half of "+n,n/2)}if(k===1){n=ri(r,2,25)*4;return N("a quarter of "+n,n/4)}n=ri(r,1,10)*4;return N("three quarters of "+n,n/4*3)},
     function(r){var k=ri(r,0,3),b=pk(r,BPK);if(k===0)return N(b[0]+" = …%",b[1]);if(k===1)return N(b[1]+"% as a decimal",b[2]);if(k===2){var n=ri(r,2,20)*4,p=pk(r,[25,50,75]);return N(p+"% of "+n,n*p/100)}var m=ri(r,2,15)*10,q=pk(r,[10,20,30]);return N(q+"% of "+m,m*q/100)}],
 lvl:fl("Find the double and add 1.","A quarter is half of a half.","Change it into the form you know best: fraction, percentage or decimal."),
 tip:["Your brain remembers something better if you repeat it often for a short time than if you practise once for a long time.","A quarter of an hour, a quarter-final, a quarter moon: all a fourth part.","Per cent comes from the Latin per centum: per hundred. The sign % is a squashed 100."],
 more:[
  [["Which double helps you with 4 + 5?",["4 + 4","5 + 1"],"4 + 4 = 8, and 1 more is 9."],
   ["What is 8 + 9?",["17","18"],"8 + 8 = 16 and 1 more is 17."]],
  [["How do you work out a quarter of 60?",["Half is 30, half of that is 15","60 − 4","60 ÷ 2"],"A quarter is halving twice."],
   ["How many quarters are there in a whole?","4","Four quarters make one whole. That's why a quarter of an hour is 15 minutes."]],
  [["How do you work out 15% of 80 in your head?",["10% is 8, 5% is 4: together 12","80 ÷ 15","80 − 15"],"Build percentages from 10% and half of it. That's how you work out a tip or a discount too."],
   ["Which is the biggest?",["3/4","0.7","60%"],"3/4 is 0.75. Put everything in the same form, then you can compare fairly."]]]},
{id:"woord",ico:"🔤",dom:"spelling",title:"Words",
 truc:["Say the word slowly and listen to every sound. Cat: c-a-t, three sounds, three letters. Some sounds need two letters: sh in ship, ee in tree, oa in boat. A double letter often comes after a short sound: egg, buzz.",
       "When you add -ing or -ed after a short vowel, double the last letter: run → running, stop → stopped. After a magic e, drop the e: make → making, hope → hoping. A word ending in a consonant + y changes y to ies: baby → babies.",
       "Homophones sound the same but are spelt differently. Their = belongs to them, there = a place, they're = they are. It's = it is; its = belongs to it. Test: can you say 'it is' or 'they are'? Then you need the apostrophe. Irregular past tenses must be learnt: go → went, win → won."],
 act:{out:"Find five words around you: on signs, shops, cars, drain covers. One child reads a word aloud, the others write it big in the air with a finger. Then eyes closed and once more. Which word was the hardest?",in:"Find five words in the room: on posters, doors, books. One child reads a word aloud, the others write it big in the air with a finger. Then eyes closed and once more."},
 fl:[function(r){var w=pk(r,W0);return C(w[0],w[1],w[2])},
     function(r){var w=pk(r,W1);return C("Which is right?",w[0],w[1])},
     function(r){var w=pk(r,W2);return C(w[0],w[1],w[2])}],
 lvl:fl("Say the word slowly. One letter for every sound.","Short vowel? Double the letter before -ing or -ed.","Can you say 'it is' or 'they are'? Then you need the apostrophe."),
 tip:["Good readers don't read letter by letter. They recognise the whole word in a flash.","English has only five vowel letters but about twenty vowel sounds. That's why we need pairs like ee, oa and ou.","Many tricky English spellings, like the silent k in knife, were once spoken: people really used to say the k."],
 more:[
  [["How many sounds can you hear in 'ship'?",["3: sh-i-p","4: s-h-i-p"],"Sh is one sound written with two letters."],
   ["Which word starts with the same sound as 'fish'?",["fox","van"],"Fish and fox both start with an f."]],
  [["Why does 'running' have a double n?",["The u is a short sound, so you double the n before -ing","Because it's a long word","Because run ends in n"],"Short vowel + one consonant: double it. Otherwise it would read like 'runing' with a long u."],
   ["Baby → babies. What is the trick?",["Consonant + y: change the y to ies","Always add s","Always add es"],"After a vowel just add s: boys, days. After a consonant: y becomes ies."]],
  [["'The dog wagged its/it's tail.' Which one, and why?",["its: you can't say 'it is tail'","it's: it always has an apostrophe"],"It's only has an apostrophe when it means 'it is' or 'it has'."],
   ["'I should of/have known.' Which is right?",["have: 'should've' sounds like 'should of'","of: that's what you hear"],"After could, should and would you always write have. 'Of' is a spelling of the sound, not the word."]]]},
{id:"buur",ico:"🏘️",dom:"number sense",title:"Number neighbours",
 truc:["Every number has two neighbours: one before and one after. The neighbours of 14 are 13 and 15. After 19 comes a new ten: 20. Before 30 comes 29.",
       "Rounding is finding the round neighbour a number lives closest to. 47 is between 40 and 50, and closest to 50. If the last digit is 5 or more, round up.",
       "When rounding, look only at the digit to the right of the place you're rounding to. 3.47 to one decimal place: the 7 decides, so 3.5. 46,800 to the nearest thousand: the 8 decides, so 47,000."],
 act:{out:"Find house numbers or other numbers in the street. Choose one. One child says the number, the others call the neighbour before and after, and then the ten it's closest to. Do this with five numbers.",in:"Find numbers in the school: room numbers, pages, the calendar. One child says a number, the others call the neighbour before and after, and the nearest ten. Do this with five numbers."},
 fl:[function(r){var k=ri(r,0,2),n=ri(r,2,48);if(k===0)return N("after "+n+" comes …",n+1);if(k===1)return N("before "+n+" comes …",n-1);return N("between "+(n-1)+" and "+(n+1)+" is …",n)},
     function(r){if(r()<.6){var u=pk(r,[1,2,3,4,6,7,8,9]),n=ri(r,1,9)*10+u;return N("round "+n+" to the nearest ten",Math.round(n/10)*10)}var t=pk(r,[1,2,3,4,6,7,8,9]),m=ri(r,1,9)*100+t*10+ri(r,0,9);return N("round "+m+" to the nearest hundred",Math.round(m/100)*100)},
     function(r){var k=ri(r,0,2);if(k===0){var a=ri(r,1,19)*10+pk(r,[1,2,3,4,6,7,8,9]);return N("round "+fmt(a/10)+" to a whole number",Math.round(a/10))}if(k===1){var b=ri(r,10,99)*10+pk(r,[1,2,3,4,6,7,8,9]);return N("round "+fmt(b/100)+" to one decimal place",Math.round(b/10)/10)}var c=ri(r,11,98)*1000+pk(r,[1,2,3,4,6,7,8,9])*100;return N("round "+c+" to the nearest thousand",Math.round(c/1000)*1000)}],
 lvl:fl("Count: which number comes before, and which after?","Which round neighbour is it closest to? 5 or more: round up.","Look only at the digit to the right of the place you're rounding to."),
 tip:["Even house numbers are on one side of the street, odd ones on the other. So your neighbours aren't your number plus 1.","Numbers in the news are almost always rounded: 'just over 67 million people' says enough.","If you round and estimate before you calculate, you can see at once when a calculator answer is nonsense. It's the most important check there is."],
 more:[
  [["Which number comes after 29?",["30","20"],"After 29 the ten is full. Then comes 30."],
   ["Which number is bigger?",["21","12"],"21 has two tens, 12 only one."]],
  [["Why would you estimate 398 + 203 first?",["Then you know the answer should be about 600","Then you don't need to calculate any more","Because the exact answer doesn't matter"],"400 + 200 = 600. If your exact answer comes out at 501 or 6001, you know something went wrong."],
   ["Between which two hundreds is 468?",["400 and 500","460 and 470","300 and 400"],"And it's closer to 500, because 68 is more than half of 100."]],
  [["A calculator says 49 × 21 = 10,029. How can you see straight away that it's wrong?",["50 × 20 = 1000, so it should be about 1000","The answer is odd","The answer has too few digits"],"Estimating takes two seconds and catches typing mistakes. The right answer is 1029."],
   ["You round 2.449 to one decimal place. What do you get?",["2.4","2.5"],"Only the first digit after the rounding place counts: the 4. You mustn't round to 2.45 first and then again."]]]},
{id:"mix",ico:"🌪️",dom:"all mixed up",title:"All mixed up",
 truc:["Look at the sign first: is it adding or taking away? Then choose your trick: number bonds, doubles or first to 10.",
       "Look at what kind of sum it is first. Times: find the table fact or swap it round. Divide: which times sum goes with it? Don't guess: if you don't know it, work it out from a fact you do know.",
       "Mixed practice is harder than practising in a row, and that's exactly why you remember it better. Look at the sign, choose the helping fact, and check a division with the times sum."],
 act:{out:"Stand in a circle. Throw (or point) an imaginary ball to someone and call a sum. They answer and pass it on with a new sum of a different kind: after an add comes a take-away, after a times comes a divide. Keep going for a minute.",in:"Stand in a circle. Point at someone and call a sum. They answer and pass it on with a sum of a different kind. Keep going for a minute."},
 fl:[function(r){var k=ri(r,0,3),a,b;if(k===0){a=ri(r,0,10);return N(a+" + … = 10",10-a)}if(k===1){a=ri(r,1,10);return N("double "+a,2*a)}if(k===2){a=ri(r,2,9);b=ri(r,1,10-a);return N(a+" + "+b,a+b)}a=ri(r,4,10);b=ri(r,1,a);return N(a+" − "+b,a-b)},
     function(r){var t=ri(r,2,10),k=ri(r,2,10);return r()<.5?N(k+" × "+t,k*t):N((k*t)+" ÷ "+t,k)},
     function(r){var k=ri(r,0,2),t,n;if(k===0){n=ri(r,2,15);return N(n+" × "+n,n*n)}t=ri(r,6,12);n=ri(r,6,12);return k===1?N(n+" × "+t,n*t):N((n*t)+" ÷ "+t,n)}],
 lvl:fl("Look at the sign first. Then choose your trick.","What kind of sum is it? Find the table fact that goes with it.","Look at the sign, choose the helping fact and check."),
 tip:["Top athletes train mixed up too: never ten times in a row the same exercise.","You remember something best if you had nearly forgotten it and then recall it again. That's why quick refreshers work.","Five minutes' practice a day works better than half an hour a week. That's called spaced practice, and it works for everything you want to remember."],
 more:[
  [["When do you really know a sum well?",["when you know it straight away","when you can count it out"],"Counting is a good start. Knowing it straight away comes from practising often."],
   ["What helps most to remember sums?",["practising a little every day","practising once for a very long time"],"Short and often works best. Another round tomorrow!"]],
  [["What's the difference between working out a sum and knowing it?",["Knowing is instant, working out takes thinking steps","There's no difference","Working it out is always wrong"],"What you know instantly takes no brain power. You save that for the hard part of a problem."],
   ["Why is mixed practice useful?",["You have to choose which trick fits every time","It's quicker","You don't need to practise as much"],"A real problem doesn't tell you which table you need. So choosing needs practice too."]],
  [["Why does knowing your tables help with a hard word problem?",["Your working memory stays free for the reasoning","Then you don't need to read the problem","Then the answer is always a whole number"],"Your working memory can only hold a few things at once. What's automatic takes up no space there."],
   ["Which practice plan remembers best?",["Four lots of five minutes, spread over the week","Once for twenty minutes","Only the night before the test"],"Spaced practice beats cramming in every study. Forgetting a little and recalling again makes the memory stronger."]]]}
];
var KORT={
 splits:{t:["Ten together: 7 and 3. Or 6 and 4.","A hundred together: 30 and 70. Just like 3 and 7.","Count on in two jumps: 375 → 400 → 1000."],doe:"Hold up 10 fingers together. Fold 3 down!"},
 dubbel:{t:["Double is the same thing twice: 4 + 4 = 8.","Double 35: first 30, then 5. Together 70.","Split the number: double 2.5 is 4 + 1 = 5."],doe:"Jump 4 times. Now double!"},
 tien:{t:["8 + 5: first to 10, then the rest. That's 13.","47 + 8: first to 50, then 5 more. That's 55.","398 + 25: do 400 + 25, then take 2 away."],doe:"Jump 8 times. Then to 10. And 3 more!"},
 min:{t:["9 − 7: think 7 and how many make 9? That's 2.","100 − 37: count on. 37 → 40 → 100. That's 63.","1000 − 275: 275 → 300 → 1000. That's 725."],doe:"Walk 10 steps. Now 4 back. Where are you?"},
 sprong:{t:["How big is the jump? 5, 10, 15, 20.","How big is the jump? 25, 50, 75, 100.","Find the jump. It can go back too: 10, 7, 4, 1."],doe:"Jump and count: 5, 10, 15, 20, 25!"},
 tafela:{t:["Times 2 is double. Times 10: a 0 on the end.","Swap it if that's easier: 3 × 4 = 4 × 3.","12 × 7 = 10 × 7 + 2 × 7 = 84."],doe:"Stamp the 2 times table, up to 20."},
 tafelb:{t:["3 × 4 is 3 groups of 4: 4, 8, 12.","7 × 8 = 56. Think 5, 6, 7, 8.","Times 12 is times 10 plus times 2."],doe:"Clap the 3 times table, up to 30."},
 deel:{t:["10 ÷ 2 is sharing fairly. Each gets 5.","42 ÷ 7? How many 7s make 42? 6.","108 ÷ 12? How many 12s make 108? 9."],doe:"Split your group fairly into two."},
 nul:{t:["3 + 2 = 5, so 30 + 20 = 50.","Times 10: the digits move up. 47 becomes 470.","Times 10: 3.4 becomes 34. Divided by 100: 47 becomes 0.47."],doe:"Count in tens to 100. A jump at every ten!"},
 weet:{t:["6 + 7 is 6 + 6 and 1 more. That's 13.","A quarter is half of a half. A quarter of 60 is 15.","1/4 = 25% = 0.25. And 1/5 = 20% = 0.2."],doe:"Half of the group sits down."},
 woord:{t:["One letter for every sound: c-a-t, d-o-g.","Short sound? Double it: run → running.","Can you say 'it is'? Then write it's."],doe:"Write your name big in the air."},
 buur:{t:["Before 14 comes 13. After 14 comes 15.","47 is closest to 50. 5 or more: round up.","Look at the next digit: 3.47 becomes 3.5."],doe:"Stand in a row, from smallest to tallest."},
 mix:{t:["Look first: is it plus or minus?","Look first: is it times or divide?","Look at the sign first. Use a fact you know."],doe:"Ten jumps on the spot. Count out loud!"}
};
S.forEach(function(m){m.kort=KORT[m.id].t;m.doe=KORT[m.id].doe});
var KERN={kort:["splits","dubbel","tien","sprong","tafela","woord"],vast:["splits","tafela","woord"]};
return{lang:"en",T:T,TYPES:TYPES,TIK:TIK,NOOR:NOOR,ROOMS:ROOMS,OPEN:OPEN,OPEN0:OPEN0,CLIFF:CLIFF,CLIFFLAST:CLIFFLAST,REVEAL:REVEAL,REVEAL0:REVEAL0,S:S,KORT:KERN.kort,VAST:KERN.vast,TAFELS:TAFELS,FLN:[4,6,8],FREE:false,
  LEADNOTE:"The children hardly need to read: one short line per spot and then three rounds of practice. Turn reading aloud on for ages 7–8. Pass the phone on after every sum, so every child gets a turn. A wrong sum comes back by itself. The score card shows the stars per spot: one star means more practice. The explanations, movement ideas and discussion questions below are for you.",
  LES:[
   {intro:["Tell the story of Mr Tik's bike lock and ask: which sum do you know without counting? Let a few children give one. That's called knowing something by heart.","Practise number bonds to 10 together with ten fingers: hold some up, the class calls how many are folded down.","Teams of 3–5 with an adult, one phone per team, enter the case code. Turn reading aloud on. Agreement: take turns to answer, and only help when someone asks."],
    na:["Which trick did you find most useful? Let a child show it.","Look at the score cards: which spot had only one star? Choose one with the class and practise it for three minutes every day this week.","Make practice cards: every child writes three sums that aren't automatic yet on a card, with the answer on the back. Practise in pairs.","Homework: show someone at home the number bonds to 10, and ask which sum they still have to count out."],
    doelen:"Ages 7–8: number bonds to 10 known by heart, addition and subtraction within 10 known and within 20 fluent, doubling and halving, counting in 2s, 5s and 10s, first times tables (1, 2, 5, 10), numbers before and after. Spelling: short regular words, one letter for every sound."},
   {intro:["Ask: what's the difference between working out a sum and knowing it? Let them work out 7 × 8 first (how do you do it?) and then tell them the memory trick 5-6-7-8.","Explain: three rounds at every spot (type, true or false, choose). A wrong sum comes back: that's not a punishment, it's exactly the point.","Teams of 3–5, one phone per team, enter the case code. Agreement: the phone is passed on after every sum, and right first, then fast."],
    na:["Put the teams' stars side by side: at which spot did it go most smoothly, at which most slowly? That's the practice programme for the coming weeks.","Let teams explain a helping fact: how do you get from a sum you know to one you don't?","Make a times table card for every child: green for what's instant, orange for what needs a helping fact, red for what doesn't work yet. Repeat after two weeks.","Going further: let children invent their own memory trick for their hardest table fact and put them on the wall."],
    doelen:"Ages 8–10: addition and subtraction within 100 fluent, times tables up to 10 × 10 known by heart, division facts fluent, multiplying and dividing by 10 and 100, half and quarter, rounding to the nearest ten and hundred. Spelling: doubling before -ing and -ed, dropping the magic e, plurals with -ies."},
   {intro:["Ask: why would you still practise times tables at age 11? Show a word problem and discuss where your working memory fills up if you have to work out the basics.","Discuss spaced practice: five minutes a day works better than half an hour a week. Let pupils predict at which spot they'll be fastest.","Teams of 3–5, one phone per team, enter the case code. Agreement: the phone is passed on after every sum; whoever isn't answering estimates whether the answer can be right."],
    na:["Compare the prediction with the result: at which spot was the difference? What does that say about what you think you can do and what you really know by heart?","Build the fraction–percentage–decimal table together (1/2, 1/4, 3/4, 1/5, 1/10, 1/8) and put it up. Which do you use for discounts, which for chances?","Homophones: let teams make their own decision chart (their/there/they're, its/it's) and test it on five sentences from another team.","Going further: make a personal practice plan for two weeks (what, how often, how do you check) and evaluate it afterwards."],
    doelen:"Ages 10–12: the four operations up to 1000 and with simple decimals fluently in your head, times tables up to 12 × 12 and helping facts, multiplying and dividing by 10, 100 and 1000, converting common fractions, percentages and decimals, rounding and checking by estimating. Spelling: homophones, apostrophes for contractions, irregular past tenses."}
  ]}
})();
