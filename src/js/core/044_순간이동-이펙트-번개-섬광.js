/* ===== 순간이동 이펙트 (번개 섬광) ===== */
var TPFX='B';
function tpGhost(X,Y,a){ctx.save();ctx.globalAlpha=a;try{if(P.job&&typeof drawJobMage=='function')drawJobMage(X,Y,1,P.job,{wa:0,noCircle:1,my:{}});else fig(X,Y,1,{k:'mage',my:{},d:1,col:'#3a3056',eye:'#222',skin:'#c9a07a',helm:'#7d828f',leg:'#2a2a32',wt:S.wt,wa:0})}catch(e){}ctx.restore()}
function tpFx(x0,y0,x1,y1){
 if(TPFX=='A'){
  sfxs(x0,y0,.55,function(k,X,Y){var o=1-k;ctx.save();ctx.globalCompositeOperation='lighter';var h=70*(k<.25?k/.25:1)*(1-Math.max(0,(k-.6)/.4)),w=h*.32;var g=ctx.createRadialGradient(X,Y-38,0,X,Y-38,h);g.addColorStop(0,'rgba(255,240,255,'+.9*o+')');g.addColorStop(.35,'rgba(190,120,255,'+.6*o+')');g.addColorStop(1,'rgba(90,30,180,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y-38,w,h,0,0,7);ctx.fill();
   for(var i=0;i<14;i++){var a=i*.449+k*3,r=(1-k)*60+6;ctx.fillStyle='rgba(220,180,255,'+o+')';ctx.beginPath();ctx.arc(X+Math.cos(a)*r,Y-38+Math.sin(a)*r*.8,2.2*o+.5,0,7);ctx.fill()}ctx.restore()});
  sfxs(x1,y1,.7,function(k,X,Y){var o=1-k;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(200,150,255,'+o+')';ctx.lineWidth=3*o+1;ctx.beginPath();ctx.ellipse(X,Y,40+k*120,(40+k*120)*.5,0,0,7);ctx.stroke();ctx.lineWidth=1.5;ctx.strokeStyle='rgba(255,230,255,'+o*.8+')';ctx.beginPath();ctx.ellipse(X,Y,30+k*70,(30+k*70)*.5,0,0,7);ctx.stroke();
   ctx.translate(X,Y);ctx.scale(1,.5);ctx.rotate(k*2);ctx.strokeStyle='rgba(190,140,255,'+o*.9+')';ctx.lineWidth=2;ctx.beginPath();for(var i=0;i<6;i++){var a=i*1.047;ctx.lineTo(Math.cos(a)*52,Math.sin(a)*52)}ctx.closePath();ctx.stroke();ctx.beginPath();ctx.arc(0,0,52,0,7);ctx.stroke();ctx.restore();
   ctx.save();ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(X,Y-30,0,X,Y-30,60);g.addColorStop(0,'rgba(255,240,255,'+.8*(1-k*1.6)+')');g.addColorStop(1,'rgba(150,80,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y-30,60,0,7);ctx.fill();ctx.restore()});
  for(var i=1;i<10;i++)(function(i){var t=i/10,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;sfxs(x,y,.45,function(k,X,Y){ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(200,150,255,'+(1-k)*.8+')';ctx.beginPath();ctx.arc(X,Y-30-k*20,3*(1-k)+.5,0,7);ctx.fill();ctx.restore()})})(i)}
 if(TPFX=='B'){
  sfxs(x0,y0,.35,function(k,X,Y){var X1=sx(x1,y1),Y1=sy(x1,y1);ctx.save();ctx.globalCompositeOperation='lighter';ctx.shadowColor='#8cf';ctx.shadowBlur=16;ctx.lineCap='round';for(var j=0;j<2;j++){ctx.strokeStyle=j?'rgba(255,255,255,'+(1-k)+')':'rgba(120,190,255,'+(1-k)*.8+')';ctx.lineWidth=j?2:6;ctx.beginPath();ctx.moveTo(X,Y-30);var n=9;for(var i=1;i<n;i++){var t=i/n;ctx.lineTo(X+(X1-X)*t+R(-14,14),Y-30+(Y1-Y)*t+R(-14,14))}ctx.lineTo(X1,Y1-30);ctx.stroke()}ctx.restore()});
  [[x0,y0,.35],[x1,y1,.5]].forEach(function(q){sfxs(q[0],q[1],q[2],function(k,X,Y){ctx.save();ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(X,Y-30,0,X,Y-30,80);g.addColorStop(0,'rgba(255,255,255,'+(1-k)*.7+')');g.addColorStop(.3,'rgba(140,200,255,'+(1-k)*.5+')');g.addColorStop(1,'rgba(60,120,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y-30,80*(.6+k*.6),0,7);ctx.fill();ctx.strokeStyle='rgba(160,210,255,'+(1-k)+')';ctx.lineWidth=2;for(var i=0;i<8;i++){var a=i*.785+k;ctx.beginPath();ctx.moveTo(X+Math.cos(a)*20,Y-30+Math.sin(a)*20);ctx.lineTo(X+Math.cos(a)*(30+k*60),Y-30+Math.sin(a)*(30+k*60));ctx.stroke()}ctx.restore()})});
  sfxs(x1,y1,.6,function(k,X,Y){ctx.save();ctx.strokeStyle='rgba(140,200,255,'+(1-k)+')';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(X,Y,40+k*110,(40+k*110)*.5,0,0,7);ctx.stroke();ctx.fillStyle='rgba(20,30,50,'+(.35*(1-k))+')';ctx.beginPath();ctx.ellipse(X,Y,50,25,0,0,7);ctx.fill();ctx.restore()})}
 if(TPFX=='C'){
  for(var i=0;i<5;i++)(function(i){var t=i/5,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;sfxs(x,y,.55,function(k,X,Y){var a=(1-k)*(.25+.45*t);tpGhost(X,Y,a);ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(120,60,200,'+(a*.25)+')';ctx.beginPath();ctx.ellipse(X,Y-30,16,34,0,0,7);ctx.fill();ctx.restore()})})(i);
  sfxs(x1,y1,.7,function(k,X,Y){ctx.save();for(var i=0;i<12;i++){var a=i*.52+k,r=20+k*70;ctx.fillStyle='rgba(40,20,60,'+(.55*(1-k))+')';ctx.beginPath();ctx.arc(X+Math.cos(a)*r,Y-20+Math.sin(a)*r*.5-k*20,14*(1-k*.5),0,7);ctx.fill()}ctx.strokeStyle='rgba(170,110,255,'+(1-k)+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(X,Y,40+k*110,(40+k*110)*.5,0,0,7);ctx.stroke();ctx.restore()});
  sfxs(x0,y0,.5,function(k,X,Y){ctx.save();for(var i=0;i<8;i++){var a=i*.785,r=10+k*40;ctx.fillStyle='rgba(40,20,60,'+(.5*(1-k))+')';ctx.beginPath();ctx.arc(X+Math.cos(a)*r,Y-30+Math.sin(a)*r*.5-k*25,12*(1-k*.6),0,7);ctx.fill()}ctx.restore()})}
}

(function(){var _m3=SK.m3;SK.m3=function(r){var x0=P.x,y0=P.y,res=_m3.apply(this,arguments);if(P.dash){var cb=P.dash.cb;P.dash.cb=function(){cb&&cb();try{tpFx(x0,y0,P.x,P.y)}catch(e){}}}return res}})();

/* 하단 룬(R) 칸 숨김 — 룬 창은 오른쪽 위 메뉴/R키로 */
(function(){var st=document.createElement('style');st.textContent='.sk.bsl{display:none!important}';document.head.appendChild(st)})();

