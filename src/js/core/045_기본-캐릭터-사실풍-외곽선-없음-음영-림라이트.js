/* ===== 기본 캐릭터 — 사실풍(외곽선 없음, 음영·림라이트) ===== */
function drawNov2(X,Y,d,o){o=o||{};var c=ctx,t=tt,v=o.v||'a',my=o.my||{},br=Math.sin(t*2)*.6,wa=o.wa==null?-.5:o.wa;
 var dark=v=='b';
 var R0=my.a?'#2a1038':dark?'#1d1a22':'#2a2438',R1=my.a?'#4a2266':dark?'#353038':'#463d5a',R2=my.a?'#0e0414':dark?'#09080b':'#0e0c16';
 var EY=my.a?'255,155,255':'150,220,255';
 function hg(x0,x1,a,b,cc){var g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(1,cc);return g}
 function vg(y0,y1,a,b){var g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}
 c.save();c.translate(X,Y);
 if(!(window.GND_ON&&window.__plDraw)){var sg=c.createRadialGradient(0,0,0,0,0,18);sg.addColorStop(0,'rgba(0,0,0,.55)');sg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sg;c.beginPath();c.ellipse(0,0,18,6,0,0,7);c.fill();}
 c.scale(d,1);c.translate(0,window.GND_ON?0:br*.3);
 var sw=Math.sin(t*2.3)*1.2;
 /* 뒤 망토 */
 c.fillStyle=vg(-44,0,R0,R2);c.beginPath();c.moveTo(-10,-42);c.quadraticCurveTo(-16,-20,-15+sw,-1);
 if(dark){for(var i=0;i<7;i++){var x=-15+sw+i*4.6;c.lineTo(x+1.2,-(i%2?4:0.5))}}else c.quadraticCurveTo(0,1.5,15+sw,-1);
 c.quadraticCurveTo(16,-20,10,-42);c.closePath();c.fill();
 /* 다리 그림자 */
 c.fillStyle='#0a080c';c.fillRect(-5,-6,3.5,6);c.fillRect(1.5,-6,3.5,6);
 /* 로브 */
 c.fillStyle=hg(-12,12,R1,R0,R2);c.beginPath();c.moveTo(-8.5,-42);c.quadraticCurveTo(-11,-22,-11.5,-3);
 if(dark){c.lineTo(-8,-5);c.lineTo(-5,-1.5);c.lineTo(-2,-4.5);c.lineTo(1,-1);c.lineTo(4,-4);c.lineTo(7,-1.5);c.lineTo(11.5,-3.5)}else c.quadraticCurveTo(0,-.5,11.5,-3);
 c.quadraticCurveTo(11,-22,8.5,-42);c.closePath();c.fill();
 /* 주름 (부드러운 음영 띠) */
 c.globalAlpha=.5;[[-5,-.5],[1.5,.6],[6.5,-.3]].forEach(function(f){var g=c.createLinearGradient(f[0]-2,0,f[0]+2,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.moveTo(f[0]-1,-30);c.quadraticCurveTo(f[0]+f[1]*4,-15,f[0]+f[1]*6,-3);c.lineTo(f[0]+f[1]*6+3,-3);c.quadraticCurveTo(f[0]+2+f[1]*4,-15,f[0]+1,-30);c.fill()});c.globalAlpha=1;
 /* 희미한 룬 (실밥처럼) */
 c.save();c.globalAlpha=.55+.15*Math.sin(t*2);c.strokeStyle=my.a?'#c070ff':'#4aa0d8';c.shadowColor=c.strokeStyle;c.shadowBlur=4;c.lineWidth=.7;c.beginPath();c.moveTo(-1,-30);c.lineTo(-1.3,-6);c.moveTo(-4,-12);c.lineTo(-2.8,-9.5);c.lineTo(-4,-7);c.stroke();c.restore();
 /* 허리끈 */
 c.fillStyle=vg(-23,-19,'#3a2a1a','#1a120a');c.beginPath();c.moveTo(-10,-22.5);c.quadraticCurveTo(0,-20,10,-22.5);c.lineTo(10,-19.6);c.quadraticCurveTo(0,-17.2,-10,-19.6);c.fill();
 c.fillStyle='#6a5430';c.fillRect(-1.6,-21.8,3.2,3.6);
 c.strokeStyle='#2a1c10';c.lineWidth=1;c.beginPath();c.moveTo(-3,-19);c.quadraticCurveTo(-4,-13,-3.5,-10);c.stroke();
 /* 어깨 덮개 (망토 위 천) */
 c.fillStyle=hg(-14,14,R1,R0,R2);c.beginPath();c.moveTo(-12.5,-33);c.quadraticCurveTo(-11,-41,-6,-43);c.lineTo(6,-43);c.quadraticCurveTo(11,-41,12.5,-33);c.quadraticCurveTo(6,-29.5,0,-31);c.quadraticCurveTo(-6,-29.5,-12.5,-33);c.fill();
 /* 뒤쪽 손 (소매 안에서 살짝) */
 c.fillStyle=hg(-15,-8,R1,R0,R2);c.beginPath();c.moveTo(-11,-36);c.quadraticCurveTo(-15,-28,-14,-21);c.lineTo(-9.5,-21.5);c.quadraticCurveTo(-9,-29,-8,-34);c.fill();
 c.fillStyle='#7a5e48';c.beginPath();c.ellipse(-11.8,-20.4,1.6,1.4,0,0,7);c.fill();
 /* 두건 */
 c.fillStyle=hg(-12,12,R1,R0,R2);c.beginPath();c.moveTo(.5,-61);c.bezierCurveTo(7,-59,11,-51,10.5,-39);c.quadraticCurveTo(0,-36.5,-10.5,-39);c.bezierCurveTo(-11,-51,-6,-59,.5,-61);c.fill();
 if(dark){c.fillStyle=R0;c.beginPath();c.moveTo(.5,-61);c.quadraticCurveTo(-5,-63,-8,-58);c.quadraticCurveTo(-4,-59.5,-1,-58.5);c.fill()}
 /* 두건 안 어둠 */
 var hgd=c.createRadialGradient(1.5,-46,1,1.5,-46,9);hgd.addColorStop(0,'#000');hgd.addColorStop(.7,'rgba(0,0,0,.92)');hgd.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=hgd;c.beginPath();c.ellipse(1.5,-46,7.5,9,0,0,7);c.fill();
 /* 눈빛 — 작고 희미하게 */
 var bl=(t%5)<.1?.2:1,ga=.75+.25*Math.sin(t*1.7);c.save();c.globalCompositeOperation='lighter';
 [[-.6,-47],[3.6,-47]].forEach(function(e){var g=c.createRadialGradient(e[0],e[1],0,e[0],e[1],4);g.addColorStop(0,'rgba('+EY+','+(.9*ga)+')');g.addColorStop(1,'rgba('+EY+',0)');c.fillStyle=g;c.beginPath();c.ellipse(e[0],e[1],4,4*bl,0,0,7);c.fill();c.fillStyle='rgba(235,250,255,'+ga+')';c.beginPath();c.ellipse(e[0],e[1],.7,.6*bl,0,0,7);c.fill()});c.restore();
 /* 림라이트 (모닥불·횃불 방향) */
 c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,170,90,.22)';c.lineWidth=1.2;c.beginPath();c.moveTo(-1,-60.5);c.bezierCurveTo(-6,-58,-10.6,-51,-10.3,-40);c.moveTo(-12,-33);c.quadraticCurveTo(-15,-20,-14.5,-2);c.stroke();
 c.strokeStyle='rgba(120,160,255,.14)';c.beginPath();c.moveTo(2,-60.5);c.bezierCurveTo(7.5,-58,10.8,-51,10.4,-40);c.moveTo(12.3,-33);c.quadraticCurveTo(15.5,-20,15,-2);c.stroke();c.restore();
 /* 지팡이 */
 var th=Math.atan2(Math.sin(wa),d*Math.cos(wa)),rt=Math.max(-.35,Math.min(1.25,(th+1.5708)*.55));c.save();c.translate(10,-24.5);c.rotate(rt);try{if(c===ctx){var M_=c.getTransform(),q_=M_.transformPoint(new DOMPoint(0,-36.5));window.__tip=[q_.x,q_.y,performance.now()]}}catch(_){}
 var sgd=c.createLinearGradient(-1.6,0,1.6,0);sgd.addColorStop(0,'#5a4028');sgd.addColorStop(.5,'#3a2716');sgd.addColorStop(1,'#1a110a');c.fillStyle=sgd;
 c.beginPath();c.moveTo(-1.3,15);c.quadraticCurveTo(-.4,-6,-1.7,-30);c.lineTo(1.1,-30);c.quadraticCurveTo(1.6,-6,1.3,15);c.closePath();c.fill();
 c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-1.2,-14,2.6,1);c.fillRect(-1.2,-7,2.6,.8);
 c.strokeStyle='#3a2716';c.lineWidth=1.6;c.beginPath();c.moveTo(-.3,-29);c.quadraticCurveTo(-5,-33,-3.2,-40);c.moveTo(.3,-29);c.quadraticCurveTo(4.6,-34,2.6,-41);c.stroke();
 var gl=.7+.3*Math.sin(t*2.6);c.save();c.globalCompositeOperation='lighter';var g=c.createRadialGradient(0,-36,0,0,-36,11);g.addColorStop(0,'rgba(150,215,255,'+(.45*gl)+')');g.addColorStop(1,'rgba(90,160,255,0)');c.fillStyle=g;c.beginPath();c.arc(0,-36,11,0,7);c.fill();c.restore();
 var cg=c.createLinearGradient(-2.5,-42,2.5,-31);cg.addColorStop(0,'#e8f6ff');cg.addColorStop(.5,'#7ab8e0');cg.addColorStop(1,'#1e4a78');c.fillStyle=cg;c.beginPath();c.moveTo(0,-42.5);c.lineTo(2.4,-36.5);c.lineTo(0,-31.5);c.lineTo(-2.4,-36.5);c.closePath();c.fill();
 c.restore();
 /* 앞쪽 손·소매 */
 c.fillStyle=hg(4,14,R1,R0,R2);c.beginPath();c.moveTo(5,-38);c.quadraticCurveTo(12,-33,13,-25.5);c.lineTo(8,-24.5);c.quadraticCurveTo(7,-30,3.5,-33);c.fill();
 c.fillStyle='#7a5e48';c.beginPath();c.ellipse(10.2,-24,1.9,1.6,0,0,7);c.fill();
 if(dark){c.fillStyle='rgba(200,190,170,.55)';c.fillRect(8.6,-25,3.2,.8)}
 c.restore()}

(function(){var _f=fig;fig=function(X,Y,s,o){if(o&&o.k=='mage'&&!P.job&&o.col=='#3a3056'){ctx.save();ctx.translate(X,Y);ctx.scale(s,s);drawNov2(0,0,o.d||1,{v:'b',my:o.my,wa:o.wa});
 var my=o.my||{};if(my.m){ctx.save();ctx.translate(0,-66);ctx.scale(1,.35);ctx.strokeStyle='#e63cff';ctx.shadowColor='#e63cff';ctx.shadowBlur=10;ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,13,0,7);ctx.stroke();ctx.fillStyle='#fff';for(var i=0;i<3;i++){var a=tt*2+i*2.094;ctx.beginPath();ctx.arc(Math.cos(a)*13,Math.sin(a)*13,2.4,0,7);ctx.fill()}ctx.restore()}
 ctx.restore();return}return _f.apply(this,arguments)}})();

