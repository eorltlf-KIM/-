/* ===== 마을 NPC — 사실풍 ===== */
(function(){
 window.NPCR_ON=true;
 function hg(c,x0,x1,a,b,d){var g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(1,d);return g}
 function vg(c,y0,y1,a,b){var g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}
 function shadow(c,r){var g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.ellipse(0,0,r,r*.34,0,0,7);c.fill()}
 function glow(c,x,y,r,col,a){var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
 function face(c,x,y,r,skin,dk){var g=c.createRadialGradient(x-r*.35,y-r*.3,r*.2,x,y,r*1.1);g.addColorStop(0,skin);g.addColorStop(1,dk);c.fillStyle=g;c.beginPath();c.ellipse(x,y,r*.86,r,0,0,7);c.fill()}
 var R={};
 /* 대장장이 보른 — 다부진 체격, 가죽 앞치마, 땋은 수염, 망치 */
 R.smith=function(X,Y,d,s,sw){var c=ctx,t=tt;sw=sw||0;c.save();c.translate(X,Y);shadow(c,20);c.scale(d*s,s);
  c.fillStyle='#14100c';c.fillRect(-8,-11,6,11);c.fillRect(2,-11,6,11);c.fillStyle='#2a1e14';c.fillRect(-9,-3,7,3);c.fillRect(2,-3,7,3);
  // 몸통
  c.fillStyle=hg(c,-15,15,'#5a4636','#3a2c22','#18120e');c.beginPath();c.moveTo(-14,-38);c.quadraticCurveTo(-17,-24,-12,-10);c.lineTo(12,-10);c.quadraticCurveTo(17,-24,14,-38);c.quadraticCurveTo(0,-42,-14,-38);c.fill();
  // 앞치마
  c.fillStyle=hg(c,-10,10,'#7a5634','#5a3e24','#2a1c10');c.beginPath();c.moveTo(-8,-34);c.lineTo(8,-34);c.lineTo(10,-6);c.quadraticCurveTo(0,-4,-10,-6);c.closePath();c.fill();
  c.strokeStyle='rgba(20,12,6,.6)';c.lineWidth=.8;c.beginPath();c.moveTo(-6,-24);c.lineTo(6,-24);c.stroke();c.fillStyle='#8a7050';c.fillRect(-1.5,-31,3,2);
  c.strokeStyle='#3a2a1a';c.lineWidth=1.2;c.beginPath();c.moveTo(-8,-34);c.lineTo(-5,-41);c.moveTo(8,-34);c.lineTo(5,-41);c.stroke();
  // 팔 (뒤)
  c.fillStyle=hg(c,-20,-12,'#b88a66','#8a6448','#5a3e2a');c.beginPath();c.ellipse(-15,-26,4.2,9,.15,0,7);c.fill();
  // 머리
  face(c,0,-46,7,'#c99a74','#6a4a32');c.fillStyle='rgba(255,220,180,.25)';c.beginPath();c.ellipse(-2,-51,3.5,2,0,0,7);c.fill();
  c.fillStyle='#0e0a08';c.fillRect(-3.6,-47.5,2,1.3);c.fillRect(1.6,-47.5,2,1.3);c.fillStyle='rgba(30,18,10,.8)';c.fillRect(-4.5,-49.6,3.5,1);c.fillRect(1.2,-49.6,3.5,1);
  // 수염 (땋음)
  c.fillStyle=hg(c,-7,7,'#8a7058','#6a5440','#3a2c20');c.beginPath();c.moveTo(-6.5,-44);c.quadraticCurveTo(-7,-36,-3,-31);c.lineTo(3,-31);c.quadraticCurveTo(7,-36,6.5,-44);c.quadraticCurveTo(0,-41,-6.5,-44);c.fill();
  c.fillStyle='#5a4634';for(var i=0;i<3;i++){c.beginPath();c.ellipse(0,-30+i*3.2,2,1.7,0,0,7);c.fill()}c.fillStyle='#a08040';c.fillRect(-1.6,-21.5,3.2,1.4);
  // 팔 (앞) + 망치
  c.save();c.translate(13,-34);c.rotate(-3.4+sw*3.03);c.fillStyle=hg(c,-4,4,'#c99a74','#9a7050','#5a3e2a');c.beginPath();c.ellipse(0,7,4.2,9,0,0,7);c.fill();
   c.fillStyle='#3a2a1a';c.fillRect(-1,12,2.2,16);c.fillStyle=hg(c,-5,5,'#9a9aa0','#5a5a62','#2a2a30');c.fillRect(-5,25,10,6);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(-5,25,10,1.2);c.restore();
  c.restore()};
 /* 도박상인 카인 — 챙 넓은 모자, 긴 코트, 얼굴 가린 스카프, 동전 튕기기 */
 R.gamble=function(X,Y,d,s){var c=ctx,t=tt;c.save();c.translate(X,Y);shadow(c,16);c.scale(d*s,s);
  var cf=(t*.7)%1,cy=cf<.45?Math.sin(cf/.45*Math.PI)*16:0;
  c.fillStyle='#0c0a10';c.fillRect(-5,-10,3.6,10);c.fillRect(1.4,-10,3.6,10);
  c.fillStyle=hg(c,-13,13,'#4a2a50','#2e1a34','#100812');c.beginPath();c.moveTo(-8,-42);c.quadraticCurveTo(-13,-20,-12,-4);c.lineTo(-2,-6);c.lineTo(-1,-26);c.lineTo(1,-26);c.lineTo(2,-6);c.lineTo(12,-4);c.quadraticCurveTo(13,-20,8,-42);c.closePath();c.fill();
  c.strokeStyle='rgba(200,160,80,.5)';c.lineWidth=.7;c.beginPath();c.moveTo(-1.6,-40);c.lineTo(-1.6,-27);c.stroke();
  c.fillStyle='#1a1018';c.beginPath();c.moveTo(-9,-23);c.quadraticCurveTo(0,-21,9,-23);c.lineTo(9,-20.5);c.quadraticCurveTo(0,-18.5,-9,-20.5);c.fill();c.fillStyle='#c9a040';c.fillRect(-1.5,-23,3,2.8);
  // 팔 + 동전
  c.fillStyle=hg(c,-4,4,'#3e2244','#2a1630','#100812');c.save();c.translate(9,-38);c.rotate(-.9);c.beginPath();c.ellipse(0,6,3.2,8,0,0,7);c.fill();c.restore();
  c.fillStyle='#c9a07a';c.beginPath();c.arc(15,-34,2,0,7);c.fill();
  var cx=15,cyy=-38-cy,w=Math.abs(Math.cos(t*14))*2.2+.4;c.fillStyle='#ffd560';c.beginPath();c.ellipse(cx,cyy,w,2.4,0,0,7);c.fill();glow(c,cx,cyy,5,'255,210,90',.5);
  // 머리, 스카프, 모자
  face(c,0,-47,6,'#c9a07a','#5a3e2a');c.fillStyle='#3a1a3e';c.beginPath();c.moveTo(-6,-46);c.quadraticCurveTo(0,-42,6,-46);c.lineTo(5.5,-40);c.quadraticCurveTo(0,-38,-5.5,-40);c.fill();
  c.fillStyle='rgba(255,200,120,.9)';c.fillRect(-3.2,-48.5,1.8,1);c.fillRect(1.4,-48.5,1.8,1);
  c.fillStyle=vg(c,-60,-50,'#2a1a2a','#0c060c');c.beginPath();c.ellipse(0,-51,13,3.2,0,0,7);c.fill();c.beginPath();c.moveTo(-6,-51);c.quadraticCurveTo(-6,-61,0,-61);c.quadraticCurveTo(6,-61,6,-51);c.fill();
  c.fillStyle='#6a2a6a';c.fillRect(-6,-54,12,1.6);c.restore()};
 /* 던전 안내인 가르 — 노병, 견갑, 붉은 휘장, 랜턴 창 */
 R.guide=function(X,Y,d,s){var c=ctx,t=tt;c.save();c.translate(X,Y);shadow(c,18);c.scale(d*s,s);
  var sw=Math.sin(t*1.6)*.06;
  c.fillStyle='#0e0c0c';c.fillRect(-6,-11,4.4,11);c.fillRect(1.6,-11,4.4,11);c.fillStyle='#3a3a40';c.fillRect(-6.5,-6,5.4,3);c.fillRect(1.1,-6,5.4,3);
  // 망토
  c.fillStyle=vg(c,-44,0,'#2a1a14','#0a0605');c.beginPath();c.moveTo(-11,-42);c.quadraticCurveTo(-17,-20,-15,-2);c.lineTo(15,-2);c.quadraticCurveTo(17,-20,11,-42);c.fill();
  // 갑옷 몸통
  c.fillStyle=hg(c,-11,11,'#5a5a62','#3a3a42','#16161a');c.beginPath();c.moveTo(-10,-40);c.quadraticCurveTo(-12,-26,-9,-14);c.lineTo(9,-14);c.quadraticCurveTo(12,-26,10,-40);c.fill();
  // 휘장
  c.fillStyle=hg(c,-6,6,'#8a2418','#5a140c','#2a0805');c.beginPath();c.moveTo(-6,-36);c.lineTo(6,-36);c.lineTo(6.5,-6);c.lineTo(0,-3);c.lineTo(-6.5,-6);c.closePath();c.fill();
  c.strokeStyle='rgba(220,170,80,.6)';c.lineWidth=.8;c.beginPath();c.moveTo(0,-30);c.lineTo(0,-16);c.moveTo(-3,-24);c.lineTo(3,-24);c.stroke();
  c.fillStyle='#2a1c12';c.fillRect(-10,-17,20,3);c.fillStyle='#8a7040';c.fillRect(-1.5,-17,3,3);
  // 견갑
  [-1,1].forEach(function(k){c.fillStyle=hg(c,k*6,k*16,'#7a7a84','#4a4a52','#1a1a1e');c.beginPath();c.ellipse(k*11,-39,7,4.6,k*.3,0,7);c.fill();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(k*11-1,-41,4,1.2,k*.3,0,7);c.fill()});
  // 머리 (두건 + 흉터)
  face(c,0,-48,6.2,'#b8906c','#5a3e2a');c.strokeStyle='rgba(90,30,20,.7)';c.lineWidth=.8;c.beginPath();c.moveTo(2,-52);c.lineTo(4,-45);c.stroke();
  c.fillStyle='#0e0a08';c.fillRect(-3.2,-49,1.8,1.2);c.fillRect(1.4,-49,1.8,1.2);c.fillStyle='#8a8478';c.beginPath();c.moveTo(-5,-45);c.quadraticCurveTo(0,-40,5,-45);c.quadraticCurveTo(0,-43,-5,-45);c.fill();
  c.fillStyle=vg(c,-58,-44,'#3a2418','#160c08');c.beginPath();c.moveTo(-7.5,-44);c.quadraticCurveTo(-9,-57,0,-58);c.quadraticCurveTo(9,-57,7.5,-44);c.lineTo(6,-46);c.quadraticCurveTo(5,-53,0,-53.5);c.quadraticCurveTo(-5,-53,-6,-46);c.closePath();c.fill();
  // 창 + 랜턴
  c.save();c.translate(-13,-30);c.rotate(sw);c.fillStyle='#2a1c10';c.fillRect(-1,-38,2.2,66);c.fillStyle=hg(c,-3,3,'#aaa','#666','#333');c.beginPath();c.moveTo(0,-48);c.lineTo(3,-38);c.lineTo(-3,-38);c.fill();
   c.strokeStyle='#4a3a2a';c.lineWidth=.8;c.beginPath();c.moveTo(0,-34);c.lineTo(-5,-28);c.stroke();var fl=.85+.15*Math.sin(t*9);glow(c,-5,-22,22,'255,170,70',.45*fl);c.fillStyle='#2a2018';c.fillRect(-8,-28,6,9);c.fillStyle='rgba(255,190,90,'+fl+')';c.fillRect(-7,-26.5,4,6);c.restore();
  c.fillStyle=hg(c,-4,4,'#5a5a62','#3a3a42','#16161a');c.beginPath();c.ellipse(-11,-30,3.4,7,.3,0,7);c.fill();
  c.restore()};
 /* 망각의 문지기 — 해골, 찢긴 수의, 영혼불 랜턴 */
 R.tomb=function(X,Y,d,s){var c=ctx,t=tt;c.save();c.translate(X,Y);shadow(c,16);c.scale(d*s,s);var fl=Math.sin(t*1.4)*1.2;c.translate(0,fl*.4);
  c.fillStyle=vg(c,-50,0,'#1c1a22','#050407');c.beginPath();c.moveTo(-9,-46);c.quadraticCurveTo(-14,-22,-13,-1);for(var i=0;i<7;i++)c.lineTo(-13+i*4.3+2,-(i%2?5:.5));c.quadraticCurveTo(14,-22,9,-46);c.closePath();c.fill();
  c.globalAlpha=.45;c.strokeStyle='#000';c.lineWidth=1.2;c.beginPath();c.moveTo(-3,-38);c.quadraticCurveTo(-4,-20,-5,-3);c.moveTo(3,-38);c.quadraticCurveTo(4,-20,5,-3);c.stroke();c.globalAlpha=1;
  // 두건 + 해골
  c.fillStyle=vg(c,-62,-40,'#24222c','#08070a');c.beginPath();c.moveTo(-9,-42);c.quadraticCurveTo(-11,-60,0,-62);c.quadraticCurveTo(11,-60,9,-42);c.quadraticCurveTo(0,-45,-9,-42);c.fill();
  c.fillStyle='#050406';c.beginPath();c.ellipse(0,-50,5.5,7,0,0,7);c.fill();
  c.fillStyle=vg(c,-56,-44,'#d8d0c0','#7a7468');c.beginPath();c.ellipse(0,-51,4.4,5.2,0,0,7);c.fill();c.fillRect(-2.6,-47,5.2,3);
  c.fillStyle='#08080a';c.beginPath();c.ellipse(-1.8,-52,1.3,1.6,0,0,7);c.ellipse(1.8,-52,1.3,1.6,0,0,7);c.fill();
  glow(c,-1.8,-52,3.5,'120,255,170',.8);glow(c,1.8,-52,3.5,'120,255,170',.8);
  c.strokeStyle='#3a3630';c.lineWidth=.5;for(var i=-2;i<=2;i++){c.beginPath();c.moveTo(i*1,-47);c.lineTo(i*1,-44.2);c.stroke()}
  // 뼈 손 + 랜턴
  c.strokeStyle='#bab2a2';c.lineWidth=1;c.beginPath();c.moveTo(9,-30);c.lineTo(13,-27);c.moveTo(13,-27);c.lineTo(14,-24);c.stroke();
  var lf=.8+.2*Math.sin(t*7);c.strokeStyle='#4a4a52';c.beginPath();c.moveTo(14,-24);c.lineTo(14,-20);c.stroke();glow(c,14,-15,20,'110,255,170',.42*lf);c.fillStyle='#1a1c1e';c.fillRect(11,-20,6,9);c.fillStyle='rgba(140,255,190,'+lf+')';c.fillRect(12,-18.5,4,6);
  c.fillStyle='#1a1820';c.beginPath();c.ellipse(10,-34,3.2,7,-.4,0,7);c.fill();
  c.restore()};
 /* 대마법사 아르카누스 — 두건, 긴 흰 수염, 은사 자수 로브, 오브 지팡이, 떠 있는 마법서 */
 R.arch=function(X,Y,d,s){var c=ctx,t=tt;c.save();c.translate(X,Y);shadow(c,20);c.scale(d*s,s);var fl=Math.sin(t*1.6)*1.5;
  c.fillStyle=vg(c,-50,0,'#1e1640','#08061a');c.beginPath();c.moveTo(-11,-44);c.quadraticCurveTo(-18,-20,-16,-1);c.quadraticCurveTo(0,2,16,-1);c.quadraticCurveTo(18,-20,11,-44);c.fill();
  c.fillStyle=hg(c,-12,12,'#3a2e70','#2a2058','#0e0a26');c.beginPath();c.moveTo(-9,-44);c.quadraticCurveTo(-13,-22,-13,-3);c.quadraticCurveTo(0,0,13,-3);c.quadraticCurveTo(13,-22,9,-44);c.fill();
  c.strokeStyle='rgba(200,205,230,.7)';c.lineWidth=.9;c.beginPath();c.moveTo(-2,-40);c.lineTo(-3,-3);c.moveTo(2,-40);c.lineTo(3,-3);c.stroke();
  c.save();c.strokeStyle='rgba(180,150,255,'+(.5+.2*Math.sin(t*2))+')';c.shadowColor='#b48cff';c.shadowBlur=5;c.lineWidth=.7;for(var i=0;i<4;i++){c.beginPath();c.arc(0,-10-i*7,1.6,0,6.28);c.stroke()}c.restore();
  c.fillStyle='#16102e';c.beginPath();c.moveTo(-10,-24);c.quadraticCurveTo(0,-22,10,-24);c.lineTo(10,-21);c.quadraticCurveTo(0,-19,-10,-21);c.fill();c.fillStyle='#c9c9d9';c.beginPath();c.arc(0,-22.5,1.7,0,7);c.fill();
  // 수염 + 얼굴 + 두건
  face(c,0,-49,6,'#d9c0a0','#6a5040');c.fillStyle='rgba(170,220,255,.9)';c.fillRect(-3.2,-50.5,1.8,1);c.fillRect(1.4,-50.5,1.8,1);
  c.fillStyle=hg(c,-6,6,'#f2efe6','#d0ccc0','#8a867a');c.beginPath();c.moveTo(-5.5,-47);c.quadraticCurveTo(-6,-36,-1,-26);c.lineTo(1,-26);c.quadraticCurveTo(6,-36,5.5,-47);c.quadraticCurveTo(0,-44,-5.5,-47);c.fill();
  c.fillStyle=vg(c,-62,-44,'#3a2e70','#140e30');c.beginPath();c.moveTo(-9,-43);c.quadraticCurveTo(-11,-61,0,-63);c.quadraticCurveTo(11,-61,9,-43);c.lineTo(7,-46);c.quadraticCurveTo(6,-55,0,-56);c.quadraticCurveTo(-6,-55,-7,-46);c.closePath();c.fill();
  c.strokeStyle='rgba(200,205,230,.6)';c.lineWidth=.8;c.beginPath();c.moveTo(-7,-46);c.quadraticCurveTo(-6,-55,0,-56);c.quadraticCurveTo(6,-55,7,-46);c.stroke();
  // 지팡이 + 오브
  c.fillStyle='#2a1c14';c.fillRect(14,-62,2.2,62);c.strokeStyle='#8a8aa0';c.lineWidth=1;c.beginPath();c.moveTo(15,-62);c.quadraticCurveTo(10,-70,15,-74);c.quadraticCurveTo(20,-70,15,-62);c.stroke();
  var op=.8+.2*Math.sin(t*3);glow(c,15,-68,16,'170,130,255',.55*op);c.fillStyle='rgba(230,210,255,'+op+')';c.beginPath();c.arc(15,-68,2.6,0,7);c.fill();
  c.fillStyle=hg(c,-4,4,'#3a2e70','#2a2058','#0e0a26');c.beginPath();c.ellipse(11,-36,3.6,8,-.2,0,7);c.fill();c.fillStyle='#d9c0a0';c.beginPath();c.arc(14,-30,1.8,0,7);c.fill();
  // 떠 있는 마법서
  c.save();c.translate(-17,-40+fl);c.rotate(-.15);glow(c,0,0,12,'170,130,255',.35);c.fillStyle='#3a1a14';c.fillRect(-6,-4,12,8);c.fillStyle='#e8dcc0';c.fillRect(-5.4,-3.4,5,6.8);c.fillRect(.4,-3.4,5,6.8);
   c.strokeStyle='rgba(120,90,200,.7)';c.lineWidth=.5;for(var i=0;i<3;i++){c.beginPath();c.moveTo(-4.6,-2+i*2);c.lineTo(-1.2,-2+i*2);c.moveTo(1.2,-2+i*2);c.lineTo(4.6,-2+i*2);c.stroke()}c.restore();
  c.restore()};
 /* 마을 사람들 (생존자·경비병·주민) — 같은 사실풍 */
 R.survivor=function(X,Y,d,s,o){var c=ctx,t=tt,sd=o.seed||0,br=Math.sin(t*1.1+sd)*.45,nod=Math.max(0,Math.sin(t*.35+sd*2)-.85)*6;c.save();c.translate(X,Y);shadow(c,18);c.scale(d*s,s);
  var C1=o.col||'#4a3a2c',C2=o.col2||'#2a2016',SK=o.skin||'#c9a07a';
  /* 바닥에 깐 낡은 천 */
  c.fillStyle='rgba(60,46,32,.75)';c.beginPath();c.ellipse(-1,-.5,15,4,0,0,7);c.fill();c.strokeStyle='rgba(20,14,8,.5)';c.lineWidth=.7;c.beginPath();c.moveTo(-12,1);c.lineTo(-9,-2);c.moveTo(9,1);c.lineTo(12,-1.5);c.stroke();
  /* 뒤쪽 다리(무릎 세움) */
  c.fillStyle=hg(c,0,12,'#2e261e','#221a14','#120e0a');c.beginPath();c.moveTo(-3,-4);c.lineTo(5,-13);c.lineTo(8.5,-12);c.lineTo(10,-2);c.lineTo(7,-1.5);c.lineTo(6,-9);c.lineTo(0,-2);c.closePath();c.fill();
  /* 굽은 등 + 담요 */
  c.fillStyle=hg(c,-13,9,C1,C2,'#0e0a06');c.beginPath();c.moveTo(-11,-1);c.quadraticCurveTo(-14,-12,-9,-20+br);c.quadraticCurveTo(-4,-26+br,3,-24+br);c.quadraticCurveTo(8,-20+br,7,-14);c.quadraticCurveTo(4,-6,2,-1);c.closePath();c.fill();
  c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=.8;c.beginPath();c.moveTo(-9,-3);c.quadraticCurveTo(-10,-12,-6,-19+br);c.moveTo(-4,-2);c.quadraticCurveTo(-5,-11,-1,-18+br);c.stroke();
  c.strokeStyle='rgba(190,150,100,.28)';c.lineWidth=1;c.beginPath();c.moveTo(-10.5,-2);c.quadraticCurveTo(-4,0,2,-1.5);c.stroke();
  /* 앞쪽 다리 */
  c.fillStyle=hg(c,0,13,'#3a3026','#2a2018','#140e0a');c.beginPath();c.moveTo(-1,-3);c.lineTo(6,-11.5);c.lineTo(9.5,-10.5);c.lineTo(12,-1.5);c.lineTo(8.6,-.8);c.lineTo(7,-7.5);c.lineTo(2,-1);c.closePath();c.fill();c.fillStyle='#120c08';c.beginPath();c.ellipse(11,-1,3.2,1.6,0,0,7);c.fill();
  /* 무릎 위에 걸친 팔과 늘어진 손 */
  c.fillStyle=hg(c,-2,10,C1,C2,'#0e0a06');c.beginPath();c.moveTo(1,-19+br);c.quadraticCurveTo(6,-16,9,-12.5);c.lineTo(10,-10);c.quadraticCurveTo(5,-12,0,-15+br);c.closePath();c.fill();
  c.fillStyle=SK;c.beginPath();c.ellipse(11,-9,1.8,2.4,.4,0,7);c.fill();c.fillStyle='rgba(255,150,70,.35)';c.beginPath();c.ellipse(11.4,-9,1.1,1.8,.4,0,7);c.fill();
  /* 푹 숙인 두건 머리 */
  var hx=3.5,hy=-24+br+nod*.4;c.fillStyle=C2;c.beginPath();c.ellipse(hx,hy,5.6,5,.5,0,7);c.fill();
  c.fillStyle=hg(c,hx,hx+6,'#0a0705','#1a120c','#2a1c12');c.beginPath();c.ellipse(hx+2.6,hy+2.6,2.8,3,.6,0,7);c.fill();
  c.fillStyle=SK;c.beginPath();c.ellipse(hx+4.2,hy+3.6,1.4,1.6,.4,0,7);c.fill();c.fillStyle='rgba(255,140,60,.45)';c.beginPath();c.ellipse(hx+4.6,hy+3.8,.9,1.2,.4,0,7);c.fill();
  c.strokeStyle='rgba(200,150,100,.25)';c.lineWidth=.8;c.beginPath();c.arc(hx,hy,5.2,-1.6,.3);c.stroke();
  /* 불빛 받는 앞면 */
  c.save();c.globalCompositeOperation='lighter';var g=c.createRadialGradient(12,-10,1,12,-10,16);g.addColorStop(0,'rgba(255,140,60,.16)');g.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=g;c.beginPath();c.arc(12,-10,16,0,7);c.fill();c.restore();
  c.restore()};
 R.watch=function(X,Y,d,s,o){var c=ctx,t=tt,ph=o.ph||0,mv=o.mv?1:0,sw=Math.sin(ph)*mv,bob=Math.abs(Math.cos(ph))*mv*1.2;c.save();c.translate(X,Y);shadow(c,18);c.scale(d*s,s);c.translate(0,-bob);
  /* 망토(뒤) */
  c.fillStyle=vg(c,-44,0,'#2a2430','#100c14');c.beginPath();c.moveTo(-9,-42);c.quadraticCurveTo(-15,-22,-13-sw*2,-10);c.lineTo(12-sw*2,-10);c.quadraticCurveTo(14,-24,9,-42);c.fill();
  /* 다리·장화 */
  [[-3.5,1],[3.5,-1]].forEach(function(q){var a=sw*.6*q[1],lift=Math.max(0,-Math.sin(ph)*q[1])*mv;c.save();c.translate(q[0],-15);c.rotate(a);c.fillStyle='#2a2420';c.fillRect(-2.6,0,5.2,8);c.translate(0,8);c.rotate(lift*.7);c.fillRect(-2.4,0,4.8,5);c.fillStyle='#14100c';c.fillRect(-2.8,3.5,7,4.5);c.restore()});
  /* 사슬 갑옷 + 덧옷 */
  c.fillStyle=hg(c,-11,11,'#8a8a94','#5a5a64','#2a2a32');c.beginPath();c.moveTo(-10,-40);c.quadraticCurveTo(-12,-26,-9,-13);c.lineTo(9,-13);c.quadraticCurveTo(12,-26,10,-40);c.quadraticCurveTo(0,-43,-10,-40);c.fill();
  c.strokeStyle='rgba(30,30,36,.35)';c.lineWidth=.6;for(var i=0;i<6;i++){c.beginPath();c.moveTo(-9,-38+i*4.4);c.lineTo(9,-38+i*4.4);c.stroke()}
  c.fillStyle=hg(c,-7,7,o.tab||'#3a2a4a','#2a1e38','#140e1c');c.beginPath();c.moveTo(-6.5,-38);c.lineTo(6.5,-38);c.lineTo(7.5,-9);c.lineTo(0,-6);c.lineTo(-7.5,-9);c.closePath();c.fill();
  c.fillStyle='#c9a44a';c.beginPath();c.moveTo(0,-31);c.lineTo(2.6,-26);c.lineTo(0,-21);c.lineTo(-2.6,-26);c.closePath();c.fill();
  c.fillStyle='#4a3420';c.fillRect(-9,-19,18,2.6);c.fillStyle='#a08040';c.fillRect(-1.5,-19.2,3,3);
  /* 어깨받이 */
  c.fillStyle=hg(c,-13,-5,'#9a9aa4','#6a6a74','#3a3a42');c.beginPath();c.ellipse(-10,-38,4.8,3.4,-.3,0,7);c.fill();c.fillStyle=hg(c,5,13,'#9a9aa4','#6a6a74','#3a3a42');c.beginPath();c.ellipse(10,-38,4.8,3.4,.3,0,7);c.fill();
  /* 뒤팔 */
  c.save();c.translate(-10,-36);c.rotate(.15+sw*.35);c.fillStyle=hg(c,-3,3,'#6a6a74','#4a4a54','#2a2a32');c.beginPath();c.ellipse(0,7,3.2,8,0,0,7);c.fill();c.fillStyle='#3a2a1a';c.beginPath();c.arc(0,15,2.6,0,7);c.fill();
   if(o.item=='spear'){c.fillStyle='#3a2a1a';c.fillRect(-1,-34,2,58);c.fillStyle=hg(c,-3,3,'#c8c8d0','#8a8a94','#4a4a54');c.beginPath();c.moveTo(0,-44);c.lineTo(3,-34);c.lineTo(-3,-34);c.closePath();c.fill()}c.restore();
  /* 머리·투구 */
  face(c,1,-47,5.6,o.skin||'#c4987a','#5a3a28');c.fillStyle='#0e0a08';c.fillRect(2.4,-48,1.6,1.2);c.fillStyle='rgba(40,26,16,.7)';c.beginPath();c.ellipse(1.5,-43.5,3.6,1.8,0,0,Math.PI);c.fill();
  c.fillStyle=hg(c,-8,8,'#a8a8b2','#6a6a74','#34343c');c.beginPath();c.arc(1,-49.5,6.6,Math.PI,0);c.fill();c.beginPath();c.ellipse(1,-49.5,9,2.2,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(-1.5,-53,2.6,1.2,-.3,0,7);c.fill();c.fillStyle='#6a6a74';c.fillRect(.2,-49.5,1.6,5.4);
  /* 앞팔 + 등불 */
  c.save();c.translate(10,-36);c.rotate(-.35-sw*.35);c.fillStyle=hg(c,-3,3,'#8a8a94','#5a5a64','#2a2a32');c.beginPath();c.ellipse(0,7,3.2,8,0,0,7);c.fill();c.fillStyle='#3a2a1a';c.beginPath();c.arc(0,15,2.6,0,7);c.fill();
   if(o.item=='lantern'){c.rotate(.35+sw*.35);var f=.8+.2*Math.sin(t*11+(o.seed||0)),lx=4,ly=14;c.strokeStyle='#2a2018';c.lineWidth=1;c.beginPath();c.moveTo(lx-3,ly);c.lineTo(lx,ly+4);c.stroke();glow(c,lx,ly+11,24*f,'255,180,90',.5);c.fillStyle='#2a2018';c.fillRect(lx-4.5,ly+4,9,2);c.fillRect(lx-4.5,ly+16,9,2);c.fillStyle='rgba(255,'+Math.round(200*f)+',110,.95)';c.fillRect(lx-3.5,ly+6,7,10);c.strokeStyle='#2a2018';c.lineWidth=1;c.strokeRect(lx-3.5,ly+6,7,10);c.fillStyle='#fff6d0';c.fillRect(lx-1,ly+8.5,2,5)}c.restore();
  c.restore()};
 R.folk=function(X,Y,d,s,o){var c=ctx,t=tt,ph=o.ph||0,mv=o.mv?1:0,sw=Math.sin(ph)*mv,bob=Math.abs(Math.cos(ph))*mv*1.1,br=Math.sin(t*1.7+(o.seed||0))*.4;c.save();c.translate(X,Y);shadow(c,14);c.scale(d*s,s);c.translate(0,-bob);
  [[-3,1],[3,-1]].forEach(function(q){var lift=Math.max(0,-Math.sin(ph)*q[1])*mv;c.save();c.translate(q[0],-14);c.rotate(sw*.6*q[1]);c.fillStyle=o.leg||'#2a2018';c.fillRect(-2.2,0,4.4,7.5);c.translate(0,7.5);c.rotate(lift*.7);c.fillRect(-2.1,0,4.2,4.5);c.fillStyle='#14100c';c.fillRect(-2.5,3,6,4);c.restore()});
  var dress=o.dress;c.fillStyle=hg(c,-11,11,o.col||'#6a4a30',o.col2||'#4a3420','#1e140c');c.beginPath();if(dress){c.moveTo(-8,-38);c.quadraticCurveTo(-12,-18,-12-sw,-6);c.lineTo(12-sw,-6);c.quadraticCurveTo(12,-18,8,-38)}else{c.moveTo(-9,-38);c.quadraticCurveTo(-11,-24,-9,-12);c.lineTo(9,-12);c.quadraticCurveTo(11,-24,9,-38)}c.quadraticCurveTo(0,-41+br,-9,-38);c.fill();
  c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=.8;c.beginPath();c.moveTo(-3,-34);c.lineTo(-4,-12);c.moveTo(3,-34);c.lineTo(4,-12);c.stroke();
  if(o.apron){c.fillStyle='rgba(220,210,190,.85)';c.beginPath();c.moveTo(-6,-26);c.lineTo(6,-26);c.lineTo(7,-9);c.lineTo(-7,-9);c.closePath();c.fill()}
  c.fillStyle='#3a2818';c.fillRect(-8.5,-24,17,2.2);
  /* 뒤팔 */
  c.save();c.translate(-8,-35);c.rotate(.12+sw*.4);c.fillStyle=hg(c,-3,3,o.col||'#6a4a30',o.col2||'#4a3420','#1e140c');c.beginPath();c.ellipse(0,6.5,2.8,7.5,0,0,7);c.fill();c.fillStyle=o.skin;c.beginPath();c.arc(0,14,2.2,0,7);c.fill();c.restore();
  /* 머리 */
  face(c,1,-44+br,5.4,o.skin||'#d0a880','#6a4a30');c.fillStyle='#0e0a08';c.fillRect(2.5,-45+br,1.5,1.2);c.fillStyle='rgba(120,40,30,.35)';c.beginPath();c.arc(3.5,-42+br,1.2,0,7);c.fill();
  c.fillStyle=o.hair||'#3a2418';c.beginPath();c.moveTo(-5,-41+br);c.quadraticCurveTo(-6,-51+br,1,-51+br);c.quadraticCurveTo(7,-51+br,6.5,-45+br);c.quadraticCurveTo(3,-48+br,-1,-47+br);c.quadraticCurveTo(-3,-44+br,-3.5,-40+br);c.closePath();c.fill();if(o.long){c.beginPath();c.moveTo(-5,-44+br);c.quadraticCurveTo(-8,-36,-5,-31);c.lineTo(-2,-33);c.quadraticCurveTo(-4,-38,-2.5,-44+br);c.fill()}
  if(o.scarf){c.fillStyle=o.scarf;c.beginPath();c.moveTo(-6,-46+br);c.quadraticCurveTo(1,-56+br,7,-46+br);c.lineTo(6,-44+br);c.quadraticCurveTo(1,-51+br,-5,-44+br);c.fill()}
  /* 앞팔 + 소지품 */
  var it=o.item;c.save();c.translate(8,-35);c.rotate(it=='lute'?-1.1:-.15-sw*.4);c.fillStyle=hg(c,-3,3,o.col||'#6a4a30',o.col2||'#4a3420','#1e140c');c.beginPath();c.ellipse(0,6.5,2.8,7.5,0,0,7);c.fill();c.fillStyle=o.skin;c.beginPath();c.arc(0,14,2.2,0,7);c.fill();c.restore();
  if(it=='bucket'){c.save();c.translate(10,-19);c.fillStyle=hg(c,-5,5,'#6a4a2a','#4a3420','#2a1c10');c.beginPath();c.moveTo(-5,0);c.lineTo(5,0);c.lineTo(4,9);c.lineTo(-4,9);c.closePath();c.fill();c.strokeStyle='#8a8a94';c.lineWidth=.8;c.beginPath();c.moveTo(-5,2.5);c.lineTo(5,2.5);c.moveTo(-4.5,7);c.lineTo(4.5,7);c.stroke();c.strokeStyle='#3a2a1a';c.lineWidth=1;c.beginPath();c.arc(0,0,5,Math.PI,0);c.stroke();c.fillStyle='rgba(120,160,200,.5)';c.beginPath();c.ellipse(0,.5,4.2,1.2,0,0,7);c.fill();c.restore()}
  if(it=='basket'){c.save();c.translate(11,-21);c.fillStyle=hg(c,-6,6,'#9a7a44','#7a5a30','#4a3418');c.beginPath();c.moveTo(-6,0);c.lineTo(6,0);c.lineTo(4.5,6);c.lineTo(-4.5,6);c.closePath();c.fill();c.strokeStyle='rgba(60,40,20,.6)';c.lineWidth=.6;for(var i=-4;i<=4;i+=2.5){c.beginPath();c.moveTo(i,0);c.lineTo(i*.75,6);c.stroke()}c.fillStyle='#b83a2a';c.beginPath();c.arc(-2,-.8,2,0,7);c.fill();c.fillStyle='#d8a040';c.beginPath();c.arc(1.8,-1,2,0,7);c.fill();c.fillStyle='#6a8a3a';c.beginPath();c.arc(.2,-2.4,1.6,0,7);c.fill();c.restore()}
  if(it=='lute'){c.save();c.translate(2,-24);c.rotate(-.6);c.fillStyle=hg(c,-6,6,'#b07840','#8a5a2a','#4a2a12');c.beginPath();c.ellipse(0,0,5.5,7.5,0,0,7);c.fill();c.fillStyle='#2a1408';c.beginPath();c.arc(0,-1,1.6,0,7);c.fill();c.fillStyle='#5a3418';c.fillRect(-1,-20,2,13);c.fillRect(-2,-22,4,3);c.strokeStyle='rgba(230,220,190,.6)';c.lineWidth=.3;c.beginPath();c.moveTo(-.5,-20);c.lineTo(-.5,4);c.moveTo(.5,-20);c.lineTo(.5,4);c.stroke();c.restore();if(Math.random()<.02)sparks.push({x:0,y:0,vx:0,vy:0,life:0,t:1})}
  c.restore()};
 window.NPCR=R;
 var _dn=drawNpc;drawNpc=function(n){window.__npc=n;try{return _dn.apply(this,arguments)}finally{window.__npc=null}};
 var _fg=fig;fig=function(X,Y,s,o){var n=window.__npc;if(n&&window.NPCR_ON&&o&&o.col===n.col&&R[n.id]){R[n.id](X,Y,o.d||1,s||1);return}return _fg.apply(this,arguments)};
 var _da=drawArch;drawArch=function(X,Y,d){if(!window.NPCR_ON)return _da.apply(this,arguments);
  ctx.save();ctx.translate(X,Y);ctx.scale(1,.5);ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(0,0,0,0,0,60);g.addColorStop(0,'rgba(150,110,255,.28)');g.addColorStop(1,'rgba(150,110,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,60,0,7);ctx.fill();
  ctx.strokeStyle='rgba(180,150,255,.55)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,44,0,7);ctx.stroke();ctx.beginPath();ctx.arc(0,0,36,0,7);ctx.stroke();
  for(var i=0;i<8;i++){var a=i/8*6.283+tt*.3;ctx.fillStyle='rgba(200,180,255,.7)';ctx.fillRect(Math.cos(a)*40-1.5,Math.sin(a)*40-1.5,3,3)}ctx.restore();
  R.arch(X,Y,d,1.15);try{LTS.push([X,Y-50,170,'#b48cff'])}catch(_){}};
})();
function drawJobMageR(X,Y,d,job,o){o=o||{};var c=ctx,t=tt,fl=Math.sin(t*1.6)*1.5,fla=o.fl;
 var J={
  white:{rgb:'255,220,140',rune:'ᛟᛉᛊᛏᛞᛜ',star:4,c2:'rgba(255,240,190,.7)',cape:'#9ab8d8',capeE:'#e8f0ff',r1:'#fffaf0',r2:'#c8bca0',stripe:'#e8c060',sh:'#f4ead2',arm:'#e8dcc0',skin:'#f0d4b4',hood:null,eye:'#5a8ad8',orb:'255,230,140',orbC:'#fff4c0',gem:'#ffe08a'},
  black:{rgb:'190,90,255',rune:'ᛗᚻᛝᚾᛇᛋ',star:5,c2:'rgba(230,120,255,.7)',cape:'#140818',capeE:'#7a2aa0',r1:'#2e1440',r2:'#0a0410',stripe:'#b04aff',sh:'#3a1a52',arm:'#24102e',skin:'#c8b0c8',hood:'#1a0a24',eye:'#e070ff',orb:'170,60,255',orbC:'#1a0428',gem:'#c06aff'},
  summon:{rgb:'100,230,150',rune:'ᛚᛞᚱᛉᛟᚦ',star:6,c2:'rgba(140,255,180,.6)',cape:'#0e1a14',capeE:'#3a6a4a',r1:'#22402e',r2:'#0a1810',stripe:'#d8d0b8',sh:'#2e4a38',arm:'#1a3024',skin:'#c8c0a8',hood:'#14261c',eye:'#6fffa0',orb:'90,255,140',orbC:'#c8ffd8',gem:'#6fdc9a'}}[job];
 if(!J)return;var W=function(c0){return fla?'#ffffff':c0};
 if(!o.noCircle)jobCircle(X,Y,J.rgb,J.rune,J.star,J.c2);
 if(!(window.GND_ON&&window.__plDraw)){c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(X,Y,13,5,0,0,7);c.fill();}
 var K=o.k||.74;c.save();c.translate(X,Y-(window.GND_ON?0:6*K-fl*K));c.scale(d*K,K);c.lineJoin='round';c.lineCap='round';
 var cw=Math.sin(t*2)*3;
 var HG=function(x0,x1,a,b,e){var g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,W(a));g.addColorStop(.42,W(b));g.addColorStop(1,W(e));return g},VG=function(y0,y1,a,b){var g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,W(a));g.addColorStop(1,W(b));return g};
 var FOLD=function(xs,y0,y1,a){c.save();c.globalAlpha=a||.5;xs.forEach(function(q){var g=c.createLinearGradient(q[0]-3,0,q[0]+3,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.moveTo(q[0]-1,y0);c.quadraticCurveTo(q[0]+q[1]*5,(y0+y1)/2,q[0]+q[1]*8,y1);c.lineTo(q[0]+q[1]*8+4,y1);c.quadraticCurveTo(q[0]+3+q[1]*5,(y0+y1)/2,q[0]+1,y0);c.fill()});c.restore()};
 var RIM=function(col){c.strokeStyle=W(col);c.lineWidth=.9;c.beginPath();c.moveTo(-10,-55);c.quadraticCurveTo(-13,-28,-15.5,0);c.stroke()};
/* cape */
 var wv=Math.sin(t*2.2),wv2=Math.sin(t*2.2+1.3);
 if(job=='black'){c.fillStyle=VG(-60,6,'#1a0e22','#020103');c.beginPath();c.moveTo(-11,-58);c.quadraticCurveTo(-26,-30,-22+cw,4);
   for(var i=0;i<9;i++){var x=-22+cw+i*5.2;c.lineTo(x+2.6,(i%2?9+Math.sin(t*3+i)*2:0))}c.lineTo(22-cw,4);c.quadraticCurveTo(26,-30,11,-58);c.closePath();c.fill();
   c.globalAlpha=.55;c.fillStyle='#000';for(var i=0;i<3;i++){c.save();c.translate(-14+i*12,2);c.rotate(Math.sin(t*2+i)*.15);c.fillRect(-1.5,0,3,7+i%2*3);c.restore()}c.globalAlpha=1}
 else if(job=='summon'){c.fillStyle=VG(-60,6,'#1e2a22','#030504');c.beginPath();c.moveTo(-12,-57);c.quadraticCurveTo(-28,-30,-24+cw,3);for(var i=0;i<8;i++){c.lineTo(-24+cw+i*6+3,(i%2?6:0)+Math.sin(i*2.3)*2.5)}c.lineTo(24-cw,3);c.quadraticCurveTo(28,-30,12,-57);c.closePath();c.fill();
   c.strokeStyle='rgba(150,140,110,.35)';c.lineWidth=.6;c.setLineDash([1.4,1.4]);c.beginPath();c.moveTo(-18,-30);c.lineTo(-14,-12);c.moveTo(16,-36);c.lineTo(19,-20);c.stroke();c.setLineDash([])}
 else{var V=window.WHV||'A';
   if(V=='A'){c.fillStyle=VG(-60,6,'#4a5468','#0c1018');c.beginPath();c.moveTo(-12,-57);c.quadraticCurveTo(-26,-32,-21+cw,-2);c.quadraticCurveTo(0,2,21-cw,-2);c.quadraticCurveTo(26,-32,12,-57);c.closePath();c.fill();c.strokeStyle=W('rgba(200,165,90,.7)');c.lineWidth=.9;c.beginPath();c.moveTo(-21+cw,-2);c.quadraticCurveTo(0,2,21-cw,-2);c.stroke()}
   else if(V=='B'){c.fillStyle=VG(-60,6,'#cfc6b0','#2e2a22');c.beginPath();c.moveTo(-12,-57);c.quadraticCurveTo(-29,-30,-25+cw,5);c.quadraticCurveTo(0,10,25-cw,5);c.quadraticCurveTo(29,-30,12,-57);c.closePath();c.fill();c.strokeStyle=W('rgba(255,240,200,.35)');c.lineWidth=.8;c.beginPath();c.moveTo(-12,-57);c.quadraticCurveTo(-29,-30,-25+cw,5);c.stroke()}
   else{c.fillStyle=VG(-60,6,'#e2dac6','#3a3428');c.beginPath();c.moveTo(-12,-57);c.quadraticCurveTo(-28,-30,-24+cw,3);for(var i=0;i<8;i++){var x=-24+cw+i*6;c.quadraticCurveTo(x+3,7,x+6,3)}c.quadraticCurveTo(28,-30,12,-57);c.closePath();c.fill();
    c.strokeStyle='rgba(120,110,90,.45)';c.lineWidth=.6;for(var i=0;i<7;i++){var x=-21+cw+i*6.5;c.beginPath();c.moveTo(x,-6);c.quadraticCurveTo(x+1,-1,x+2,3);c.stroke()}}}
  FOLD([[-17,-.7],[16,.7]],-44,3,.45);
 /* robe */
 if(job=='black'){c.fillStyle=HG(-16,16,'#2a1634','#140a1a','#030104');c.beginPath();c.moveTo(-9,-56);c.quadraticCurveTo(-12,-30,-15,1);for(var i=0;i<7;i++)c.lineTo(-15+i*5+2.5,(i%2?4:0));c.quadraticCurveTo(12,-30,9,-56);c.closePath();c.fill();
   FOLD([[-7,-.5],[-1,.1],[6,.5]],-44,2,.55);RIM('rgba(190,130,255,.28)');
   c.strokeStyle=W('#1a1014');c.lineWidth=1.6;c.beginPath();c.moveTo(-9,-50);c.lineTo(9,-36);c.stroke();c.strokeStyle=W('#6a6a72');c.lineWidth=.6;c.setLineDash([1.6,1]);c.beginPath();c.moveTo(-9,-50);c.lineTo(9,-36);c.stroke();c.setLineDash([]);
   if(!fla){var pq=.45+.25*Math.sin(t*2.5);c.save();c.shadowColor='#b060ff';c.shadowBlur=7;c.strokeStyle='rgba(200,120,255,'+pq+')';c.lineWidth=.8;c.beginPath();c.arc(0,-42,3.2,0,6.283);c.moveTo(0,-46.5);c.lineTo(0,-37.5);c.moveTo(-3.6,-42);c.lineTo(3.6,-42);c.stroke();c.restore();
    c.save();c.globalCompositeOperation='lighter';for(var i=0;i<4;i++){var k=(t*.5+i/4)%1;c.fillStyle='rgba(120,60,170,'+.25*(1-k)+')';c.beginPath();c.arc(-10+i*7+Math.sin(t+i)*2,1-k*10,3+k*4,0,7);c.fill()}c.restore()}}
 else if(job=='summon'){c.fillStyle=HG(-17,17,'#2e3e32','#18241c','#040806');c.beginPath();c.moveTo(-10,-56);c.quadraticCurveTo(-14,-30,-17,1);for(var i=0;i<6;i++)c.lineTo(-17+i*6.8+3.4,(i%2?3:-1));c.quadraticCurveTo(14,-30,10,-56);c.closePath();c.fill();
   FOLD([[-8,-.5],[0,.2],[7,.5]],-44,1,.5);RIM('rgba(160,240,190,.22)');
   c.fillStyle='rgba(60,52,40,.55)';c.fillRect(4,-20,6,7);c.strokeStyle='rgba(170,160,130,.5)';c.lineWidth=.5;c.setLineDash([1,1]);c.strokeRect(4,-20,6,7);c.setLineDash([]);
   c.strokeStyle=W('#cfc6aa');c.lineWidth=1.2;for(var i=0;i<4;i++){var yy=-50+i*5;c.beginPath();c.moveTo(-6+i*.5,yy);c.quadraticCurveTo(0,yy+2.6,6-i*.5,yy);c.stroke()}c.lineWidth=1.4;c.beginPath();c.moveTo(0,-52);c.lineTo(0,-31);c.stroke();
   if(!fla){c.save();c.globalCompositeOperation='lighter';for(var i=0;i<5;i++){var k=(t*.35+i/5)%1;c.fillStyle='rgba(90,220,140,'+.18*(1-k)+')';c.beginPath();c.arc(-14+i*7,0-k*6,4+k*5,0,7);c.fill()}c.restore()}}
 else{var V=window.WHV||'A';
   c.fillStyle=HG(-16,16,'#e2dac6','#a8a08a','#4a4436');c.beginPath();c.moveTo(-9,-56);c.quadraticCurveTo(-12,-30,-15,1);c.quadraticCurveTo(0,4,15,1);c.quadraticCurveTo(12,-30,9,-56);c.closePath();c.fill();
   FOLD([[-7,-.5],[0,.15],[7,.5]],-42,2,.42);RIM('rgba(255,245,215,.55)');
   if(V=='A'){c.fillStyle=VG(-30,2,'#f2ecdc','#b8ae96');c.beginPath();c.moveTo(-5.5,-30);c.lineTo(5.5,-30);c.lineTo(6.5,1);c.lineTo(0,3.5);c.lineTo(-6.5,1);c.closePath();c.fill();c.strokeStyle=W('#b8923a');c.lineWidth=.8;c.stroke();
    if(!fla){c.save();c.strokeStyle='rgba(210,170,80,.9)';c.lineWidth=.7;c.beginPath();c.arc(0,-15,2.4,0,6.283);for(var i=0;i<8;i++){var a=i*.785;c.moveTo(Math.cos(a)*3.2,-15+Math.sin(a)*3.2);c.lineTo(Math.cos(a)*4.8,-15+Math.sin(a)*4.8)}c.stroke();c.restore()}
    c.fillStyle=HG(-10,10,'#d8dce4','#8a909c','#2a2e36');c.beginPath();c.moveTo(-9,-55);c.quadraticCurveTo(0,-57,9,-55);c.lineTo(8.5,-36);c.quadraticCurveTo(0,-31,-8.5,-36);c.closePath();c.fill();
    c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(-6,-53);c.quadraticCurveTo(-7,-44,-5,-38);c.lineTo(-3.6,-38.6);c.quadraticCurveTo(-5,-45,-4.2,-53);c.fill();c.strokeStyle='rgba(30,30,36,.6)';c.lineWidth=.5;c.beginPath();c.moveTo(0,-56);c.lineTo(0,-32.5);c.stroke()}
   else if(V=='B'){c.strokeStyle=W('#c9a040');c.lineWidth=.9;c.beginPath();c.moveTo(-13,-12);c.quadraticCurveTo(0,-9.5,13,-12);c.moveTo(-14.5,-2);c.quadraticCurveTo(0,1,14.5,-2);c.stroke();
    if(!fla){c.save();c.globalCompositeOperation='lighter';for(var i=0;i<6;i++){var k=(t*.3+i/6)%1,a=i*1.05+t*.5;c.fillStyle='rgba(255,230,160,'+.6*(1-k)+')';c.beginPath();c.arc(Math.cos(a)*16,-10-k*40+Math.sin(a)*3,1.1,0,7);c.fill()}c.restore()}}
   else{c.fillStyle=VG(-56,4,'#d9b24a','#6a4c14');c.beginPath();c.moveTo(-4.5,-55);c.lineTo(-1.6,-55);c.lineTo(-2.6,5);c.lineTo(-6.4,4);c.closePath();c.moveTo(4.5,-55);c.lineTo(1.6,-55);c.lineTo(2.6,5);c.lineTo(6.4,4);c.closePath();c.fill();
    if(!fla){c.strokeStyle='rgba(255,250,230,.85)';c.lineWidth=.6;[-4.4,4.4].forEach(function(x0){c.beginPath();c.moveTo(x0,-8);c.lineTo(x0,-2);c.moveTo(x0-1.6,-5.4);c.lineTo(x0+1.6,-5.4);c.stroke()})}}}
 var MY=o.my||{};if(MY.a&&!fla){var q=.6+.4*Math.sin(t*4);c.save();c.shadowColor='#e63cff';c.shadowBlur=12*q;c.strokeStyle='rgba(240,120,255,'+(.55+.35*q)+')';c.lineWidth=1.8;c.beginPath();c.moveTo(-11,-56);c.lineTo(-19,2);c.lineTo(19,2);c.lineTo(11,-56);c.stroke();c.restore();var SP=[[-10,-18],[9,-10],[-6,-42],[12,-34],[-13,-4]];for(var i=0;i<SP.length;i++){var tw=.5+.5*Math.sin(t*3+i*1.7);c.globalAlpha=tw;jobStar(SP[i][0],SP[i][1],1.6+tw,'#ffd0ff',8);c.globalAlpha=1}}
 /* belt */
 if(job=='white'){c.fillStyle=VG(-30,-26,'#d9b24a','#7a5a18');c.beginPath();c.moveTo(-12.5,-30);c.quadraticCurveTo(0,-28,12.5,-30);c.lineTo(12.5,-26.6);c.quadraticCurveTo(0,-24.8,-12.5,-26.6);c.fill();c.fillStyle=W('#f0d070');c.fillRect(-2.5,-30.5,5,5);c.save();c.shadowColor=J.gem;c.shadowBlur=6;c.fillStyle=W(J.gem);c.beginPath();c.arc(0,-28,1.5,0,7);c.fill();c.restore()}
 else{c.fillStyle=VG(-30,-26,'#3a2a1c','#0e0804');c.beginPath();c.moveTo(-12.5,-30);c.quadraticCurveTo(0,-28,12.5,-30);c.lineTo(12.5,-26.6);c.quadraticCurveTo(0,-24.8,-12.5,-26.6);c.fill();
  if(job=='summon'){c.fillStyle=VG(-32,-24,'#efe8d4','#8a826c');c.beginPath();c.arc(0,-28,3.2,0,7);c.fill();c.fillStyle='#0a140e';c.fillRect(-1.9,-29,1.3,1.3);c.fillRect(.7,-29,1.3,1.3);
   c.strokeStyle='rgba(120,100,70,.8)';c.lineWidth=.5;[-8,-5,6].forEach(function(x,i){var sw2=Math.sin(t*2+i)*1.2;c.beginPath();c.moveTo(x,-26.5);c.lineTo(x+sw2,-19);c.stroke();c.fillStyle=W(i==1?'#d8d0b8':'#a89878');c.fillRect(x+sw2-1.2,-19,2.4,i==1?4:3)})}
  else{c.fillStyle=W('#6a6a72');c.fillRect(-2.2,-30.4,4.4,4.4);c.save();c.shadowColor=J.gem;c.shadowBlur=6;c.fillStyle=W(J.gem);c.beginPath();c.arc(0,-28.2,1.3,0,7);c.fill();c.restore()}}
 /* shoulders */
 if(job=='black'){for(var sgn of[-1,1]){c.fillStyle=HG(sgn*5,sgn*18,'#3a2448','#1a0e22','#040206');c.beginPath();c.moveTo(sgn*5,-58);c.quadraticCurveTo(sgn*13,-60,sgn*18,-56);c.quadraticCurveTo(sgn*16,-50,sgn*10,-49);c.closePath();c.fill()}}
 else if(job=='summon'){c.fillStyle=VG(-64,-50,'#efe8d4','#7a7260');c.beginPath();c.ellipse(-12,-57,6.5,5,-.3,0,7);c.fill();c.fillStyle='#0a0e0a';c.beginPath();c.ellipse(-14,-58,1.4,1.7,0,0,7);c.ellipse(-10.6,-58,1.4,1.7,0,0,7);c.fill();c.fillStyle='rgba(120,255,160,.7)';c.fillRect(-14.4,-58.4,.9,.9);c.fillRect(-11,-58.4,.9,.9);
   c.fillStyle=HG(8,18,'#3a4a3c','#1e2a22','#060a08');c.beginPath();c.ellipse(12,-56,6,4,.3,0,7);c.fill();c.strokeStyle=W('#bfb69a');c.lineWidth=.8;for(var i=0;i<3;i++){c.beginPath();c.moveTo(8+i*3,-59);c.lineTo(9+i*3,-53);c.stroke()}}
 else{var V=window.WHV||'A';for(var sgn of[-1,1]){
   if(V=='A'){c.fillStyle=HG(sgn*4,sgn*19,'#e4e8ee','#8a909c','#24282e');c.beginPath();c.ellipse(sgn*12,-56,7,4.6,sgn*.3,0,7);c.fill();c.fillStyle=HG(sgn*4,sgn*19,'#d0d4dc','#7a808c','#1e2228');c.beginPath();c.ellipse(sgn*13,-53,5.6,3.2,sgn*.3,0,7);c.fill();c.strokeStyle=W('rgba(201,160,64,.8)');c.lineWidth=.7;c.stroke()}
   else if(V=='B'){c.fillStyle=HG(sgn*4,sgn*18,'#f0e8d4','#bfb49c','#5a5444');c.beginPath();c.ellipse(sgn*11.5,-56,6.4,4,sgn*.3,0,7);c.fill()}
   else{for(var k=0;k<3;k++){c.fillStyle=HG(sgn*4,sgn*18,'#f4eee0','#c8bea6','#6a6250');c.beginPath();c.ellipse(sgn*(10+k*2.4),-57+k*2.6,5-k*.6,2.6,sgn*(.4+k*.15),0,7);c.fill()}c.strokeStyle=W('rgba(201,160,64,.6)');c.lineWidth=.5;c.stroke()}}}
 /* staff arm */var sw=o.atk?-.5:0;var SC=job=='white'?((window.WHV||'A')=='A'?['#c8ccd4','#7a808c','#24282e']:['#e2dac6','#a8a08a','#4a4436']):job=='black'?['#2a1634','#140a1a','#030104']:['#2e3e32','#18241c','#040806'];c.fillStyle=HG(10,24,SC[0],SC[1],SC[2]);c.beginPath();c.moveTo(9,-56);c.quadraticCurveTo(18,-50,21,-38);c.lineTo(25,-31);c.lineTo(19,-32);c.quadraticCurveTo(15,-43,9,-49);c.closePath();c.fill();c.fillStyle=VG(-36,-30,job=='summon'?'#d8d0b8':J.skin,'#6a4a36');c.beginPath();c.arc(23,-33,2.6,0,7);c.fill();
 /* staff */var la=o.wa!=null?(d>0?o.wa:Math.PI-o.wa):null;c.save();c.translate(23,-33);c.rotate(la!=null?la+Math.PI/2:sw);c.strokeStyle=W(job=='black'?'#2a1a30':job=='summon'?'#d8d0b8':'#e8d8b0');c.lineWidth=2.6;c.beginPath();c.moveTo(0,30);c.lineTo(0,-34);c.stroke();
 var ob=Math.sin(t*3)*1.2;try{if(c===ctx){var M_=c.getTransform(),q_=M_.transformPoint(new DOMPoint(0,-40));window.__tip=[q_.x,q_.y,performance.now()]}}catch(_){}
 if(job=='white'){c.strokeStyle=W('#d9b24a');c.lineWidth=1.6;c.beginPath();c.arc(0,-40,6.5,0,7);c.stroke();for(var i=0;i<8;i++){var a=i*.785+t;c.beginPath();c.moveTo(Math.cos(a)*8,-40+Math.sin(a)*8);c.lineTo(Math.cos(a)*11,-40+Math.sin(a)*11);c.stroke()}}
 else if(job=='black'){c.strokeStyle=W('#6a2a8a');c.lineWidth=1.6;c.beginPath();c.moveTo(-6,-34);c.quadraticCurveTo(-8,-44,-2,-50);c.moveTo(6,-34);c.quadraticCurveTo(8,-44,2,-50);c.stroke()}
 else{c.fillStyle=W('#e8e0c8');c.beginPath();c.arc(0,-38,5,0,7);c.fill();c.fillRect(-3,-35,6,4);c.fillStyle='#0a1810';c.fillRect(-2.6,-39,2,2);c.fillRect(.6,-39,2,2)}
 if(!fla){var g2=c.createRadialGradient(0,-41+ob,0,0,-41+ob,job=='black'?20:16);g2.addColorStop(0,'rgba('+J.orb+',.7)');g2.addColorStop(1,'rgba('+J.orb+',0)');c.globalCompositeOperation='lighter';c.fillStyle=g2;c.beginPath();c.arc(0,-41+ob,job=='black'?20:16,0,7);c.fill();c.globalCompositeOperation='source-over'}
 if(job=='black'){c.fillStyle=W('#120418');c.beginPath();c.arc(0,-42+ob,4.5,0,7);c.fill();c.strokeStyle=W('#d080ff');c.lineWidth=1;c.beginPath();c.arc(0,-42+ob,5.5,t*3,t*3+4);c.stroke()}
 else if(job=='summon'){var ff=Math.sin(t*9)*1.5;c.fillStyle=W('#7affa8');c.beginPath();c.moveTo(-3,-43);c.quadraticCurveTo(0,-54-ff,3,-43);c.closePath();c.fill()}
 else{c.fillStyle=W(J.orbC);c.beginPath();c.arc(0,-40+ob*.3,3.6,0,7);c.fill()}
 if(MY.w){var cy=-56+Math.sin(t*2.2)*2;if(!fla){var mg=c.createRadialGradient(0,cy,0,0,cy,22);mg.addColorStop(0,'rgba(240,90,255,.75)');mg.addColorStop(1,'rgba(240,90,255,0)');c.globalCompositeOperation='lighter';c.fillStyle=mg;c.beginPath();c.arc(0,cy,22,0,7);c.fill();c.globalCompositeOperation='source-over'}c.fillStyle=W('#e63cff');c.strokeStyle=W('#ffe6ff');c.lineWidth=1;c.beginPath();c.moveTo(0,cy-8);c.lineTo(4.5,cy);c.lineTo(0,cy+8);c.lineTo(-4.5,cy);c.closePath();c.fill();c.stroke();c.fillStyle=W('#fff');c.beginPath();c.moveTo(0,cy-4);c.lineTo(1.6,cy);c.lineTo(0,cy+3);c.lineTo(-1.2,cy);c.fill();if(!fla)for(var i=0;i<3;i++){var a=t*2.6+i*2.094;c.fillStyle='rgba(255,200,255,.9)';c.beginPath();c.arc(Math.cos(a)*10,cy+Math.sin(a)*4,1.4,0,7);c.fill()}}
 c.restore();
 /* casting arm */var SC=job=='white'?((window.WHV||'A')=='A'?['#c8ccd4','#7a808c','#24282e']:['#e2dac6','#a8a08a','#4a4436']):job=='black'?['#2a1634','#140a1a','#030104']:['#2e3e32','#18241c','#040806'];c.fillStyle=HG(-26,-10,SC[2],SC[1],SC[0]);c.beginPath();c.moveTo(-9,-56);c.quadraticCurveTo(-18,-52,-21,-48);c.quadraticCurveTo(-24,-53,-25,-58);c.lineTo(-20.5,-58);c.quadraticCurveTo(-18.5,-52,-11,-49);c.closePath();c.fill();c.fillStyle=VG(-60,-54,job=='summon'?'#d8d0b8':J.skin,'#6a4a36');c.beginPath();c.arc(-23,-58.5,2.6,0,7);c.fill();
 if(!fla){var pg=c.createRadialGradient(-23,-63,0,-23,-63,8);pg.addColorStop(0,'rgba('+J.orb+',.7)');pg.addColorStop(1,'rgba('+J.orb+',0)');c.globalCompositeOperation='lighter';c.fillStyle=pg;c.beginPath();c.arc(-23,-63,8,0,7);c.fill();c.globalCompositeOperation='source-over'}
 /* head */
 if(job=='white'){var V=window.WHV||'A';
  if(V=='A'){var fg=c.createRadialGradient(-1.5,-65,1,0,-63,7.5);fg.addColorStop(0,W('#efd4b6'));fg.addColorStop(1,W('#8a6448'));c.fillStyle=fg;c.beginPath();c.ellipse(.4,-63.4,5.2,6.2,0,0,7);c.fill();
   c.fillStyle=VG(-71,-60,'#6a4a2c','#2a1a0c');c.beginPath();c.moveTo(-5.6,-62);c.quadraticCurveTo(-6.6,-71,.4,-71.4);c.quadraticCurveTo(7,-71,5.8,-62);c.quadraticCurveTo(4,-67,.4,-67.4);c.quadraticCurveTo(-3.6,-67,-5.6,-62);c.fill();
   c.fillStyle='#1e2a44';c.fillRect(-2.5,-64.2,1.5,1.1);c.fillRect(1.6,-64.2,1.5,1.1);c.fillStyle='rgba(60,30,20,.4)';c.fillRect(-2.8,-65.5,2,.6);c.fillRect(1.4,-65.5,2,.6);c.fillStyle='rgba(120,70,50,.45)';c.fillRect(-1,-60.4,2.2,.7);
   if(!fla&&!(o.my&&o.my.m)){c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,225,150,'+(.32+.12*Math.sin(t*2))+')';c.shadowColor='rgba(255,220,140,.6)';c.shadowBlur=5;c.lineWidth=.9;c.beginPath();c.ellipse(0,-77+Math.sin(t*1.5),7.5,2,0,0,7);c.stroke();c.restore()}}
  else if(V=='B'){if(!fla){c.save();c.globalCompositeOperation='lighter';for(var i=0;i<9;i++){var a=-Math.PI+i*Math.PI/8;var L=8+(i%2?3:6)+Math.sin(t*2+i);c.strokeStyle='rgba(255,225,150,'+(.28+.1*Math.sin(t*2+i))+')';c.lineWidth=.8;c.beginPath();c.moveTo(Math.cos(a)*7,-64+Math.sin(a)*7);c.lineTo(Math.cos(a)*(7+L),-64+Math.sin(a)*(7+L));c.stroke()}c.restore()}
   c.fillStyle=VG(-78,-55,'#f0e8d6','#8a8070');c.beginPath();c.moveTo(-9.5,-55);c.quadraticCurveTo(-11,-72,0,-76);c.quadraticCurveTo(11,-72,9.5,-55);c.closePath();c.fill();
   var fg=c.createRadialGradient(-1.5,-64,1,0,-62.5,7);fg.addColorStop(0,W('#efd4b6'));fg.addColorStop(1,W('#7a5440'));c.fillStyle=fg;c.beginPath();c.ellipse(.6,-62.6,4.8,5.6,0,0,7);c.fill();
   c.fillStyle=VG(-66,-62.4,'#f0d070','#9a7420');c.beginPath();c.moveTo(-4.6,-65.6);c.quadraticCurveTo(.6,-66.6,5.8,-65.6);c.lineTo(5.8,-62.8);c.quadraticCurveTo(.6,-63.6,-4.6,-62.8);c.closePath();c.fill();
   c.fillStyle='rgba(120,70,50,.45)';c.fillRect(-.4,-59.6,2,.7);c.strokeStyle=W('#c9a040');c.lineWidth=.7;c.beginPath();c.moveTo(-8,-58);c.quadraticCurveTo(-9.6,-71,0,-74.4);c.quadraticCurveTo(9.6,-71,8,-58);c.stroke()}
  else{c.fillStyle=VG(-80,-54,'#f0e8d6','#6a6252');c.beginPath();c.moveTo(-10,-55);c.quadraticCurveTo(-12,-72,0,-78);c.quadraticCurveTo(12,-72,10,-55);c.closePath();c.fill();
   c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.moveTo(-8,-58);c.quadraticCurveTo(-10,-71,-1,-76);c.quadraticCurveTo(-6,-68,-6,-58);c.fill();
   c.fillStyle='#120e08';c.beginPath();c.ellipse(1,-63,5,5.8,0,0,7);c.fill();
   c.fillStyle=VG(-74,-70,'#f0d070','#8a6418');c.beginPath();c.moveTo(-7.5,-70.6);c.quadraticCurveTo(0,-74,7.5,-70.6);c.lineTo(7,-69);c.quadraticCurveTo(0,-72.2,-7,-69);c.closePath();c.fill();c.save();c.shadowColor='#fff4c0';c.shadowBlur=6;c.fillStyle=W('#fff6d0');c.beginPath();c.arc(0,-72.4,1.1,0,7);c.fill();c.restore();
   c.save();c.shadowColor='#ffd870';c.shadowBlur=8;c.fillStyle=W('#ffe8a0');c.fillRect(-1.6,-64.4,1.9,1.2);c.fillRect(2.5,-64.4,1.9,1.2);c.restore()}}
  else if(job=='black'){c.fillStyle=VG(-84,-54,'#2a1634','#030104');c.beginPath();c.moveTo(-9.5,-55);c.quadraticCurveTo(-12,-70,-3,-79);c.quadraticCurveTo(4,-86,9,-82+Math.sin(t*1.7));c.quadraticCurveTo(6,-78,8,-72);c.quadraticCurveTo(11,-64,9.5,-55);c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.05)';c.beginPath();c.moveTo(-8,-58);c.quadraticCurveTo(-10,-70,-3,-77);c.quadraticCurveTo(-6,-68,-6,-58);c.fill();
  c.fillStyle='#010002';c.beginPath();c.moveTo(-5,-58);c.quadraticCurveTo(-6,-68,1.5,-70);c.quadraticCurveTo(7,-67,6,-58);c.quadraticCurveTo(1,-56,-5,-58);c.fill();
  c.save();c.shadowColor=J.eye;c.shadowBlur=7;c.fillStyle=W(J.eye);c.fillRect(-1.6,-64.6,1.8,1.1);c.fillRect(2.6,-64.6,1.8,1.1);c.restore()}
 else{c.fillStyle=VG(-80,-54,'#2e3e32','#040806');c.beginPath();c.moveTo(-10,-55);c.quadraticCurveTo(-12,-72,0,-77);c.quadraticCurveTo(12,-72,10,-55);c.closePath();c.fill();
  c.fillStyle='#020302';c.beginPath();c.ellipse(1,-63,5.2,6,0,0,7);c.fill();
  var mk=c.createLinearGradient(0,-69,0,-58);mk.addColorStop(0,W('#efe8d4'));mk.addColorStop(1,W('#7a7260'));c.fillStyle=mk;c.beginPath();c.moveTo(-4.4,-66.5);c.quadraticCurveTo(1,-70.5,6.4,-66.5);c.lineTo(5.4,-60.4);c.lineTo(1,-58.4);c.lineTo(-3.4,-60.4);c.closePath();c.fill();
  c.strokeStyle='rgba(40,30,20,.7)';c.lineWidth=.5;c.beginPath();c.moveTo(1,-61.6);c.lineTo(1,-58.6);c.moveTo(-1.5,-60);c.lineTo(-1.5,-59);c.moveTo(3.5,-60);c.lineTo(3.5,-59);c.moveTo(-3,-67);c.lineTo(-1.6,-64.6);c.stroke();
  c.fillStyle='#0a0e0a';c.beginPath();c.ellipse(-.9,-64,1.5,1.3,0,0,7);c.ellipse(3,-64,1.5,1.3,0,0,7);c.fill();
  c.save();c.shadowColor=J.eye;c.shadowBlur=7;c.fillStyle=W(J.eye);c.fillRect(-1.5,-64.5,1.2,1);c.fillRect(2.4,-64.5,1.2,1);c.restore()}
 if(MY.m&&!fla){c.save();c.translate(0,job=='white'?-88:-86);c.scale(1,.35);c.strokeStyle='#e63cff';c.shadowColor='#e63cff';c.shadowBlur=10;c.lineWidth=2.6;c.beginPath();c.arc(0,0,11,0,7);c.stroke();c.fillStyle='#fff';for(var i=0;i<3;i++){var a=t*2+i*2.094;c.beginPath();c.arc(Math.cos(a)*11,Math.sin(a)*11,2.4,0,7);c.fill()}c.restore()}
 if(MY.b&&!fla){c.save();c.shadowColor='#e63cff';c.shadowBlur=10;var fw=Math.sin(t*5)*.2;for(var sg of[-1,1]){c.save();c.translate(sg*15,-2);c.rotate(sg*(.5+fw));c.fillStyle='rgba(240,140,255,.85)';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(sg*8,-8,sg*14,-4);c.quadraticCurveTo(sg*8,-2,0,0);c.fill();c.restore()}c.restore();for(var i=0;i<3;i++){var k=(t*.9+i/3)%1;c.fillStyle='rgba(240,120,255,'+(.7*(1-k))+')';c.beginPath();c.arc(-10+i*10,2-k*10,1.6*(1-k),0,7);c.fill()}}
 c.restore();
 /* floating particles */
 if(!fla&&!o.noFx){c.save();c.globalCompositeOperation='lighter';for(var i=0;i<5;i++){var k=(t*.4+i/5)%1,a=i*1.26+t*.6,r=20+Math.sin(t+i)*4;var px=X+Math.cos(a)*r*.8,py=Y-24+Math.sin(a)*r*.35-k*24;c.fillStyle='rgba('+J.rgb+','+(.7*(1-k))+')';
  if(job=='black'){c.beginPath();c.moveTo(px,py-3);c.lineTo(px+1.5,py);c.lineTo(px,py+3);c.lineTo(px-1.5,py);c.fill()}else{c.beginPath();c.arc(px,py,job=='summon'?2.2:1.8,0,7);c.fill()}}c.restore()}
}
window.JOBR_ON=true;window.WHV='C';(function(){var _o=drawJobMage;drawJobMage=function(){return (window.JOBR_ON?drawJobMageR:_o).apply(this,arguments)}})();
