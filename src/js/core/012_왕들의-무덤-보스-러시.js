/* ===================== 왕들의 무덤 (보스 러시) ===================== */
var BOSS11={n:'망각의 왕 모르티스',col:'#24222c',r:34,hp:60,sp:72,dm:3.4,min:1,mp:99,nova:1,laser:1,fan:1,blood:1};MT.push(BOSS11);
MV['망각의 왕 모르티스']={k:'demon',col:'#24222c',skin:'#d8d0c0',leg:'#101016',eye:'#c4f',horn:1};
var TB=[BOSS0,BOSS2,BOSST,BOSS3,BOSS4,BOSS5,BOSS6,BOSS7,BOSS8,BOSS9,BOSS11];
var TOMB_FEE=100000;
if(!P.tomb)P.tomb={best:0,time:0,runs:0};
function tLv(f){return f<10?100+f*2:120}
function tombBar(){const f=D.fl_||0,t=(D.t1||tt)-D.t0;return `<i class=sp></i>⚔ 왕들의 무덤 ${f>=11?'<b style="color:#ffd94a">완전 정복</b>':(f+1)+'/11층'} <i class=sp></i>⏱ ${fmtT(t)}`}
function tombSpawn(f){const a=LAY[11].ar[f],base=TB[f],t=Object.assign({},base);if(f>=3)t.fan=1;if(f>=5)t.nova=1;if(f>=7)t.laser=1;if(f>=9)t.blood=1;
 const L=tLv(f);mkMon(t,L,1,(a[0]+a[2]/2)*TS,(a[1]+a[3]/2)*TS,1);const m=mon[mon.length-1];const hm=(f<10?14+f*3:60)/base.hp;m.hp=m.mh=Math.round(m.mh*hm*1.5);m.dm*=Math.max(1,(2.4+f*.12)/base.dm);m.tf=1+f*.04;m.tomb=f;m.name='['+(f+1)+'층] '+base.n;
 ring(m.x,m.y,140,'#b48cff');for(let i=0;i<20;i++)sparks.push({x:m.x,y:m.y,vx:R(-150,150),vy:R(-150,150),life:.8,t:0,c:'#c9a0ff',r:2})}
var _bdTomb=buildDungeon;buildDungeon=function(mi){_bdTomb(mi);if(LAY[mi]&&LAY[mi].tomb){D.fl_=0;D.t0=tt;D.t1=0;P.tomb.runs=(P.tomb.runs||0)+1;tombSpawn(0);setTimeout(()=>toast('⚔ 1층 — '+TB[0].n+' (Lv.'+tLv(0)+')','#c9a0ff'),1800)}};
var _baTomb=bossAI;bossAI=function(m,dt,d){if(m.tomb!=null&&P.map==11){if(!m.rage&&m.hp>0&&m.hp<=m.mh*.3){m.rage=1;m.dm*=1.25;m.tf=(m.tf||1)*1.2;m.stun=Math.max(m.stun||0,.8);toast('👑 왕의 분노! '+m.name.replace(/^\[[^\]]*\] /,'')+'이(가) 격노했다','#ff5a3a');m.name+=' 🔥';sfx('fbig');ring(m.x,m.y,90,'#ff5a3a');setTimeout(()=>ring(m.x,m.y,170,'#ff8a5a'),150);setTimeout(()=>ring(m.x,m.y,250,'#ffb08a'),300);for(let i=0;i<30;i++)sparks.push({x:m.x,y:m.y,vx:R(-200,200),vy:R(-200,200),life:.8,t:0,c:i%2?'#ff5a3a':'#ffb070',r:2.5})}
 if(m.rage){m._ra=(m._ra||0)+dt;if(m._ra>.07){m._ra=0;const a=Math.random()*6.28,r=m.r*R(.6,1.1);sparks.push({x:m.x+Math.cos(a)*r,y:m.y+Math.sin(a)*r*.5,vx:R(-15,15),vy:R(-70,-30),life:.7,t:0,c:Math.random()<.5?'#ff4a2a':'#ff9a4a',r:2})}}}
 return _baTomb(m,m.tf&&P.map==11?dt*m.tf:dt,d)};
function tombOpen(f){const c=LAY[11].tc[f];if(!c)return;for(let i=c[0];i<c[0]+c[2];i++)for(let j=c[1];j<c[1]+c[3];j++){const k=i+','+j;if(!D.fl.has(k)){D.fl.add(k);D.ft.push([i,j])}}wallsRebuild()}
var _kTomb=kill;kill=function(m){const r=_kTomb(m);if(P.map==11&&D&&D.lay&&D.lay.tomb&&m.boss&&m.tomb!=null){const f=m.tomb;D.fl_=f+1;if(D.fl_>(P.tomb.best||0))P.tomb.best=D.fl_;
  if(D.fl_<11){tombOpen(f);toast('⚔ '+(f+1)+'층 돌파! 다음 문이 열렸습니다 — '+(f+2)+'층: '+TB[f+1].n+' (Lv.'+tLv(f+1)+')','#ffd94a');setTimeout(()=>{if(D&&D.lay&&D.lay.tomb&&P.zone=='field')tombSpawn(f+1)},2500)}
  else{D.t1=tt;const tm=D.t1-D.t0,nb=!P.tomb.time||tm<P.tomb.time;if(nb)P.tomb.time=tm;tombReward(m);toast('👑 왕들의 무덤 완전 정복! 기록 '+fmtT(tm)+(nb?' — 최고 기록!':''),'#ffd94a')}
  try{saveGame()}catch(e){}}return r};
function tombReward(m){let it=null;for(let i=0;i<400;i++){const g=genItem(122,80,null,null,true,[100,100,100]);if(g.rar==4){it=g;break}}if(it){loot.push({k:'i',x:m.x,y:m.y+40,it,t:0});mythicDrop(m.x,m.y+40)}
 for(let i=0;i<2;i++)loot.push({k:'i',x:m.x+R(-70,70),y:m.y+R(-70,70),it:genItem(122,80,null,null,true,[100,100,100]),t:0});
 P.gems+=3;addStk('sheet',2);P.gold+=300000;txt(m.x,m.y-70,'👑 정복 보상','#ffd94a',1);toast('정복 보상: 신화 1 · 전설 2 · 영석조각 3 · 숙련 강화석 2 · 300,000G','#ffd94a')}
var _gtTomb=goTown;goTown=function(){const was=P.map==11;const r=_gtTomb.apply(this,arguments);if(was){P.map=P.tombPrev||0;P.fieldPos=null;P.fieldLoot=null}return r};
function tombEnter(){if(P.lvl<90)return toast('왕들의 무덤 입장 레벨: 90','#f66');if(P.gold<TOMB_FEE)return toast('입장료 부족 ('+TOMB_FEE.toLocaleString()+'G 필요)','#f66');P.gold-=TOMB_FEE;P.tombPrev=P.map==11?0:P.map;goField(11)}
function tombHTML(){const b=P.tomb.best||0;let h=`<p>"왕들이 잠든 곳이다… 열한 명의 왕을 모두 쓰러뜨린 자는 아직 없지. 쓰러지면 끝, 물러나면 기권이다."</p>
 <div class=fbox><div class=row><span>최고 도달</span><b style="color:#ffd94a">${b>=11?'👑 완전 정복':b+' / 11층'}</b></div><div class=row><span>최단 정복 기록</span><b>${P.tomb.time?fmtT(P.tomb.time):'—'}</b></div><div class=row><span>도전 횟수</span><b>${P.tomb.runs||0}회</b></div></div><div style="margin:6px 0 4px"><b>왕들의 순서</b></div><div style="font-size:13px;line-height:1.7">`;
 TB.forEach((t,f)=>{h+=`<div style="display:flex;justify-content:space-between;${f<b?'color:#9f9':f==b?'color:#ffd94a':'color:#9a8a70'}"><span>${f<b?'✔':f==b?'▶':'·'} ${f+1}층 ${t.n}</span><span>Lv.${tLv(f)}</span></div>`});
 h+=`</div><div style="font-size:12px;color:#b8a888;margin-top:6px">입장 Lv.90 · 보스만 등장 · 층이 오를수록 패턴이 빨라지고 다른 왕의 패턴이 섞입니다.<br>완전 정복 보상: 📦 신화 장비 상자 1개 (열면 10% 신화 장비 · 90% 영석조각 5 + 숙련 강화석 6)</div>
 <button class="nb fbtn" onclick="tombEnter()" ${P.lvl<90||P.gold<TOMB_FEE?'style="opacity:.5"':''}>💀 무덤에 들어간다 · ${TOMB_FEE.toLocaleString()}G</button>`;return h}
function drawTomb(X,Y,hv,n){ctx.save();
 ctx.fillStyle='#16141c';ctx.fillRect(X-58,Y-120,16,118);ctx.fillRect(X+42,Y-120,16,118);ctx.fillStyle='#24222c';ctx.fillRect(X-58,Y-120,4,118);ctx.fillRect(X+42,Y-120,4,118);
 ctx.beginPath();ctx.moveTo(X-62,Y-118);ctx.quadraticCurveTo(X,Y-170,X+62,Y-118);ctx.lineTo(X+62,Y-108);ctx.quadraticCurveTo(X,Y-156,X-62,Y-108);ctx.closePath();ctx.fillStyle='#1c1a24';ctx.fill();ctx.strokeStyle='#3a3448';ctx.lineWidth=1.5;ctx.stroke();
 ctx.fillStyle='#d8d0c0';ctx.font=(14*FZ)+'px serif';ctx.textAlign='center';ctx.fillText('💀',X,Y-136);
 const g=ctx.createRadialGradient(X,Y-62,4,X,Y-62,46);g.addColorStop(0,'rgba(200,140,255,.55)');g.addColorStop(.6,'rgba(110,50,180,.28)');g.addColorStop(1,'rgba(40,10,70,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y-62,40,56,0,0,7);ctx.fill();
 ctx.strokeStyle='rgba(210,170,255,.5)';ctx.lineWidth=1.4;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(X,Y-62,30-i*8,46-i*12,0,tt*.8+i*2,tt*.8+i*2+4);ctx.stroke()}
 ctx.restore();
 fig(X+64,Y-2,1.08,{d:sx(P.x,P.y)>=X+64?1:-1,col:n.col,skin:n.skin,helm:n.helm,leg:'#14121a',eye:'#c4f'});
 LTS.push([X,Y-60,150,'#b48cff']);
 ctx.textAlign='center';ctx.font=(hv?'bold ':'')+(13*FZ)+'px Georgia,serif';const t=n.icon+' '+n.name,w=ctx.measureText(t).width+14;ctx.fillStyle='#000a';ctx.fillRect(X-w/2,Y-196,w,19);ctx.strokeStyle=hv?'#ffd94a':'#6a4a8a';ctx.lineWidth=1;ctx.strokeRect(X-w/2,Y-196,w,19);ctx.fillStyle=hv?'#ffd94a':'#e8d8ff';ctx.fillText(t,X,Y-182);ctx.font=(10.5*FZ)+'px Georgia,serif';ctx.fillStyle='#b9a0e0';ctx.fillText('— 보스 러시 —',X,Y-166)}

