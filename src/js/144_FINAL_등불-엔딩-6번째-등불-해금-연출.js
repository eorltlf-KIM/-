
/* FINAL: 등불 엔딩 — 6번째 등불 해금 연출 · 탑 꼭대기 「태양의 옥좌」 · 최종 보스 일식의 군주(3페이즈) · 엔딩·보상 */
(function(){
 var MI=14,BN='일식의 군주';
 MAPS[MI]={n:'태양의 옥좌',lv:60,ml:[90,90],boss:95,hide:1};
 var BOSS14={n:BN,col:'#14101c',r:34,hp:26,sp:70,dm:2.0,min:1,mp:99,fan:1,nova:1,fin:1};MT.push(BOSS14);
 MV[BN]={k:'demon',col:'#14101c',skin:'#ffcf6a',leg:'#06040a',eye:'#ffe27a',horn:1};
 LAY[MI]={rooms:[[11,33,6,6]],cor:[[12,28,4,5]],boss:[0,0,28,28],start:[14,36],bt:BOSS14,bl:90,
  msg:'태양의 옥좌 입장 — 탑 꼭대기, 검은 태양 아래에서 일식의 군주가 기다립니다. 어둠이 짙어지면 등불 곁에서 싸우세요'};
 var CX=14*TS,CY=14*TS,PR=9*TS,LMc=['#ff6a6a','#6ab8ff','#ffb04a','#8fe39a','#c8a0ff','#ffe27a'];
 function pillars(){var a=[];for(var i=0;i<6;i++){var an=i/6*6.283+.52;a.push({x:CX+Math.cos(an)*PR,y:CY+Math.sin(an)*PR,c:LMc[i]})}return a}
 var PIL=pillars();
 function lit(){return (P.tomb&&P.tomb.lamp)||0}
 window.SUNUP=!!(P.tomb&&P.tomb.sun);setInterval(function(){window.SUNUP=!!(P.tomb&&P.tomb.sun)},1000);
 function inFin(){return P.zone=='field'&&P.map==MI}
 function boss(){return inFin()?mon.find(function(m){return m.boss&&!m.dead&&m.name==BN}):null}
 function nearPil(r){for(var i=0;i<PIL.length;i++)if(hyp(P.x-PIL[i].x,P.y-PIL[i].y)<(r||175))return PIL[i];return null}
 /* 탑 창에 꼭대기 버튼 */
 window.finalGo=function(){if(lit()<6)return toast('마을의 등불 6개를 모두 밝혀야 꼭대기로 오를 수 있어요','#fc6');if(P.lvl<60)return toast('Lv.60부터 오를 수 있어요','#fc6');
  LAY[MI].bl=Math.max(70,Math.min(110,P.lvl+5));MAPS[MI].ml=[LAY[MI].bl,LAY[MI].bl];closeNpc();goField(MI)};
 var _rn=renderNpc;renderNpc=function(){var r=_rn.apply(this,arguments);try{if(curNpc&&curNpc.id=='rift'){var k=lit(),done=P.tomb&&P.tomb.sun,d=document.createElement('div');d.className='fsum'+(k>=6?'':' lk');
   d.innerHTML=k>=6?'<b>☀️ 탑 꼭대기 — 태양의 옥좌</b><span>'+(done?'태양을 되찾았다. 일식의 군주는 언제든 다시 도전할 수 있다.':'마을의 등불이 길을 밝혔다. 검은 태양 아래, <em>일식의 군주</em>가 기다린다.')+'</span><button onclick="finalGo()">'+(done?'다시 도전하기':'꼭대기로 오르기')+'</button>'
    :'<b>🔒 탑 꼭대기</b><span>마을의 등불 6개를 모두 밝히면 길이 열린다 ('+k+'/6)</span>';$('npc').appendChild(d)}}catch(e){}return r};
 /* 6번째 등불 → 빛줄기 연출 */
 var BEAM=0;var _ll=window.lampLight;if(_ll)window.lampLight=function(){var k0=lit();var r=_ll.apply(this,arguments);try{if(k0<6&&lit()>=6){BEAM=tt+4.5;
   setTimeout(function(){try{sfx('fbig')}catch(e){}toast('🌄 여섯 등불의 빛이 탑 꼭대기로 모인다… 탑으로 가는 길이 열렸다!','#ffe27a');try{if(window.ncard)ncard('☀️ 탑 꼭대기 개방','**태양을 가리는 탑**을 눌러 **「꼭대기로 오르기」** — **일식의 군주**가 기다립니다')}catch(e){}},1800)}}catch(e){}return r};
 /* ── 전투 상태 ── */
 var F={ph:1,shT:0,shard:3,msgT:0};
 var lt0=performance.now();
 (function tk(){var nw=performance.now(),dt=Math.min(.1,(nw-lt0)/1000);lt0=nw;try{var b=boss();if(!b){if(!inFin())F.ph=1}else{
   var hr=b.hp/b.mh,np=hr>.66?1:hr>.33?2:3;if(np>F.ph){F.ph=np;F.shT=1.6;ring(b.x,b.y,260,np==2?'#6a4aa8':'#ffe27a');try{sfx('boss')}catch(e){}
    if(np==2)toast('🌑 일식이 짙어진다 — 등불 곁에서만 군주에게 제대로 피해를 줄 수 있다!','#c8a0ff');
    if(np==3){toast('☀️ 검은 태양에 금이 간다! 군주가 광폭해진다!','#ffe27a');b.rage=1}}
   if(F.shT>0)F.shT-=dt;
   if(F.ph==3){F.shard-=dt;if(F.shard<=0){F.shard=2.2;for(var i=0;i<5;i++)bz.push({x:P.x+R(-200,200),y:P.y+R(-200,200),r:72,t:0,dur:1.1,dm:b.dm*1.3,l:b.l})}}
   if(F.ph==2&&!nearPil()){F.msgT-=dt;if(F.msgT<=0){F.msgT=3;txt(P.x,P.y-70,'어둠 속에선 피해가 약해져요 — 등불 곁으로!','#c8a0ff')}}}}catch(e){}requestAnimationFrame(tk)})();
 /* 피해 규칙: 페이즈 전환 중 무적, 2페이즈엔 등불 곁이 아니면 피해 25%만 */
 var _dm=dmg;dmg=function(m){var h0=m?m.hp:0,n0=txs.length;var r=_dm.apply(this,arguments);try{if(m&&m.name==BN&&inFin()&&!m.dead){var lost=h0-m.hp;if(lost>0){var red=0;if(F.shT>0){m.hp=h0;red=2}else if(F.ph==2&&!nearPil()){m.hp+=lost*.75;red=1}
   if(red)for(var i=n0;i<txs.length;i++){var q=txs[i];if(typeof q.s=='number'||/^\d+$/.test(q.s)){if(red==2){q.s='무적';q.col='#bbb';q.big=0}else{q.s=Math.max(1,Math.round(+q.s*.25));q.col='#8a7aa8';q.big=0}}}
   if(red==1&&tt-(F.dimT||-9)>1.2){F.dimT=tt;txt(m.x,m.y-m.r-60,'어둠이 피해를 삼킨다','#a890d8')}}}}catch(e){}return r};
 /* 그리기: 등불 기둥, 검은 태양, 2페이즈 어둠 */
 function drawPil(p){var X=sx(p.x,p.y),Y=sy(p.x,p.y),T=tt,on=F.ph>=2&&boss(),near=on&&hyp(P.x-p.x,P.y-p.y)<175;ctx.save();
  if(on){ctx.save();ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(X,Y,10,X,Y,150);g.addColorStop(0,p.c+'88');g.addColorStop(1,p.c+'00');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,150,75,0,0,7);ctx.fill();ctx.restore();
   ctx.strokeStyle=p.c;ctx.globalAlpha=near?.9:.45;ctx.lineWidth=2;ctx.setLineDash([6,6]);ctx.beginPath();ctx.ellipse(X,Y,140,70,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
  ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.ellipse(X,Y+2,20,9,0,0,7);ctx.fill();
  var g2=ctx.createLinearGradient(X-11,0,X+11,0);g2.addColorStop(0,'#3a3240');g2.addColorStop(.5,'#5a5060');g2.addColorStop(1,'#1e1824');ctx.fillStyle=g2;ctx.fillRect(X-10,Y-92,20,92);ctx.fillStyle='#2a2430';ctx.fillRect(X-15,Y-100,30,10);ctx.fillRect(X-14,Y-6,28,8);
  var fl=Math.sin(T*9+p.x)*2;ctx.save();ctx.globalCompositeOperation='lighter';var g3=ctx.createRadialGradient(X,Y-110,2,X,Y-110,on?46:28);g3.addColorStop(0,'#ffffff');g3.addColorStop(.3,p.c);g3.addColorStop(1,p.c+'00');ctx.fillStyle=g3;ctx.beginPath();ctx.arc(X,Y-110,on?46:28,0,7);ctx.fill();ctx.restore();
  ctx.fillStyle=p.c;ctx.beginPath();ctx.ellipse(X,Y-108,6,11+fl,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(X,Y-106,2.5,5,0,0,7);ctx.fill();
  try{LTS.push([X,Y-100,on?300:180,p.c])}catch(e){}ctx.restore()}
 function drawSun(b){var X=sx(b.x,b.y),Y=sy(b.x,b.y)-(b.r||34)*2.6-40,T=tt,r=30;ctx.save();ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(X,Y,r*.8,X,Y,r*3);g.addColorStop(0,'rgba(255,210,130,.75)');g.addColorStop(1,'rgba(255,140,60,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,r*3,0,7);ctx.fill();
  for(var i=0;i<12;i++){var a=i/12*6.283+T*.4;ctx.strokeStyle='rgba(255,220,150,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X+Math.cos(a)*r*1.1,Y+Math.sin(a)*r*1.1);ctx.lineTo(X+Math.cos(a)*r*(1.6+.3*Math.sin(T*2+i)),Y+Math.sin(a)*r*(1.6+.3*Math.sin(T*2+i)));ctx.stroke()}ctx.restore();
  ctx.fillStyle='#050308';ctx.beginPath();ctx.arc(X,Y,r,0,7);ctx.fill();ctx.strokeStyle='#ffe8b0';ctx.lineWidth=2;ctx.stroke();
  if(F.ph>=3){ctx.save();ctx.strokeStyle='rgba(255,240,180,'+(.7+.3*Math.sin(T*10))+')';ctx.lineWidth=2.2;ctx.shadowColor='#ffd94a';ctx.shadowBlur=10;var C=[[0,-1,.2,-.3,.5,.1],[-.9,.3,-.4,.1,-.1,.5],[.6,.8,.3,.3,.1,.6]];C.forEach(function(c){ctx.beginPath();ctx.moveTo(X+c[0]*r,Y+c[1]*r);ctx.lineTo(X+c[2]*r,Y+c[3]*r);ctx.lineTo(X+c[4]*r,Y+c[5]*r);ctx.stroke()});ctx.restore()}}
 var hk=0;function hook(){if(hk||!window.FEV)return;hk=1;var _dl=FEV.drawList;FEV.drawList=function(L){_dl(L);if(inFin()){PIL.forEach(function(p){L.push({d:p.x+p.y,f:function(){try{drawPil(p)}catch(e){}}})});var b=boss();if(b&&!(window.BOSSHQ&&BOSSHQ[BN]))L.push({d:b.x+b.y+2,f:function(){try{drawSun(b)}catch(e){}}})}}}
 setInterval(hook,500);hook();
 var DC=null;
 var _dr=draw;draw=function(){var r=_dr.apply(this,arguments);try{
   /* 6번째 등불 빛줄기 */
   if(BEAM>tt&&P.zone=='town'){var tw=NPCS.find(function(n){return n.id=='rift'});if(tw){var TX=sx(tw.x,tw.y),TY=sy(tw.x,tw.y)-630,k=1-(BEAM-tt)/4.5;ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);ctx.globalCompositeOperation='lighter';
    NPCS.forEach(function(n,i){if(n.lamp==null)return;var X=sx(n.x,n.y),Y=sy(n.x,n.y)-70,c=LMc[n.lamp]||'#ffe27a',e=Math.min(1,k*2);ctx.strokeStyle=c;ctx.globalAlpha=.85*(1-Math.max(0,k-.8)*5);ctx.lineWidth=5;ctx.shadowColor=c;ctx.shadowBlur=16;ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+(TX-X)*e,Y+(TY-Y)*e);ctx.stroke()});
    if(k>.5){ctx.globalAlpha=(k-.5)*2*(1-Math.max(0,k-.85)*6);var g=ctx.createRadialGradient(TX,TY,5,TX,TY,140);g.addColorStop(0,'#fffbe0');g.addColorStop(1,'rgba(255,220,120,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(TX,TY,140,0,7);ctx.fill()}ctx.restore()}}
   /* 2페이즈 어둠 (등불·플레이어 주변만 밝음) */
   var b=boss();if(b&&F.ph==2){var w=cv.width,h=cv.height;if(!DC){DC=document.createElement('canvas')}if(DC.width!=w||DC.height!=h){DC.width=w;DC.height=h}var x=DC.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);x.fillStyle='rgba(4,2,10,.62)';x.fillRect(0,0,w,h);x.globalCompositeOperation='destination-out';
    function hole(wx,wy,rad){var X=sx(wx,wy)*ZOOM,Y=sy(wx,wy)*ZOOM,R2=rad*ZOOM,g=x.createRadialGradient(X,Y,R2*.3,X,Y,R2);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(X,Y,R2,0,7);x.fill()}
    PIL.forEach(function(p){hole(p.x,p.y,170)});hole(P.x,P.y,95);hole(b.x,b.y,70);
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(DC,0,0);ctx.restore()}
   /* 엔딩 후 마을: 따뜻한 햇빛 */
   if(window.SUNUP&&P.zone=='town'){ctx.save();ctx.setTransform(1,0,0,1,0,0);var w=cv.width,h=cv.height;ctx.globalCompositeOperation='screen';var sg=ctx.createRadialGradient(w*.35,-h*.1,10,w*.35,-h*.1,Math.max(w,h)*1.1);sg.addColorStop(0,'rgba(255,220,150,.42)');sg.addColorStop(.6,'rgba(255,190,110,.16)');sg.addColorStop(1,'rgba(255,170,90,.05)');ctx.fillStyle=sg;ctx.fillRect(0,0,w,h);ctx.restore()}
   /* 칭호·태양 오라 */
   if(P.tomb&&P.tomb.sun&&!P.dead){ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);var X=sx(P.x,P.y),Y=sy(P.x,P.y);ctx.font='bold '+(11*FZ)+'px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.strokeText('☀ 빛을 되찾은 자',X,Y-78);ctx.fillStyle='#ffe08a';ctx.fillText('☀ 빛을 되찾은 자',X,Y-78);ctx.restore()}
  }catch(e){}return r};
 /* 태양 오라(발밑) */
 var hk2=0;function hook2(){if(hk2||!window.FEV)return;hk2=1;var _dl=FEV.drawList;FEV.drawList=function(L){_dl(L);}}
 (function(){var _g=window.gp;})();
 var auraT=0;setInterval(function(){try{if(P.tomb&&P.tomb.sun&&!P.dead&&Math.random()<.9){var a=Math.random()*6.283;sparks.push({x:P.x+Math.cos(a)*22,y:P.y+Math.sin(a)*12,vx:R(-8,8),vy:R(-60,-25),life:.9,t:0,c:Math.random()<.5?'#ffe08a':'#fff6c8',r:R(1.2,2.2)})}}catch(e){}},120);
 /* 엔딩 */
 function ending(first,it){var o=document.createElement('div');o.id='fend';
  o.innerHTML='<div class="fsky"></div><div class="fsun"></div><div class="ftx">'+
   '<p class="l1">검은 태양에 마지막 금이 간다…</p><p class="l2">갇혀 있던 빛이 쏟아져 내린다.</p><p class="l3">탑을 감싼 어둠이 걷히고,<br>오랜 밤 끝에 세상에 아침이 찾아왔다.</p>'+
   '<div class="frw"><b>☀️ 태양을 되찾았다</b>'+(first?'<span>👑 칭호 「빛을 되찾은 자」</span><span>✨ 태양 오라</span>'+(it?'<span style="color:#e63cff">✦ 신화 장비 · '+it.name+'</span>':'')+'<span>🏘️ 마을에 해가 떴다</span>':'<span>일식의 군주를 다시 쓰러뜨렸다</span>')+'</div>'+
   '<button onclick="finalHome()">마을로 돌아가기</button></div>';document.body.appendChild(o);try{sfx('level')}catch(e){}}
 window.finalHome=function(){var o=document.getElementById('fend');if(o)o.remove();try{goTown()}catch(e){}};
 var _bk=bossKill;bossKill=function(m){var r=_bk.apply(this,arguments);try{if(m&&m.name==BN&&inFin()){var first=!(P.tomb&&P.tomb.sun),it=null;P.tomb=P.tomb||{};
   if(first){P.tomb.sun=1;window.SUNUP=true;var SL=['weapon','armor','amulet','ring','boots','cloak'];for(var k=0;k<3000;k++){var g=genItem(Math.max(80,m.l),80,pick(SL),null,true,[100,100,100]);if(g.rar==4){it=g;break}}
    if(it){if(P.inv.length<24)P.inv.push(it);else loot.push({k:'i',x:P.x,y:P.y,it:it,t:0});try{renderInv()}catch(e){}}}
   P.tomb.sunK=(P.tomb.sunK||0)+1;try{saveGame()}catch(e){}flash=.6;
   setTimeout(function(){ending(first,it)},2600)}}catch(e){}return r};
 /* 캐릭터 창 칭호 */
 var st=document.createElement('style');st.textContent=
  '#npc .fsum{margin-top:12px;padding:10px 12px;border-radius:8px;border:1px solid #c9a44a;background:linear-gradient(135deg,#2a1e08,#1a1206);display:flex;flex-direction:column;gap:6px;font:13px/1.5 var(--uif);color:#e8d8b0}#npc .fsum b{color:#ffe08a;font-size:15px}#npc .fsum em{font-style:normal;color:#ffb060;font-weight:700}#npc .fsum button{align-self:flex-start;padding:8px 16px;border-radius:6px;border:1px solid #ffd94a;background:#4a3410;color:#ffe9a8;font:700 14px var(--uif);cursor:pointer}#npc .fsum.lk{border-color:#4a3e2e;background:#15100c;color:#a89878}#npc .fsum.lk b{color:#c8b898}'+
  '#fend .ftx p{text-shadow:0 1px 3px rgba(40,20,0,.9),0 0 14px rgba(60,30,0,.7)}'+'#fend{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#000;animation:fendBg 6s ease forwards}@keyframes fendBg{0%{background:#000}60%{background:#2a1a10}100%{background:#5a3a1a}}'+
  '#fend .fsky{position:absolute;inset:0;background:linear-gradient(#ffcf7a00,#ffb05a00);animation:fsky 6s ease forwards}@keyframes fsky{0%{opacity:0}100%{opacity:1;background:linear-gradient(#ffd98a,#ff9a4a 55%,#3a2410)}}'+
  '#fend .fsun{position:absolute;left:50%;top:22%;width:120px;height:120px;margin-left:-60px;border-radius:50%;background:#050308;box-shadow:0 0 40px 10px #ffb05a88;animation:fsun 6s ease forwards}@keyframes fsun{0%{background:#050308}45%{background:#050308;box-shadow:0 0 60px 20px #ffd98a}70%{background:#fff6d0;box-shadow:0 0 140px 60px #fff0b0}100%{background:#fffbe8;box-shadow:0 0 200px 90px #ffe9a8;transform:translateY(-20px)}}'+
  '#fend .ftx{position:relative;z-index:2;text-align:center;font:16px/1.7 var(--uif);color:#fff;text-shadow:0 2px 6px #000;padding:20px;max-width:520px;margin-top:120px}#fend p{opacity:0;margin:8px 0}#fend .l1{animation:fin 1.2s ease .4s forwards}#fend .l2{animation:fin 1.2s ease 2.2s forwards}#fend .l3{animation:fin 1.4s ease 3.8s forwards;font-size:18px;font-weight:700;color:#fff6d0}@keyframes fin{to{opacity:1}}'+
  '#fend .frw{opacity:0;animation:fin 1s ease 5.4s forwards;margin:16px auto 0;padding:12px 16px;border-radius:10px;background:#000a;border:1px solid #ffd94a;display:flex;flex-direction:column;gap:4px;font-size:14px}#fend .frw b{color:#ffe08a;font-size:17px}'+
  '#fend button{opacity:0;animation:fin .8s ease 6.2s forwards;margin-top:16px;padding:10px 26px;border-radius:8px;border:1px solid #ffd94a;background:#4a3410;color:#ffe9a8;font:700 15px var(--uif);cursor:pointer}'+
  '.ftitle{margin:6px 0 0;padding:3px 8px;border-radius:6px;border:1px solid #c9a44a;background:#2a1e0a;font:700 12px/1.4 var(--uif);color:#ffe08a;text-align:center}';
 document.head.appendChild(st);
 var _ri=renderInv;renderInv=function(){var r=_ri.apply(this,arguments);try{if(P.tomb&&P.tomb.sun){var j=document.querySelector('#inv .jpas'),host=j||document.querySelector('#inv .stg,#inv .stats');if(host&&!document.querySelector('#inv .ftitle')){var d=document.createElement('div');d.className='ftitle';d.textContent='👑 칭호 · 빛을 되찾은 자';host.parentNode.insertBefore(d,host.nextSibling)}}}catch(e){}return r};
})();
