/* MiniMystery – Gezocht: koppeling tussen de telefoons van één spel.
   Geen account en geen sleutel: de telefoons praten via openbare, gratis doorgeefpunten (MQTT-brokers over wss).
   Alles wat verstuurd wordt is versleuteld met de spelcode (AES-GCM; sleutel en kanaalnaam via PBKDF2 uit de code),
   dus het doorgeefpunt ziet alleen onleesbare blokjes op een kanaal met een willekeurige naam.
   We verbinden met alle doorgeefpunten tegelijk en sturen elk bericht naar elk punt dat open is; dubbele berichten vallen weg.
   Valt er één uit, dan merkt het spel daar niets van. Daarnaast BroadcastChannel (twee tabbladen op één toestel, handig bij testen).

     GZNet.open(code,{onMsg(obj), onState({up,total})}) → Promise<{send(obj), close(), up()}>
     Andere doorgeefpunten: window.GZ_BROKERS = ["wss://…/mqtt", …]   Zonder tabblad-koppeling: window.GZ_NOBC = true of ?nobc in de link */
(function(){
"use strict";
var BROKERS=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt","wss://test.mosquitto.org:8081/mqtt"];
var te=new TextEncoder(),td=new TextDecoder();
var ALPHA="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function norm(c){c=String(c||"").toUpperCase().replace(/[^A-Z0-9]/g,"").replace(/^V0S/,"VOS");return c.length===6?"VOS"+c:c}
function show(c){c=norm(c);return c.slice(0,3)+"-"+c.slice(3,6)+"-"+c.slice(6)}
function newCode(){var a=new Uint8Array(6);crypto.getRandomValues(a);var s="";for(var i=0;i<6;i++)s+=ALPHA[a[i]%32];return "VOS"+s}
function hex(b){var s="";for(var i=0;i<b.length;i++)s+=("0"+b[i].toString(16)).slice(-2);return s}

function derive(code){
  return crypto.subtle.importKey("raw",te.encode(norm(code)),"PBKDF2",false,["deriveBits"]).then(function(k){
    return crypto.subtle.deriveBits({name:"PBKDF2",salt:te.encode("minimystery|gezocht|v1"),iterations:150000,hash:"SHA-256"},k,384)}).then(function(bits){
    var b=new Uint8Array(bits);
    return crypto.subtle.importKey("raw",b.slice(0,32),"AES-GCM",false,["encrypt","decrypt"]).then(function(key){return{key:key,topic:"mmgz/"+hex(b.slice(32,48))}})})}
function seal(key,obj){var iv=new Uint8Array(12);crypto.getRandomValues(iv);
  return crypto.subtle.encrypt({name:"AES-GCM",iv:iv},key,te.encode(JSON.stringify(obj))).then(function(ct){var o=new Uint8Array(12+ct.byteLength);o.set(iv);o.set(new Uint8Array(ct),12);return o})}
function unseal(key,buf){return crypto.subtle.decrypt({name:"AES-GCM",iv:buf.slice(0,12)},key,buf.slice(12)).then(function(pt){return JSON.parse(td.decode(pt))})}

/* ---------- MQTT 3.1.1, alleen wat we nodig hebben (QoS 0) ---------- */
function str(s){var b=te.encode(s),o=new Uint8Array(2+b.length);o[0]=b.length>>8;o[1]=b.length&255;o.set(b,2);return o}
function pkt(type,parts){var n=0,i;for(i=0;i<parts.length;i++)n+=parts[i].length;var len=[],x=n;do{var d=x%128;x=Math.floor(x/128);if(x>0)d|=128;len.push(d)}while(x>0);
  var o=new Uint8Array(1+len.length+n),p=0;o[p++]=type;for(i=0;i<len.length;i++)o[p++]=len[i];for(i=0;i<parts.length;i++){o.set(parts[i],p);p+=parts[i].length}return o}
function Link(url,topic,onPub,onChange){var ws=null,up=false,dead=false,buf=new Uint8Array(0),ping=null,wait=1500,timer=null;
  function set(v){if(up!==v){up=v;onChange()}}
  function parse(){for(;;){if(buf.length<2)return;var mul=1,len=0,p=1,d;do{if(p>=buf.length)return;d=buf[p++];len+=(d&127)*mul;mul*=128}while(d&128);
      if(buf.length<p+len)return;var type=buf[0]>>4,body=buf.subarray(p,p+len);buf=buf.slice(p+len);
      if(type===2){if(body[1]===0){ws.send(pkt(0x82,[new Uint8Array([0,1]),str(topic),new Uint8Array([0])]))}else{try{ws.close()}catch(e){}}}
      else if(type===9){set(true);wait=1500}
      else if(type===3){var tl=body[0]<<8|body[1];if(body.length>=2+tl)onPub(body.slice(2+tl))}}}
  function connect(){if(dead)return;try{ws=new WebSocket(url,["mqtt"])}catch(e){retry();return}ws.binaryType="arraybuffer";
    var id="gz"+Math.random().toString(36).slice(2,12),me=ws,to=setTimeout(function(){if(!up)try{me.close()}catch(e){}},9000);
    ws.onopen=function(){ws.send(pkt(0x10,[str("MQTT"),new Uint8Array([4,2,0,30]),str(id)]));
      clearInterval(ping);ping=setInterval(function(){if(ws&&ws.readyState===1)ws.send(new Uint8Array([0xC0,0]))},20000)};
    ws.onmessage=function(e){var a=new Uint8Array(e.data),n=new Uint8Array(buf.length+a.length);n.set(buf);n.set(a,buf.length);buf=n;try{parse()}catch(err){buf=new Uint8Array(0)}};
    ws.onclose=ws.onerror=function(){if(me!==ws)return;clearTimeout(to);clearInterval(ping);ws=null;buf=new Uint8Array(0);set(false);retry()}}
  function retry(){if(dead||timer)return;timer=setTimeout(function(){timer=null;connect()},wait);wait=Math.min(20000,wait*1.7)}
  connect();
  return{up:function(){return up},url:url,send:function(bytes){if(up&&ws&&ws.readyState===1){try{ws.send(pkt(0x30,[str(topic),bytes]))}catch(e){}}},
    kick:function(){if(!up&&!ws){clearTimeout(timer);timer=null;wait=1500;connect()}},
    close:function(){dead=true;clearTimeout(timer);clearInterval(ping);try{ws&&ws.close()}catch(e){}}}}

function open(code,h){h=h||{};
  if(!window.crypto||!crypto.subtle)return Promise.reject(new Error("nocrypto"));
  return derive(code).then(function(k){
    var seen={},order=[],links=[],bc=null,me=Math.random().toString(36).slice(2,8),n=0;
    function fresh(id){if(seen[id])return false;seen[id]=1;order.push(id);if(order.length>600)delete seen[order.shift()];return true}
    function got(bytes){unseal(k.key,bytes).then(function(m){if(m&&m.$&&fresh(m.$)&&m.$.indexOf(me+":")!==0)h.onMsg&&h.onMsg(m.d)},function(){})}
    function state(){h.onState&&h.onState({up:links.filter(function(l){return l.up()}).length,total:links.length,local:!!bc})}
    (window.GZ_BROKERS||BROKERS).forEach(function(u){links.push(Link(u,k.topic,got,state))});
    if(!window.GZ_NOBC&&!/[?&]nobc\b/.test(location.search)&&window.BroadcastChannel){try{bc=new BroadcastChannel(k.topic);bc.onmessage=function(e){got(new Uint8Array(e.data))}}catch(e){bc=null}}
    document.addEventListener("visibilitychange",function(){if(!document.hidden)links.forEach(function(l){l.kick()})});
    addEventListener("online",function(){links.forEach(function(l){l.kick()})});
    state();
    return{send:function(obj){var id=me+":"+(++n);fresh(id);return seal(k.key,{$:id,d:obj}).then(function(b){links.forEach(function(l){l.send(b)});if(bc)try{bc.postMessage(b.buffer.slice(0))}catch(e){}})},
      up:function(){return links.filter(function(l){return l.up()}).length},local:function(){return !!bc},
      close:function(){links.forEach(function(l){l.close()});try{bc&&bc.close()}catch(e){}}}})}

window.GZNet={open:open,newCode:newCode,norm:norm,show:show,valid:function(c){return norm(c).length===9}};
})();
