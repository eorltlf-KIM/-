
/* NPCQ: 상점 NPC 재배치 + 소소한 퀄리티 업(숨쉬기·부드러운 그림자·개별 연출) */
(function(){
 var POS={guide:[-114,-252],gamble:[-40,-600],tomb:[-150,352],smith:[214,214],arch:[-660,-84],stash:[70,250]};
 NPCS.forEach(function(n){var q=POS[n.id];if(q){n.x=TC+q[0];n.y=TC+q[1]}});
 var IDS={guide:1,gamble:1,tomb:1,smith:1,arch:1};
 var FX={smith:{t:0}};
 var _dn=drawNpc;drawNpc=function(n){if(!n||!IDS[n.id]||P.zone!='town')return _dn.apply(this,arguments);var X=sx(n.x,n.y),Y=sy(n.x,n.y),T=tt,sd=(n.x*.013+n.y*.007)%6;
  /* 부드러운 접지 그림자 */
  ctx.save();var g=ctx.createRadialGradient(X,Y,2,X,Y,n.id=='stash'?30:38);g.addColorStop(0,'rgba(0,0,0,.42)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y+1,n.id=='gamble'?60:40,n.id=='gamble'?22:15,0,0,7);ctx.fill();ctx.restore();
  /* 숨쉬기(아주 살짝) */
  ctx.save();if(n.id!='stash'){var b=1+Math.sin(T*1.8+sd)*.012;ctx.translate(X,Y);ctx.scale(1,b);ctx.translate(-X,-Y)}
  var r=_dn.apply(this,arguments);ctx.restore();
  try{fx[n.id]&&fx[n.id](n,X,Y,T,sd)}catch(e){}return r};
 function glow(X,Y,r,c,a){ctx.save();ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(X,Y,1,X,Y,r);g.addColorStop(0,c.replace('A',a));g.addColorStop(1,c.replace('A',0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,r,0,7);ctx.fill();ctx.restore()}
 var fx={
  smith:function(n,X,Y,T){var ph=(T*.62)%1;if(ph<.05&&!FX.smith.hit){FX.smith.hit=1;for(var i=0;i<12;i++)sparks.push({x:n.x+R(8,26),y:n.y+R(-8,8),vx:R(-120,120),vy:R(-180,-40),life:.5,t:0,c:i%2?'#ffd27a':'#ff8a3a',r:R(1,2)});}if(ph>.1)FX.smith.hit=0;
   if(ph<.12)glow(X+18,Y-26,46,'rgba(255,170,80,A)',.5*(1-ph/.12))},
  gamble:function(n,X,Y,T){for(var i=0;i<3;i++){var k=(T*.5+i/3)%1,cx=X-18+i*18,cy=Y-48-k*26;ctx.save();ctx.globalAlpha=Math.sin(k*Math.PI)*.9;ctx.fillStyle='#ffd94a';ctx.beginPath();ctx.ellipse(cx,cy,3.2*Math.abs(Math.cos(T*5+i)),3.2,0,0,7);ctx.fill();ctx.restore()}},
  guide:function(n,X,Y,T){glow(X-30,Y-70,44,'rgba(255,120,60,A)',.18+.06*Math.sin(T*7))},
  tomb:function(n,X,Y,T){for(var i=0;i<4;i++){var k=(T*.35+i/4)%1,wx=X+40+Math.sin(T*1.3+i*2)*12,wy=Y-20-k*60;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.sin(k*Math.PI)*.55;var g=ctx.createRadialGradient(wx,wy,0,wx,wy,6);g.addColorStop(0,'#c8ffd8');g.addColorStop(1,'rgba(80,255,150,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(wx,wy,6,0,7);ctx.fill();ctx.restore()}},
  arch:function(n,X,Y,T){for(var i=0;i<5;i++){var a=T*.9+i*1.257,rx=X+Math.cos(a)*30,ry=Y-60+Math.sin(a)*10+Math.sin(T*2+i)*3;ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(200,160,255,.75)';ctx.beginPath();ctx.arc(rx,ry,1.6,0,7);ctx.fill();ctx.restore()}},
  stash:function(n,X,Y,T){var k=(T*.7)%1;if(k<.35){var a=k/.35,gx=X-12+((Math.floor(T*.7)*37)%24),gy=Y-22;ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.sin(a*Math.PI);ctx.strokeStyle='#fff6c8';ctx.lineWidth=1.3;ctx.beginPath();ctx.moveTo(gx-5,gy);ctx.lineTo(gx+5,gy);ctx.moveTo(gx,gy-5);ctx.lineTo(gx,gy+5);ctx.stroke();ctx.restore()}}
 };
 if(window.SFXD&&!SFXD.clang)SFXD.clang=function(){try{tn(1800,.18,'square',.025);tn(2700,.22,'sine',.03,{at:.01});ns(.08,.04,{f0:4000,f1:2000,ft:'highpass'})}catch(e){}};
})();
