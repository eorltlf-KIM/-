
/* MAP13: 가라앉은 신전 — 물기둥 함정 */
(function(){
 var gt=3;
 var _up=update;update=function(dt){var r=_up.apply(this,arguments);try{
  if(P.zone=='field'&&P.map==13&&D&&D.lay&&D.lay.geyser&&!P.dead){gt-=dt;if(gt<=0){gt=3.4;var ml=MAPS[13].ml[1];for(var i=0;i<2;i++){var a=Math.random()*6.28,d=i?R(40,200):R(0,60),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;if(walk(x,y))bz.push({x:x,y:y,r:72,t:0,dur:1.4,dm:(3+ml*1.6)*1.5,l:ml,ice:1,gy:1})}}}
  else gt=3}catch(e){}return r};
 /* 물기둥 솟는 연출: 터지는 순간 */
 var seen=new WeakSet();setInterval(function(){if(P.map!=13||P.zone!='field')return;for(var i=0;i<bz.length;i++){var z=bz[i];if(z.gy&&!seen.has(z)&&z.t>=z.dur-.06){seen.add(z);(function(z){fx.push({x:z.x,y:z.y,life:.7,t:0,dr:function(k){ctx.save();ctx.globalCompositeOperation='lighter';var h=150*Math.sin(Math.min(1,k*1.6)*Math.PI/1.2),w=26*(1-k*.5);var g=ctx.createLinearGradient(0,-h,0,0);g.addColorStop(0,'rgba(220,250,255,0)');g.addColorStop(.3,'rgba(150,230,255,'+(.7*(1-k))+')');g.addColorStop(1,'rgba(40,140,220,'+(.6*(1-k))+')');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-w,0);ctx.quadraticCurveTo(-w*.4,-h*.6,0,-h);ctx.quadraticCurveTo(w*.4,-h*.6,w,0);ctx.closePath();ctx.fill();ctx.restore()}});for(var q=0;q<14;q++)sparks.push({x:z.x+R(-20,20),y:z.y+R(-10,10),vx:R(-90,90),vy:R(-160,-40),life:.7,t:0,c:q%2?'#bff':'#5af',r:R(2,3.5)})})(z)}}},30);
})();
