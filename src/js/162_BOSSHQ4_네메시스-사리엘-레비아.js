
/* BOSSHQ4: 고품질 보스 2단계 — 공허의 감시자 네메시스 · 피의 군주 사리엘 · 심해의 무녀 레비아 (실사풍, 흉폭하게) */
(function(){
 var L=window.BHQL;if(!L||!window.BOSSHQ)return;
 var walk=L.walk,leg=L.leg,lg=L.lg,rg=L.rg,path=L.path,glow=L.glow,fxd=L.fxd,cl=L.cl,st=L.st;
 var PS=new WeakMap();
 function pst(m){var o=PS.get(m);if(!o){o={p:[],t:0,lt:tt};PS.set(m,o)}var dt=Math.min(.05,Math.max(0,tt-o.lt));o.lt=tt;o.dt=dt;return o}
 function stepP(o,dt){for(var i=o.p.length-1;i>=0;i--){var q=o.p[i];q.l+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=(q.g||0)*dt;if(q.gr)q.r+=q.gr*dt;if(q.l>q.L)o.p.splice(i,1)}}
 function poly(c,p,fill){path(c,p);c.fillStyle=fill;c.fill()}
 function line(c,pts,col,w){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.stroke()}
 function teeth(c,x0,x1,y,n,h,col,up){c.fillStyle=col;var w=(x1-x0)/n;for(var i=0;i<n;i++){var x=x0+i*w,hh=h*(.6+.4*((i*7)%3)/2);c.beginPath();c.moveTo(x,y);c.lineTo(x+w/2,y+(up?-hh:hh));c.lineTo(x+w,y);c.fill()}}
 function hitFx(o,S,m,d,cols){if(S.a>.85&&!o.hit){o.hit=1;try{for(var e=0;e<12;e++)sparks.push({x:m.x+(Math.random()-.5)*44+d*40,y:m.y+(Math.random()-.5)*30,vx:(Math.random()-.5)*160,vy:-40-Math.random()*70,life:.6,t:0,c:cols[e%cols.length],r:1+Math.random()*1.6})}catch(_){}}if(S.a<.2)o.hit=0}

 /* ───────── 공허의 감시자 네메시스: 떠 있는 거대한 눈, 이빨 아가리, 늘어진 촉수, 도는 돌 조각 ───────── */
 var NE='공허의 감시자 네메시스';BARTH[NE]=150;
 var ART_NE=function(X,Y,s,d,m){var c=ctx,t=tt,S=m.ac!=null?st(m):{w:0,a:0},hr=m.mh?cl(m.hp/m.mh):1,o=pst(m),dt=o.dt;
  s=Math.min(s,1.75);var k=s*.42,fy=-150+Math.sin(t*1.3)*7,up=S.w,sl=S.a;
  c.save();c.translate(X,Y);c.scale(k*d,k);
  o.t-=dt;if(o.t<=0&&dt>0){o.t=.08;o.p.push({x:(Math.random()-.5)*80,y:fy+40+Math.random()*40,vx:(Math.random()-.5)*10,vy:18+Math.random()*16,gr:5,l:0,L:1.2,r:3+Math.random()*3})}
  stepP(o,dt);
  /* 촉수 (아래로 늘어져 꿈틀) */
  for(var i=0;i<7;i++){var bx=-48+i*16,ln=70+((i*23)%40),ph=t*2+i*1.3,fl=up*.6;c.lineCap='round';
   var p1=[bx,fy+30],p2=[bx+Math.sin(ph)*14*(1+fl),fy+30+ln*.5],p3=[bx+Math.sin(ph+1.2)*22*(1+fl),fy+30+ln];
   c.strokeStyle=lg(c,0,fy+30,0,fy+30+ln,[0,'#2a1e3a',1,'#0a0612']);c.lineWidth=9-i%2*2;c.beginPath();c.moveTo(p1[0],p1[1]);c.quadraticCurveTo(p2[0],p2[1],p3[0],p3[1]);c.stroke();
   c.strokeStyle='rgba(150,120,200,.15)';c.lineWidth=1.4;c.beginPath();c.moveTo(p1[0]-2,p1[1]);c.quadraticCurveTo(p2[0]-2,p2[1],p3[0]-2,p3[1]);c.stroke()}
  /* 몸: 금 간 돌 껍질 + 살덩이 */
  poly(c,[[-74,fy-10],[-60,fy-62],[-20,fy-86],[30,fy-84],[68,fy-56],[78,fy-6],[56,fy+36],[0,fy+48],[-54,fy+34]],lg(c,-74,fy-80,78,fy+40,[0,'#4a4058',.35,'#2c2438',.75,'#17111f',1,'#08060c']));
  var plates=[[[-70,fy-14],[-56,fy-58],[-26,fy-76],[-34,fy-34]],[[24,fy-80],[62,fy-54],[52,fy-24],[20,fy-44]],[[-52,fy+28],[-62,fy+4],[-30,fy+10],[-24,fy+38]],[[48,fy+30],[70,fy-2],[44,fy+4],[30,fy+36]]];
  plates.forEach(function(p,i){if(hr<.35&&i==1)return;poly(c,p,lg(c,p[0][0],p[0][1],p[2][0],p[2][1],[0,'#6a6070',.5,'#3a3442',1,'#18141c']));line(c,[p[0],p[1]],'rgba(220,210,235,.25)',1)});
  if(hr<.6){line(c,[[-20,fy-80],[-10,fy-60],[-22,fy-44]],'rgba(170,120,255,.8)',1.4);line(c,[[40,fy+20],[30,fy+34]],'rgba(170,120,255,.7)',1.3)}
  /* 아가리 (눈 아래, 이빨) */
  var mo=4+sl*16+up*4+Math.max(0,Math.sin(t*1.7))*3;
  c.fillStyle='#050208';path(c,[[-38,fy+14],[0,fy+18-mo*.2],[38,fy+14],[30,fy+16+mo],[0,fy+20+mo*1.3],[-30,fy+16+mo]]);c.fill();
  c.fillStyle=rg(c,0,fy+20+mo*.6,30,[0,'rgba(90,20,60,.6)',1,'rgba(30,6,20,0)']);c.fill();
  teeth(c,-36,36,fy+14,11,7+sl*4,'#cfc6b4',0);teeth(c,-30,30,fy+16+mo,9,6+sl*4,'#b8ae9c',1);
  /* 거대한 눈 (플레이어를 쫓아 봄) */
  var ex=0,ey=fy-30,er=28+up*5;
  c.fillStyle=rg(c,ex-6,ey-6,er,[0,'#e8dccc',.7,'#b8a490',1,'#5a4434']);c.beginPath();c.ellipse(ex,ey,er,er*.78,0,0,7);c.fill();
  if(hr<.5){c.strokeStyle='rgba(150,30,40,.6)';c.lineWidth=.9;for(var v=0;v<7;v++){var a=v*.9;c.beginPath();c.moveTo(ex+Math.cos(a)*er*.95,ey+Math.sin(a)*er*.74);c.lineTo(ex+Math.cos(a+.2)*er*.6,ey+Math.sin(a+.2)*er*.45);c.stroke()}}
  var lx=Math.sin(t*.7)*4+6,ly=Math.cos(t*.9)*2;
  c.fillStyle=rg(c,ex+lx,ey+ly,15,[0,'#e0c8ff',.25,'#9a5aff',.6,'#4a1a8a',1,'#1a0830']);c.beginPath();c.arc(ex+lx,ey+ly,15+up*2,0,7);c.fill();
  c.fillStyle='#000';c.beginPath();c.ellipse(ex+lx,ey+ly,3.5-up*1.2,11,0,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.arc(ex+lx-5,ey+ly-6,2.4,0,7);c.fill();
  glow(c,ex+lx,ey+ly,40+up*20,'150,90,255',.14+up*.28);
  /* 눈꺼풀 (위아래 살) */
  poly(c,[[-er-6,ey-4],[-er*.4,ey-er*.95],[er*.4,ey-er*.95],[er+6,ey-4],[er*.5,ey-er*.6+up*-6],[-er*.5,ey-er*.6+up*-6]],lg(c,0,ey-er,0,ey-er*.5,[0,'#3a3046',1,'#16101e']));
  poly(c,[[-er-6,ey+4],[-er*.5,ey+er*.62+up*6],[er*.5,ey+er*.62+up*6],[er+6,ey+4],[er*.4,ey+er*.9],[-er*.4,ey+er*.9]],lg(c,0,ey+er*.5,0,ey+er,[0,'#16101e',1,'#2a2236']));
  /* 도는 돌 조각 */
  for(var i=0;i<5;i++){var a=t*.6+i*1.257,rx=Math.cos(a)*96,ry=Math.sin(a)*30+fy-20;if(Math.sin(a)<0)continue;poly(c,[[rx-8,ry-4],[rx-2,ry-10],[rx+8,ry-6],[rx+6,ry+5],[rx-6,ry+6]],lg(c,rx-8,ry-10,rx+8,ry+6,[0,'#6a6070',1,'#201a26']))}
  var pp=o.p.slice();fxd(c,function(c){for(var i=0;i<pp.length;i++){var q=pp[i],a=1-q.l/q.L;c.fillStyle=rg(c,q.x,q.y,q.r,[0,'rgba(40,20,70,'+(a*.45)+')',1,'rgba(40,20,70,0)']);c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}
   for(var i=0;i<5;i++){var a=t*.6+i*1.257;if(Math.sin(a)>=0)continue;var rx=Math.cos(a)*96,ry=Math.sin(a)*30+fy-20;c.fillStyle='rgba(60,50,70,.8)';c.beginPath();c.arc(rx,ry,6,0,7);c.fill()}});
  hitFx(o,S,m,d,['#7a4ab8','#2a1e3a','#b8a8d0']);
  c.restore()};
 BOSSHQ[NE]=L.outlined(ART_NE,560,1.0);

 /* ───────── 피의 군주 사리엘: 찢어진 박쥐 날개 망토, 높은 깃, 송곳니 으르렁, 긴 발톱, 피 방울 ───────── */
 var SA='피의 군주 사리엘';BARTH[SA]=140;
 var ART_SA=function(X,Y,s,d,m){var c=ctx,t=tt,S=m.ac!=null?st(m):{w:0,a:0},hr=m.mh?cl(m.hp/m.mh):1,o=pst(m),dt=o.dt;
  var WK=walk(m,o);s=Math.min(s,1.75);var k=s*.42,br=Math.sin(t*1.5)*2+WK.bob,up=S.w,sl=S.a,wf=up*.5-sl*.2;
  c.save();c.translate(X,Y);c.scale(k*d,k);
  o.t-=dt;if(o.t<=0&&dt>0){o.t=hr<.5?.06:.1;o.p.push({x:(Math.random()-.5)*60,y:-80-Math.random()*120,vx:(Math.random()-.5)*16,vy:-10-Math.random()*10,gr:8,l:0,L:1.3,r:4+Math.random()*4,c:0});
   if(Math.random()<.5)o.p.push({x:58+Math.random()*8,y:-120+sl*40,vx:0,vy:10,g:260,l:0,L:.6,r:1.8,c:1})}
  stepP(o,dt);
  /* 날개 (뒤, 찢어짐) */
  [[-1,'#1a0408'],[1,'#120306']].forEach(function(q){var sd=q[0];c.save();c.translate(sd*24,-200+br);c.rotate(sd*(-.25-wf));
   var tear=hr<.5?1:0;var W=[[0,0],[sd*40,-70],[sd*96,-96],[sd*130,-60],[sd*118,-30],[sd*124,10],[sd*100,-2],[sd*92,36],[sd*70,14],[sd*58,54],[sd*36,24],[sd*16,60]];
   if(tear){W[5]=[sd*104,0];W[7]=[sd*80,24]}
   poly(c,W,lg(c,0,-90,sd*130,40,[0,'#3a0a12',.5,q[1],1,'#080102']));
   c.strokeStyle='#2a1a1c';c.lineWidth=3.4;[[sd*96,-96],[sd*130,-60],[sd*124,10],[sd*92,36],[sd*58,54]].forEach(function(e){c.beginPath();c.moveTo(0,0);c.lineTo(e[0],e[1]);c.stroke()});
   line(c,[[0,0],[sd*40,-70],[sd*96,-96]],'rgba(200,150,150,.2)',1.2);c.restore()});
  /* 망토 자락 + 다리 */
  poly(c,[[-30,-150],[-50,-60],[-58,2],[-30,-8],[-12,4],[10,-6],[30,4],[54,0],[46,-70],[30,-150]],lg(c,-58,-100,54,-60,[0,'#2a0408',.5,'#18020a',1,'#070103']));
  leg(c,-13,-96,17,WK.ph+Math.PI,WK.a,16,'#2a2226','#1a1416','#0e0a0c');leg(c,14,-96,17,WK.ph,WK.a,16,'#1e181c','#120e10','#08060a');
  /* 몸통 (갑옷 조끼, 근육) */
  var tor=[[-30,-212+br],[30,-212+br],[34,-160],[24,-110],[-24,-110],[-34,-160]];
  poly(c,tor,lg(c,-34,-212,34,-110,[0,'#4a3036',.45,'#2a161c',1,'#100608']));
  line(c,[[-24,-196+br],[0,-176],[24,-196+br]],'rgba(200,120,120,.3)',1.4);line(c,[[0,-176],[0,-114]],'rgba(10,2,4,.7)',1.6);
  line(c,[[-20,-150],[20,-150]],'rgba(10,2,4,.5)',1.2);line(c,[[-18,-132],[18,-132]],'rgba(10,2,4,.5)',1.2);
  /* 높은 깃 */
  poly(c,[[-30,-212+br],[-46,-262+br],[-22,-226+br]],lg(c,-46,-262,-22,-212,[0,'#5a0e18',1,'#1a0306']));poly(c,[[30,-212+br],[46,-264+br],[22,-226+br]],lg(c,22,-264,46,-212,[0,'#3a0810',1,'#120204']));
  /* 머리: 회색 피부, 움푹 패인 붉은 눈, 송곳니 으르렁 */
  var hx=4,hy=-238+br,jaw=3+sl*7+up*3;
  poly(c,[[hx-13,hy-10],[hx-8,hy-22],[hx+9,hy-22],[hx+14,hy-10],[hx+11,hy+10],[hx+3,hy+16+jaw*.4],[hx-4,hy+16+jaw*.4],[hx-12,hy+10]],lg(c,hx-13,hy-22,hx+14,hy+16,[0,'#c6bcbc',.5,'#8e8284',1,'#4a3e40']));
  poly(c,[[hx-13,hy-12],[hx-6,hy-30],[hx,hy-24],[hx+7,hy-30],[hx+14,hy-12],[hx,hy-18]],'#0e0608');
  c.fillStyle='rgba(30,6,10,.7)';c.beginPath();c.ellipse(hx-4,hy-4,4.4,3,-.2,0,7);c.ellipse(hx+7,hy-4.5,4.4,3,.2,0,7);c.fill();
  var ef=(hr<.5?1:.8)*(.85+.15*Math.sin(t*3))+up*.3;c.fillStyle='rgba(255,40,30,'+Math.min(1,ef)+')';c.beginPath();c.ellipse(hx-4,hy-4,2.2,1.2,-.2,0,7);c.ellipse(hx+7,hy-4.5,2.2,1.2,.2,0,7);c.fill();glow(c,hx+1,hy-4,14,'255,40,30',.25*ef);
  line(c,[[hx-9,hy-10],[hx-2,hy-7]],'rgba(20,4,6,.8)',1.4);line(c,[[hx+12,hy-10],[hx+5,hy-7]],'rgba(20,4,6,.8)',1.4);
  c.fillStyle='#120204';path(c,[[hx-6,hy+6],[hx+8,hy+6],[hx+6,hy+8+jaw],[hx-4,hy+8+jaw]]);c.fill();
  c.fillStyle='#e8e0d4';[[hx-4,hy+6,1],[hx+6,hy+6,1]].forEach(function(f){c.beginPath();c.moveTo(f[0]-1.4,f[1]);c.lineTo(f[0],f[1]+6+jaw*.5);c.lineTo(f[0]+1.4,f[1]);c.fill()});
  c.fillStyle='rgba(120,10,16,.75)';c.beginPath();c.ellipse(hx+1,hy+14+jaw*.4,1.6,3,0,0,7);c.fill();
  /* 팔: 뒤팔 발톱, 앞팔 휘두르기 */
  function arm(side,back){var sx0=side*28,sy0=-206+br;var hx2,hy2;if(side>0){hx2=50+up*-6+sl*26;hy2=-150-up*80+sl*40}else{hx2=-44-up*16;hy2=-140-up*60}
   c.lineCap='round';c.strokeStyle=lg(c,sx0,sy0,hx2,hy2,[0,back?'#3a2a2e':'#5a4448',1,back?'#1a1012':'#2a1a1e']);c.lineWidth=13;c.beginPath();c.moveTo(sx0,sy0);c.quadraticCurveTo((sx0+hx2)/2+side*12,(sy0+hy2)/2+4,hx2,hy2);c.stroke();
   c.strokeStyle=back?'#8a7e7e':'#b0a4a4';c.lineWidth=2;for(var f=0;f<4;f++){var a=(side>0?.4:2.6)+f*.22-(side>0?sl*.6:0);c.beginPath();c.moveTo(hx2,hy2);c.lineTo(hx2+Math.cos(a)*22,hy2+Math.sin(a)*22);c.stroke()}
   c.fillStyle='rgba(120,10,16,.8)';c.beginPath();c.arc(hx2+Math.cos(side>0?.9:2.8)*20,hy2+Math.sin(side>0?.9:2.8)*20,2,0,7);c.fill()}
  arm(-1,1);arm(1,0);
  if(sl>.3){fxd(c,function(c){c.save();c.strokeStyle='rgba(200,30,40,'+(.5*sl)+')';c.lineWidth=4*sl;c.lineCap='round';c.beginPath();c.arc(30,-150,70,-.9,.9);c.stroke();c.restore()})}
  var pp=o.p.slice();fxd(c,function(c){for(var i=0;i<pp.length;i++){var q=pp[i],a=1-q.l/q.L;if(q.c){c.fillStyle='rgba(130,12,18,'+a+')';c.beginPath();c.ellipse(q.x,q.y,1.4,2.6,0,0,7);c.fill()}else{c.fillStyle=rg(c,q.x,q.y,q.r,[0,'rgba(110,10,20,'+(a*.25)+')',1,'rgba(110,10,20,0)']);c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}}});
  hitFx(o,S,m,d,['#8a1018','#3a0a10','#c8a0a0']);
  c.restore()};
 BOSSHQ[SA]=L.outlined(ART_SA,560,1.1);

 /* ───────── 심해의 무녀 레비아: 물에 잠긴 무녀, 젖은 검은 머리, 아귀 등불 왕관, 촉수 하반신, 산호 삼지창 ───────── */
 var LE='심해의 무녀 레비아';BARTH[LE]=140;
 var ART_LE=function(X,Y,s,d,m){var c=ctx,t=tt,S=m.ac!=null?st(m):{w:0,a:0},hr=m.mh?cl(m.hp/m.mh):1,o=pst(m),dt=o.dt;
  s=Math.min(s,1.75);var k=s*.42,br=Math.sin(t*1.2)*2,up=S.w,sl=S.a;
  c.save();c.translate(X,Y);c.scale(k*d,k);
  o.t-=dt;if(o.t<=0&&dt>0){o.t=.09;o.p.push({x:(Math.random()-.5)*70,y:-40-Math.random()*160,vx:(Math.random()-.5)*6,vy:-20-Math.random()*16,l:0,L:1.5,r:1.2+Math.random()*2,c:0});
   if(Math.random()<.4)o.p.push({x:(Math.random()-.5)*50,y:-120-Math.random()*60,vx:0,vy:20,g:200,l:0,L:.7,r:1.4,c:1})}
  stepP(o,dt);
  /* 촉수 하반신 */
  for(var i=0;i<8;i++){var a=-1.2+i*.34,ph=t*1.8+i,len=60+((i*17)%26);var x0=Math.cos(a)*14,y0=-70;var x1=Math.cos(a)*40+Math.sin(ph)*8,y1=-30;var x2=Math.cos(a)*(70+len*.3)+Math.sin(ph+1)*14,y2=2+Math.sin(ph*.7)*3;
   c.lineCap='round';c.strokeStyle=lg(c,0,y0,0,y2,[0,'#1e4a52',1,'#08181c']);c.lineWidth=11-i%3*2;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(x1,y1,x2,y2);c.stroke();
   c.fillStyle='rgba(200,230,220,.25)';for(var b=0;b<3;b++){var u=.4+b*.2;c.beginPath();c.arc(x0+(x2-x0)*u,y0+(y2-y0)*u+3,1.4,0,7);c.fill()}}
  /* 몸통 (창백한 청록, 따개비) */
  var tor=[[-22,-198+br],[22,-198+br],[26,-150],[16,-70],[-16,-70],[-26,-150]];
  poly(c,tor,lg(c,-26,-198,26,-70,[0,'#7aa6a2',.45,'#4a7270',1,'#1a3434']));
  line(c,[[-18,-182+br],[0,-166],[18,-182+br]],'rgba(200,240,235,.3)',1.2);
  c.fillStyle='#c8c0a8';[[-14,-120],[-10,-114],[12,-140],[16,-134],[-4,-96]].forEach(function(q){c.beginPath();c.arc(q[0],q[1],2.4,0,7);c.fill();c.fillStyle='#4a4436';c.beginPath();c.arc(q[0],q[1],.9,0,7);c.fill();c.fillStyle='#c8c0a8'});
  poly(c,[[-24,-120],[-36,-104],[-24,-96]],'#2a5a5c');poly(c,[[24,-124],[36,-108],[24,-100]],'#1e4a4c');
  /* 뒤팔(지느러미) */
  poly(c,[[-20,-194+br],[-34,-160],[-40,-118],[-32,-116],[-26,-156],[-12,-186+br]],lg(c,-40,-194,-12,-116,[0,'#4a7270',1,'#16302e']));
  poly(c,[[-34,-170],[-52,-150],[-38,-140]],'rgba(40,90,95,.85)');
  /* 머리: 젖은 검은 머리카락이 얼굴을 반쯤 덮음, 바늘 이빨 */
  var hx=6,hy=-224+br,jaw=sl*8+up*2;
  poly(c,[[hx-11,hy-8],[hx-7,hy-18],[hx+8,hy-18],[hx+12,hy-8],[hx+9,hy+9],[hx+2,hy+15+jaw*.5],[hx-4,hy+15+jaw*.5],[hx-10,hy+8]],lg(c,hx-11,hy-18,hx+12,hy+15,[0,'#a8c8c4',.5,'#6a908c',1,'#2a4644']));
  var ef=(.75+.25*Math.sin(t*2.6))+up*.3;c.fillStyle='rgba(180,255,240,'+Math.min(1,ef)+')';c.beginPath();c.arc(hx+6,hy-3,1.6,0,7);c.fill();glow(c,hx+6,hy-3,10,'120,240,220',.25*ef);
  c.fillStyle='#030808';path(c,[[hx-4,hy+6],[hx+8,hy+6],[hx+6,hy+8+jaw],[hx-2,hy+8+jaw]]);c.fill();
  if(jaw>2){teeth(c,hx-4,hx+8,hy+6,6,3+jaw*.3,'#d8e0d8',0)}
  var hw=Math.sin(t*1.1)*3-up*6;
  poly(c,[[hx-14,hy-16],[hx+10,hy-22],[hx+14,hy-12],[hx+3,hy-6],[hx+2,hy+22],[hx-6,hy+40+hw],[hx-10,hy+12],[hx-22+hw,hy+60],[hx-26+hw,hy+30],[hx-18,hy-4]],lg(c,hx-26,hy-22,hx+14,hy+60,[0,'#1a1e22',.5,'#0a0c0e',1,'#020303']));
  line(c,[[hx-6,hy-18],[hx-14,hy+10],[hx-20+hw,hy+50]],'rgba(120,150,160,.25)',1);
  /* 뼈 왕관 + 아귀 등불 */
  poly(c,[[hx-12,hy-18],[hx-8,hy-34],[hx-4,hy-20],[hx,hy-38],[hx+4,hy-20],[hx+8,hy-32],[hx+12,hy-18]],lg(c,hx,hy-38,hx,hy-18,[0,'#d8d0bc',1,'#6a6250']));
  var lx=hx+26+Math.sin(t*1.5)*4,ly=hy-50+Math.cos(t*1.3)*3;c.strokeStyle='#4a4436';c.lineWidth=2;c.beginPath();c.moveTo(hx,hy-36);c.quadraticCurveTo(hx+20,hy-70,lx,ly);c.stroke();
  var lb=.6+.3*Math.sin(t*3)+up*.4;c.fillStyle='rgba(160,255,230,'+Math.min(1,lb)+')';c.beginPath();c.arc(lx,ly,4,0,7);c.fill();glow(c,lx,ly,26+up*14,'120,240,210',.22*lb);
  /* 앞팔 + 산호 삼지창 */
  var hx2=34-up*6+sl*24,hy2=-150-up*70+sl*30+br*.5,ang=-.15-up*.5+sl*1.1;
  poly(c,[[18,-194+br],[26,-170+br],[hx2+5,hy2+3],[hx2-4,hy2+6],[18,-172+br],[12,-186+br]],lg(c,12,-194,hx2,hy2,[0,'#6a908c',1,'#1e3a3a']));
  c.save();c.translate(hx2,hy2);c.rotate(ang);
  line(c,[[0,-70],[0,140]],'#3a4a44',4.5);line(c,[[-1,-68],[-1,138]],'rgba(200,220,210,.25)',1);
  c.fillStyle='#b86a5a';[[-12,-70,-14,-104],[0,-74,0,-112],[12,-70,14,-104]].forEach(function(q){c.beginPath();c.moveTo(q[0]-2.4,q[1]);c.lineTo(q[2],q[3]);c.lineTo(q[0]+2.4,q[1]);c.fill()});
  line(c,[[-12,-70],[12,-70]],'#8a4a3e',4);c.fillStyle='#d8908a';c.beginPath();c.arc(-6,-86,2,0,7);c.arc(8,-92,1.6,0,7);c.fill();
  c.restore();
  c.fillStyle='#8ab0ac';c.beginPath();c.ellipse(hx2,hy2+3,4.5,4,0,0,7);c.fill();
  var pp=o.p.slice();fxd(c,function(c){for(var i=0;i<pp.length;i++){var q=pp[i],a=1-q.l/q.L;if(q.c){c.fillStyle='rgba(150,210,220,'+(a*.6)+')';c.beginPath();c.ellipse(q.x,q.y,1,2,0,0,7);c.fill()}else{c.strokeStyle='rgba(170,230,235,'+(a*.5)+')';c.lineWidth=.9;c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.stroke()}}});
  hitFx(o,S,m,d,['#6ac0c0','#1e4a52','#d8f0ec']);
  c.restore()};
 BOSSHQ[LE]=L.outlined(ART_LE,560,1.1);
})();
