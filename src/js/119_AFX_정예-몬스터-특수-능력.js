
/* AFX: 정예 몬스터 특수 능력 */
(function(){
 var A={fast:{n:'신속',c:'#7fe8ff',d:'이동 속도 +45%'},burn:{n:'화염 오라',c:'#ff8a4a',d:'가까이 있으면 계속 화상 피해'},shield:{n:'보호막',c:'#8ab8ff',d:'체력 50%만큼 보호막 — 먼저 깎아야 함'},split:{n:'분열',c:'#c8ff6a',d:'죽으면 작은 분신 2마리'},blink:{n:'순간이동',c:'#d08aff',d:'4.5초마다 내 곁으로 순간이동'},regen:{n:'재생',c:'#6aff9a',d:'2초간 안 맞으면 초당 체력 4% 회복'},frost:{n:'냉기 폭발',c:'#a8e0ff',d:'죽으면 1.2초 뒤 주변 얼음 폭발'}};
 window.AFX=A;var K=Object.keys(A);
 function roll(m){var n=(P.map==12)?2:m.l>=50?2:1;var ks=K.slice(),r=[];while(r.length<n&&ks.length){var i=Math.floor(Math.random()*ks.length);r.push(ks.splice(i,1)[0])}return r}
 function apply(m){m.afx=roll(m);m.lh=0;m.at=0;m.bt=R(2,4.5);
  if(m.afx.indexOf('fast')>=0)m.t=Object.assign({},m.t,{sp:m.t.sp*1.45});
  if(m.afx.indexOf('shield')>=0){m.shd=m.shdM=Math.round(m.mh*.5)}}
 var _mk=mkMon;mkMon=function(t,ml,el,x,y,boss){var n0=mon.length;var r=_mk.apply(this,arguments);try{var m=mon[mon.length-1];if(mon.length>n0&&m&&m.el&&!m.boss&&!m.alt&&!m.gob&&!m.rfg&&ml>=8&&P.zone=='field'&&P.map!==1&&P.map!==0)apply(m)}catch(e){}return r};
 var _dm=dmg;dmg=function(m){if(!m||m.dead)return _dm.apply(this,arguments);m.lh=tt;if(m.shd>0){var h0=m.hp,s0=m.shd;m.hp+=s0;var r=_dm.apply(this,arguments);if(m.dead||m.hp<=0)return r;var lost=h0+s0-m.hp,ab=Math.min(s0,lost);m.shd=s0-ab;m.hp=h0-(lost-ab);if(m.shd<=0&&s0>0){m.shd=0;ring(m.x,m.y,50,'#8ab8ff');txt(m.x,m.y-m.r-26,'보호막 파괴!','#8ab8ff');for(var i=0;i<14;i++)sparks.push({x:m.x,y:m.y-20,vx:R(-140,140),vy:R(-140,60),life:.6,t:0,c:'#bcd8ff',r:2.5})}return r}return _dm.apply(this,arguments)};
 var _k=kill;kill=function(m){var x0=P.xp,lv0=P.lvl,r=_k.apply(this,arguments);try{if(m&&m.afx){var g=P.xp-x0;if(P.lvl==lv0&&g>0)P.xp+=Math.round(g*.3*m.afx.length);var ml=m.l,mx=m.x,my=m.y;
   if(m.afx.indexOf('split')>=0){for(var i=0;i<2;i++){var a=Math.random()*6.28,x=mx+Math.cos(a)*30,y=my+Math.sin(a)*30;_mk(m.t,ml,false,x,y);var c=mon[mon.length-1];if(c){c.hp=c.mh=Math.round(c.mh*.6);c.r*=.8;c.ag=1;c.name='분열체 '+m.t.n;c.spl=1}}txt(mx,my-40,'분열!','#c8ff6a');ring(mx,my,60,'#c8ff6a')}
   if(m.afx.indexOf('frost')>=0){bz.push({x:mx,y:my,r:115,t:0,dur:1.2,dm:(3+ml*1.6)*1.6,l:ml,ice:1})}}}catch(e){}return r};
 function tick(dt){if(P.zone!='field'||P.dead)return;for(var q=0;q<mon.length;q++){var m=mon[q];if(m.dead||!m.afx)continue;var d=hyp(P.x-m.x,P.y-m.y);
  if(m.afx.indexOf('burn')>=0){m.at-=dt;if(m.at<=0){m.at=.5;if(d<95+m.r&&P.inv_t<=0)hurt(m.dm*.16,m.l)}if(Math.random()<dt*14){var a=Math.random()*6.28,rr=R(20,95);sparks.push({x:m.x+Math.cos(a)*rr,y:m.y+Math.sin(a)*rr,vx:0,vy:R(-50,-20),life:.6,t:0,c:Math.random()<.5?'#ff7a2a':'#ffcf5a',r:R(1.5,3)})}}
  if(m.afx.indexOf('blink')>=0&&(m.ag||d<500)){m.bt-=dt;if(m.bt<=0){m.bt=4.5;if(d>140&&d<700){for(var k=0;k<8;k++){var a2=Math.random()*6.28,nx=P.x+Math.cos(a2)*R(70,110),ny=P.y+Math.sin(a2)*R(70,110);if(walk(nx,ny,m.r)){ring(m.x,m.y,40,'#d08aff');m.x=nx;m.y=ny;m.ag=1;ring(nx,ny,40,'#d08aff');for(var z=0;z<12;z++)sparks.push({x:nx,y:ny-20,vx:R(-90,90),vy:R(-90,90),life:.5,t:0,c:'#e0b0ff',r:2});break}}}}}
  if(m.afx.indexOf('regen')>=0&&tt-m.lh>2&&m.hp<m.mh){m.hp=Math.min(m.mh,m.hp+m.mh*.04*dt);if(Math.random()<dt*3)txt(m.x,m.y-m.r-14,'+','#6aff9a')}}}
 var _up=update;update=function(dt){var r=_up.apply(this,arguments);try{tick(dt)}catch(e){}return r};
 /* 이름 위 특수 능력 표시 + 보호막·오라 */
 window.afxLabel=function(m,X,hy){var Y=sy(m.x,m.y),s=m.r/15*.95*1.25;ctx.save();
  if(m.afx.indexOf('burn')>=0){ctx.save();ctx.translate(X,Y);ctx.scale(1,.5);ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(0,0,10,0,0,95+m.r);g.addColorStop(0,'rgba(255,120,40,0)');g.addColorStop(.75,'rgba(255,100,30,'+(.10+.05*Math.sin(tt*6))+')');g.addColorStop(1,'rgba(255,60,20,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,95+m.r,0,7);ctx.fill();ctx.strokeStyle='rgba(255,140,60,.45)';ctx.lineWidth=2;ctx.setLineDash([8,6]);ctx.lineDashOffset=-tt*30;ctx.beginPath();ctx.arc(0,0,95+m.r,0,7);ctx.stroke();ctx.restore()}
  if(m.shd>0){var k=m.shd/m.shdM;ctx.save();ctx.globalCompositeOperation='lighter';var cy=Y-s*30,rr=s*38;var g2=ctx.createRadialGradient(X,cy,rr*.5,X,cy,rr);g2.addColorStop(0,'rgba(120,170,255,0)');g2.addColorStop(1,'rgba(140,190,255,'+(.18+.22*k)+')');ctx.fillStyle=g2;ctx.beginPath();ctx.arc(X,cy,rr,0,7);ctx.fill();ctx.strokeStyle='rgba(180,215,255,'+(.4+.4*k)+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(X,cy,rr,0,7);ctx.stroke();ctx.restore();
   ctx.fillStyle='#000b';ctx.fillRect(X-18,hy+5,36,3);ctx.fillStyle='#8ab8ff';ctx.fillRect(X-18,hy+5,36*k,3)}
  var parts=m.afx.map(function(a){return A[a]});ctx.font='bold '+(11*FZ)+'px '+(getComputedStyle(document.body).getPropertyValue('--uif')||'sans-serif');ctx.textAlign='left';var gap=6,ws=parts.map(function(p){return ctx.measureText(p.n).width}),tw=ws.reduce(function(a,b){return a+b},0)+gap*(parts.length-1),x=X-tw/2,ty=hy-21;
  ctx.lineWidth=3;ctx.strokeStyle='#000';for(var i=0;i<parts.length;i++){ctx.strokeText(parts[i].n,x,ty);ctx.fillStyle=parts[i].c;ctx.fillText(parts[i].n,x,ty);x+=ws[i]+gap}
  ctx.restore()};
})();
