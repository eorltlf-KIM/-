
/* BOSSHQ2: 고품질 보스 — 용암의 군주 이그니스 · 일식의 군주 (벨라토르와 같은 방식: 사실풍 + 바깥 외곽선, 빛·입자는 선 없이 위에) */
(function(){
 var L=window.BHQL;if(!L||!window.BOSSHQ)return;
 var lg=L.lg,rg=L.rg,path=L.path,glow=L.glow,fxd=L.fxd,cl=L.cl,ease=L.ease,st=L.st;
 var PS=new WeakMap();
 function pst(m){var o=PS.get(m);if(!o){o={p:[],t:0,lt:tt};PS.set(m,o)}var dt=Math.min(.05,Math.max(0,tt-o.lt));o.lt=tt;o.dt=dt;return o}
 function stepP(o,dt){for(var i=o.p.length-1;i>=0;i--){var q=o.p[i];q.l+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=(q.g||0)*dt;if(q.gr)q.r+=q.gr*dt;if(q.l>q.L)o.p.splice(i,1)}}
 function poly(c,p,fill){path(c,p);c.fillStyle=fill;c.fill()}
 function edge(c,p,a,col){c.strokeStyle=col||'rgba(220,200,180,'+a+')';c.lineWidth=1;c.beginPath();c.moveTo(p[0][0],p[0][1]);c.lineTo(p[1][0],p[1][1]);c.stroke()}

 /* ───────── 용암의 군주 이그니스 ───────── */
 var IG='용암의 군주 이그니스';BARTH[IG]=132;
 var PL=[ /* 몸통 현무암 판: [점들, 사라지는 체력 비율] */
  [[[-56,-196],[-20,-206],[-14,-170],[-48,-160]],.30],
  [[[-12,-208],[26,-204],[22,-168],[-10,-170]],.55],
  [[[30,-200],[58,-190],[52,-156],[26,-162]],0],
  [[[-50,-154],[-14,-164],[-16,-128],[-46,-118]],0],
  [[[-8,-162],[24,-158],[28,-122],[-10,-124]],.42],
  [[[30,-152],[54,-148],[48,-112],[32,-116]],.62],
  [[[-42,-112],[-12,-120],[-8,-90],[-36,-84]],.48],
  [[[-4,-118],[30,-112],[34,-86],[-2,-86]],0]];
 var ART_IG=function(X,Y,s,d,m){var c=ctx,t=tt,S=m.ac!=null?st(m):{w:0,a:0},hr=m.mh?cl(m.hp/m.mh):1,o=pst(m),dt=o.dt;
  s=Math.min(s,1.75);var k=s*.42,br=Math.sin(t*1.6)*2,pulse=.55+.45*Math.sin(t*2.2);
  c.save();c.translate(X,Y);c.scale(k*d,k);
  /* 주먹 위치: 평소 늘어뜨림 → 예고: 머리 위로 → 내려침: 앞 바닥 */
  var up=S.w,sl=S.a;
  function fist(side){var bx=side*70,by=-70+br*.5;var ux=side*30+10,uy=-286;var sx2=side*28+44,sy2=-12;
   var x=bx+(ux-bx)*up,y=by+(uy-by)*up;if(sl>0){x=x+(sx2-x)*sl;y=y+(sy2-y)*sl}return [x,y]}
  var F1=fist(-1),F2=fist(1);
  /* 입자: 재·불씨 위로, 주먹에서 녹은 방울 */
  o.t-=dt;if(o.t<=0&&dt>0){o.t=.07;o.p.push({x:-40+Math.random()*90,y:-120-Math.random()*90,vx:(Math.random()-.5)*14,vy:-24-Math.random()*26,l:0,L:1.2+Math.random(),r:1+Math.random()*1.6,c:Math.random()<.35?1:0});
   if(Math.random()<.5){var F=Math.random()<.5?F1:F2;o.p.push({x:F[0]+(Math.random()-.5)*10,y:F[1]+12,vx:0,vy:20,g:240,l:0,L:.5,r:2.2,c:2})}}
  stepP(o,dt);
  /* 다리 */
  poly(c,[[-46,-92],[-10,-96],[-8,-10],[-14,0],[-50,0],[-52,-16]],lg(c,-52,0,-8,0,[0,'#4a3c34',.5,'#2c2320',1,'#161110']));
  poly(c,[[8,-96],[44,-92],[50,-16],[48,0],[12,0],[6,-10]],lg(c,6,0,50,0,[0,'#3a2e28',.5,'#221a17',1,'#0e0a09']));
  c.strokeStyle='rgba(255,'+Math.round(90+40*pulse)+',30,.85)';c.lineWidth=1.6;c.beginPath();c.moveTo(-30,-80);c.lineTo(-26,-54);c.lineTo(-32,-30);c.moveTo(28,-84);c.lineTo(24,-50);c.stroke();
  /* 뒤팔 */
  function arm(side,F,back){var sx0=side*56,sy0=-186+br,ex=(sx0+F[0])/2+side*16,ey=(sy0+F[1])/2+6;
   var top=back?'#3a2e28':'#54463c',mid=back?'#211a16':'#2e2420',bot='#120d0b';
   c.lineCap='round';c.strokeStyle=lg(c,sx0,sy0,ex,ey,[0,top,1,mid]);c.lineWidth=28;c.beginPath();c.moveTo(sx0,sy0);c.lineTo(ex,ey);c.stroke();c.strokeStyle=lg(c,ex,ey,F[0],F[1],[0,mid,1,bot]);c.lineWidth=24;c.beginPath();c.moveTo(ex,ey);c.lineTo(F[0],F[1]-6);c.stroke();poly(c,[[ex-14,ey-8],[ex,ey-16],[ex+14,ey-6],[ex+10,ey+10],[ex-10,ey+10]],lg(c,ex-14,ey-16,ex+14,ey+10,[0,back?'#4a3c34':'#66564a',1,'#1a1311']));
   c.strokeStyle='rgba(255,'+Math.round(80+50*pulse)+',30,'+(back?.5:.8)+')';c.lineWidth=1.6;c.beginPath();c.moveTo((sx0+ex)/2,(sy0+ey)/2-6);c.lineTo((sx0+ex)/2+side*5,(sy0+ey)/2+8);c.moveTo((ex+F[0])/2,(ey+F[1])/2-4);c.lineTo((ex+F[0])/2-side*4,(ey+F[1])/2+9);c.stroke();
   poly(c,[[F[0]-20,F[1]-14],[F[0]-4,F[1]-24],[F[0]+18,F[1]-16],[F[0]+22,F[1]+6],[F[0]+6,F[1]+20],[F[0]-18,F[1]+12]],lg(c,F[0]-20,F[1]-20,F[0]+20,F[1]+20,[0,back?'#4a3c34':'#6a584a',.5,mid,1,bot]));
   c.strokeStyle='rgba(255,'+Math.round(100+60*pulse)+',40,.9)';c.lineWidth=1.4;c.beginPath();c.moveTo(F[0]-10,F[1]-14);c.lineTo(F[0]-6,F[1]+12);c.moveTo(F[0]+4,F[1]-18);c.lineTo(F[0]+8,F[1]+14);c.stroke();
   glow(c,F[0],F[1],30,'255,110,30',.18+.1*pulse+up*.2)}
  arm(-1,F1,1);
  /* 몸통: 마그마 바탕 + 현무암 판 (체력이 줄면 판이 떨어져 나감) */
  var tor=[[-62,-200+br],[-24,-214+br],[30,-210+br],[62,-196+br],[52,-120],[36,-84],[-2,-80],[-40,-82],[-54,-118]];
  poly(c,tor,rg(c,-2,-150,95,[0,'rgb(205,'+Math.round(85+30*pulse)+',38)',.3,'#8e2c0c',.7,'#4a1206',1,'#1e0603']));c.save();path(c,tor);c.clip();c.strokeStyle='rgba(30,10,6,.7)';c.lineWidth=3;c.beginPath();c.moveTo(-50,-190);c.lineTo(-20,-160);c.lineTo(-30,-120);c.lineTo(-8,-96);c.moveTo(10,-206);c.lineTo(6,-170);c.lineTo(30,-140);c.lineTo(20,-100);c.moveTo(-20,-160);c.lineTo(10,-150);c.lineTo(46,-170);c.stroke();c.restore();
  for(var i=0;i<PL.length;i++){if(hr<PL[i][1])continue;var P0=PL[i][0],gx=(P0[0][0]+P0[1][0]+P0[2][0]+P0[3][0])/4,gy=(P0[0][1]+P0[1][1]+P0[2][1]+P0[3][1])/4;var pp=P0.map(function(q){return [gx+(q[0]-gx)*1.16,gy+(q[1]-gy)*1.16+br*(q[1]<-150?1:.4)]});var lit=pp[0][0]<0;
   poly(c,pp,lg(c,pp[0][0],pp[0][1],pp[2][0],pp[2][1],[0,lit?'#5e4e44':'#4a3c34',.5,'#2e2420',1,'#171110']));edge(c,pp,lit?.3:.15);
   c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.arc((pp[0][0]+pp[2][0])/2,(pp[0][1]+pp[2][1])/2,1.4,0,7);c.fill()}
  glow(c,-2,-150,60,'255,110,40',(.07+.06*pulse)*(1.4-hr*.6));
  /* 어깨 */
  [[-1,'#5a4a40'],[1,'#3e322c']].forEach(function(q){var sd=q[0],x0=sd*58;poly(c,[[x0-sd*24,-214+br],[x0,-232+br],[x0+sd*22,-220+br],[x0+sd*26,-196+br],[x0+sd*6,-182+br],[x0-sd*20,-188+br]],lg(c,x0-20,-230,x0+20,-185,[0,q[1],.6,'#241c18',1,'#120d0b']));
   c.strokeStyle='rgba(255,'+Math.round(90+40*pulse)+',30,.8)';c.lineWidth=1.4;c.beginPath();c.moveTo(x0-sd*8,-224+br);c.lineTo(x0+sd*4,-206+br);c.lineTo(x0-sd*2,-192+br);c.stroke()});
  /* 머리: 어깨 사이로 낮게, 뿔 */
  var hx=8,hy=-214+br*1.2;
  c.lineCap='round';[[-1],[1]].forEach(function(q){var sd=q[0];c.strokeStyle=lg(c,hx,hy,hx+sd*40,hy-50,[0,'#2a201c',1,'#6a5a4e']);c.lineWidth=7;c.beginPath();c.moveTo(hx+sd*10,hy-14);c.quadraticCurveTo(hx+sd*34,hy-26,hx+sd*30,hy-56);c.stroke();c.lineWidth=4;c.strokeStyle='#7a6a5a';c.beginPath();c.moveTo(hx+sd*30,hy-50);c.lineTo(hx+sd*29,hy-58);c.stroke()});
  poly(c,[[hx-18,hy-8],[hx-12,hy-24],[hx+12,hy-26],[hx+20,hy-10],[hx+14,hy+10],[hx-12,hy+10]],lg(c,hx-18,hy-24,hx+18,hy+10,[0,'#6a5a4c',.5,'#3a2e28',1,'#161110']));
  c.fillStyle='#0a0605';path(c,[[hx-12,hy-8],[hx+14,hy-9],[hx+12,hy-2],[hx-10,hy-1]]);c.fill();
  var ef=.75+.25*pulse+up*.25;c.fillStyle='rgba(255,'+Math.round(170+60*ef)+',90,'+Math.min(1,ef)+')';[[hx-5,hy-5],[hx+7,hy-5.5]].forEach(function(e){c.beginPath();c.ellipse(e[0],e[1],3,1.4,0,0,7);c.fill();glow(c,e[0],e[1],11,'255,150,50',.35*ef)});
  c.strokeStyle='rgba(255,'+Math.round(110+60*pulse)+',40,.95)';c.lineWidth=1.8;c.beginPath();c.moveTo(hx-8,hy+5);c.lineTo(hx-2,hy+3);c.lineTo(hx+4,hy+6);c.lineTo(hx+10,hy+3);c.stroke();
  /* 앞팔 */
  arm(1,F2,0);
  /* 입자 그리기 */
  var pp2=o.p.slice();fxd(c,function(c){for(var i=0;i<pp2.length;i++){var q=pp2[i],a=1-q.l/q.L;if(q.c==2){c.fillStyle='rgba(255,140,50,'+a+')';c.beginPath();c.ellipse(q.x,q.y,q.r*.8,q.r*1.3,0,0,7);c.fill()}else{c.fillStyle=q.c?'rgba(255,'+Math.round(120+60*a)+',50,'+(a*.8)+')':'rgba(90,80,74,'+(a*.5)+')';c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}}});
  if(S.a>.85&&!o.hit){o.hit=1;try{for(var e=0;e<12;e++)sparks.push({x:m.x+(Math.random()-.5)*40+d*30,y:m.y+(Math.random()-.5)*30,vx:(Math.random()-.5)*160,vy:-50-Math.random()*80,life:.6,t:0,c:Math.random()<.6?'#c4521e':'#3a2c26',r:1+Math.random()*1.8})}catch(_){}}if(S.a<.2)o.hit=0;
  c.restore()};
 BOSSHQ[IG]=L.outlined(ART_IG,520,1.15);

 /* ───────── 일식의 군주 ───────── */
 var EC='일식의 군주';BARTH[EC]=150;
 var ART_EC=function(X,Y,s,d,m){var c=ctx,t=tt,S=m.ac!=null?st(m):{w:0,a:0},hr=m.mh?cl(m.hp/m.mh):1,o=pst(m),dt=o.dt;
  var ph=hr>.66?1:hr>.33?2:3;if(m.dead)ph=1;
  s=Math.min(s,1.75);var k=s*.44,br=Math.sin(t*1.1)*2;
  var gold=ph==3?'255,200,110':'230,190,120',eyeC=ph==2?'190,150,255':'255,220,140';
  c.save();c.translate(X,Y);c.scale(k*d,k);
  /* 입자: 그림자 연기(망토 끝), 3페이즈엔 금빛 불티 */
  o.t-=dt;if(o.t<=0&&dt>0){o.t=ph==2?.04:.07;o.p.push({x:-70-Math.random()*40,y:-40-Math.random()*150,vx:-20-Math.random()*25,vy:-8-Math.random()*12,gr:10,l:0,L:1.4+Math.random(),r:6+Math.random()*6,c:0});
   if(ph==3)o.p.push({x:(Math.random()-.5)*120,y:-60-Math.random()*240,vx:(Math.random()-.5)*10,vy:-30-Math.random()*30,l:0,L:1,r:1+Math.random()*1.4,c:1})}
  stepP(o,dt);
  var pp=o.p.slice();fxd(c,function(c){for(var i=0;i<pp.length;i++){var q=pp[i],a=1-q.l/q.L;if(q.c){c.fillStyle='rgba('+gold+','+a+')';c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}else{c.fillStyle=rg(c,q.x,q.y,q.r,[0,'rgba(12,8,20,'+(a*.55)+')',1,'rgba(12,8,20,0)']);c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}}});
  /* 검은 태양 (머리 뒤) */
  var sx0=6,sy0=-318+br;
  fxd(c,function(c){var a=ph==3?.5:.32;c.save();c.globalCompositeOperation='lighter';c.fillStyle=rg(c,sx0,sy0,92,[0,'rgba('+gold+',0)',.5,'rgba('+gold+',0)',.62,'rgba('+gold+','+a+')',.8,'rgba('+gold+','+(a*.35)+')',1,'rgba('+gold+',0)']);c.beginPath();c.arc(sx0,sy0,92,0,7);c.fill();c.strokeStyle='rgba('+gold+','+(a*.9)+')';c.lineWidth=1.6;c.lineCap='round';for(var i=0;i<16;i++){var an=i/16*6.283+t*.25,l2=66+(i%2?8:16)+4*Math.sin(t*2+i);c.beginPath();c.moveTo(sx0+Math.cos(an)*62,sy0+Math.sin(an)*62);c.lineTo(sx0+Math.cos(an)*l2,sy0+Math.sin(an)*l2);c.stroke()}c.restore()});
  c.fillStyle=rg(c,sx0-10,sy0-10,58,[0,'#0e0a12',1,'#020103']);c.beginPath();c.arc(sx0,sy0,56,0,7);c.fill();
  c.strokeStyle='rgba('+gold+','+(ph==3?.9:.6)+')';c.lineWidth=1.6;c.beginPath();c.arc(sx0,sy0,56,0,7);c.stroke();
  if(ph==3){c.strokeStyle='rgba(255,215,140,.95)';c.lineWidth=1.6;c.beginPath();c.moveTo(sx0-20,sy0-50);c.lineTo(sx0-8,sy0-22);c.lineTo(sx0-16,sy0+2);c.lineTo(sx0-4,sy0+30);c.moveTo(sx0-8,sy0-22);c.lineTo(sx0+18,sy0-14);c.lineTo(sx0+34,sy0+10);c.moveTo(sx0-16,sy0+2);c.lineTo(sx0-40,sy0+14);c.stroke();
   glow(c,sx0-8,sy0-6,40,'255,200,110',.28)}
  /* 망토 (뒤) */
  var cw=Math.sin(t*1.3)*5;
  var cape=[[-44,-232+br],[-96+cw,-150],[-116+cw*1.4,-40],[-104+cw,-6],[-84+cw,-22],[-74,4],[-52,-16],[-36,2],[-14,-10],[10,2],[40,-6],[62,-180+br],[40,-230+br]];
  poly(c,cape,lg(c,-110,-120,60,-120,[0,'#07050b',.4,'#120d1a',.8,'#1c1426',1,'#0a0810']));
  c.strokeStyle='rgba(140,110,190,.18)';c.lineWidth=2;c.beginPath();c.moveTo(-50,-220+br);c.quadraticCurveTo(-90,-140,-108+cw,-40);c.stroke();
  /* 다리·갑옷 치마 */
  poly(c,[[-34,-96],[-8,-98],[-6,-6],[-12,2],[-40,2],[-40,-12]],lg(c,-40,0,-6,0,[0,'#3e3a4a',.5,'#22202c',1,'#100e16']));
  poly(c,[[6,-98],[32,-96],[38,-12],[36,2],[10,2],[4,-6]],lg(c,4,0,38,0,[0,'#2e2a38',.5,'#1a1822',1,'#0a0910']));
  poly(c,[[-48,-122],[50,-122],[58,-84],[34,-70],[0,-78],[-36,-70],[-58,-84]],lg(c,-58,-120,58,-70,[0,'#3a3646',.5,'#211e2a',1,'#0e0c14']));
  c.strokeStyle='rgba('+gold+',.5)';c.lineWidth=1.4;c.beginPath();c.moveTo(-56,-86);c.lineTo(-34,-72);c.lineTo(0,-80);c.lineTo(34,-72);c.lineTo(56,-86);c.stroke();
  /* 대검 손 위치: 평소 칼끝 바닥 → 예고 머리 위 → 내려침 앞으로 */
  var up=S.w,sl=S.a;var hx2=46+up*-10+sl*24,hy2=-120-up*120+sl*40+br*.5,ang=.18-up*2.6+sl*2.9;
  /* 몸통 갑옷 */
  var tor=[[-50,-224+br],[0,-236+br],[50,-224+br],[44,-160],[36,-122],[-36,-122],[-44,-160]];
  poly(c,tor,lg(c,-50,-230,50,-120,[0,'#4a4458',.35,'#2c2838',.75,'#17141f',1,'#0a0810']));
  c.strokeStyle='rgba(225,215,240,.22)';c.lineWidth=1.2;c.beginPath();c.moveTo(-50,-224+br);c.lineTo(0,-236+br);c.stroke();
  c.strokeStyle='rgba('+gold+',.55)';c.lineWidth=1.6;c.beginPath();c.moveTo(0,-232+br);c.lineTo(0,-126);c.moveTo(-40,-170);c.quadraticCurveTo(0,-150,40,-170);c.stroke();
  c.strokeStyle='rgba(5,4,8,.75)';c.lineWidth=1.4;c.beginPath();c.moveTo(-36,-150);c.quadraticCurveTo(0,-136,36,-150);c.moveTo(-34,-134);c.quadraticCurveTo(0,-122,34,-134);c.moveTo(-46,-200);c.lineTo(-30,-160);c.moveTo(46,-200);c.lineTo(30,-160);c.stroke();c.strokeStyle='rgba(210,200,230,.14)';c.lineWidth=1;c.beginPath();c.moveTo(-36,-148);c.quadraticCurveTo(0,-134,36,-148);c.moveTo(-34,-132);c.quadraticCurveTo(0,-120,34,-132);c.stroke();
  /* 가슴 일식 문양 */
  c.fillStyle='#050307';c.beginPath();c.arc(0,-190+br*.7,11,0,7);c.fill();c.strokeStyle='rgba('+gold+','+(ph==3?.95:.65)+')';c.lineWidth=1.4;c.stroke();
  glow(c,0,-190,22,gold,ph==3?.35:.18);
  if(ph==3){c.strokeStyle='rgba(255,210,130,.9)';c.lineWidth=1.3;c.beginPath();c.moveTo(-30,-214);c.lineTo(-18,-196);c.lineTo(-26,-170);c.lineTo(-14,-140);c.moveTo(22,-220);c.lineTo(14,-196);c.lineTo(28,-170);c.moveTo(-10,-112);c.lineTo(4,-96);c.lineTo(-4,-84);c.stroke();glow(c,-18,-180,30,'255,200,110',.2)}
  if(ph==2){fxd(c,function(c){c.fillStyle=rg(c,0,-170,90,[0,'rgba(10,6,16,0)',.6,'rgba(10,6,16,.18)',1,'rgba(10,6,16,0)']);c.beginPath();c.arc(0,-170,90,0,7);c.fill()})}
  /* 어깨 갑옷 (가시) */
  [[-1,'#4e485c'],[1,'#332e3e']].forEach(function(q){var sd=q[0],x0=sd*52;poly(c,[[x0-sd*26,-226+br],[x0-sd*8,-246+br],[x0+sd*6,-266+br],[x0+sd*14,-244+br],[x0+sd*30,-230+br],[x0+sd*30,-206+br],[x0+sd*4,-196+br],[x0-sd*22,-204+br]],lg(c,x0-26,-250,x0+26,-200,[0,q[1],.6,'#1e1a26',1,'#0b0a10']));
   c.strokeStyle='rgba('+gold+',.45)';c.lineWidth=1.2;c.beginPath();c.moveTo(x0-sd*22,-206+br);c.lineTo(x0+sd*28,-210+br);c.stroke()});
  /* 투구 + 왕관 */
  var hx=4,hy=-262+br;
  poly(c,[[hx-16,hy+16],[hx-18,hy-10],[hx-8,hy-26],[hx+10,hy-26],[hx+20,hy-10],[hx+18,hy+16],[hx+2,hy+22]],lg(c,hx-18,hy-26,hx+20,hy+22,[0,'#56506a',.45,'#2a2636',1,'#0c0a12']));
  for(var j=0;j<5;j++){var cx=hx-14+j*7,ch=j==2?26:j%2?16:20;poly(c,[[cx-3,hy-22],[cx,hy-22-ch],[cx+3,hy-22]],lg(c,cx,hy-22-ch,cx,hy-22,[0,'rgba('+gold+',.9)',1,'#2a2236']))}
  c.fillStyle='#030205';path(c,[[hx-12,hy-4],[hx+14,hy-5],[hx+12,hy+1],[hx-10,hy+2]]);c.fill();
  var ef=(ph==3?1:ph==2?.85:.7)*(.85+.15*Math.sin(t*2.4))+up*.2;c.fillStyle='rgba('+eyeC+','+Math.min(1,ef)+')';c.fillRect(hx-9,hy-2.6,7,2.2);c.fillRect(hx+3,hy-3,7,2.2);glow(c,hx+1,hy-2,18,eyeC,.3*ef);
  /* 대검 + 앞팔 */
  c.save();c.translate(hx2,hy2);c.rotate(ang);
  poly(c,[[-4,8],[4,8],[5,150],[0,170],[-5,150]],lg(c,-5,0,5,0,[0,'#6a6678',.5,'#2e2c38',1,'#14121a']));
  c.strokeStyle='rgba(235,230,250,.35)';c.lineWidth=1;c.beginPath();c.moveTo(-2,12);c.lineTo(-2.5,150);c.stroke();
  c.strokeStyle='rgba('+gold+','+(ph==3?.75:.35)+')';c.lineWidth=1;for(var r2=0;r2<4;r2++){c.beginPath();c.moveTo(-1.5,30+r2*28);c.lineTo(1.5,38+r2*28);c.stroke()}
  c.fillStyle='#0a0810';c.beginPath();c.arc(0,4,9,0,7);c.fill();c.strokeStyle='rgba('+gold+',.8)';c.lineWidth=1.4;c.beginPath();c.arc(0,4,9,0,7);c.stroke();
  poly(c,[[-3,-2],[3,-2],[3,-30],[-3,-30]],'#2a2030');c.fillStyle='rgba('+gold+',.8)';c.beginPath();c.arc(0,-32,3.4,0,7);c.fill();
  c.restore();
  var ax0=40,ay0=-214+br;c.strokeStyle=lg(c,ax0,ay0,hx2,hy2,[0,'#3a3546',1,'#1a1722']);c.lineWidth=18;c.lineCap='round';c.beginPath();c.moveTo(ax0,ay0);c.quadraticCurveTo((ax0+hx2)/2+16,(ay0+hy2)/2,hx2,hy2);c.stroke();
  c.fillStyle='#4a4458';c.beginPath();c.arc(hx2,hy2,8,0,7);c.fill();
  if(S.a>.85&&!o.hit){o.hit=1;try{for(var e=0;e<10;e++)sparks.push({x:m.x+(Math.random()-.5)*50+d*40,y:m.y+(Math.random()-.5)*30,vx:(Math.random()-.5)*150,vy:-40-Math.random()*70,life:.6,t:0,c:Math.random()<.5?'#b8a070':'#1a1424',r:1+Math.random()*1.6})}catch(_){}}if(S.a<.2)o.hit=0;
  c.restore()};
 BOSSHQ[EC]=L.outlined(ART_EC,640,1.3);
})();
