/* Captain Compass and the Lost Map – MiniMystery Education (map and compass, ages 4–12). Texts and map stations (EN). English version of data-nl.js. */
window.KO_DATA=(function(){
var Y=new Date().getFullYear();
var T={
  today:"Start today's case",extra:"Extra case",voice:"Read aloud",voiceOn:"Reading aloud is on",voiceOff:"Reading aloud is off",
  start:"Open the map station",next:"Next ▸",back:"Back",close:"Close",cancel:"Cancel",ok:"Check ▸",listen:"Read aloud",
  loc:"Where are you? The phone will ask for your location.",pois:"Miss Noor is looking for map stations nearby…",nomap:"The map service is busy. We'll play on a drawn map.",
  noGps:"This phone has no GPS.",denied:"Location is turned off. Turn it on in the settings, or play without a map.",fail:"That didn't work",
  corner:"Corner",task:"Station {i} of {n}",clue:"Map piece {n} of {t}",
  near:"Next station in {d} m",warm:"Warm! {d} m to go",hot:"Hot! There's a station here",radarAll:"All the map pieces! Off to the treasure map.",
  here:"Here's a map station",look:"Open the station",walk:"Walk there",gps:"We're really here (GPS isn't sure)",
  notebook:"Logbook",nbK:"Map pieces",nbM:"Your measurements",nbNone:"Nothing found yet. Walk to the first station.",
  menu:"Menu",mBack:"Back to the case",mHome:"Pause, carry on later",mWipe:"Delete this case",mLead:"Leader's sheet",saved:"Saved. You can carry on later.",
  wipe:"Delete",wipeY:"Delete this case",wipeAll:"Delete everything (archive too)",wipeQ:"Delete case?",wipeT:"Your progress will be lost.",allQ:"Delete everything?",allT:"The case, the archive and the settings will be deleted.",allY:"Yes, delete everything",wiped:"Deleted",
  dH:"Enter a case code",dT:"With a case code, several phones play the same case: the same places, the same stations. That way each class or group gets one case for all its teams.",dGo:"Get the case",dBad:"We don't know that code. Codes start with KO.",
  demoCase:"Practice round · drawn town",demoTip:"Tap a place on the map: your group will walk there by itself.",
  howH:"How does it work?",
  won:"The map is whole again",dipBtn:"Certificate (A4)",dipH:"Map Reader Certificate",dipNote:"Print or save. One per team, or print one for every child.",leadBtn:"Leader's sheet",home:"Back to the start",dl:"Save",shareBtn:"Share",copied:"Copied",
  shareTxt:"We put the treasure map back together! Case {c} · {s} · {m} min. ",missed1:"No hints: three stars.",
  pzT:"Talk it over together. One person types.",wrong:"Not quite. Work it out together again.",wrongHint:"Not quite. Use the hint, or work it out together again.",hintBtn:"💡 Hint",hintUsed:"Hint used",
  countGo:"Done ▸",photoGo:"📷 Take the photo",photoAgain:"Try again",photoOk:"That's the one! ▸",photoKeep:"The photo stays on this phone.",
  keyGet:"A map piece:",tipH:"Map tip",
  finH:"The treasure map",finT:"Every map piece shows a distance. Tap them from near to far. If the order is right, the map is whole again.",finT0:"Tap the pieces: the smallest number of steps first.",finBad:"That isn't the shortest distance left. Start again.",finHint:"Watch the unit: 1 km is 1000 m. Change everything to metres.",finHint0:"The smallest number first.",finNot:"Do all the stations first. {n} to go.",finOk:"The map is whole again! The cross marks the treasure.",
  stripT:"Case {c}",keysBar:"Map pieces",
  gbH:"In the building",gbT:"Choose the places in your school. The leader puts a card with a code at each place (print them from the leader's sheet). Teams go to the place and type the code.",gbNoCards:"Without cards (teams press 'We're here' themselves)",gbGo:"Start the case",gbMin:"Choose at least {n} places (or the places will repeat).",
  gbGoto:"Go to:",gbCode:"Type the code from the card at that place",gbHere:"We're here ▸",gbBad:"That code doesn't belong to this place. Have another look at the card.",gbCards:"Place cards (to put up)",gbCardT:"Map station",
  leadH:"Leader's sheet",leadT:"For the leader only. This sheet belongs to this case code: all teams with this code get exactly these stations.",leadTeams:"Team scores (keep track yourself)",leadTeam:"Team",leadDone:"Finished at",leadPrint:"Print",leadCode:"Case code",
  lvl:["ages 7–8","ages 8–10","ages 10–12","ages 4–6","ages 6–7"],
  nw:{6:"six",8:"eight",10:"ten"},
  clockQ:["What time is it on this clock?","What time is it on this clock? Type it like 8:15.","What time is it on this clock? Type it like 8:35."],
  kv:{fp:["Bike shed","Bus stop","Playground","Schoolyard","Bridge","Park","Church","Square","Shop","Postbox","Kiosk","Bench"],
    all:"All the map pieces! Off to the treasure map.",near:"Station in {d} m",cold:"Cold… try walking another way",cool:"Lukewarm. It's getting closer",warm:"Warm! Well done!",hot:"HOT! Look around you!",here:"Here's the station!",first:"Start walking, the compass will show the way",noDir:"Walk a little way, then the compass will know the direction",
    map:"Map",kids:"Story map",mapTip:"The real map. Tap Story map for the children's drawing.",goDemo:"We're (pretend) walking to {p}…",inSteps:"{n} steps to go",
    mNoMap:"Carry on without a map (same case)",switched:"Carrying on without a map. Same case, same stations.",virtOut:"We couldn't find a map of the area. You'll walk on the story map: the arrow and warm/cold will show the way.",
    noMapQ:"No location today?",noMapT:"The phone isn't giving a location. You can play the same case without a map: the stations then come one after another, and you walk to a new spot yourselves.",noMapGo:"Carry on without a map",
    inH:"Indoors: walking on the spot",inT:"You're walking on the story map. Walk on the spot (or around the room) with the phone in your hand; every step counts. If that doesn't work, the steps will walk by themselves.",inSensor:"Count real steps",inTempo:"Steps walk by themselves",inNoSensor:"No motion sensor found. The steps will now walk by themselves."}
};
var TYPES={kerk:"the church",hotel:"the hotel",bank:"the bank",apotheek:"the chemist's",cafe:"the café",bieb:"the library",park:"the park",school:"the school",kunst:"the artwork",tank:"the petrol station",winkel:"the shop",halte:"the bus stop",post:"the postbox",bankje:"the bench",hoek:"the corner"};
var TIK="Mr Tik",NOOR="Miss Noor",NUL="Captain Compass";
var ROOMS=["The hall by the entrance","The assembly hall","The gym","The library or reading corner","The stairs","By the staff room","The kitchen","The playground","An infants' classroom","An upper-school classroom","By the head teacher's office","The bike shed","The indoor play room","The coat pegs"];
var OPEN={
  school:"Captain Compass was standing on deck with his treasure map when a gust of wind came. RIP! The map tore into pieces and blew off in every direction: north, east, south and west. \"Without a map I'll never find my treasure,\" he sighs. \"But anyone who can read a map can help me.\" There is a map station at {N} spots. There you show that you can find the way. Every station gives one map piece back. With all the pieces in order, from near to far, the map is whole again.",
  bso:"RIP! A gust of wind tears Captain Compass's treasure map to pieces. They blow off in every direction! \"My treasure!\" he cries. \"Who will help me?\" There is a map station at {N} spots. There you show that you can find the way. Every station gives one map piece back. All the pieces from near to far: then the map is whole again."
};
var OPEN0={
  school:"Captain Compass's treasure map is torn! The pieces have blown away. There is a map station at {N} spots. There you show that you can find the way. Every station gives a piece back. All the pieces in order: then the map is whole again.",
  bso:"Captain Compass's treasure map is torn! The pieces have blown away. There is a map station at {N} spots. Every station gives a piece back. All the pieces in order: then the map is whole again!"
};
var CLIFF=["Captain Compass sticks the piece in its place.","Well spotted. That's how you find the way.","Another map piece. Keep it in the logbook.","There, in the bushes, another piece is flapping!","The wind is turning. On to the next station!","Steady as she goes!"];
var CLIFFLAST="That was the last station! Now put all the map pieces from near to far.";
var REVEAL={
  school:"<p>The last piece fits. Captain Compass smooths the map out and there it is: a big red cross.</p><p>\"Ten steps north from the old tree,\" he reads. He looks at you. \"But do you know what the real treasure is? That you will never get lost again.\"</p><p>Miss Noor laughs. \"North, east, south, west: you know the way.\"</p>",
  bso:"<p>The last piece fits! Captain Compass jumps for joy: there is the red cross.</p><p>\"You read maps like real sailors!\"</p><p>Mr Tik points. \"North is that way. And so are the drinks.\"</p>"
};
var REVEAL0={
  school:"<p>The map is whole again! There is the red cross.</p><p>\"You know the way,\" says Captain Compass. \"North, east, south, west!\"</p><p>Miss Noor gives a thumbs up.</p>",
  bso:"<p>The map is whole again! There is the red cross.</p><p>\"You know the way!\" calls Captain Compass.</p><p>Mr Tik cheers!</p>"
};
var st=function(id,ico,dom,title,intro,out,inn,tip,lvl,more){return{id:id,ico:ico,dom:dom,title:title,intro:intro,act:{out:out,in:inn||out},tip:tip,lvl:lvl,more:more}};
var tx=function(q,a,hint){return{kind:"text",q:q,a:[].concat(a),hint:hint}};
var KEYS=[[5,8,10,12,15,20,25,30,40,50,60].map(function(n){return{s:n+" steps",v:n}}),
 [["20 m",20],["50 m",50],["75 m",75],["100 m",100],["250 m",250],["400 m",400],["750 m",750],["1 km",1000],["2 km",2000],["5 km",5000],["10 km",10000]].map(function(a){return{s:a[0],v:a[1]}}),
 [["450 m",450],["0.3 km",300],["800 m",800],["1.2 km",1200],["900 m",900],["1.5 km",1500],["2500 m",2500],["3 km",3000],["6000 m",6000],["7.5 km",7500],["10 km",10000],["12 km",12000]].map(function(a){return{s:a[0],v:a[1]}})];
var ch=function(q,a,hint,opts){return{kind:"choice",q:q,c:opts,a:a,hint:hint}};
var pics=function(q,a,hint,o1,o2){return{kind:"choice",q:q,c:[{e:o1[0],t:o1[1]},{e:o2[0],t:o2[1]}],a:a,hint:hint}};

var S=[
st("windroos","🧭","compass directions","The compass rose","Captain Compass has lost his treasure map: the wind tore it to pieces. Anyone who wants to find the way starts with the four directions: north, east, south and west.",
 "Stand in a circle. One child points to where they think north is. On a map app north is at the top: was it right? Then point out east, south and west together.","Put four notes on the walls: N, E, S and W (the leader knows where north is). Call a direction: everyone points or walks to it.",
 ["North, east, south, west. Remember: Never Eat Soggy Waffles.","When your nose points north, east is on your right and west on your left.","On almost every map north is at the top. A compass rose or north arrow shows it."],
 [pics("Which letter is at the top of a compass?",0,"Never Eat Soggy Waffles starts with…",["⬆️","N for north"],["⬇️","S for south"]),
  ch("You are facing north. Which direction is on your right?",0,"Clockwise: north, …",["east","west","south"]),
  ch("You walk to the south-west. Between which two directions is that?",1,"The name tells you.",["north and west","south and west","south and east"])],
 [[["There are four directions: north, east, south and…?",["west","up"],"Four main directions."]],[["Which direction is opposite east?",["west","south","north"],"East and west face each other."]],[["How many degrees is east on a compass?",["90","180","45"],"North is 0, east 90, south 180, west 270 degrees."]]]),
st("zon","🌅","the sun as a compass","The sun shows the way","Without a compass you can look at the sun. It rises in the east, is in the south in the middle of the day, and sets in the west.",
 "Find the sun (never look straight at it!) or your shadow. Is it morning or afternoon? Then point to roughly where east and west are.","Look by the window: is sunlight coming in? Then that window faces the sun. Work out together: is it morning or afternoon, and which side is that?",
 ["The sun rises in the east and sets in the west.","In the middle of the day the sun is in the south. Your shadow then points north.","At night the North Star shows where north is. Sailors used it for centuries."],
 [pics("Where does the sun rise in the morning?",0,"That is where the day begins.",["🌅","in the east"],["🌇","in the west"]),
  ch("It is the middle of the day. Where is the sun in the Netherlands?",2,"Not straight above your head.",["in the north","in the east","in the south"]),
  ch("It is 12 noon. Which way does your shadow point?",0,"The shadow falls away from the sun.",["to the north","to the south","to the west"])],
 [[["Where does the sun set?",["in the west","in the east"],"Up in the east, down in the west."]],[["When is your shadow longest?",["early morning and evening","the middle of the day"],"That is when the sun is low."]],[["Which star shows where north is?",["the North Star","the Evening Star","the sun"],"The North Star is almost exactly above the North Pole."]]]),
st("linksrechts","↪️","left, right and turning","Left, right, straight on","A route is made of pieces: straight on, turn left, turn right. If you know those three, you can explain any way.",
 "One child is the robot, another gives orders: three steps forward, turn left, two steps. Guide the robot to a tree or post.","One child is the robot, another gives orders: three steps forward, turn left, two steps. Guide the robot to the door.",
 ["Hold up both hands with thumbs out: the one that makes an L is your left!","A quarter turn is an angle of 90 degrees. Two quarter turns means turning round.","Left and right depend on which way you face. North and south always stay the same."],
 [pics("Which hand makes an L with thumb and first finger?",0,"L for…",["🤛","your left hand"],["🤜","your right hand"]),
  ch("You make two quarter turns to the right. Which way are you facing now?",1,"Two quarters make a half.",["the same way","the opposite way","to the left"]),
  ch("You are facing west and make a quarter turn to the right. Which way are you facing now?",0,"Clockwise: west, …",["north","south","east"])],
 [[["You turn all the way round. Which way are you facing?",["the same way","the opposite way"],"A full turn brings you back."]],[["How many quarter turns make a full turn?",["4","2","3"],"Four quarters make a whole."]],[["How many degrees is a half turn?",["180","90","360"],"A full turn is 360 degrees."]]]),
st("plattegrond","🗺️","the plan","Looking like a bird","A plan is a drawing from above, as if you were a bird. A table becomes a rectangle, a tree a circle.",
 "Look around and draw in the air with your finger what this place looks like from above. Where is the tree, where the building?","Look at the classroom and draw on the table with your finger what it looks like from above. Where is the door, where the board?",
 ["On a plan you look from above. You see the top of things.","A plan is smaller than the real place, but everything is in the right position.","A good map has a north arrow, a scale and a key."],
 [pics("What does a round table look like from above?",0,"You only see the top.",["⚪","a circle"],["📏","a line"]),
  ch("What is a plan?",1,"You look down.",["a photo from the side","a drawing from above","a story about a place"]),
  ch("Which three things belong on a good map?",0,"Direction, size and explanation.",["north arrow, scale and key","title, colour and list","photo, name and date"])],
 [[["Who sees the world from above?",["a bird","a mole"],"That's why it is called a bird's-eye view."]],[["What does a house look like on a plan?",["like a block from above","with door and windows"],"From above you only see the roof."]],[["What is the difference between a map and an aerial photo?",["a map shows only what matters, with symbols","there is no difference","a map is always older"],"The map-maker chooses what goes on it and draws it in a simple way."]]]),
st("legenda","🔑","the key","The map key","A map has signs: blue for water, green for grass and woods, a cross for a church. The key tells you what each sign means.",
 "Find three things around you that would be on a map: water, a road, a building, green space. Which colour would they get?","Invent a sign for the toilets, the gym and the library. Draw them with your finger. That is your own map key.",
 ["Blue is water. Green is grass or woodland.","The key unlocks the map: it tells you what every sign and colour means.","A walking map has contour lines: the closer the lines, the steeper the slope."],
 [pics("What colour is water on a map?",0,"Think of the sea.",["🟦","blue"],["🟥","red"]),
  ch("Where do you find what the signs on a map mean?",0,"It unlocks the map.",["in the key","in the title","on the back"]),
  ch("On a map the contour lines are very close together. What does that mean?",1,"A lot of height difference in a small space.",["It is flat there","It is steep there","There is water"])],
 [[["What colour is a wood on a map?",["green","blue"],"Green for everything that grows."]],[["What does a P on a map mean?",["car park","police","park"],"Just like the blue sign."]],[["Why does a map use symbols instead of words?",["they take little space and everyone understands them","words are not allowed","it is cheaper"],"You read a symbol at a glance, in any language."]]]),
st("vakken","🔠","grid squares","Square B3","A map is divided into squares with letters and numbers. That lets you say exactly where something is: the swimming pool is in square B3.",
 "Find paving slabs or a fence with squares. One child thinks of a square (second row, third slab). The others jump to it.","The classroom is a map: the rows of tables are letters, the seats numbers. Who sits in B2? Call squares and let children stand up.",
 ["First the letter, then the number. Just like Battleships.","The letters run along the top, the numbers down the side. Where they cross is your square.","Real maps give coordinates in degrees: latitude (north or south) and longitude (east or west)."],
 [pics("In which game do you also use squares like B3?",0,"You look for each other's ships.",["🚢","Battleships"],["⚽","football"]),
  ch("You are looking for square C2. What do you read first?",0,"That is how it is written too.",["the letter C","the number 2","it doesn't matter"]),
  ch("What do the coordinates of a place on Earth give?",1,"Two numbers in degrees.",["the height and the temperature","the latitude and the longitude","the distance to the sea"])],
 [[["What comes after A?",["B","D"],"A, B, C, D…"]],[["How many squares does a 4 by 4 map have?",["16","8","44"],"4 × 4 = 16."]],[["Which line runs round the Earth at 0 degrees latitude?",["the equator","the prime meridian","the polar circle"],"The equator divides the Earth into a northern and a southern half."]]]),
st("schaal","📏","scale","How big is it really?","A map is much smaller than the real world. The scale tells you how much smaller: at a scale of 1 to 100, one centimetre on the map is one metre in real life.",
 "Estimate together: how many big steps is it to the other side of the playground or the next lamp post? On a map that is only a few millimetres.","Measure with your hands: how many hands wide is the table? Draw it small on your hand. That is drawing to scale.",
 ["On a map everything is drawn smaller than it really is.","Scale 1 : 100 means: 1 centimetre on the map is 100 centimetres in real life. That is 1 metre.","At 1 : 25,000, 4 centimetres on the map is 1 kilometre in real life. Many walking maps are like that."],
 [pics("Is a house on a map bigger or smaller than in real life?",0,"The map fits in your hand.",["🤏","smaller"],["🏠","the same size"]),
  tx("The scale is 1 to 100. On the map the corridor is 5 centimetres. How many metres is the corridor in real life?",["5"],"Every centimetre is one metre."),
  tx("The scale is 1 to 25,000. How many metres in real life is 1 centimetre on the map?",["250"],"25,000 centimetres. Divide by 100 for metres.")],
 [[["Does the whole town fit on one sheet of paper?",["yes, drawn small","no, never"],"That is the clever thing about a map."]],[["Which map shows more detail?",["scale 1 : 1000","scale 1 : 100,000"],"The smaller the number, the more you see of a small area."]],[["Scale 1 : 50,000. How many centimetres on the map is 2 kilometres?",["4","2","10"],"1 cm is 500 metres, so 2 km is 4 cm."]]]),
{id:"stappen",ico:"👣",dom:"measuring distance",title:"Measuring with steps",intro:"Explorers measured distances in steps. If you know how big your step is, you can estimate any distance.",
 act:{out:"Choose a point nearby: a post, a tree or a fence. Walk to it with big steps and count out loud.",in:"Walk the corridor or classroom from wall to wall with big steps and count out loud."},
 tip:["Count your steps out loud, then you won't miss any.","A child's big step is about half a metre. Two steps make one metre.","A step of 60 centimetres: 100 steps is 60 metres. That's how you estimate distances without a tape measure."],
 lvl:[{kind:"count",pre:"How many steps was it?",fn:function(x){return{kind:"choice",q:x+" steps. Is that more or fewer than 10?",c:[{e:"🔼",t:"More than 10"},{e:"🔽",t:"Fewer than 10"}],a:x>10?0:1}},hint:"Count to 10. Did you have more?"},
      {kind:"count",pre:"How many big steps was it?",fn:function(x){return{q:x+" steps there. How many steps is it there and back?",a:[String(x*2)]}},hint:"The same distance twice."},
      {kind:"count",pre:"How many big steps was it?",fn:function(x){return{q:x+" steps of about 60 cm. How many centimetres is that?",a:[String(x*60)]}},hint:"Steps times 60."}],
 more:[[["What do you measure the distance with here?",["with steps","with scales"],"Your own step is your ruler."]],[["Two steps is about one metre. How many steps is 10 metres?",["20","5","12"],"Ten times two."]],[["How many metres are there in a kilometre?",["1000","100","10,000"],"Kilo means thousand."]]]},
st("route","🚩","following a route","The directions","You give a route in steps: go straight on to the church, turn left, second street on the right. Landmarks help: a bridge, a tower, a red door.",
 "One child describes a route to something you can see, without pointing: 'walk to the lamp post, turn right…'. The others guess the destination.","One child describes the route from the classroom to the toilets or the gym, without pointing. Is it right? Walk it to check.",
 ["A route has a start, an end and steps in between.","Name landmarks: turn left at the bridge. That is clearer than: turn left after a while.","A good route gives direction, distance and landmark: 200 metres north, turn right at the tower."],
 [pics("What helps you find the way?",0,"Something you can see from far away.",["⛪","a tall tower"],["☁️","a cloud"]),
  ch("What is a good landmark?",0,"It has to be there tomorrow too.",["a bridge","a parked car","a bird"]),
  ch("You walk 3 squares north and 3 back south. Where are you?",1,"There and back.",["3 squares further","back at the start","6 squares further"])],
 [[["Will a tree still be there tomorrow?",["yes","no"],"That's why a tree is a good landmark."]],[["The way there was: left, then right. What is the way back?",["left, then right","right, then left"],"On the way back you meet the turns in reverse order, and each one goes the other way: so it is left, then right again."]],[["You walk at 4 km per hour. How long does 6 km take?",["an hour and a half","one hour","two hours"],"6 divided by 4 is 1.5 hours."]]]),
st("kompas","🧲","the compass","The needle points north","Inside a compass is a little magnet. The Earth itself is a big magnet too, and that is why the needle always points north.",
 "Does the leader have a compass or compass app? See where north is and turn round slowly: the needle stays put. No compass? Find north using the sun.","Does the leader have a compass or compass app? Turn round slowly: the needle keeps pointing at the same wall. Hold it near something made of iron: what happens?",
 ["The red tip of the needle points north.","When you turn round, the needle keeps pointing north. So you always know every direction.","Iron and magnets nearby confuse a compass. And magnetic north is not exactly at the North Pole."],
 [pics("Where does the needle of a compass point?",0,"Always the same way.",["⬆️","to the north"],["☀️","to the sun"]),
  ch("What is inside a compass?",1,"It is pulled by the Earth.",["a battery","a little magnet","a spring"]),
  ch("You hold a compass right next to an iron fence. What can happen?",0,"Iron and magnets attract each other.",["The needle points the wrong way","The compass goes faster","Nothing happens"])],
 [[["Does the needle turn when you turn round?",["no, it keeps pointing north","yes"],"That is what makes a compass so handy."]],[["Who used a compass very early on?",["sailors","bakers"],"At sea there are no landmarks."]],[["Why doesn't a compass point exactly to the geographic North Pole?",["magnetic north is somewhere else","the needle is too short","the Earth spins too fast"],"The magnetic pole is some way from the true North Pole and moves every year."]]]),
st("nederland","🇳🇱","the Netherlands on the map","The Netherlands","On the map of the Netherlands you see twelve provinces, lots of water and the North Sea to the west and north.",
 "Point to where you think the sea is. And roughly where is Germany? Use the compass directions!","Find a map or globe in the school. Point to your own town. Which province do you live in?",
 ["The Netherlands is by the sea. It is called the North Sea.","The Netherlands has twelve provinces. The capital is Amsterdam; the government sits in The Hague.","About a quarter of the Netherlands lies below sea level. Dykes and dunes keep the water out."],
 [pics("Which sea is the Netherlands on?",0,"The name is a compass direction.",["🌊","the North Sea"],["🏝️","the South Sea"]),
  tx("How many provinces does the Netherlands have?",["12","twelve"],"Flevoland was the last to be added."),
  ch("Which two countries border the Netherlands?",0,"One to the east, one to the south.",["Germany and Belgium","France and Belgium","Germany and Denmark"])],
 [[["What is the capital of the Netherlands?",["Amsterdam","Rotterdam"],"The government does sit in The Hague."]],[["Which country is to the east of the Netherlands?",["Germany","Belgium","England"],"Belgium is to the south."]],[["Which is the youngest province of the Netherlands?",["Flevoland","Zeeland","Drenthe"],"Flevoland is reclaimed land and became a province in 1986."]]]),
st("wereld","🌍","the world","The globe","The Earth is a sphere. On a world map it has been flattened. You see seven continents and a great deal of sea.",
 "Point north and say: if you keep going that way, you reach the North Pole. Which way is Africa? (south)","Find a globe or world map. Point to the Netherlands. What is the furthest place you can find?",
 ["The Earth is round like a ball.","There are seven continents: Europe, Asia, Africa, North America, South America, Oceania and Antarctica.","The equator divides the Earth into a northern and a southern hemisphere. It is warm there all year."],
 [pics("What shape is the Earth?",0,"Look at a globe.",["🌍","a sphere"],["⬜","a square"]),
  ch("Which continent is the Netherlands in?",0,"Just like France and Germany.",["Europe","Asia","Africa"]),
  ch("What is the line that divides the Earth into a northern and a southern half called?",2,"It makes both halves the same size.",["the North Pole","the dyke","the equator"])],
 [[["Is there more land or more sea on Earth?",["more sea","more land"],"About three quarters of the Earth is water."]],[["Where is it coldest?",["at the poles","at the equator"],"The sun is always low there."]],[["When it is afternoon in the Netherlands, what is it in Australia?",["evening or night","afternoon too"],"The Earth turns, so it is not daytime everywhere at once."]]]),
st("tussen","↗️","in-between directions","North-east and south-west","Between north and east lies north-east. There are four of these in-between directions. You hear them in the weather forecast: the wind is from the south-west.",
 "Feel where the wind is coming from (wet your finger or look at a flag). Roughly which direction is it blowing from?","Stand facing the north note. Point with your arms: north-east, south-west. One child calls, the others point.",
 ["Between two directions lies an in-between direction.","North-east is exactly between north and east. The name always starts with north or south.","A wind is named after where it comes from: a west wind blows from west to east."],
 [pics("What lies between north and east?",0,"Stick the two names together.",["↗️","north-east"],["↙️","south-west"]),
  ch("Which direction is opposite north-east?",0,"Flip both words.",["south-west","north-west","south-east"]),
  ch("There is a west wind. Where is the wind blowing to?",1,"It is named after where it comes from.",["to the west","to the east","to the north"])],
 [[["How many in-between directions are there?",["4","2"],"North-east, south-east, south-west and north-west."]],[["Where does a north wind come from?",["from the north","from the south"],"That's why it is usually cold."]],[["How many degrees is south-west on a compass?",["225","135","315"],"South is 180 and west 270; exactly in between is 225."]]]),
st("schat","💰","the treasure map","X marks the spot","All the pieces come together: direction, distance and landmarks. That is how a treasure map works: ten steps north from the old tree.",
 "Hide something small together (a pebble, a leaf) and make up the clue: from which point, which direction, how many steps?","Hide something small in the classroom and make up the clue: from the door, which direction, how many steps?",
 ["A treasure map has a start, a direction and a number of steps.","Always start from a fixed point. Then everyone ends up in the same place.","With a direction and a distance from a known point you can pin down any place on Earth."],
 [pics("What marks the treasure on a treasure map?",0,"Pirates always draw it.",["❌","a cross"],["⭕","a circle"]),
  ch("What do you need to find the treasure?",2,"Three things together.",["only a spade","only the number of steps","starting point, direction and distance"]),
  ch("From the tree: 10 steps north, then 10 steps east. Where is the treasure compared with the tree?",0,"In between the two directions.",["to the north-east","to the north-west","to the south"])],
 [[["Who looks for treasure?",["a pirate","a baker"],"With a map and a compass."]],[["Why do you start from a fixed point?",["otherwise everyone ends up somewhere else","it is more fun"],"You can't follow a route without a start."]],[["You walk 30 m north and 40 m east. How far are you from the start in a straight line?",["50 metres","70 metres","35 metres"],"Pythagoras' theorem: 30, 40, 50."]]])
];
var ORDER_KORT=["windroos","linksrechts","plattegrond","legenda","vakken","stappen"];
return{lang:"en",T:T,TYPES:TYPES,TIK:TIK,NOOR:NOOR,NUL:NUL,ROOMS:ROOMS,OPEN:OPEN,OPEN0:OPEN0,CLIFF:CLIFF,CLIFFLAST:CLIFFLAST,REVEAL:REVEAL,REVEAL0:REVEAL0,S:S,KORT:ORDER_KORT,KEYS:KEYS,FREE:false,
  LEADNOTE:"Tip: check beforehand where north is (map app or compass) and bring a compass if you can. Playing indoors: put four notes N, E, S and W on the right walls; every station has an indoor task. Outdoors: agree on the play area (about 300 metres) and an end time. Ages 4–7 do an activity and three mini games at every spot, no reading needed. At 'Measuring with steps' the team types its own count.",
  LES:[
   {intro:["Show a plan of the school or classroom. What do the children recognise?","Practise together: point left, right, in front and behind. Put the four compass directions up in the classroom.","Teams of 4–6 with an adult, one phone per team, enter the case code. Turn reading aloud on."],
    na:["Which station was the most fun? What did you do there?","Draw the classroom from above on the board together. Where does everyone sit?","Play robots: one child gives orders, another follows them exactly.","Homework: draw your bedroom from above."],
    doelen:"Ages 7–8 (ages 4–7 play the game version): left and right, the four compass directions, recognising a plan as a view from above, following a simple route."},
   {intro:["Show a map of your own neighbourhood. Where is north? What is in the key?","Practise finding grid squares on a map, or play Battleships on the board.","Teams of 4–6, one phone per team, enter the case code. Agreement: take turns to answer."],
    na:["Let teams draw the route of the game on a map.","In pairs, make a plan of the playground with a key and north arrow.","Work with scale 1 : 100: how long is the classroom on paper?","Going further: write directions from school to home with landmarks and compass directions."],
    doelen:"Ages 8–10: map skills (key, grid squares, north arrow, simple scale), in-between directions, giving directions, the Netherlands and its provinces."},
   {intro:["Ask: how did people find the way before phones? Discuss compass, sun and stars.","Revise scale with a real 1 : 25,000 map: how far is 4 centimetres?","Teams of 4–6, one phone per team, enter the case code. Whoever isn't typing estimates whether the answer can be right."],
    na:["Let teams measure a distance on a map and convert it to metres and walking time.","Discuss coordinates: find the latitude and longitude of your own town.","Make a treasure map for another group with direction, distance and landmarks.","Going further: why does Greenland look so big on a world map? Compare map and globe."],
    doelen:"Ages 10–12: calculating with scale, compass directions in degrees, coordinates, contour lines, topography of the Netherlands, Europe and the world."}
  ]}
})();
