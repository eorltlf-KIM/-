/* ===== 마나 분신 (마나운용 6번째, 슬롯 7) ===== */
(function(){
 function dur(r){return 8+r}function bm(r){return .45+(r-1)*.1}function brm(r){return 1.2+(r-1)*.15}function exm(r){return 2+(r-1)*.25}
 TREE.staff.nodes.push({id:'m8',n:'마나 분신',act:8,cd:22,mp:30,max:5,d:function(r){r=Math.max(r,1);return '내 옆에 마나로 된 분신을 '+dur(r)+'초 동안 불러냅니다. 분신은 나를 따라다니며 가까운 적(거리 480)에게 0.45초마다(공격 속도 적용) 마나탄(기본공격의 '+Math.round(bm(r)*100)+'%)을 쏘고, 4번째 공격마다 마나 폭발(범위 90, '+Math.round(brm(r)*100)+'%)을 일으킵니다. 사라질 때 터지며 주변(범위 130)에 '+Math.round(exm(r)*100)+'% 피해 · 분신은 1개까지(다시 쓰면 새로 소환) · 몬스터에게 공격받지 않음'}});
 SKG.m8='<defs><radialGradient id="m8g" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#e8fbff"/><stop offset="1" stop-color="#3aa8ff" stop-opacity=".2"/></radialGradient></defs><path d="M30 12 q-6 0 -7 7 l-5 22 h24 l-5 -22 q-1 -7 -7 -7z" fill="url(#m8g)" stroke="#9fe0ff" stroke-width="1.2" opacity=".75"/><circle cx="27.5" cy="19" r="1.3" fill="#fff"/><circle cx="32.5" cy="19" r="1.3" fill="#fff"/><path d="M18 10 q-7 0 -8 8 l-5 24 h26 l-5 -24 q-1 -8 -8 -8z" fill="#2a3a6a" stroke="#cfe0ff" stroke-width="1.4"/><circle cx="15.5" cy="18" r="1.4" fill="#7ef"/><circle cx="20.5" cy="18" r="1.4" fill="#7ef"/><path d="M43 8 L39 40" stroke="#9fe0ff" stroke-width="2"/><circle cx="43" cy="7" r="3" fill="#bff"/>';
 window.CLONE=null;
 try{STDEF.push(['clone','👥','마나 분신',0,function(){return CLONE?CLONE.t:0}])}catch(e){}
 function fxAt(x,y,rr,col){ring(x,y,rr,col);for(var i=0;i<18;i++)sparks.push({x:x,y:y,vx:R(-140,140),vy:R(-140,140),life:.6,t:0,c:col,r:R(1.5,3)})}
 function explode(C){var r=C.r;for(var q=0;q<mon.length;q++){var e=mon[q];if(!e.dead&&hyp(e.x-C.x,e.y-C.y)<130+e.r)(window.dmgNL||dmg)(e,exm(r),30)}fxAt(C.x,C.y,130,'#7ef');
  fx.push({x:C.x,y:C.y,life:.5,t:0,dr:function(k){ctx.save();ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(0,-20,0,0,-20,110*(.4+k));g.addColorStop(0,'rgba(220,250,255,'+(.8*(1-k))+')');g.addColorStop(1,'rgba(80,180,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,-20,110*(.4+k),0,7);ctx.fill();ctx.restore()}});try{sfx('boom')}catch(_){}}
 SK.m8=function(r){if(CLONE){CLONE.t=0;explode(CLONE)}var a=P.face+1.6,x=P.x+Math.cos(a)*70,y=P.y+Math.sin(a)*70;if(D&&!walk(x,y,14)){x=P.x;y=P.y}
  CLONE={x:x,y:y,r:r,t:dur(r),T:dur(r),cd:.3,n:0,face:P.face,t0:tt,mv:0};fxAt(x,y,70,'#9fe8ff');try{sfx('portal')}catch(_){}};
 function near(C){var b=null,bd=480;for(var q=0;q<mon.length;q++){var e=mon[q];if(e.dead||(e.alt&&e.hp<=0))continue;var d=hyp(e.x-C.x,e.y-C.y);if(d<bd){bd=d;b=e}}return b}
 function tick(dt){var C=CLONE;if(!C)return;if(P.zone!='field'||P.dead){CLONE=null;return}C.t-=dt;if(C.t<=0){CLONE=null;explode(C);return}
  var a=P.face+1.6,gx=P.x+Math.cos(a)*70,gy=P.y+Math.sin(a)*70,dx=gx-C.x,dy=gy-C.y,d=hyp(dx,dy);
  if(d>400){C.x=gx;C.y=gy;fxAt(gx,gy,40,'#9fe8ff')}else if(d>12){var sp=Math.min(d,(260+d*2)*dt);var nx=C.x+dx/d*sp,ny=C.y+dy/d*sp;C.x=nx;C.y=ny;C.mv=Math.min(1,C.mv+dt*4)}else C.mv=Math.max(0,C.mv-dt*4);
  var tg=near(C);if(tg)C.face=Math.atan2(tg.y-C.y,tg.x-C.x);else C.face=P.face;C.cd-=dt;C.cast=Math.max(0,(C.cast||0)-dt);
  if(tg&&C.cd<=0){C.cd=.45/(1+Math.max(0,(S&&S.aspd)||0)/100);C.n++;C.cast=.18;if(C.n%4==0){var bx=tg.x,by=tg.y;for(var q=0;q<mon.length;q++){var e=mon[q];if(!e.dead&&hyp(e.x-bx,e.y-by)<90+e.r)(window.dmgNL||dmg)(e,brm(C.r),20)}
    fx.push({x:bx,y:by,life:.45,t:0,dr:function(k){ctx.save();ctx.globalCompositeOperation='lighter';ctx.scale(1,.5);ctx.strokeStyle='rgba(170,235,255,'+(1-k)+')';ctx.lineWidth=4*(1-k)+1;ctx.beginPath();ctx.arc(0,0,90*Math.min(1,k*2.5),0,7);ctx.stroke();var g=ctx.createRadialGradient(0,0,0,0,0,90);g.addColorStop(0,'rgba(200,245,255,'+(.6*(1-k))+')');g.addColorStop(1,'rgba(80,170,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,90,0,7);ctx.fill();ctx.restore()}});try{sfx('eqW')}catch(_){}}
   else{var n0=proj.length;shoot(C.face,{speed:560,mult:bm(C.r),aoe:40,col:'#7ef',r:6,life:.95});var p=proj[n0];if(p){p.x=C.x+Math.cos(C.face)*14;p.y=C.y+Math.sin(C.face)*14}}}}
 var _up=update;update=function(dt){var r=_up.apply(this,arguments);try{tick(dt)}catch(e){}return r};
 ['goTown','goField','buildDungeon'].forEach(function(k){var o=window[k];if(typeof o!='function')return;window[k]=function(){CLONE=null;return o.apply(this,arguments)}});
 function drawC(){var C=CLONE;if(!C)return;var X=sx(C.x,C.y),Y=sy(C.x,C.y),T=tt,life=C.t/C.T,fade=Math.min(1,(tt-C.t0)/.3)*(C.t<.6?C.t/.6:1),bob=Math.sin(T*3)*1.5,fl=Math.cos(C.face)-Math.sin(C.face)<0?-1:1;
  ctx.save();ctx.globalAlpha=fade;
  ctx.save();ctx.translate(X,Y);ctx.scale(1,.45);var g=ctx.createRadialGradient(0,0,0,0,0,30);g.addColorStop(0,'rgba(120,210,255,.55)');g.addColorStop(1,'rgba(60,140,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,30,0,7);ctx.fill();
  ctx.strokeStyle='rgba(160,230,255,.5)';ctx.lineWidth=1.5;ctx.setLineDash([5,5]);ctx.rotate(T);ctx.beginPath();ctx.arc(0,0,22,0,7);ctx.stroke();ctx.setLineDash([]);ctx.restore();
  ctx.translate(X,Y-2+bob);ctx.scale(fl,1);ctx.globalCompositeOperation='lighter';
  var rb=ctx.createLinearGradient(0,-60,0,0);rb.addColorStop(0,'rgba(170,230,255,.75)');rb.addColorStop(1,'rgba(40,110,255,.25)');ctx.fillStyle=rb;
  var sw=Math.sin(T*8)*C.mv*2;ctx.beginPath();ctx.moveTo(-6,-50);ctx.quadraticCurveTo(-14,-28,-14+sw,-2);ctx.lineTo(-6,0);ctx.lineTo(0,-3);ctx.lineTo(6,0);ctx.lineTo(14-sw,-2);ctx.quadraticCurveTo(14,-28,6,-50);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(0,-66);ctx.quadraticCurveTo(11,-58,10,-44);ctx.lineTo(-10,-44);ctx.quadraticCurveTo(-11,-58,0,-66);ctx.fill();
  ctx.strokeStyle='rgba(210,245,255,.85)';ctx.lineWidth=1.2;ctx.stroke();
  ctx.fillStyle='rgba(10,20,50,.6)';ctx.globalCompositeOperation='source-over';ctx.beginPath();ctx.ellipse(1,-50,6,5,0,0,7);ctx.fill();ctx.globalCompositeOperation='lighter';
  ctx.fillStyle='#e8fdff';ctx.shadowColor='#7ef';ctx.shadowBlur=8;ctx.fillRect(-2,-51,2.2,2);ctx.fillRect(3,-51,2.2,2);
  var cs=C.cast>0?C.cast/.18:0,sa=-.25-cs*.6;ctx.save();ctx.translate(9,-30);ctx.rotate(sa);ctx.strokeStyle='rgba(190,240,255,.9)';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(0,22);ctx.lineTo(0,-30);ctx.stroke();
  var og=ctx.createRadialGradient(0,-33,0,0,-33,10+cs*8);og.addColorStop(0,'rgba(255,255,255,.95)');og.addColorStop(.5,'rgba(130,230,255,.7)');og.addColorStop(1,'rgba(60,150,255,0)');ctx.fillStyle=og;ctx.beginPath();ctx.arc(0,-33,10+cs*8,0,7);ctx.fill();ctx.restore();
  ctx.shadowBlur=0;ctx.restore();
  if(Math.random()<.35)sparks.push({x:C.x+R(-12,12),y:C.y+R(-6,6),vx:R(-8,8),vy:R(-50,-20),life:.8,t:0,c:'#9fe8ff',r:R(1,2.2)});
  var tx=Math.ceil(C.t)+'s';ctx.save();ctx.font='bold 11px '+(getComputedStyle(document.body).getPropertyValue('--uif')||'sans-serif');ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.strokeText(tx,X,Y-78);ctx.fillStyle='#bff0ff';ctx.fillText(tx,X,Y-78);ctx.restore()}
 var hk=0;function hook(){if(hk||!window.FEV)return;hk=1;var _dl=FEV.drawList;FEV.drawList=function(L){_dl(L);if(CLONE&&P.zone=='field')L.push({d:CLONE.x+CLONE.y,f:function(){try{drawC()}catch(e){}}})}}
 setInterval(hook,500);
})();

