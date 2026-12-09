/* Inventor Pip and the Machine That Stopped – MiniMystery Education (hands-on science and technology, ages 4–12). Texts and experiment stations (EN). English version of data-nl.js. */
window.TP_DATA=(function(){
var Y=new Date().getFullYear();
var T={
  today:"Start today's case",extra:"Extra case",voice:"Read aloud",voiceOn:"Reading aloud is on",voiceOff:"Reading aloud is off",
  start:"Open the experiment station",next:"Next ▸",back:"Back",close:"Close",cancel:"Cancel",ok:"Check ▸",listen:"Read aloud",
  loc:"Where are you? The phone will ask for your location.",pois:"Miss Noor is looking for experiment stations nearby…",nomap:"The map service is busy. We'll play on a drawn map.",
  noGps:"This phone has no GPS.",denied:"Location is turned off. Turn it on in the settings, or play without a map.",fail:"That didn't work",
  corner:"Corner",task:"Station {i} of {n}",clue:"Gear {n} of {t}",
  near:"Next station in {d} m",warm:"Warm! {d} m to go",hot:"Hot! There's a station here",radarAll:"All the gears! Off to the machine.",
  here:"Here's an experiment station",look:"Open the station",walk:"Walk there",gps:"We're really here (GPS isn't sure)",
  notebook:"Lab book",nbK:"Gears",nbM:"Your measurements",nbNone:"Nothing found yet. Walk to the first station.",
  menu:"Menu",mBack:"Back to the case",mHome:"Pause, carry on later",mWipe:"Delete this case",mLead:"Leader's sheet",saved:"Saved. You can carry on later.",
  wipe:"Delete",wipeY:"Delete this case",wipeAll:"Delete everything (archive too)",wipeQ:"Delete case?",wipeT:"Your progress will be lost.",allQ:"Delete everything?",allT:"The case, the archive and the settings will be deleted.",allY:"Yes, delete everything",wiped:"Deleted",
  dH:"Enter a case code",dT:"With a case code, several phones play the same case: the same places, the same stations. That way each class or group gets one case for all its teams.",dGo:"Get the case",dBad:"We don't know that code. Codes start with TP.",
  demoCase:"Practice round · drawn town",demoTip:"Tap a place on the map: your group will walk there by itself.",
  howH:"How does it work?",
  won:"The machine is running again",dipBtn:"Certificate (A4)",dipH:"Inventor Certificate",dipNote:"Print or save. One per team, or print one for every child.",leadBtn:"Leader's sheet",home:"Back to the start",dl:"Save",shareBtn:"Share",copied:"Copied",
  shareTxt:"We got the Do-machine running again! Case {c} · {s} · {m} min. ",missed1:"No hints: three stars.",
  pzT:"Talk it over together. One person types.",wrong:"Not quite. Work it out together again.",wrongHint:"Not quite. Use the hint, or work it out together again.",hintBtn:"💡 Hint",hintUsed:"Hint used",
  countGo:"Done ▸",photoGo:"📷 Take the photo",photoAgain:"Try again",photoOk:"That's the one! ▸",photoKeep:"The photo stays on this phone.",
  keyGet:"A gear:",tipH:"Tech tip",
  finH:"The Do-machine",finT:"Every gear shows a number or a size. Tap them from small to large. If the order is right, the machine runs again.",finT0:"Tap the gears: the smallest number first.",finBad:"That isn't the smallest gear left. Start again.",finHint:"Watch the unit: 1 cm is 10 mm and 1 m is 1000 mm. Change everything to millimetres.",finHint0:"The smallest number first.",finNot:"Do all the stations first. {n} to go.",finOk:"Click, clack, whirr! The Do-machine is running again.",
  stripT:"Case {c}",keysBar:"Gears",
  gbH:"In the building",gbT:"Choose the places in your school. The leader puts a card with a code at each place (print them from the leader's sheet). Teams go to the place and type the code.",gbNoCards:"Without cards (teams press 'We're here' themselves)",gbGo:"Start the case",gbMin:"Choose at least {n} places (or the places will repeat).",
  gbGoto:"Go to:",gbCode:"Type the code from the card at that place",gbHere:"We're here ▸",gbBad:"That code doesn't belong to this place. Have another look at the card.",gbCards:"Place cards (to put up)",gbCardT:"Experiment station",
  leadH:"Leader's sheet",leadT:"For the leader only. This sheet belongs to this case code: all teams with this code get exactly these stations.",leadTeams:"Team scores (keep track yourself)",leadTeam:"Team",leadDone:"Finished at",leadPrint:"Print",leadCode:"Case code",
  lvl:["ages 7–8","ages 8–10","ages 10–12","ages 4–6","ages 6–7"],
  nw:{6:"six",8:"eight",10:"ten"},
  clockQ:["What time is it on this clock?","What time is it on this clock? Type it like 8:15.","What time is it on this clock? Type it like 8:35."],
  kv:{fp:["Bike shed","Bus stop","Playground","Schoolyard","Bridge","Park","Church","Square","Shop","Postbox","Kiosk","Bench"],
    all:"All the gears! Off to the machine.",near:"Station in {d} m",cold:"Cold… try walking another way",cool:"Lukewarm. It's getting closer",warm:"Warm! Well done!",hot:"HOT! Look around you!",here:"Here's an experiment station",first:"Start walking, the compass will show the way",noDir:"Walk a little way, then the compass will know the direction",
    map:"Map",kids:"Story map",mapTip:"The real map. Tap Story map for the children's drawing.",goDemo:"We're (pretend) walking to {p}…",inSteps:"{n} steps to go",
    mNoMap:"Carry on without a map (same case)",switched:"Carrying on without a map. Same case, same stations.",virtOut:"We couldn't find a map of the area. You'll walk on the story map: the arrow and warm/cold will show the way.",
    noMapQ:"No location today?",noMapT:"The phone isn't giving a location. You can play the same case without a map: the stations then come one after another, and you walk to a new spot yourselves.",noMapGo:"Carry on without a map",
    inH:"Indoors: walking on the spot",inT:"You're walking on the story map. Walk on the spot (or around the room) with the phone in your hand; every step counts. If that doesn't work, the steps will walk by themselves.",inSensor:"Count real steps",inTempo:"Steps walk by themselves",inNoSensor:"No motion sensor found. The steps will now walk by themselves."}
};
var TYPES={kerk:"the church",hotel:"the hotel",bank:"the bank",apotheek:"the chemist's",cafe:"the café",bieb:"the library",park:"the park",school:"the school",kunst:"the artwork",tank:"the petrol station",winkel:"the shop",halte:"the bus stop",post:"the postbox",bankje:"the bench",hoek:"the corner"};
var TIK="Mr Tik",NOOR="Miss Noor",NUL="Inventor Pip";
var ROOMS=["The hall by the entrance","The assembly hall","The gym","The library or reading corner","The stairs","By the staff room","The kitchen","The playground","An infants' classroom","An upper-school classroom","By the head teacher's office","The bike shed","The indoor play room","The coat pegs"];
var OPEN={
  school:"CRACK! Inventor Pip's great Do-machine has stopped. All the gears have jumped out and rolled off into the neighbourhood. \"Without gears it won't do a thing,\" Pip sighs. \"But anyone who thinks and works like an inventor will find them.\" There is an experiment station at {N} spots. There you do an experiment: first predict, then try, then explain. Every experiment gives one gear back. With all the gears in order, from small to large, the machine will run again.",
  bso:"CRACK! Inventor Pip's Do-machine has stopped. The gears have jumped out! \"Who will help me look?\" calls Pip. There is an experiment station at {N} spots. There you do an experiment: first predict, then try. Every experiment gives one gear back. All the gears from small to large: then the machine runs again."
};
var OPEN0={
  school:"Inventor Pip's Do-machine has stopped! The gears have jumped out. There is an experiment station at {N} spots. There you do an experiment. Every experiment gives a gear back. All the gears in order: then the machine runs again.",
  bso:"Inventor Pip's Do-machine has stopped! The gears are gone. There is an experiment station at {N} spots. Every experiment gives a gear back. All the gears in order: then the machine runs again!"
};
var CLIFF=["Inventor Pip clicks the gear into place.","Well predicted, well tested!","Another gear. Keep it in the lab book.","There, under the bush, another gear is shining!","That's how a real inventor thinks.","The machine is creaking a little already. On we go!"];
var CLIFFLAST="That was the last experiment station! Now put all the gears from small to large.";
var REVEAL={
  school:"<p>The last gear clicks into place. For a moment it is quiet. Then: click, clack, whirr! The Do-machine is running again.</p><p>\"Do you know an inventor's secret?\" asks Pip. \"First predict, then try. And if it goes differently from what you thought: try again.\"</p><p>Miss Noor nods. \"That is how technology works.\"</p>",
  bso:"<p>The last gear clicks into place. Click, clack, whirr! The Do-machine is running again!</p><p>\"You are real inventors!\" cheers Pip.</p><p>Mr Tik presses the button. Lemonade comes out.</p>"
};
var REVEAL0={
  school:"<p>Click, clack, whirr! The machine is running again.</p><p>\"You are real inventors,\" says Pip. \"Think first, then do!\"</p><p>Miss Noor gives a thumbs up.</p>",
  bso:"<p>Click, clack, whirr! The machine is running again.</p><p>\"You are real inventors!\" calls Pip.</p><p>Mr Tik cheers!</p>"
};
var st=function(id,ico,dom,title,intro,out,inn,tip,lvl,more){return{id:id,ico:ico,dom:dom,title:title,intro:intro,act:{out:out,in:inn||out},tip:tip,lvl:lvl,more:more}};
var tx=function(q,a,hint){return{kind:"text",q:q,a:[].concat(a),hint:hint}};
var KEYS=[[6,8,10,12,15,18,20,24,30,36,40].map(function(n){return{s:n+" teeth",v:n}}),
 [12,18,24,32,36,48,54,60,72,84,96].map(function(n){return{s:n+" teeth",v:n}}),
 [["45 mm", 45], ["0.3 m", 300], ["8 cm", 80], ["12 cm", 120], ["9 mm", 9], ["1.5 m", 1500], ["250 mm", 250], ["3 cm", 30], ["60 cm", 600], ["0.75 m", 750], ["1 m", 1000], ["20 mm", 20]].map(function(a){return{s:a[0],v:a[1]}})];
var ch=function(q,a,hint,opts){return{kind:"choice",q:q,c:opts,a:a,hint:hint}};
var pics=function(q,a,hint,o1,o2){return{kind:"choice",q:q,c:[{e:o1[0],t:o1[1]},{e:o2[0],t:o2[1]}],a:a,hint:hint}};

var S=[
st("vallen","🍂","gravity","Everything falls down","CRACK! Inventor Pip's Do-machine has stopped. All the gears have jumped out. Do experiments like a real inventor and you will find them. First: predict. Then: try it!",
 "Pick up a small stone and a leaf. Predict: which one hits the ground first? Let them go together from the same height.","Take a rubber and a sheet of paper. Predict: which one hits the ground first? Let them go together. Then scrunch the paper into a ball and try again.",
 ["Everything falls down. That is because of gravity.","The Earth pulls on everything. Air slows down light, flat things: that is why a leaf flutters.","Without air all things fall equally fast, heavy or light. On the Moon a hammer and a feather land together."],
 [pics("Which one hits the ground first?",0,"Just try it.",["🪨","the stone"],["🍂","the leaf"]),
  ch("Why does a leaf fall more slowly than a stone?",1,"The leaf is flat and light.",["The Earth doesn't pull on it","The air slows it down","It is green"]),
  ch("On the Moon you drop a hammer and a feather together. What happens?",2,"There is no air on the Moon.",["The hammer is first","The feather is first","They land together"])],
 [[["Which way does an apple fall?",["down","up"],"The Earth pulls everything towards it."]],[["Which falls faster: a ball of paper or a sheet of paper?",["the ball","the sheet"],"The ball catches less air."]],[["What is the force called that pulls you towards the Earth?",["gravity","friction","magnetism"],"Without gravity you would float."]]]),
st("evenwicht","⚖️","balance","Keep your balance","A machine that falls over does nothing. That is why inventors always look for balance.",
 "Stand on one leg and count to ten. Now spread your arms: is it easier? Try it with your eyes closed too.","Put a ruler or pencil on one finger. Find the point where it stays put. That point is called the centre of gravity.",
 ["With your arms out you balance better.","Everything has a centre of gravity. Support it there and it stays balanced.","The lower the centre of gravity and the wider the base, the more stable. That is why a crane has a heavy counterweight."],
 [pics("How do you stand most firmly?",0,"Try both.",["🧍","on two legs"],["🦩","on one leg"]),
  ch("Where must your finger be under a ruler to balance it?",0,"Equally heavy on both sides.",["in the middle","at the end","it doesn't matter"]),
  ch("Why doesn't a racing car tip over easily?",1,"Look how low it is.",["It is light","It is low and wide","It has four wheels"])],
 [[["What does a tightrope walker do with their arms?",["hold them out wide","put them in their pockets"],"That is how they keep their balance."]],[["Which stands more firmly?",["a wide low vase","a tall narrow vase"],"Low and wide doesn't tip over easily."]],[["Where is the centre of gravity of an even 30 cm ruler?",["at 15 cm","at 10 cm","at 30 cm"],"Exactly in the middle."]]]),
st("wrijving","👟","friction","Slippery or grippy?","Gears have to turn smoothly, but your shoes need grip. Both have to do with friction.",
 "Slide your shoe over the paving and then over grass or sand. Where is it grippy and where slippery?","Slide a book over the table and then over a rug or your jumper. Where is it easier?",
 ["On smooth you slide, on rough you stay put.","Friction is the force that works against sliding. Rough gives a lot of friction, smooth only a little.","Friction makes heat: just rub your hands. Oil and ball bearings make the friction in machines smaller."],
 [pics("Where do you slide most easily?",0,"Think of winter.",["🧊","on ice"],["🌱","on grass"]),
  ch("Why does a bike tyre have ridges?",0,"Think of a wet road.",["for more grip","to go faster","because it looks nice"]),
  ch("What does oil do in a machine?",1,"Parts slide past each other.",["It makes more friction","It makes less friction","It gives electricity"])],
 [[["Rub your hands together fast. What do you feel?",["they get warm","they get cold"],"Friction makes heat."]],[["What slows a bike down?",["friction from the brake pads","the bell","the light"],"The brake pads press against the rim or the disc."]],[["Why do we spread grit when it is icy?",["for more grip","for the colour"],"Grit makes the road rough."]]]),
st("geluid","🎵","sound","Sound is vibration","The Do-machine always made a cheerful sound. But what is sound, really?",
 "Put your hand on your throat and hum. Can you feel it vibrate? Then tap a stick against a fence, a post and a tree: which sounds highest?","Put a ruler half over the edge of the table, hold it down firmly and twang it. Make the part that sticks out shorter: what do you hear?",
 ["Sound is vibration. Feel your throat!","If something vibrates fast you hear a high note. If it vibrates slowly, a low one.","Sound travels through air at about 340 metres per second. Through water and steel it goes even faster."],
 [pics("What do you feel on your throat when you hum?",0,"Put your hand on it.",["〰️","it vibrates"],["🧊","it gets cold"]),
  ch("The ruler sticks out less. How does the note sound?",0,"Short vibrates fast.",["higher","lower","the same"]),
  tx("Sound travels 340 metres per second. You hear the thunder 3 seconds after the lightning. How many metres away is the storm?",["1020"],"3 times 340.")],
 [[["Can you feel sound?",["yes, as a vibration","no, never"],"Sound is vibrating air."]],[["Which sounds lower?",["a thick long string","a thin short string"],"Big and long vibrates slowly."]],[["Why can't you hear anything in space?",["there is no air to vibrate","it is too cold","it is too far"],"Sound needs something to travel through."]]]),
st("bouwen","🏗️","building strong","The strong triangle","A machine needs a sturdy frame. Which shape is the strongest?",
 "Look for triangles in structures: a fence, a bridge, a crane, a roof, a bike. How many can you find?","Lay a sheet of paper as a bridge between two books: it sags. Now fold it like a fan and try again. What can it carry?",
 ["A triangle is a strong shape.","You can push a square out of shape, but not a triangle. That is why fences and bridges have diagonal beams.","Shape gives strength: a folded or curved sheet carries far more than a flat one. That is how corrugated cardboard and arch bridges work."],
 [pics("Which shape is the strongest?",0,"Look at a roof.",["🔺","the triangle"],["⬜","the square"]),
  ch("Why is there a diagonal bar in a gate?",1,"It makes triangles.",["for decoration","so it can't sag out of shape","to make it lighter"]),
  ch("Why is corrugated cardboard stronger than a flat sheet of card?",0,"Look at the edge.",["because of the folded layer inside","it is heavier","it is wetter"])],
 [[["Where do you see a triangle?",["in a roof","in a ball"],"A pitched roof is a triangle."]],[["Which carries more: a flat sheet or a fan-folded sheet?",["the fan-folded sheet","the flat sheet"],"The folds make it stiff."]],[["Which bridge uses cables to carry the road?",["a suspension bridge","an arch bridge","a drawbridge"],"The cables hang from tall towers."]]]),
{id:"wiel",ico:"🚲",dom:"the wheel",title:"The wheel",intro:"The wheel is one of the cleverest inventions ever. Rolling is much easier than sliding.",
 act:{out:"Count together all the wheels you can see from here: bikes, cars, prams, bins.",in:"Count all the wheels in the classroom or corridor: chairs, trolleys, cupboards, toys."},
 tip:["Rolling is easier than sliding.","A wheel turns on an axle. Rolling gives far less friction than sliding.","A big wheel goes further per turn than a small one: the circumference is just over 3 times the diameter."],
 lvl:[{kind:"count",pre:"How many wheels did you count?",fn:function(x){return{kind:"choice",q:x+" wheels. Is that more or fewer than 10?",c:[{e:"🔼",t:"More than 10"},{e:"🔽",t:"Fewer than 10"}],a:x>10?0:1}},hint:"Count to 10. Did you have more?"},
      {kind:"count",pre:"How many wheels did you count?",fn:function(x){return{q:"Imagine there are "+x+" bikes. How many wheels is that?",a:[String(x*2)]}},hint:"Every bike has two wheels."},
      {kind:"count",pre:"How many wheels did you count?",fn:function(x){return{q:"A bike wheel has 36 spokes. How many spokes do "+x+" wheels have?",a:[String(x*36)]}},hint:"Wheels times 36."}],
 more:[[["What rolls?",["a ball","a box"],"Round rolls."]],[["How many wheels does a tricycle have?",["3","2","4"],"Three: tri means three."]],[["A wheel has a diameter of 1 metre. Roughly how far does it roll in one turn?",["just over 3 metres","1 metre","10 metres"],"The circumference is pi (3.14) times the diameter."]]]},
st("hefboom","🎢","the lever","The seesaw","With a lever you lift something heavy with little force. A seesaw is one, and so are scissors and a door handle.",
 "Push a gate or door open right by the hinge, and then by the handle. Which is easier? If there is a seesaw nearby: where should the heaviest person sit?","Push the door open right by the hinge, and then by the handle. Which is easier? Then make a seesaw from a ruler over a pencil.",
 ["With a long stick you can easily lift something heavy.","A lever has a pivot. The further from the pivot you push, the less force you need.","Law of the lever: force times arm is the same on both sides. Twice as far from the pivot means half the force."],
 [pics("On the seesaw: who goes down?",0,"The heaviest.",["🐘","the elephant"],["🐭","the mouse"]),
  ch("Where is it easiest to push a heavy door open?",1,"Far from the pivot.",["by the hinge","by the handle","in the middle"]),
  tx("On a seesaw a child of 40 kilos sits 1 metre from the middle. How many metres from the middle must a child of 20 kilos sit to balance?",["2"],"Force times arm: 40 × 1 = 20 × ?")],
 [[["What is a seesaw?",["a plank that tips","a slide"],"The seesaw turns around the middle."]],[["Which tool is a lever?",["scissors","a nail","a ruler"],"Scissors are two levers with one pivot."]],[["Why does a wheelbarrow have long handles?",["so you lift with less force","so it looks nicer","so it rolls faster"],"The handles are the long arm of the lever."]]]),
st("lucht","🎈","air","Air can push","You can't see it, but it is everywhere: air. Inventors use air for balloons, parachutes and aeroplanes.",
 "Run with your coat open or holding a big leaf in front of you: can you feel the air pushing? Then blow a leaf off your hand.","Wave an exercise book: can you feel the wind? Drop a sheet of paper flat and then as a ball. What is the difference?",
 ["You can't see air, but you can feel it.","Air takes up space and can push. That is why a parachute comes down slowly.","Fast-flowing air has lower pressure. That is how an aeroplane wing gets its lift."],
 [pics("What is inside a balloon?",0,"You blow it in.",["💨","air"],["💧","water"]),
  ch("Why does a parachutist come down slowly?",0,"The canopy is very big.",["The parachute catches a lot of air","The parachute is light","It is always windy"]),
  ch("What keeps an aeroplane in the air?",2,"Look at the shape of the wing.",["the engines push it up","it is lighter than air","the air flowing past the wings"])],
 [[["Can you feel air?",["yes, when it is windy","no, never"],"Wind is moving air."]],[["Which catches the most air?",["an open umbrella","a closed umbrella"],"A big surface catches a lot of air."]],[["Why does a racing cyclist bend low?",["for less air resistance","to see better","to stay warm"],"A small surface means less air to push away."]]]),
st("licht","🔦","light and shadow","Light and shadow","Light always travels in a straight line. If something is in the way, you get a shadow.",
 "Find your shadow, or the shadow of a post. Make it as big and as small as you can. No sun? Then find three things you can see through.","Shine the phone torch on your hand near the wall. Hold your hand close to the torch and then far away. What does the shadow do?",
 ["Light goes straight. Where it can't reach, there is shadow.","Close to the lamp your shadow is big, far away it is small. Light goes through glass but not through wood.","A mirror reflects light at the same angle as it arrives. Light travels 300,000 kilometres per second."],
 [pics("What do you need for a shadow?",0,"Without it, it is dark.",["💡","light"],["🌧️","rain"]),
  ch("You hold your hand closer to the lamp. What does the shadow on the wall do?",0,"Try it with the phone torch.",["It gets bigger","It gets smaller","It disappears"]),
  ch("A ray of light hits a mirror at an angle of 30 degrees. At what angle does it bounce off?",0,"Angle in equals angle out.",["30 degrees","60 degrees","90 degrees"])],
 [[["When do you see your shadow?",["when the sun shines","in the dark"],"No light, no shadow."]],[["What do you call something light can pass through?",["transparent","opaque"],"Glass and water are transparent."]],[["Which is faster: light or sound?",["light","sound"],"That is why you see lightning first and hear thunder later."]]]),
st("stroom","⚡","electricity","Electricity","The Do-machine runs on electricity. Electricity is useful but also dangerous: never touch sockets, electrical boxes or wires.",
 "Find five things that run on electricity: a street lamp, a traffic light, a doorbell, a charging point. Keep away from boxes and wires!","Rub a ruler or balloon on your jumper or your hair and hold it near tiny scraps of paper. What happens? Never put anything in a socket!",
 ["A lamp needs electricity. Never touch a socket.","Electricity only flows in a closed circuit: from the battery through the bulb and back again. A switch opens or closes the circuit.","Metals conduct electricity, plastic and rubber insulate. That is why a cable is covered in plastic."],
 [pics("What needs electricity?",0,"It gives light.",["💡","a lamp"],["🪨","a stone"]),
  ch("When does the bulb light up?",0,"The electricity has to go all the way round.",["when the circuit is closed","when the circuit is open","always"]),
  ch("Why is there plastic around an electric wire?",1,"Plastic does not conduct.",["for the colour","plastic keeps the electricity in","plastic makes the electricity stronger"])],
 [[["What has electricity in it?",["a battery","a sandwich"],"A battery is a little box of energy."]],[["What does a switch do?",["it opens and closes the circuit","it makes electricity"],"Off: the circuit is open and no electricity flows."]],[["Which material conducts electricity well?",["copper","rubber","glass"],"That is why electric wires are made of copper."]]]),
st("water","💧","floating and sinking","Float or sink?","Some things float and others sink like a brick. Why is that?",
 "Find a puddle or a bucket of water (keep away from ditches and ponds). Predict and try: does a leaf float? A twig? A stone? No water: then predict together.","Fill a cup with water. Predict and try: does a paper clip float? A pencil stub? A rubber? A ball of paper?",
 ["Some things float, others sink.","It is not about big or small: wood floats, stone sinks. It is about how heavy something is for its size.","Something floats if it is less dense than water. A steel ship floats because it is hollow and pushes a lot of water aside."],
 [pics("What stays afloat?",0,"Think of a little boat.",["🪵","a twig"],["🪨","a stone"]),
  ch("A big tree trunk and a small marble go into the water. What happens?",1,"It is not about big or small.",["Both sink","The trunk floats, the marble sinks","The trunk sinks, the marble floats"]),
  ch("Why does a heavy steel ship float?",0,"It is hollow.",["It pushes a lot of water aside","Steel is lighter than water","It sails very fast"])],
 [[["What does a rubber duck do in the bath?",["float","sink"],"It is full of air."]],[["What floats on water?",["oil","sand"],"Oil is lighter than water."]],[["Where do you float more easily?",["in salty sea water","in fresh water"],"Salt water is denser."]]]),
st("duwen","💪","forces","Push and pull","Nothing moves by itself. There is always a force: pushing, pulling, lifting.",
 "Push with two hands against a wall or tree. Does it move? Can you feel the wall pushing back? Then, in pairs, push palm to palm with straight arms.","Push with two hands against the wall. Does it move? Can you feel the wall pushing back? Then, in pairs, push palm to palm with straight arms.",
 ["Pushing and pulling are forces.","A force can make something move, slow down or change shape. If you push the wall, the wall pushes back just as hard.","Forces are measured in newtons. To lift 1 kilo on Earth you need about 10 newtons."],
 [pics("How do you get a door open?",0,"Use your hands.",["👐","push or pull"],["👀","look at it"]),
  ch("Two teams pull equally hard on a rope. What happens?",2,"The forces are equal.",["Left wins","Right wins","The rope stays where it is"]),
  tx("For 1 kilo you need about 10 newtons. How many newtons do you need to lift a bag of 6 kilos?",["60"],"6 times 10.")],
 [[["What do you do with a sledge in the snow?",["pull it","eat it"],"Pulling is a force."]],[["What can a force do to clay?",["change its shape","change its colour"],"Pushing squashes the clay."]],[["In which unit do you measure force?",["newton","metre","litre"],"Named after Isaac Newton."]]]),
st("helling","⛰️","the ramp","The ramp","A ramp is a clever invention: you get higher without lifting.",
 "Find a slope: a driveway, a wheelchair ramp, a slide. Walk up it and then step straight up a step somewhere. Which is easier?","Lean a book against a pile and let a pencil or marble roll down. Make the slope steeper: what happens?",
 ["You get up a slope easily.","A ramp makes lifting easier, but the way does get longer.","What you gain in force you lose in distance. A screw is a ramp wrapped around a pin."],
 [pics("Where does a ball roll by itself?",0,"It goes downhill.",["⛰️","down a slope"],["⬜","on a flat floor"]),
  ch("Why does a building have a wheelchair ramp?",0,"A wheelchair can't climb stairs.",["Rolling up takes less force than lifting","It is shorter than the stairs","It looks nice"]),
  ch("You make a ramp twice as long for the same height. What happens to the force you need?",1,"Longer is lighter.",["It doubles","It becomes about half","It stays the same"])],
 [[["What is a slide?",["a slope","a seesaw"],"You slide down at an angle."]],[["How does a ball roll on a steep slope?",["faster","more slowly"],"The steeper, the faster."]],[["Which object is really a ramp?",["a screw","a hammer","a ruler"],"The thread of a screw is a ramp that goes round."]]]),
st("magneet","🧲","magnets","The magnet","There are magnets in the motor of the Do-machine. What does a magnet stick to, and what not?",
 "With a magnet: test a fence, a lamp post, a can, a key. Without a magnet: point at five things and predict whether a magnet would stick to them.","With a magnet: test paper clips, scissors, a rubber, a key. Without a magnet: find the magnets on the whiteboard and predict where else they would stick.",
 ["A magnet sticks to iron.","A magnet attracts iron and steel, but not wood, plastic, paper or aluminium. It has two poles: north and south.","Like poles repel, unlike poles attract. With electricity you can make an electromagnet, like in a motor."],
 [pics("What sticks to a magnet?",0,"It is made of iron.",["📎","a paper clip"],["📄","a sheet of paper"]),
  ch("What does a magnet not attract?",2,"Not every metal is iron.",["steel scissors","an iron nail","aluminium foil"]),
  ch("You hold two north poles together. What happens?",0,"Like repels like.",["They push each other away","They attract each other","Nothing happens"])],
 [[["Does a magnet stick to wood?",["no","yes"],"Only to iron and steel."]],[["How many poles does a magnet have?",["2","1","4"],"A north pole and a south pole."]],[["Where do you find an electromagnet?",["in an electric motor","in a pencil","in a bike tyre"],"Electricity through a coil makes a magnet you can switch on and off."]]])
];
var ORDER_KORT=["vallen","evenwicht","wrijving","geluid","bouwen","wiel"];
return{lang:"en",T:T,TYPES:TYPES,TIK:TIK,NOOR:NOOR,NUL:NUL,ROOMS:ROOMS,OPEN:OPEN,OPEN0:OPEN0,CLIFF:CLIFF,CLIFFLAST:CLIFFLAST,REVEAL:REVEAL,REVEAL0:REVEAL0,S:S,KORT:ORDER_KORT,KEYS:KEYS,FREE:false,
  LEADNOTE:"Experiment bag per team (optional): a sheet of paper, a ruler, a pencil, a cup or small bottle of water and, if you can, a magnet and a balloon. Every station has an outdoor and an indoor experiment; without materials the team can predict and discuss. Safety: keep away from ditches and ponds, never touch sockets, electrical boxes or wires, no experiments with fire. Always let children predict first and only then try. Ages 4–7 do an activity and three mini games at every spot, no reading needed. At 'The wheel' the team types its own count.",
  LES:[
   {intro:["Ask: what is an inventor? Which invention do you use every day?","Practise the word predict: drop a sheet of paper and a rubber. What do the children think beforehand?","Teams of 4–6 with an adult, one phone per team, enter the case code. Turn reading aloud on."],
    na:["Which experiment was the most fun? What happened?","What turned out differently from what you thought? Discuss that a wrong prediction teaches you something too.","Build a paper bridge between two piles of books together. Which one carries the most rubbers?","Homework: find three things with a wheel at home."],
    doelen:"Ages 7–8 (ages 4–7 play the game version): experiencing gravity, balance, friction, sound and strong shapes; predicting and trying out."},
   {intro:["Discuss the steps of an experiment: question, prediction, try, observe, explain.","Show a lever with a ruler and a pencil. Where should you push?","Teams of 4–6, one phone per team, enter the case code. Agreement: everyone predicts out loud first."],
    na:["Let each team explain one experiment to the class: what did we think, what did we see, why?","Investigate floating and sinking with ten objects and a table: prediction and result.","Build a circuit with a battery, bulb and switch if the school has them.","Going further: design a marble run with a ramp, a bend and a seesaw."],
    doelen:"Ages 8–10: forces (gravity, friction, lever, ramp), sound and light, floating and sinking, the closed circuit, magnetism; investigating by predicting, trying and explaining."},
   {intro:["Ask: what is the difference between an opinion and a measurement? Discuss fair testing: change one thing at a time.","Revise the units: newton, metres per second, millimetre, centimetre, metre.","Teams of 4–6, one phone per team, enter the case code. Whoever isn't typing checks the calculation."],
    na:["Let teams test the law of the lever with a ruler and coins and put the results in a table.","Discuss density: why does a steel ship float and a steel ball sink?","Design task: build the strongest bridge from three sheets of paper and sticky tape. Test fairly and improve the design.","Going further: find out how an electric motor works and where there are motors at home."],
    doelen:"Ages 10–12: law of the lever and the ramp, air resistance, speed of sound, reflection of light, density, conductors and insulators, the electromagnet; calculating with force and speed; investigating and designing."}
  ]}
})();
