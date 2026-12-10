
/* LAMP: 빛을 되찾는 마을 — 빛의 조각으로 마을 등불 6개를 밝혀 영구 보너스 */
(function(){
 P.tomb=P.tomb||{};
 var LM=[{n:'생명의 등불',ic:'❤️',c:'#ff7a6a',d:'최대 생명력 +6%',f:function(s){s.hp=Math.round(s.hp*1.06)}},
  {n:'마력의 등불',ic:'💧',c:'#6ab8ff',d:'최대 마나 +6% · 마나 재생 +1/초',f:function(s){s.mp=Math.round(s.mp*1.06);s.mpr+=1}},
  {n:'전투의 등불',ic:'⚔️',c:'#ffaa4a',d:'공격력 +5%',f:function(s){s.dmgp+=5}},
  {n:'행운의 등불',ic:'🍀',c:'#7aff8a',d:'아이템 발견 +15 · 골드 획득 +10%',f:function(s){s.mf+=15;s.gf+=10}},
  {n:'지혜의 등불',ic:'📖',c:'#c9a0ff',d:'경험치 +8%',f:function(s){s.xp+=8}},
  {n:'태양의 등불',ic:'☀️',c:'#ffe27a',d:'받는 피해 −5% · 치명타 확률 +2%',f:function(s){s.dr+=5;s.crit+=2}}];
 var CS=[4,8,12,18,26,36],CG=[10000,40000,100000,200000,400000,800000],R0=400,ANG=[15,75,135,195,255,315];
 window.LAMPS=LM;
 function lit(){return Math.max(0,Math.min(6,P.tomb.lamp||0))}function sh(){return stkN('light')}
 STK.light={name:'빛의 조각',rar:3,il:0};
 window.lightSvg=function(){return '<svg class=ico viewBox="0 0 64 64"><defs><radialGradient id="lsg" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffd94a"/><stop offset="1" stop-color="#b0601a" stop-opacity="0"/></radialGradient></defs><circle cx="32" cy="32" r="26" fill="url(#lsg)" opacity=".55"/><path d="M32 8 L40 30 L32 56 L24 30Z" fill="#ffe27a" stroke="#fff6c0" stroke-width="1.5"/><path d="M32 8 L40 30 L32 33Z" fill="#fff8d0"/><path d="M24 30 L32 56 L32 33Z" fill="#d89a2a"/><circle cx="46" cy="16" r="2" fill="#fff"/><circle cx="17" cy="44" r="1.5" fill="#fff"/></svg>'};
 window.lightUse=function(){toast('🕯️ 마을 광장의 등불을 눌러 빛의 조각을 쓰세요 (보유 '+sh()+'개)','#ffe27a')};
 function spend(n){for(var i=0;i<n;i++)useStk('light');try{renderInv()}catch(e){}}
 function mig(){var o=P.tomb.lt||0;if(o>0){var g=addStk('light',o);P.tomb.lt=o-g;if(g)try{renderInv()}catch(e){}}}mig();setInterval(mig,5000);
 var _t0=tipHTML0;tipHTML0=function(it){if(it&&it.scr&&it.ty=='light')return '<div class=tn style="color:#ffe27a">✦ 빛의 조각</div><div class=ts>희귀 재료 · 중첩 '+it.n+'/99</div><hr class=tl><div>꺼진 마을 등불을 다시 밝히는 데 쓰는 조각.<br>마을 광장의 등불을 눌러 사용하세요.</div><div style="color:#c8b898;font-size:12.5px;margin-top:4px">몬스터가 아주 드물게 떨어뜨리며, 높은 레벨 사냥터일수록 조금 더 잘 나와요.</div><div style="color:#f8a08a;font-size:12.5px;margin-top:6px">🚫 판매 불가 · 버리려면 바닥에 끌어다 놓기</div>';return _t0(it)};
 window.LAMPN=lit();setInterval(function(){window.LAMPN=lit()},500);
 LM.forEach(function(l,i){var a=ANG[i]*Math.PI/180;NPCS.push({id:'lamp'+i,name:'빛의 등불',icon:'🕯️',x:TC+Math.cos(a)*R0,y:TC+Math.sin(a)*R0,col:'#222',skin:'#ccc',helm:'#333',can:'#333',lamp:i})});
 /* 보너스 */
 var _rc=recalc;recalc=function(){var h0=P.hp,m0=P.mp;var r=_rc.apply(this,arguments);try{for(var i=0;i<lit();i++)LM[i].f(S);if(isFinite(h0))P.hp=Math.min(Math.max(P.hp,h0),S.hp);if(isFinite(m0))P.mp=Math.min(Math.max(P.mp,m0),S.mp)}catch(e){}return r};try{recalc()}catch(e){}
 /* 빛의 조각 드랍 */
 function gain(n,m){for(var q=0;q<n;q++)loot.push({k:'lt',x:m.x+R(-18,18),y:m.y+R(-12,12)});txt(m.x,m.y-62,'✦ 빛의 조각!','#ffe27a');var x=m.x,y=m.y;for(var i=0;i<10;i++)sparks.push({x:x,y:y-20,vx:R(-60,60),vy:R(-120,-30),life:.8,t:0,c:i%2?'#fff6c0':'#ffd94a',r:R(1.5,3)})}
 var _k=kill;kill=function(m){var r=_k.apply(this,arguments);try{if(m&&!m.alt&&!m.spl&&P.zone=='field'){var lm=1+(m.l||1)/60,ch=(m.boss||m.rfg)?Math.min(.3,.075*lm):m.gob?.2:m.el?.0075*lm:.0005*lm;if(Math.random()<ch)gain(1,m)}}catch(e){}return r};
 /* 등불 그리기 */
 function drawLamp(n,X,Y,hv){var i=n.lamp,on=i<lit(),L=LM[i],T=tt,nx=i==lit(),can=nx&&sh()>=CS[i]&&P.gold>=CG[i];ctx.save();
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(X,Y+2,20,7,0,0,7);ctx.fill();
  ctx.fillStyle='#2a221a';ctx.fillRect(X-9,Y-8,18,8);ctx.fillStyle='#3a3026';ctx.fillRect(X-7,Y-12,14,4);
  var g=ctx.createLinearGradient(X-3,0,X+3,0);g.addColorStop(0,'#1a1612');g.addColorStop(.5,'#5a4a3a');g.addColorStop(1,'#1a1612');ctx.fillStyle=g;ctx.fillRect(X-2.5,Y-92,5,82);
  ctx.strokeStyle='#4a3e30';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X-13,Y-92);ctx.lineTo(X+13,Y-92);ctx.stroke();
  /* 등롱 */
  var cy=Y-108;ctx.fillStyle=on?'rgba(255,240,200,.15)':'rgba(20,16,12,.9)';ctx.strokeStyle=hv?'#ffd94a':'#6a5a40';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(X-11,cy+14);ctx.lineTo(X-9,cy-10);ctx.lineTo(X+9,cy-10);ctx.lineTo(X+11,cy+14);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(X-11,cy-10);ctx.lineTo(X,cy-20);ctx.lineTo(X+11,cy-10);ctx.fillStyle='#3a3026';ctx.fill();ctx.stroke();
  if(on){var fl=Math.sin(T*9+i)*1.5;ctx.save();ctx.globalCompositeOperation='lighter';var gg=ctx.createRadialGradient(X,cy+2,0,X,cy+2,70);gg.addColorStop(0,L.c+'cc');gg.addColorStop(.25,L.c+'44');gg.addColorStop(1,L.c+'00');ctx.fillStyle=gg;ctx.beginPath();ctx.arc(X,cy+2,70,0,7);ctx.fill();
   ctx.fillStyle='#fff6d0';ctx.beginPath();ctx.ellipse(X,cy+4,3.5,7+fl,0,0,7);ctx.fill();ctx.fillStyle=L.c;ctx.beginPath();ctx.ellipse(X,cy+6,5,5,0,0,7);ctx.fill();ctx.restore();
   LTS.push([X,cy,260,'t']);if(Math.random()<.08)sparks.push({x:n.x+R(-6,6),y:n.y+R(-6,6),vx:R(-6,6),vy:R(-30,-10),life:1,t:0,c:L.c,r:1.6})}
  else{ctx.fillStyle=nx?'rgba(255,140,60,'+(.35+.25*Math.sin(T*3))+')':'rgba(90,60,40,.5)';ctx.beginPath();ctx.arc(X,cy+8,2.5,0,7);ctx.fill()}
  if(can){var by=cy-62-Math.abs(Math.sin(T*4))*12;ctx.save();ctx.shadowColor='#ffb02a';ctx.shadowBlur=14;ctx.fillStyle='#ffd94a';ctx.strokeStyle='#000';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X,by+16);ctx.lineTo(X-15,by-4);ctx.lineTo(X-6,by-4);ctx.lineTo(X-6,by-20);ctx.lineTo(X+6,by-20);ctx.lineTo(X+6,by-4);ctx.lineTo(X+15,by-4);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore()}
  /* 이름표 */
  if(hv||can||on){var t=(on?L.ic+' ':'')+(on?L.n:can?'🔥 등불을 밝힐 수 있어요!':'꺼진 등불');ctx.font='bold '+(12*(window.FZ||1))+'px '+(getComputedStyle(document.body).getPropertyValue('--uif')||'sans-serif');ctx.textAlign='center';var w=ctx.measureText(t).width+14,ny=cy-34;
   ctx.fillStyle='#120c08dd';ctx.fillRect(X-w/2,ny-12,w,19);ctx.strokeStyle=can?'#ffd94a':on?L.c:'#6a5a40';ctx.lineWidth=1.2;ctx.strokeRect(X-w/2,ny-12,w,19);ctx.fillStyle=can?'#ffe27a':on?'#fff0d0':'#b0a080';ctx.fillText(t,X,ny+2)}
  ctx.restore()}
 var _dn=drawNpc;drawNpc=function(n){if(n&&n.lamp!=null){var X=sx(n.x,n.y),Y=sy(n.x,n.y),hv=npcAt(mx,my)===n;drawLamp(n,X,Y,hv);return}return _dn.apply(this,arguments)};
 var _na=npcAt;npcAt=function(a,b){if(P.zone=='town'){for(var i=0;i<NPCS.length;i++){var n=NPCS[i];if(n.lamp==null)continue;var X=sx(n.x,n.y),Y=sy(n.x,n.y);if(Math.abs(a-X)<20&&b>Y-132&&b<Y+8)return n}}return _na.apply(this,arguments)};
 /* 점화 가능: 화면 밖이면 가장자리 화살표 + 처음 가능해지면 알림 */
 var wasCan=false;setInterval(function(){var k=lit(),c=k<6&&sh()>=CS[k]&&P.gold>=CG[k];if(c&&!wasCan)toast('🕯️ 마을 등불을 밝힐 수 있어요! ('+LM[k].n+')','#ffe27a');wasCan=c},1000);
 var _dw=draw;draw=function(){var r=_dw.apply(this,arguments);try{var k=lit();if(P.zone!='town'||k>=6||sh()<CS[k]||P.gold<CG[k]||!$('npc').classList.contains('hid'))return r;var n=NPCS.find(function(q){return q.lamp===k});if(!n)return r;var X=sx(n.x,n.y),Y=sy(n.x,n.y)-100;if(X>20&&X<W-20&&Y>40&&Y<H-20)return r;
  ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);var cx=W/2,cy=H/2,a=Math.atan2(Y-cy,X-cx),ex=Math.max(40,Math.min(W-40,cx+Math.cos(a)*W)),ey=Math.max(90,Math.min(H-60,cy+Math.sin(a)*H)),p=1+Math.sin(tt*6)*.12;ctx.translate(ex,ey);ctx.rotate(a);ctx.scale(p,p);ctx.shadowColor='#ffb02a';ctx.shadowBlur=14;ctx.fillStyle='#ffd94a';ctx.strokeStyle='#000';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(26,0);ctx.lineTo(-14,-20);ctx.lineTo(-6,0);ctx.lineTo(-14,20);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();
  ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);ctx.font='bold 13px '+(getComputedStyle(document.body).getPropertyValue('--uif')||'sans-serif');ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#000';var lx=ex-Math.cos(a)*44,ly=ey-Math.sin(a)*44+4;ctx.strokeText('🕯️ 등불 점화',lx,ly);ctx.fillStyle='#ffe9a8';ctx.fillText('🕯️ 등불 점화',lx,ly);ctx.restore()}catch(e){}return r};
 /* 창 */
 window.lampHTML=function(){var k=lit(),h='<h3>🕯️ 빛을 되찾는 마을<span class=x onclick="closeNpc()">✕</span></h3>';
  h+='<p class="lq">"탑이 태양을 가린 뒤로 마을의 등불은 모두 꺼졌지… 사냥터에서 <b>빛의 조각</b>을 모아 등불을 하나씩 다시 밝혀 주게."</p>';
  h+='<div class="lst"><span>✦ 빛의 조각 <b>'+sh().toLocaleString()+'</b></span><span>💰 <b>'+P.gold.toLocaleString()+'</b>G</span></div><div class="lpg"><i style="width:'+(k/6*100)+'%"></i><span>등불 '+k+' / 6</span></div><div class="lls">';
  LM.forEach(function(L,i){var on=i<k,nx=i==k,ok=nx&&sh()>=CS[i]&&P.gold>=CG[i];h+='<div class="lc'+(on?' on':nx?' nx':' lk')+'" style="--lc:'+L.c+'"><div class="li">'+(on||nx?L.ic:'🔒')+'</div><div class="lt"><b>'+L.n+'</b><span>'+L.d+'</span></div><div class="lr">'+(on?'<em class="ok">✓ 밝혀짐</em>':nx?'<small>✦ '+CS[i]+' · '+CG[i].toLocaleString()+'G</small><button'+(ok?'':' disabled')+' onclick="lampLight()">🔥 점화</button>':'<small>앞 등불을 먼저</small>')+'</div></div>'});
  h+='</div>';if(k>=6)h+='<div class="lend">☀️ 마을의 모든 등불이 밝혀졌다! 탑을 덮은 어둠이 조금씩 걷히기 시작한다…</div>';
  else h+='<div class="lnt">빛의 조각은 아주 드물게 떨어져요(전설 장비보다 귀함) — 보스 > 정예 > 일반 순, 몬스터 레벨이 높을수록 조금씩 더 잘 나와요</div>';return h};
 window.lampLight=function(){var k=lit();if(k>=6)return;if(sh()<CS[k]||P.gold<CG[k])return toast('빛의 조각이나 골드가 부족해요','#f66');spend(CS[k]);P.gold-=CG[k];P.tomb.lamp=k+1;window.LAMPN=k+1;recalc();
  var n=NPCS.find(function(q){return q.lamp===k});if(n){ring(n.x,n.y,120,LM[k].c);for(var i=0;i<30;i++)sparks.push({x:n.x,y:n.y-60,vx:R(-160,160),vy:R(-200,40),life:1,t:0,c:LM[k].c,r:R(2,4)})}
  toast('🔥 '+LM[k].n+'에 불이 붙었다! — '+LM[k].d,LM[k].c);try{sfx('fbig')}catch(e){}if(k+1>=6)setTimeout(function(){toast('☀️ 마을의 모든 등불이 밝혀졌다!','#ffe27a')},1500);try{saveGame()}catch(e){}renderNpc()};
 var _rn=renderNpc;renderNpc=function(){if(curNpc&&curNpc.lamp!=null){$('npc').innerHTML=lampHTML();return}return _rn.apply(this,arguments)};
 var st=document.createElement('style');st.textContent='#npc .lq{font-size:13px;color:#d8c8a8;line-height:1.55;font-style:italic}#npc .lq b{color:#ffe27a;font-style:normal}#npc .lst{display:flex;justify-content:space-between;font:14px var(--uif);color:#d8c8a8;background:#120d0a;border:1px solid #3a2e20;border-radius:7px;padding:7px 10px}#npc .lst b{color:#ffe27a;font-size:17px}'+
  '#npc .lpg{position:relative;height:20px;margin:8px 0;border-radius:10px;background:#120d0a;border:1px solid #5a4a30;overflow:hidden}#npc .lpg i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#b0701a,#ffe27a)}#npc .lpg span{position:relative;display:block;text-align:center;font:bold 12px/20px var(--uif);color:#fff;text-shadow:0 0 3px #000}'+
  '#npc .lls{display:flex;flex-direction:column;gap:6px}#npc .lc{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;background:#140f0b;border:1px solid #3a2e20;font-family:var(--uif)}#npc .lc .li{font-size:24px;width:34px;text-align:center}#npc .lc .lt{flex:1}#npc .lc .lt b{display:block;font-size:14.5px;color:#f0e0c0}#npc .lc .lt span{font-size:12.5px;color:#c8b898}'+
  '#npc .lc.on{border-color:var(--lc);background:linear-gradient(90deg,#2a2010,#140f0b);box-shadow:inset 0 0 12px #0008}#npc .lc.on .lt b{color:var(--lc)}#npc .lc.on .lt span{color:#f0e0c0}#npc .lc.nx{border-color:#c9a45a;box-shadow:0 0 10px #ffd94a33}#npc .lc.lk{opacity:.5}'+
  '#npc .lc .lr{display:flex;flex-direction:column;align-items:flex-end;gap:3px;flex:none}#npc .lc .lr small{font-size:11.5px;color:#ffe27a}#npc .lc .lr button{padding:5px 14px;border-radius:7px;border:1px solid #e0a040;background:linear-gradient(#5a3a10,#3a2408);color:#ffe8a8;font:bold 13px var(--uif);cursor:pointer}#npc .lc .lr button:disabled{opacity:.4;cursor:default}#npc .lc .lr .ok{font-style:normal;color:#8ff0a0;font-weight:700;font-size:12.5px}'+
  '#npc .lend{margin-top:10px;text-align:center;color:#ffe27a;font:bold 14px var(--uif);padding:8px;border:1px solid #c9a45a;border-radius:8px;background:#2a2010}#npc .lnt{margin-top:8px;font-size:11.5px;color:#8a7a60;text-align:center}';document.head.appendChild(st);
})();
