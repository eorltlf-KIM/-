
/* BOSSHQ3: 고품질 보스 — 서리 여왕 글라시아 · 감옥의 군주 (실사풍, 음침하게: 낮은 채도, 차가운/녹슨 색, 빛은 아주 약하게) */
(function(){
 var L=window.BHQL;if(!L||!window.BOSSHQ)return;
 var lg=L.lg,rg=L.rg,path=L.path,glow=L.glow,fxd=L.fxd,cl=L.cl,st=L.st;
 var PS=new WeakMap();
 function pst(m){var o=PS.get(m);if(!o){o={p:[],t:0,lt:tt};PS.set(m,o)}var dt=Math.min(.05,Math.max(0,tt-o.lt));o.lt=tt;o.dt=dt;return o}
 function stepP(o,dt){for(var i=o.p.length-1;i>=0;i--){var q=o.p[i];q.l+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=(q.g||0)*dt;if(q.gr)q.r+=q.gr*dt;if(q.l>q.L)o.p.splice(i,1)}}
 function poly(c,p,fill){path(c,p);c.fillStyle=fill;c.fill()}
 function line(c,pts,col,w){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.stroke()}

 /* ───────── 서리 여왕 글라시아: 야윈 얼음 여왕, 얼어붙은 드레스, 얼음 조각 왕관, 차가운 숨 ───────── */
 var GL='서리 여왕 글라시아';BARTH[GL]=122;
 var ART_GL=function(X,Y,s,d,m){var c=ctx,t=tt,S=m.ac!=null?st(m):{w:0,a:0},hr=m.mh?cl(m.hp/m.mh):1,o=pst(m),dt=o.dt;
  s=Math.min(s,1.75);var k=s*.42,br=Math.sin(t*1.2)*1.6,fl=Math.sin(t*.9)*2;
  c.save();c.translate(X,Y);c.scale(k*d,k);
  /* 입자: 눈발·서리 */
  o.t-=dt;if(o.t<=0&&dt>0){o.t=.06;o.p.push({x:-70+Math.random()*140,y:-260+Math.random()*240,vx:-14-Math.random()*16,vy:10+Math.random()*16,l:0,L:1.6+Math.random(),r:.8+Math.random()*1.4,c:0});
   if(Math.random()<.35)o.p.push({x:16+(Math.random()-.5)*6,y:-196,vx:16+Math.random()*10,vy:-6-Math.random()*6,gr:7,l:0,L:1.2,r:3,c:1})}
  stepP(o,dt);
  /* 드레스 뒷자락(얼어붙어 바닥에 퍼짐) */
  var hem=[];for(var j=0;j<=12;j++){var xx=-74+j*12.5,yy=(j%2?-6:4)+Math.sin(t*1.1+j)*1.2;hem.push([xx,yy])}
  poly(c,[[-30,-150+br],[-62,-80],[-78,2]].concat(hem.slice(1)).concat([[76,2],[58,-80],[34,-150+br]]),lg(c,-78,-100,76,-60,[0,'#76869a',.35,'#526276',.75,'#2e3a4c',1,'#141c28']));
  /* 고드름 밑단 */
  for(var j=0;j<12;j++){var hx=-70+j*12.5,hl=8+((j*37)%11);poly(c,[[hx-3,-2],[hx+3,-2],[hx,hl]],lg(c,hx,-2,hx,hl,[0,'#b8cad6',1,'rgba(184,202,214,.2)']))}
  /* 드레스 주름·서리 */
  c.save();path(c,[[-30,-150+br],[-62,-80],[-78,2],[76,2],[58,-80],[34,-150+br]]);c.clip();
  c.fillStyle=lg(c,0,-150,0,4,[0,'rgba(0,0,0,0)',.6,'rgba(0,0,0,.12)',1,'rgba(0,0,0,.45)']);c.fillRect(-90,-160,180,170);
  for(var f=0;f<7;f++){var fx=-52+f*17;line(c,[[fx*.4,-140],[fx*.8,-70],[fx,2]],'rgba(10,14,20,.35)',2.6);line(c,[[fx*.4+3,-140],[fx*.8+3,-70],[fx+3,2]],'rgba(200,215,228,'+(f<3?.16:.06)+')',1)}
  c.fillStyle='rgba(210,228,240,.18)';for(var j=0;j<14;j++){var px=-60+((j*53)%120),py=-20-((j*29)%40);c.beginPath();c.arc(px,py,2+((j*7)%3),0,7);c.fill()}
  c.restore();
  /* 몸통(코르셋) */
  var tor=[[-24,-216+br],[24,-216+br],[30,-170+br],[20,-146+br],[-20,-146+br],[-30,-170+br]];
  poly(c,tor,lg(c,-30,-216,30,-146,[0,'#647690',.45,'#3a4a60',1,'#18202e']));
  line(c,[[-22,-200+br],[0,-176+br],[22,-200+br]],'rgba(170,190,205,.35)',1.2);line(c,[[0,-176+br],[0,-148+br]],'rgba(20,24,30,.6)',1.4);
  /* 어깨 얼음 결정 */
  [[-1],[1]].forEach(function(q){var sd=q[0],x0=sd*26;for(var i=0;i<3;i++){var ax=x0+sd*(4+i*7),ay=-214+br,h=18+i*7-(hr<.4&&i==2?10:0);poly(c,[[ax-4,ay],[ax+sd*2,ay-h],[ax+4,ay]],lg(c,ax,ay-h,ax,ay,[0,'#e2f0f8',.5,'#9ab4c6',1,'#4a5c6c']))}});
  /* 뒤팔(늘어뜨림) */
  poly(c,[[-24,-212+br],[-36,-180],[-40,-140],[-32,-138],[-28,-176],[-18,-200+br]],lg(c,-40,-210,-18,-140,[0,'#5a6472',1,'#262c36']));
  c.fillStyle='#9aa6ae';path(c,[[-40,-142],[-33,-140],[-34,-128],[-38,-126],[-42,-132]]);c.fill();
  /* 목·얼굴 (야윈, 창백한 회청색) */
  var hx=6,hy=-238+br;
  poly(c,[[hx-6,hy+14],[hx+6,hy+14],[hx+5,hy+24],[hx-5,hy+24]],'#7e8a92');
  poly(c,[[hx-12,hy-8],[hx-8,hy-18],[hx+8,hy-18],[hx+13,hy-8],[hx+10,hy+8],[hx+3,hy+16],[hx-4,hy+16],[hx-11,hy+8]],lg(c,hx-12,hy-18,hx+13,hy+16,[0,'#bcc6cc',.5,'#8c989f',1,'#4e585e']));
  c.fillStyle='rgba(30,36,44,.55)';c.beginPath();c.ellipse(hx-4,hy-2,4,3,0,0,7);c.ellipse(hx+6,hy-2.5,4,3,0,0,7);c.fill();
  c.fillStyle='rgba(40,46,54,.5)';c.beginPath();c.ellipse(hx-6,hy+6,2,4,0,0,7);c.ellipse(hx+9,hy+5,2,4,0,0,7);c.fill();
  var ef=(hr<.5?.9:.7)*(.85+.15*Math.sin(t*2.3))+S.w*.25;c.fillStyle='rgba(200,235,255,'+Math.min(1,ef)+')';c.beginPath();c.arc(hx-4,hy-2,1.3,0,7);c.arc(hx+6,hy-2.5,1.3,0,7);c.fill();glow(c,hx+1,hy-2,10,'150,210,245',.22*ef);
  line(c,[[hx-3,hy+10],[hx+5,hy+10]],'rgba(30,34,40,.7)',1);
  if(hr<.5){line(c,[[hx-8,hy-10],[hx-5,hy-2],[hx-8,hy+4]],'rgba(190,230,250,.7)',.9);line(c,[[hx+10,hy-12],[hx+7,hy-5]],'rgba(190,230,250,.6)',.9)}
  /* 베일·머리카락 (흰 회색, 뒤로 흩날림) */
  var vw=Math.sin(t*1.4)*4;poly(c,[[hx-13,hy-12],[hx-30+vw,hy+30],[hx-40+vw*1.3,hy+90],[hx-24+vw,hy+70],[hx-16,hy+20],[hx-10,hy+4]],lg(c,hx-40,hy,hx-10,hy+80,[0,'rgba(200,210,218,.75)',1,'rgba(120,130,140,.15)']));
  /* 얼음 조각 왕관 */
  var shards=[[-12,10],[-6,16],[0,24],[6,18],[12,11]];shards.forEach(function(q,i){if(hr<.33&&i==3)return;var cx=hx+q[0],h=q[1];poly(c,[[cx-3,hy-16],[cx+(i-2)*1.2,hy-16-h],[cx+3,hy-16]],lg(c,cx,hy-16-h,cx,hy-16,[0,'#eef8fc',.6,'#a8c2d2',1,'#56687a']))});
  glow(c,hx,hy-30,24,'170,215,240',.12+.06*Math.sin(t*1.7));
  /* 앞팔 + 얼음 홀: 평소 기댐 → 예고 들어올림 → 내려 찌르기 */
  var up=S.w,sl=S.a;var hx2=34+up*-4+sl*22,hy2=-160-up*70+sl*30+br*.6,ang=-.1-up*.6+sl*1.0;
  poly(c,[[22,-212+br],[30,-188+br],[hx2+5,hy2+2],[hx2-4,hy2+6],[22,-188+br],[16,-204+br]],lg(c,16,-212,hx2,hy2,[0,'#6a7482',1,'#2a303a']));
  c.fillStyle='#a2adb4';c.beginPath();c.ellipse(hx2,hy2+3,4.5,4,0,0,7);c.fill();
  c.save();c.translate(hx2,hy2);c.rotate(ang);
  line(c,[[0,-60],[0,150]],'#3a4450',4);line(c,[[-1,-58],[-1,148]],'rgba(200,220,235,.3)',1);
  poly(c,[[-7,-60],[0,-96],[7,-60],[0,-52]],lg(c,0,-96,0,-52,[0,'#f2fbff',.5,'#a8c8da',1,'#4a6a80']));poly(c,[[-14,-66],[-6,-62],[-8,-80]],'#9cbccc');poly(c,[[14,-66],[6,-62],[8,-80]],'#7e9eb0');
  glow(c,0,-74,18+up*12,'170,220,250',.14+up*.22);
  c.restore();
  /* 입자 그리기 */
  var pp=o.p.slice();fxd(c,function(c){for(var i=0;i<pp.length;i++){var q=pp[i],a=1-q.l/q.L;if(q.c){c.fillStyle=rg(c,q.x,q.y,q.r,[0,'rgba(200,220,235,'+(a*.25)+')',1,'rgba(200,220,235,0)']);c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}else{c.fillStyle='rgba(220,232,242,'+(a*.6)+')';c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}}});
  if(S.a>.85&&!o.hit){o.hit=1;try{for(var e=0;e<10;e++)sparks.push({x:m.x+(Math.random()-.5)*40+d*40,y:m.y+(Math.random()-.5)*30,vx:(Math.random()-.5)*120,vy:-40-Math.random()*50,life:.7,t:0,c:Math.random()<.6?'#b8d0de':'#5a7084',r:1+Math.random()*1.5})}catch(_){}}if(S.a<.2)o.hit=0;
  c.restore()};
 BOSSHQ[GL]=L.outlined(ART_GL,520,1.1);

 /* ───────── 감옥의 군주: 굽은 거구 간수, 녹슨 투구, 가죽 앞치마, 쇠사슬과 쇠공, 녹슨 도끼칼 ───────── */
 var PR='감옥의 군주';BARTH[PR]=124;
 var ART_PR=function(X,Y,s,d,m){var c=ctx,t=tt,S=m.ac!=null?st(m):{w:0,a:0},hr=m.mh?cl(m.hp/m.mh):1,o=pst(m),dt=o.dt;
  s=Math.min(s,1.75);var k=s*.42,br=Math.sin(t*1.5)*2.2;
  c.save();c.translate(X,Y);c.scale(k*d,k);
  /* 입자: 먼지·녹 가루 */
  o.t-=dt;if(o.t<=0&&dt>0){o.t=.12;o.p.push({x:-60+Math.random()*120,y:-20-Math.random()*30,vx:(Math.random()-.5)*12,vy:-6-Math.random()*8,gr:6,l:0,L:1.6,r:4+Math.random()*4})}
  stepP(o,dt);
  /* 쇠사슬 + 쇠공 (뒤쪽 손에서 바닥으로 끌림) */
  var bx=-92+Math.sin(t*.8)*3,by=-6;
  c.strokeStyle='#2c2622';c.lineWidth=3;c.setLineDash([5,3]);c.beginPath();c.moveTo(-58,-112+br);c.quadraticCurveTo(-84,-40,bx,by-14);c.stroke();c.setLineDash([]);
  c.fillStyle=rg(c,bx-6,by-22,22,[0,'#5a524a',.5,'#2e2824',1,'#141110']);c.beginPath();c.arc(bx,by-12,16,0,7);c.fill();
  c.fillStyle='#1a1614';for(var i=0;i<5;i++){var a=i*1.26;c.beginPath();c.moveTo(bx+Math.cos(a)*15,by-12+Math.sin(a)*15);c.lineTo(bx+Math.cos(a)*22,by-12+Math.sin(a)*22);c.lineTo(bx+Math.cos(a+.3)*15,by-12+Math.sin(a+.3)*15);c.fill()}
  c.fillStyle='rgba(120,60,30,.35)';c.beginPath();c.arc(bx-4,by-16,5,0,7);c.fill();
  /* 다리 */
  poly(c,[[-44,-90],[-12,-92],[-10,-8],[-16,0],[-50,0],[-50,-14]],lg(c,-50,0,-10,0,[0,'#4a4038',.5,'#2a2420',1,'#141110']));
  poly(c,[[8,-92],[40,-90],[46,-14],[46,0],[12,0],[6,-8]],lg(c,6,0,46,0,[0,'#3a322c',.5,'#201b18',1,'#0e0c0a']));
  line(c,[[-48,-30],[-12,-32]],'#2a2420',4);line(c,[[10,-32],[44,-30]],'#1a1614',4);
  /* 몸통: 굽은 등, 회녹색 피부 + 가죽 앞치마 */
  var tor=[[-56,-196+br],[-20,-214+br],[30,-208+br],[58,-188+br],[54,-120],[40,-88],[-40,-88],[-56,-124]];
  poly(c,tor,lg(c,-56,-210,58,-90,[0,'#6c6e5c',.4,'#4a4c3e',.8,'#2a2c24',1,'#161712']));
  c.save();path(c,tor);c.clip();
  line(c,[[-30,-180],[-10,-168],[-16,-150]],'rgba(30,20,16,.5)',1.4);line(c,[[20,-190],[34,-170]],'rgba(30,20,16,.45)',1.4);
  c.fillStyle=lg(c,0,-210,0,-88,[0,'rgba(0,0,0,0)',1,'rgba(0,0,0,.4)']);c.fillRect(-60,-220,120,140);c.restore();
  var ap=[[-36,-160+br*.6],[34,-158+br*.6],[40,-60],[30,-34],[-30,-34],[-40,-60]];
  poly(c,ap,lg(c,-40,-160,40,-34,[0,'#5a4030',.45,'#3a281c',1,'#1a120c']));
  c.save();path(c,ap);c.clip();c.fillStyle='rgba(60,18,14,'+(hr<.5?.45:.28)+')';c.beginPath();c.ellipse(8,-90,14,22,.3,0,7);c.ellipse(-16,-60,10,14,-.2,0,7);c.fill();
  line(c,[[-30,-120],[30,-118]],'rgba(20,12,8,.5)',1.2);c.restore();
  line(c,[[-36,-160+br*.6],[-50,-196+br]],'#2a1e14',2.4);line(c,[[34,-158+br*.6],[44,-196+br]],'#2a1e14',2.4);
  /* 몸에 감긴 쇠사슬 */
  c.strokeStyle='#3a332c';c.lineWidth=3.4;c.setLineDash([5,3]);c.beginPath();c.moveTo(-54,-176+br);c.quadraticCurveTo(0,-140,56,-166+br);c.stroke();c.setLineDash([]);
  /* 어깨 + 녹슨 견갑 */
  poly(c,[[-74,-198+br],[-54,-218+br],[-30,-212+br],[-30,-184+br],[-56,-176+br],[-76,-182+br]],lg(c,-76,-218,-30,-176,[0,'#7a5a40',.5,'#4a3424',1,'#1e140e']));
  [[-64,-206],[-46,-210],[-40,-192]].forEach(function(q){c.fillStyle='#2a1e16';c.beginPath();c.arc(q[0],q[1]+br,1.8,0,7);c.fill()});
  /* 머리: 낮게 박힌 녹슨 양동이 투구 */
  var hx=10,hy=-214+br*1.2;
  poly(c,[[hx-18,hy+12],[hx-20,hy-16],[hx-12,hy-26],[hx+14,hy-26],[hx+22,hy-16],[hx+20,hy+12]],lg(c,hx-20,hy-26,hx+22,hy+12,[0,'#7a6a58',.4,'#4a3c30',1,'#1c1610']));
  line(c,[[hx-19,hy-6],[hx+21,hy-6]],'#2a2018',3);c.fillStyle='#070505';c.fillRect(hx-13,hy-3,28,3.2);
  if(hr<.5){line(c,[[hx+10,hy-24],[hx+14,hy-14],[hx+8,hy-10]],'rgba(20,14,10,.8)',1.4)}
  c.fillStyle='rgba(120,60,30,.35)';c.beginPath();c.ellipse(hx-8,hy+4,4,6,0,0,7);c.ellipse(hx+12,hy-18,3,4,0,0,7);c.fill();
  var ef=.6+.2*Math.sin(t*2)+S.w*.3;c.fillStyle='rgba(200,150,90,'+Math.min(1,ef)+')';c.fillRect(hx-6,hy-2.4,4,1.6);c.fillRect(hx+6,hy-2.4,4,1.6);glow(c,hx+2,hy-2,10,'200,140,80',.18*ef);
  /* 뒤팔(사슬 잡음) */
  c.lineCap='round';c.strokeStyle=lg(c,-60,-196,-58,-112,[0,'#5c5e4e',1,'#2a2c24']);c.lineWidth=20;c.beginPath();c.moveTo(-62,-190+br);c.quadraticCurveTo(-74,-150,-58,-112+br);c.stroke();
  c.fillStyle='#4a4c3e';c.beginPath();c.arc(-58,-110+br,10,0,7);c.fill();line(c,[[-66,-136],[-52,-132]],'#2a2420',3);
  /* 앞팔 + 녹슨 도끼칼: 평소 늘어뜨림 → 예고 머리 위로 → 내리찍기 */
  var up=S.w,sl=S.a;var hx2=58-up*14+sl*20,hy2=-118-up*110+sl*70+br*.5,ang=.25-up*2.4+sl*2.7;
  c.strokeStyle=lg(c,52,-196,hx2,hy2,[0,'#6a6c5a',1,'#30322a']);c.lineWidth=22;c.beginPath();c.moveTo(52,-192+br);c.quadraticCurveTo((52+hx2)/2+14,(-192+hy2)/2,hx2,hy2);c.stroke();
  line(c,[[(52+hx2)/2+2,(-192+hy2)/2-8],[(52+hx2)/2+12,(-192+hy2)/2-4]],'#2a2420',3);
  c.save();c.translate(hx2,hy2);c.rotate(ang);
  line(c,[[0,-8],[0,70]],'#3a2a1c',5);line(c,[[-1,-6],[-1,68]],'rgba(160,120,80,.25)',1);
  poly(c,[[-4,60],[34,52],[42,82],[30,108],[-6,96]],lg(c,-6,52,42,108,[0,'#6a625a',.4,'#3e3832',1,'#1a1614']));
  line(c,[[34,54],[42,82],[30,108]],'rgba(180,170,155,.35)',1.4);
  c.fillStyle='rgba(110,50,24,.45)';c.beginPath();c.ellipse(16,80,7,10,.2,0,7);c.ellipse(30,96,4,5,0,0,7);c.fill();
  c.fillStyle='#1a1410';c.beginPath();c.arc(6,72,2.4,0,7);c.fill();
  c.restore();
  c.fillStyle='#5a5c4c';c.beginPath();c.arc(hx2,hy2,10,0,7);c.fill();
  /* 먼지 */
  var pp=o.p.slice();fxd(c,function(c){for(var i=0;i<pp.length;i++){var q=pp[i],a=1-q.l/q.L;c.fillStyle=rg(c,q.x,q.y,q.r,[0,'rgba(80,70,60,'+(a*.22)+')',1,'rgba(80,70,60,0)']);c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}});
  if(S.a>.85&&!o.hit){o.hit=1;try{for(var e=0;e<10;e++)sparks.push({x:m.x+(Math.random()-.5)*40+d*40,y:m.y+(Math.random()-.5)*30,vx:(Math.random()-.5)*140,vy:-40-Math.random()*60,life:.55,t:0,c:Math.random()<.4?'#b08a50':'#3a322a',r:1+Math.random()*1.5})}catch(_){}}if(S.a<.2)o.hit=0;
  c.restore()};
 BOSSHQ[PR]=L.outlined(ART_PR,520,1.15);
})();
