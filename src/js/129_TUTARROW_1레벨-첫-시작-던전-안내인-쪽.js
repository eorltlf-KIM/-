
/* TUTARROW: 1레벨 첫 시작 — 던전 안내인 쪽 화살표 가이드 */
(function(){
 var went=false;
 function on(){if(P.zone=='field')went=true;return !(window.TOUR&&TOUR()&&!TOUR().done)&&P.zone=='town'&&!went&&P.lvl<=1&&(P.kills||0)==0&&!P.dead&&$('npc').classList.contains('hid')&&(!window.skLearned||!!skLearned())}
 function chev(x,y,a,s,al,col){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.globalAlpha=al;ctx.fillStyle=col;ctx.strokeStyle='#000';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(14*s,0);ctx.lineTo(-8*s,-12*s);ctx.lineTo(-3*s,0);ctx.lineTo(-8*s,12*s);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore()}
 var _d=draw;draw=function(){var r=_d.apply(this,arguments);try{if(!on())return r;var n=NPCS.find(function(q){return q.id=='guide'});if(!n)return r;
  ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  var t=tt,PX=sx(P.x,P.y),PY=sy(P.x,P.y),NX=sx(n.x,n.y),NY=sy(n.x,n.y),dx=NX-PX,dy=NY-PY,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx),uf=getComputedStyle(document.body).getPropertyValue('--uif')||'sans-serif';
  /* 바닥 화살표 줄 */
  if(d>110){var k=Math.min(5,Math.floor((d-80)/60));for(var i=0;i<k;i++){var u=((i+(t*1.6)%1)/k),px=PX+dx*(.12+u*.72),py=PY+dy*(.12+u*.72);chev(px,py,a,1.1,Math.sin(u*Math.PI)*.9,'#ffd94a')}}
  /* 안내인 위 튀는 화살표 */
  var onS=NX>20&&NX<W-20&&NY>60&&NY<H-20;
  if(onS){var by=Math.max(46,NY-150)-Math.abs(Math.sin(t*4))*16+(NY-150<46?16:0);ctx.save();ctx.shadowColor='#ffb02a';ctx.shadowBlur=16;chev(NX,by,Math.PI/2,1.9,1,'#ffd94a');ctx.restore();
   var tx='⚔ 여기서 사냥터 입장!';ctx.font='bold 15px '+uf;ctx.textAlign='center';var w=ctx.measureText(tx).width+20;ctx.fillStyle='#1a1208ee';ctx.strokeStyle='#ffd94a';ctx.lineWidth=1.5;var ly=by-46<26?by+44:by-46;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(NX-w/2,ly-14,w,26,7);else ctx.rect(NX-w/2,ly-14,w,26);ctx.fill();ctx.stroke();ctx.fillStyle='#ffe9a8';ctx.fillText(tx,NX,ly+5)}
  else{/* 화면 밖이면 가장자리 화살표 */var cx=W/2,cy=H/2,ea=Math.atan2(NY-cy,NX-cx),m=40,ex=Math.max(m,Math.min(W-m,cx+Math.cos(ea)*W)),ey=Math.max(80,Math.min(H-m,cy+Math.sin(ea)*H));var pul=1+Math.sin(t*6)*.12;ctx.save();ctx.shadowColor='#ffb02a';ctx.shadowBlur=14;chev(ex,ey,ea,2*pul,1,'#ffd94a');ctx.restore();ctx.font='bold 13px '+uf;ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.strokeText('던전 안내인',ex-Math.cos(ea)*38,ey-Math.sin(ea)*38+4);ctx.fillStyle='#ffe9a8';ctx.fillText('던전 안내인',ex-Math.cos(ea)*38,ey-Math.sin(ea)*38+4)}
  ctx.restore()}catch(e){}return r};
})();
