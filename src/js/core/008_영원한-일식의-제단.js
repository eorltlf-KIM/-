/* ===================== 영원한 일식의 제단 ===================== */
var _mapUpd10=mapUpd;mapUpd=function(dt){_mapUpd10(dt);if(!D||P.zone!='field'||!D.lay||!D.lay.eclipse)return;
 D.ecT=(D.ecT??16)-dt;D.ecA=D.ecA||0;
 if(!D.ecl){if(D.ecT<=2.5&&!D.ecW){D.ecW=1;toast('🌑 검은 태양이 빛을 삼키려 합니다…','#b8b0ff')}if(D.ecT<=0){D.ecl=7;D.ecW=0;D.ecH=.6;toast('🌑 개기일식 — 몬스터가 광폭해집니다','#d0c8ff')}}
 else{D.ecl-=dt;D.ecH-=dt;if(D.ecH<=0){D.ecH=1.3;const ml=MAPS[P.map].ml[1];for(let i=0;i<2;i++){const a=Math.random()*6.28,d=i?R(60,200):R(0,40),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;if(walk(x,y))bz.push({x,y,r:80,t:0,dur:1.2,dm:(3+ml*1.6)*2.2,l:ml,vo:1})}}
  if(D.ecl<=0){D.ecl=0;D.ecT=20;toast('☀ 일식이 지나갔습니다','#cfd')}}
 D.ecA+=((D.ecl?1:0)-D.ecA)*Math.min(1,dt*1.5)};
var _hurt10=hurt;hurt=function(a,l){return _hurt10(D&&D.ecl?a*1.4:a,l)};
function drawEclSky(){const k=(D&&D.ecA)||0,cx=W*.8,cy=H*.2,r=30;ctx.save();
 ctx.globalCompositeOperation='lighter';const cr=r*(2.1+k*1.4)+Math.sin(tt*1.3)*3,g=ctx.createRadialGradient(cx,cy,r*.95,cx,cy,cr);g.addColorStop(0,'rgba(235,235,255,'+(.55+k*.25)+')');g.addColorStop(.25,'rgba(170,160,255,'+(.22+k*.18)+')');g.addColorStop(1,'rgba(60,40,140,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,cr,0,7);ctx.fill();
 ctx.strokeStyle='rgba(230,230,255,'+(.25+k*.25)+')';ctx.lineWidth=1.2;for(let i=0;i<14;i++){const a=i/14*6.283+tt*.05,l=r*(1.3+.5*Math.sin(tt*.8+i*1.7))*(1+k*.6);ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r*1.05,cy+Math.sin(a)*r*1.05);ctx.lineTo(cx+Math.cos(a)*l,cy+Math.sin(a)*l);ctx.stroke()}
 ctx.globalCompositeOperation='source-over';ctx.fillStyle='#000';ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();
 if(k>.01){const v=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.75);v.addColorStop(0,'rgba(10,0,30,0)');v.addColorStop(1,'rgba(20,6,50,'+(.5*k)+')');ctx.fillStyle=v;ctx.fillRect(0,0,W,H)}
 ctx.restore()}

