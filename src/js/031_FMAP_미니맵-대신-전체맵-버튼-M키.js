
/* FMAP: 미니맵 대신 전체맵 (버튼 · M키) */
(function(){
 var mm=$('mm');var b=document.createElement('button');b.id='fmb';b.title='전체 지도 (M)';b.textContent='🗺';mm.insertBefore(b,mm.firstChild);
 var o=document.createElement('div');o.id='fmap';o.innerHTML='<button class="x">✕</button><div id="fmt"></div><canvas id="fmc"></canvas><div id="fml"></div><div id="fmh">'+(IS_TOUCH?'화면을 누르면 닫혀요':'M 키 또는 바깥을 누르면 닫혀요')+'</div>';document.body.appendChild(o);
 var on=false,raf=0,q=.7071;
 function bgCol(){var town=P.zone=='town';return (town?'#1a140e':P.map==8?'#0c020a':P.map==11?'#08060c':P.map==10?'#05040a':P.map==9?'#1c1408':P.map==13?'#060f10':P.map==6?'#081006':P.map==7?'#140e06':P.map==4?'#070a1e':P.map==5?'#140406':P.map==3?'#1a0a06':P.map?'#0b1622':'#120c0a')}
 function flCol(i,j,x,y){return (D.bs.has(i+','+j)?(P.map==8?'#c02a90':P.map==11?'#7a5aa8':P.map==10?'#8a88b0':P.map==9?'#e0b040':P.map==13?'#34a1b0':P.map==6?'#7aaa3a':P.map==7?'#d0a040':P.map==4?'#2aa8c8':P.map==5?'#c9a13a':P.map==1?'#2f58a8':P.map==3?'#b04a1a':'#6a2a3a'):(P.map==8?'#5a1a4a':P.map==11?'#3a3448':P.map==10?'#3a3848':P.map==9?'#9a8a60':P.map==13?'#28565c':P.map==6?(swampAt(x+1,y+1)?'#1e4a3a':'#3a5a2a'):P.map==7?'#6a5230':P.map==4?'#3a4a8a':P.map==5?'#7a1a26':P.map==1?'#4a7090':P.map==3?'#7a3420':'#4a3d66'))}
 window.fmTog=function(){on=!on;o.classList.toggle('on',on);if(on)draw();else cancelAnimationFrame(raf)};
 b.onclick=function(e){e.stopPropagation();fmTog()};o.onclick=function(){if(on)fmTog()};
 function draw(){if(!on)return;renderMap($('fmc'),Math.min(innerWidth*.94,900),Math.min(innerHeight*.74,720),false);raf=requestAnimationFrame(draw)}
 window.renderMap=renderMap;function renderMap(cv,CW,CH,SM){var town=P.zone=='town';var dpr=window.devicePixelRatio||1;if(cv.width!=Math.round(CW*dpr)){cv.style.width=CW+'px';cv.style.height=CH+'px';cv.width=Math.round(CW*dpr);cv.height=Math.round(CH*dpr)}var c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
  if(!SM)$('fmt').textContent=town?'🏘️ 마을':'📍 '+MAPS[P.map].n;
  var BG='#0a0706';try{BG=bgCol()}catch(e){}c.fillStyle=BG;c.fillRect(0,0,CW,CH);
  var u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;function acc(x,y){var u=(x-y)*q,v=(x+y)*q;if(u<u0)u0=u;if(u>u1)u1=u;if(v<v0)v0=v;if(v>v1)v1=v}
  if(D){for(var t of D.ft){acc(t[0]*TS,t[1]*TS);acc(t[0]*TS+TS,t[1]*TS+TS);acc(t[0]*TS+TS,t[1]*TS);acc(t[0]*TS,t[1]*TS+TS)}}else{acc(TC-480,TC-480);acc(TC+480,TC+480);acc(TC+480,TC-480);acc(TC-480,TC+480)}
  var pad=SM?6:16,k=Math.min((CW-pad*2)/(u1-u0||1),(CH-pad*2)/(v1-v0||1)),ox=(CW-(u1-u0)*k)/2,oy=(CH-(v1-v0)*k)/2;if(SM){k=CW/(window.PMVIEW||1300);var pu=(P.x-P.y)*q,pv=(P.x+P.y)*q;ox=CW/2-(pu-u0)*k;oy=CH/2-(pv-v0)*k}
  function px(x,y){return ox+((x-y)*q-u0)*k}function py(x,y){return oy+((x+y)*q-v0)*k}
  function quad(x,y,w,col){c.fillStyle=col;c.beginPath();c.moveTo(px(x,y),py(x,y));c.lineTo(px(x+w,y),py(x+w,y));c.lineTo(px(x+w,y+w),py(x+w,y+w));c.lineTo(px(x,y+w),py(x,y+w));c.closePath();c.fill()}
  function dot(x,y,r,col,ol){c.fillStyle=col;c.beginPath();c.arc(px(x,y),py(x,y),r,0,7);c.fill();if(ol){c.strokeStyle=ol;c.lineWidth=1.2;c.stroke()}}
  function star(x,y,r,col){var X=px(x,y),Y=py(x,y);c.beginPath();for(var n=0;n<10;n++){var rr=n%2?r*.45:r,a=-Math.PI/2+n*Math.PI/5;c.lineTo(X+Math.cos(a)*rr,Y+Math.sin(a)*rr)}c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#000';c.lineWidth=1;c.stroke()}
  var leg=[];
  if(D){if(SM){var ck=P.map+'|'+D.ft.length+'|'+D.dr.size+'|'+k.toFixed(4)+'|'+dpr,FC=window.__pmFC;if(!FC||FC.key!==ck||FC.D!==D){var mg=4,cw2=(u1-u0)*k+mg*2,ch2=(v1-v0)*k+mg*2,oc=document.createElement('canvas');oc.width=Math.ceil(cw2*dpr);oc.height=Math.ceil(ch2*dpr);var oc2=oc.getContext('2d');oc2.setTransform(dpr,0,0,dpr,0,0);
     var cpx=function(x,y){return mg+((x-y)*q-u0)*k},cpy=function(x,y){return mg+((x+y)*q-v0)*k},cq=function(x,y,w,col){oc2.fillStyle=col;oc2.beginPath();oc2.moveTo(cpx(x,y),cpy(x,y));oc2.lineTo(cpx(x+w,y),cpy(x+w,y));oc2.lineTo(cpx(x+w,y+w),cpy(x+w,y+w));oc2.lineTo(cpx(x,y+w),cpy(x,y+w));oc2.closePath();oc2.fill()};
     for(var t3 of D.ft){var i3=t3[0],j3=t3[1],x3=i3*TS,y3=j3*TS,fc3='#4a3d66';try{fc3=flCol(i3,j3,x3,y3)}catch(e){}cq(x3-.3,y3-.3,TS+.6,fc3)}for(var dk3 of D.dr){var ij3=dk3.split(',').map(Number);cq(ij3[0]*TS,ij3[1]*TS,TS,'#d33')}
     FC=window.__pmFC={key:ck,D:D,cv:oc,mg:mg,w:cw2,h:ch2}}c.drawImage(FC.cv,ox-FC.mg,oy-FC.mg,FC.w,FC.h)}
   else{for(var t2 of D.ft){var i=t2[0],j=t2[1],x=i*TS,y=j*TS,fc='#4a3d66';try{fc=flCol(i,j,x,y)}catch(e){}quad(x-.3,y-.3,TS+.6,fc)}for(var dk of D.dr){var ij=dk.split(',').map(Number);quad(ij[0]*TS,ij[1]*TS,TS,'#d33')}}
   for(var l of loot)if(l.k=='i'&&l.it.rar>=3)star(l.x,l.y,SM?4:5,RAR[l.it.rar].c);
   for(var m of mon)if(!m.dead){if(m.boss)dot(m.x,m.y,7,'#e5f','#fff');else if(m.el)dot(m.x,m.y,4.5,'#fc3','#a00');else dot(m.x,m.y,SM?3:2.6,'#f44')}
   var bs=mon.find(function(m){return m.boss&&!m.dead});if(bs&&!SM){c.font='bold 12px sans-serif';c.textAlign='center';c.fillStyle='#f6c8ff';c.fillText('👑 '+bs.name,px(bs.x,bs.y),py(bs.x,bs.y)-12)}
   leg=['<span><i style="background:#f44"></i>몬스터</span>','<span><i style="background:#fc3"></i>정예</span>','<span><i style="background:#e5f"></i>보스</span>','<span><i style="background:#d33;border-radius:2px"></i>문</span>','<span style="color:#ff8a2a">★</span><span>전설·신화 드랍</span>']}
  else{c.strokeStyle='#8a6a3a';c.lineWidth=2;c.fillStyle='#2a2016';c.beginPath();c.arc(px(TC,TC),py(TC,TC),430*k,0,7);c.fill();c.stroke();dot(TC,TC,5,'#fa4');c.font='bold 12px sans-serif';c.textAlign='center';
   for(var n of NPCS){dot(n.x,n.y,SM?3:5,'#6cf','#000');if(!SM){c.fillStyle='#e8dcc0';c.fillText(n.name||'',px(n.x,n.y),py(n.x,n.y)-9)}}leg=['<span><i style="background:#6cf"></i>NPC</span>','<span><i style="background:#fa4"></i>모닥불</span>']}
  if(window.TPORT&&!town){dot(TPORT.x,TPORT.y,SM?4:6,'#7fd0ff','#fff')}
  if(window.FEV&&!town){try{FEV.mapMarks(c,px,py,SM)}catch(e){}}
  var X=px(P.x,P.y),Y=py(P.x,P.y),a=P.face,dx=Math.cos(a)-Math.sin(a),dy=Math.cos(a)+Math.sin(a),L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
  c.save();c.shadowColor='#fff';c.shadowBlur=10;c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=1.2;c.beginPath();c.moveTo(X+ux*10,Y+uy*10);c.lineTo(X-ux*6-uy*6,Y-uy*6+ux*6);c.lineTo(X-ux*6+uy*6,Y-uy*6-ux*6);c.closePath();c.fill();c.stroke();c.restore();
  if(!SM)$('fml').innerHTML='<span><i style="background:#fff"></i>나</span>'+leg.join('')}
 addEventListener('keydown',function(e){if(on&&e.code=='Escape'){fmTog();e.stopImmediatePropagation()}},true);
})();
