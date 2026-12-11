/* ===== 돌골렘 (마나운용 7번째, 슬롯 8) — 체력 있는 탱커 소환수, 부서질 때까지 유지, 일반·정예 도발 ===== */
(function(){
 function hpR(r){return .8+.2*(r-1)}function drR(r){return .5+.05*(r-1)}function slM(r){return 1.2+.3*(r-1)}function exM(r){return 2+.5*(r-1)}
 var NODE={id:'m9',n:'돌골렘',act:7,cd:5,mp:55,max:5,d:function(r){r=Math.max(r,1);return '커서 쪽에 돌골렘을 불러냅니다(부서질 때까지 유지). 1.2초마다 땅을 내리찍어 주변(범위 110)에 기본공격의 '+Math.round(slM(r)*100)+'% 피해 + 잠깐 둔화 · 체력: 내 최대 생명력의 '+Math.round(hpR(r)*100)+'% · 단단한 몸: 받는 피해 '+Math.round(drR(r)*100)+'% 감소 · 주변(360) 일반·정예 몬스터를 도발(보스 제외) · 부서지면 돌 파편이 터지며 주변(범위 150)에 '+Math.round(exM(r)*100)+'% 피해 · 골렘은 1개까지, 살아 있는 동안은 다시 쓸 수 없고 쿨타임은 부서진 뒤부터 흘러요'}};
 TREE.staff.nodes.push(NODE);
 SKG.m9='<path d="M19 38 h4 v5 h-5z M25 38 h4 l1 5 h-5z" fill="#5a554b"/><path d="M14 22 q-3 8 -3 13" stroke="#6a655a" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M34 22 q3 8 3 13" stroke="#6a655a" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="11" cy="36" r="4" fill="#7a7468" stroke="#2e2a24" stroke-width="1"/><circle cx="37" cy="36" r="4" fill="#7a7468" stroke="#2e2a24" stroke-width="1"/><ellipse cx="24" cy="28" rx="11" ry="12" fill="#857f72" stroke="#2e2a24" stroke-width="1.2"/><circle cx="14" cy="21" r="5.5" fill="#77715f" stroke="#2e2a24" stroke-width="1"/><circle cx="34" cy="21" r="5.5" fill="#77715f" stroke="#2e2a24" stroke-width="1"/><ellipse cx="15" cy="19" rx="3" ry="1.6" fill="#5f7a3a" opacity=".8"/><circle cx="24" cy="13" r="5.5" fill="#928b7c" stroke="#2e2a24" stroke-width="1"/><rect x="20.5" y="12" width="7" height="2.6" rx="1.2" fill="#14120f"/><circle cx="22.3" cy="13.3" r="1.1" fill="#9ef"/><circle cx="25.7" cy="13.3" r="1.1" fill="#9ef"/><path d="M22 22 l3 4 -2 3 3 5" stroke="#7cf" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M28 25 l-2 3" stroke="#7cf" stroke-width="1.1"/>';
 var SI=8;while(P.cd.length<9)P.cd.push(0);
 window.GOLEM=null;
 function node(){return NODE}
 function rocks(x,y,n,col){for(var i=0;i<n;i++)sparks.push({x:x+R(-14,14),y:y+R(-8,8),vx:R(-150,150),vy:R(-170,-30),life:R(.5,.9),t:0,c:col||pick(['#8a8478','#6a655a','#a39c8c','#4a463e']),r:R(1.8,3.6)})}
 function thud(v){try{tn(62,.35,'sine',.16*v,{to:38});ns(.3,.08*v,{f0:500,f1:120,ft:'lowpass'})}catch(e){}}
 function burst(G){var r=G.r;for(var q=0;q<mon.length;q++){var e=mon[q];if(!e.dead&&hyp(e.x-G.x,e.y-G.y)<150+e.r)(window.dmgNL||dmg)(e,exM(r),30)}ring(G.x,G.y,150,'#a39c8c');rocks(G.x,G.y-20,34);for(var i=0;i<10;i++)sparks.push({x:G.x,y:G.y,vx:R(-90,90),vy:R(-90,90),life:.6,t:0,c:'#8ef',r:R(1.5,2.6)});
  fx.push({x:G.x,y:G.y,life:.7,t:0,dr:function(k){ctx.save();var g=ctx.createRadialGradient(0,0,0,0,0,150);g.addColorStop(0,'rgba(140,130,112,'+(.6*(1-k))+')');g.addColorStop(.7,'rgba(110,102,90,'+(.35*(1-k))+')');g.addColorStop(1,'rgba(110,102,90,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,150*Math.min(1,.3+k*1.4),0,7);ctx.fill();ctx.strokeStyle='rgba(150,220,255,'+(.7*(1-k))+')';ctx.lineWidth=3*(1-k)+1;ctx.beginPath();ctx.arc(0,0,150*Math.min(1,.2+k*1.6),0,7);ctx.stroke();ctx.restore()}});thud(1.2);try{sfx('boom')}catch(_){}}
 function kill(G,quiet){if(window.GOLEM!==G)return;window.GOLEM=null;if(!quiet){burst(G);txt(G.x,G.y-70,'돌골렘이 부서졌다','#c8c0b0')}}
 function hit(G,d,ml){if(G.hp<=0)return;d=d*(1-drR(G.r))/(1+((S&&S.def)||0)/(30+(ml||1)*6));d=Math.max(1,Math.round(d));G.hp-=d;G.fl=.12;txt(G.x,G.y-58,d,'#d8d0c0');if(Math.random()<.5)rocks(G.x,G.y-30,3);if(G.hp<=0)kill(G)}
 SK.m9=function(r){if(window.GOLEM)kill(GOLEM,1);var t=toward(260),x=t[0],y=t[1];if(D&&!walk(x,y,16)){x=P.x+Math.cos(P.face)*40;y=P.y+Math.sin(P.face)*40;if(!walk(x,y,16)){x=P.x;y=P.y}}
  var mh=Math.round(((S&&S.hp)||100)*hpR(r));var G={x:x,y:y,r:r,hp:mh,mhp:mh,t0:tt,cd:.9,face:P.face,ph:0,mv:0,sl:0,fl:0};
  G.onHit=function(m){hit(G,m.dm,m.l)};window.GOLEM=G;rocks(x,y,26);ring(x,y,80,'#a39c8c');thud(1);
  fx.push({x:x,y:y,life:.8,t:0,dr:function(k){ctx.save();ctx.strokeStyle='rgba(60,52,44,'+(1-k)+')';ctx.lineWidth=2.5;for(var i=0;i<8;i++){var a=i*.785+.4,l=34+i%3*14;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*l*.55,Math.sin(a)*l*.55);ctx.lineTo(Math.cos(a+.2)*l,Math.sin(a+.2)*l);ctx.stroke()}ctx.strokeStyle='rgba(140,220,255,'+(.7*(1-k))+')';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(0,0,40+k*30,0,7);ctx.stroke();ctx.restore()}})};
 function target(G){var b=null,bd=260;for(var q=0;q<mon.length;q++){var e=mon[q];if(e.dead||(e.alt&&e.hp<=0))continue;if(hyp(e.x-P.x,e.y-P.y)>480)continue;var d=hyp(e.x-G.x,e.y-G.y);if(d<bd){bd=d;b=e}}return b}
 function slam(G){var any=0;for(var q=0;q<mon.length;q++){var e=mon[q];if(e.dead)continue;if(hyp(e.x-G.x,e.y-G.y)<110+e.r){any=1;(window.dmgNL||dmg)(e,slM(G.r),14);if(!e.boss){e.sl=Math.max(e.sl||0,.8)}}}
  var fx0=G.x+Math.cos(G.face)*18,fy0=G.y+Math.sin(G.face)*18;rocks(fx0,fy0,12);thud(.8);try{if(window.HFX)HFX.heavy(1.8)}catch(_){}
  var cr=[];for(var i=0;i<9;i++){var a=i*.698+R(-.25,.25),L0=R(40,95),pts=[[0,0]],l=0;while(l<L0){l+=R(12,22);pts.push([Math.cos(a)*l+R(-5,5),Math.sin(a)*l+R(-5,5)])}cr.push(pts)}
  fx.push({x:fx0,y:fy0,life:.5,t:0,dr:function(k){ctx.save();var e=1-Math.pow(1-k,2);ctx.strokeStyle='rgba(215,205,185,'+(.9*(1-k))+')';ctx.lineWidth=6*(1-k)+1;ctx.beginPath();ctx.arc(0,0,110*(.2+.8*e),0,7);ctx.stroke();ctx.strokeStyle='rgba(150,220,255,'+(.5*(1-k))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,110*(.12+.7*e),0,7);ctx.stroke();var g=ctx.createRadialGradient(0,0,0,0,0,100);g.addColorStop(0,'rgba(120,112,98,'+(.5*(1-k))+')');g.addColorStop(1,'rgba(120,112,98,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,100*(.3+.7*e),0,7);ctx.fill();ctx.restore()}});
  fx.push({x:fx0,y:fy0,life:1.3,t:0,dr:function(k){ctx.save();var a=k<.1?k/.1:1-(k-.1)/.9;ctx.lineCap='round';ctx.lineJoin='round';cr.forEach(function(p){ctx.strokeStyle='rgba(18,15,12,'+(.75*a)+')';ctx.lineWidth=2.6;ctx.beginPath();p.forEach(function(q,i){i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])});ctx.stroke();ctx.strokeStyle='rgba(130,210,255,'+(.55*a*(k<.4?1:.4))+')';ctx.lineWidth=.9;ctx.stroke()});ctx.restore()}});return any}
 function tick(dt){while(P.cd.length<9)P.cd.push(0);var G=window.GOLEM;if(!G)return;
  if(P.zone!='field'||P.dead){G.fl=Math.max(0,G.fl-dt);G.sl=0;if(P.dead){G.mv=0;return}var a0=P.face+Math.PI*.8,tx=P.x+Math.cos(a0)*80,ty=P.y+Math.sin(a0)*80,ddx=tx-G.x,ddy=ty-G.y,dd=hyp(ddx,ddy)||1;if(hyp(G.x-P.x,G.y-P.y)>700){G.x=tx;G.y=ty}else if(hyp(G.x-P.x,G.y-P.y)>140&&dd>20){var sp0=Math.min(dd,(120+Math.max(0,dd-200)*.6)*dt);G.x+=ddx/dd*sp0;G.y+=ddy/dd*sp0;G.mv=Math.min(1,G.mv+dt*3);G.ph+=sp0*.09;G.face=Math.atan2(ddy,ddx)}else G.mv=Math.max(0,G.mv-dt*3);try{if(SN(SI)&&SN(SI).id=='m9')P.cd[SI]=Math.max(P.cd[SI]||0,cdOf(NODE))}catch(e){}return}
  try{if(SN(SI)&&SN(SI).id=='m9')P.cd[SI]=Math.max(P.cd[SI]||0,cdOf(NODE))}catch(e){}
  G.fl=Math.max(0,G.fl-dt);G.sl=Math.max(0,G.sl-dt);G.cd-=dt;
  for(var i=0;i<ep.length;i++){var p=ep[i];if(p.life>0&&hyp(p.x-G.x,p.y-G.y)<24){hit(G,p.dm,p.l);p.life=0;if(!window.GOLEM)return}}
  var tg=target(G),gx,gy,stop;if(tg){gx=tg.x;gy=tg.y;stop=tg.r+30}else{var a=P.face+Math.PI*.8;gx=P.x+Math.cos(a)*90;gy=P.y+Math.sin(a)*90;stop=hyp(G.x-P.x,G.y-P.y)<170?1e9:30}
  var dx=gx-G.x,dy=gy-G.y,d=hyp(dx,dy)||1;if(hyp(G.x-P.x,G.y-P.y)>760){G.x=P.x+R(-40,40);G.y=P.y+R(-40,40);rocks(G.x,G.y,14);G.mv=0}
  else if(d>stop&&G.sl<=0){var sp=Math.min(d-stop,(tg?105:120+Math.max(0,d-200)*.6)*dt),nx=G.x+dx/d*sp,ny=G.y+dy/d*sp;if(!D||walk(nx,G.y,14))G.x=nx;if(!D||walk(G.x,ny,14))G.y=ny;G.mv=Math.min(1,G.mv+dt*3);G.ph+=sp*.09;G.face=Math.atan2(dy,dx)}else G.mv=Math.max(0,G.mv-dt*3);
  if(tg){G.face=Math.atan2(tg.y-G.y,tg.x-G.x);if(G.cd<=0&&hyp(tg.x-G.x,tg.y-G.y)<110+tg.r){G.cd=1.2;G.sl=.55;setTimeout(function(){if(window.GOLEM===G&&P.zone=='field')slam(G)},300)}}}
 var _up=update;update=function(dt){var r=_up.apply(this,arguments);try{tick(dt)}catch(e){}return r};
 var _us=useSkill;useSkill=function(i){try{var n=SN(i);if(n&&n.id=='m9'&&window.GOLEM&&P.zone!='town'){var t=performance.now();if(t-(window.__glT||0)>1200){window.__glT=t;toast('🪨 돌골렘이 아직 버티고 있어요 — 부서진 뒤에 다시 부를 수 있어요','#d8d0c0')}return}}catch(e){}return _us.apply(this,arguments)};
 ['goTown','goField','buildDungeon'].forEach(function(k){var o=window[k];if(typeof o!='function')return;window[k]=function(){var r=o.apply(this,arguments);var G=window.GOLEM;if(G){var a=P.face+Math.PI*.8;G.x=P.x+Math.cos(a)*70;G.y=P.y+Math.sin(a)*70;if(D&&P.zone=='field'&&!walk(G.x,G.y,14)){G.x=P.x;G.y=P.y}G.cd=.9;G.sl=0;G.t0=tt}return r}});
 function draw(G){var X=sx(G.x,G.y),Y=sy(G.x,G.y),c=ctx,T=tt,hr=Math.max(0,G.hp/G.mhp),rise=Math.min(1,(tt-G.t0)/.8),fl=Math.cos(G.face)-Math.sin(G.face)<0?-1:1;
  var st=G.sl>0?1-G.sl/.55:0,raise=G.sl>0?(st<.55?Math.sin(st/.55*1.5708):Math.max(0,1-(st-.55)/.1)):0,step=Math.sin(G.ph)*G.mv,br=Math.sin(T*1.6)*.8;
  var glow=(.35+.65*hr)*(.82+.18*Math.sin(T*3));
  try{LTS.push([X,Y-50,70+40*glow,'#6cf'])}catch(_){}
  c.save();var sg=c.createRadialGradient(X,Y,0,X,Y,40);sg.addColorStop(0,'rgba(0,0,0,.6)');sg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sg;c.beginPath();c.ellipse(X,Y+1,40,14,0,0,7);c.fill();
  if(rise<1){c.beginPath();c.rect(X-90,Y-150,180,151);c.clip()}
  c.translate(X,Y+(1-rise)*100);c.scale(1.35*fl,1.35);
  function poly(p){c.beginPath();for(var i=0;i<p.length;i++)i?c.lineTo(p[i][0],p[i][1]):c.moveTo(p[i][0],p[i][1]);c.closePath()}
  function rock(p,hi,mid,lo){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;p.forEach(function(q){x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])});
   var g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,hi||'#a8a192');g.addColorStop(.45,mid||'#77705f');g.addColorStop(1,lo||'#34302a');c.fillStyle=g;poly(p);c.fill();
   c.lineJoin='round';c.strokeStyle='rgba(12,10,8,.6)';c.lineWidth=.9;c.stroke();
   c.strokeStyle='rgba(232,224,206,.38)';c.lineWidth=.8;c.beginPath();c.moveTo(p[0][0],p[0][1]);c.lineTo(p[1][0],p[1][1]);if(p[2])c.lineTo(p[2][0]+(p[1][0]-p[2][0])*.4,p[2][1]+(p[1][1]-p[2][1])*.4);c.stroke();
   c.fillStyle='rgba(20,18,15,.18)';for(var i=0;i<3;i++){var a=p[i%p.length],b=p[(i+2)%p.length];c.beginPath();c.arc((a[0]*2+b[0])/3,(a[1]*2+b[1])/3,.7,0,7);c.fill()}}
  function moss(x,y,w){c.fillStyle='rgba(78,108,46,.85)';c.beginPath();c.ellipse(x,y,w,w*.38,-.15,0,7);c.fill();c.fillStyle='rgba(126,156,72,.7)';c.beginPath();c.ellipse(x-w*.2,y-w*.12,w*.55,w*.2,-.15,0,7);c.fill();c.strokeStyle='rgba(60,84,34,.8)';c.lineWidth=.6;c.beginPath();for(var i=0;i<4;i++){var xx=x-w*.6+i*w*.4;c.moveTo(xx,y+w*.2);c.lineTo(xx+.4,y+w*.2+1.8+(i%2))}c.stroke()}
  /* 다리 */
  var lb=Math.max(0,step)*3,lf=Math.max(0,-step)*3;
  rock([[-16,-20],[-5,-21],[-3,-6-lb],[-5,-lb],[-17,-lb],[-18,-8-lb]],'#6e695f','#45413a','#1e1b18');
  rock([[3,-21],[15,-20],[17,-8-lf],[17,-lf],[4,-lf],[2,-6-lf]],'#7a756b','#4c4840','#211e1a');
  /* 뒤팔 */
  function arm(side,back){var sx0=side*22,sy0=-53+br,up=raise*(back?.9:1),ex=side*(29-up*6),ey=-38-up*30+br,fx_=side*(27-up*12),fy_=-20-up*50;
   var hi=back?'#67625a':'#8f8a80',mid=back?'#46423b':'#5d584f';
   rock([[sx0-side*4,sy0-4],[sx0+side*6,sy0-3],[ex+side*5,ey+2],[ex-side*4,ey+4]],hi,mid,'#2a2722');
   rock([[ex-side*5,ey],[ex+side*6,ey-1],[fx_+side*6,fy_-4],[fx_-side*5,fy_-2]],hi,mid,'#2a2722');
   rock([[fx_-7,fy_-6],[fx_+2,fy_-9],[fx_+8,fy_-4],[fx_+7,fy_+5],[fx_-1,fy_+8],[fx_-8,fy_+3]],back?'#706b62':'#99948a',mid,'#1e1b18');
   c.strokeStyle='rgba(15,13,11,.5)';c.lineWidth=.8;c.beginPath();c.moveTo(fx_-3,fy_-6);c.lineTo(fx_-2,fy_+5);c.moveTo(fx_+2,fy_-7);c.lineTo(fx_+3,fy_+5);c.stroke()}
  arm(-1,1);
  /* 몸통 — 어두운 틈 위에 바위판 */
  c.fillStyle='#1c1a16';poly([[-23,-52],[-8,-67],[10,-66],[23,-54],[21,-36],[17,-19],[0,-15],[-16,-18],[-21,-32]]);c.fill();
  rock([[-20,-57+br],[-6,-66+br],[9,-65+br],[21,-56+br],[10,-51+br],[-10,-51+br]],'#8e897d','#5f5a50','#2a2723');
  rock([[-22,-50],[-9,-50],[-6,-35],[-19,-30]],'#7f7a6e','#524d44','#23201c');
  rock([[-7,-50],[19,-51],[21,-37],[-4,-34]],'#938e81','#625d52','#2a2723');
  rock([[-18,-28],[-5,-32],[19,-35],[16,-21],[1,-16],[-15,-19]],'#7c776b','#4f4a41','#211e1a');
  moss(-12,-60+br,6);moss(12,-24,4);
  /* 가슴 룬 + 마나 균열 */
  c.save();c.globalCompositeOperation='lighter';
  var rg=c.createRadialGradient(5,-43,0,5,-43,10);rg.addColorStop(0,'rgba(150,225,255,'+(.32*glow)+')');rg.addColorStop(1,'rgba(80,170,255,0)');c.fillStyle=rg;c.beginPath();c.arc(5,-43,10,0,7);c.fill();
  c.strokeStyle='rgba(150,225,255,'+(.95*glow)+')';c.shadowColor='#6cf';c.shadowBlur=7;c.lineWidth=1.2;c.beginPath();c.arc(5,-43,5,0,7);c.moveTo(5,-48);c.lineTo(5,-38);c.moveTo(1.5,-45);c.lineTo(5,-42);c.lineTo(8.5,-45);c.stroke();
  c.lineWidth=1.1;c.lineCap='round';c.beginPath();c.moveTo(-8,-50);c.lineTo(-6,-44);c.lineTo(-9,-39);c.lineTo(-6,-33);c.moveTo(-5,-34);c.lineTo(3,-31);c.lineTo(9,-26);
  if(hr<.65){c.moveTo(-18,-47);c.lineTo(-13,-44);c.lineTo(-15,-38);c.moveTo(14,-34);c.lineTo(17,-28);c.moveTo(9,-60);c.lineTo(13,-57)}
  if(hr<.35){c.moveTo(-2,-63);c.lineTo(2,-58);c.lineTo(-1,-54);c.moveTo(-14,-24);c.lineTo(-8,-21);c.moveTo(18,-46);c.lineTo(12,-44)}c.stroke();c.restore();
  /* 어깨 + 수정 */
  rock([[-28,-56+br],[-22,-63+br],[-14,-62+br],[-12,-53+br],[-20,-49+br],[-28,-50+br]],'#86817a','#55504a','#24211d');
  rock([[12,-54+br],[16,-63+br],[25,-63+br],[30,-56+br],[27,-49+br],[16,-49+br]],'#96918a','#5f5a52','#2a2723');
  c.save();[[20,-63,-.25,8],[24,-62,.15,10],[27,-60,.5,6]].forEach(function(q){c.save();c.translate(q[0],q[1]+br);c.rotate(q[2]);var g=c.createLinearGradient(-2,0,2,-q[3]);g.addColorStop(0,'#2a6a9a');g.addColorStop(.6,'#7fd0ff');g.addColorStop(1,'#e6f8ff');c.fillStyle=g;c.beginPath();c.moveTo(-2.2,0);c.lineTo(0,-q[3]);c.lineTo(2.2,0);c.closePath();c.fill();c.restore()});
  c.globalCompositeOperation='lighter';var cgl=c.createRadialGradient(24,-68+br,0,24,-68+br,10);cgl.addColorStop(0,'rgba(140,220,255,'+(.45*glow)+')');cgl.addColorStop(1,'rgba(80,170,255,0)');c.fillStyle=cgl;c.beginPath();c.arc(24,-68+br,10,0,7);c.fill();c.restore();
  moss(-21,-62+br,4.5);
  /* 머리 */
  rock([[-8,-64+br],[-5,-73+br],[4,-76+br],[11,-70+br],[9,-63+br],[-3,-61+br]],'#97928a','#5e5950','#26231f');
  c.fillStyle='#100e0c';poly([[-5,-69.5+br],[9,-70.5+br],[8,-66.5+br],[-4,-66+br]]);c.fill();
  c.fillStyle='rgba(225,218,200,.35)';poly([[-6,-71+br],[10,-72+br],[9,-70.6+br],[-5,-69.8+br]]);c.fill();
  c.save();c.globalCompositeOperation='lighter';[[-1,-68+br],[5,-68.4+br]].forEach(function(e){var g=c.createRadialGradient(e[0],e[1],0,e[0],e[1],5);g.addColorStop(0,'rgba(180,240,255,'+glow+')');g.addColorStop(1,'rgba(80,170,255,0)');c.fillStyle=g;c.beginPath();c.arc(e[0],e[1],5,0,7);c.fill();c.fillStyle='rgba(240,252,255,'+glow+')';c.fillRect(e[0]-1,e[1]-.6,2,1.2)});c.restore();
  /* 앞팔 */
  arm(1,0);
  /* 가장자리 빛 */
  c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(120,190,255,.22)';c.lineWidth=1.4;c.beginPath();c.moveTo(21,-55+br);c.lineTo(22,-37);c.lineTo(17,-20);c.stroke();c.strokeStyle='rgba(255,180,110,.16)';c.beginPath();c.moveTo(-22,-50);c.lineTo(-20,-31);c.stroke();c.restore();
  if(G.fl>0){c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,240,220,'+(G.fl/.12*.3)+')';c.beginPath();c.ellipse(0,-42,28,34,0,0,7);c.fill();c.restore()}
  c.restore();
  if(G.mv>.3&&Math.random()<.3)sparks.push({x:G.x+R(-12,12),y:G.y+R(-6,6),vx:R(-18,18),vy:R(-30,-8),life:.6,t:0,c:pick(['#6e685d','#8a8478']),r:R(1.2,2.4)});
  if(Math.random()<.08)sparks.push({x:G.x+R(-10,10),y:G.y+R(-6,6),vx:R(-6,6),vy:R(-40,-20),life:1,t:0,c:'#8ef',r:R(.8,1.6)});
  var bw=48,by=Y-122*Math.min(1,rise+.2);c.save();c.fillStyle='rgba(0,0,0,.7)';c.fillRect(X-bw/2-1,by-1,bw+2,7);c.fillStyle=hr>.5?'#7fbf5a':hr>.25?'#d8a83a':'#d0503a';c.fillRect(X-bw/2,by,bw*hr,5);c.strokeStyle='#8a8070';c.lineWidth=1;c.strokeRect(X-bw/2-1,by-1,bw+2,7);
  c.font='bold 11px '+(getComputedStyle(document.body).getPropertyValue('--uif')||'sans-serif');c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';c.strokeText('🪨 돌골렘',X,by-5);c.fillStyle='#e0d8c8';c.fillText('🪨 돌골렘',X,by-5);c.restore()}
 var thk=0;function thook(){if(thk||!window.townList)return;thk=1;var _tl=window.townList;window.townList=function(L){_tl(L);var G=window.GOLEM;if(G&&P.zone=='town')L.push({d:G.x+G.y,f:function(){try{draw(G)}catch(e){}}})}}setInterval(thook,500);
 var hk=0;function hook(){if(hk||!window.FEV)return;hk=1;var _dl=FEV.drawList;FEV.drawList=function(L){_dl(L);var G=window.GOLEM;if(G&&P.zone=='field')L.push({d:G.x+G.y,f:function(){try{draw(G)}catch(e){}}})}}
 setInterval(hook,500);
})();


