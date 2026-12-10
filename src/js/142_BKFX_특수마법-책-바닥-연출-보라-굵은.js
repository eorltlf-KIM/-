
/* BKFX: 특수마법 책 바닥 연출 — 보라 굵은 빛기둥·보라 마법진·이름표 강조·전용 효과음·화면 테두리 번쩍 */
(function(){
 function isB(l){return l&&l.k=='i'&&l.it&&/^eb_/.test(l.it.ty||'')}
 /* 예전에 떨어진/가진 책도 보라 등급으로 */
 setInterval(function(){try{P.inv.forEach(function(i){if(i&&i.scr&&/^eb_/.test(i.ty)&&i.rar!=5)i.rar=5});loot.forEach(function(l){if(isB(l)&&l.it.rar!=5)l.it.rar=5})}catch(e){}},1000);
 function circle(l){var T=tt;gp(l.x,l.y,function(){ctx.save();ctx.rotate(T*.5);var a=.55+.2*Math.sin(T*3);
   ctx.globalAlpha=a*.35;var g=ctx.createRadialGradient(0,0,4,0,0,46);g.addColorStop(0,'rgba(220,170,255,.9)');g.addColorStop(1,'rgba(140,70,220,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,46,0,7);ctx.fill();
   ctx.globalAlpha=a;ctx.strokeStyle='#c88cff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,40,0,7);ctx.stroke();ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,31,0,7);ctx.stroke();
   ctx.beginPath();for(var i=0;i<=6;i++){var b=i*Math.PI*4/6*1.0+0;var k=i%6,an=k*2*Math.PI/6*2;ctx[i?'lineTo':'moveTo'](Math.cos(an)*31,Math.sin(an)*31)}ctx.stroke();
   ctx.rotate(-T*1.1);ctx.strokeStyle='#e8d0ff';ctx.globalAlpha=a*.8;for(var i=0;i<8;i++){var an=i*Math.PI/4;ctx.beginPath();ctx.moveTo(Math.cos(an)*35,Math.sin(an)*35);ctx.lineTo(Math.cos(an)*40,Math.sin(an)*40);ctx.stroke()}
   ctx.restore()})}
 function beam(l){var X=sx(l.x,l.y),Y=sy(l.x,l.y),T=tt,bh=Math.min(360,90+(l.t||0)*900),bw=34;ctx.save();ctx.globalCompositeOperation='lighter';
   var g=ctx.createLinearGradient(0,Y-bh,0,Y);g.addColorStop(0,'rgba(200,140,255,0)');g.addColorStop(.6,'rgba(200,140,255,.45)');g.addColorStop(1,'rgba(230,200,255,.9)');
   var gh=ctx.createLinearGradient(X-bw/2,0,X+bw/2,0);gh.addColorStop(0,'rgba(170,90,255,0)');gh.addColorStop(.5,'rgba(200,140,255,.55)');gh.addColorStop(1,'rgba(170,90,255,0)');ctx.globalAlpha=.55+.25*Math.sin(T*5);ctx.fillStyle=gh;ctx.fillRect(X-bw/2,Y-bh,bw,bh);ctx.fillStyle=g;ctx.fillRect(X-5,Y-bh,10,bh);ctx.globalAlpha=.9;ctx.fillStyle='rgba(255,245,255,.8)';ctx.fillRect(X-2,Y-bh*.8,4,bh*.8);
   for(var i=0;i<6;i++){var ph=(T*.6+i/6)%1;ctx.globalAlpha=(1-ph)*.9;ctx.fillStyle=i%2?'#f0dcff':'#c88cff';ctx.beginPath();ctx.arc(X+Math.sin(T*2+i*1.7)*10,Y-ph*bh*.7,2.2,0,7);ctx.fill()}
   ctx.restore()}
 var hk=0;function hook(){if(hk||!window.FEV)return;hk=1;var _dl=FEV.drawList;FEV.drawList=function(L){_dl(L);for(var i=0;i<loot.length;i++){(function(l){if(isB(l)){L.push({d:-1e9+1,f:function(){try{circle(l)}catch(e){}}});L.push({d:l.x+l.y+1,f:function(){try{beam(l)}catch(e){}}})}})(loot[i])}}}
 setInterval(hook,500);hook();
 /* 이름표 강조 (원래 이름표 위에 덧그림) */
 var _dr=draw;draw=function(){var r=_dr.apply(this,arguments);try{if(P.zone=='field')for(var i=0;i<loot.length;i++){var l=loot[i];if(!isB(l)||!l.rc)continue;var c=l.rc;ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);
   var p=.6+.4*Math.sin(tt*4);ctx.shadowColor='#c88cff';ctx.shadowBlur=10*p;ctx.strokeStyle='#e0b0ff';ctx.lineWidth=2;ctx.strokeRect(c[0]-2,c[1]-2,c[2]+4,c[3]+4);ctx.shadowBlur=0;
   ctx.font='bold '+(11.5*FZ)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';var tw=ctx.measureText('✦ 특수마법').width+12,th=15*FZ,cx=c[0]+c[2]/2,ty=c[1]-th/2-4;ctx.fillStyle='#3a1a5ae8';ctx.fillRect(cx-tw/2,ty-th/2,tw,th);ctx.strokeStyle='#c88cff';ctx.lineWidth=1;ctx.strokeRect(cx-tw/2,ty-th/2,tw,th);ctx.fillStyle='#f0dcff';ctx.fillText('✦ 특수마법',cx,ty+.5);ctx.restore()}}catch(e){}return r};
 /* 전용 효과음 */
 if(window.SFXD)SFXD.ebDrop=function(){try{tn(523,.5,'sine',.12);tn(659,.5,'sine',.1,{at:.12});tn(784,.6,'sine',.1,{at:.24});tn(1047,1.1,'triangle',.08,{at:.36});tn(1568,1.2,'sine',.04,{at:.5});ns(.8,.06,{f0:3000,f1:9000,ft:'highpass',at:.3})}catch(e){}};
 /* 화면 테두리 번쩍 */
 var st=document.createElement('style');st.textContent='#ebfl{position:fixed;inset:0;pointer-events:none;z-index:25;box-shadow:inset 0 0 0 0 rgba(200,140,255,0);opacity:0}#ebfl.on{animation:ebfl 1.3s ease-out}@keyframes ebfl{0%{opacity:0;box-shadow:inset 0 0 40px 10px rgba(200,140,255,.0)}15%{opacity:1;box-shadow:inset 0 0 90px 24px rgba(200,140,255,.75)}100%{opacity:0;box-shadow:inset 0 0 60px 10px rgba(200,140,255,0)}}#inv .cell.r5,#npc .cell.r5,#npc .scell.r5{border-color:#b070ff!important;box-shadow:inset 0 0 10px #c88cff66}';document.head.appendChild(st);
 window.ebFx=function(){var e=document.getElementById('ebfl');if(!e){e=document.createElement('div');e.id='ebfl';document.body.appendChild(e)}e.classList.remove('on');void e.offsetWidth;e.classList.add('on')};
})();
