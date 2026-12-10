
/* TOUT: 마을 바깥 풍경 — 흙·이끼 바닥, 돌길 4갈래, 집·폐가, 무너진 성벽, 고목, 묘지, 길가 꺼진 가로등, 안개, 먼 언덕 하늘 */
(function(){
 var R1=1980,RF=1700;window.TOUT={R1:R1};
 var seed=7;function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
 function onRoad(wx,wy,pad){pad=pad||0;var w=92+pad;return (Math.abs(wy)<w&&Math.abs(wx)>380)||(Math.abs(wx)<w&&Math.abs(wy)>380)}
 /* 바닥 색 */
 window.townOut=function(x,y,dc,h){var wx=x+32-TC,wy=y+32-TC,f=Math.max(.32,1-(dc-460)/1500),a=dc>RF?Math.max(0,1-(dc-RF)/(R1-RF)):1;
  var nb=dc<720?1+(720-dc)/720*.35:1;if(onRoad(wx,wy)&&dc<1850){var ck=((Math.floor(x/64)+Math.floor(y/64))&1),L=(ck?30:25)+h%6;var edge=(Math.abs(wx)<380?Math.abs(wx):Math.abs(wy))>60;return 'hsla('+(30+h%8)+','+(9+h%5)+'%,'+(L*f*nb*(edge?.8:1)).toFixed(1)+'%,'+a+')'}
  var n=(Math.sin(x*.0021+y*.0013)+Math.sin(x*.0009-y*.0024)*.8);
  if(n>.9)return 'hsla('+(78+h%14)+','+(18+h%8)+'%,'+((9+h%4)*f*nb).toFixed(1)+'%,'+a+')';
  return 'hsla('+(24+h%10)+','+(10+h%7)+'%,'+((11+h%5)*f*nb).toFixed(1)+'%,'+a+')'};
 /* 배경: 하늘·먼 언덕·숲 실루엣·구름 */
 window.townBg=function(){var T=tt,sun=window.SUNUP,px=(P.x-P.y)*.02;var g=ctx.createLinearGradient(0,0,0,H);
  if(sun){g.addColorStop(0,'#3a2a20');g.addColorStop(.5,'#2a1c14');g.addColorStop(1,'#120c08')}else{g.addColorStop(0,'#0b0812');g.addColorStop(.55,'#08060c');g.addColorStop(1,'#050304')}
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  /* 구름: 탑 쪽으로 흐름 */
  for(var i=0;i<7;i++){var cx=((i*263+T*(6+i))%(W+500))-250-px*2,cy=H*(.08+i*.045);ctx.fillStyle=sun?'rgba(120,90,60,.10)':'rgba(40,30,56,.22)';ctx.beginPath();ctx.ellipse(cx,cy,180+i*20,16+i*2,0,0,7);ctx.fill()}
  /* 먼 언덕 두 겹 */
  function hills(base,amp,col,par,sp){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,H);for(var x=0;x<=W+40;x+=40){var X=x+px*par;var y=base+Math.sin(X*.004+sp)*amp+Math.sin(X*.011+sp*2)*amp*.4;ctx.lineTo(x,y)}ctx.lineTo(W,H);ctx.closePath();ctx.fill()}
  hills(H*.24,22,sun?'#2a1d16':'#0e0b14',4,1.3);
  /* 숲 실루엣 */
  ctx.fillStyle=sun?'#22170f':'#0a0810';for(var x=-20;x<W+20;x+=14){var X=x+px*6,b=H*.3+Math.sin(X*.006)*14,hh=18+((Math.sin(X*1.7)+1)*14);ctx.beginPath();ctx.moveTo(x-7,b);ctx.lineTo(x,b-hh);ctx.lineTo(x+7,b);ctx.fill()}
  hills(H*.31,16,sun?'#1a120c':'#08060b',6,2.1)};
 /* ── 배치 ── */
 var O=[];function A(t,ang,r,o){var a=ang*Math.PI/180;o=o||{};o.t=t;o.x=TC+Math.cos(a)*r;o.y=TC+Math.sin(a)*r;O.push(o);return o}
 /* 집(각도, 거리, 가로, 세로, 벽 높이, 폐가) */
 [[24,625,150,110,64,0],[60,690,120,110,58,1],[120,620,160,110,66,0],[152,700,128,104,56,0],[300,625,150,116,64,0],[334,700,118,100,58,1],
  [28,1120,170,120,70,0],[66,1190,136,108,56,1],[112,1150,150,118,66,0],[160,1110,140,110,60,1],[292,1130,160,120,68,0],[322,1210,128,108,56,1],[248,900,140,110,62,0],[196,860,124,104,56,1]
 ].forEach(function(q,i){A('house',q[0],q[1],{w:q[2],d:q[3],h:q[4],ru:q[5],win:[(i*37)%5,(i*53)%7%5],ch:i%3!=1,k:i})});
 /* 무너진 성벽 고리 (길 자리는 비움) */
 for(var a=0;a<360;a+=3.2){var wx=Math.cos(a*Math.PI/180)*1480,wy=Math.sin(a*Math.PI/180)*1480;if(onRoad(wx,wy,60))continue;var r0=rnd();if(r0<.16)continue;A('wall',a,1480,{h:18+rnd()*30+(r0>.85?18:0)})}
 /* 길 입구 돌기둥 문 */
 [0,90,180,270].forEach(function(a){A('gate',a,1480,{})});
 /* 고목 */
 for(var i=0;i<30;i++){var a=rnd()*360,r=900+rnd()*800,wx=Math.cos(a*Math.PI/180)*r,wy=Math.sin(a*Math.PI/180)*r;if(onRoad(wx,wy,80))continue;if(O.some(function(o){return o.t=='house'&&hyp(o.x-TC-wx,o.y-TC-wy)<190}))continue;A('tree',a,r,{s:.8+rnd()*.6,sd:Math.floor(rnd()*1e6)})}
 /* 묘지 (남서쪽 바깥) */
 for(var i=0;i<13;i++){A('tomb',205+(i%5)*5.5+rnd()*2,1060+Math.floor(i/5)*70+rnd()*20,{v:Math.floor(rnd()*3)})}A('tree',214,1250,{s:1.3,sd:4242});
 /* 길가 꺼진 가로등 */
 [0,90,180,270].forEach(function(a){[620,980,1320].forEach(function(r,k){var b=a*Math.PI/180,px=-Math.sin(b),py=Math.cos(b),sgn=k%2?1:-1;var o={t:'post',x:TC+Math.cos(b)*r+px*130*sgn,y:TC+Math.sin(b)*r+py*130*sgn};O.push(o)})});
 /* 광장 바로 바깥 소품 */
 [[8,520,'barrel'],[11,540,'crate'],[80,515,'cart'],[100,530,'wood'],[172,520,'barrel'],[176,545,'barrel'],[248,560,'crate'],[278,520,'wood'],[345,525,'cart'],[190,600,'tree'],[70,600,'tree'],[320,590,'tree'],[140,560,'crate']].forEach(function(q,i){var o=A(q[2],q[0],q[1],{k:i});if(q[2]=='tree'){o.s=.75;o.sd=1000+i*77}});
 /* 나무 울타리 (집 주변 일부) */
 O.filter(function(o){return o.t=='house'&&!o.ru&&o.k%2==0}).forEach(function(h){for(var q=0;q<5;q++)O.push({t:'fence',x:h.x-h.w/2-30+q*((h.w+60)/4),y:h.y+h.d/2+46})});
 /* ── 그리기 ── */
 function P2(x,y,z){return [sx(x,y),sy(x,y)-(z||0)]}
 function poly(pts,fill,st){ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=1;ctx.stroke()}}
 function fadeOf(o){var d=hyp(o.x-TC,o.y-TC);return Math.max(.35,Math.min(1,1-(d-500)/1700))}
 function nLit(){if(window.SUNUP)return 9;return 2+(window.LAMPN||0)}
 function house(o){var x0=o.x-o.w/2,y0=o.y-o.d/2,x1=x0+o.w,y1=y0+o.d,H0=o.h,RH=o.ru?0:44,f=fadeOf(o);
  var a=P2(x0,y0),b=P2(x1,y0),c=P2(x1,y1),d=P2(x0,y1),au=P2(x0,y0,H0),bu=P2(x1,y0,H0),cu=P2(x1,y1,H0),du=P2(x0,y1,H0),ym=(y0+y1)/2,rl=P2(x0,ym,H0+RH),rr=P2(x1,ym,H0+RH);
  ctx.save();ctx.globalAlpha=f;
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse((a[0]+c[0])/2,(b[1]+d[1])/2+4,o.w*.75,o.d*.42,0,0,7);ctx.fill();
  if(!o.ru)poly([au,bu,rr,rl],'#1a1210');
  /* 벽 두 면: 돌 아래 + 나무 위 */
  poly([d,c,cu,du],'#2a221e','#120c0a');poly([c,b,bu,cu],'#1e1814','#120c0a');
  ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;for(var k=1;k<4;k++){var z=H0*k/4;var l=P2(x0,y1,z),r=P2(x1,y1,z);ctx.beginPath();ctx.moveTo(l[0],l[1]);ctx.lineTo(r[0],r[1]);ctx.stroke();var l2=P2(x1,y1,z),r2=P2(x1,y0,z);ctx.beginPath();ctx.moveTo(l2[0],l2[1]);ctx.lineTo(r2[0],r2[1]);ctx.stroke()}
  /* 나무 기둥 */
  ctx.strokeStyle='#3a2a1c';ctx.lineWidth=3;[[x0,y1],[x1,y1],[x1,y0]].forEach(function(q){var p0=P2(q[0],q[1]),p1=P2(q[0],q[1],H0);ctx.beginPath();ctx.moveTo(p0[0],p0[1]);ctx.lineTo(p1[0],p1[1]);ctx.stroke()});
  /* 문 */
  var dx=x0+o.w*.62,d0=P2(dx-14,y1),d1=P2(dx+14,y1),d2=P2(dx+14,y1,34),d3=P2(dx-14,y1,34);poly([d0,d1,d2,d3],'#0e0806','#2a1a10');
  /* 창문 */
  var lit=nLit();[[x0+o.w*.26,y1,'f',0],[x1,y0+o.d*.5,'s',1]].forEach(function(wv){var on=!o.ru&&((o.k+wv[3]*3)%9)<lit,fl=.85+.15*Math.sin(tt*7+o.k*3+wv[3]);var z0=H0*.42,z1=H0*.72,p;
   if(wv[2]=='f')p=[P2(wv[0]-11,y1,z0),P2(wv[0]+11,y1,z0),P2(wv[0]+11,y1,z1),P2(wv[0]-11,y1,z1)];else p=[P2(x1,wv[1]+11,z0),P2(x1,wv[1]-11,z0),P2(x1,wv[1]-11,z1),P2(x1,wv[1]+11,z1)];
   poly(p,on?'rgba(255,'+Math.round(170*fl)+',70,'+(.9*fl)+')':'#07050a','#2a1a10');if(on){var sh=Math.sin(tt*.45+o.k*1.9+wv[3]*2.3);if(sh>.55){var u=(sh-.55)/.45,mx=p[0][0]+(p[1][0]-p[0][0])*(.15+.7*((tt*.12+o.k*.37)%1)),my=(p[0][1]+p[1][1])/2;ctx.save();ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(var q=1;q<4;q++)ctx.lineTo(p[q][0],p[q][1]);ctx.closePath();ctx.clip();ctx.fillStyle='rgba(30,14,8,'+(.75*u)+')';ctx.beginPath();ctx.arc(mx,my-11,4,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(mx,my-1,6,8,0,0,7);ctx.fill();ctx.restore()}}
   var cx=(p[0][0]+p[2][0])/2,cy=(p[0][1]+p[2][1])/2;ctx.strokeStyle='#2a1a10';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(cx,p[0][1]-2);ctx.lineTo(cx,p[2][1]+2);ctx.stroke();
   if(on){ctx.save();ctx.globalCompositeOperation='lighter';var fl2=.85+.15*Math.sin(tt*6+o.k*2+wv[3]);var gp2=wv[2]=='f'?[P2(wv[0]-12,y1),P2(wv[0]+12,y1),P2(wv[0]+30,y1+70),P2(wv[0]-30,y1+70)]:[P2(x1,wv[1]+12),P2(x1,wv[1]-12),P2(x1+70,wv[1]-30),P2(x1+70,wv[1]+30)];var lgg=ctx.createLinearGradient(gp2[0][0],gp2[0][1],(gp2[2][0]+gp2[3][0])/2,(gp2[2][1]+gp2[3][1])/2);lgg.addColorStop(0,'rgba(255,160,70,'+(.4*fl2)+')');lgg.addColorStop(1,'rgba(255,140,60,0)');ctx.fillStyle=lgg;ctx.beginPath();ctx.moveTo(gp2[0][0],gp2[0][1]);for(var q2=1;q2<4;q2++)ctx.lineTo(gp2[q2][0],gp2[q2][1]);ctx.closePath();ctx.fill();var g=ctx.createRadialGradient(cx,cy,2,cx,cy,34);g.addColorStop(0,'rgba(255,170,80,.35)');g.addColorStop(1,'rgba(255,140,60,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,34,0,7);ctx.fill();ctx.restore();try{LTS.push([cx,cy,110,'#ffae5a'])}catch(e){}}});
  if(o.ru){/* 폐가: 들쭉날쭉한 벽 윗선 + 쓰러진 서까래 */
   ctx.fillStyle='#070505';var j=[du];for(var q=1;q<6;q++){j.push(P2(x0+o.w*q/6,y1,H0-((o.k*13+q*29)%22)))}j.push(cu);for(var q=1;q<5;q++)j.push(P2(x1,y1-o.d*q/5,H0-((o.k*7+q*31)%24)));j.push(bu);j.push(P2(x1,y1,H0+40));ctx.beginPath();ctx.moveTo(j[0][0],j[0][1]);for(var q=1;q<j.length-1;q++)ctx.lineTo(j[q][0],j[q][1]);ctx.lineTo(bu[0],bu[1]-60);ctx.lineTo(du[0],du[1]-60);ctx.closePath();ctx.globalCompositeOperation='destination-out';ctx.fill();ctx.globalCompositeOperation='source-over';
   ctx.strokeStyle='#2e2016';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(du[0]+10,du[1]-4);ctx.lineTo(rl[0]+40,rl[1]+16);ctx.stroke();ctx.beginPath();ctx.moveTo(cu[0]-6,cu[1]);ctx.lineTo(cu[0]-40,cu[1]-26);ctx.stroke()}
  else{/* 박공 + 앞 지붕 */
   poly([cu,bu,rr],'#241a14','#120c0a');poly([du,cu,rr,rl],'#3a2418','#140c08');
   ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;for(var q=1;q<6;q++){var t=q/6,l=[du[0]+(rl[0]-du[0])*t,du[1]+(rl[1]-du[1])*t],r=[cu[0]+(rr[0]-cu[0])*t,cu[1]+(rr[1]-cu[1])*t];ctx.beginPath();ctx.moveTo(l[0],l[1]);ctx.lineTo(r[0],r[1]);ctx.stroke()}
   ctx.strokeStyle='#120a06';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(rl[0],rl[1]);ctx.lineTo(rr[0],rr[1]);ctx.stroke();
   if(o.ch){var cxw=x0+o.w*.25,c0=P2(cxw,ym-8,H0+RH*.55),c1=P2(cxw+16,ym-8,H0+RH*.55),c2=P2(cxw+16,ym-8,H0+RH+22),c3=P2(cxw,ym-8,H0+RH+22);poly([c0,c1,c2,c3],'#2a2420','#120c0a');
    if(Math.random()<.06)sparks.push({x:cxw+8,y:ym-8,vx:R(-4,8),vy:-1,life:2.6,t:0,c:'rgba(90,84,96,.5)',r:R(3,5),smoke:1})}}
  ctx.restore()}
 function wall(o){var b=Math.atan2(o.y-TC,o.x-TC),tx=-Math.sin(b)*34,ty=Math.cos(b)*34,nx=Math.cos(b)*14,ny=Math.sin(b)*14,f=fadeOf(o);ctx.save();ctx.globalAlpha=f;
  var a=P2(o.x-tx-nx,o.y-ty-ny),bb=P2(o.x+tx-nx,o.y+ty-ny),c=P2(o.x+tx+nx,o.y+ty+ny),d=P2(o.x-tx+nx,o.y-ty+ny),z=o.h;
  poly([P2(o.x-tx-nx,o.y-ty-ny,z),P2(o.x+tx-nx,o.y+ty-ny,z),P2(o.x+tx+nx,o.y+ty+ny,z),P2(o.x-tx+nx,o.y-ty+ny,z)],'#3a3430');
  poly([d,c,P2(o.x+tx+nx,o.y+ty+ny,z),P2(o.x-tx+nx,o.y-ty+ny,z)],'#26201c','#100c0a');poly([c,bb,P2(o.x+tx-nx,o.y+ty-ny,z),P2(o.x+tx+nx,o.y+ty+ny,z)],'#1c1714','#100c0a');ctx.restore()}
 function gate(o){var b=Math.atan2(o.y-TC,o.x-TC),tx=-Math.sin(b)*118,ty=Math.cos(b)*118,f=fadeOf(o);ctx.save();ctx.globalAlpha=f;[-1,1].forEach(function(sg){var X=o.x+tx*sg,Y=o.y+ty*sg,p=P2(X,Y);ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(p[0],p[1]+2,18,8,0,0,7);ctx.fill();
   var g=ctx.createLinearGradient(p[0]-12,0,p[0]+12,0);g.addColorStop(0,'#3a3430');g.addColorStop(1,'#1a1614');ctx.fillStyle=g;ctx.fillRect(p[0]-12,p[1]-96,24,96);ctx.fillStyle='#4a423c';ctx.fillRect(p[0]-16,p[1]-104,32,10);ctx.fillStyle='#2a2420';ctx.fillRect(p[0]-16,p[1]-6,32,8)});
  var l=P2(o.x-tx,o.y-ty,100),r=P2(o.x+tx,o.y+ty,100);ctx.strokeStyle='#1e1814';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(l[0],l[1]);ctx.quadraticCurveTo((l[0]+r[0])/2,(l[1]+r[1])/2-34,r[0],r[1]);ctx.stroke();
  if(o.x>TC+1000){/* 오른쪽 문 아치 일부 무너짐 */}ctx.restore()}
 var TC2={};function tree(o){var p=P2(o.x,o.y),s=o.s,f=fadeOf(o);ctx.save();ctx.globalAlpha=f;ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(p[0],p[1]+2,22*s,9*s,0,0,7);ctx.fill();
  var sd=o.sd,sw=Math.sin(tt*.7+o.sd)*.04;function br(x,y,a,len,w,dp){if(dp>5||len<5)return;var x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();sd=(sd*9301+49297)%233280;var r1=sd/233280;sd=(sd*9301+49297)%233280;var r2=sd/233280;br(x2,y2,a-.35-r1*.35+sw,len*(.66+r2*.1),w*.66,dp+1);br(x2,y2,a+.3+r2*.4+sw,len*(.6+r1*.12),w*.62,dp+1);if(r1>.6)br(x2,y2,a+sw,len*.55,w*.55,dp+1)}
  ctx.strokeStyle='#17110e';ctx.lineCap='round';br(p[0],p[1],-Math.PI/2,46*s,8*s,0);ctx.restore()}
 function tomb(o){var p=P2(o.x,o.y),f=fadeOf(o);ctx.save();ctx.globalAlpha=f;ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(p[0],p[1]+2,12,5,0,0,7);ctx.fill();
  ctx.fillStyle=o.v==2?'#2a2824':'#3a3632';ctx.strokeStyle='#14120e';ctx.lineWidth=1;if(o.v==1){ctx.fillRect(p[0]-2.5,p[1]-30,5,30);ctx.fillRect(p[0]-10,p[1]-22,20,5)}else{ctx.beginPath();ctx.moveTo(p[0]-9,p[1]);ctx.lineTo(p[0]-9,p[1]-18);ctx.arc(p[0],p[1]-18,9,Math.PI,0);ctx.lineTo(p[0]+9,p[1]);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#1a1814';ctx.fillRect(p[0]-4,p[1]-18,8,1.5)}ctx.restore()}
 function post(o){var p=P2(o.x,o.y),f=fadeOf(o),sun=window.SUNUP;ctx.save();ctx.globalAlpha=f;ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(p[0],p[1]+2,9,4,0,0,7);ctx.fill();ctx.fillStyle='#161210';ctx.fillRect(p[0]-2.5,p[1]-70,5,70);ctx.fillRect(p[0]-2.5,p[1]-70,16,3);
  ctx.fillStyle='#221a14';ctx.fillRect(p[0]+8,p[1]-67,10,13);ctx.fillStyle=sun?'rgba(255,200,110,.9)':'rgba(60,40,30,.8)';ctx.fillRect(p[0]+10,p[1]-64,6,8);if(sun){try{LTS.push([p[0]+13,p[1]-60,120,'#ffcf7a'])}catch(e){}}ctx.restore()}
 function fence(o){var p=P2(o.x,o.y),q=P2(o.x+30,o.y),f=fadeOf(o);ctx.save();ctx.globalAlpha=f;ctx.strokeStyle='#2a1e14';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0],p[1]-22);ctx.stroke();ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(p[0],p[1]-16);ctx.lineTo(q[0],q[1]-16);ctx.moveTo(p[0],p[1]-8);ctx.lineTo(q[0],q[1]-8);ctx.stroke();ctx.restore()}
 function barrel(o){var p=P2(o.x,o.y),f=fadeOf(o);ctx.save();ctx.globalAlpha=f;ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(p[0],p[1]+2,14,6,0,0,7);ctx.fill();var g=ctx.createLinearGradient(p[0]-12,0,p[0]+12,0);g.addColorStop(0,'#4a3220');g.addColorStop(.5,'#3a2618');g.addColorStop(1,'#1e140c');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(p[0]-11,p[1]);ctx.quadraticCurveTo(p[0]-14,p[1]-14,p[0]-11,p[1]-28);ctx.lineTo(p[0]+11,p[1]-28);ctx.quadraticCurveTo(p[0]+14,p[1]-14,p[0]+11,p[1]);ctx.closePath();ctx.fill();ctx.strokeStyle='#14100c';ctx.lineWidth=2;[-6,-22].forEach(function(z){ctx.beginPath();ctx.moveTo(p[0]-12,p[1]+z);ctx.lineTo(p[0]+12,p[1]+z);ctx.stroke()});ctx.fillStyle='#2a1c12';ctx.beginPath();ctx.ellipse(p[0],p[1]-28,11,4,0,0,7);ctx.fill();ctx.restore()}
 function crate(o){var x=o.x,y=o.y,w=22,z=26,f=fadeOf(o);ctx.save();ctx.globalAlpha=f;var a=P2(x-w,y-w),b=P2(x+w,y-w),c=P2(x+w,y+w),d=P2(x-w,y+w);ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(c[0],c[1]-4,24,10,0,0,7);ctx.fill();poly([P2(x-w,y-w,z),P2(x+w,y-w,z),P2(x+w,y+w,z),P2(x-w,y+w,z)],'#4a3622','#1a120a');poly([d,c,P2(x+w,y+w,z),P2(x-w,y+w,z)],'#3a2a1a','#1a120a');poly([c,b,P2(x+w,y-w,z),P2(x+w,y+w,z)],'#2a1e12','#1a120a');ctx.strokeStyle='#1a120a';ctx.lineWidth=1.5;var l=P2(x-w,y+w,0),r=P2(x+w,y+w,z);ctx.beginPath();ctx.moveTo(l[0],l[1]);ctx.lineTo(r[0],r[1]);ctx.stroke();ctx.restore()}
 function wood(o){var p=P2(o.x,o.y),f=fadeOf(o);ctx.save();ctx.globalAlpha=f;ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(p[0],p[1]+2,30,10,0,0,7);ctx.fill();for(var r=0;r<3;r++)for(var c=0;c<4-r;c++){var X=p[0]-18+c*12+r*6,Y=p[1]-6-r*9;ctx.fillStyle='#3a2616';ctx.fillRect(X-8,Y-4,16,8);ctx.fillStyle='#8a6a44';ctx.beginPath();ctx.ellipse(X+8,Y,3,4,0,0,7);ctx.fill();ctx.strokeStyle='#5a4028';ctx.lineWidth=.8;ctx.beginPath();ctx.ellipse(X+8,Y,1.5,2,0,0,7);ctx.stroke()}ctx.restore()}
 function cart(o){var p=P2(o.x,o.y),f=fadeOf(o);ctx.save();ctx.globalAlpha=f;ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(p[0],p[1]+2,40,12,0,0,7);ctx.fill();ctx.fillStyle='#3e2a18';ctx.beginPath();ctx.moveTo(p[0]-34,p[1]-18);ctx.lineTo(p[0]+26,p[1]-30);ctx.lineTo(p[0]+30,p[1]-12);ctx.lineTo(p[0]-30,p[1]);ctx.closePath();ctx.fill();ctx.strokeStyle='#1e140a';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#2a1c10';ctx.beginPath();ctx.moveTo(p[0]-34,p[1]-18);ctx.lineTo(p[0]-34,p[1]-30);ctx.lineTo(p[0]+26,p[1]-42);ctx.lineTo(p[0]+26,p[1]-30);ctx.closePath();ctx.fill();ctx.strokeStyle='#2a1a0c';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(p[0]+28,p[1]-20);ctx.lineTo(p[0]+58,p[1]-30);ctx.stroke();[[-18,-2],[16,-12]].forEach(function(w){ctx.strokeStyle='#1a1008';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(p[0]+w[0],p[1]+w[1],8,11,-.25,0,7);ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p[0]+w[0],p[1]+w[1]-10);ctx.lineTo(p[0]+w[0],p[1]+w[1]+10);ctx.moveTo(p[0]+w[0]-7,p[1]+w[1]);ctx.lineTo(p[0]+w[0]+7,p[1]+w[1]);ctx.stroke()});ctx.restore()}
 var DR={barrel:barrel,crate:crate,wood:wood,cart:cart,house:house,wall:wall,gate:gate,tree:tree,tomb:tomb,post:post,fence:fence};
 window.townList=function(L){if(P.zone!='town')return;
  for(var i=0;i<O.length;i++){var o=O[i];if(Math.abs((o.x-P.x)-(o.y-P.y))*IX>W/2+300||Math.abs((o.x-P.x)+(o.y-P.y))*IY>H/2+300)continue;(function(o){var dd=o.t=='house'?o.x+o.y+(o.w+o.d)/2:o.x+o.y;L.push({d:dd,f:function(){try{DR[o.t](o)}catch(e){}}})})(o)}};
 /* 안개: 광장 바깥에 낮게 깔림 */
 var FG=[];for(var i=0;i<26;i++){var a=rnd()*6.283,r=700+rnd()*1000;FG.push({a:a,r:r,s:.6+rnd()*.8,v:(rnd()-.5)*.02})}
 var _dr=draw;draw=function(){var rr=_dr.apply(this,arguments);try{if(P.zone=='town'){ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);for(var i=0;i<FG.length;i++){var f=FG[i];f.a+=f.v*.016;var x=TC+Math.cos(f.a)*f.r,y=TC+Math.sin(f.a)*f.r,X=sx(x,y),Y=sy(x,y);if(X<-300||X>W+300||Y<-200||Y>H+200)continue;
   var g=ctx.createRadialGradient(X,Y,10,X,Y,220*f.s);g.addColorStop(0,window.SUNUP?'rgba(200,170,130,.07)':'rgba(70,62,84,.11)');g.addColorStop(1,'rgba(70,62,84,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,220*f.s,90*f.s,0,0,7);ctx.fill()}ctx.restore()}}catch(e){}return rr};
})();
