/* MAP0: 어둠의 지하성당 개편 — 첫 사냥터. 한 줄로 내려가는 성당(입구 회랑 → 신도석 → 납골당 → 성가대석 → 전실 → 제단 보스방).
   구역마다 몬스터 레벨이 오름(1 → 4), 몬스터 64마리(기존 92의 약 70%). 천사 석상·빛줄기·촛불·기둥·장의자·석관·피의 제단 꾸밈. */
(function(){
 if(typeof LAY=='undefined'||!LAY[0])return;
 var T=64;
 var ROOMS=[[0,0,12,12],[16,0,14,12],[16,18,14,14],[36,18,14,14],[34,38,18,10]];
 var COR=[[12,3,4,4],[21,12,4,6],[30,23,6,4],[41,32,4,6],[41,48,4,5]];
 var BOSSR=[34,53,18,15];
 var ZN=[{n:7,lv:[1,1],el:0},{n:12,lv:[1,2],el:0},{n:14,lv:[2,3],el:1},{n:15,lv:[3,3],el:2},{n:16,lv:[3,4],el:3}];
 LAY[0]={rooms:[[0,0,1,1]].concat([]),cor:[],boss:BOSSR,start:[3,2],bt:LAY[0].bt,bl:LAY[0].bl||6,
  msg:'어둠의 지하성당 입장 — 무너진 성당을 따라 아래로 내려가세요. 깊이 내려갈수록 적이 강해지고, 가장 깊은 제단에 벨라토르가 있습니다'};
 /* 기본 생성기가 몬스터를 뿌리지 않도록 첫 방만 rooms에, 나머지 방은 cor에(바닥은 똑같이 깔림) */
 LAY[0].rooms=[ROOMS[0]];LAY[0].cor=COR.concat(ROOMS.slice(1));
 window.MAP0={ROOMS:ROOMS,COR:COR,BOSS:BOSSR,dec:function(){return DEC},col:function(){return COL}};
 /* ---------- 공용 ---------- */
 function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
 function TW(i){return i*T}
 function onS(X,Y,m){m=m||200;return X>-m&&X<W+m&&Y>-m-160&&Y<H+m+60}
 function LT(x,y,r,o){try{LTS.push([sx(x,y),sy(x,y)-(o||10),r,'#fa6'])}catch(_){}}
 var DEC=[],COL=[];/* 꾸밈 목록 · 충돌 원 */
 /* ---------- 충돌: 기둥·석상·석관·제단 ---------- */
 var _wk=walk;walk=function(x,y,r){var ok=_wk.apply(this,arguments);if(!ok||P.map!==0||!D||!COL.length||P.zone!='field')return ok;r=r||0;for(var i=0;i<COL.length;i++){var c=COL[i],dx=x-c.x,dy=y-c.y,rr=c.r+r;if(dx*dx+dy*dy<rr*rr)return false}return true};
 /* ---------- 배치 ---------- */
 function build(){DEC=[];COL=[];var R=rng(1307);function add(o){DEC.push(o);if(o.cr)COL.push({x:o.x,y:o.y,r:o.cr});return o}
  function P2(i,j){return [TW(i),TW(j)]}
  function pillar(i,j,br){var p=P2(i,j);add({k:'pil',x:p[0],y:p[1],h:150+R()*30,br:br,s:R()*99,cr:22})}
  function cand(i,j,n){var p=P2(i,j);add({k:'cnd',x:p[0],y:p[1],n:n||(3+(R()*4|0)),s:R()*99})}
  function cdb(i,j){var p=P2(i,j);add({k:'cdb',x:p[0],y:p[1],s:R()*99,cr:10})}
  function pew(i,j,len,br){var p=P2(i,j);add({k:'pew',x:p[0],y:p[1],w:len*T,br:br,s:R()*99})}
  function coffin(i,j,rot){var p=P2(i,j);add({k:'cof',x:p[0],y:p[1],rot:rot,s:R()*99,cr:30})}
  function bones(i,j,n){var p=P2(i,j);add({k:'bon',x:p[0],y:p[1],n:n||6,s:R()*99})}
  function banner(i,j,c){var p=P2(i,j);add({k:'ban',x:p[0],y:p[1],c:c,s:R()*99,cr:8})}
  function beam(i,j,c,w){var p=P2(i,j);add({k:'beam',x:p[0],y:p[1],c:c,w:w||1,s:R()*99})}
  function fog(i,j,r){var p=P2(i,j);add({k:'fog',x:p[0],y:p[1],r:r||200,s:R()*99})}
  /* 바닥 붉은 융단 (경로) */
  add({k:'carpet',pts:[[TW(12),TW(4.95)],[TW(22.95),TW(4.95)],[TW(22.95),TW(18)]],w:96});
  add({k:'carpet',pts:[[TW(36),TW(24.95)],[TW(42.95),TW(24.95)],[TW(42.95),TW(38)],[TW(42.95),TW(53)]],w:96});
  /* 0 입구 회랑 — 우는 천사 석상 */
  var st=P2(6,7.2);add({k:'statue',x:st[0],y:st[1],cr:34});beam(6,7.2,'190,205,240',1);
  cand(4.7,6.6,5);cand(7.3,6.4,4);cand(5.4,8.3,6);cand(6.9,8.2,3);
  pillar(1.3,1.3);pillar(10.7,1.3);pillar(1.3,10.7);pillar(10.7,10.7,1);cdb(11.2,2.4);cdb(11.2,7.6);fog(6,6,280);bones(2,10,5);bones(10,4.5,3);
  cand(13,3.4,2);cand(15,6.6,3);
  /* 1 신도석 — 기둥 회랑·장의자·떨어진 샹들리에 */
  [18,21,25.4,28].forEach(function(i,n){pillar(i,1.2,n==3);pillar(i,10.8,n==1)});
  pew(17,7.2,4,0);pew(17,8.6,3.5,1);pew(17.4,10,3,0);
  pew(25,3,3.6,0);pew(25,6.4,3.6,1);pew(25,7.8,3.6,0);pew(25.4,9.2,3,1);
  var ch=P2(27.4,4.6);add({k:'chand',x:ch[0],y:ch[1],s:R()*99});
  beam(22.9,5,'235,110,80',1);beam(18.6,4.6,'110,150,255',.8);cdb(21.6,1.9);cdb(24.3,1.9);cand(16.6,1.8,4);cand(29.2,11.2,5);fog(22,8,240);
  bones(19,11.2,4);
  /* 2 납골당 — 석관·해골 더미 */
  coffin(18.6,21.2,0);coffin(18.6,25.4,0);coffin(18.6,29.6,1);coffin(26.6,29.6,0);coffin(27.2,20.8,1);
  pillar(25,19.3);pillar(20.6,31,1);pillar(29,26.8);
  bones(17,19,9);bones(28.8,31,10);bones(23.5,28,5);bones(16.8,31.2,7);bones(29.1,18.9,6);
  cand(18.6,23.3,4);cand(26.9,23.6,5);cand(22,31,3);cand(24.8,21.4,3);fog(22,26,280);
  /* 3 성가대석 — 깃발·성가대 의자·빛 */
  pillar(37.2,19.2);pillar(48.8,19.2,1);pillar(37.2,30.8);pillar(48.8,30.8);
  pew(37.4,21.4,4,0);pew(37.4,22.8,4,1);pew(45,21.4,4,0);pew(45,22.8,3.6,0);pew(37.4,28,4,1);pew(45.4,28,3.6,0);
  banner(40.2,19.4,'150,20,28');banner(45.6,19.4,'150,20,28');banner(40.2,30.6,'70,20,90');
  beam(42.9,25,'255,190,90',1.1);cdb(39.6,25.9);cdb(46.2,25.9);cand(36.6,31.3,4);cand(49.2,18.7,4);fog(43,26,260);
  /* 4 전실 — 기둥 양쪽 줄·기사 석상 대신 갑옷 더미 */
  [39,42.4,45.8].forEach(function(j){});
  [35.2,50.8].forEach(function(i){pillar(i,39.4);pillar(i,43);pillar(i,46.6,i>40)});
  cdb(39.6,39.2);cdb(46.4,39.2);cdb(39.6,46.8);cdb(46.4,46.8);
  bones(36.6,47,8);bones(49.4,38.8,6);cand(37,41.2,5);cand(49,44.8,5);cand(41.2,47.3,3);cand(44.8,47.3,3);fog(43,43,300);
  cand(41.5,50.2,2);cand(44.5,50.2,2);
  /* 보스방 — 제단·장미창·피의 마법진 */
  var al=P2(43,54.9);add({k:'altar',x:al[0],y:al[1],cr:46});var rw=P2(43,53);add({k:'rose',x:rw[0],y:rw[1]});
  var sg=P2(43,61.2);add({k:'sigil',x:sg[0],y:sg[1],r:230});
  pillar(35.6,54.8);pillar(50.4,54.8);pillar(35.6,66.2,1);pillar(50.4,66.2);pillar(35.4,60.5);pillar(50.6,60.5,1);
  for(var a=0;a<8;a++){var an=a/8*6.283+.39;cand(43+Math.cos(an)*4.6,61.2+Math.sin(an)*4.6,3+(a%3))}
  cand(40.6,55.4,5);cand(45.4,55.4,5);bones(36.8,67,9);bones(49.4,67.2,7);beam(43,61,'230,70,60',1.1);fog(43,62,320);
 }
 /* ---------- 그리기 ---------- */
 function shadowE(X,Y,rx,ry,a){ctx.fillStyle='rgba(0,0,0,'+(a||.45)+')';ctx.beginPath();ctx.ellipse(X,Y,rx,ry,0,0,7);ctx.fill()}
 function prism(x,y,w,d,h,cT,cL,cR){var a=[sx(x,y),sy(x,y)],b=[sx(x+w,y),sy(x+w,y)],c=[sx(x+w,y+d),sy(x+w,y+d)],e=[sx(x,y+d),sy(x,y+d)];
  ctx.fillStyle=cL;ctx.beginPath();ctx.moveTo(e[0],e[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(c[0],c[1]-h);ctx.lineTo(e[0],e[1]-h);ctx.closePath();ctx.fill();
  ctx.fillStyle=cR;ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(c[0],c[1]-h);ctx.lineTo(b[0],b[1]-h);ctx.closePath();ctx.fill();
  ctx.fillStyle=cT;ctx.beginPath();ctx.moveTo(a[0],a[1]-h);ctx.lineTo(b[0],b[1]-h);ctx.lineTo(c[0],c[1]-h);ctx.lineTo(e[0],e[1]-h);ctx.closePath();ctx.fill()}
 function drawPillar(o){var X=sx(o.x,o.y),Y=sy(o.x,o.y);if(!onS(X,Y))return;var h=o.h,c=ctx;
  shadowE(X+6,Y+3,30,11,.5);
  c.fillStyle='#2a2530';c.fillRect(X-22,Y-16,44,16);c.fillStyle='#3e3746';c.beginPath();c.ellipse(X,Y-16,22,8,0,0,7);c.fill();c.fillStyle='#211d27';c.beginPath();c.ellipse(X,Y,22,8,0,0,3.14);c.fill();
  var top=Y-16-h+(o.br?40:0);var g=c.createLinearGradient(X-14,0,X+14,0);g.addColorStop(0,'#1c1922');g.addColorStop(.3,'#4b4454');g.addColorStop(.55,'#5d5667');g.addColorStop(1,'#1f1b25');
  c.fillStyle=g;c.fillRect(X-14,top,28,Y-16-top);
  c.strokeStyle='rgba(10,8,14,.55)';c.lineWidth=1.2;for(var i=-1;i<=1;i++){c.beginPath();c.moveTo(X+i*7,top+4);c.lineTo(X+i*7,Y-18);c.stroke()}
  c.strokeStyle='rgba(255,170,100,.10)';c.lineWidth=2;c.beginPath();c.moveTo(X-12,top+2);c.lineTo(X-12,Y-18);c.stroke();
  if(o.br){c.fillStyle='#4a4352';c.beginPath();c.moveTo(X-14,top);c.lineTo(X-8,top-14);c.lineTo(X-2,top-6);c.lineTo(X+5,top-18);c.lineTo(X+14,top-4);c.lineTo(X+14,top+4);c.lineTo(X-14,top+4);c.closePath();c.fill();
   c.fillStyle='#3a3442';[[-30,-2,9],[24,1,7],[-14,6,5]].forEach(function(r){c.beginPath();c.ellipse(X+r[0],Y+r[1],r[2],r[2]*.55,0,0,7);c.fill()})}
  else{c.fillStyle='#463f4f';c.beginPath();c.moveTo(X-14,top);c.lineTo(X-22,top-12);c.lineTo(X+22,top-12);c.lineTo(X+14,top);c.closePath();c.fill();c.fillStyle='#5a5364';c.fillRect(X-24,top-20,48,8);c.fillStyle='#2a2530';c.fillRect(X-24,top-12,48,2)}
  c.strokeStyle='rgba(8,6,10,.6)';c.lineWidth=1;c.beginPath();var cy=top+h*.3;c.moveTo(X-6,cy);c.lineTo(X-1,cy+12);c.lineTo(X-5,cy+22);c.stroke()}
 function flame(X,Y,s,ph){var c=ctx,f=1+Math.sin(tt*13+ph)*.12+Math.sin(tt*7.3+ph*2)*.08;c.save();c.globalCompositeOperation='lighter';var g=c.createRadialGradient(X,Y-4*s,0,X,Y-4*s,16*s);g.addColorStop(0,'rgba(255,190,90,.28)');g.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=g;c.beginPath();c.arc(X,Y-4*s,16*s,0,7);c.fill();c.restore();
  c.fillStyle='#ffb347';c.beginPath();c.moveTo(X,Y-9*s*f);c.quadraticCurveTo(X+2.6*s,Y-3*s,X,Y);c.quadraticCurveTo(X-2.6*s,Y-3*s,X,Y-9*s*f);c.fill();c.fillStyle='#fff3c0';c.beginPath();c.ellipse(X,Y-2.5*s,1*s,2*s,0,0,7);c.fill()}
 function drawCandles(o){var X=sx(o.x,o.y),Y=sy(o.x,o.y);if(!onS(X,Y))return;var c=ctx,R=rng(o.s*1000|0);LT(o.x,o.y,150+o.n*8);
  c.fillStyle='rgba(220,205,170,.22)';c.beginPath();c.ellipse(X,Y+1,12+o.n*2.4,5+o.n,0,0,7);c.fill();
  var arr=[];for(var i=0;i<o.n;i++)arr.push([(R()-.5)*(10+o.n*4),(R()-.5)*(5+o.n*1.6),8+R()*18,i]);arr.sort(function(a,b){return a[1]-b[1]});
  arr.forEach(function(a){var x=X+a[0],y=Y+a[1],h=a[2];c.fillStyle='#cfc5a8';c.fillRect(x-2.4,y-h,4.8,h);c.fillStyle='#a89c80';c.fillRect(x+.8,y-h,1.6,h);c.fillStyle='#e8e0c8';c.beginPath();c.ellipse(x,y-h,2.4,1,0,0,7);c.fill();c.fillStyle='#d8cfb2';c.fillRect(x-2.4,y-h+2,1.2,4+a[3]%3*2);flame(x,y-h-1,.9,o.s+a[3])})}
 function drawCandelabra(o){var X=sx(o.x,o.y),Y=sy(o.x,o.y);if(!onS(X,Y))return;var c=ctx;LT(o.x,o.y,190,70);shadowE(X,Y+1,12,4,.45);
  c.strokeStyle='#1b1714';c.lineWidth=3;c.beginPath();c.moveTo(X,Y);c.lineTo(X,Y-62);c.moveTo(X-12,Y);c.lineTo(X,Y-6);c.lineTo(X+12,Y);c.stroke();
  c.lineWidth=2.4;c.beginPath();c.moveTo(X-16,Y-62);c.quadraticCurveTo(X-16,Y-72,X,Y-68);c.quadraticCurveTo(X+16,Y-72,X+16,Y-62);c.stroke();
  [-16,0,16].forEach(function(dx,i){var y=Y-(dx?62:68)-1;c.fillStyle='#2a221c';c.fillRect(X+dx-4,y-1,8,3);c.fillStyle='#cfc5a8';c.fillRect(X+dx-2,y-12,4,12);flame(X+dx,y-13,1,o.s+i)})}
 function drawPew(o){var X=sx(o.x,o.y),Y=sy(o.x,o.y);if(!onS(X,Y,260))return;var x=o.x,y=o.y,w=o.w,d=26;
  if(o.br){var w1=w*.45;prism(x,y,w1,d,16,'#3a2a1e','#22170f','#2c1e14');prism(x+w1+20,y+6,w-w1-20,d,9,'#36271c','#20150e','#2a1c12');
   ctx.save();ctx.strokeStyle='#2c1e14';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(sx(x+w1+4,y+d+8),sy(x+w1+4,y+d+8));ctx.lineTo(sx(x+w1+40,y+d+30),sy(x+w1+40,y+d+30));ctx.stroke();ctx.restore()}
  else{prism(x,y,w,d,16,'#3d2c1f','#24180f','#2e2015');prism(x,y-6,w,6,34,'#46342a','#2a1c12','#33241a')}}
 function drawCoffin(o){var X=sx(o.x,o.y),Y=sy(o.x,o.y);if(!onS(X,Y,240))return;var w=o.rot?60:130,d=o.rot?130:60,x=o.x-w/2,y=o.y-d/2;shadowE(X+8,Y+6,62,22,.45);
  prism(x,y,w,d,28,'#4d4752','#2a2630','#363139');prism(x+6+(o.s%5),y+6,w-12,d-12,8,'#5a5460','#34303a','#403b46');
  var cx=o.x,cy=o.y,c=ctx;c.strokeStyle='rgba(20,16,24,.7)';c.lineWidth=2.4;var A=o.rot?[0,1]:[1,0];c.beginPath();c.moveTo(sx(cx-A[0]*40,cy-A[1]*40),sy(cx-A[0]*40,cy-A[1]*40)-36);c.lineTo(sx(cx+A[0]*40,cy+A[1]*40),sy(cx+A[0]*40,cy+A[1]*40)-36);c.moveTo(sx(cx-A[1]*16-A[0]*16,cy-A[0]*16-A[1]*16),sy(cx-A[1]*16-A[0]*16,cy-A[0]*16-A[1]*16)-36);c.lineTo(sx(cx+A[1]*16-A[0]*16,cy+A[0]*16-A[1]*16),sy(cx+A[1]*16-A[0]*16,cy+A[0]*16-A[1]*16)-36);c.stroke();
  c.fillStyle='rgba(60,90,40,.28)';c.beginPath();c.ellipse(X-20,Y-30,14,6,0,0,7);c.fill()}
 function skull(X,Y,s,dir){var c=ctx;c.fillStyle='#cfc6b2';c.beginPath();c.arc(X,Y-4*s,4.6*s,0,7);c.fill();c.fillRect(X-2.8*s,Y-1.5*s,5.6*s,3*s);c.fillStyle='#1a1410';c.beginPath();c.arc(X-1.7*s+dir*.4,Y-4*s,1.2*s,0,7);c.arc(X+1.7*s+dir*.4,Y-4*s,1.2*s,0,7);c.fill()}
 function drawBones(o){var X=sx(o.x,o.y),Y=sy(o.x,o.y);if(!onS(X,Y))return;var c=ctx,R=rng(o.s*1000|0);c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(X,Y+2,10+o.n*3,4+o.n,0,0,7);c.fill();
  var arr=[];for(var i=0;i<o.n;i++)arr.push([(R()-.5)*(14+o.n*4),(R()-.5)*(6+o.n*1.5),R(),R()]);arr.sort(function(a,b){return a[1]-b[1]});
  arr.forEach(function(a,i){var x=X+a[0],y=Y+a[1];if(a[2]<.4)skull(x,y,1+a[3]*.3,a[3]>.5?1:-1);else{c.save();c.translate(x,y);c.rotate((a[3]-.5)*2.4);c.fillStyle='#bdb39d';c.fillRect(-7,-1.3,14,2.6);c.beginPath();c.arc(-7,0,2,0,7);c.arc(7,0,2,0,7);c.fill();c.restore()}})}
 function drawBanner(o){var X=sx(o.x,o.y),Y=sy(o.x,o.y);if(!onS(X,Y))return;var c=ctx;shadowE(X,Y+1,9,3,.4);c.fillStyle='#1d1814';c.fillRect(X-2,Y-118,4,118);c.fillRect(X-22,Y-118,44,4);
  var sw=Math.sin(tt*1.3+o.s)*3;c.fillStyle='rgb('+o.c+')';c.beginPath();c.moveTo(X-19,Y-114);c.lineTo(X+19,Y-114);c.lineTo(X+18+sw,Y-50);c.lineTo(X+10+sw,Y-58);c.lineTo(X+4+sw,Y-44);c.lineTo(X-6+sw,Y-56);c.lineTo(X-12+sw,Y-48);c.lineTo(X-19+sw*.6,Y-60);c.closePath();c.fill();
  c.fillStyle='rgba(0,0,0,.25)';c.fillRect(X+8,Y-114,10,56);c.strokeStyle='rgba(210,170,80,.75)';c.lineWidth=1.6;c.beginPath();c.moveTo(X,Y-104);c.lineTo(X,Y-70);c.moveTo(X-9,Y-92);c.lineTo(X+9,Y-92);c.stroke();c.beginPath();c.arc(X,Y-92,6,0,7);c.stroke()}
 function drawChand(o){var c=ctx;gp(o.x,o.y,function(){c.strokeStyle='#1d1814';c.lineWidth=7;c.beginPath();c.arc(0,0,58,0,7);c.stroke();c.strokeStyle='#3a2e22';c.lineWidth=2;c.beginPath();c.arc(0,0,58,0,7);c.stroke();c.lineWidth=3;c.strokeStyle='#1d1814';for(var i=0;i<6;i++){var a=i/6*6.283;c.beginPath();c.moveTo(Math.cos(a)*58,Math.sin(a)*58);c.lineTo(Math.cos(a)*20,Math.sin(a)*20);c.stroke()}c.beginPath();c.arc(0,0,20,0,7);c.stroke();
   c.strokeStyle='#2a2018';c.lineWidth=4;c.beginPath();c.moveTo(20,-10);c.lineTo(110,-60);c.stroke()});
  var X=sx(o.x,o.y),Y=sy(o.x,o.y);if(!onS(X,Y))return;LT(o.x,o.y,170);for(var i=0;i<6;i++){var a=i/6*6.283,wx=o.x+Math.cos(a)*58,wy=o.y+Math.sin(a)*58,x=sx(wx,wy),y=sy(wx,wy);c.fillStyle='#cfc5a8';c.fillRect(x-2,y-10,4,10);if(i%2==0)flame(x,y-11,.9,o.s+i)}}
 function drawStatue(o){var X=sx(o.x,o.y),Y=sy(o.x,o.y);if(!onS(X,Y,260))return;var c=ctx;LT(o.x,o.y,230,80);shadowE(X+8,Y+4,46,16,.5);
  prism(o.x-36,o.y-36,72,72,26,'#4a4550','#2a2630','#35313b');var B=Y-26;
  /* 날개 */
  function wing(sd){c.save();c.translate(X+sd*6,B-80);c.scale(sd,1);var g=c.createLinearGradient(0,0,60,0);g.addColorStop(0,'#5c5764');g.addColorStop(1,'#34303a');c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(30,-50,62,-62);c.quadraticCurveTo(58,-24,64,6);c.quadraticCurveTo(52,10,56,34);c.quadraticCurveTo(40,30,40,56);c.quadraticCurveTo(22,40,4,44);c.closePath();c.fill();
   c.strokeStyle='rgba(20,16,24,.5)';c.lineWidth=1.2;for(var i=0;i<4;i++){c.beginPath();c.moveTo(6,8+i*9);c.quadraticCurveTo(30,-10+i*14,58-i*6,-40+i*22);c.stroke()}c.restore()}
  wing(-1);wing(1);
  /* 몸(로브) */
  var g=c.createLinearGradient(X-22,0,X+22,0);g.addColorStop(0,'#3c3842');g.addColorStop(.45,'#6a6572');g.addColorStop(1,'#33303a');c.fillStyle=g;
  c.beginPath();c.moveTo(X-26,B);c.quadraticCurveTo(X-20,B-50,X-14,B-92);c.lineTo(X+14,B-92);c.quadraticCurveTo(X+20,B-50,X+26,B);c.closePath();c.fill();
  c.strokeStyle='rgba(20,16,24,.45)';c.lineWidth=1.4;[-12,-4,6,14].forEach(function(dx){c.beginPath();c.moveTo(X+dx*.6,B-86);c.quadraticCurveTo(X+dx,B-40,X+dx*1.4,B-2);c.stroke()});
  /* 숙인 머리 · 얼굴 가린 손 */
  c.fillStyle='#5e5966';c.beginPath();c.ellipse(X+3,B-104,10,12,.3,0,7);c.fill();c.fillStyle='#4a4652';c.beginPath();c.moveTo(X-11,B-100);c.quadraticCurveTo(X+2,B-124,X+15,B-100);c.lineTo(X+12,B-88);c.lineTo(X-8,B-88);c.closePath();c.fill();
  c.fillStyle='#6a6572';c.beginPath();c.ellipse(X+6,B-98,7,5,-.5,0,7);c.fill();c.beginPath();c.ellipse(X-2,B-96,6,4,.4,0,7);c.fill();
  c.strokeStyle='rgba(15,12,18,.5)';c.lineWidth=1;c.beginPath();c.moveTo(X+4,B-95);c.lineTo(X+5,B-80);c.stroke();
  /* 이끼·금 · 은은한 달빛 테두리 */
  c.fillStyle='rgba(70,100,50,.35)';c.beginPath();c.ellipse(X-18,B-6,10,4,0,0,7);c.fill();c.strokeStyle='rgba(200,215,255,.18)';c.lineWidth=2;c.beginPath();c.moveTo(X-14,B-90);c.quadraticCurveTo(X-20,B-50,X-25,B-2);c.stroke();
  /* 눈물 자국 */
  c.strokeStyle='rgba(30,10,14,.55)';c.lineWidth=1.4;c.beginPath();c.moveTo(X+8,B-100);c.lineTo(X+9,B-90);c.stroke()}
 function drawAltar(o){var X=sx(o.x,o.y),Y=sy(o.x,o.y);if(!onS(X,Y,300))return;var c=ctx;LT(o.x,o.y,260,60);shadowE(X+8,Y+6,84,26,.5);
  prism(o.x-80,o.y-34,160,68,8,'#3e3842','#25212a','#2e2a33');prism(o.x-70,o.y-26,140,52,40,'#4a434f','#2a2530','#353039');
  prism(o.x-72,o.y-10,144,22,2,'#6a1018','#4a0a10','#560c14');c.fillStyle='#5a0c14';c.beginPath();var a=[sx(o.x-72,o.y+12),sy(o.x-72,o.y+12)-42],b=[sx(o.x+72,o.y+12),sy(o.x+72,o.y+12)-42];c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(b[0],b[1]+30);c.lineTo((a[0]+b[0])/2,(a[1]+b[1])/2+38);c.lineTo(a[0],a[1]+30);c.closePath();c.fill();
  c.strokeStyle='rgba(210,170,80,.6)';c.lineWidth=1.5;c.stroke();
  skull(X-22,Y-50,1.6,1);c.fillStyle='#2a1c12';c.save();c.translate(X+16,Y-50);c.rotate(-.2);c.fillRect(-14,-5,28,8);c.fillStyle='#d8ccb0';c.fillRect(-13,-7,12,6);c.fillRect(1,-7,12,6);c.restore();
  [-56,-40,40,56].forEach(function(dx,i){var x=X+dx*.9,y=Y-44+(i%2)*4;c.fillStyle='#c8bfa4';c.fillRect(x-2.4,y-20,4.8,20);flame(x,y-21,1.1,i)})}
 function drawRose(o){var X=sx(o.x,o.y),Y=sy(o.x,o.y)-150;if(!onS(X,Y,300))return;var c=ctx,R0=86,p=.85+.15*Math.sin(tt*.8);c.save();
  c.fillStyle='#0d0a10';c.beginPath();c.arc(X,Y,R0+10,0,7);c.fill();
  c.globalCompositeOperation='lighter';for(var i=0;i<12;i++){var a0=i/12*6.283,a1=a0+6.283/12;c.fillStyle=i%3==0?'rgba(200,30,40,'+(.30*p)+')':i%3==1?'rgba(90,40,170,'+(.26*p)+')':'rgba(220,150,50,'+(.22*p)+')';c.beginPath();c.moveTo(X,Y);c.arc(X,Y,R0,a0+.03,a1-.03);c.closePath();c.fill()}
  c.fillStyle='rgba(255,210,150,'+(.25*p)+')';c.beginPath();c.arc(X,Y,18,0,7);c.fill();c.restore();
  c.strokeStyle='#120e14';c.lineWidth=5;c.beginPath();c.arc(X,Y,R0,0,7);c.stroke();c.lineWidth=3;for(var i=0;i<12;i++){var a=i/12*6.283;c.beginPath();c.moveTo(X+Math.cos(a)*18,Y+Math.sin(a)*18);c.lineTo(X+Math.cos(a)*R0,Y+Math.sin(a)*R0);c.stroke()}c.beginPath();c.arc(X,Y,18,0,7);c.stroke();c.beginPath();c.arc(X,Y,R0*.6,0,7);c.stroke();
  try{LTS.push([X,Y+40,220,'#f66'])}catch(_){}}
 function drawBeam(o){var X=sx(o.x,o.y),Y=sy(o.x,o.y);if(!onS(X,Y,300))return;var c=ctx,w=o.w,tx=X-150*w,ty=Y-560,fl=.85+.15*Math.sin(tt*.6+o.s);LT(o.x,o.y,130*w,0);c.save();c.globalCompositeOperation='lighter';
  var g=c.createLinearGradient(tx,ty,X,Y);g.addColorStop(0,'rgba('+o.c+',0)');g.addColorStop(.55,'rgba('+o.c+','+(.035*fl)+')');g.addColorStop(1,'rgba('+o.c+','+(.07*fl)+')');c.fillStyle=g;
  c.beginPath();c.moveTo(tx-26*w,ty);c.lineTo(tx+26*w,ty);c.lineTo(X+70*w,Y);c.lineTo(X-70*w,Y);c.closePath();c.fill();
  var g2=c.createRadialGradient(X,Y,0,X,Y,90*w);g2.addColorStop(0,'rgba('+o.c+','+(.08*fl)+')');g2.addColorStop(1,'rgba('+o.c+',0)');c.fillStyle=g2;c.beginPath();c.ellipse(X,Y,90*w,40*w,0,0,7);c.fill();
  for(var i=0;i<10;i++){var q=((tt*.05+i*.1+o.s)%1),x=tx+(X-tx)*q+Math.sin(tt*.7+i*2.1)*30*w,y=ty+(Y-ty)*q;c.fillStyle='rgba(255,240,210,'+(.35*Math.sin(q*3.14))+')';c.beginPath();c.arc(x,y,1.3,0,7);c.fill()}
  c.restore()}
 function drawFog(o){var c=ctx,X=sx(o.x,o.y),Y=sy(o.x,o.y);if(!onS(X,Y,400))return;for(var i=0;i<3;i++){var dx=Math.sin(tt*.07+o.s+i*2)*90,dy=Math.cos(tt*.05+o.s*2+i)*40,x=X+dx+(i-1)*o.r*.5,y=Y+dy+(i%2)*20,r=o.r*(.7+.2*i);var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(120,110,140,.07)');g.addColorStop(1,'rgba(120,110,140,0)');c.fillStyle=g;c.beginPath();c.ellipse(x,y,r,r*.45,0,0,7);c.fill()}}
 function drawCarpet(o){var c=ctx;gp(0,0,function(){c.lineCap='butt';c.lineJoin='miter';function path(){c.beginPath();c.moveTo(o.pts[0][0]-sx0(),o.pts[0][1]-sy0());for(var i=1;i<o.pts.length;i++)c.lineTo(o.pts[i][0]-sx0(),o.pts[i][1]-sy0())}
   c.strokeStyle='#2a0a0e';c.lineWidth=o.w+10;path();c.stroke();c.strokeStyle='#5a1218';c.lineWidth=o.w;path();c.stroke();c.strokeStyle='rgba(200,150,60,.45)';c.lineWidth=o.w-14;path();c.stroke();c.strokeStyle='#4e0f15';c.lineWidth=o.w-20;path();c.stroke();
   c.setLineDash([18,26]);c.strokeStyle='rgba(20,6,8,.5)';c.lineWidth=o.w*.5;path();c.stroke();c.setLineDash([])})}
 function sx0(){return 0}function sy0(){return 0}
 function drawSigil(o){var c=ctx,p=.6+.4*Math.sin(tt*1.6);LT(o.x,o.y,o.r*1.25,0);gp(o.x,o.y,function(){var r=o.r;c.save();c.globalCompositeOperation='lighter';
   c.strokeStyle='rgba(170,16,24,'+(.2+.14*p)+')';c.lineWidth=3;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.lineWidth=2;c.beginPath();c.arc(0,0,r*.84,0,7);c.stroke();c.beginPath();c.arc(0,0,r*.3,0,7);c.stroke();
   c.beginPath();for(var i=0;i<=7;i++){var a=-1.5708+i*(6.283*3/7);var x=Math.cos(a)*r*.84,y=Math.sin(a)*r*.84;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
   c.save();c.rotate(tt*.15);c.fillStyle='rgba(200,30,40,'+(.18+.16*p)+')';for(var i=0;i<14;i++){var a=i/14*6.283;c.save();c.translate(Math.cos(a)*r*.92,Math.sin(a)*r*.92);c.rotate(a+1.57);c.fillRect(-3,-6,6,2);c.fillRect(-1,-6,2,12);c.restore()}c.restore();
   var g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(150,10,20,'+(.12*p)+')');g.addColorStop(1,'rgba(150,10,20,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.restore()})}
 var DRAW={pil:drawPillar,cnd:drawCandles,cdb:drawCandelabra,pew:drawPew,cof:drawCoffin,bon:drawBones,ban:drawBanner,statue:drawStatue,altar:drawAltar};
 var _dd=window.dunDeco;window.dunDeco=function(L){if(_dd)_dd(L);if(P.map!==0||!DEC.length||P.zone!='field')return;
  L.push({d:-1e12+1,f:function(){for(var i=0;i<DEC.length;i++){var o=DEC[i];if(o.k=='carpet')drawCarpet(o);else if(o.k=='sigil')drawSigil(o);else if(o.k=='chand')drawChand(o);else if(o.k=='fog')drawFog(o)}}});
  for(var i=0;i<DEC.length;i++){var o=DEC[i];var f=DRAW[o.k];if(f)(function(o,f){L.push({d:o.x+o.y+(o.k=='pew'?o.w*.5:0),f:function(){f(o)}})})(o,f);else if(o.k=='rose')(function(o){L.push({d:o.x+o.y-200,f:function(){drawRose(o)}})})(o)}
  L.push({d:1e12,f:function(){for(var i=0;i<DEC.length;i++)if(DEC[i].k=='beam')drawBeam(DEC[i])}})};
 /* ---------- 구역별 몬스터 ---------- */
 function spawnZones(){
  ZN.forEach(function(z,zi){var r=ROOMS[zi];for(var n=0;n<z.n;n++){var x,y,tries=0;do{x=(r[0]+1+Math.random()*(r[2]-2))*T;y=(r[1]+1+Math.random()*(r[3]-2))*T;tries++}while(tries<60&&(!walk(x,y,18)||hyp(x-P.x,y-P.y)<(zi==0?400:320)));
    var ml=RI(z.lv[0],z.lv[1]),ts=MT.filter(function(t){return (t.mp||0)==0&&ml>=t.min});if(!ts.length)ts=MT.filter(function(t){return (t.mp||0)==0});var n0=mon.length;mkMon(pick(ts),ml,n<z.el,x,y);if(zi==0&&mon.length>n0)mon[mon.length-1].agR=280}})}
 var _bd=buildDungeon;buildDungeon=function(mi){if(mi===0)build();var r=_bd.apply(this,arguments);if(mi===0){try{spawnZones()}catch(e){console.error('MAP0',e)}}return r};
})();
