/* ===================== 룬 시스템 ===================== */
var GM=[0,1,1.6,2.5],RGN=['','일반','희귀','전설'],RGC=['','#cfcfcf','#4aa8ff','#ffa030'];
var RUNES=[
 {id:'vortex',sk:'m1',n:'회오리의 룬',e:'🌀',d:g=>`돌진이 끝난 자리에 2초간 회오리가 남아 반경 160의 적을 끌어당기고 0.3초마다 기본공격의 ${Math.round(40*g)}% 피해`},
 {id:'frostspin',sk:'m1',n:'서리 칼날의 룬',e:'❄',d:g=>`회전 피해 +${Math.round(30*g)}%, 맞은 적이 ${Math.round(25*g)}% 확률로 1.5초간 빙결`},
 {id:'split',sk:'m2',n:'분열의 룬',e:'🔷',d:g=>`장판이 작은 장판 3개로 나뉘어 삼각형으로 펼쳐짐 (각 피해 ${Math.round((70+15*g))}%)`},
 {id:'permafrost',sk:'m2',n:'영구 동토의 룬',e:'🧊',d:g=>`범위에 들어온 적을 ${(1+.5*g).toFixed(1)}초간 빙결 (정예 절반, 보스 면역)`},
 {id:'pathbolt',sk:'m3',n:'섬전 궤적의 룬',e:'⚡',d:g=>`순간이동 경로에 있는 적에게 기본공격의 ${Math.round(100*g)}% 피해 + 0.5초 경직`},
 {id:'phase',sk:'m3',n:'위상의 룬',e:'🌫',d:g=>`순간이동 후 ${(.5+.35*g).toFixed(2)}초간 무적, 순간이동 쿨타임 ${Math.round(15*g)}% 감소`},
 {id:'shower',sk:'m5',n:'유성우의 룬',e:'☄',d:g=>`큰 운석 대신 작은 운석 ${Math.round(6+2*g)}개가 범위에 쏟아짐 (각 기본 운석의 35%)`},
 {id:'magma',sk:'m5',n:'용암의 룬',e:'🌋',d:g=>`운석이 떨어진 자리에 4초간 용암 장판, 0.5초마다 기본공격의 ${Math.round(50*g)}% 피해`},
 {id:'judg',sk:'w1',n:'심판의 룬',e:'⚖',d:g=>`맞은 적에게 성흔을 새겨 2초 뒤 성스러운 폭발 (기본공격의 ${Math.round(150*g)}%)`},
 {id:'grace',sk:'w1',n:'은총의 룬',e:'🕊',d:g=>`회복량 +${Math.round(50*g)}%, 5초간 공격력 +${Math.round(15*g)}%`},
 {id:'thorns',sk:'w2',n:'가시의 룬',e:'🌹',d:g=>`결계 중 공격받으면 주변 적에게 기본공격의 ${Math.round(80*g)}% 반사 피해`},
 {id:'aegis',sk:'w2',n:'불굴의 룬',e:'🛡',d:g=>`결계 지속시간 +${Math.round(30*g)}%, 결계가 끝날 때 최대 생명력의 ${Math.round(15*g)}% 회복`},
 {id:'shatter',sk:'b1',n:'파편의 룬',e:'💥',d:g=>`구체가 터질 때 작은 암흑 구체 ${Math.round(3+g)}개가 사방으로 흩어짐 (각 40%)`},
 {id:'grav',sk:'b1',n:'중력의 룬',e:'🕳',d:g=>`날아가는 구체가 반경 ${Math.round(100+20*g)}의 적을 빨아들임`},
 {id:'contagion',sk:'b2',n:'전염의 룬',e:'🦠',d:g=>`저주받은 적이 죽으면 반경 ${Math.round(120+30*g)}의 적에게 저주가 옮음`},
 {id:'wither',sk:'b2',n:'쇠약의 룬',e:'🥀',d:g=>`저주 지속 피해 +${Math.round(40*g)}%, 저주받은 적 이동속도 대폭 감소`},
 {id:'legion',sk:'s1',n:'군단의 룬',e:'⚔',d:g=>`해골 전사 +${g>=2.5?2:1}기 추가 소환`},
 {id:'boneburst',sk:'s1',n:'뼈 폭발의 룬',e:'🦴',d:g=>`해골이 사라질 때 폭발해 주변에 기본공격의 ${Math.round(150*g)}% 피해`},
 {id:'overload',sk:'m6',n:'과부하의 룬',e:'⚡',d:g=>`튕기는 횟수 +1, 마지막에 맞은 적 자리에서 번개 폭발 (반경 120, 기본공격의 ${Math.round(60*g)}% 피해)`},
 {id:'conduct',sk:'m6',n:'전도의 룬',e:'🔗',d:g=>`번개가 이미 맞은 적에게도 다시 튕길 수 있음 (다시 맞으면 피해 50%) · 튕기는 거리 +${Math.round(40*g)}`},
 {id:'focus',sk:'m7',n:'집속의 룬',e:'🔆',d:g=>`같은 적을 계속 비추면 0.2초마다 피해 +8% 누적 (최대 +${Math.round(80*g)}%) · 대상이 바뀌면 초기화`},
 {id:'refract',sk:'m7',n:'굴절의 룬',e:'💠',d:g=>`광선이 처음 맞은 적에게서 꺾여 근처 적 2마리에게 갈라짐 (각 본 피해의 ${Math.round(30*g)}%)`},
 {id:'echo',sk:'s2',n:'메아리의 룬',e:'🔔',d:g=>`0.8초 뒤 같은 자리에서 한 번 더 폭발 (피해 ${Math.round(50*g)}%)`},
 {id:'siphon',sk:'s2',n:'흡혼의 룬',e:'💚',d:g=>`맞은 적 1마리당 최대 생명력·마나의 ${(1*g).toFixed(1)}% 회복`}];
var RBY={};for(const r of RUNES)RBY[r.id]=r;
var VORT=[],LAVA=[],RFX=[];
function rSlots(){return P.job&&P.lvl>=60?2:1}
function rG(sk,id){const a=P.rsl&&P.rsl[sk];if(!a)return 0;const f=a.find(q=>q.id==id);return f?GM[f.g]:0}
function addRune(id,g,n){P.runes=P.runes||{};const a=P.runes[id]||(P.runes[id]=[0,0,0]);a[g-1]+=n||1}
function rCnt(id,g){return(P.runes&&P.runes[id]&&P.runes[id][g-1])||0}
function rollRuneG(lv){lv=lv||60;const t=lv>=60?[.007,.07]:lv>=40?[.004,.05]:[.002,.03];const r=Math.random();return r<t[0]?3:r<t[0]+t[1]?2:1}
function freeze(e,dur){if(e.boss||e.dead)return;dur*=e.el?.5:1;e.stun=Math.max(e.stun||0,dur);e.frz=Math.max(e.frz||0,dur)}
function rSkills(){const a=['m1','m2','m3','m5','m6','m7'];if(P.job&&JOBS&&JOBS[P.job])for(const n of JOBS[P.job].nodes)a.push(n.id);return a}
function skName(id){for(const k in TREE)for(const n of TREE[k].nodes)if(n.id==id)return n.n;for(const j in JOBS)for(const n of JOBS[j].nodes)if(n.id==id)return n.n;return id}
function skCls(id){return id[0]=='m'?'staff':'j'}
/* ---- 스킬 후킹 ---- */
(function(){
 const w=(id,fn)=>{const o=SK[id];SK[id]=function(r){return fn(o,r)}};
 w('m1',(o,r)=>{const res=o(r);const g=rG('m1','vortex');if(g&&P.dash){const cb=P.dash.cb;P.dash.cb=()=>{cb&&cb();VORT.push({x:P.x,y:P.y,t:2,tk:0,g,a:Math.random()*6})}}return res});
 w('m2',(o,r)=>{const n0=zones.length;o(r);const z=zones[zones.length-1];if(!z||zones.length===n0)return;const gs=rG('m2','split'),gp2=rG('m2','permafrost');if(gp2){z.pf=gp2;z.hit=new Set()}
  if(gs){zones.pop();const a0=Math.random()*6.28;for(let i=0;i<3;i++){const a=a0+i*2.094;zones.push(Object.assign({},z,{x:z.x+Math.cos(a)*z.r*.75,y:z.y+Math.sin(a)*z.r*.75,r:Math.round(z.r*.6),m:z.m*(.7+.15*gs),hit:new Set()}))}}});
 w('m3',(o,r)=>{const sx0=P.x,sy0=P.y;const res=o(r);const gb=rG('m3','pathbolt'),gp3=rG('m3','phase');if(P.dash){const cb=P.dash.cb;P.dash.cb=()=>{cb&&cb();const ex=P.x,ey=P.y;
  if(gb){const dx=ex-sx0,dy=ey-sy0,L=hyp(dx,dy)||1;for(const e of mon){if(e.dead)continue;const t=Math.max(0,Math.min(1,((e.x-sx0)*dx+(e.y-sy0)*dy)/(L*L))),px=sx0+dx*t,py=sy0+dy*t;if(hyp(e.x-px,e.y-py)<40+e.r){dmg(e,gb,10);if(!e.boss)e.stun=Math.max(e.stun||0,.5)}}
   const seed=Math.random()*100;sfxs(sx0,sy0,.45,(k,X,Y)=>{const X2=sx(ex,ey),Y2=sy(ex,ey);ctx.globalCompositeOperation='lighter';for(let w2=0;w2<2;w2++){ctx.strokeStyle=w2?'rgba(140,200,255,'+(.35*(1-k))+')':'rgba(230,245,255,'+(.8*(1-k))+')';ctx.lineWidth=w2?6:1.8;ctx.beginPath();ctx.moveTo(X,Y-26);const n=9;for(let i=1;i<n;i++){const u=i/n,j=(Math.sin(seed+i*12.9+w2)*.5)*22*(1-k*.5);ctx.lineTo(X+(X2-X)*u+j,Y-26+(Y2-Y)*u+j*.5)}ctx.lineTo(X2,Y2-26);ctx.stroke()}});for(let i=0;i<10;i++){const u=i/9;sparks.push({x:sx0+(ex-sx0)*u,y:sy0+(ey-sy0)*u,vx:R(-20,20),vy:R(-25,-5),life:.5,t:0,c:'#bfe0ff',r:1.6})}}
  if(gp3){P.inv_t=Math.max(P.inv_t,.5+.35*gp3);const i3=[0,1,2,3,4,5,6,7].find(i=>SN(i)&&SN(i).id=='m3');if(i3!=null)P.cd[i3]*=1-.15*gp3;if(P.esk=='m3'&&P.ecd>0)P.ecd*=1-.15*gp3;sfxs(ex,ey,.6,(k,X,Y)=>{ctx.strokeStyle='rgba(200,220,255,'+(.6*(1-k))+')';ctx.lineWidth=1.5;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(X,Y-28,(14+i*7)*(1+k*.6),(26+i*9)*(1+k*.4),0,0,7);ctx.stroke()}})}}}return res});
 w('m5',(o,r)=>{const n0=mets.length;o(r);const gs=rG('m5','shower'),gl=rG('m5','magma');const nw=mets.slice(n0);
  if(gs&&nw.length){const c=nw[0];mets.length=n0;const n=Math.round(6+2*gs);for(let i=0;i<n;i++){const a=Math.random()*6.28,d=Math.sqrt(Math.random())*c.rd*1.1;mets.push({x:c.x+Math.cos(a)*d,y:c.y+Math.sin(a)*d,t:0,dur:.55,delay:.25+i*.12,m:c.m*.35,rd:Math.max(60,c.rd*.4),sm:1,lava:gl?1:0})}}
  else if(gl)for(const m of nw)m.lava=1;LAVA.g=gl});
 w('w1',(o,r)=>{const x=P.x,y=P.y,R0=170+15*(r-1);o(r);const gj=rG('w1','judg'),gg=rG('w1','grace');
  if(gj)for(const e of mon)if(!e.dead&&hyp(e.x-x,e.y-y)<R0+e.r){e.jd=2;e.jdm=1.5*gj}
  if(gg){const h=S.hp*(.04+.008*r)*.5*gg;P.hp=Math.min(S.hp,P.hp+h);P.rg=5;P.rgv=15*gg;for(let i=0;i<10;i++)sparks.push({x:P.x+R(-20,20),y:P.y+R(-10,10),vx:R(-10,10),vy:R(-40,-15),life:1.2,t:0,c:'#ffe8a0',r:2})}});
 w('w2',(o,r)=>{o(r);const ga=rG('w2','aegis');if(ga){P.ward*=1+.3*ga;P.aeg=ga}else P.aeg=0});
 w('b1',(o,r)=>{const n0=proj.length;o(r);const p=proj[proj.length-1];if(p&&proj.length>n0){const gg=rG('b1','grav');if(gg)p.grav=100+20*gg}});
 w('b2',(o,r)=>{o(r);const gw=rG('b2','wither');if(gw)for(const e of mon)if(e.cu>5.9){e.cud*=1+.4*gw;e.wth=1}});
 w('s1',(o,r)=>{const n0=ALLY.length;o(r);const gl=rG('s1','legion');if(gl){const add=gl>=2.5?2:1,b=ALLY[n0];for(let i=0;i<add;i++){const a=Math.random()*6.28,x=P.x+Math.cos(a)*60,y=P.y+Math.sin(a)*60;ALLY.push({x,y,t:15,ac:0,m:b?b.m:1.6,ph:Math.random()*6,rs:tt})}}if(rG('s1','boneburst'))for(const a of ALLY)a.bb=rG('s1','boneburst')});
 w('s2',(o,r)=>{const[x,y]=toward(450),R0=170+10*(r-1),m=10+2*(r-1);o(r);const ge=rG('s2','echo'),gs=rG('s2','siphon');
  if(gs){setTimeout(()=>{let n=0;for(const e of mon)if(!e.dead&&hyp(e.x-x,e.y-y)<R0+e.r){n++;const ex=e.x,ey=e.y;sfxs(ex,ey,.7,(k,X,Y)=>{const PX=sx(P.x,P.y),PY=sy(P.x,P.y)-30,qx=X+(PX-X)*k,qy=Y-20+(PY-Y+20)*k-Math.sin(k*3.14)*30;ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(140,255,180,'+(1-k*.6)+')';ctx.beginPath();ctx.arc(qx,qy,3.2,0,7);ctx.fill()})}if(n){P.hp=Math.min(S.hp,P.hp+S.hp*.01*gs*n);P.mp=Math.min(S.mp,P.mp+S.mp*.01*gs*n);txt(P.x,P.y-44,'+흡혼','#8fc')}},380)}
  if(ge)setTimeout(()=>{sfxs(x,y,.6,(k,X,Y)=>{for(let i=0;i<6;i++){const a=i/6*6.283+k*2,d=R0*(.15+k*.8);ctx.globalAlpha=.6;ghostFace(ctx,X+Math.cos(a)*d,Y-24+Math.sin(a)*d*.5-k*20,.9,(1-k))}ctx.globalAlpha=1;ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(X,Y-20,0,X,Y-20,R0*(.3+k*.7));g.addColorStop(0,'rgba(200,170,255,'+(.4*(1-k))+')');g.addColorStop(1,'rgba(160,100,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y-20,R0*(.3+k*.7),R0*(.3+k*.7)*.6,0,0,7);ctx.fill()});setTimeout(()=>{for(const e of mon)if(!e.dead&&hyp(e.x-x,e.y-y)<R0+e.r)dmg(e,m*.5*ge,10);ring(x,y,R0*.8,'#c9a0ff')},250)},800)});
})();
/* 회전 서리 */
function spinFrost(e){const g=rG('m1','frostspin');if(g&&Math.random()<.25*g)freeze(e,1.5);return 1+.3*g}
/* 암흑 구체 폭발 후 파편 */
function runeOnVoid(x,y,m){const g=rG('b1','shatter');if(!g)return;const n=Math.round(3+g),a0=Math.random()*6.28;for(let i=0;i<n;i++){const a=a0+i/n*6.283;proj.push({k:'voidS',tr:[],x,y,vx:Math.cos(a)*300,vy:Math.sin(a)*300,mult:m*.4,pierce:true,aoe:60,life:.6,col:'#b05aff',r:6,hit:new Set()})}}
/* 처치 훅: 전염 + 룬 드랍 */
(function(){const ok=kill;kill=function(m){const cu=m.cu>0,cuv=m.cuv,cud=m.cud,mx2=m.x,my2=m.y;const r=ok.apply(this,arguments);
 const gc=rG('b2','contagion');if(cu&&gc){const R0=120+30*gc;for(const e of mon)if(!e.dead&&e!==m&&hyp(e.x-mx2,e.y-my2)<R0){e.cu=4;e.cuv=cuv;e.cud=cud;e.cuT=tt;const ex=e.x,ey=e.y;sfxs(mx2,my2,.45,(k,X,Y)=>{const TX=sx(ex,ey),TY=sy(ex,ey)-25;ctx.strokeStyle='rgba(190,90,255,'+(1-k)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X,Y-25);ctx.quadraticCurveTo((X+TX)/2,Math.min(Y,TY)-40,X+(TX-X)*k,Y-25+(TY-Y)*k);ctx.stroke()})}}
 if(P.zone=='field'&&m.l>=15){const ch=m.boss?.3:m.el?.08:.005;if(Math.random()<ch){const rr=pick(RUNES);loot.push({k:'r',x:mx2+R(-20,20),y:my2+R(-20,20),rid:rr.id,g:rollRuneG(m.l)})}}return r}})();
/* 결계 가시 */
(function(){const oh=hurt;hurt=function(d,ml){const w=P.ward>0,h0=P.hp;const r=oh.apply(this,arguments);const g=rG('w2','thorns');if(w&&g&&P.hp<h0&&tt-(P.thT||0)>.4){P.thT=tt;for(const e of mon)if(!e.dead&&hyp(e.x-P.x,e.y-P.y)<170){dmg(e,.8*g,20);const ex=e.x,ey=e.y;sfxs(P.x,P.y,.3,(k,X,Y)=>{const TX=sx(ex,ey),TY=sy(ex,ey)-25;ctx.strokeStyle='rgba(255,220,130,'+(1-k)+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(X+(TX-X)*k*.6,Y-30+(TY-Y+30)*k*.6);ctx.lineTo(X+(TX-X)*Math.min(1,k*1.4),Y-30+(TY-Y+30)*Math.min(1,k*1.4));ctx.stroke()})}}return r}})();
/* 매 프레임 룬 효과 */
function runeUpd(dt){
 for(const v of VORT){v.t-=dt;v.tk-=dt;for(const e of mon){if(e.dead||e.boss)continue;const dx=v.x-e.x,dy=v.y-e.y,d=hyp(dx,dy);if(d<160&&d>12){const nx=e.x+dx/d*90*dt,ny=e.y+dy/d*90*dt;if(!D||walk(nx,ny,6)){e.x=nx;e.y=ny}}}if(v.tk<=0){v.tk=.3;for(const e of mon)if(!e.dead&&hyp(e.x-v.x,e.y-v.y)<110+e.r)dmg(e,.4*v.g,0)}if(Math.random()<.6)sparks.push({x:v.x+R(-90,90),y:v.y+R(-45,45),vx:R(-20,20),vy:R(-30,-5),life:.5,t:0,c:'#cfe8ff',r:1.6})}VORT=VORT.filter(v=>v.t>0);
 for(const l of LAVA){l.t-=dt;l.tk-=dt;if(l.tk<=0){l.tk=.5;for(const e of mon)if(!e.dead&&hyp(e.x-l.x,e.y-l.y)<l.r+e.r)dmg(e,.5*l.g,0,1)}if(Math.random()<.35)sparks.push({x:l.x+R(-l.r,l.r)*.7,y:l.y+R(-l.r,l.r)*.35,vx:R(-6,6),vy:R(-35,-12),life:.7,t:0,c:Math.random()<.5?'#ffb050':'#ff6a20',r:1.8})}LAVA=LAVA.filter(l=>l.t>0);
 for(const e of mon){if(e.dead)continue;if(e.frz>0)e.frz-=dt;if(e.wth&&e.cu>0)e.sl=Math.max(e.sl||0,.2);if(e.jd>0){e.jd-=dt;if(e.jd<=0){const ex=e.x,ey=e.y,mm=e.jdm;e.jd=0;for(const q of mon)if(!q.dead&&hyp(q.x-ex,q.y-ey)<90+q.r)dmg(q,mm,20);sfxs(ex,ey,.6,(k,X,Y)=>{ctx.globalCompositeOperation='lighter';const w2=(1-k)*14,g=ctx.createLinearGradient(0,Y-200,0,Y);g.addColorStop(0,'rgba(255,230,150,0)');g.addColorStop(1,'rgba(255,230,150,'+(.75*(1-k))+')');ctx.fillStyle=g;ctx.fillRect(X-w2,Y-200,w2*2,200)});ring(ex,ey,90,'#ffe08a')}}}
 for(const p of proj)if(p.grav&&!p.dead)for(const e of mon){if(e.dead||e.boss)continue;const dx=p.x-e.x,dy=p.y-e.y,d=hyp(dx,dy);if(d<p.grav&&d>10){const nx=e.x+dx/d*140*dt,ny=e.y+dy/d*140*dt;if(!D||walk(nx,ny,6)){e.x=nx;e.y=ny}}}
 for(const a of ALLY)if(a.bb&&a.t<=.08&&!a.bx){a.bx=1;for(const e of mon)if(!e.dead&&hyp(e.x-a.x,e.y-a.y)<100+e.r)dmg(e,1.5*a.bb,25);const ax=a.x,ay=a.y;for(let i=0;i<12;i++){const an=i/12*6.28;sparks.push({x:ax,y:ay,vx:Math.cos(an)*170,vy:Math.sin(an)*170,life:.5,t:0,c:i%2?'#e8f0e0':'#6fdc9a',r:2.6})}ring(ax,ay,100,'#6fdc9a')}
 if(P.wPrev>0&&!(P.ward>0)&&P.aeg){const h=S.hp*.15*P.aeg;P.hp=Math.min(S.hp,P.hp+h);txt(P.x,P.y-44,'+'+Math.round(h),'#9f9');ring(P.x,P.y,70,'#c8f0a0');P.aeg=0}P.wPrev=P.ward||0;
 if(P.rg>0&&Math.random()<.25)sparks.push({x:P.x+R(-14,14),y:P.y+R(-6,6),vx:R(-6,6),vy:R(-30,-10),life:.9,t:0,c:'#ffe8a0',r:1.6})}
/* 그리기 */
function drawVort(v){const fa=Math.min(1,v.t*2,(2-v.t)*4);gp(v.x,v.y,()=>{ctx.save();ctx.globalAlpha=fa*.8;ctx.strokeStyle='rgba(200,230,255,.6)';ctx.lineWidth=2;for(let i=0;i<4;i++){const a0=-tt*5+i*1.571;ctx.beginPath();for(let k=0;k<=20;k++){const q=k/20,rr=20+q*140,a=a0+q*3;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}ctx.globalAlpha=fa*(.35+.15*i/4);ctx.stroke()}const g=ctx.createRadialGradient(0,0,0,0,0,150);g.addColorStop(0,'rgba(200,230,255,.25)');g.addColorStop(1,'rgba(200,230,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,150,0,7);ctx.fill();ctx.restore()});
 const X=sx(v.x,v.y),Y=sy(v.x,v.y);ctx.save();ctx.globalAlpha=fa*.55;for(let k=0;k<5;k++){const rr=26-k*4,yy=Y-8-k*14;ctx.strokeStyle='rgba(220,240,255,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(X+Math.sin(tt*6+k)*3,yy,rr,rr*.32,0,-tt*7+k,-tt*7+k+4.2);ctx.stroke()}ctx.restore()}
function drawLava(l){const fa=Math.min(1,(4-l.t)*4,l.t*1.5);gp(l.x,l.y,()=>{ctx.save();ctx.globalAlpha=fa;const g=ctx.createRadialGradient(0,0,0,0,0,l.r);g.addColorStop(0,'rgba(255,190,90,.75)');g.addColorStop(.55,'rgba(230,80,20,.55)');g.addColorStop(1,'rgba(60,10,5,0)');ctx.fillStyle=g;ctx.beginPath();for(let i=0;i<=16;i++){const a=i/16*6.283,rr=l.r*(.85+.15*Math.sin(i*2.7+l.s))+Math.sin(tt*2+i)*2;ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}ctx.fill();ctx.strokeStyle='rgba(255,220,140,'+(.5+.3*Math.sin(tt*4))+')';ctx.lineWidth=1.6;for(let i=0;i<6;i++){const a=i*1.047+l.s;ctx.beginPath();ctx.moveTo(Math.cos(a)*l.r*.15,Math.sin(a)*l.r*.15);ctx.lineTo(Math.cos(a+.3)*l.r*.5,Math.sin(a+.3)*l.r*.5);ctx.lineTo(Math.cos(a)*l.r*.8,Math.sin(a)*l.r*.8);ctx.stroke()}ctx.restore()})}
function drawRuneOverlay(m,X,Y,s){if(m.frz>0){const h=s*58,w=m.r*1.6,al=m.frz<.4?(Math.sin(tt*30)>0?.5:.25):.55;ctx.save();ctx.globalAlpha=al;const g=ctx.createLinearGradient(0,Y-h,0,Y);g.addColorStop(0,'rgba(230,248,255,.75)');g.addColorStop(1,'rgba(120,190,255,.5)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(X-w,Y);ctx.lineTo(X-w*1.1,Y-h*.55);ctx.lineTo(X-w*.5,Y-h);ctx.lineTo(X+w*.4,Y-h*1.04);ctx.lineTo(X+w*1.1,Y-h*.6);ctx.lineTo(X+w,Y);ctx.closePath();ctx.fill();ctx.globalAlpha=al*1.4;ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=1.2;ctx.stroke();ctx.beginPath();ctx.moveTo(X-w*.5,Y-h);ctx.lineTo(X-w*.1,Y-h*.4);ctx.lineTo(X+w*1.1,Y-h*.6);ctx.moveTo(X-w*.1,Y-h*.4);ctx.lineTo(X-w*.2,Y);ctx.stroke();ctx.restore()}
 if(m.jd>0){ctx.save();ctx.translate(X,Y-s*70);ctx.rotate(tt*2);ctx.strokeStyle='rgba(255,224,138,'+(.6+.3*Math.sin(tt*10))+')';ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(0,0,9,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(6,0);ctx.moveTo(0,-6);ctx.lineTo(0,6);ctx.stroke();ctx.restore()}
 if(m.wth&&m.cu>0&&Math.random()<.06)sparks.push({x:m.x+R(-6,6),y:m.y,vx:0,vy:R(8,18),life:.6,t:0,c:'#4a6a2a',r:2})}
function drawRuneProj(p,X,Y){if(p.grav){ctx.save();ctx.globalAlpha=.35;ctx.strokeStyle='#c06aff';ctx.lineWidth=1.2;ctx.setLineDash([6,8]);ctx.lineDashOffset=tt*40;ctx.beginPath();ctx.ellipse(X,Y+18,p.grav*IX,p.grav*IY,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.restore()}}
/* 룬 루트 */
function drawRuneLoot(l,X,Y){const c=RGC[l.g],r=RBY[l.rid];if(l.g>=2){const bh=l.g==3?150:90,g=ctx.createLinearGradient(0,Y-bh,0,Y);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,c);ctx.globalAlpha=.45+.15*Math.sin(tt*4);ctx.fillStyle=g;ctx.fillRect(X-4,Y-bh,8,bh);ctx.globalAlpha=1}
 ctx.save();ctx.translate(X,Y-10+Math.sin(tt*3+l.x)*2);ctx.shadowColor=c;ctx.shadowBlur=10;ctx.fillStyle='#1a1424';ctx.beginPath();ctx.moveTo(0,-11);ctx.lineTo(8,-3);ctx.lineTo(6,8);ctx.lineTo(-6,8);ctx.lineTo(-8,-3);ctx.closePath();ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=1.6;ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle=c;ctx.font='9px serif';ctx.textAlign='center';ctx.fillText('ᚱ',0,3);ctx.restore();
 ctx.font=(11*FZ)+'px Georgia,serif';ctx.textAlign='center';const t=r.n+' ('+RGN[l.g]+')',w=ctx.measureText(t).width+10;ctx.fillStyle='#000b';ctx.fillRect(X-w/2,Y-38,w,15);ctx.fillStyle=c;ctx.fillText(t,X,Y-27)}
/* UI */
function renderGacha(){const e=$('gacha');if(!e)return;const SS=rSlots(),sks=rSkills();P.rsl=P.rsl||{};P.runes=P.runes||{};
 let h=`<h3>💠 룬<span class=pts>룬 가루 ${P.rdust||0}</span><span class=x onclick="tog('gacha')">✕</span></h3><div class=note style="font-size:12.5px;line-height:1.7">스킬마다 룬을 끼워 스킬의 성질을 바꿉니다. 룬 칸 <b>${SS}개</b>${SS<2?' (2차 전직 후 2개)':''} · 같은 룬 3개 = 한 단계 위 등급 · 15레벨 이상 몬스터가 아주 드물게 드랍</div>`;
 h+=`<div class=rsec>스킬 룬 칸</div>`;
 for(const sid of sks){const eq=P.rsl[sid]||[];h+=`<div class=rrow><div class=rsk>${skIcon(sid,skCls(sid),30)}<b>${skName(sid)}</b>${sk(sid)?'':'<small style="color:#a88"> (미습득)</small>'}</div><div class=rslots>`;for(let i=0;i<SS;i++){const q=eq[i];h+=q?`<div class="rs on" style="border-color:${RGC[q.g]}" onclick="unequipRune('${sid}',${i})" title="클릭하면 해제"><span>${RBY[q.id].e}</span><i style="color:${RGC[q.g]}">${RBY[q.id].n.replace('의 룬','')}</i></div>`:`<div class=rs><i style="color:#776">비어 있음</i></div>`}h+=`</div></div>`}
 h+=`<div class=rsec>보유 룬</div>`;let any=0;
 for(const r of RUNES){for(let g=3;g>=1;g--){const n=rCnt(r.id,g);if(!n)continue;any=1;const mine=sks.includes(r.sk);
  h+=`<div class=rcard style="border-color:${RGC[g]}66"><div class=rch><span class=re style="border-color:${RGC[g]};box-shadow:0 0 8px ${RGC[g]}66">${r.e}</span><div><b style="color:${RGC[g]}">${r.n}</b> <small style="color:${RGC[g]}">${RGN[g]}</small> <small style="color:#bba">×${n}</small><div class=rsn>${skName(r.sk)}</div></div></div><div class=rd>${r.d(GM[g])}</div><div class=rb2>${mine?`<button class=pbtn onclick="equipRune('${r.id}',${g})">장착</button>`:`<button class=pbtn disabled title="해당 스킬이 없습니다">장착 불가</button>`}${g<3?`<button class=pbtn ${n>=3?'':'disabled'} onclick="fuseRune('${r.id}',${g})">합성 (3→1)</button>`:''}<button class=pbtn onclick="dustRune('${r.id}',${g})">분해 +${[0,5,20,80][g]}</button></div></div>`}}
 if(!any)h+=`<div style="color:#998;font-size:13px;padding:8px 2px">아직 룬이 없습니다. 15레벨 이상 몬스터가 아주 드물게 룬을 떨어뜨립니다.</div>`;
 h+=`<div class=rsec>룬 제작</div><div class=note style="font-size:12.5px">룬 가루 <b>40</b> → 무작위 룬 1개 (희귀 7% · 전설 0.7%)<br><button class=pbtn style="margin-top:6px;width:100%;padding:8px" ${(P.rdust||0)>=40?'':'disabled'} onclick="craftRune()">💠 룬 제작</button></div>`;
 e.innerHTML=h}
function equipRune(id,g){const r=RBY[id];if(!rSkills().includes(r.sk))return;P.rsl[r.sk]=P.rsl[r.sk]||[];const a=P.rsl[r.sk];const ex=a.findIndex(q=>q.id==id);if(ex>=0){addRune(a[ex].id,a[ex].g);a.splice(ex,1)}if(a.length>=rSlots()){const old=a.shift();addRune(old.id,old.g)}if(rCnt(id,g)<1)return;P.runes[id][g-1]--;a.push({id,g});toast(r.e+' '+r.n+' ('+RGN[g]+') 장착 → '+skName(r.sk),RGC[g]);renderGacha();try{saveGame()}catch(e){}}
function unequipRune(sid,i){const a=P.rsl[sid];if(!a||!a[i])return;const q=a.splice(i,1)[0];addRune(q.id,q.g);renderGacha();try{saveGame()}catch(e){}}
function fuseRune(id,g){if(g>=3||rCnt(id,g)<3)return;P.runes[id][g-1]-=3;addRune(id,g+1);toast('✨ '+RBY[id].n+' '+RGN[g+1]+' 등급으로 합성!',RGC[g+1]);renderGacha();try{saveGame()}catch(e){}}
function dustRune(id,g){if(rCnt(id,g)<1)return;P.runes[id][g-1]--;P.rdust=(P.rdust||0)+[0,5,20,80][g];renderGacha();try{saveGame()}catch(e){}}
function craftRune(){if((P.rdust||0)<40)return;P.rdust-=40;const r=pick(RUNES),g=rollRuneG();addRune(r.id,g);toast('💠 '+r.n+' ('+RGN[g]+') 제작!',RGC[g]);renderGacha();try{saveGame()}catch(e){}}
/* 마법서 → 룬 가루 변환 */
function convertBooks(){if(P.bconv)return;let d=0;for(const k in(P.pages||{}))d+=(P.pages[k]||0)*5;for(const k in(P.books||{}))d+=(P.books[k]||0)*40;P.rdust=(P.rdust||0)+d;P.bconv=1;P.pages={};P.books={};P.bsel=null;if(d)setTimeout(()=>toast('📚 마법서와 페이지가 룬 가루 '+d+'개로 바뀌었습니다','#c9f'),1500)}
for(const k of['runes','rsl','rdust','bconv'])if(!SKEYS.includes(k))SKEYS.push(k);
try{const sv=JSON.parse(localStorage.getItem(SAVEK)||'null');if(sv){for(const k of['runes','rsl','rdust','bconv'])if(sv[k]!==undefined)P[k]=sv[k]}}catch(e){}
P.runes=P.runes||{};P.rsl=P.rsl||{};P.rdust=P.rdust||0;convertBooks();

