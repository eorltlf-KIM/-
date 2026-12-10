
/* TPORT: 보스 처치 후 마을로 가는 포탈 (왕들의 무덤 제외) */
(function(){
 window.TPORT=null;
 var _k=kill;kill=function(m){var was=m&&m.dead,mp=P.map,r=_k.apply(this,arguments);
  if(m&&m.boss&&!was&&m.dead&&P.zone=='field'&&mp!==11&&mp!==12&&!m.alt){var x=m.x,y=m.y;setTimeout(function(){if(P.zone!='field'||P.map!==mp||TPORT)return;var C=[[0,-230],[230,0],[-230,0],[0,230],[165,-165],[-165,165],[165,165],[-165,-165],[0,-150],[150,0],[-150,0],[0,150]];for(var ci=0;ci<C.length;ci++){var nx=m.x+C[ci][0],ny=m.y+C[ci][1];var ok=true;try{ok=!D||walk(nx,ny,20)}catch(e){}if(ok){x=nx;y=ny;break}}TPORT={x:x,y:y,t0:tt,mp:mp};try{sfx('portal')}catch(e){}toast('🌀 마을로 가는 포탈이 열렸습니다','#8cf')},1700)}return r};
 var _gt=goTown;goTown=function(){TPORT=null;return _gt.apply(this,arguments)};
 var _gf=goField;goField=function(){TPORT=null;return _gf.apply(this,arguments)};
 function enter(){TPORT=null;P.goto=null;goTown();toast('🌀 포탈을 타고 마을로 돌아왔습니다','#8cf')}
 setInterval(function(){var t=TPORT;if(!t||P.zone!='field'||P.dead)return;if(P.map!==t.mp){TPORT=null;return}if(t.want&&Math.hypot(P.x-t.x,P.y-t.y)<60)enter()},100);
 function hit(cx,cy){var t=TPORT;if(!t||P.zone!='field'||P.dead||tt-t.t0<.6)return false;var X=sx(t.x,t.y),Y=sy(t.x,t.y),a=cx/ZOOM,b=cy/ZOOM;return Math.abs(a-X)<34&&b>Y-100&&b<Y+16}
 function use(){var t=TPORT;if(Math.hypot(P.x-t.x,P.y-t.y)<110){enter();return}t.want=1;P.atk=false;P.goto={x:t.x,y:t.y,pt:1};ring(t.x,t.y,30,'#8cf')}
 var sw=0;
 addEventListener('pointerdown',function(e){if(e.button||e.target!==cv)return;if(!hit(e.clientX,e.clientY))return;e.stopImmediatePropagation();e.preventDefault();sw=performance.now();use()},true);
 addEventListener('mousedown',function(e){if(performance.now()-sw<500){e.stopImmediatePropagation();e.preventDefault()}},true);
 addEventListener('touchstart',function(e){if(e.target!==cv)return;for(var i=0;i<e.changedTouches.length;i++){var q=e.changedTouches[i];if(hit(q.clientX,q.clientY)){e.stopImmediatePropagation();if(performance.now()-sw>400){sw=performance.now();use()}return}}},{capture:true,passive:false});
 addEventListener('mousemove',function(e){if(e.target!==cv)return;var h=hit(e.clientX,e.clientY);if(h!==cv.__ph){cv.__ph=h;cv.style.cursor=h?'pointer':''}});
 window.drawTPort=function(){var t=TPORT;if(!t)return;try{dTP(t)}catch(e){}};function dTP(t){var X=sx(t.x,t.y),Y=sy(t.x,t.y),a=Math.min(1,(tt-t.t0)/.6),T=tt;ctx.save();ctx.globalAlpha=a;
  ctx.save();ctx.translate(X,Y);ctx.scale(1,.45);ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(0,0,0,0,0,60);g.addColorStop(0,'rgba(120,200,255,.55)');g.addColorStop(1,'rgba(80,140,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,60,0,7);ctx.fill();
   ctx.strokeStyle='rgba(150,215,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,34,0,7);ctx.stroke();ctx.rotate(T*1.2);ctx.setLineDash([8,8]);ctx.beginPath();ctx.arc(0,0,44,0,7);ctx.stroke();ctx.setLineDash([]);ctx.restore();
  ctx.save();ctx.translate(X,Y-40);var h=46*a;ctx.globalCompositeOperation='lighter';var g2=ctx.createRadialGradient(0,0,4,0,0,34);g2.addColorStop(0,'rgba(230,248,255,.95)');g2.addColorStop(.45,'rgba(110,190,255,.7)');g2.addColorStop(1,'rgba(60,110,255,0)');ctx.fillStyle=g2;ctx.beginPath();ctx.ellipse(0,0,24,Math.max(1,h),0,0,7);ctx.fill();
   ctx.lineWidth=2.2;for(var i=0;i<3;i++){ctx.strokeStyle='rgba(190,235,255,'+(.8-i*.2)+')';ctx.beginPath();ctx.ellipse(0,0,22-i*6,Math.max(1,(h-4)-i*10),0,T*3+i*2,T*3+i*2+4.2);ctx.stroke()}
   ctx.globalCompositeOperation='source-over';ctx.strokeStyle='#cfeaff';ctx.lineWidth=2.5;ctx.shadowColor='#6cf';ctx.shadowBlur=12;ctx.beginPath();ctx.ellipse(0,0,25,Math.max(1,h+1),0,0,7);ctx.stroke();ctx.restore();
  if(Math.random()<.4)sparks.push({x:t.x+R(-18,18),y:t.y+R(-6,6),vx:R(-10,10),vy:R(-60,-25),life:.9,t:0,c:Math.random()<.5?'#bfe8ff':'#7fb8ff',r:R(1.2,2.4)});
  ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.strokeText('🌀 마을로',X,Y-96);ctx.fillStyle='#bfe8ff';ctx.fillText('🌀 마을로',X,Y-96);ctx.font='bold 11px sans-serif';var hs=IS_TOUCH?'눌러서 이동':'클릭해서 이동';ctx.strokeText(hs,X,Y-81);ctx.fillStyle='#e0f2ff';ctx.fillText(hs,X,Y-81);ctx.restore()};
})();
