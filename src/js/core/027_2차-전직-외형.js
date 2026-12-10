/* ===== 2차 전직 외형 ===== */
function jobCircle(X,Y,rgb,rune,star,col2){var c=ctx;c.save();c.translate(X,Y);c.scale(.68,.34);c.globalCompositeOperation='lighter';var g=c.createRadialGradient(0,0,0,0,0,62);g.addColorStop(0,'rgba('+rgb+',.32)');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.beginPath();c.arc(0,0,62,0,7);c.fill();c.globalCompositeOperation='source-over';
 c.shadowColor='rgb('+rgb+')';c.shadowBlur=8;c.strokeStyle='rgba('+rgb+',.8)';c.lineWidth=2;c.beginPath();c.arc(0,0,44,0,7);c.stroke();c.lineWidth=1;c.beginPath();c.arc(0,0,36,0,7);c.stroke();
 c.save();c.rotate(tt*.35);c.font='bold 9px serif';c.fillStyle='rgba('+rgb+',.85)';for(var i=0;i<10;i++){c.save();c.rotate(i/10*6.283);c.translate(0,-40);c.fillText(rune[i%rune.length],-3,3);c.restore()}c.restore();
 c.save();c.rotate(-tt*.5);c.strokeStyle=col2;c.lineWidth=1.3;c.beginPath();for(var i=0;i<=star;i++){var a=i*(Math.PI*2/star)*(star==5?2:1);c.lineTo(Math.cos(a)*32,Math.sin(a)*32)}c.stroke();c.restore();c.restore()}
function jobStar(x,y,r,col,blur){var c=ctx;c.save();c.shadowColor=col;c.shadowBlur=blur||6;c.fillStyle=col;c.beginPath();for(var i=0;i<5;i++){var a=i*1.2566-1.57;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);c.lineTo(x+Math.cos(a+.63)*r*.42,y+Math.sin(a+.63)*r*.42)}c.fill();c.restore()}
function drawJobMage(X,Y,d,job,o){o=o||{};var c=ctx,t=tt,fl=Math.sin(t*1.6)*1.5,fla=o.fl;
 var J={
  white:{rgb:'255,220,140',rune:'ᛟᛉᛊᛏᛞᛜ',star:4,c2:'rgba(255,240,190,.7)',cape:'#9ab8d8',capeE:'#e8f0ff',r1:'#fffaf0',r2:'#c8bca0',stripe:'#e8c060',sh:'#f4ead2',arm:'#e8dcc0',skin:'#f0d4b4',hood:null,eye:'#5a8ad8',orb:'255,230,140',orbC:'#fff4c0',gem:'#ffe08a'},
  black:{rgb:'190,90,255',rune:'ᛗᚻᛝᚾᛇᛋ',star:5,c2:'rgba(230,120,255,.7)',cape:'#140818',capeE:'#7a2aa0',r1:'#2e1440',r2:'#0a0410',stripe:'#b04aff',sh:'#3a1a52',arm:'#24102e',skin:'#c8b0c8',hood:'#1a0a24',eye:'#e070ff',orb:'170,60,255',orbC:'#1a0428',gem:'#c06aff'},
  summon:{rgb:'100,230,150',rune:'ᛚᛞᚱᛉᛟᚦ',star:6,c2:'rgba(140,255,180,.6)',cape:'#0e1a14',capeE:'#3a6a4a',r1:'#22402e',r2:'#0a1810',stripe:'#d8d0b8',sh:'#2e4a38',arm:'#1a3024',skin:'#c8c0a8',hood:'#14261c',eye:'#6fffa0',orb:'90,255,140',orbC:'#c8ffd8',gem:'#6fdc9a'}}[job];
 if(!J)return;var W=function(c0){return fla?'#ffffff':c0};
 if(!o.noCircle)jobCircle(X,Y,J.rgb,J.rune,J.star,J.c2);
 if(!(window.GND_ON&&window.__plDraw)){c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(X,Y,13,5,0,0,7);c.fill();}
 var K=o.k||.74;c.save();c.translate(X,Y-(window.GND_ON?0:6*K-fl*K));c.scale(d*K,K);c.lineJoin='round';c.lineCap='round';
 var cw=Math.sin(t*2)*3;
 /* cape */
 if(job=='black'){c.fillStyle=W(J.cape);c.beginPath();c.moveTo(-12,-56);c.quadraticCurveTo(-30,-28,-26+cw,2);for(var i=0;i<6;i++){c.lineTo(-26+cw+i*10+5,(i%2?6:-2))}c.lineTo(24-cw,2);c.quadraticCurveTo(30,-28,12,-56);c.closePath();c.fill()}
 else{c.fillStyle=W(J.cape);c.beginPath();c.moveTo(-12,-56);c.quadraticCurveTo(-29,-28,-23+cw,4);c.lineTo(23-cw,4);c.quadraticCurveTo(29,-28,12,-56);c.closePath();c.fill();c.strokeStyle=W(J.capeE);c.lineWidth=1.5;c.beginPath();c.moveTo(-23+cw,4);c.lineTo(23-cw,4);c.stroke()}
 /* robe */
 var rg=c.createLinearGradient(0,-58,0,4);rg.addColorStop(0,W(J.r1));rg.addColorStop(1,W(J.r2));c.fillStyle=rg;c.beginPath();c.moveTo(-11,-56);c.lineTo(11,-56);c.lineTo(19,2);c.lineTo(-19,2);c.closePath();c.fill();
 if(job=='summon'){c.strokeStyle=W(J.stripe);c.lineWidth=1.4;for(var i=0;i<4;i++){c.beginPath();c.moveTo(-7+i*.4,-48+i*6);c.quadraticCurveTo(0,-45+i*6,7-i*.4,-48+i*6);c.stroke()}}
 else{c.fillStyle=W(job=='white'?'#fffdf6':'#1a0822');c.beginPath();c.moveTo(-3,-54);c.lineTo(3,-54);c.lineTo(5,2);c.lineTo(-5,2);c.closePath();c.fill()}
 c.strokeStyle=W(J.stripe);c.lineWidth=1.6;c.beginPath();c.moveTo(-19,2);c.lineTo(19,2);if(job!='summon'){c.moveTo(-3,-54);c.lineTo(-5,2);c.moveTo(3,-54);c.lineTo(5,2)}c.stroke();
 if(!fla){if(job=='white'){jobStar(-11,-14,2.4,'#ffe8a0');jobStar(11,-24,2.2,'#ffe8a0');jobStar(-9,-36,2,'#ffe8a0')}
  else if(job=='black'){c.save();c.shadowColor='#c06aff';c.shadowBlur=6;c.strokeStyle='rgba(200,110,255,'+(.6+.3*Math.sin(t*3))+')';c.lineWidth=1.2;c.beginPath();c.moveTo(-12,-12);c.lineTo(-9,-20);c.lineTo(-13,-26);c.moveTo(11,-18);c.lineTo(8,-28);c.moveTo(-8,-38);c.lineTo(-11,-44);c.stroke();c.restore()}
  else{c.fillStyle='#d8d0b8';for(var i=0;i<3;i++){c.beginPath();c.arc(-13+i*2,-8-i*12,1.6,0,7);c.fill()}}}
 var MY=o.my||{};if(MY.a&&!fla){var q=.6+.4*Math.sin(t*4);c.save();c.shadowColor='#e63cff';c.shadowBlur=12*q;c.strokeStyle='rgba(240,120,255,'+(.55+.35*q)+')';c.lineWidth=1.8;c.beginPath();c.moveTo(-11,-56);c.lineTo(-19,2);c.lineTo(19,2);c.lineTo(11,-56);c.stroke();c.restore();var SP=[[-10,-18],[9,-10],[-6,-42],[12,-34],[-13,-4]];for(var i=0;i<SP.length;i++){var tw=.5+.5*Math.sin(t*3+i*1.7);c.globalAlpha=tw;jobStar(SP[i][0],SP[i][1],1.6+tw,'#ffd0ff',8);c.globalAlpha=1}}
 /* belt */c.fillStyle=W(job=='white'?'#c9a13a':'#2a1a10');c.fillRect(-13,-30,26,4);
 if(job=='summon'){c.fillStyle=W('#e8e0c8');c.beginPath();c.arc(0,-28,3.4,0,7);c.fill();c.fillStyle='#14261c';c.fillRect(-2,-29,1.4,1.4);c.fillRect(.8,-29,1.4,1.4)}
 else{c.fillStyle=W('#d9b24a');c.fillRect(-3,-31,6,6);c.save();c.shadowColor=J.gem;c.shadowBlur=8;c.fillStyle=W(J.gem);c.beginPath();c.arc(0,-28,1.8,0,7);c.fill();c.restore()}
 /* shoulders */
 if(job=='black'){c.fillStyle=W(J.sh);for(var sgn of[-1,1]){c.beginPath();c.moveTo(sgn*6,-58);c.lineTo(sgn*19,-60);c.lineTo(sgn*22,-68);c.lineTo(sgn*17,-54);c.closePath();c.fill()}c.strokeStyle=W('#b04aff');c.lineWidth=1;c.stroke()}
 else if(job=='summon'){c.fillStyle=W('#e0d8c0');c.beginPath();c.ellipse(-12,-56,6,4,-.3,0,7);c.ellipse(12,-56,6,4,.3,0,7);c.fill();c.fillStyle='#14261c';c.fillRect(-14,-57,1.4,1.4);c.fillRect(-11,-57,1.4,1.4);c.fillRect(10,-57,1.4,1.4);c.fillRect(13,-57,1.4,1.4)}
 else{c.fillStyle=W(J.sh);c.beginPath();c.ellipse(-12,-56,7,4.5,-.3,0,7);c.ellipse(12,-56,7,4.5,.3,0,7);c.fill();c.strokeStyle=W('#d9b24a');c.lineWidth=1.2;c.stroke()}
 /* staff arm */var sw=o.atk?-.5:0;c.strokeStyle=W(J.arm);c.lineWidth=6;c.beginPath();c.moveTo(12,-54);c.lineTo(19,-40);c.lineTo(22,-34);c.stroke();c.fillStyle=W(J.skin);c.beginPath();c.arc(23,-33,3,0,7);c.fill();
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
 /* casting arm */c.strokeStyle=W(J.arm);c.lineWidth=6;c.beginPath();c.moveTo(-12,-54);c.lineTo(-20,-46);c.lineTo(-24,-56);c.stroke();c.fillStyle=W(J.skin);c.beginPath();c.arc(-24,-57,3,0,7);c.fill();
 if(!fla){var pg=c.createRadialGradient(-24,-62,0,-24,-62,9);pg.addColorStop(0,'rgba('+J.orb+',.8)');pg.addColorStop(1,'rgba('+J.orb+',0)');c.globalCompositeOperation='lighter';c.fillStyle=pg;c.beginPath();c.arc(-24,-62,9,0,7);c.fill();c.globalCompositeOperation='source-over'}
 /* head */
 if(job=='white'){c.fillStyle=W(J.skin);c.beginPath();c.arc(0,-63,6.5,0,7);c.fill();c.fillStyle=W('#f4ead2');c.beginPath();c.moveTo(-7,-64);c.quadraticCurveTo(-8,-74,0,-75);c.quadraticCurveTo(8,-74,7,-64);c.quadraticCurveTo(4,-69,0,-69);c.quadraticCurveTo(-4,-69,-7,-64);c.fill();
  c.fillStyle=W('#d9b24a');c.fillRect(-6,-70,12,1.8);c.save();c.shadowColor='#fff4c0';c.shadowBlur=6;c.fillStyle=W('#ffffff');c.beginPath();c.arc(0,-70,1.4,0,7);c.fill();c.restore();c.fillStyle='#3a5a9a';c.fillRect(1.5,-64,1.6,1.6);c.fillRect(-3,-64,1.6,1.6);
  if(!fla&&!(o.my&&o.my.m)){c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,230,150,'+(.55+.2*Math.sin(t*2))+')';c.lineWidth=1.6;c.beginPath();c.ellipse(0,-80+Math.sin(t*1.5),9,2.6,0,0,7);c.stroke();c.restore()}}
 else{c.fillStyle=W(J.hood);c.beginPath();c.moveTo(-9,-56);c.quadraticCurveTo(-10,-70,0,job=='black'?-80:-76);c.quadraticCurveTo(10,-70,9,-56);c.closePath();c.fill();
  if(job=='black'){c.fillStyle=W('#2a1238');c.beginPath();c.moveTo(-10,-56);c.lineTo(-13,-66);c.lineTo(-7,-60);c.moveTo(10,-56);c.lineTo(13,-66);c.lineTo(7,-60);c.fill()}
  c.fillStyle='#050208';c.beginPath();c.ellipse(1,-63,5,5.5,0,0,7);c.fill();
  if(job=='summon'){c.fillStyle=W('#e8e0c8');c.beginPath();c.moveTo(-4,-66);c.quadraticCurveTo(1,-70,6,-66);c.lineTo(5,-60);c.lineTo(-3,-60);c.closePath();c.fill()}
  c.save();c.shadowColor=J.eye;c.shadowBlur=8;c.fillStyle=W(J.eye);c.fillRect(-1.6,-64.5,2,1.6);c.fillRect(2.4,-64.5,2,1.6);c.restore()}
 if(MY.m&&!fla){c.save();c.translate(0,job=='white'?-88:-86);c.scale(1,.35);c.strokeStyle='#e63cff';c.shadowColor='#e63cff';c.shadowBlur=10;c.lineWidth=2.6;c.beginPath();c.arc(0,0,11,0,7);c.stroke();c.fillStyle='#fff';for(var i=0;i<3;i++){var a=t*2+i*2.094;c.beginPath();c.arc(Math.cos(a)*11,Math.sin(a)*11,2.4,0,7);c.fill()}c.restore()}
 if(MY.b&&!fla){c.save();c.shadowColor='#e63cff';c.shadowBlur=10;var fw=Math.sin(t*5)*.2;for(var sg of[-1,1]){c.save();c.translate(sg*15,-2);c.rotate(sg*(.5+fw));c.fillStyle='rgba(240,140,255,.85)';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(sg*8,-8,sg*14,-4);c.quadraticCurveTo(sg*8,-2,0,0);c.fill();c.restore()}c.restore();for(var i=0;i<3;i++){var k=(t*.9+i/3)%1;c.fillStyle='rgba(240,120,255,'+(.7*(1-k))+')';c.beginPath();c.arc(-10+i*10,2-k*10,1.6*(1-k),0,7);c.fill()}}
 c.restore();
 /* floating particles */
 if(!fla&&!o.noFx){c.save();c.globalCompositeOperation='lighter';for(var i=0;i<5;i++){var k=(t*.4+i/5)%1,a=i*1.26+t*.6,r=20+Math.sin(t+i)*4;var px=X+Math.cos(a)*r*.8,py=Y-24+Math.sin(a)*r*.35-k*24;c.fillStyle='rgba('+J.rgb+','+(.7*(1-k))+')';
  if(job=='black'){c.beginPath();c.moveTo(px,py-3);c.lineTo(px+1.5,py);c.lineTo(px,py+3);c.lineTo(px-1.5,py);c.fill()}else{c.beginPath();c.arc(px,py,job=='summon'?2.2:1.8,0,7);c.fill()}}c.restore()}
}


/* 운석 낙하 재사용 7초 */
(function(){var n=TREE.staff.nodes.find(function(x){return x.id=='m5'});if(n)n.cd=7})();

