
/* BOSSHQ5: 고품질 보스 3단계(후반) — 모르가 · 크로노스 · 아자토스 · 세라핌 · 녹스 (실사풍, 고급스럽게: 금장·세공·절제된 빛) */
(function(){
 var L=window.BHQL;if(!L||!window.BOSSHQ)return;
 var walk=L.walk,leg=L.leg,lg=L.lg,rg=L.rg,path=L.path,glow=L.glow,fxd=L.fxd,cl=L.cl,st=L.st;
 var PS=new WeakMap();
 function pst(m){var o=PS.get(m);if(!o){o={p:[],t:0,lt:tt};PS.set(m,o)}var dt=Math.min(.05,Math.max(0,tt-o.lt));o.lt=tt;o.dt=dt;return o}
 function stepP(o,dt){for(var i=o.p.length-1;i>=0;i--){var q=o.p[i];q.l+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=(q.g||0)*dt;if(q.gr)q.r+=q.gr*dt;if(q.l>q.L)o.p.splice(i,1)}}
 function poly(c,p,fill){path(c,p);c.fillStyle=fill;c.fill()}
 function line(c,pts,col,w){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.stroke()}
 function ring(c,x,y,r,col,w){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,7);c.stroke()}
 function hitFx(o,S,m,d,cols){if(S.a>.85&&!o.hit){o.hit=1;try{for(var e=0;e<12;e++)sparks.push({x:m.x+(Math.random()-.5)*44+d*40,y:m.y+(Math.random()-.5)*30,vx:(Math.random()-.5)*160,vy:-40-Math.random()*70,life:.6,t:0,c:cols[e%cols.length],r:1+Math.random()*1.6})}catch(_){}}if(S.a<.2)o.hit=0}
 function drawP(c,o,fn){var pp=o.p.slice();fxd(c,function(c){for(var i=0;i<pp.length;i++){var q=pp[i];fn(c,q,1-q.l/q.L)}})}
 var GOLD='#b8944a',GOLDH='#e6c97a',GOLDD='#5a4420';
 function filig(c,x0,y0,x1,y1,a){c.strokeStyle='rgba(230,200,122,'+(a||.55)+')';c.lineWidth=1;c.beginPath();c.moveTo(x0,y0);var mx=(x0+x1)/2,my=(y0+y1)/2;c.quadraticCurveTo(mx+6,my-6,x1,y1);c.stroke();c.beginPath();c.arc(mx+3,my-3,1.6,0,7);c.stroke()}

 /* ───────── 늪의 어머니 모르가: 거미 하체 + 마녀 여왕 상체, 뿌리 뿔 왕관, 이끼 베일, 독 고름 ───────── */
 var MO='늪의 어머니 모르가';BARTH[MO]=150;
 BOSSHQ[MO]=L.outlined(function(X,Y,s,d,m){var c=ctx,t=tt,S=m.ac!=null?st(m):{w:0,a:0},hr=m.mh?cl(m.hp/m.mh):1,o=pst(m),dt=o.dt;
  var WK=walk(m,o);s=Math.min(s,1.75);var k=s*.4,br=Math.sin(t*1.3)*2+WK.bob*.6,up=S.w,sl=S.a;
  c.save();c.translate(X,Y);c.scale(k*d,k);
  o.t-=dt;if(o.t<=0&&dt>0){o.t=.1;o.p.push({x:-60+Math.random()*60,y:-40-Math.random()*20,vx:(Math.random()-.5)*8,vy:-12-Math.random()*8,gr:5,l:0,L:1.6,r:3+Math.random()*3,c:0});if(Math.random()<.4)o.p.push({x:-50+Math.random()*30,y:-30,vx:0,vy:10,g:220,l:0,L:.6,r:1.6,c:1})}
  stepP(o,dt);
  /* 다리 6개 (마디, 키틴 광택) */
  function leg(bx,by,a1,len,ph,front){var lift=(front?up*.8-sl*.5:0)+Math.max(0,Math.sin(WK.ph*1.6+ph*2.1))*.35*WK.a,a=a1+Math.sin(t*1.6+ph)*.05+Math.sin(WK.ph*1.6+ph*2.1)*.16*WK.a;var kx=bx+Math.cos(a-.9-lift)*len*.55,ky=by+Math.sin(a-.9-lift)*len*.55-24-lift*30;var fx=bx+Math.cos(a)*len+(front?sl*30:0),fy=Math.min(2,by+40+(front?-lift*50+sl*20:0));
   c.lineCap='round';c.strokeStyle=lg(c,bx,by,kx,ky,[0,'#2e3420',1,'#14180c']);c.lineWidth=8;c.beginPath();c.moveTo(bx,by);c.lineTo(kx,ky);c.stroke();c.strokeStyle=lg(c,kx,ky,fx,fy,[0,'#1e2414',1,'#0a0c06']);c.lineWidth=5;c.beginPath();c.moveTo(kx,ky);c.lineTo(fx,fy);c.stroke();
   line(c,[[bx,by-2],[kx,ky-2]],'rgba(170,200,120,.22)',1.2);c.fillStyle='#3a4228';c.beginPath();c.arc(kx,ky,4,0,7);c.fill()}
  [[-30,-40,3.5,110,0,0],[-20,-44,3.0,96,1,0],[-6,-46,2.4,90,2,0],[6,-46,.7,90,3,0],[20,-44,.15,100,4,1],[30,-40,-.25,112,5,1]].forEach(function(l){leg(l[0],l[1],l[2],l[3],l[4],l[5])});
  /* 거미 배 (뒤쪽 큰 덩어리) */
  c.fillStyle=rg(c,-58,-62,62,[0,'#3e4a2a',.5,'#222a16',1,'#0c0f06']);c.beginPath();c.ellipse(-50,-50,52,36,-.2,0,7);c.fill();
  c.strokeStyle='rgba(180,210,130,.18)';c.lineWidth=1.4;c.beginPath();c.ellipse(-56,-58,40,24,-.2,3.6,5.6);c.stroke();
  [[-70,-62],[-48,-70],[-30,-52],[-62,-40],[-44,-36]].forEach(function(q,i){var a=.5+.3*Math.sin(t*2+i);c.fillStyle='rgba(150,200,60,'+(.55*a)+')';c.beginPath();c.arc(q[0],q[1],3.4,0,7);c.fill();glow(c,q[0],q[1],9,'150,210,70',.14*a)});
  for(var j=0;j<4;j++){filig(c,-84+j*16,-40,-76+j*16,-74,.3)}
  /* 가슴 이음부 */
  c.fillStyle=rg(c,0,-60,30,[0,'#2e3620',1,'#0e1208']);c.beginPath();c.ellipse(4,-58,30,20,0,0,7);c.fill();
  /* 상체: 짙은 녹색 드레스, 금장 코르셋 */
  var tor=[[-18,-176+br],[22,-176+br],[26,-130],[18,-74],[-12,-74],[-20,-130]];
  poly(c,tor,lg(c,-20,-176,26,-74,[0,'#3a4a34',.45,'#1e2a1c',1,'#0a100a']));
  line(c,[[-14,-160+br],[2,-140],[20,-160+br]],'rgba(230,200,122,.6)',1.3);line(c,[[2,-140],[2,-80]],'rgba(230,200,122,.45)',1.1);
  for(var j=0;j<3;j++)filig(c,-12,-128+j*16,16,-128+j*16,.4);
  /* 이끼 베일 (어깨에서 늘어짐) */
  var vw=Math.sin(t*1.2)*3;poly(c,[[-20,-176+br],[-34,-130],[-38+vw,-80],[-28+vw,-96],[-26,-60],[-18,-110],[-10,-170+br]],lg(c,-38,-176,-10,-60,[0,'rgba(80,100,50,.8)',1,'rgba(40,52,24,.2)']));
  /* 팔: 예고에 두 팔 들어 올림 */
  [[-1],[1]].forEach(function(q){var sd=q[0],sx0=sd*20+2,sy0=-170+br,hx2=sd*(34+up*4)+2,hy2=-122-up*70+sl*30;c.lineCap='round';c.strokeStyle=lg(c,sx0,sy0,hx2,hy2,[0,sd<0?'#2a3824':'#3a4a34',1,'#141c12']);c.lineWidth=8;c.beginPath();c.moveTo(sx0,sy0);c.quadraticCurveTo((sx0+hx2)/2+sd*8,(sy0+hy2)/2,hx2,hy2);c.stroke();
   c.fillStyle='#a8b49a';c.beginPath();c.arc(hx2,hy2,3.6,0,7);c.fill();c.strokeStyle='#8a967c';c.lineWidth=1.4;for(var f=0;f<4;f++){var a=-1.6+f*.35+sd*.3;c.beginPath();c.moveTo(hx2,hy2);c.lineTo(hx2+Math.cos(a)*10,hy2+Math.sin(a)*10);c.stroke()}
   glow(c,hx2,hy2-6,14,'150,210,70',up*.3)});
  /* 얼굴 + 뿌리 뿔 왕관 */
  var hx=4,hy=-198+br;
  poly(c,[[hx-10,hy-8],[hx-6,hy-16],[hx+7,hy-16],[hx+11,hy-8],[hx+8,hy+8],[hx+2,hy+14],[hx-3,hy+14],[hx-9,hy+8]],lg(c,hx-10,hy-16,hx+11,hy+14,[0,'#b8c0a8',.5,'#7e8a70',1,'#3a4432']));
  c.fillStyle='rgba(20,26,14,.6)';c.beginPath();c.ellipse(hx-3,hy-2,3.4,2.4,0,0,7);c.ellipse(hx+6,hy-2.4,3.4,2.4,0,0,7);c.fill();
  var ef=.75+.25*Math.sin(t*2.2)+up*.3;c.fillStyle='rgba(200,240,90,'+Math.min(1,ef)+')';c.beginPath();c.arc(hx-3,hy-2,1.2,0,7);c.arc(hx+6,hy-2.4,1.2,0,7);c.fill();glow(c,hx+1,hy-2,10,'170,230,80',.2*ef);
  line(c,[[hx-2,hy+8],[hx+5,hy+8]],'rgba(30,20,20,.6)',1);
  c.lineCap='round';[[-1],[1]].forEach(function(q){var sd=q[0];c.strokeStyle='#3a2e20';c.lineWidth=3;c.beginPath();c.moveTo(hx+sd*6,hy-14);c.bezierCurveTo(hx+sd*14,hy-34,hx+sd*30,hy-30,hx+sd*34,hy-52);c.stroke();c.lineWidth=2;c.beginPath();c.moveTo(hx+sd*20,hy-30);c.lineTo(hx+sd*22,hy-44);c.moveTo(hx+sd*28,hy-38);c.lineTo(hx+sd*40,hy-42);c.stroke()});
  c.fillStyle=GOLD;c.beginPath();c.arc(hx,hy-17,2.6,0,7);c.fill();c.fillStyle='rgba(150,210,70,.9)';c.beginPath();c.arc(hx,hy-17,1.2,0,7);c.fill();
  poly(c,[[hx-12,hy-14],[hx-20,hy+10],[hx-16,hy+30],[hx-12,hy+6],[hx-8,hy-8]],'#1a2012');
  drawP(c,o,function(c,q,a){if(q.c){c.fillStyle='rgba(150,200,60,'+a+')';c.beginPath();c.ellipse(q.x,q.y,1.2,2.2,0,0,7);c.fill()}else{c.fillStyle=rg(c,q.x,q.y,q.r,[0,'rgba(110,140,60,'+(a*.25)+')',1,'rgba(110,140,60,0)']);c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}});
  hitFx(o,S,m,d,['#7a9a3a','#2a3018','#c0d080']);
  c.restore()},600,1.35);

 /* ───────── 시간의 지배자 크로노스: 황동·벨벳 예복, 머리 뒤 도는 시계 고리, 얼굴 없는 두건, 거대한 시곗바늘 낫 ───────── */
 var CH='시간의 지배자 크로노스';BARTH[CH]=156;
 BOSSHQ[CH]=L.outlined(function(X,Y,s,d,m){var c=ctx,t=tt,S=m.ac!=null?st(m):{w:0,a:0},hr=m.mh?cl(m.hp/m.mh):1,o=pst(m),dt=o.dt;
  var WK=walk(m,o);s=Math.min(s,1.75);var k=s*.4,br=Math.sin(t*1.1)*2+WK.bob*.6,up=S.w,sl=S.a,spin=t*(.3+up*2);
  c.save();c.translate(X,Y);c.scale(k*d,k);
  o.t-=dt;if(o.t<=0&&dt>0){o.t=.12;o.p.push({x:(Math.random()-.5)*100,y:-40-Math.random()*200,vx:0,vy:-10,l:0,L:1.6,r:1+Math.random(),c:0})}
  stepP(o,dt);
  /* 떠 있는 톱니바퀴 (뒤) */
  [[-70,-170,16,1],[78,-120,12,-1],[-60,-60,10,1]].forEach(function(g,i){var a=t*g[3]*.6;c.save();c.translate(g[0],g[1]+Math.sin(t+i)*4);c.rotate(a);c.fillStyle=lg(c,-g[2],-g[2],g[2],g[2],[0,GOLDH,.5,GOLD,1,GOLDD]);c.beginPath();for(var j=0;j<16;j++){var r=j%2?g[2]:g[2]*1.25,aa=j/16*6.283;c.lineTo(Math.cos(aa)*r,Math.sin(aa)*r)}c.closePath();c.fill();c.fillStyle='#1a1208';c.beginPath();c.arc(0,0,g[2]*.4,0,7);c.fill();c.restore()});
  /* 시계 고리 (머리 뒤) */
  var cx=4,cy=-232+br;
  c.fillStyle=rg(c,cx,cy,58,[0,'rgba(20,16,30,.0)',.7,'rgba(20,16,30,.55)',1,'rgba(20,16,30,0)']);c.beginPath();c.arc(cx,cy,58,0,7);c.fill();
  ring(c,cx,cy,52,GOLD,3);ring(c,cx,cy,44,GOLDD,1.4);ring(c,cx,cy,36,'rgba(230,200,122,.6)',1);
  for(var j=0;j<12;j++){var a=j/12*6.283+spin*.2;line(c,[[cx+Math.cos(a)*44,cy+Math.sin(a)*44],[cx+Math.cos(a)*(j%3?49:52),cy+Math.sin(a)*(j%3?49:52)]],GOLDH,j%3?1:2)}
  for(var j=0;j<24;j++){var a=j/24*6.283-spin*.5;c.fillStyle='rgba(230,200,122,.7)';c.beginPath();c.arc(cx+Math.cos(a)*36,cy+Math.sin(a)*36,.9,0,7);c.fill()}
  line(c,[[cx,cy],[cx+Math.cos(spin)*30,cy+Math.sin(spin)*30]],'rgba(120,230,255,.7)',1.4);line(c,[[cx,cy],[cx+Math.cos(spin/12)*22,cy+Math.sin(spin/12)*22]],GOLDH,2);
  glow(c,cx,cy,60,'120,220,255',.08+up*.18);
  /* 예복 (짙은 남보라 벨벳, 금테 단) */
  var hem=[];for(var j=0;j<=8;j++)hem.push([-60+j*15,(j%2?-4:2)+Math.sin(t+j)*1.2+Math.sin(WK.ph*2+j)*3*WK.a]);
  var robe=[[-26,-196+br],[-48,-120],[-60,2]].concat(hem.slice(1)).concat([[60,2],[48,-120],[28,-196+br]]);
  poly(c,robe,lg(c,-60,-120,60,-60,[0,'#3a2e4e',.4,'#251c36',.8,'#120c1c',1,'#08060c']));
  c.save();path(c,robe);c.clip();for(var f=0;f<6;f++){var fx=-40+f*16;line(c,[[fx*.4,-180],[fx*.8,-80],[fx,2]],'rgba(6,4,10,.4)',2.4);line(c,[[fx*.4+3,-180],[fx*.8+3,-80],[fx+3,2]],'rgba(180,160,220,'+(f<3?.14:.05)+')',1)}
  c.fillStyle=lg(c,0,-20,0,4,[0,'rgba(0,0,0,0)',1,'rgba(184,148,74,.0)']);line(c,hem.map(function(h){return [h[0],h[1]-8]}),'rgba(230,200,122,.7)',2);
  for(var j=0;j<6;j++)filig(c,-50+j*18,-24,-40+j*18,-40,.45);c.restore();
  /* 가슴: 황동 흉갑 + 진자 */
  poly(c,[[-24,-196+br],[26,-196+br],[22,-140],[-20,-140]],lg(c,-24,-196,26,-140,[0,'#8a6a34',.4,'#5a4420',1,'#2a1e0c']));
  line(c,[[-24,-196+br],[26,-196+br]],'rgba(255,230,160,.5)',1.2);filig(c,-16,-150,18,-150,.6);filig(c,-16,-170,18,-170,.6);
  var pa=Math.sin(t*2.4)*.4;c.save();c.translate(2,-150);c.rotate(pa);line(c,[[0,0],[0,40]],GOLD,1.6);c.fillStyle=lg(c,-6,34,6,46,[0,GOLDH,1,GOLDD]);c.beginPath();c.arc(0,42,6,0,7);c.fill();c.restore();
  /* 두건: 얼굴 없음, 한 줄기 청록 빛 */
  var hx=4,hy=-214+br;
  poly(c,[[hx-22,hy+14],[hx-24,hy-6],[hx-12,hy-26],[hx+14,hy-26],[hx+26,hy-6],[hx+24,hy+14],[hx,hy+20]],lg(c,hx-24,hy-26,hx+26,hy+20,[0,'#4a3c60',.5,'#2a2038',1,'#0e0a16']));
  c.fillStyle=rg(c,hx,hy,16,[0,'#000',.8,'#06040a',1,'rgba(10,8,16,0)']);c.beginPath();c.ellipse(hx+2,hy,13,15,0,0,7);c.fill();
  var ef=.7+.3*Math.sin(t*1.8)+up*.3;c.fillStyle='rgba(150,240,255,'+Math.min(1,ef)+')';c.fillRect(hx-6,hy-1.4,16,1.8);glow(c,hx+2,hy,16,'120,230,255',.25*ef);
  line(c,[[hx-22,hy+12],[hx,hy+18],[hx+24,hy+12]],'rgba(230,200,122,.6)',1.4);
  /* 시곗바늘 낫: 평소 비스듬히 → 예고 머리 위 → 휘두르기 */
  var hx2=40-up*8+sl*20,hy2=-150-up*80+sl*36+br*.5,ang=-.35-up*1.9+sl*2.6;
  c.lineCap='round';c.strokeStyle=lg(c,24,-190,hx2,hy2,[0,'#3a2e4e',1,'#18121e']);c.lineWidth=12;c.beginPath();c.moveTo(24,-190+br);c.quadraticCurveTo((24+hx2)/2+10,(-190+hy2)/2,hx2,hy2);c.stroke();
  c.save();c.translate(hx2,hy2);c.rotate(ang);
  line(c,[[0,-40],[0,120]],'#2a1e0c',4);line(c,[[-1,-38],[-1,118]],'rgba(255,230,160,.35)',1);
  poly(c,[[0,-40],[-8,-70],[0,-150],[10,-74]],lg(c,-8,-150,10,-40,[0,'#f2e0a8',.4,GOLD,1,GOLDD]));line(c,[[0,-46],[0,-140]],'rgba(80,60,20,.6)',1);
  c.fillStyle=GOLD;c.beginPath();c.arc(0,-38,6,0,7);c.fill();c.fillStyle='#1a1208';c.beginPath();c.arc(0,-38,2.4,0,7);c.fill();
  c.restore();
  c.fillStyle='#c8b8a0';c.beginPath();c.arc(hx2,hy2,4.5,0,7);c.fill();
  if(sl>.3)fxd(c,function(c){c.save();c.strokeStyle='rgba(150,230,255,'+(.4*sl)+')';c.lineWidth=3*sl;c.beginPath();c.arc(30,-150,90,-1.1,.7);c.stroke();c.restore()});
  drawP(c,o,function(c,q,a){c.fillStyle='rgba(230,210,150,'+(a*.6)+')';c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()});
  hitFx(o,S,m,d,['#e6c97a','#5a4420','#9ae0f0']);
  c.restore()},620,1.25);

 /* ───────── 심연의 눈 아자토스: 검은 꽃잎 같은 뼈 갈비가 감싼 거대한 눈, 줄기 끝의 작은 눈들, 자홍 수정 ───────── */
 var AZ='심연의 눈 아자토스';BARTH[AZ]=170;
 BOSSHQ[AZ]=L.outlined(function(X,Y,s,d,m){var c=ctx,t=tt,S=m.ac!=null?st(m):{w:0,a:0},hr=m.mh?cl(m.hp/m.mh):1,o=pst(m),dt=o.dt;
  s=Math.min(s,1.75);var k=s*.4,fy=-170+Math.sin(t*1.1)*8,up=S.w,sl=S.a;
  c.save();c.translate(X,Y);c.scale(k*d,k);
  o.t-=dt;if(o.t<=0&&dt>0){o.t=.07;o.p.push({x:(Math.random()-.5)*60,y:fy+50,vx:(Math.random()-.5)*14,vy:20+Math.random()*20,gr:6,l:0,L:1.4,r:4+Math.random()*4,c:0})}
  stepP(o,dt);
  /* 뼈 갈비 꽃잎 (뒤쪽 반) */
  var open=.15+up*.25;
  function petal(i,front){var a=-Math.PI/2+(i-3.5)*.42,len=118+((i*17)%24);var sp=Math.sin(t*1.3+i)*.04+open*(i<4?-1:1)*.3;a+=sp;var bx=Math.cos(a)*40,by=fy+Math.sin(a)*40;var tx=Math.cos(a)*len,ty=fy+Math.sin(a)*len*.9;
   var nx=-Math.sin(a)*9,ny=Math.cos(a)*9;poly(c,[[bx-nx,by-ny],[(bx+tx)/2-nx*1.3,(by+ty)/2-ny*1.3],[tx,ty],[(bx+tx)/2+nx*.6,(by+ty)/2+ny*.6],[bx+nx,by+ny]],lg(c,bx,by,tx,ty,[0,front?'#3a2034':'#200e1c',.6,front?'#1a0c18':'#0e060c',1,'#050204']));
   line(c,[[bx,by],[tx,ty]],'rgba(230,180,220,'+(front?.25:.12)+')',1);
   c.fillStyle=GOLD;c.beginPath();c.arc(tx,ty,front?2.2:1.6,0,7);c.fill()}
  for(var i=0;i<8;i++)petal(i,0);
  /* 줄기 끝 작은 눈들 */
  for(var i=0;i<5;i++){var a=-2.6+i*.75,len=80+Math.sin(t*1.5+i)*10,ex=Math.cos(a)*len,ey=fy+20+Math.sin(a)*len*.5+40;c.strokeStyle='#1a0c18';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(0,fy+20);c.quadraticCurveTo(ex*.5,ey-30,ex,ey);c.stroke();
   var bl=Math.sin(t*.9+i*2)>.92?.2:1;c.fillStyle='#d8c8c0';c.beginPath();c.ellipse(ex,ey,7,6*bl,0,0,7);c.fill();c.fillStyle='#c0207a';c.beginPath();c.arc(ex+1,ey,3*bl,0,7);c.fill();c.fillStyle='#000';c.beginPath();c.arc(ex+1,ey,1.2*bl,0,7);c.fill()}
  /* 중앙 눈알 */
  var er=52+up*7;
  c.fillStyle=rg(c,-10,fy-10,er+6,[0,'#efe2d6',.7,'#c0a8a0',1,'#5a3a40']);c.beginPath();c.arc(0,fy,er,0,7);c.fill();
  c.strokeStyle='rgba(160,30,70,'+(hr<.5?.6:.3)+')';c.lineWidth=1;for(var v=0;v<10;v++){var a=v*.63;c.beginPath();c.moveTo(Math.cos(a)*er*.95,fy+Math.sin(a)*er*.95);c.quadraticCurveTo(Math.cos(a+.2)*er*.75,fy+Math.sin(a+.2)*er*.75,Math.cos(a+.1)*er*.55,fy+Math.sin(a+.1)*er*.55);c.stroke()}
  var lx=Math.sin(t*.6)*6+6,ly=Math.cos(t*.8)*4;
  c.fillStyle=rg(c,lx,fy+ly,28,[0,'#ffd0f0',.3,'#e0309a',.7,'#5a0a3a',1,'#1a0412']);c.beginPath();c.arc(lx,fy+ly,28+up*3,0,7);c.fill();
  ring(c,lx,fy+ly,19,'rgba(230,200,122,.6)',1);
  c.fillStyle='#000';c.beginPath();c.ellipse(lx,fy+ly,5-up*2,15,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.65)';c.beginPath();c.arc(lx-7,fy+ly-8,3,0,7);c.fill();
  glow(c,lx,fy+ly,56+up*24,'230,50,160',.12+up*.24);
  /* 앞쪽 꽃잎 + 금 고리 */
  ring(c,0,fy,er+4,GOLD,2.4);ring(c,0,fy,er+8,'rgba(230,200,122,.35)',1);
  for(var i=0;i<12;i++){var a=i/12*6.283+t*.15;c.fillStyle=GOLDH;c.beginPath();c.arc(Math.cos(a)*(er+4),fy+Math.sin(a)*(er+4),1.6,0,7);c.fill()}
  [0,7].forEach(function(i){petal(i,1)});
  /* 떠 있는 자홍 수정 */
  for(var i=0;i<4;i++){var a=t*.5+i*1.57,rx=Math.cos(a)*110,ry=fy+Math.sin(a)*34;if(Math.sin(a)<0)continue;poly(c,[[rx,ry-14],[rx+6,ry],[rx,ry+12],[rx-6,ry]],lg(c,rx-6,ry-14,rx+6,ry+12,[0,'#ffb0e0',.5,'#b0207a',1,'#3a0828']));glow(c,rx,ry,14,'230,60,170',.15)}
  drawP(c,o,function(c,q,a){c.fillStyle=rg(c,q.x,q.y,q.r,[0,'rgba(60,10,50,'+(a*.4)+')',1,'rgba(60,10,50,0)']);c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()});
  hitFx(o,S,m,d,['#c0207a','#3a0a30','#e6c97a']);
  c.restore()},640,1.0);

 /* ───────── 종말의 대천사 세라핌: 상아·금 갑옷, 세 쌍의 날개(끝이 재·핏빛), 금 가면, 금 간 후광, 물결 검 ───────── */
 var SE='종말의 대천사 세라핌';BARTH[SE]=176;
 BOSSHQ[SE]=L.outlined(function(X,Y,s,d,m){var c=ctx,t=tt,S=m.ac!=null?st(m):{w:0,a:0},hr=m.mh?cl(m.hp/m.mh):1,o=pst(m),dt=o.dt;
  var WK=walk(m,o);s=Math.min(s,1.75);var k=s*.4,br=Math.sin(t*1.2)*2.4+WK.bob,up=S.w,sl=S.a;
  c.save();c.translate(X,Y);c.scale(k*d,k);
  o.t-=dt;if(o.t<=0&&dt>0){o.t=.08;o.p.push({x:(Math.random()-.5)*200,y:-120-Math.random()*120,vx:(Math.random()-.5)*10,vy:14+Math.random()*10,l:0,L:2,r:2+Math.random()*1.5,rot:Math.random()*6,c:0})}
  stepP(o,dt);
  /* 날개 세 쌍 */
  function wing(sd,lv){var spread=.15+up*.35-sl*.15,base=[sd*16,-200+br+lv*26],ang=sd*(-.6-lv*.35-spread),len=150-lv*26;c.save();c.translate(base[0],base[1]);c.rotate(ang);
   var base=[[0,6]];for(var f=0;f<=8;f++){var u=f/8,fl=len*(.5+.45*Math.sin(u*Math.PI*.9)),fa=-1.5+u*1.25;base.push([Math.cos(fa)*fl*.82*sd*-1,Math.sin(fa)*fl*.82])}c.fillStyle=lg(c,0,0,sd*-len,0,[0,'#efe8d6',.7,'#bdb39c',1,'#6a6050']);path(c,base);c.fill();
   for(var f=0;f<9;f++){var u=f/8,fl=len*(.55+.45*Math.sin(u*Math.PI*.9)),fa=-1.5+u*1.25;var fx=Math.cos(fa)*fl*sd*-1,fy=Math.sin(fa)*fl;
    var tip=hr<.5?'#8a4a3a':'#b8aa92';c.fillStyle=lg(c,0,0,fx,fy,[0,'#f2ecdc',.6,'#d6ccb6',.9,tip,1,'#9a8c74']);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(fx*.5+sd*-12,fy*.5-12,fx,fy);c.quadraticCurveTo(fx*.5+sd*12,fy*.5+12,0,8);c.fill();
    c.strokeStyle='rgba(120,100,70,.35)';c.lineWidth=.8;c.beginPath();c.moveTo(0,2);c.lineTo(fx*.95,fy*.95);c.stroke()}
   c.restore()}
  for(var lv=2;lv>=0;lv--){wing(-1,lv);wing(1,lv)}
  /* 금 간 후광 */
  var hx=4,hy=-236+br;ring(c,hx,hy-26,34,GOLDH,3);ring(c,hx,hy-26,30,GOLDD,1);
  if(hr<.66){line(c,[[hx+28,hy-44],[hx+20,hy-36],[hx+26,hy-28]],'#1a1208',2)}if(hr<.33){line(c,[[hx-30,hy-14],[hx-22,hy-20]],'#1a1208',2)}
  glow(c,hx,hy-26,46,'255,220,150',.12+up*.12);
  /* 다리·치마 갑옷 */
  leg(c,-15,-96,19,WK.ph+Math.PI,WK.a,18,'#e8dfca','#a89c84','#4a4234');leg(c,16,-96,19,WK.ph,WK.a,18,'#c8bea8','#8a806a','#3a3428');
  poly(c,[[-40,-132],[42,-132],[48,-96],[30,-80],[0,-88],[-30,-80],[-46,-96]],lg(c,-46,-132,48,-80,[0,'#efe6d2',.4,'#b8ac94',1,'#5a5040']));
  line(c,[[-46,-98],[-30,-82],[0,-90],[30,-82],[48,-98]],GOLD,2);for(var j=0;j<4;j++)filig(c,-36+j*20,-120,-26+j*20,-104,.6);
  /* 흉갑 */
  var tor=[[-34,-224+br],[0,-232+br],[36,-224+br],[32,-172],[26,-132],[-26,-132],[-32,-172]];
  poly(c,tor,lg(c,-34,-232,36,-132,[0,'#f6eedc',.4,'#c8bca2',.8,'#8a7e66',1,'#3a3428']));
  line(c,[[-34,-224+br],[0,-232+br]],'rgba(255,250,235,.6)',1.4);line(c,[[0,-230+br],[0,-136]],GOLD,1.8);
  filig(c,-26,-190,-4,-206,.7);filig(c,30,-190,6,-206,.7);filig(c,-22,-160,-2,-150,.6);filig(c,24,-160,4,-150,.6);
  c.fillStyle=GOLDH;c.beginPath();c.arc(2,-196+br*.7,5,0,7);c.fill();c.fillStyle='#8a1a16';c.beginPath();c.arc(2,-196+br*.7,2.4,0,7);c.fill();
  /* 어깨 */
  [[-1],[1]].forEach(function(q){var sd=q[0],x0=sd*36;poly(c,[[x0-sd*18,-228+br],[x0,-242+br],[x0+sd*20,-232+br],[x0+sd*24,-210+br],[x0+sd*4,-200+br],[x0-sd*16,-206+br]],lg(c,x0-20,-242,x0+20,-200,[0,sd<0?'#f2ead6':'#cfc4ac',.6,'#9a8e76',1,'#3a3428']));line(c,[[x0-sd*16,-208+br],[x0+sd*22,-212+br]],GOLD,1.6)});
  /* 금 가면 */
  poly(c,[[hx-12,hy+12],[hx-14,hy-8],[hx-8,hy-20],[hx+10,hy-20],[hx+16,hy-8],[hx+14,hy+12],[hx+2,hy+20]],lg(c,hx-14,hy-20,hx+16,hy+20,[0,'#f6e2a8',.4,GOLD,1,GOLDD]));
  line(c,[[hx+1,hy-18],[hx+1,hy+18]],'rgba(80,60,20,.45)',1);
  var ef=(hr<.5?1:.8)*(.85+.15*Math.sin(t*3))+up*.3;c.fillStyle='#120804';c.fillRect(hx-9,hy-4,8,2.6);c.fillRect(hx+3,hy-4.4,8,2.6);c.fillStyle='rgba(255,50,40,'+Math.min(1,ef)+')';c.fillRect(hx-8,hy-3.4,6,1.4);c.fillRect(hx+4,hy-3.8,6,1.4);glow(c,hx+1,hy-3,14,'255,50,40',.2*ef);
  /* 물결 검 */
  var hx2=44-up*12+sl*26,hy2=-160-up*90+sl*40+br*.5,ang=.15-up*2.5+sl*2.8;
  c.lineCap='round';c.strokeStyle=lg(c,32,-212,hx2,hy2,[0,'#e8dfca',1,'#8a806a']);c.lineWidth=12;c.beginPath();c.moveTo(32,-212+br);c.quadraticCurveTo((32+hx2)/2+12,(-212+hy2)/2,hx2,hy2);c.stroke();
  c.save();c.translate(hx2,hy2);c.rotate(ang);
  var bl=[[-4,8]];for(var j=0;j<=10;j++)bl.push([(j%2?-6:-3),12+j*15]);bl.push([0,178]);for(var j=10;j>=0;j--)bl.push([(j%2?6:3),12+j*15]);bl.push([4,8]);
  poly(c,bl,lg(c,-6,0,6,0,[0,'#f4f0e6',.5,'#b8b4aa',1,'#5a5650']));line(c,[[0,14],[0,170]],'rgba(120,20,16,'+(hr<.5?.7:.35)+')',1.2);
  poly(c,[[-22,6],[22,6],[18,0],[-18,0]],lg(c,-22,0,22,6,[0,GOLDH,1,GOLDD]));line(c,[[0,0],[0,-26]],'#4a3420',4);c.fillStyle=GOLDH;c.beginPath();c.arc(0,-28,4,0,7);c.fill();
  c.restore();
  if(sl>.3)fxd(c,function(c){c.save();c.strokeStyle='rgba(255,230,180,'+(.4*sl)+')';c.lineWidth=3*sl;c.beginPath();c.arc(30,-160,110,-1,.9);c.stroke();c.restore()});
  drawP(c,o,function(c,q,a){c.save();c.translate(q.x,q.y);c.rotate(q.rot+t);c.fillStyle='rgba(230,222,205,'+(a*.6)+')';c.beginPath();c.ellipse(0,0,q.r*1.8,q.r*.6,0,0,7);c.fill();c.restore()});
  hitFx(o,S,m,d,['#e6c97a','#f2ecdc','#8a1a16']);
  c.restore()},680,1.35);

 /* ───────── 일식의 화신 녹스: 별이 비치는 공허의 몸, 흰 코로나 테두리, 빛의 왕관, 떠 있는 두 손과 구슬 ───────── */
 var NX='일식의 화신 녹스';BARTH[NX]=176;
 var STARS=[];for(var i=0;i<46;i++)STARS.push([Math.sin(i*12.9898)*43758%1,Math.sin(i*78.233)*12345%1,Math.abs(Math.sin(i*3.1))]);
 BOSSHQ[NX]=L.outlined(function(X,Y,s,d,m){var c=ctx,t=tt,S=m.ac!=null?st(m):{w:0,a:0},hr=m.mh?cl(m.hp/m.mh):1,o=pst(m),dt=o.dt;
  s=Math.min(s,1.75);var k=s*.4,br=Math.sin(t*1)*3,up=S.w,sl=S.a;
  c.save();c.translate(X,Y);c.scale(k*d,k);
  o.t-=dt;if(o.t<=0&&dt>0){o.t=.05;o.p.push({x:-50+Math.random()*100,y:-10-Math.random()*30,vx:(Math.random()-.5)*20,vy:-14-Math.random()*16,gr:6,l:0,L:1.6,r:4+Math.random()*5,c:0});if(Math.random()<.4)o.p.push({x:(Math.random()-.5)*160,y:-100-Math.random()*180,vx:0,vy:-8,l:0,L:1.4,r:1+Math.random(),c:1})}
  stepP(o,dt);
  /* 일식 후광 (거대) */
  var cx=4,cy=-260+br;
  fxd(c,function(c){c.save();c.globalCompositeOperation='lighter';c.fillStyle=rg(c,cx,cy,110,[0,'rgba(255,255,255,0)',.52,'rgba(255,255,255,0)',.6,'rgba(235,240,255,'+(.42+up*.2)+')',.75,'rgba(200,215,255,.14)',1,'rgba(200,215,255,0)']);c.beginPath();c.arc(cx,cy,110,0,7);c.fill();
   c.strokeStyle='rgba(230,236,255,.35)';c.lineWidth=1.2;for(var i=0;i<20;i++){var a=i/20*6.283+t*.12,l=74+(i%3)*10+6*Math.sin(t*1.5+i);c.beginPath();c.moveTo(cx+Math.cos(a)*68,cy+Math.sin(a)*68);c.lineTo(cx+Math.cos(a)*l,cy+Math.sin(a)*l);c.stroke()}c.restore()});
  c.fillStyle='#020205';c.beginPath();c.arc(cx,cy,64,0,7);c.fill();ring(c,cx,cy,64,'rgba(240,244,255,.85)',1.6);
  /* 공허의 예복 (별이 비치는 몸) */
  var hem=[];for(var j=0;j<=10;j++)hem.push([-70+j*14,(j%2?-14:-2)+Math.sin(t*1.4+j)*3]);
  var robe=[[-30,-222+br],[-58,-130],[-70,-2]].concat(hem.slice(1)).concat([[70,-2],[58,-130],[32,-222+br]]);
  poly(c,robe,lg(c,0,-222,0,0,[0,'#0c0c18',.6,'#06060e',1,'#020206']));
  c.save();path(c,robe);c.clip();
  for(var i=0;i<STARS.length;i++){var sx2=STARS[i][0]*130,sy2=-220+STARS[i][1]*-1*0+Math.abs(STARS[i][1])*210,tw=.4+.6*Math.abs(Math.sin(t*1.5+i));c.fillStyle='rgba(230,236,255,'+(.25+.5*tw*STARS[i][2])+')';c.beginPath();c.arc(sx2,sy2,.6+STARS[i][2]*1.1,0,7);c.fill()}
  c.fillStyle=rg(c,-10,-120,60,[0,'rgba(90,80,160,.18)',1,'rgba(90,80,160,0)']);c.fillRect(-80,-230,160,240);c.restore();
  c.strokeStyle='rgba(235,240,255,.55)';c.lineWidth=1.6;c.beginPath();c.moveTo(-30,-222+br);c.lineTo(-58,-130);c.lineTo(-70,-2);c.moveTo(32,-222+br);c.lineTo(58,-130);c.lineTo(70,-2);c.stroke();
  line(c,[[-30,-222+br],[0,-210+br],[32,-222+br]],'rgba(235,240,255,.7)',1.4);
  /* 두건 + 빛의 왕관 */
  var hx=4,hy=-236+br;
  poly(c,[[hx-22,hy+16],[hx-24,hy-6],[hx-12,hy-28],[hx+14,hy-28],[hx+26,hy-6],[hx+24,hy+16],[hx,hy+22]],lg(c,hx-24,hy-28,hx+26,hy+22,[0,'#141428',1,'#020206']));
  c.strokeStyle='rgba(235,240,255,.6)';c.lineWidth=1.3;c.beginPath();c.moveTo(hx-24,hy-6);c.lineTo(hx-12,hy-28);c.lineTo(hx+14,hy-28);c.lineTo(hx+26,hy-6);c.stroke();
  c.fillStyle='#000';c.beginPath();c.ellipse(hx+2,hy,13,16,0,0,7);c.fill();
  var ef=.8+.2*Math.sin(t*2)+up*.2;c.fillStyle='rgba(255,255,255,'+Math.min(1,ef)+')';c.beginPath();c.arc(hx-3,hy-2,1.6,0,7);c.arc(hx+7,hy-2,1.6,0,7);c.fill();glow(c,hx+2,hy-2,14,'230,236,255',.3*ef);
  for(var j=0;j<7;j++){var a=-Math.PI/2+(j-3)*.3,r1=30,r2=44+(j==3?14:j%2?4:8);line(c,[[hx+2+Math.cos(a)*r1,hy-14+Math.sin(a)*r1],[hx+2+Math.cos(a)*r2,hy-14+Math.sin(a)*r2]],'rgba(240,244,255,.85)',1.6)}
  /* 떠 있는 두 손 + 구슬 */
  [[-1],[1]].forEach(function(q){var sd=q[0],hx2=sd*(64-up*6)+(sd>0?sl*20:0),hy2=-150+Math.sin(t*1.4+sd)*6-up*60+(sd>0?sl*40:0);
   poly(c,[[hx2-8,hy2-6],[hx2+8,hy2-6],[hx2+10,hy2+8],[hx2-10,hy2+8]],lg(c,hx2,hy2-6,hx2,hy2+8,[0,'#1c1c30',1,'#05050a']));
   c.strokeStyle='rgba(235,240,255,.6)';c.lineWidth=1.2;for(var f=0;f<4;f++){c.beginPath();c.moveTo(hx2-6+f*4,hy2+8);c.lineTo(hx2-7+f*4.4,hy2+18);c.stroke()}
   var ox=hx2,oy=hy2-24;c.fillStyle=rg(c,ox-3,oy-3,10,[0,'#ffffff',.4,'#c8d0ff',1,'#3a3a70']);c.beginPath();c.arc(ox,oy,8,0,7);c.fill();glow(c,ox,oy,24+up*10,'210,220,255',.2+up*.2)});
  drawP(c,o,function(c,q,a){if(q.c){c.fillStyle='rgba(235,240,255,'+(a*.8)+')';c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}else{c.fillStyle=rg(c,q.x,q.y,q.r,[0,'rgba(10,10,24,'+(a*.6)+')',1,'rgba(10,10,24,0)']);c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}});
  hitFx(o,S,m,d,['#e8ecff','#14142a','#b8c0ff']);
  c.restore()},700,1.35);
})();
