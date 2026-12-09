/* Robot Bleep and the Missing Program – MiniMystery Education (coding without a computer, ages 4–12). Texts and code stations (EN). English version of data-nl.js. */
window.RB_DATA=(function(){
var Y=new Date().getFullYear();
var T={
  today:"Start today's case",extra:"Extra case",voice:"Read aloud",voiceOn:"Reading aloud is on",voiceOff:"Reading aloud is off",
  start:"Open the code station",next:"Next ▸",back:"Back",close:"Close",cancel:"Cancel",ok:"Check ▸",listen:"Read aloud",
  loc:"Where are you? The phone will ask for your location.",pois:"Miss Noor is looking for code stations nearby…",nomap:"The map service is busy. We'll play on a drawn map.",
  noGps:"This phone has no GPS.",denied:"Location is turned off. Turn it on in the settings, or play without a map.",fail:"That didn't work",
  corner:"Corner",task:"Station {i} of {n}",clue:"Command block {n} of {t}",
  near:"Next station in {d} m",warm:"Warm! {d} m to go",hot:"Hot! There's a station here",radarAll:"All the command blocks! Off to the program.",
  here:"Here's a code station",look:"Open the station",walk:"Walk there",gps:"We're really here (GPS isn't sure)",
  notebook:"Code book",nbK:"Command blocks",nbM:"Your measurements",nbNone:"Nothing found yet. Walk to the first station.",
  menu:"Menu",mBack:"Back to the case",mHome:"Pause, carry on later",mWipe:"Delete this case",mLead:"Leader's sheet",saved:"Saved. You can carry on later.",
  wipe:"Delete",wipeY:"Delete this case",wipeAll:"Delete everything (archive too)",wipeQ:"Delete case?",wipeT:"Your progress will be lost.",allQ:"Delete everything?",allT:"The case, the archive and the settings will be deleted.",allY:"Yes, delete everything",wiped:"Deleted",
  dH:"Enter a case code",dT:"With a case code, several phones play the same case: the same places, the same stations. That way each class or group gets one case for all its teams.",dGo:"Get the case",dBad:"We don't know that code. Codes start with RB.",
  demoCase:"Practice round · drawn town",demoTip:"Tap a place on the map: your group will walk there by itself.",
  howH:"How does it work?",
  won:"Bleep is working again",dipBtn:"Certificate (A4)",dipH:"Programmer Certificate",dipNote:"Print or save. One per team, or print one for every child.",leadBtn:"Leader's sheet",home:"Back to the start",dl:"Save",shareBtn:"Share",copied:"Copied",
  shareTxt:"We programmed Robot Bleep again! Case {c} · {s} · {m} min. ",missed1:"No hints: three stars.",
  pzT:"Talk it over together. One person types.",wrong:"Not quite. Work it out together again.",wrongHint:"Not quite. Use the hint, or work it out together again.",hintBtn:"💡 Hint",hintUsed:"Hint used",
  countGo:"Done ▸",photoGo:"📷 Take the photo",photoAgain:"Try again",photoOk:"That's the one! ▸",photoKeep:"The photo stays on this phone.",
  keyGet:"A command block:",tipH:"Code tip",
  finH:"Bleep's program",finT:"Every command block has a line number. Tap them from small to large. If the order is right, Bleep starts up again.",finT0:"Tap the blocks: the smallest number first.",finBad:"That isn't the smallest number left. Start again.",finHint:"The smallest number first. Only ones and zeros? Then it is binary: from right to left the places are worth 1, 2, 4, 8 and 16.",finHint0:"The smallest number first.",finNot:"Do all the stations first. {n} to go.",finOk:"Beep-beep! Program loaded. Bleep is working again.",
  stripT:"Case {c}",keysBar:"Command blocks",
  gbH:"In the building",gbT:"Choose the places in your school. The leader puts a card with a code at each place (print them from the leader's sheet). Teams go to the place and type the code.",gbNoCards:"Without cards (teams press 'We're here' themselves)",gbGo:"Start the case",gbMin:"Choose at least {n} places (or the places will repeat).",
  gbGoto:"Go to:",gbCode:"Type the code from the card at that place",gbHere:"We're here ▸",gbBad:"That code doesn't belong to this place. Have another look at the card.",gbCards:"Place cards (to put up)",gbCardT:"Code station",
  leadH:"Leader's sheet",leadT:"For the leader only. This sheet belongs to this case code: all teams with this code get exactly these stations.",leadTeams:"Team scores (keep track yourself)",leadTeam:"Team",leadDone:"Finished at",leadPrint:"Print",leadCode:"Case code",
  lvl:["ages 7–8","ages 8–10","ages 10–12","ages 4–6","ages 6–7"],
  nw:{6:"six",8:"eight",10:"ten"},
  clockQ:["What time is it on this clock?","What time is it on this clock? Type it like 8:15.","What time is it on this clock? Type it like 8:35."],
  kv:{fp:["Bike shed","Bus stop","Playground","Schoolyard","Bridge","Park","Church","Square","Shop","Postbox","Kiosk","Bench"],
    all:"All the command blocks! Off to the program.",near:"Station in {d} m",cold:"Cold… try walking another way",cool:"Lukewarm. It's getting closer",warm:"Warm! Well done!",hot:"HOT! Look around you!",here:"Here's a code station",first:"Start walking, the compass will show the way",noDir:"Walk a little way, then the compass will know the direction",
    map:"Map",kids:"Story map",mapTip:"The real map. Tap Story map for the children's drawing.",goDemo:"We're (pretend) walking to {p}…",inSteps:"{n} steps to go",
    mNoMap:"Carry on without a map (same case)",switched:"Carrying on without a map. Same case, same stations.",virtOut:"We couldn't find a map of the area. You'll walk on the story map: the arrow and warm/cold will show the way.",
    noMapQ:"No location today?",noMapT:"The phone isn't giving a location. You can play the same case without a map: the stations then come one after another, and you walk to a new spot yourselves.",noMapGo:"Carry on without a map",
    inH:"Indoors: walking on the spot",inT:"You're walking on the story map. Walk on the spot (or around the room) with the phone in your hand; every step counts. If that doesn't work, the steps will walk by themselves.",inSensor:"Count real steps",inTempo:"Steps walk by themselves",inNoSensor:"No motion sensor found. The steps will now walk by themselves."}
};
var TYPES={kerk:"the church",hotel:"the hotel",bank:"the bank",apotheek:"the chemist's",cafe:"the café",bieb:"the library",park:"the park",school:"the school",kunst:"the artwork",tank:"the petrol station",winkel:"the shop",halte:"the bus stop",post:"the postbox",bankje:"the bench",hoek:"the corner"};
var TIK="Mr Tik",NOOR="Miss Noor",NUL="Robot Bleep";
var ROOMS=["The hall by the entrance","The assembly hall","The gym","The library or reading corner","The stairs","By the staff room","The kitchen","The playground","An infants' classroom","An upper-school classroom","By the head teacher's office","The bike shed","The indoor play room","The coat pegs"];
var OPEN={
  school:"BEEP… beep… Robot Bleep is standing still in the middle of the square. His program is gone: all the command blocks have fallen out of his memory and rolled off into the neighbourhood. \"Without a program I don't know what to do,\" he says quietly. A robot only does exactly what you tell it. There is a code station at {N} spots. There you learn to think like a programmer: step by step, in the right order, and fixing mistakes. Every station gives one command block back. With all the blocks in order, from small to large, Bleep will start up again.",
  bso:"BEEP… beep… Robot Bleep is standing still. His program is gone! The command blocks have fallen out of his memory. \"Who will program me again?\" There is a code station at {N} spots. There you think like a programmer: step by step. Every station gives one command block back. All the blocks from small to large: then Bleep works again."
};
var OPEN0={
  school:"Robot Bleep is standing still! His program is gone. There is a code station at {N} spots. There you play robot and programmer. Every station gives a block back. All the blocks in order: then Bleep works again.",
  bso:"Robot Bleep is standing still! His program is gone. There is a code station at {N} spots. Every station gives a block back. All the blocks in order: then Bleep works again!"
};
var CLIFF=["Bleep saves the block in his memory. Beep!","Well thought out, step by step.","Another command block. Keep it in the code book.","There, behind the post, another block is flashing!","That's how a real programmer thinks.","Bleep's eyes are starting to glow a little. On we go!"];
var CLIFFLAST="That was the last code station! Now put all the command blocks from small to large.";
var REVEAL={
  school:"<p>The last block clicks into place. Bleep's eyes light up. \"Beep-beep! Program loaded.\"</p><p>He spins round, takes three steps and bows. \"You didn't repair me,\" he says. \"You programmed me. That is much cleverer.\"</p><p>Miss Noor laughs. \"Step by step. That's how it's done.\"</p>",
  bso:"<p>The last block clicks into place. \"Beep-beep! Program loaded.\" Bleep does a little dance!</p><p>\"You are real programmers!\"</p><p>Mr Tik gives the command: \"Bleep, fetch the lemonade.\" And he does.</p>"
};
var REVEAL0={
  school:"<p>Beep-beep! Bleep is working again.</p><p>\"You programmed me,\" he says. \"Step by step!\"</p><p>Miss Noor gives a thumbs up.</p>",
  bso:"<p>Beep-beep! Bleep is working again.</p><p>\"You are real programmers!\" he calls.</p><p>Mr Tik cheers!</p>"
};
var st=function(id,ico,dom,title,intro,out,inn,tip,lvl,more){return{id:id,ico:ico,dom:dom,title:title,intro:intro,act:{out:out,in:inn||out},tip:tip,lvl:lvl,more:more}};
var tx=function(q,a,hint){return{kind:"text",q:q,a:[].concat(a),hint:hint}};
var KEYS=[[2,3,5,6,8,9,11,12,14,15,17].map(function(n){return{s:"line "+n,v:n}}),
 [10,20,35,40,55,60,75,80,95,110,125].map(function(n){return{s:"line "+n,v:n}}),
 [["00011", 3], ["00101", 5], ["00110", 6], ["01001", 9], ["01010", 10], ["01100", 12], ["10001", 17], ["10010", 18], ["10100", 20], ["11000", 24], ["11011", 27], ["11110", 30]].map(function(a){return{s:a[0],v:a[1]}})];
var ch=function(q,a,hint,opts){return{kind:"choice",q:q,c:opts,a:a,hint:hint}};
var pics=function(q,a,hint,o1,o2){return{kind:"choice",q:q,c:[{e:o1[0],t:o1[1]},{e:o2[0],t:o2[1]}],a:a,hint:hint}};

var S=[
st("opdracht","🤖","giving commands","Play robot","BEEP! Robot Bleep has lost his program: all the command blocks have fallen out of his memory. A robot does exactly what you say, no more and no less. Can you think like a programmer?",
 "One child is the robot, another the programmer. Send the robot to a tree or post using only these commands: step forward, turn left, turn right. The robot does nothing by itself!","One child is the robot, another the programmer. Send the robot to the door using only these commands: step forward, turn left, turn right. The robot does nothing by itself!",
 ["A robot does exactly what you say.","A program is a list of commands that a computer carries out step by step.","A step-by-step plan that always leads to the solution is called an algorithm. A recipe and a set of directions are algorithms too."],
 [pics("What does a robot do?",0,"It doesn't think for itself.",["📋","what you say"],["💭","what it wants"]),
  ch("What is a program?",1,"Step by step.",["a kind of robot","a list of commands for a computer","a screen"]),
  ch("What do you call a step-by-step plan that always leads to the solution?",0,"A recipe is one too.",["an algorithm","a bug","a pixel"])],
 [[["Can a robot decide for itself what to do?",["no, someone programs it","yes, always"],"A person writes the program."]],[["Who writes a program?",["a programmer","a postman"],"Programming is thinking up commands and writing them down."]],[["Which is also an algorithm?",["a recipe for pancakes","a photo of a pancake"],"A recipe is a step-by-step plan."]]]),
st("volgorde","🔢","the right order","First this, then that","Bleep did everything in a muddle: first his shoes, then his socks. In a program the order matters.",
 "Act out 'putting on a coat' in steps. One child says the steps, the other does them in exactly that order. What happens if you swap two steps?","Act out 'washing your hands' in steps. One child says the steps, the other does them in exactly that order. What happens if you swap two steps?",
 ["First your socks, then your shoes.","In a program the order matters. Swap two steps and it goes wrong.","A computer carries out commands from top to bottom, one at a time. That is called a sequence."],
 [pics("What do you put on first?",0,"Otherwise it won't fit.",["🧦","your socks"],["👟","your shoes"]),
  ch("You are making a cheese sandwich. What is the first step?",0,"Without it there is nothing to put cheese on.",["get the bread","put the cheese on","eat it"]),
  ch("A program says: 1. walk 2 steps, 2. turn round, 3. walk 2 steps. Where do you end up?",1,"Act it out.",["2 steps further on","where you started","4 steps further on"])],
 [[["What do you do first?",["toothpaste on the brush","brush"],"Otherwise you brush without toothpaste."]],[["What happens if you swap two steps?",["it can go wrong","nothing ever changes"],"The order matters."]],[["How does a computer run a program?",["step by step, from top to bottom","everything at once in a muddle"],"That is called a sequence."]]]),
st("herhaling","🔁","repeating","Once more!","A robot never gets tired. It can do something a hundred times without grumbling. Programmers make clever use of that.",
 "Run this program: repeat 4 times: 2 steps forward, quarter turn to the right. What shape did you walk?","Run this program: repeat 4 times: 1 step forward, quarter turn to the right. What shape did you walk?",
 ["Again, and again: that is repeating.","With 'repeat 4 times' you only have to write a command once. That is called a loop.","A loop makes a program shorter and clearer. Four times forward-and-turn draws a square."],
 [pics("What is repeating?",0,"The same thing each time.",["🔁","doing it again"],["🛑","stopping"]),
  tx("Repeat 3 times: clap 2 times. How many times do you clap altogether?",["6"],"3 times 2."),
  ch("Repeat 4 times: walk forward, make a quarter turn. What shape do you walk?",0,"Four equal sides, four corners.",["a square","a triangle","a circle"])],
 [[["Jump 3 times. How many times do you jump?",["3 times","once"],"Repeating is counting."]],[["What do you call a piece of program that repeats?",["a loop","a knot"],"It goes round and round."]],[["Repeat 3 times: walk forward, turn 120 degrees. What shape?",["a triangle","a square","a hexagon"],"3 times 120 is 360 degrees."]]]),
st("alsdan","🚦","if… then…","If… then…","A clever robot can choose. If there is a wall, then it turns round. Otherwise it drives on.",
 "Agree: if I clap, then you jump. If I stamp, then you crouch. Otherwise you stand still. Play it and make it faster and faster. Make up a rule of your own.","Agree: if I clap, then you stand up. If I stamp, then you sit down. Otherwise you stay still. Play it and make it faster and faster. Make up a rule of your own.",
 ["If it rains, then you take an umbrella.","A computer can choose with if… then… Otherwise it does something else. That is called a condition.","A condition is true or false. That is how a program reacts to what happens: if the sensor sees something, then the robot stops."],
 [pics("If it rains, then you take…",0,"You want to stay dry.",["☂️","an umbrella"],["🕶️","sunglasses"]),
  ch("If the light is red, then you…",0,"Think of traffic.",["wait","walk on","start running"]),
  ch("Rule: if the number is even, then you clap, otherwise you stamp. The number is 7. What do you do?",1,"Is 7 even?",["clap","stamp","nothing"])],
 [[["If you are hungry, then you…",["eat","sleep"],"If… then…"]],[["If the door is shut, then you…",["open it first","walk straight through it"],"The robot has to look first."]],[["What can a condition be?",["true or false","a little bit true"],"A computer only knows yes or no."]]]),
st("fout","🐞","finding mistakes","The bug","Even the best programmer makes mistakes. The secret: find the mistake, fix it and try again.",
 "One child gives a route in commands to something you can see, but secretly puts in one mistake. The robot follows it. Who finds the mistake?","One child gives a route in commands to the door or the board, but secretly puts in one mistake. The robot follows it. Who finds the mistake?",
 ["A mistake? No problem! Find it and fix it.","A mistake in a program is called a bug. Finding and fixing mistakes is called debugging.","Programmers test their program step by step. That way you see exactly at which line it goes wrong."],
 [pics("It goes wrong. What do you do?",0,"No need to give up.",["🔍","look for the mistake"],["😭","cry"]),
  ch("What is a mistake in a program called?",2,"It is also a little creature.",["a mouse","a virus","a bug"]),
  ch("The robot has to go 3 steps to the door, but bumps into a table after 2 steps. What is a good fix?",1,"Change the program.",["Push harder","Send it round the table first","Switch the robot off"])],
 [[["Is making a mistake bad?",["no, you learn from it","yes, very bad"],"Every programmer makes mistakes."]],[["What is debugging?",["finding and fixing mistakes","playing a game"],"A bug is a mistake in a program."]],[["What is the quickest way to find a mistake?",["test step by step","throw everything away and start again"],"Then you see at which step it goes wrong."]]]),
{id:"tellen",ico:"👣",dom:"programming a route",title:"How many steps?",intro:"A robot doesn't know where the door is. You have to say exactly how many steps it must take.",
 act:{out:"Choose a point nearby: a post, a tree or a fence. The robot (a child) walks there with normal steps. The programmer counts out loud.",in:"The robot (a child) walks with normal steps from one wall to the other. The programmer counts out loud."},
 tip:["Count the steps out loud.","A program has a number in it: walk 8 steps. Then the robot knows exactly how far.","A number you fill in in a command is called a parameter. Change the number and the same program does something different."],
 lvl:[{kind:"count",pre:"How many steps did the robot take?",fn:function(x){return{kind:"choice",q:x+" steps. Is that more or fewer than 10?",c:[{e:"🔼",t:"More than 10"},{e:"🔽",t:"Fewer than 10"}],a:x>10?0:1}},hint:"Count to 10. Did you have more?"},
      {kind:"count",pre:"How many steps did the robot take?",fn:function(x){return{q:"The robot walks "+x+" steps there and "+x+" steps back. How many steps is that altogether?",a:[String(x*2)]}},hint:"The same distance twice."},
      {kind:"count",pre:"How many steps did the robot take?",fn:function(x){return{q:"Repeat 4 times: walk "+x+" steps. How many steps does the robot walk in total?",a:[String(x*4)]}},hint:"4 times the number of steps."}],
 more:[[["What does the robot need to know?",["how many steps","what colour the sky is"],"Otherwise it walks too far."]],[["The robot walked too far. What do you change?",["the number in the command","the colour of the robot"],"Fewer steps."]],[["What is the number in 'walk 8 steps' called?",["a parameter","a pixel","a bug"],"You can change it without changing the command."]]]},
st("patroon","🧩","patterns","Can you see the pattern?","Computers love patterns. If you can see the pattern, you know what comes next.",
 "Look for a pattern around you: paving, a fence, windows, stripes. What repeats? Then make your own clapping pattern: clap, clap, stamp…","Look for a pattern in the classroom: the floor, the curtains, a jumper. What repeats? Then make your own clapping pattern: clap, clap, stamp…",
 ["Red, blue, red, blue: that is a pattern.","If you see a pattern you can predict what comes next. Computers are very good at that.","Recognising patterns is the basis of smart computers: that is how a computer learns to tell a cat from a dog."],
 [pics("Red, blue, red, blue. What comes next?",0,"It keeps starting again.",["🔴","red"],["🟢","green"]),
  tx("2, 4, 6, 8… Which number comes next?",["10"],"Add 2 each time."),
  tx("1, 2, 4, 8, 16… Which number comes next?",["32"],"Times 2 each time.")],
 [[["What is a pattern?",["something that repeats","something that never comes back"],"Like the stripes on a zebra."]],[["5, 10, 15, 20… What comes next?",["25","21","30"],"Add 5 each time."]],[["1, 4, 9, 16… What comes next?",["25","20","32"],"The square numbers: 5 × 5."]]]),
st("sorteren","📊","sorting","In a row","A computer finds one name among millions in a flash. That only works if everything is neatly sorted.",
 "Without talking, line up from shortest to tallest. Can you also do it by birthday, with January at the front? How did you go about it?","Without talking, line up from shortest to tallest. Can you also do it by birthday, with January at the front? How did you go about it?",
 ["From small to big: that is sorting.","A computer sorts by comparing two things at a time and swapping them if needed.","There are many ways to sort. With a thousand things a clever way needs far fewer comparisons than a clumsy one."],
 [pics("From small to big: who is at the front?",0,"The smallest first.",["🐭","the mouse"],["🐘","the elephant"]),
  ch("How does a computer sort?",0,"It can only look at two things at once.",["by comparing two things at a time","by guessing","by looking at everything at once"]),
  ch("You are looking for a word in a dictionary. What is quickest?",1,"The book is in alphabetical order.",["Start at page 1","Open it in the middle and choose: before or after","Flick through at random"])],
 [[["Which is bigger?",["an elephant","a mouse"],"Comparing is the first step."]],[["Why is a sorted list handy?",["you find things faster","it is longer"],"Think of the class register in alphabetical order."]],[["How many times must you halve a list of 16 until 1 is left?",["4 times","8 times","16 times"],"16, 8, 4, 2, 1."]]]),
st("sensor","👁️","sensors","Feel, see, hear","Bleep has no eyes or ears, but sensors. With them he notices what is happening around him.",
 "One child is the robot with eyes closed. Another is the sensor and says 'beep' when something is in the way. The robot stops at every beep. Walk five steps like this, slowly.","One child is the robot with eyes closed. Another is the sensor and says 'beep' when something is in the way. The robot stops at every beep. Walk five steps like this, slowly.",
 ["A robot senses with sensors, like you with your eyes and ears.","A sensor measures something: light, distance, sound or heat. The program decides what the robot does with it.","Input, processing, output: the sensor gives input, the program processes it and the motor or screen gives output."],
 [pics("What do you see with?",0,"You have two of them.",["👀","with your eyes"],["👂","with your ears"]),
  ch("Which sensor makes an outside light come on when it gets dark?",0,"It measures how light it is.",["a light sensor","a thermometer","a microphone"]),
  ch("A robot vacuum cleaner bumps and turns round. What is the input here?",1,"What does it detect?",["the turning round","the bump sensor feeling something","the dust bag"])],
 [[["What do you hear with?",["with your ears","with your nose"],"Your ears are your sound sensors."]],[["What does a thermometer measure?",["the temperature","the sound"],"A sensor for hot and cold."]],[["What is output on a computer?",["the screen","the keyboard","the mouse"],"Keyboard and mouse are input."]]]),
st("binair","💡","on and off","On or off","Deep inside, a computer only knows two things: on and off. With those it makes every number, letter and picture.",
 "Count on your fingers like a computer: thumb = 1, first finger = 2, middle finger = 4, ring finger = 8. Hold up the right fingers for the number 3. And for 5? And 9?","Count on your fingers like a computer: thumb = 1, first finger = 2, middle finger = 4, ring finger = 8. Hold up the right fingers for the number 3. And for 5? And 9?",
 ["A lamp is on or off.","A computer calculates with only 1 and 0: on and off. That is called binary.","In binary every place is worth twice as much: 1, 2, 4, 8, 16. The number 101 is 4 + 1 = 5."],
 [pics("It is dark in the room. The lamp is…",0,"You can't see a thing.",["🌑","off"],["💡","on"]),
  ch("Which two digits does a computer calculate with?",0,"On and off.",["0 and 1","1 and 2","0 and 9"]),
  tx("Binary: the places are worth 8, 4, 2 and 1. Which ordinary number is 1010?",["10"],"8 + 2.")],
 [[["How many positions does a light switch have?",["2","5"],"On and off."]],[["What is one on/off piece in a computer called?",["a bit","a bot","a bat"],"Eight bits together are called a byte."]],[["How many different numbers can you make with 3 bits?",["8","3","6"],"2 × 2 × 2: from 0 to 7."]]]),
st("geheim","🔐","secret code","Secret code","Bleep sends his messages in secret code. Only someone who knows the key can read them.",
 "Make a secret code: every letter moves one place on (A becomes B, B becomes C). Whisper a short word in code to someone else. Can they crack it?","Make a secret code: every letter moves one place on (A becomes B, B becomes C). Write a short word in code on the table with your finger. Can someone else crack it?",
 ["Only someone who knows the key can read a secret message.","Encrypting means changing a message with a rule: the key. Without the key it can't be read.","Computers encrypt messages and passwords so nobody can read along. A strong password is long and can't be guessed."],
 [pics("Who may know your secret?",0,"Not everyone.",["🤝","someone you trust"],["📢","everyone"]),
  tx("Every letter moves one place on in the alphabet. What does CAT become?",["DBU"],"C becomes D, A becomes B, T becomes U."),
  ch("Which password is the strongest?",2,"Long and impossible to guess.",["123456","your pet's name","a long sentence with numbers and symbols"])],
 [[["Do you tell everyone your password?",["no","yes"],"Only your parents or carers."]],[["What do you need to read a secret code?",["the key","glasses"],"The key is the rule of the code."]],[["Every letter has moved 1 place on. The secret word is IBM. What was the word before?",["HAL","JCN","IBM"],"I was H, B was A, M was L."]]]),
st("netwerk","🌐","the network","Message on its way","Bleep talks to other robots over a network. That is how a message travels round the world in an instant.",
 "Play internet: stand in a line. Pass a three-word message on in a whisper, from child to child. Does it arrive correctly? Then try it word by word.","Play internet: stand in a line. Pass a three-word message on in a whisper, from child to child. Does it arrive correctly? Then try it word by word.",
 ["A message travels from one computer to another.","The internet is a network: a huge number of computers that are connected and pass messages on.","A message is cut into small packets. Each packet finds its own way and at the other end they are put back together."],
 [pics("What can you use to video call Grandma?",0,"It has a screen.",["📱","a phone"],["🥄","a spoon"]),
  ch("What is the internet?",1,"Not one single thing.",["one very big computer","a huge number of connected computers","a cloud in the sky"]),
  ch("How does a photo travel over the internet?",0,"Not in one piece.",["in small packets that are put back together","as one big piece through a pipe","by post"])],
 [[["What can happen to a message in the line?",["it can change","it always gets better"],"That is why computers check every message."]],[["What connects computers without a wire?",["wifi","a rubber band"],"Wifi uses radio waves."]],[["What do you never just put on the internet?",["your address and your password","a drawing of a tree"],"What is online is hard to get rid of."]]]),
st("functie","📦","a command with a name","The Bleep dance","Clever programmers are a little bit lazy: whatever they need often, they give a name. Then they only have to write it once.",
 "Make up a dance of three moves together and give it a name, for example 'the Bleep'. From now on the programmer only calls the name. Run: Bleep, step, Bleep.","Make up a dance of three moves together and give it a name, for example 'the Bleep'. From now on the programmer only calls the name. Run: Bleep, step, Bleep.",
 ["One word for a whole dance: handy!","You can give a list of commands a name. Call the name and all the commands are carried out.","A named piece of program like that is called a function. You write it once and use it as often as you like."],
 [pics("Which is easier to remember?",0,"Short is handy.",["🏷️","one name"],["📜","ten separate commands"]),
  ch("Why do you give a list of commands a name?",0,"You use it often.",["then you only have to write it once","then the computer gets faster","you have to"]),
  tx("The function 'square' is made of 8 commands. You call it 3 times. How many commands does the robot carry out?",["24"],"3 times 8.")],
 [[["What do you do at the word 'wave'?",["wave","jump"],"One word, one agreed move."]],[["What is 'brushing your teeth' really?",["a name for a list of steps","one single step"],"Pick up, toothpaste, brush, rinse."]],[["What is a piece of program with a name called?",["a function","a bit","a sensor"],"You call the function by its name."]]]),
st("slim","🧠","programs all around us","Programs everywhere","It is not only robots that are programmed. Look around you: there are little computers in everything.",
 "Find three things that are programmed: a traffic light, a sliding door, a cash machine, a parking meter. What rule is inside? If…, then…","Find three things that are programmed: the school bell, the smartboard, the heating, the lift. What rule is inside? If…, then…",
 ["A sliding door opens by itself: someone programmed that.","Lots of machines have a little computer with a program: a washing machine, a traffic light, a lift.","A computer is fast and makes no calculating mistakes, but it understands nothing: it only does what the program says. People stay responsible."],
 [pics("Which door opens by itself?",0,"At the supermarket.",["🛒","the shop's sliding door"],["🏠","the front door at home"]),
  ch("A sliding door opens when you walk up to it. What rule is inside?",0,"If… then…",["If the sensor sees someone, then open","If it rains, then open","Open every minute"]),
  ch("What can a computer do better than a person?",1,"Think of sums.",["understand why something is funny","calculate very fast without mistakes","decide for itself what is right"])],
 [[["Who made the sliding door clever?",["a person","the door itself"],"Someone wrote the program."]],[["What is inside a washing machine?",["a little computer with a program","a tiny person"],"That is why you can choose a wash programme."]],[["Who is responsible for what a robot does?",["the people who make and use it","the robot itself"],"A robot only carries out its program."]]])
];
var ORDER_KORT=["opdracht","volgorde","herhaling","alsdan","fout","tellen"];
return{lang:"en",T:T,TYPES:TYPES,TIK:TIK,NOOR:NOOR,NUL:NUL,ROOMS:ROOMS,OPEN:OPEN,OPEN0:OPEN0,CLIFF:CLIFF,CLIFFLAST:CLIFFLAST,REVEAL:REVEAL,REVEAL0:REVEAL0,S:S,KORT:ORDER_KORT,KEYS:KEYS,FREE:false,
  LEADNOTE:"Coding without a computer: nothing is needed except room to walk. Every task works outdoors and indoors. In the robot game the robot walks slowly and only closes its eyes with a buddy alongside. Let children carry out commands literally, even when it goes wrong: finding and fixing the mistake is part of it. Ages 4–7 do an activity and three mini games at every spot, no reading needed. At 'How many steps?' the team types its own count.",
  LES:[
   {intro:["Ask: what is a robot? What can it do by itself and what not?","Briefly play 'teacher is the robot': the children give commands, you carry them out literally.","Teams of 4–6 with an adult, one phone per team, enter the case code. Turn reading aloud on."],
    na:["Which station was the most fun? What did the robot have to do?","What went wrong and how did you fix it?","Lay a route of arrow cards on the floor and let a child walk it.","Homework: explain in steps how you brush your teeth."],
    doelen:"Ages 7–8 (ages 4–7 play the game version): giving and following commands, the right order, repeating, if-then, finding mistakes. Computational thinking."},
   {intro:["Discuss: what is a program? Where do you find programs?","Together, write a program of five commands to walk from the door to the board. Test it.","Teams of 4–6, one phone per team, enter the case code. Agreement: take turns being robot and programmer."],
    na:["Let each team write a program for another team and test it: where is the bug?","Make a program shorter with 'repeat … times'.","Think up three if-then rules for a robot that tidies the classroom.","Going further: program a real robot or a block-based program (for example Scratch) if the school has one."],
    doelen:"Ages 8–10: algorithm, sequence, loop, condition, debugging, parameter, recognising patterns, sorting, sensors, the network. Computational thinking."},
   {intro:["Ask: can a computer think? Discuss the difference between calculating and understanding.","Revise binary counting with four children as bits (standing = 1, sitting = 0).","Teams of 4–6, one phone per team, enter the case code. Whoever isn't typing tests the answer."],
    na:["Let teams write their name in binary or in a shift code and crack each other's code.","Compare two ways of sorting ten cards: which needs fewer steps?","Discuss strong passwords and what you do and don't put online.","Going further: write a function 'square' and use it to draw a pattern."],
    doelen:"Ages 10–12: algorithm and function, combining loops and conditions, binary numbers, encryption and safe passwords, input-processing-output, networks and packets, responsibility with technology."}
  ]}
})();
