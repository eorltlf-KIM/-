
/* BOSSHQ: 고품질 보스 — 타락한 수도원장 벨라토르 (사실풍: 해진 수도복·굽은 등·쇠사슬 향로·주교 지팡이, 잿빛 연기, 공격 예고 동작) */
(function(){
 var NM='타락한 수도원장 벨라토르';window.BARTH=window.BARTH||{};BARTH[NM]=126;
 var SMK=new WeakMap();
 function cl(v){return v<0?0:v>1?1:v}
 function ease(v){v=cl(v);return v*v*(3-2*v)}
 function st(m){var w=0,a=0,ac=m.ac;if(ac>0&&ac<.4)w=1-ac/.4;if(ac>.82&&ac<=1)a=1-(1-ac)/.18;return{w:ease(w),a:ease(a)}}
 function lg(c,x0,y0,x1,y1,st){var g=c.createLinearGradient(x0,y0,x1,y1);for(var i=0;i<st.length;i+=2)g.addColorStop(st[i],st[i+1]);return g}
 function rg(c,x,y,r,st){var g=c.createRadialGradient(x,y,0,x,y,r);for(var i=0;i<st.length;i+=2)g.addColorStop(st[i],st[i+1]);return g}
 function path(c,p){c.beginPath();c.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length;i++){var q=p[i];if(q.length==4)c.quadraticCurveTo(q[0],q[1],q[2],q[3]);else c.lineTo(q[0],q[1])}c.closePath()}
 var OC=document.createElement('canvas'),SC=document.createElement('canvas'),FXQ=null,OUT='drop-shadow(1px 0 0 #07040a) drop-shadow(-1px 0 0 #07040a) drop-shadow(0 1px 0 #07040a) drop-shadow(0 -1px 0 #07040a)';
 function fxd(c,fn){if(FXQ){FXQ.push({m:c.getTransform(),f:fn});return}fn(c)}
 /* 외곽선: 몸은 따로 그려 바깥 테두리에만 1px 어두운 선, 빛·연기는 선 없이 위에 */
 function outlined(art,H,SH,NOL){return function(X,Y,s,d,m){var lf=(m&&m._lift)||0,Yg=Y;Y=Y-lf;var main=ctx,T=main.getTransform(),p=T.transformPoint(new DOMPoint(X,Y)),sc=Math.hypot(T.a,T.b)||1,k=Math.min(s,1.75)*.4;SH=SH||1;
  var Sz=Math.ceil((H||460)*k*sc),ax=Math.round(Sz/2),ay=Math.round(Sz*.8);if(OC.width<Sz||OC.height<Sz){OC.width=OC.height=Sz}var Z=OC.width;
  main.save();var s2=Math.min(s,1.75)*SH,sk=1/(1+lf/170);if(lf)main.globalAlpha*=Math.max(.35,sk);main.translate(X,Yg);main.scale(sk,sk);main.fillStyle=rg(main,0,2,48*s2,[0,'rgba(0,0,0,.6)',.6,'rgba(0,0,0,.35)',1,'rgba(0,0,0,0)']);main.beginPath();main.ellipse(0,2,48*s2,15*s2,0,0,7);main.fill();main.fillStyle='rgba(40,30,26,.35)';main.beginPath();main.ellipse(4*s2*d,3,34*s2,9*s2,0,0,7);main.fill();main.restore();
  var o=OC.getContext('2d');o.setTransform(1,0,0,1,0,0);o.globalAlpha=1;o.globalCompositeOperation='source-over';o.filter='none';o.clearRect(0,0,Z,Z);o.setTransform(T.a,T.b,T.c,T.d,T.e-p.x+ax,T.f-p.y+ay);
  var q=FXQ=[];window.__bhqNS=1;ctx=o;try{art(X,Y,s,d,m)}finally{ctx=main;window.__bhqNS=0;FXQ=null}
  var x0=Math.round(p.x-ax),y0=Math.round(p.y-ay);BHQL.last={x0:x0,y0:y0,Z:Z};
  var hq=window.__hfxQ||0;if(hq>0){o.setTransform(1,0,0,1,0,0);o.globalCompositeOperation='source-atop';o.fillStyle='rgba(150,34,12,'+(.5*hq).toFixed(3)+')';o.fillRect(0,0,Z,Z);o.globalCompositeOperation='source-over'}main.save();main.setTransform(1,0,0,1,0,0);if(!NOL){if(SC.width!==Z){SC.width=SC.height=Z}var sx2=SC.getContext('2d');sx2.setTransform(1,0,0,1,0,0);sx2.globalCompositeOperation='source-over';sx2.clearRect(0,0,Z,Z);sx2.drawImage(OC,0,0);sx2.globalCompositeOperation='source-in';sx2.fillStyle='#07040a';sx2.fillRect(0,0,Z,Z);sx2.globalCompositeOperation='source-over';main.drawImage(SC,x0+1,y0);main.drawImage(SC,x0-1,y0);main.drawImage(SC,x0,y0+1);main.drawImage(SC,x0,y0-1)}main.drawImage(OC,0,0,Z,Z,x0,y0,Z,Z);main.restore();
  main.save();main.filter='none';for(var i=0;i<q.length;i++){var M=q[i].m;main.setTransform(M.a,M.b,M.c,M.d,M.e+x0,M.f+y0);try{q[i].f(main)}catch(_){}}main.restore()}}
 function glow(c0,x,y,r,rgb,a){if(a<=0)return;fxd(c0,function(c){c.save();c.globalCompositeOperation='lighter';c.fillStyle=rg(c,x,y,r,[0,'rgba('+rgb+','+a+')',1,'rgba('+rgb+',0)']);c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore()})}
 window.BOSSHQ=window.BOSSHQ||{};var ART=function(X,Y,s,d,m){var c=ctx,t=tt,S=m.ac!=null?st(m):{w:0,a:0},hp=m.mh?cl(m.hp/m.mh):1,low=hp<.5;
  s=Math.min(s,1.75);var k=s*.4;
  var WK=walk(m,SMK.get(m)||(SMK.set(m,{p:[],t:0}),SMK.get(m)));var br=Math.sin(t*1.3)*1.6+WK.bob,lean=6+S.w*4-S.a*3+WK.a*3;
  c.save();c.translate(X,Y);
  /* 바닥: 그림자·재 */
  if(!window.__bhqNS){c.fillStyle=rg(c,0,2,48*s,[0,'rgba(0,0,0,.6)',.6,'rgba(0,0,0,.35)',1,'rgba(0,0,0,0)']);c.beginPath();c.ellipse(0,2,48*s,15*s,0,0,7);c.fill();
  c.fillStyle='rgba(40,30,26,.35)';c.beginPath();c.ellipse(4*s*d,3,34*s,9*s,0,0,7);c.fill()}
  c.scale(k*d,k);
  /* 팔 자세: 예고(w)에 향로를 뒤로 들어올리고, 내려침(a)에 앞으로 */
  var hx=50+lean-S.w*12+S.a*22,hy=-112-S.w*72+S.a*36+br*.5;
  var sw=Math.sin(t*1.7)*.42,ca=S.w>0?sw*(1-S.w)-2.3*S.w:S.a>0?sw*(1-S.a)+1.05*S.a:sw;
  var CL=64,cx=hx+Math.sin(ca)*CL,cy=hy+Math.cos(ca)*CL;
  /* 연기 */
  var sm=SMK.get(m);if(!sm){sm={p:[],t:0};SMK.set(m,sm)}var dt=Math.min(.05,t-(sm.lt||t));sm.lt=t;sm.t-=dt;
  if(sm.t<=0&&dt>0){sm.t=.09;sm.p.push({x:cx+(Math.random()-.5)*6,y:cy-6,vx:(Math.random()-.5)*10-4,vy:-18-Math.random()*14,r:5+Math.random()*4,l:0,L:1.6+Math.random()*.8})}
  for(var i=sm.p.length-1;i>=0;i--){var q=sm.p[i];q.l+=dt;q.x+=q.vx*dt+Math.sin(t*1.3+i)*.15;q.y+=q.vy*dt;q.r+=dt*9;if(q.l>q.L)sm.p.splice(i,1)}
  /* 뒤쪽: 주교 지팡이 + 뒷팔 */
  c.save();c.translate(-34+lean*.3,0);c.rotate(-.06+br*.004);
  c.strokeStyle=lg(c,-4,0,4,0,[0,'#4a3a2c',.5,'#2c221a',1,'#14100c']);c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(0,4);c.lineTo(-2,-232);c.stroke();
  c.strokeStyle='#3a2e24';c.lineWidth=5;c.beginPath();c.moveTo(-2,-230);c.bezierCurveTo(-4,-262,26,-270,28,-248);c.bezierCurveTo(29,-236,16,-232,12,-242);c.stroke();
  c.strokeStyle='rgba(150,120,80,.35)';c.lineWidth=1.2;c.beginPath();c.moveTo(-3,-228);c.bezierCurveTo(-5,-258,22,-266,26,-250);c.stroke();
  c.fillStyle='#5a2a20';path(c,[[-4,-196],[6,-200],[10,-176],[4,-168],[2,-182],[-2,-170],[-5,-186]]);c.fill();
  c.restore();
  c.fillStyle=lg(c,-60,-150,-20,-100,[0,'#2a100c',1,'#160806']);path(c,[[-30,-152],[-46,-140,-50,-118],[-46,-106],[-34,-110],[-26,-140]]);c.fill();
  c.fillStyle='#8a7a66';path(c,[[-44,-112],[-38,-118],[-31,-115],[-30,-107],[-40,-104]]);c.fill();
  /* 수도복 몸체 (굽은 등, 끌리는 밑단) */
  var hem=[];for(var j=0;j<=10;j++){var xx=-64+j*12.8+lean*.15,yy=(j%2?-10:2)+Math.sin(t*1.6+j*1.3)*2.2+Math.sin(WK.ph*2+j*.9)*3*WK.a;hem.push([xx,yy])}
  var body=[[-22,-172+br],[-50,-156+br,-56,-84],[-64,2]].concat(hem.slice(1)).concat([[64,2],[54,-78,46,-126],[40,-152+br],[18,-174+br]]);
  c.fillStyle=lg(c,-64,-120,64,-60,[0,'#4a2620',.3,'#35191a',.7,'#1f0d0e',1,'#0e0606']);path(c,body);c.fill();
  c.save();path(c,body);c.clip();
  c.fillStyle=lg(c,0,-170,0,4,[0,'rgba(0,0,0,0)',.55,'rgba(0,0,0,.15)',1,'rgba(0,0,0,.55)']);c.fillRect(-80,-180,160,190);c.fillStyle=lg(c,-64,0,64,0,[0,'rgba(0,0,0,0)',.6,'rgba(0,0,0,.05)',1,'rgba(0,0,0,.45)']);c.fillRect(-80,-180,160,190);c.fillStyle=rg(c,-30,-130,70,[0,'rgba(150,90,70,.16)',1,'rgba(150,90,70,0)']);c.fillRect(-80,-180,160,190);
  c.lineCap='round';for(var f=0;f<6;f++){var fx=-44+f*17+lean*.2,sw2=Math.sin(t*1.5+f)*1.5;c.strokeStyle='rgba(10,3,2,'+(.35+(f%2)*.15)+')';c.lineWidth=3.2;c.beginPath();c.moveTo(fx*.55,-118);c.quadraticCurveTo(fx*.9+sw2,-60,fx+sw2*1.4,0);c.stroke();
   c.strokeStyle='rgba(150,95,80,'+(f<3?.2:.06)+')';c.lineWidth=1.1;c.beginPath();c.moveTo(fx*.55+3,-118);c.quadraticCurveTo(fx*.9+sw2+3,-60,fx+sw2*1.4+3,0);c.stroke()}
  c.fillStyle='rgba(20,8,6,.55)';for(var j=1;j<10;j+=2){var h0=hem[j];c.beginPath();c.moveTo(h0[0]-6,-8);c.lineTo(h0[0],h0[1]+2);c.lineTo(h0[0]+6,-8);c.fill()}
  c.restore();
  c.save();path(c,body);c.clip();c.strokeStyle='rgba(190,140,110,.22)';c.lineWidth=3;c.beginPath();c.moveTo(-22,-170+br);c.quadraticCurveTo(-50,-156+br,-56,-84);c.lineTo(-64,2);c.stroke();c.strokeStyle='rgba(255,120,60,'+(.10+.08*Math.sin(t*5))+')';c.lineWidth=4;c.beginPath();c.moveTo(46,-126);c.quadraticCurveTo(54,-78,64,2);c.stroke();c.restore();
  /* 영대(앞 띠) + 문양 */
  c.fillStyle=lg(c,-14,0,14,0,[0,'#2a1410',.5,'#3a1c14',1,'#1c0c08']);path(c,[[-11+lean*.3,-150+br],[11+lean*.3,-152+br],[16+lean*.2,-18],[-14+lean*.2,-16]]);c.fill();
  c.strokeStyle='rgba(176,138,72,.55)';c.lineWidth=1.6;c.beginPath();c.moveTo(-11+lean*.3,-150+br);c.lineTo(-14+lean*.2,-16);c.moveTo(11+lean*.3,-152+br);c.lineTo(16+lean*.2,-18);c.stroke();
  c.strokeStyle='rgba(150,40,30,'+(low?.75:.5)+')';c.lineWidth=2.4;c.beginPath();c.moveTo(1+lean*.25,-110);c.lineTo(1+lean*.22,-62);c.moveTo(-7+lean*.24,-74);c.lineTo(9+lean*.24,-74);c.stroke();
  /* 허리 밧줄 + 묵주 */
  c.strokeStyle='#6a5a40';c.lineWidth=3.2;c.beginPath();c.moveTo(-40,-98+br*.6);c.quadraticCurveTo(4+lean*.3,-90+br*.6,42,-100+br*.6);c.stroke();
  c.strokeStyle='rgba(30,22,14,.6)';c.lineWidth=1;c.setLineDash([2,3]);c.stroke();c.setLineDash([]);
  var bx=-18+lean*.3,bs=Math.sin(t*1.9)*4;c.strokeStyle='#4a3a28';c.lineWidth=1;c.beginPath();c.moveTo(bx,-94);c.quadraticCurveTo(bx-2+bs*.5,-74,bx+bs,-58);c.stroke();
  for(var b2=0;b2<6;b2++){var u=b2/5,px=bx+bs*u+Math.sin(u*3)*-2,py=-92+u*34;c.fillStyle=b2==5?'#cfc4ae':'#2a201a';c.beginPath();c.arc(px,py,b2==5?3.2:2,0,7);c.fill()}
  /* 두건·어깨 */
  var hdx=22+lean,hdy=-194+br;
  c.fillStyle=lg(c,hdx-40,hdy-30,hdx+36,hdy+40,[0,'#56302a',.45,'#36191a',1,'#120707']);
  path(c,[[-40,-150+br],[-44,-170+br,hdx-34,hdy-8],[hdx-30,hdy-34,hdx-4,hdy-44],[hdx+20,hdy-44,hdx+32,hdy-16],[hdx+38,hdy+8,40,-150+br],[0,-140+br]]);c.fill();
  c.fillStyle=rg(c,hdx+8,hdy+2,26,[0,'#050202',.7,'#0c0504',1,'rgba(20,8,5,0)']);c.beginPath();c.ellipse(hdx+9,hdy+2,19,23,.1,0,7);c.fill();
  c.strokeStyle='rgba(150,80,55,.35)';c.lineWidth=1.4;c.beginPath();c.moveTo(hdx-28,hdy-6);c.quadraticCurveTo(hdx-22,hdy-38,hdx+2,hdy-41);c.stroke();
  /* 얼굴: 아래만 희미하게 (향로 불빛) */
  var fl=.25+.12*Math.sin(t*7+1)+(S.w*.25);c.fillStyle='rgba(176,150,120,'+(.35+fl*.3)+')';path(c,[[hdx+2,hdy+14],[hdx+16,hdy+13],[hdx+13,hdy+22],[hdx+6,hdy+24]]);c.fill();
  c.strokeStyle='rgba(30,14,10,.8)';c.lineWidth=1;c.beginPath();c.moveTo(hdx+5,hdy+18);c.lineTo(hdx+13,hdy+17.5);c.stroke();
  var ef=(low?.95:.75)*(.85+.15*Math.sin(t*3.1))*(1+S.w*.3);
  [[hdx+3,hdy-2],[hdx+14,hdy-3]].forEach(function(e){glow(c,e[0],e[1],9,'230,50,30',.28*ef);c.fillStyle='rgba(255,'+Math.round(70+40*ef)+',50,'+ef+')';c.beginPath();c.ellipse(e[0],e[1],2.6,1.3,-.1,0,7);c.fill()});
  /* 앞팔 소매 + 손 */
  var sx0=30,sy0=-150+br;c.fillStyle=lg(c,sx0,sy0,hx,hy,[0,'#4e2016',1,'#2a0e08']);
  var nx=-(hy-sy0),ny=hx-sx0,nl=Math.hypot(nx,ny)||1;nx/=nl;ny/=nl;
  path(c,[[sx0-nx*14,sy0-ny*14],[(sx0+hx)/2-nx*15+6,(sy0+hy)/2-ny*15,hx-nx*16,hy-ny*16],[hx+nx*16,hy+ny*16],[(sx0+hx)/2+nx*11,(sy0+hy)/2+ny*11,sx0+nx*10,sy0+ny*10]]);c.fill();c.fillStyle='#0a0404';c.beginPath();c.ellipse(hx,hy,9,5,Math.atan2(ny,nx),0,7);c.fill();c.strokeStyle='rgba(176,138,72,.4)';c.lineWidth=1.4;c.beginPath();c.moveTo(hx-nx*16,hy-ny*16);c.lineTo(hx+nx*16,hy+ny*16);c.stroke();
  c.fillStyle='#9a8a74';c.beginPath();c.ellipse(hx,hy+2,5.5,4.5,0,0,7);c.fill();c.strokeStyle='#6a5a48';c.lineWidth=1.6;c.lineCap='round';for(var fg=0;fg<3;fg++){c.beginPath();c.moveTo(hx-3+fg*3,hy+5);c.lineTo(hx-3+fg*3.4,hy+10);c.stroke()}
  /* 쇠사슬 + 향로 */
  c.strokeStyle='#3a3026';c.lineWidth=2;c.setLineDash([3,2]);c.beginPath();c.moveTo(hx,hy+6);c.lineTo(cx,cy-10);c.stroke();c.setLineDash([]);
  glow(c,cx,cy,34+S.w*14,'255,110,50',.16+S.w*.16+.05*Math.sin(t*5));
  c.save();c.translate(cx,cy);c.rotate(-ca*.4);c.scale(1.45,1.45);
  c.fillStyle=lg(c,-12,0,12,0,[0,'#8a6a36',.35,'#5a4220',1,'#22180a']);path(c,[[-11,-8],[-12,-1,-8,6],[0,9],[8,6,12,-1],[11,-8]]);c.fill();c.strokeStyle='rgba(20,14,6,.8)';c.lineWidth=.8;c.stroke();c.strokeStyle='rgba(210,170,100,.45)';c.lineWidth=.8;c.beginPath();c.moveTo(-9,-6);c.quadraticCurveTo(-10,1,-6,5);c.stroke();
  c.fillStyle=lg(c,-9,-18,9,-8,[0,'#8e6e3a',1,'#3a2a12']);path(c,[[-9,-8],[-8,-16,0,-19],[8,-16,9,-8]]);c.fill();c.strokeStyle='rgba(20,14,6,.8)';c.lineWidth=.8;c.stroke();c.strokeStyle='#4a3818';c.lineWidth=1.4;c.beginPath();c.moveTo(0,-19);c.lineTo(0,-25);c.moveTo(-2.5,-22.5);c.lineTo(2.5,-22.5);c.stroke();c.strokeStyle='#2e2618';c.lineWidth=.8;c.beginPath();c.moveTo(-8,-9);c.lineTo(-2,-30);c.moveTo(8,-9);c.lineTo(2,-30);c.stroke();
  c.fillStyle='#3a2810';c.fillRect(-12,-9,24,2.2);
  var em=.45+.2*Math.sin(t*9)+S.w*.3;c.fillStyle='rgba(255,'+Math.round(110+40*em)+',50,'+Math.min(1,em)+')';[[-5,-13],[0,-15],[5,-13],[-6,0],[0,2],[6,0]].forEach(function(o){c.beginPath();c.arc(o[0],o[1],1.2,0,7);c.fill()});
  c.restore();
  /* 연기 그리기 */
  var sp=sm.p.slice();fxd(c,function(c){for(var i=0;i<sp.length;i++){var q=sp[i],a2=(1-q.l/q.L)*.22;c.fillStyle=rg(c,q.x,q.y,q.r,[0,'rgba(110,100,96,'+a2+')',1,'rgba(110,100,96,0)']);c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}});
  /* 내려칠 때 바닥 불티 */
  if(S.a>.85&&!sm.hitDone){sm.hitDone=1;try{for(var e=0;e<8;e++)sparks.push({x:m.x+(Math.random()-.5)*30+d*30,y:m.y+(Math.random()-.5)*20,vx:(Math.random()-.5)*120,vy:-40-Math.random()*60,life:.5,t:0,c:Math.random()<.5?'#a8482a':'#4a3c34',r:1+Math.random()*1.4})}catch(_){}}if(S.a<.2)sm.hitDone=0;
  c.restore()};
 BOSSHQ[NM]=outlined(ART,470);function walk(m,o){if(o.mx==null){o.mx=m.x;o.my=m.y;o.wa=0;o.wp=0}var d=hyp((m.x||0)-(o.mx||0),(m.y||0)-(o.my||0));o.mx=m.x;o.my=m.y;var mv=d>.12&&d<40;o.wa+=((mv?1:0)-o.wa)*.18;if(mv)o.wp+=d*.1;return {ph:o.wp,a:o.wa,bob:-Math.abs(Math.sin(o.wp))*3*o.wa}}
 function leg(c,hx,hy,w,ph,a,st,c1,c2,c3){var dx=Math.sin(ph)*st*a,lift=Math.max(0,-Math.cos(ph))*st*.45*a,kx=hx+dx*.55+w*.15,ky=hy*.48-lift*.6,fx=hx+dx,fy=-lift;
  path(c,[[hx-w/2,hy],[hx+w/2,hy],[kx+w*.46,ky],[kx-w*.46,ky]]);c.fillStyle=lg(c,hx-w/2,0,hx+w/2,0,[0,c1,.5,c2,1,c3]);c.fill();
  path(c,[[kx-w*.46,ky],[kx+w*.46,ky],[fx+w*.5,fy-6],[fx+w*.62,fy],[fx-w*.5,fy],[fx-w*.48,fy-8]]);c.fillStyle=lg(c,fx-w/2,0,fx+w/2,0,[0,c1,.5,c2,1,c3]);c.fill();
  c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(kx,ky,w*.42,w*.18,0,0,7);c.fill()}
 window.BHQL={OC:OC,walk:walk,leg:leg,outlined:outlined,lg:lg,rg:rg,path:path,glow:glow,fxd:fxd,cl:cl,ease:ease,st:st};
})();
