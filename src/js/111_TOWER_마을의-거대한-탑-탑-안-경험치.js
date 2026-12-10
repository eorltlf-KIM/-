
/* TOWER: 마을의 거대한 탑 + 탑 안 경험치/드랍 −30% + 탑 몬스터 상자 드랍(탑 안에서만) */
(function(){
 function drawTower(X,Y,hv,n){var T=tt,H=560,bw=78,tw=30;ctx.save();
  /* 그림자 */
  ctx.fillStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.ellipse(X,Y+4,bw+40,30,0,0,7);ctx.fill();
  /* 일식: 탑 꼭대기 너머 가려진 태양 */
  var ex=X,ey=Y-H-70;ctx.save();ctx.globalCompositeOperation='lighter';var cg=ctx.createRadialGradient(ex,ey,30,ex,ey,150);cg.addColorStop(0,'rgba(255,200,120,.55)');cg.addColorStop(.35,'rgba(255,140,60,.22)');cg.addColorStop(1,'rgba(255,100,40,0)');ctx.fillStyle=cg;ctx.beginPath();ctx.arc(ex,ey,150,0,7);ctx.fill();
   for(var i=0;i<14;i++){var a=i/14*6.283+T*.08,l=58+12*Math.sin(T*1.3+i*1.7);ctx.strokeStyle='rgba(255,220,160,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ex+Math.cos(a)*38,ey+Math.sin(a)*38);ctx.lineTo(ex+Math.cos(a)*l,ey+Math.sin(a)*l);ctx.stroke()}ctx.restore();
  if(window.SUNUP){ctx.save();ctx.globalCompositeOperation='lighter';var sg=ctx.createRadialGradient(ex,ey,10,ex,ey,190);sg.addColorStop(0,'rgba(255,250,220,1)');sg.addColorStop(.3,'rgba(255,220,120,.7)');sg.addColorStop(1,'rgba(255,180,60,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.arc(ex,ey,190,0,7);ctx.fill();ctx.restore()}ctx.fillStyle=window.SUNUP?'#fff6d0':'#050308';ctx.beginPath();ctx.arc(ex,ey,38,0,7);ctx.fill();ctx.strokeStyle='rgba(255,230,180,.9)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(ex,ey,38,0,7);ctx.stroke();
  /* 소용돌이 구름 */
  for(var c=0;c<7;c++){var ca=T*.15+c*.9,cr=70+c*14;ctx.fillStyle='rgba(20,12,30,'+(.35-c*.03)+')';ctx.beginPath();ctx.ellipse(ex+Math.cos(ca)*cr*.8,ey+30+Math.sin(ca)*14,cr*.7,18,0,0,7);ctx.fill()}
  /* 탑 몸통 */
  function wAt(h){return bw-(bw-tw)*(h/H)}
  var gL=ctx.createLinearGradient(X-bw,0,X+bw,0);gL.addColorStop(0,'#3a3248');gL.addColorStop(.45,'#272033');gL.addColorStop(1,'#120e18');ctx.fillStyle=gL;ctx.strokeStyle='#07050a';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(X-bw,Y);ctx.lineTo(X-tw,Y-H);ctx.lineTo(X+tw,Y-H);ctx.lineTo(X+bw,Y);ctx.closePath();ctx.fill();ctx.stroke();
  /* 층 띠 */
  for(var h=60;h<H;h+=62){var w=wAt(h);ctx.strokeStyle='rgba(0,0,0,.55)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(X-w,Y-h);ctx.quadraticCurveTo(X,Y-h+6,X+w,Y-h);ctx.stroke();ctx.strokeStyle='rgba(120,100,150,.25)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(X-w,Y-h-2);ctx.quadraticCurveTo(X,Y-h+4,X+w,Y-h-2);ctx.stroke()}
  /* 창문 (보라 빛) */
  for(var k=0;k<8;k++){var wh=110+k*58,ww=wAt(wh),side=k%2?.38:-.38,wx=X+ww*side,fl=.55+.45*Math.sin(T*2+k*1.9);ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(180,110,255,'+(.25*fl)+')';ctx.beginPath();ctx.arc(wx,Y-wh,14,0,7);ctx.fill();ctx.restore();ctx.fillStyle='rgba(210,160,255,'+(.6+.4*fl)+')';ctx.fillRect(wx-3,Y-wh-9,6,16)}
  /* 꼭대기 첨탑 */
  ctx.fillStyle='#1a1422';ctx.beginPath();ctx.moveTo(X-tw-6,Y-H);ctx.lineTo(X,Y-H-48);ctx.lineTo(X+tw+6,Y-H);ctx.closePath();ctx.fill();ctx.stroke();
  /* 입구: 소용돌이 문 */
  var dw=30,dh=70;ctx.fillStyle='#0a0610';ctx.beginPath();ctx.moveTo(X-dw,Y-2);ctx.lineTo(X-dw,Y-dh+dw);ctx.arc(X,Y-dh+dw,dw,Math.PI,0);ctx.lineTo(X+dw,Y-2);ctx.closePath();ctx.fill();
  ctx.save();ctx.beginPath();ctx.moveTo(X-dw+3,Y-2);ctx.lineTo(X-dw+3,Y-dh+dw);ctx.arc(X,Y-dh+dw,dw-3,Math.PI,0);ctx.lineTo(X+dw-3,Y-2);ctx.closePath();ctx.clip();ctx.globalCompositeOperation='lighter';var dg=ctx.createRadialGradient(X,Y-30,2,X,Y-30,44);dg.addColorStop(0,'rgba(240,210,255,.9)');dg.addColorStop(.4,'rgba(150,80,255,.6)');dg.addColorStop(1,'rgba(60,20,140,0)');ctx.fillStyle=dg;ctx.fillRect(X-dw,Y-dh,dw*2,dh);
   ctx.strokeStyle='rgba(230,200,255,.7)';ctx.lineWidth=2;for(var r=0;r<3;r++){ctx.beginPath();ctx.ellipse(X,Y-30,18-r*5,26-r*7,0,-T*2.5+r*2,-T*2.5+r*2+4);ctx.stroke()}ctx.restore();
  ctx.strokeStyle=hv?'#ffd94a':'#7a5aa8';ctx.lineWidth=hv?3:2;ctx.beginPath();ctx.moveTo(X-dw,Y-2);ctx.lineTo(X-dw,Y-dh+dw);ctx.arc(X,Y-dh+dw,dw,Math.PI,0);ctx.lineTo(X+dw,Y-2);ctx.stroke();
  if(Math.random()<.3)sparks.push({x:n.x+R(-20,20),y:n.y+R(-6,6),vx:R(-10,10),vy:R(-50,-20),life:1,t:0,c:'#c9a0ff',r:R(1.2,2.2)});
  /* 이름표 */
  ctx.textAlign='center';ctx.font=(hv?'bold ':'')+(14*(window.FZ||1))+'px Georgia,serif';var t='🌑 태양을 가리는 탑',w=ctx.measureText(t).width+20,ny=Y-dh-28;ctx.fillStyle='#120a1ce6';ctx.fillRect(X-w/2,ny-14,w,22);ctx.strokeStyle=hv?'#ffd94a':'#9a6ad0';ctx.lineWidth=1.5;ctx.strokeRect(X-w/2,ny-14,w,22);ctx.fillStyle=hv?'#ffe08a':'#e0c8ff';ctx.fillText(t,X,ny+2);
  ctx.font=(11*(window.FZ||1))+'px sans-serif';ctx.fillStyle='#c8b0e0';ctx.fillText(P.lvl>=60?'— 클릭해서 입장 —':'— Lv.60부터 —',X,ny+20);
  ctx.restore()}
 var _dn=drawNpc;drawNpc=function(n){if(n&&n.id=='rift'){var X=sx(n.x,n.y),Y=sy(n.x,n.y),hv=npcAt(mx,my)===n;drawTower(X,Y,hv,n);return}return _dn.apply(this,arguments)};
 var _na=npcAt;npcAt=function(a,b){if(P.zone=='town'){var n=NPCS.find(function(q){return q.id=='rift'});if(n){var X=sx(n.x,n.y),Y=sy(n.x,n.y);if(Math.abs(a-X)<70&&b>Y-150&&b<Y+16)return n}}return _na.apply(this,arguments)};
 /* 탑 상자 드랍률(%) — 층이 높을수록 상승: 일반·정예·수호자 */
 window.tbR=function(f){f=Math.max(1,f||1);var r=function(v){return Math.round(v*100)/100};return [r(Math.min(3,.4*(1+.1*f))),r(Math.min(25,4*(1+.1*f))),r(Math.min(100,25+3*f))]};
 /* 탑 안 경험치·드랍 −30%, 탑의 상자는 탑 안에서만 */
 var _k=kill;kill=function(m){if(!m||m.dead)return _k.apply(this,arguments);var inT=P.map==12&&P.zone=='field',sv=null,n0=loot.length;
  if(inT&&typeof S!='undefined'&&S){sv=S.xp||0;S.xp=((1+sv/100)*.7-1)*100}
  var r;try{r=_k.apply(this,arguments)}finally{if(sv!==null)S.xp=sv}
  if(inT){for(var i=loot.length-1;i>=n0;i--){var l=loot[i];if(!l)continue;if((l.k=='i'&&!(l.it&&l.it.ty=='tbox'))||l.k=='r'){if(Math.random()<.3)loot.splice(i,1)}}
   if(m.rf||m.rfg){var f=(window.RIFT&&RIFT.f)||1,q=tbR(f),ch=(m.rfg?q[2]:m.el?q[1]:q[0])/100;if(Math.random()<ch&&STK.tbox){loot.push({k:'i',x:m.x+R(-20,20),y:m.y+R(-20,20),it:Object.assign({scr:1,ty:'tbox',n:1,slot:'scr'},STK.tbox),t:0});txt(m.x,m.y-56,'📦 탑의 상자!','#c9a0ff')}}}
  return r};
})();
