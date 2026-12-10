
/* RIFT: 태양을 가리는 탑 — 생존형 무한 층 (탑의 인도자, Lv.60) */
(function(){
 var MI=12;MAPS[MI]={n:'태양을 가리는 탑',lv:60,ml:[60,60],hide:1,rift:1};
 LAY[MI]={rooms:[[0,0,30,30]],cor:[],start:[15,15],arena:1,cap:1,rift:1,msg:'태양을 가리는 탑',gen:function(add){var n=0;for(var k=0;k<40&&n<9;k++){var i=2+Math.floor(Math.random()*24),j=2+Math.floor(Math.random()*24);if(Math.abs(i-15)<4&&Math.abs(j-15)<4)continue;for(var a=0;a<2;a++)for(var b=0;b<2;b++)D.fl.delete((i+a)+','+(j+b));n++}D.ft=D.ft.filter(function(t){return D.fl.has(t[0]+','+t[1])})}};
 NPCS.push({id:'rift',name:'탑의 인도자',icon:'🌑',x:TC-340,y:TC-230,col:'#2a1a4a',skin:'#c9b0e0',helm:'#4a2a7a',can:'#3a1a6a'});
 P.tomb=P.tomb||{best:0,time:0,runs:0};
 var RN=window.RIFT={on:false,f:0,g:0,guard:null,np:null};
 function best(){return (P.tomb&&P.tomb.rift)||0}
 function mult(f){return Math.pow(1.06,f-1)}
 function lvl(f){return Math.min(115,60+Math.floor(f*.7))}
 window.riftBar=function(){return '<i class=sp></i><b style="color:#c9a0ff">🌑 탑 '+RN.f+'층</b>'};
 window.riftHTML=function(){var b=best(),ok=P.lvl>=60,st=Math.max(1,b-1),fee=10000,can=P.gold>=fee;
  var h='<p class="rq">"저 탑이 태양을 가린 뒤로 세상은 어둠에 잠겼지… 끝없이 솟은 탑 꼭대기에 무엇이 있는지 아직 아무도 몰라. 얼마나 높이 오를 수 있겠나?"</p><div class="rbox"><div class="rr"><span>최고 기록</span><b>'+(b?b+'층':'없음')+'</b></div>'+
   '<div class="rr2"><b style="color:#ff9a8a">탑 안에서는 경험치 −30% · 아이템 드랍률 −30%</b><br>층마다 몬스터 체력·공격 +6% · 시간 제한 없음 · 쓰러지면 도전 끝<br>탑 게이지를 채우면 <b>탑의 수호자</b> 등장 → 처치하면 보상과 다음 층 포탈</div>'+
   '<div class="rr2">보상: 탑의 몬스터가 확률로 <b>탑의 상자</b>를 떨어뜨려요 — <b>높은 층일수록 잘 나와요</b><br>'+(function(){var q=tbR(Math.max(1,b));return '지금 최고 층 기준: 일반 '+q[0]+'% · 정예 '+q[1]+'% · 수호자 '+q[2]+'%'})()+'<br>상자: 골드 주머니 · 숙련 강화석 30% · 영석조각 5% · <b>1% 신화 장비</b><br>탑에서 쓰러져도 골드를 잃지 않아요 · 귀환(H)하면 그만두기</div><div class="rr"><span>입장료</span><b style="color:'+(can?'#ffd94a':'#ff7a6a')+'">10,000G</b></div></div>';
  if(!ok)return h+'<div class="rlock">🔒 Lv.60부터 입장할 수 있어요</div>';
  h+='<div class="rbtn"><button onclick="riftStart(1)">🌑 1층부터 시작</button>'+(b>1?'<button onclick="riftStart('+st+')">⏩ '+st+'층부터 시작<small>최고 기록 −1</small></button>':'')+'</div>'+(can?'':'<div class="rlock">💰 골드가 부족해요 (입장료 10,000G)</div>');return h};
 window.riftStart=function(f){if(P.lvl<60)return;if(P.gold<10000){toast('💰 골드가 부족합니다 (입장료 10,000G)','#ff7a6a');return}if(!window.__twOK){confirmBox('<div style="font-size:17px;font-weight:bold;color:#e0c8ff;margin-bottom:8px">🌑 태양을 가리는 탑</div><div style="font-size:13.5px;line-height:1.7">탑 안에서는<br><b style="color:#ff9a8a;font-size:15px">경험치 −30%</b> · <b style="color:#ff9a8a;font-size:15px">아이템 드랍률 −30%</b><br>대신 몬스터가 <b style="color:#c9a0ff">탑의 상자</b>를 떨어뜨려요<br><span style="font-size:12px;color:#b8a888">(높은 층일수록 드랍률 상승)</span><br><div style="margin-top:6px;font-size:14px">입장료 <b style="color:#ffd94a">10,000G</b></div><span style="color:#b8a888;font-size:12px">'+f+'층부터 시작 · 쓰러지면 도전 끝 (골드 손실 없음)</span></div>','입장하기',function(){window.__twOK=1;try{riftStart(f)}finally{window.__twOK=0}});return}P.gold-=10000;txt(P.x,P.y-60,'-10,000G','#ffd94a',1);closeNpc();RN.on=true;RN.f=f-1;P.tomb.runs=(P.tomb.runs||0)+1;next()};
 function next(){RN.f++;RN.g=0;RN.guard=null;RN.np=null;P.map=MI;P.fieldPos=null;P.fieldLoot=null;LAY[MI].msg='태양을 가리는 탑 '+RN.f+'층 — 몬스터를 처치해 탑 게이지를 채우면 수호자가 나타납니다';buildDungeon(MI);spawnFloor(RN.f);P.hp=Math.min(S.hp,P.hp+S.hp*.25);P.mp=Math.min(S.mp,P.mp+S.mp*.25)}
 function pool(){var c=[1,2,3,4,5,6,7,8,9,10],mi=c[Math.floor(Math.random()*c.length)],ts=MT.filter(function(t){return (t.mp||0)==mi&&t.mp!=99});return ts.length?ts:MT.filter(function(t){return !t.mp})}
 function spawnFloor(f){mon=[];var ts=pool(),n=Math.min(48,24+f),L=lvl(f),k=mult(f),W=30;for(var i=0;i<n;i++){var x,y,tries=0;do{x=(1.5+Math.random()*(W-3))*TS;y=(1.5+Math.random()*(W-3))*TS;tries++}while((Math.hypot(x-P.x,y-P.y)<520||!walk(x,y,16))&&tries<40);var n0=mon.length;mkMon(ts[Math.floor(Math.random()*ts.length)],L,i%7==0,x,y,false);var m=mon[n0];if(m){m.hp=m.mh=Math.round(m.mh*k);m.dm*=k;m.rf=1}}}
 function spawnGuard(){var base=TB[Math.floor(Math.random()*Math.min(10,TB.length))],t=Object.assign({},base),f=RN.f,L=lvl(f),k=mult(f);if(f>=8)t.fan=1;if(f>=15)t.nova=1;
  var x=P.x,y=P.y,a=Math.random()*6.28;for(var tr=0;tr<20;tr++){var xx=P.x+Math.cos(a)*320,yy=P.y+Math.sin(a)*320;if(walk(xx,yy,24)){x=xx;y=yy;break}a+=.6}
  var n0=mon.length;mkMon(t,L,1,x,y,1);var m=mon[n0];if(!m)return;m.hp=m.mh=Math.round(m.mh*.9*k);m.dm*=k*.9;m.rg_=1;m.rfg=1;m.ag=1;m.name='[탑의 수호자] '+base.n;RN.guard=m;ring(x,y,160,'#c06aff');for(var i=0;i<30;i++)sparks.push({x:x,y:y,vx:R(-160,160),vy:R(-160,160),life:.8,t:0,c:'#c9a0ff',r:R(2,3.5)});toast('🌑 탑의 수호자가 나타났다!','#c9a0ff');try{sfx('boom')}catch(e){}}
 /* 수호자 처치: 일반 보스 보상 대신 균열 보상 */
 var _bk=bossKill;bossKill=function(m){if(m&&m.rfg){floorClear(m);return}return _bk.apply(this,arguments)};
 function floorClear(m){var f=RN.f,L=lvl(f);if(f>best()){P.tomb.rift=f;toast('🏆 탑 신기록! '+f+'층','#ffd94a')}
  P.xp+=Math.round(L*30*XPM);ring(m.x,m.y,200,'#ffd94a');toast('🌑 '+f+'층 돌파! 포탈을 클릭해 다음 층으로','#ffd94a');try{sfx('fbig');saveGame()}catch(e){}
  var px=m.x,py=m.y,C=[[0,-240],[240,0],[-240,0],[0,240],[170,-170],[-170,170],[170,170],[-170,-170],[0,-170],[170,0],[-170,0],[0,170]];for(var ci=0;ci<C.length;ci++){var nx=m.x+C[ci][0],ny=m.y+C[ci][1],ok=true;try{ok=walk(nx,ny,22)}catch(e){}if(ok){px=nx;py=ny;break}}
  RN.np={x:px,y:py,t0:tt}}
 /* 게이지 */
 var _k=kill;kill=function(m){var was=m&&m.dead,r=_k.apply(this,arguments);if(RN.on&&m&&!was&&m.rf&&P.map==MI){RN.g=Math.min(100,RN.g+(m.el?9:2.8));if(RN.g>=100&&!RN.guard)spawnGuard()}return r};
 /* 끝 */
 var _gt=goTown;goTown=function(){if(RN.on){RN.on=false;var f=RN.f;setTimeout(function(){toast('🌑 탑 도전 종료 — '+f+'층 (최고 '+best()+'층)','#c9a0ff')},600);RN.np=null;RN.guard=null}return _gt.apply(this,arguments)};
 var _rv=revive;revive=function(){if(RN.on||P.map==MI){var g=P.gold;var r=_rv.apply(this,arguments);P.gold=g;return r}return _rv.apply(this,arguments)};
 var _up=update;update=function(dt){var r=_up.apply(this,arguments);if(RN.on&&P.zone=='field'&&P.map==MI&&!P.dead){var p=RN.np;if(p&&p.want&&Math.hypot(P.x-p.x,P.y-p.y)<60)npGo();
   if(!RN.guard&&RN.g<100&&!mon.some(function(m){return !m.dead&&m.rf})){RN.g=100;spawnGuard()}}return r};
 /* 포탈 클릭 입장 */
 function npGo(){P.goto=null;try{saveGame()}catch(e){}next()}
 function npHit(cx,cy){var p=RN.np;if(!p||!RN.on||P.zone!='field'||P.map!==MI||P.dead||tt-p.t0<.6)return false;var X=sx(p.x,p.y),Y=sy(p.x,p.y),a=cx/ZOOM,b=cy/ZOOM;return Math.abs(a-X)<36&&b>Y-104&&b<Y+18}
 function npUse(){var p=RN.np;if(Math.hypot(P.x-p.x,P.y-p.y)<110){npGo();return}p.want=1;P.atk=false;P.goto={x:p.x,y:p.y,pt:1};ring(p.x,p.y,30,'#c9a0ff')}
 var nsw=0;
 addEventListener('pointerdown',function(e){if(e.button||e.target!==cv)return;if(!npHit(e.clientX,e.clientY))return;e.stopImmediatePropagation();e.preventDefault();nsw=performance.now();npUse()},true);
 addEventListener('mousedown',function(e){if(performance.now()-nsw<500){e.stopImmediatePropagation();e.preventDefault()}},true);
 addEventListener('touchstart',function(e){if(e.target!==cv)return;for(var i=0;i<e.changedTouches.length;i++){var q=e.changedTouches[i];if(npHit(q.clientX,q.clientY)){e.stopImmediatePropagation();if(performance.now()-nsw>400){nsw=performance.now();npUse()}return}}},{capture:true,passive:false});
 var nph=false;addEventListener('mousemove',function(e){if(e.target!==cv)return;var h=npHit(e.clientX,e.clientY);if(h!==nph){nph=h;cv.style.cursor=h?'pointer':''}});
 /* 포탈 그리기 */
 var _ds=window.FEV&&FEV.drawList;if(window.FEV){FEV.drawList=function(L){_ds(L);var p=RN.np;if(RN.on&&p&&P.map==MI)L.push({d:p.x+p.y,f:function(){drawNP(p)}})}}
 function drawNP(p){var X=sx(p.x,p.y),Y=sy(p.x,p.y),a=Math.min(1,(tt-p.t0)/.6),T=tt;ctx.save();ctx.globalAlpha=a;ctx.save();ctx.translate(X,Y);ctx.scale(1,.45);ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(0,0,0,0,0,62);g.addColorStop(0,'rgba(190,120,255,.6)');g.addColorStop(1,'rgba(120,60,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,62,0,7);ctx.fill();ctx.rotate(T*1.4);ctx.strokeStyle='rgba(220,180,255,.85)';ctx.lineWidth=2;ctx.setLineDash([9,7]);ctx.beginPath();ctx.arc(0,0,40,0,7);ctx.stroke();ctx.setLineDash([]);ctx.restore();
  ctx.save();ctx.translate(X,Y-38);ctx.globalCompositeOperation='lighter';var g2=ctx.createRadialGradient(0,0,3,0,0,34);g2.addColorStop(0,'rgba(250,235,255,.95)');g2.addColorStop(.5,'rgba(170,100,255,.7)');g2.addColorStop(1,'rgba(90,30,200,0)');ctx.fillStyle=g2;ctx.beginPath();ctx.ellipse(0,0,24,Math.max(1,44*a),0,0,7);ctx.fill();ctx.lineWidth=2;for(var i=0;i<3;i++){ctx.strokeStyle='rgba(230,200,255,'+(.8-i*.2)+')';ctx.beginPath();ctx.ellipse(0,0,21-i*6,Math.max(1,40*a-i*10),0,-T*3+i*2,-T*3+i*2+4.2);ctx.stroke()}ctx.restore();
  ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#000';var tx='🌑 '+(RN.f+1)+'층으로 (클릭)';ctx.strokeText(tx,X,Y-94);ctx.fillStyle='#e0c8ff';ctx.fillText(tx,X,Y-94);ctx.restore();if(Math.random()<.4)sparks.push({x:p.x+R(-16,16),y:p.y+R(-6,6),vx:R(-10,10),vy:R(-60,-25),life:.9,t:0,c:'#d8b8ff',r:R(1.2,2.4)})}
 /* 균열 HUD (아래쪽) */
 var hud=document.createElement('div');hud.id='riftHud';document.body.appendChild(hud);var last='';
 setInterval(function(){var on=RN.on&&P.zone=='field'&&P.map==MI;hud.style.display=on?'block':'none';if(!on)return;var k=Math.round((mult(RN.f)-1)*100),txt2=RN.guard&&!RN.guard.dead?'탑의 수호자를 처치하세요!':RN.np?'포탈을 클릭해 다음 층으로':'탑 게이지';var h='<div class="rh1"><b>🌑 탑 '+RN.f+'층</b><span>몬스터 +'+k+'% · 최고 '+best()+'층</span></div><div class="rh2"><span>'+txt2+'</span><span>'+Math.round(RN.g)+'%</span></div><div class="rbar"><i style="width:'+RN.g+'%"></i></div>';if(h!==last){hud.innerHTML=h;last=h}},150);
 var st=document.createElement('style');st.textContent='#riftHud{position:fixed;left:50%;bottom:122px;transform:translateX(-50%);width:300px;display:none;z-index:6;background:#140e1ae8;border:1.5px solid #7a4ab0;border-radius:10px;padding:7px 12px;box-shadow:0 4px 14px #000b;pointer-events:none;font-family:var(--uif)}#riftHud .rh1{display:flex;align-items:baseline;justify-content:space-between}#riftHud .rh1 b{font-size:16px;color:#e0c8ff}#riftHud .rh1 span{font-size:11.5px;color:#b8a0d8}#riftHud .rh2{display:flex;justify-content:space-between;font-size:12px;color:#d8c8f0;margin:4px 0 3px}#riftHud .rbar{height:8px;border-radius:4px;background:#2a1a3a;overflow:hidden}#riftHud .rbar i{display:block;height:100%;background:linear-gradient(90deg,#7a3aff,#d08aff);transition:width .3s}'+
  'body.mob #riftHud{bottom:auto;top:96px;width:240px}#npc .rq{color:#c8b8e0;font-style:italic}#npc .rbox{background:#140e1a;border:1px solid #4a3a6a;border-radius:8px;padding:10px 12px;margin:6px 0 10px}#npc .rr{display:flex;justify-content:space-between;align-items:baseline;font-size:14px;color:#d8c8f0}#npc .rr b{font-size:20px;color:#ffd94a}#npc .rr2{font-size:12.5px;color:#d0c0e0;line-height:1.6;margin-top:8px}#npc .rr2 b{color:#e0b8ff}#npc .rbtn{display:flex;gap:8px}#npc .rbtn button{flex:1;padding:10px 0;border-radius:8px;border:1px solid #9a6ad0;background:#24133a;color:#f0e0ff;font-size:14px;font-weight:bold;cursor:pointer;font-family:inherit;display:flex;flex-direction:column;align-items:center;gap:2px}#npc .rbtn button small{font-size:11px;font-weight:normal;color:#c8b0e0}#npc .rbtn button:hover{filter:brightness(1.25)}#npc .rlock{text-align:center;color:#ff9a8a;font-size:14px;padding:10px}';document.head.appendChild(st);
})();
