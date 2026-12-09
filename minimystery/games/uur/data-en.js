/* Cuckoo! What time is it? – MiniMystery Education (telling the time, ages 4–12). Texts and time stations (EN).
   English version of data-nl.js; English clock language (half past, quarter to). Built from the maths data: see claude/klokkijken.md. */
window.KK_DATA=(function(){
var Y=new Date().getFullYear();
var T={
  today:"Start today's case",extra:"Extra case",voice:"Read aloud",voiceOn:"Reading aloud is on",voiceOff:"Reading aloud is off",
  start:"Open the time station",next:"Next ▸",back:"Back",close:"Close",cancel:"Cancel",ok:"Check ▸",listen:"Read aloud",
  loc:"Where are you? The phone will ask for your location.",pois:"Miss Noor is looking for clock stations nearby…",nomap:"The map service is busy. We'll play on a drawn map.",
  noGps:"This phone has no GPS.",denied:"Location is turned off. Turn it on in the settings, or play without a map.",fail:"That didn't work",
  corner:"Corner",task:"Station {i} of {n}",clue:"Time key {n} of {t}",
  near:"Next station in {d} m",warm:"Warm! {d} m to go",hot:"Hot! There's a station here",radarAll:"All the time keys! Off to the big clock.",
  here:"Here's a clock station",look:"Open the station",walk:"Walk there",gps:"We're really here (GPS isn't sure)",
  notebook:"Time notebook",nbK:"Time keys",nbM:"Your measurements",nbNone:"Nothing found yet. Walk to the first station.",
  menu:"Menu",mBack:"Back to the case",mHome:"Pause, carry on later",mWipe:"Delete this case",mLead:"Leader's sheet",saved:"Saved. You can carry on later.",
  wipe:"Delete",wipeY:"Delete this case",wipeAll:"Delete everything (archive too)",wipeQ:"Delete case?",wipeT:"Your progress will be lost.",allQ:"Delete everything?",allT:"The case, the archive and the settings will be deleted.",allY:"Yes, delete everything",wiped:"Deleted",
  dH:"Enter a case code",dT:"With a case code, several phones play the same case: the same places, the same stations. That way each class or group gets one case for all its teams.",dGo:"Get the case",dBad:"We don't know that code. Codes start with KK.",
  demoCase:"Practice round · drawn town",demoTip:"Tap a place on the map: your group will walk there by itself.",
  howH:"How does it work?",
  won:"The clock is ticking again",dipBtn:"Certificate (A4)",dipH:"Clock Reader Certificate",dipNote:"Print or save. One per team, or print one for every child.",leadBtn:"Leader's sheet",home:"Back to the start",dl:"Save",shareBtn:"Share",copied:"Copied",
  shareTxt:"We brought Cuckoo back! Case {c} · {s} · {m} min. ",missed1:"No hints: three stars.",
  pzT:"Talk it over together. One person types.",wrong:"Not quite. Work it out together again.",wrongHint:"Not quite. Use the hint, or work it out together again.",hintBtn:"💡 Hint",hintUsed:"Hint used",
  countGo:"Done ▸",photoGo:"📷 Take the photo",photoAgain:"Try again",photoOk:"That's the one! ▸",photoKeep:"The photo stays on this phone.",
  keyGet:"A time key:",tipH:"Clock tip",
  finH:"The big clock",finT:"Tap your time keys from early to late. If the order is right, the clock runs again.",finT0:"Tap the times: the earliest first, then a later one each time.",finBad:"That isn't the earliest one left. Start again.",finHint:"Look at the hour first. Same hour? Then look at the minutes.",finHint0:"The earliest time first. Which one comes first on the clock?",finNot:"Do all the stations first. {n} to go.",finOk:"TICK, TOCK! The big clock is running again. Cuckoo is back!",
  stripT:"Case {c}",keysBar:"Time keys",
  gbH:"In the building",gbT:"Choose the places in your school. The leader puts a card with a code at each place (print them from the leader's sheet). Teams go to the place and type the code.",gbNoCards:"Without cards (teams press 'We're here' themselves)",gbGo:"Start the case",gbMin:"Choose at least {n} places (or the places will repeat).",
  gbGoto:"Go to:",gbCode:"Type the code from the card at that place",gbHere:"We're here ▸",gbBad:"That code doesn't belong to this place. Have another look at the card.",gbCards:"Place cards (to put up)",gbCardT:"Clock station",
  leadH:"Leader's sheet",leadT:"For the leader only. This sheet belongs to this case code: all teams with this code get exactly these stations.",leadTeams:"Team scores (keep track yourself)",leadTeam:"Team",leadDone:"Finished at",leadPrint:"Print",leadCode:"Case code",
  lvl:["ages 7–8","ages 8–10","ages 10–12","ages 4–6","ages 6–7"],
  nw:{6:"six",8:"eight",10:"ten"},
  clockQ:["What time is it on this clock?","What time is it on this clock? Type it like 8:15.","What time is it on this clock? Type it like 8:35."],
  kv:{fp:["Bike shed","Bus stop","Playground","Schoolyard","Bridge","Park","Church","Square","Shop","Postbox","Kiosk","Bench"],
    all:"All the time keys! Off to the clock.",near:"Station in {d} m",cold:"Cold… try walking another way",cool:"Lukewarm. It's getting closer",warm:"Warm! Well done!",hot:"HOT! Look around you!",here:"Here's the station!",first:"Start walking, the compass will show the way",noDir:"Walk a little way, then the compass will know the direction",
    map:"Map",kids:"Story map",mapTip:"The real map. Tap Story map for the children's drawing.",goDemo:"We're (pretend) walking to {p}…",inSteps:"{n} steps to go",
    mNoMap:"Carry on without a map (same case)",switched:"Carrying on without a map. Same case, same stations.",virtOut:"We couldn't find a map of the area. You'll walk on the story map: the arrow and warm/cold will show the way.",
    noMapQ:"No location today?",noMapT:"The phone isn't giving a location. You can play the same case without a map: the stations then come one after another, and you walk to a new spot yourselves.",noMapGo:"Carry on without a map",
    inH:"Indoors: walking on the spot",inT:"You're walking on the story map. Walk on the spot (or around the room) with the phone in your hand; every step counts. If that doesn't work, the steps will walk by themselves.",inSensor:"Count real steps",inTempo:"Steps walk by themselves",inNoSensor:"No motion sensor found. The steps will now walk by themselves."}
};
var TYPES={kerk:"the church",hotel:"the hotel",bank:"the bank",apotheek:"the chemist's",cafe:"the café",bieb:"the library",park:"the park",school:"the school",kunst:"the artwork",tank:"the petrol station",winkel:"the shop",halte:"the bus stop",post:"the postbox",bankje:"the bench",hoek:"the corner"};
var TIK="Mr Tik",NOOR="Miss Noor",NUL="Cuckoo";
var ROOMS=["The hall by the entrance","The assembly hall","The gym","The library or reading corner","The stairs","By the staff room","The kitchen","The playground","An infants' classroom","An upper-school classroom","By the head teacher's office","The bike shed","The indoor play room","The coat pegs"];
var OPEN={
  school:"This morning the tower stayed silent. No cuckoo at nine, no cuckoo at ten. On the door of the big clock there was a note: \"Nobody looks at me any more. Everyone just asks a phone. I'm off. – Cuckoo.\" And now every clock has stopped. You are going to show Cuckoo that you can read the clock. There is a time station at {N} spots. Every station gives a time key. With all the keys in order, from early to late, the big clock runs again.",
  bso:"The tower is silent. No cuckoo! On the door of the big clock there's a note: \"Nobody looks at me any more. I'm off. – Cuckoo.\" And now every clock has stopped. What time is it? No idea! You are going to bring Cuckoo back. There is a time station at {N} spots. Every station gives a time key. All the keys from early to late: then the clock ticks again."
};
var OPEN0={
  school:"Cuckoo is gone! He lived in the big clock. But nobody looked at the clock any more. Now every clock has stopped. There is a time station at {N} spots. There you show that you can tell the time. Every station gives a time. All the times from early to late: then the clock runs again.",
  bso:"Cuckoo is gone! He lived in the big clock. Now every clock has stopped. There is a time station at {N} spots. There you read the clock. Every station gives a time. All the times from early to late: then the clock runs again!"
};
var CLIFF=["Can you hear that? Far away: cuckoo!","Well read. That's how you tell the time.","Another time key. Keep it in the time notebook.","There's a little feather on the pavement. Cuckoo was here.","The hands are starting to tremble.","On to the next station!"];
var CLIFFLAST="That was the last station! Now put all the time keys from early to late, and the clock will run again.";
var REVEAL={
  school:"<p>TICK. TOCK. The hands of the big clock start to move. The little door flaps open and there he is: \"Cuckoo! Cuckoo!\"</p><p>\"So you can do it,\" says Cuckoo. \"Hours, half hours, quarters, even station time. Then I'll stay.\"</p><p>Miss Noor looks up. \"Right on time,\" she says. \"It's break.\"</p>",
  bso:"<p>TICK. TOCK! The hands are turning again. The little door flies open: \"Cuckoo! Cuckoo!\"</p><p>\"You can tell the time!\" calls Cuckoo. \"Then I'll stay in my clock.\"</p><p>Mr Tik looks at his watch and grins. \"Right on time for a drink.\"</p>"
};
var REVEAL0={
  school:"<p>TICK, TOCK! The clock is running again. The little door opens: \"Cuckoo!\"</p><p>\"You can tell the time,\" says Cuckoo. \"Then I'll stay.\"</p><p>Miss Noor laughs. It's exactly break time!</p>",
  bso:"<p>TICK, TOCK! The clock is running again. The little door opens: \"Cuckoo!\"</p><p>\"You can tell the time! Then I'll stay.\"</p><p>Mr Tik grins. Time for a drink!</p>"
};
var st=function(id,ico,dom,title,intro,out,inn,tip,lvl,more){return{id:id,ico:ico,dom:dom,title:title,intro:intro,act:{out:out,in:inn||out},tip:tip,lvl:lvl,more:more}};
var tx=function(q,a,hint){return{kind:"text",q:q,a:[].concat(a),hint:hint}};
var mins=function(h,m){return h*60+m};
var K0=[],hh;for(hh=1;hh<=11;hh++){K0.push({s:hh+" o'clock",v:mins(hh,0)});K0.push({s:"half past "+hh,v:mins(hh,30)})}
var KEYS=[K0,
  [["5 past 1",1,5],["quarter past 2",2,15],["10 to 3",2,50],["quarter to 4",3,45],["20 past 4",4,20],["half past 5",5,30],["5 to 6",5,55],["quarter past 7",7,15],["10 past 8",8,10],["quarter to 9",8,45],["half past 9",9,30],["5 past 10",10,5],["20 to 11",10,40],["quarter past 11",11,15],["10 to 12",11,50]].map(function(a){return{s:a[0],v:mins(a[1],a[2])}}),
  ["00:20","06:35","07:50","09:05","10:40","11:55","12:20","13:10","14:45","15:25","16:30","17:55","18:15","19:40","20:05","21:50","22:35","23:10"].map(function(t){var p=t.split(":");return{s:t,v:mins(+p[0],+p[1])}})
];
var ch=function(q,a,hint,opts){return{kind:"choice",q:q,c:opts,a:a,hint:hint}};
var pics=function(q,a,hint,o1,o2){return{kind:"choice",q:q,c:[{e:o1[0],t:o1[1]},{e:o2[0],t:o2[1]}],a:a,hint:hint}};

var S=[
st("wijzers","🕐","telling the time","The two hands","Cuckoo has flown away, and now nobody looks at the clock. Show that you still can! The short hand points to the hour, the long hand to the minutes.",
 "Make a clock together: stand in a circle, two children are the hands. Set the clock to 3 o'clock. And to 9 o'clock.","",
 ["The short hand is the hour hand. When the long hand is on the 12, it is exactly on the hour.","Long hand on the 3 is quarter past, on the 6 half past, on the 9 quarter to.","Every number is 5 minutes for the long hand. On the 7: 7 × 5 = 35 minutes."],
 [{kind:"clock",hint:"Look at the short hand: which number does it point to?"},{kind:"clock",hint:"Short hand = hour. Long hand on 3 = quarter past, on 6 = half past, on 9 = quarter to."},{kind:"clock",hint:"Long hand: every number is 5 minutes. Count in fives."}],
 [[["Which hand is the shortest?",["the hour hand","the minute hand"],"The short hand shows the hour."]],[["How many times does the long hand go round in one hour?",["once","12 times","60 times"],"One lap of the long hand is exactly one hour."]],[["How many degrees does the long hand turn in a quarter of an hour?",["90 degrees","45 degrees","15 degrees"],"A full turn is 360 degrees. A quarter of that is 90."]]]),
st("half","🕧","half hours","Half past","At half past, the long hand points straight down, to the 6. Half past three is half an hour after three o'clock.",
 "Point one arm straight down: that is the long hand at half past. Now point your other arm between two numbers.","",
 ["Half past three: the long hand on the 6, the short hand between the 3 and the 4.","Half past seven is 7:30. Half past is always 30 minutes after the hour.","In Dutch 'half acht' means 7:30: they count towards the next hour, English counts from the last one."],
 [pics("The long hand is on the 6. The short hand is between the 3 and the 4. What time is it?",0,"It is after 3 o'clock, but not yet 4.",["🕞","half past 3"],["🕟","half past 4"]),
  ch("It is half past 7. What does a digital clock show?",0,"Half past is 30 minutes after the hour.",["7:30","8:30","7:50"]),
  ch("The station clock shows 19:30. How do you say that?",0,"19 hours is 7 in the evening.",["half past 7 in the evening","half past 6 in the evening","half past 8 in the evening"])],
 [[["Half past 2. Has it been 2 o'clock already?",["yes","no"],"Half past 2 is half an hour after 2 o'clock."]],[["How many minutes is half an hour?",["30","50","15"],"An hour is 60 minutes. Half of that is 30."]],[["How many half hours are there in a day?",["48","24","12"],"24 hours, and every hour has two halves."]]]),
st("kwart","🕒","quarters","Quarter past and quarter to","A quarter of an hour is 15 minutes. When the long hand is on the 3 it is quarter past. On the 9 it is quarter to.",
 "Stretch your arm to the right: quarter past. Stretch your arm to the left: quarter to. One child calls a time, the others point.","",
 ["Quarter past: the long hand points right. Quarter to: it points left.","Quarter to 6 is 5:45. You are still a quarter of an hour before 6.","Four quarters make an hour: 4 × 15 = 60."],
 [pics("The long hand points to the 3. What is that?",0,"The 3 is on the right of the clock.",["➡️","quarter past"],["⬅️","quarter to"]),
  ch("It is quarter to 6. What does a digital clock show?",0,"A quarter of an hour before 6.",["5:45","6:15","6:45"]),
  tx("How many minutes is three quarters of an hour?",["45"],"One quarter is 15 minutes.")],
 [[["How many quarters are there in an hour?",["4","2"],"Quarter past, half past, quarter to and the full hour."]],[["Quarter past 2. How many minutes until half past 2?",["15","30","45"],"From quarter past to half past is one quarter."]],[["Which fraction goes with a quarter of an hour?",["1/4 hour","1/15 hour","1/2 hour"],"Fifteen minutes is a quarter of sixty."]]]),
st("dag","🌅","parts of the day","Morning, afternoon, evening, night","A day has four parts. In the morning you get up, in the afternoon you are at school or outside, in the evening you eat and at night you sleep.",
 "Act it out without words: getting up, having lunch, brushing your teeth, sleeping. The others guess which part of the day it is.","",
 ["Morning, afternoon, evening, night. Every day goes like that.","Morning lasts until 12, afternoon until about 6, evening until midnight.","A full day and night together is 24 hours."],
 [pics("When do you eat breakfast?",0,"You eat breakfast after getting up.",["🌅","in the morning"],["🌙","in the evening"]),
  ch("It is 15:00. Which part of the day is that?",1,"15 hours is 3 o'clock. After lunch.",["the morning","the afternoon","the night"]),
  tx("How many hours are there in a day and a night together?",["24"],"The short hand goes round twice.")],
 [[["When is it dark?",["at night","in the afternoon"],"At night the sun is on the other side of the Earth."]],[["What time is it in the middle of the day?",["12 o'clock","6 o'clock","9 o'clock"],"Twelve noon. After that the afternoon begins."]],[["What causes day and night?",["the Earth spins on its axis","the sun goes round the Earth","the moon gets in the way"],"The Earth turns round once every 24 hours."]]]),
st("week","📅","days of the week","The days of the week","Seven days make a week. After Sunday the week starts again. Cuckoo used to call the hours every day; now you have to keep track yourselves.",
 "Stand in a row. The first one calls Monday, the next Tuesday, and so on. How fast can you do the whole week?","",
 ["Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.","In a week it is the same day again. So only count the days that are left over.","Seven days on is the same day. Ten days back is the same as three days back."],
 [pics("Which day comes after Monday?",0,"Say the days: Monday, …",["2️⃣","Tuesday"],["7️⃣","Sunday"]),
  ch("Today is Wednesday. Which day is it in 3 days?",2,"Count on: Thursday, Friday, …",["Friday","Sunday","Saturday"]),
  ch("Today is Thursday. Which day was it 10 days ago?",0,"Seven days back is Thursday too. Then three more.",["Monday","Tuesday","Sunday"])],
 [[["How many days are there in a week?",["7","5"],"Five school days and two weekend days."]],[["Which days are the weekend?",["Saturday and Sunday","Friday and Saturday","Sunday and Monday"],"Most children are off on Saturday and Sunday."]],[["How many hours are there in a week?",["168","148","240"],"7 × 24 = 168."]]]),
st("maand","🍂","months and seasons","Months and seasons","A year has twelve months and four seasons. Look around you: the trees, the light and the sky tell you which season it is.",
 "Look at the trees and the sky. Which season is it now? Name three things that show it.","Look outside. Which season is it now? Name three things that show it.",
 ["Spring, summer, autumn, winter. Every season lasts three months.","Thirty days have September, April, June and November. The rest have 31, except February.","A leap year has 366 days: February gets one extra."],
 [pics("In which season is there snow?",0,"It is cold then.",["⛄","winter"],["☀️","summer"]),
  tx("How many months are there in a year?",["12","twelve"],"From January to December."),
  tx("How many days does February have in a leap year?",["29"],"Normally 28. In a leap year one more.")],
 [[["Which season comes after summer?",["autumn","spring"],"That is when the leaves fall."]],[["Which month comes after March?",["April","May","February"],"January, February, March, April."]],[["How often is there a leap year?",["every 4 years","every 2 years","every 10 years"],"A year really lasts 365 and a quarter days. After four years that makes a whole day."]]]),
st("digitaal","⏰","digital time","The digital clock","An alarm clock, a phone and the oven show the time in numbers. The hours come before the colon, the minutes after it.",
 "Find a digital clock near you: on a phone, a bus stop or a shop. Read the time out loud.","",
 ["7:00 is seven o'clock. Two zeros at the end mean exactly on the hour.","08:15 is quarter past eight. 08:45 is quarter to nine.","Twenty past three in the afternoon is 15:20."],
 [pics("The alarm clock shows 7:00. What time is it?",0,"The number before the dots is the hour.",["⏰","7 o'clock"],["🕛","12 o'clock"]),
  ch("The alarm clock shows 08:15. How do you say that?",0,"15 minutes is a quarter of an hour.",["quarter past 8","quarter to 8","half past 8"]),
  ch("It is twenty past three in the afternoon. What does a digital clock show?",0,"3 in the afternoon is 15 hours.",["15:20","15:40","14:20"])],
 [[["The clock shows 3:00. Is it exactly on the hour?",["yes","no"],"Two zeros after the dots: exactly on the hour."]],[["What does 09:30 mean?",["half past 9","half past 10","quarter past 9"],"Thirty minutes after 9."]],[["What comes one minute after 09:59?",["10:00","09:60","10:59"],"After 59 minutes a new hour starts."]]]),
st("later","⏩","adding time","A little later","What time is it in an hour? And in half an hour? That is calculating with the clock: you move the hands forward in your head.",
 "Walk like a clock hand around a post or tree. One lap is an hour. What time is it after two laps if you started at 1 o'clock?","Walk like a clock hand around a chair. One lap is an hour. What time is it after two laps if you started at 1 o'clock?",
 ["One hour later: the short hand moves on one number.","Half an hour later: the long hand turns half a lap.","Do the hours first, then the minutes. More than 60 minutes? Then an hour is added."],
 [pics("It is 2 o'clock. What time is it one hour later?",0,"Count one on.",["🕒","3 o'clock"],["🕐","1 o'clock"]),
  ch("It is quarter past 4. What time is it half an hour later?",0,"Quarter past, half past, quarter to…",["quarter to 5","5 o'clock","half past 4"]),
  tx("The film starts at 19:45 and lasts 1 hour and 35 minutes. When does it finish? Type it like hh:mm.",["21:20","21.20","2120"],"19:45 + 1 hour = 20:45. Then 35 minutes more.")],
 [[["It is 5 o'clock. What time was it one hour earlier?",["4 o'clock","6 o'clock"],"Earlier means counting back."]],[["It is half past 2. What time is it in an hour?",["half past 3","3 o'clock","half past 1"],"The minutes stay the same, the hour goes one on."]],[["It is 23:40. What time is it 45 minutes later?",["00:25","24:25","23:85"],"After 23:59 the day starts again at 00:00."]]]),
{id:"duur",ico:"⏱️",dom:"how long things take",title:"How long does it take?",intro:"You can feel time. A minute seems short when you play and long when you wait. You are going to measure a time yourselves.",
 act:{out:"One child stands on one leg. The others count the seconds calmly out loud: one elephant, two elephants… How many counts can they manage?",in:"One child stands on one leg. The others count the seconds calmly out loud: one elephant, two elephants… How many counts can they manage?"},
 tip:["One count is about a second, if you count calmly.","Sixty seconds is a minute. Sixty minutes is an hour.","Seconds to minutes: divide by 60. Minutes to seconds: times 60."],
 lvl:[{kind:"count",pre:"How many counts was it?",fn:function(x){return{kind:"choice",q:x+" counts. Is that longer or shorter than 10 counts?",c:[{e:"🔼",t:"Longer than 10"},{e:"🔽",t:"Shorter than 10"}],a:x>10?0:1}},hint:"Count to 10. Was your number bigger?"},
      {kind:"count",pre:"How many seconds was it?",fn:function(x){return{q:x+" seconds. Half a minute is added. How many seconds is that altogether?",a:[String(x+30)]}},hint:"Half a minute is 30 seconds."},
      {kind:"count",pre:"How many seconds was it?",fn:function(x){return{q:"Imagine it was not "+x+" seconds but "+x+" minutes. How many seconds is that?",a:[String(x*60)]}},hint:"Every minute has 60 seconds. So times 60."}],
 more:[[["Which takes longer?",["a minute","one count"],"A minute is sixty counts."]],[["How many seconds are there in a minute?",["60","100","30"],"Just like minutes in an hour."]],[["How many seconds are there in an hour?",["3600","360","6000"],"60 × 60 = 3600."]]]},
st("uur24","🌙","the 24-hour clock","Twenty-four hours","A clock has twelve numbers, but a day has 24 hours. So the short hand goes round twice. At a station or on the bus they keep counting: after 12 comes 13.",
 "Count out loud together from 12 to 24, and clap at every hour when you are already asleep.","",
 ["At 8 in the morning you go to school. At 8 in the evening it is nearly bedtime.","After 12 noon you keep counting: 13 hours is 1 o'clock, 14 hours is 2 o'clock.","Take 12 away: 21:30 is half past 9 in the evening."],
 [pics("It is 8 o'clock in the evening. What do you do then?",0,"In the evening it is dark.",["🛏️","nearly bedtime"],["🥣","have breakfast"]),
  ch("14:00 is the same as…",0,"Take 12 away.",["2 in the afternoon","4 in the afternoon","12 o'clock"]),
  ch("What time is 21:30?",0,"21 − 12 = 9. And then half an hour more.",["half past 9 in the evening","half past 8 in the evening","quarter past 9"])],
 [[["How many times a day is it 7 o'clock?",["twice","once"],"In the morning and in the evening."]],[["What time is 13:00?",["1 in the afternoon","3 in the afternoon","11 o'clock"],"13 − 12 = 1."]],[["How many hours are there between 09:00 and 17:00?",["8","7","12"],"From 9 to 12 is 3 hours, from 12 to 17 is 5 hours."]]]),
st("bus","🚌","departure times","Catching the bus","At the bus stop there is a board with times. That tells you how long you have to wait. Here you really need to read the clock!",
 "Find a bus stop, a shop with opening hours or a sign with times. Read one time out loud together.","Find the class timetable or the school's opening hours. Read one time out loud together.",
 ["Is the bus coming later than now? Then you have to wait.","From 10:25 to 10:40: count on the minutes. That is 15.","Across the hour: first up to the hour, then the rest. 13:52 → 14:00 is 8, then 17 more."],
 [pics("The bus comes at 3 o'clock. It is 2 o'clock now. What do you do?",0,"3 o'clock is later than 2 o'clock.",["⏳","wait an hour"],["🏃","it has gone"]),
  tx("The bus leaves at 10:40. It is 10:25 now. How many minutes do you have to wait?",["15"],"Count from 25 to 40."),
  tx("The train leaves at 13:52 and arrives at 14:17. How many minutes does the journey take?",["25"],"First to 14:00, that is 8 minutes. Then 17 more.")],
 [[["The shop opens at 9 o'clock. It is 8 o'clock. Is it open?",["no","yes"],"You are an hour early."]],[["The bus runs every quarter of an hour. How many times an hour is that?",["4 times","15 times","twice"],"Four quarters in an hour."]],[["A bus every 20 minutes, the first at 7:10. When does the fourth one come?",["8:10","8:30","7:50"],"7:10, 7:30, 7:50, 8:10."]]]),
st("kalender","🗓️","the calendar","The calendar","A calendar shows every day of the year. Every day has a date: a day, a month and a year.",
 "Tell each other when your birthday is. Whose birthday comes first, counting from today?","",
 ["A week has seven days. Next week it is the same day again.","Two weeks is 14 days. A month is about four weeks.","Counting past the end of the month? Then check how many days the month has."],
 [pics("How many days are there in a week?",0,"Count them: Monday, Tuesday, …",["7️⃣","seven"],["5️⃣","five"]),
  tx("How many days are two weeks together?",["14"],"Two times seven."),
  ch("Today is 28 May. What is the date in a week?",0,"May has 31 days.",["4 June","5 June","35 May"])],
 [[["What comes after 31 December?",["1 January","32 December"],"Then a new year begins."]],[["How many days are there in a year?",["365","356","300"],"And one more in a leap year."]],[["About how many weeks are there in a year?",["52","48","60"],"365 divided by 7 is a little more than 52."]]]),
st("zon","☀️","sun and shadow","The sun as a clock","Long ago people had no clocks. They looked at the sun and at their shadow. A sundial is the oldest clock there is.",
 "Stand in the sun and find your shadow. Is it longer or shorter than you? Point to where the sun is. Never look straight at the sun!","Find a window with light coming through. Where does the shadow of the frame fall? It moves all day.",
 ["At midday the sun is high. In the morning and evening it is low.","When the sun is high, your shadow is short. In the middle of the day it is shortest.","In summer time we put the clock one hour forward. Then the evenings stay light longer."],
 [pics("Where is the sun in the middle of the day?",0,"That is when it is brightest.",["⬆️","high in the sky"],["⬇️","low near the ground"]),
  ch("When is your shadow the shortest?",1,"That is when the sun is highest.",["early in the morning","in the middle of the day","in the evening"]),
  ch("What do we do with the clock when summer time starts?",0,"In spring the clock springs forward.",["one hour forward","one hour back","nothing"])],
 [[["When does the sun rise?",["in the morning","in the evening"],"The sun rises in the east."]],[["Where does the sun set?",["in the west","in the east","in the north"],"Up in the east, down in the west."]],[["A sundial and your watch often disagree. Why?",["clock time is the same for a whole zone","sundials are always broken","the sun is sometimes late"],"Everyone in a time zone uses the same clock time, but the sun is highest at a slightly different moment in each place."]]]),
st("secmin","⌛","seconds, minutes, hours","Seconds, minutes and hours","Sixty seconds make a minute. Sixty minutes make an hour. Why sixty? The Babylonians came up with that, four thousand years ago.",
 "Everyone close your eyes. Put your hand up when you think half a minute has passed. The leader watches the clock. Who was closest?","",
 ["A minute lasts much longer than a second.","A minute is 60 seconds. An hour is 60 minutes.","One and a half hours is 90 minutes. Two and a half hours is 150 minutes."],
 [pics("Which takes longer?",0,"In a minute you can count to sixty.",["⏱️","a minute"],["👏","a second"]),
  tx("How many seconds are there in a minute?",["60","sixty"],"As many as minutes in an hour."),
  tx("How many minutes is two and a half hours?",["150"],"Two hours is 120 minutes. Then half an hour more.")],
 [[["Which is the shortest?",["a second","an hour"],"A second is one count."]],[["How many minutes is a quarter of an hour?",["15","25","10"],"A quarter of 60."]],[["How many minutes is 0.25 hours?",["15","25","2.5"],"0.25 is a quarter. A quarter of 60 is 15."]]])
];
var ORDER_KORT=["wijzers","half","kwart","dag","later","digitaal"];
return{lang:"en",T:T,TYPES:TYPES,TIK:TIK,NOOR:NOOR,NUL:NUL,ROOMS:ROOMS,OPEN:OPEN,OPEN0:OPEN0,CLIFF:CLIFF,CLIFFLAST:CLIFFLAST,REVEAL:REVEAL,REVEAL0:REVEAL0,S:S,KORT:ORDER_KORT,KEYS:KEYS,FREE:false,
  LEADNOTE:"Tip: bring a real clock with hands, or use the clock on the screen. Agree on the play area (outdoors: everything within about 300 metres) and an end time. Ages 4–7 do an activity and three mini games at every spot, no reading needed. From age 7 the team answers one question per station and then plays a mini game. At the station 'How long does it take?' the team first types its own measurement.",
  LES:[
   {intro:["Show a clock with hands and ask: who knows what time it is now? What happens if nobody can read the clock any more?","Practise the full hours together: set the clock to 3, 7 and 12 o'clock. Two children play the hands.","Teams of 4–6 with an adult, one phone per team, enter the case code. Turn reading aloud on."],
    na:["Which station was the most fun? What did you do there?","Put the day in order together: getting up, school, dinner, bed. Roughly what time is each?","Let every child name one time that matters to them, and set the clock to it.","Homework: look at the clock tonight when you go to bed. What time is it?"],
    doelen:"Ages 7–8 (ages 4–7 play the game version): reading o'clock and half past on a clock with hands, parts of the day, days of the week, seasons, earlier and later."},
   {intro:["Ask: what time does school start? How do you say it, and what does a digital clock show?","Revise quarter past, half past and quarter to with arms as hands.","Teams of 4–6, one phone per team, enter the case code. Agreement: take turns to answer."],
    na:["Which time was the hardest? Let a team explain how they worked it out.","Make a daily timetable together with digital times and clock faces side by side.","Work out with the class: how many minutes is break, PE, the whole school day?","Going further: let children read a bus timetable or TV guide and make up questions for each other."],
    doelen:"Ages 8–10: reading quarters and minutes, linking analogue and digital, working out durations within the hour, calendar and months, seconds and minutes."},
   {intro:["Ask: why does the station show 15:20 and not 'twenty past three'? Discuss the 24-hour clock.","Let pupils estimate how long a minute lasts with their eyes closed.","Teams of 4–6, one phone per team, enter the case code. Whoever isn't typing estimates whether the answer can be right."],
    na:["Work out a journey with a change together: departure, travel time, waiting time, arrival.","Discuss summer time and winter time: what changes, and why do we do it?","Let teams write their own time problem across the hour and give it to another team.","Going further: time zones. What time is it now in New York and in Tokyo?"],
    doelen:"Ages 10–12: the 24-hour clock, calculating with time across the hour, converting between seconds, minutes and hours, reading timetables, calendar calculations, summer time."}
  ]}
})();
