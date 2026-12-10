
/* LIFE: 살아 있는 마을 — 모닥불 생존자·순찰 경비병·주민(등불 수에 따라 늘어남)·엔딩 후 자유롭게 걷는 주민, 까마귀·나방·쥐·검은 고양이, 성벽 밖 눈빛, 말풍선 */
(function(){
 function lit(){return window.SUNUP?7:(window.LAMPN||0)}
 function P2(x,y,z){return [sx(x,y),sy(x,y)-(z||0)]}
 /* ── 사람 그리기 (발끝 X,Y) ── */
 function person(X,Y,o){if(window.NPCR&&NPCR.folk){var sc=(o.s||1)*1.3,dd=o.d||1;if(o.sit)NPCR.survivor(X,Y,dd,(o.s||1)*1.25,o);else if(o.helm)NPCR.watch(X,Y,dd,sc,o);else NPCR.folk(X,Y,dd,sc,o);if(o.item=='lantern'){try{LTS.push([X+18*dd,Y-22,150,'#ffb060'])}catch(e){}}return}var s=(o.s||1)*1.22,d=o.d||1,ph=o.ph||0,mv=o.mv?1:0,c=ctx;c.save();c.translate(X,Y);c.scale(s*d,s);
  c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(0,1,o.sit?17:12,5,0,0,7);c.fill();
  var sw=Math.sin(ph)*mv,br=Math.sin(tt*2+(o.seed||0))*.6;
  if(o.sit){/* 웅크려 앉은 모습: 담요 덩어리 */
   var g=c.createLinearGradient(-16,0,16,0);g.addColorStop(0,o.col);g.addColorStop(1,o.col2||'#140e0a');c.fillStyle=g;c.beginPath();c.moveTo(-16,0);c.quadraticCurveTo(-18,-18,-8,-26+br);c.quadraticCurveTo(0,-30+br,8,-26+br);c.quadraticCurveTo(18,-16,15,0);c.closePath();c.fill();
   c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1;c.beginPath();c.moveTo(-10,-6);c.quadraticCurveTo(0,-12,12,-5);c.stroke();
   c.fillStyle=o.col2||'#1a120c';c.beginPath();c.arc(2,-30+br,7.5,0,7);c.fill();c.fillStyle=o.skin;c.beginPath();c.ellipse(5,-29+br,3.2,4,0,0,7);c.fill();
   c.fillStyle=o.skin;c.beginPath();c.ellipse(13,-12,3,2.4,0,0,7);c.fill();/* 불 쬐는 손 */
   c.restore();return}
  /* 다리 */
  c.fillStyle=o.leg||'#1a1410';c.save();c.translate(-3,-14);c.rotate(sw*.45);c.fillRect(-2.2,0,4.4,14);c.restore();c.save();c.translate(3,-14);c.rotate(-sw*.45);c.fillRect(-2.2,0,4.4,14);c.restore();
  /* 몸(망토) */
  var g2=c.createLinearGradient(-11,0,11,0);g2.addColorStop(0,o.col);g2.addColorStop(1,o.col2||'#140e0a');c.fillStyle=g2;c.beginPath();c.moveTo(-11,-12);c.quadraticCurveTo(-12,-28,-7,-38+br*.5);c.lineTo(7,-38+br*.5);c.quadraticCurveTo(12,-28,11,-12);c.quadraticCurveTo(0,-9,-11,-12);c.fill();
  if(o.belt){c.fillStyle=o.belt;c.fillRect(-9,-22,18,2.5)}
  /* 팔 */
  c.strokeStyle=o.col2||'#140e0a';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-8,-34);c.lineTo(-10-sw*3,-21);c.stroke();var hx=9+sw*3,hy=o.item=='lantern'?-24:-21;c.beginPath();c.moveTo(8,-34);c.lineTo(hx,hy);c.stroke();
  /* 머리 */
  var hy0=-44+br*.5;c.fillStyle=o.skin;c.beginPath();c.ellipse(1,hy0,5,6,0,0,7);c.fill();
  if(o.hood){c.fillStyle=o.col2||'#140e0a';c.beginPath();c.moveTo(-7,hy0+6);c.quadraticCurveTo(-9,hy0-9,1,hy0-10);c.quadraticCurveTo(10,hy0-9,8,hy0+5);c.lineTo(5,hy0+2);c.quadraticCurveTo(4,hy0-5,1,hy0-5);c.quadraticCurveTo(-3,hy0-4,-3,hy0+3);c.closePath();c.fill()}
  else if(o.helm){c.fillStyle=o.helm;c.beginPath();c.arc(1,hy0-1,6.2,Math.PI,0);c.fill();c.fillRect(-5.5,hy0-1,13,2)}
  else if(o.hair){c.fillStyle=o.hair;c.beginPath();c.arc(1,hy0-1.5,5.4,Math.PI*1.05,-.05);c.fill()}
  c.fillStyle='#1a0e08';c.fillRect(3,hy0-1,1.4,1.6);
  /* 들고 있는 것 */
  if(o.item=='lantern'){c.strokeStyle='#2a2018';c.lineWidth=1.2;c.beginPath();c.moveTo(hx,hy);c.lineTo(hx,hy+5);c.stroke();c.fillStyle='#2a2018';c.fillRect(hx-4,hy+5,8,10);var f=.8+.2*Math.sin(tt*11+(o.seed||0));c.fillStyle='rgba(255,'+Math.round(190*f)+',90,1)';c.fillRect(hx-2.6,hy+7,5.2,6);c.save();c.globalCompositeOperation='lighter';var lg=c.createRadialGradient(hx,hy+10,1,hx,hy+10,22);lg.addColorStop(0,'rgba(255,190,90,.55)');lg.addColorStop(1,'rgba(255,150,60,0)');c.fillStyle=lg;c.beginPath();c.arc(hx,hy+10,22,0,7);c.fill();c.restore()}
  if(o.item=='spear'){c.strokeStyle='#3a2a1a';c.lineWidth=2;c.beginPath();c.moveTo(-10-sw*3,-21+10);c.lineTo(-12-sw*3,-64);c.stroke();c.fillStyle='#9a9aa0';c.beginPath();c.moveTo(-12-sw*3,-64);c.lineTo(-14.5-sw*3,-56);c.lineTo(-9.5-sw*3,-56);c.closePath();c.fill()}
  if(o.item=='bucket'){c.fillStyle='#4a3420';c.beginPath();c.moveTo(hx-5,hy+2);c.lineTo(hx+5,hy+2);c.lineTo(hx+4,hy+11);c.lineTo(hx-4,hy+11);c.closePath();c.fill();c.strokeStyle='#2a1a0c';c.lineWidth=1;c.beginPath();c.arc(hx,hy+2,5,Math.PI,0);c.stroke()}
  if(o.item=='lute'){c.fillStyle='#7a4a22';c.beginPath();c.ellipse(4,-22,6,8,-.5,0,7);c.fill();c.strokeStyle='#4a2a12';c.lineWidth=2;c.beginPath();c.moveTo(7,-27);c.lineTo(16,-40);c.stroke()}
  if(o.item=='basket'){c.fillStyle='#6a4a24';c.beginPath();c.ellipse(hx,hy+3,6,4,0,0,Math.PI);c.fill();c.fillStyle='#8a3a2a';c.beginPath();c.arc(hx-2,hy+1,1.8,0,7);c.arc(hx+2,hy+1.5,1.8,0,7);c.fill()}
  c.restore();
  if(o.item=='lantern'){try{LTS.push([X+11*(o.s||1)*(o.d||1),Y-(o.s||1)*15,150,'#ffb060'])}catch(e){}}}
 /* ── 등장인물 ── */
 var PPL=[
  {id:'s1',need:0,x:TC-62,y:TC+100,sit:1,col:'#4a3a2c',col2:'#2a1e14',skin:'#c9a07a',d:1,talk:['불씨가 사라지기 전에…','조금만… 조금만 더 버티면 돼.','따뜻하다… 아직은.','이 불이 꺼지면… 우리도 끝이야.']},
  {id:'s2',need:0,x:TC-108,y:TC-30,sit:1,col:'#3a3442',col2:'#1c1824',skin:'#b89070',d:1,talk:['눈을 감으면… 어둠이 속삭여.','오늘 밤도… 살아남았군.','사냥꾼 양반… 불씨를 지켜 줘.','해가 뜨던 날을… 기억하나?']},
  {id:'g1',need:0,tab:'#3a2a4a',patrol:{r:470,sp:.09,a:0},col:'#3a3a44',col2:'#1c1c22',skin:'#c4987a',helm:'#5a5a66',item:'lantern',belt:'#6a4a24',talk:['경계를 늦추지 마라.','성벽 밖으로 나가지 마시오.','등불이 하나라도 켜져 있으면 버틸 수 있소.'],sunTalk:['하하, 이젠 순찰도 할 만하군!']},
  {id:'s3',need:1,x:TC+40,y:TC-112,sit:1,col:'#5a4430',col2:'#2a1e12',skin:'#d0a880',d:-1,talk:['등불이 하나 켜졌어… 아직 희망은 있어.','불씨가… 조금 커진 것 같아.','빛이 돌아오고 있어…']},
  {id:'w1',need:2,dress:1,apron:1,long:1,scarf:'#6a3a2a',path:[[TC-700,TC-40],[TC-540,TC+105],[TC-700,TC-40]],sp:28,col:'#5a3a3a',col2:'#2a1818',skin:'#d8b090',hair:'#3a2418',item:'bucket',talk:['물이라도 길어 와야지.','우물이 얼지 않아 다행이야.']},
  {id:'c1',need:3,child:1,circ:{r:205,sp:.55},col:'#6a5030',col2:'#3a2a18',skin:'#e0b890',hair:'#5a3a1a',s:.72,talk:['히히, 잡아 봐요!','등불 예쁘다!']},
  {id:'v1',need:4,apron:1,x:TC+505,y:TC-95,col:'#4a3a24',col2:'#2a2014',skin:'#c8a07a',hair:'#2a2a2a',item:'basket',d:-1,talk:['말린 고기 있어요~','빛의 조각이요? 그건 못 팔지.']},
  {id:'g2',need:5,tab:'#2a3a4a',patrol:{r:470,sp:-.07,a:3.14},col:'#3a3a44',col2:'#1c1c22',skin:'#b8907a',helm:'#5a5a66',item:'spear',belt:'#6a4a24',talk:['이상 없음.','동쪽 성벽도 조용하군.']},
  {id:'b1',need:6,scarf:'#6a2a5a',x:TC+128,y:TC+40,col:'#4a2a4a',col2:'#241424',skin:'#d0a880',hair:'#8a8a8a',item:'lute',d:-1,talk:['♪ 여섯 등불이 밝히는 밤~','♪ 탑 너머로 해가 뜨리라~'],sunTalk:['♪ 아침이 왔네, 아침이 왔어~']}
 ];
 /* 엔딩 후 자유롭게 걷는 주민 */
 var SUNP=[];for(var i=0;i<6;i++)SUNP.push({id:'u'+i,need:7,wand:1,dress:i%2==0,long:i%3==0,apron:i==4,scarf:i==2?'#3a5a6a':null,x:TC+Math.cos(i)*260,y:TC+Math.sin(i)*260,tx:0,ty:0,wt:0,sp:34+i*4,col:['#6a4a30','#4a5a3a','#5a3a4a','#3a4a5a','#6a5a3a','#4a3a5a'][i],col2:'#2a1e14',skin:['#d8b090','#c8a07a','#e0b890','#b8907a','#d0a880','#c4987a'][i],hair:['#3a2418','#1a1a1a','#6a4a2a','#2a2a2a','#8a6a3a','#4a2a1a'][i],s:i==3?.74:1,item:i==1?'basket':i==4?'bucket':null,sunTalk:['해가 떴어! 정말 해가 떴어!','햇볕이 이렇게 따뜻했구나…','고마워요, 사냥꾼!','오늘은 장이 서겠어!','아이들이 다시 밖에서 놀아요.','탑이 더는 무섭지 않아.']});
 PPL=PPL.concat(SUNP);window.__PPL=PPL;
 function active(p){return lit()>=p.need}
 function step(p,dt){p.mv=0;if(p.sit)return;
  if(p.patrol){p.patrol.a+=p.patrol.sp*dt;var a=p.patrol.a;var nx=TC+Math.cos(a)*p.patrol.r,ny=TC+Math.sin(a)*p.patrol.r;mvTo(p,nx,ny,dt,1e9)}
  else if(p.circ){var a=tt*p.circ.sp;mvTo(p,TC+Math.cos(a)*p.circ.r,TC+Math.sin(a)*p.circ.r*.95,dt,1e9)}
  else if(p.path){p.pi=p.pi||0;p.wait=p.wait||0;if(p.wait>0){p.wait-=dt;return}var q=p.path[p.pi%p.path.length];if(mvTo(p,q[0],q[1],dt,p.sp)){p.pi++;p.wait=2.5}}
  else if(p.wand){if(p.wt>0){p.wt-=dt;return}if(!p.tx||hyp(p.tx-p.x,p.ty-p.y)<6){var a=Math.random()*6.283,r=120+Math.random()*290;p.tx=TC+Math.cos(a)*r;p.ty=TC+Math.sin(a)*r;p.wt=1+Math.random()*3;return}mvTo(p,p.tx,p.ty,dt,p.sp)}}
 function mvTo(p,x,y,dt,sp){var dx=x-p.x,dy=y-p.y,d=hyp(dx,dy);if(sp>=1e9){p.mv=1;if(d>.01){p.d=(dx-dy)>=0?1:-1;p.ph=(p.ph||0)+d*.16}p.x=x;p.y=y;return d<1}if(d<2)return true;var m=Math.min(d,sp*dt);p.x+=dx/d*m;p.y+=dy/d*m;p.mv=1;p.d=(dx-dy)>=0?1:-1;p.ph=(p.ph||0)+m*.16;return false}
 PPL.forEach(function(p){if(p.patrol){p.x=TC+Math.cos(p.patrol.a)*p.patrol.r;p.y=TC+Math.sin(p.patrol.a)*p.patrol.r}if(p.circ){p.x=TC+p.circ.r;p.y=TC}if(p.path){p.x=p.path[0][0];p.y=p.path[0][1]}p.seed=Math.random()*9});
 /* ── 동물 ── */
 var CROWS=[[TC+640,TC+160,60],[TC+600,TC+620,74],[TC-560,TC+320,70],[TC+180,TC-640,62],[TC-120,TC+740,40],[TC+880,TC-380,58]].map(function(q,i){return {x:q[0],y:q[1],z:q[2],st:0,t:0,fx:0,fy:0,i:i}});
 var MOTHS=[];for(var i=0;i<6;i++)MOTHS.push({a:Math.random()*6.283,r:18+Math.random()*30,z:30+Math.random()*30,sp:2+Math.random()*2,ph:Math.random()*6,host:i<3?-1:i});
 var RAT={on:0,t:4,x:0,y:0,vx:0,vy:0},CAT={x:TC+560,y:TC-40,tx:TC+560,ty:TC-40,wt:3,ph:0,sit:1};
 var EYES=[];for(var i=0;i<5;i++)EYES.push({a:Math.random()*6.283,r:1560+Math.random()*250,t:Math.random()*8,on:0});
 /* ── 말풍선 ── */
 var BUB={who:null,m:'',t:0},bubT=4;
 var NPCT={smith:['칼날이 무뎌졌군… 맡겨 보겠나?','불꽃이 살아 있는 한 망치는 멈추지 않지.'],gamble:['한 판 어때? 운은 대담한 자의 편이지.','후후, 오늘 운이 좋아 보이는데?'],guide:['사냥터로 갈 텐가?','오늘은 어디로 가 보겠나?'],stash:[],tomb:['…왕들이 잠든 문이 너를 부른다.'],arch:['마력의 흐름이 바뀌고 있다…']};
 function pickBubble(){var c=[];var sun=!!window.SUNUP;PPL.forEach(function(p){if(!active(p))return;var L=sun&&p.sunTalk?p.sunTalk:p.talk;if(L&&L.length)c.push({w:p,L:L})});NPCS.forEach(function(n){var L=NPCT[n.id];if(L&&L.length)c.push({w:n,L:L})});
  c=c.filter(function(q){var X=sx(q.w.x,q.w.y),Y=sy(q.w.x,q.w.y);return X>40&&X<W-40&&Y>60&&Y<H-40&&hyp(q.w.x-P.x,q.w.y-P.y)<700});if(!c.length)return;var q=c[Math.floor(Math.random()*c.length)];BUB={who:q.w,m:q.L[Math.floor(Math.random()*q.L.length)],t:3.2}}
 function drawBub(){if(BUB.t<=0||!BUB.who)return;var w=BUB.who,X=sx(w.x,w.y),Y=sy(w.x,w.y)-(w.sit?52:w.id&&NPCS.indexOf(w)>=0?({smith:126,gamble:142,guide:124,arch:134,tomb:148,stash:80})[w.id]||136:92)*(w.s||1);var a=Math.min(1,BUB.t*3,(3.2-BUB.t)*6);ctx.save();ctx.globalAlpha=Math.max(0,a);ctx.font=(11.5*FZ)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  var tw=ctx.measureText(BUB.m).width+18,th=21*FZ;ctx.fillStyle='rgba(16,12,9,.9)';ctx.strokeStyle='#6a5a44';ctx.lineWidth=1.2;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(X-tw/2,Y-th/2,tw,th,7);else ctx.rect(X-tw/2,Y-th/2,tw,th);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(X-5,Y+th/2-.5);ctx.lineTo(X,Y+th/2+6);ctx.lineTo(X+5,Y+th/2-.5);ctx.closePath();ctx.fill();ctx.fillStyle='#e6d8bc';ctx.fillText(BUB.m,X,Y+.5);ctx.restore()}
 /* ── 갱신 ── */
 var lt0=performance.now();(function tk(){var nw=performance.now(),dt=Math.min(.1,(nw-lt0)/1000);lt0=nw;try{if(P.zone=='town'){
   PPL.forEach(function(p){if(active(p))step(p,dt)});
   CROWS.forEach(function(c){var near=hyp(P.x-c.x,P.y-c.y)<170;if(c.st==0&&(near||Math.random()<.0004)){c.st=1;c.t=0;c.fx=(Math.random()-.5)*2;c.fy=-.6-Math.random()*.6;try{if(near)sfx('flap')}catch(e){}}if(c.st==1){c.t+=dt;if(c.t>9&&!near){c.st=0}}});
   MOTHS.forEach(function(m){m.a+=m.sp*dt;m.ph+=dt*9});
   if(!RAT.on){RAT.t-=dt;if(RAT.t<=0){RAT.on=1;var a=[0,1.5708,3.1416,4.712][Math.floor(Math.random()*4)],r=520+Math.random()*500,sd=Math.random()<.5?1:-1;var px=-Math.sin(a),py=Math.cos(a);RAT.x=TC+Math.cos(a)*r-px*120*sd;RAT.y=TC+Math.sin(a)*r-py*120*sd;RAT.vx=px*170*sd;RAT.vy=py*170*sd;RAT.life=1.5}}else{RAT.x+=RAT.vx*dt;RAT.y+=RAT.vy*dt;RAT.life-=dt;if(RAT.life<=0){RAT.on=0;RAT.t=6+Math.random()*10}}
   CAT.wt-=dt;if(CAT.wt<=0&&hyp(CAT.tx-CAT.x,CAT.ty-CAT.y)<4){var spots=[[TC+560,TC-40],[TC+300,TC+560],[TC-470,TC+110],[TC+120,TC-560],[TC+600,TC+300]];var q=spots[Math.floor(Math.random()*spots.length)];CAT.tx=q[0];CAT.ty=q[1];CAT.sit=0}
   var cdx=CAT.tx-CAT.x,cdy=CAT.ty-CAT.y,cd=hyp(cdx,cdy);if(cd>=4){var m=Math.min(cd,46*dt);CAT.x+=cdx/cd*m;CAT.y+=cdy/cd*m;CAT.ph+=m*.25;CAT.d=(cdx-cdy)>=0?1:-1;if(cd-m<4){CAT.sit=1;CAT.wt=6+Math.random()*10}}
   EYES.forEach(function(e){e.t-=dt;if(e.t<=0){e.on=!e.on;e.t=e.on?2.5+Math.random()*3:5+Math.random()*9;if(e.on){e.a=Math.random()*6.283;e.r=1560+Math.random()*250}}});
   if(BUB.t>0)BUB.t-=dt;else{bubT-=dt;if(bubT<=0){bubT=6+Math.random()*6;pickBubble()}}}}catch(e){}requestAnimationFrame(tk)})();
 /* ── 그리기 ── */
 function drawCrow(c){var T=tt;if(c.st==0){var p=P2(c.x,c.y,c.z);ctx.save();ctx.translate(p[0],p[1]);var pk=Math.sin(T*1.3+c.i)>.92?-2:0;ctx.fillStyle='#08060a';ctx.beginPath();ctx.ellipse(0,-4,5.5,4,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(4,-8+pk*.3,3,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(6.5,-8+pk*.3);ctx.lineTo(10,-7+pk);ctx.lineTo(6.5,-6.5+pk*.3);ctx.fill();ctx.beginPath();ctx.moveTo(-5,-4);ctx.lineTo(-10,-1);ctx.lineTo(-4,-2);ctx.fill();ctx.strokeStyle='#08060a';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-1,0);ctx.lineTo(-1,3);ctx.moveTo(1,0);ctx.lineTo(1,3);ctx.stroke();ctx.fillStyle='#c84';ctx.fillRect(4.5,-8.8,1,1);ctx.restore()}
  else{var k=c.t,p=P2(c.x,c.y,c.z);var X=p[0]+c.fx*k*90,Y=p[1]+c.fy*k*80-k*k*6;if(Y<-40)return;ctx.save();ctx.translate(X,Y);var fl=Math.sin(T*18+c.i)*6;ctx.fillStyle='#08060a';ctx.beginPath();ctx.ellipse(0,0,5,2.5,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-1,0);ctx.lineTo(-9,-fl);ctx.lineTo(-3,1);ctx.moveTo(1,0);ctx.lineTo(9,-fl);ctx.lineTo(3,1);ctx.fill();ctx.restore()}}
 function drawMoths(){var hosts=[[TC,TC,40]];NPCS.forEach(function(n){if(n.lamp!=null&&n.lamp<lit())hosts.push([n.x,n.y,110])});MOTHS.forEach(function(m,i){var h=hosts[i%hosts.length];var p=P2(h[0],h[1],h[2]+Math.sin(m.ph*.3)*6);var X=p[0]+Math.cos(m.a)*m.r,Y=p[1]+Math.sin(m.a*1.7)*m.r*.45;ctx.fillStyle='rgba(240,220,190,.85)';var w=Math.abs(Math.sin(m.ph))*2.2+.6;ctx.beginPath();ctx.ellipse(X-w,Y,w,1.3,0,0,7);ctx.ellipse(X+w,Y,w,1.3,0,0,7);ctx.fill()})}
 function drawRat(){if(!RAT.on)return;var p=P2(RAT.x,RAT.y),d=(RAT.vx-RAT.vy)>=0?1:-1;ctx.save();ctx.translate(p[0],p[1]);ctx.scale(d,1);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,1,7,2.5,0,0,7);ctx.fill();ctx.fillStyle='#2a2420';ctx.beginPath();ctx.ellipse(0,-3,6,3.2,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(5.5,-3.5,2.4,0,7);ctx.fill();ctx.strokeStyle='#3a302a';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(-6,-2);ctx.quadraticCurveTo(-11,-1+Math.sin(tt*30)*1.5,-14,-4);ctx.stroke();ctx.restore()}
 function drawCat(){var p=P2(CAT.x,CAT.y),d=CAT.d||1;ctx.save();ctx.translate(p[0],p[1]);ctx.scale(d,1);ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,1,10,3,0,0,7);ctx.fill();ctx.fillStyle='#0c0a0e';
  if(CAT.sit){ctx.beginPath();ctx.ellipse(0,-7,6,7,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(2,-15,4.2,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(-.5,-18);ctx.lineTo(.5,-22.5);ctx.lineTo(2,-18.5);ctx.moveTo(3,-18.5);ctx.lineTo(5,-22.5);ctx.lineTo(5.8,-17.5);ctx.fill();ctx.strokeStyle='#0c0a0e';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-5,-2);ctx.quadraticCurveTo(-12,-2,-11,-10+Math.sin(tt*2)*2);ctx.stroke()}
  else{var l=Math.sin(CAT.ph)*2;ctx.fillRect(-6+l,-5,1.8,5);ctx.fillRect(5-l,-5,1.8,5);ctx.beginPath();ctx.ellipse(0,-7,8,3.6,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(8,-10,3.6,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(6.5,-12.5);ctx.lineTo(7.2,-16);ctx.lineTo(8.6,-12.8);ctx.moveTo(9.4,-12.8);ctx.lineTo(10.8,-16);ctx.lineTo(11.2,-11.8);ctx.fill();ctx.strokeStyle='#0c0a0e';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-7,-8);ctx.quadraticCurveTo(-13,-13,-11,-17);ctx.stroke()}
  ctx.fillStyle='#c8e060';ctx.fillRect(CAT.sit?3:9,CAT.sit?-16:-11,1.3,1.1);ctx.restore()}
 function drawEyes(){if(window.SUNUP)return;EYES.forEach(function(e,i){if(!e.on)return;var x=TC+Math.cos(e.a)*e.r,y=TC+Math.sin(e.a)*e.r,p=P2(x,y,26);var bl=(Math.sin(tt*3+i*2)>.96)?.15:1;ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,'+(i%2?80:200)+',60,'+(.85*bl)+')';ctx.shadowColor=i%2?'#f44':'#fc4';ctx.shadowBlur=8;ctx.beginPath();ctx.ellipse(p[0]-5,p[1],2.4,1.4*bl+.2,0,0,7);ctx.ellipse(p[0]+5,p[1],2.4,1.4*bl+.2,0,0,7);ctx.fill();ctx.restore()})}
 var _tl=window.townList;window.townList=function(L){if(_tl)_tl(L);if(P.zone!='town')return;
  PPL.forEach(function(p){if(!active(p))return;if(window.SUNUP&&p.sit&&!p.sunTalk&&p.id!='s1'&&p.id!='s3'){}L.push({d:p.x+p.y,f:function(){try{person(sx(p.x,p.y),sy(p.x,p.y),p)}catch(e){}}})});
  CROWS.forEach(function(c){L.push({d:c.x+c.y+400,f:function(){try{drawCrow(c)}catch(e){}}})});
  L.push({d:CAT.x+CAT.y,f:function(){try{drawCat()}catch(e){}}});if(RAT.on)L.push({d:RAT.x+RAT.y,f:function(){try{drawRat()}catch(e){}}});
  L.push({d:-1e8,f:function(){try{drawEyes()}catch(e){}}});L.push({d:1e9,f:function(){try{drawMoths();drawBub()}catch(e){}}})};
 if(window.SFXD&&!SFXD.flap)SFXD.flap=function(){try{ns(.25,.05,{f0:900,f1:300,ft:'bandpass'});ns(.2,.04,{f0:800,f1:250,ft:'bandpass',at:.12})}catch(e){}};
})();
