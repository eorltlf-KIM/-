/* ===== 마법서 가챠 ===== */
const BK=[
{id:0,n:'대재앙의 유성우',e:'☄️',col:'#8a2a14',w:22,d:'주변 사방에 거대 운석 24발이 연달아 떨어진다'},
{id:1,n:'절대영도',e:'❄️',col:'#1a4a7a',w:22,d:'화면 내 모든 적에게 큰 피해 + 5초 빙결(보스 제외)'},
{id:2,n:'천둥의 심판',e:'⚡',col:'#5a4a12',w:18,d:'가까운 적 20체에게 연쇄 낙뢰 (각 큰 피해)'},
{id:3,n:'지옥불 대폭발',e:'🔥',col:'#7a1a1a',w:18,d:'넓은 범위 초대형 폭발 + 강한 밀쳐내기'},
{id:4,n:'시간 정지',e:'⏳',col:'#4a2a6a',w:12,d:'모든 적을 8초간 정지(보스 제외) + 3초 무적'},
{id:5,n:'불사의 가호',e:'✨',col:'#7a6a1a',w:8,d:'생명력·마나 완전 회복 + 8초 무적 + 주변 폭발'}];
const BLV=30,BNEED=8,GC1=500,GC10=4500;
let gs={on:0,id:null,out:null,t:null},lastG=[];
function gpick(){let t=BK.reduce((a,b)=>a+b.w,0),r=Math.random()*t;for(const b of BK){r-=b.w;if(r<0)return b}return BK[0]}
function bindBooks(){let n=0;for(const b of BK){while((P.pages[b.id]||0)>=BNEED){P.pages[b.id]-=BNEED;P.books[b.id]=(P.books[b.id]||0)+1;n++;toast('📕 마법서 완성! '+b.n,'#ffd94a');if(P.bsel==null)P.bsel=b.id}}return n}
function doSearch(n){if(gs.on)return;if(P.lvl<BLV)return toast('마법서 뽑기는 레벨 '+BLV+' 이상부터 가능합니다','#f66');const c=n==10?GC10:GC1;if(P.gold<c)return toast('골드가 부족합니다','#f66');P.gold-=c;const got=[];for(let i=0;i<(n==10?11:1);i++)got.push(gpick());
 lastG=got;for(const b of got)P.pages[b.id]=(P.pages[b.id]||0)+1;const fin=got[got.length-1];gs={on:1,id:0,out:null,t:null};const N=14+RI(0,5),st=RI(0,5);let k=0;
 const tick=()=>{if(k>=N){gs.id=null;gs.out=fin.id;renderGacha();gs.t=setTimeout(()=>{gs.on=0;gs.out=null;bindBooks();buildBar();renderGacha()},900);return}
  gs.id=k<N-1?(st+k)%BK.length:fin.id;k++;renderGacha();gs.t=setTimeout(tick,60+k*k*.9)};tick()}
function renderGacha(){const el=$('gacha');if(!el)return;const own=BK.reduce((a,b)=>a+(P.books[b.id]||0),0);
 let h=`<h3>📚 마법서 <small style="color:#999">보유 ${own}권</small><span class=pts>💰 ${P.gold}</span><span class=x onclick="tog('gacha')">✕</span></h3>
<div class=pbar>${gs.on?`<button class=pbtn disabled>책을 뽑는 중…</button>`:`<button class=pbtn onclick="doSearch(1)" ${P.gold<GC1||P.lvl<BLV?'disabled':''}>책장 뒤지기 💰${GC1}</button><button class=pbtn onclick="doSearch(10)" ${P.gold<GC10||P.lvl<BLV?'disabled':''}>10회 💰${GC10}<br><small>+1장 보너스</small></button>`}</div>`;
 if(P.lvl<BLV)h+=`<div class=pban style="border-color:#c0502a;color:#ff9a7a">🔒 레벨 ${BLV}부터 책장을 뒤질 수 있습니다 (현재 Lv.${P.lvl})</div>`;if(lastG.length&&!gs.on){const cnt={};for(const b of lastG)cnt[b.id]=(cnt[b.id]||0)+1;h+=`<div class=pban style="border-color:#ffd94a;color:#ffd94a">📄 찢어진 책장 획득: ${Object.keys(cnt).map(i=>BK[i].e+' '+BK[i].n+' ×'+cnt[i]).join(' · ')}</div>`}
 h+='<div class=shelf>';for(let r=0;r<2;r++){h+='<div class=row>';for(const b of BK.slice(r*3,r*3+3)){const pg=P.pages[b.id]||0,bn=P.books[b.id]||0;h+=`<div class="bk ${gs.id===b.id?'spin':''} ${gs.out===b.id?'out':''} ${P.bsel===b.id?'sel':''}" style="background:linear-gradient(90deg,${b.col},#000a 140%)" onclick="selBook(${b.id})" title="${b.d}">${b.e}<small>${b.n}</small>${bn?`<i>${bn}</i>`:''}<u style="width:${pg/BNEED*100}%"></u></div>`}h+='</div>'}h+='</div>';
 h+=`<div class=note><b>📖 사용법</b><ul><li>찢어진 책장 ${BNEED}장을 모으면 마법서 1권 완성</li><li>마법서는 <b>전설 스킬 1회</b> 사용 후 사라짐 (마나·쿨타임 없음, 사용 후 1.5초 대기)</li><li><b>R 키</b> 또는 단축바의 마법서 칸으로 사용</li><li>책을 눌러 단축바에 장착 · 마을에서는 사용 불가</li></ul></div>`;
 h+='<div class=pth style="color:#ffd94a;font-size:15px">책 목록</div>';
 const tw=BK.reduce((a,b)=>a+b.w,0);
 for(const b of BK){const pg=P.pages[b.id]||0,bn=P.books[b.id]||0,sl=P.bsel===b.id;h+=`<div class="bcard ${sl?'sel':''}" style="border-left-color:${b.col}" onclick="selBook(${b.id})"><div class=bh><span class=bn>${b.e} ${b.n}</span><span class=bc>📕 ×${bn}${sl?'<em>장착중</em>':''}</span></div><div class=bdesc>${b.d}</div><div class=bp><div class=bar><i style="width:${Math.min(100,pg/BNEED*100)}%"></i></div><span>📄 ${pg}/${BNEED} · 확률 ${Math.round(b.w/tw*100)}%</span></div></div>`}
 const sc=el.scrollTop;el.innerHTML=h;el.scrollTop=sc;hudBadge()}
function selBook(id){if(gs.on)return;P.bsel=id;buildBar();renderGacha();toast(BK[id].n+' 장착'+(P.books[id]?'':' (아직 마법서 없음)'),'#ffd94a')}
function hudBadge(){const n=BK.reduce((a,b)=>a+(P.books[b.id]||0),0),e=$('gbb');if(e){e.textContent=n||'';e.style.display=n?'':'none'}}
function useBook(){if(P.dead)return;if(P.zone=='town')return toast('마을에서는 전투할 수 없습니다','#fc6');if(P.bsel==null||!(P.books[P.bsel]>0)){const o=BK.find(b=>P.books[b.id]>0);if(!o)return toast('마법서가 없습니다 (마법서 창 B)','#fc6');P.bsel=o.id}
 if(P.bcd>0||P.dash)return;const b=BK[P.bsel];P.books[b.id]--;P.bcd=1.5;P.face=curA();toast('📕 '+b.n+'!','#ffd94a');bookFx(b.id);
 if(!P.books[b.id]){const o=BK.find(q=>P.books[q.id]>0);P.bsel=o?o.id:b.id}buildBar();if(!$('gacha').classList.contains('hid'))renderGacha()}
function bookFx(id){const px=P.x,py=P.y,near=(r)=>mon.filter(e=>!e.dead&&hyp(e.x-px,e.y-py)<r+e.r);
 if(id==0){for(let i=0;i<24;i++){const a=R(0,6.283),d=R(120,720);mets.push({x:px+Math.cos(a)*d,y:py+Math.sin(a)*d,t:0,dur:.7,delay:i*.16,m:14,rd:190})}ring(px,py,300,'#ff8a2a')}
 else if(id==1){ring(px,py,800,'#9cf');ring(px,py,500,'#cef');for(const e of near(850)){dmg(e,14,0);if(!e.boss)e.stun=Math.max(e.stun||0,5);ring(e.x,e.y,70,'#9cf')}}
 else if(id==2){const t=near(1000).sort((a,b)=>hyp(a.x-px,a.y-py)-hyp(b.x-px,b.y-py)).slice(0,20);t.forEach((e,i)=>setTimeout(()=>{if(e.dead)return;dmg(e,20,0);explode(e.x,e.y,80,5);ring(e.x,e.y,100,'#ff6');flash=.12},i*90));ring(px,py,200,'#ff6')}
 else if(id==3){ring(px,py,300,'#f84');ring(px,py,550,'#fc6');ring(px,py,750,'#f42');for(const e of near(750)){dmg(e,16,200);e.stun=Math.max(e.stun||0,1.5)}flash=.25}
 else if(id==4){ring(px,py,900,'#c9f');ring(px,py,450,'#fff');for(const e of near(950))if(!e.boss)e.stun=Math.max(e.stun||0,8);P.inv_t=Math.max(P.inv_t,3)}
 else{P.hp=S.hp;P.mp=S.mp;P.inv_t=Math.max(P.inv_t,8);ring(px,py,250,'#fe8');ring(px,py,600,'#ffd94a');for(const e of near(600))dmg(e,6,120);flash=.2}}
(function(){const _bb=buildBar;buildBar=function(){_bb();const b=P.bsel!=null?BK[P.bsel]:null,n=b?(P.books[b.id]||0):0,el=$('bar');el.insertAdjacentHTML('beforeend',`<div class="sk esl" id="esl" onclick="useE()" title="특수마법 (Space)"><b style="position:absolute;left:4px;top:1px;font-size:10px">Space</b><div id="esi" style="margin-top:2px;height:30px"></div><small id="est" style="display:block;margin-top:-1px;font-size:10.5px">특수마법</small><u id="cde"></u></div><div class="sk ssl" id="ssl" onclick="castSummon()" title="영석조각 5개가 모이면 자동 소환 · 지속 3분 · 등급 랜덤"><div id="ssi" style="font-size:22px;margin-top:-1px;line-height:1.25">🐾</div><small id="sst" style="display:block;margin-top:-2px;font-size:11px;color:#cfe8ff">소환</small><div id="ssb" style="position:absolute;left:0;bottom:0;height:3px;background:#6cf;width:0"></div></div><div class="sk bsl" onclick="tog('gacha')" title="룬 (R)"><b style="position:absolute;left:4px;top:1px;font-size:12px">R</b><div style="font-size:24px;margin-top:3px">💠</div><small style="margin-top:-1px">룬</small></div>`);hudBadge();sumHud()}})();
hudBadge();
buildBar();P.gems=P.gems||0;goTown();toast('모닥불 곁에서 모험이 시작됩니다','#8cf');

function tipCmp(){const t=$('tip'),t2=$('tip2');if(!t2)return;const it=TI;if(t.style.display=='none'||!it||!t.querySelector('.tn')){t2.style.display='none';return}const eq=P.eq[it.slot];if(!eq||eq===it||eq.id===it.id){t2.style.display='none';return}
 const h='<div class=tcap>▶ 현재 장착중</div>'+tipHTML0(eq);if(t2._h!==h){t2.innerHTML=h;t2._h=h}t2.style.display='block';const r=t.getBoundingClientRect(),w=t2.offsetWidth;let l=r.right+8;if(l+w>innerWidth)l=r.left-w-8;t2.style.left=Math.max(4,l)+'px';t2.style.top=Math.max(4,Math.min(r.top,innerHeight-t2.offsetHeight-6))+'px'}
new MutationObserver(tipCmp).observe($('tip'),{childList:true,attributes:true,attributeFilter:['style']});
let last=performance.now();(function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;update(dt);draw();hud();requestAnimationFrame(loop)})(last);

function togHelp(){$('help').classList.toggle('on')}
function closeWelcome(){$('welcome').classList.add('hid');try{localStorage.setItem('arpg_seen','1')}catch(e){}}
(function(){let seen=false;try{seen=localStorage.getItem('arpg_seen')=='1'}catch(e){}if(seen)$('welcome').classList.add('hid');
addEventListener('keydown',e=>{if(!$('welcome').classList.contains('hid')){if(e.key=='Enter'||e.key=='Escape'){closeWelcome();e.preventDefault();e.stopImmediatePropagation()}return}if(e.key=='F1'){e.preventDefault();togHelp()}},true);
const eq0=Object.assign({},P.eq);let fv=false,fin=false,last='';
let su=false;{const _us=useSkill;useSkill=function(i){const c0=P.cd[i]||0,r=_us.apply(this,arguments);if((P.cd[i]||0)>c0)su=true;return r}}
const Q=[['스킬 창에서 마법 1개 배우기',()=>!!(window.skLearned&&skLearned())||fv],['던전 안내인 가르에게 가서 던전 입장',()=>fv],['왼클릭으로 배운 마법 써 보기',()=>su||P.kills>0],['몬스터 10마리 처치',()=>P.kills>=10],['더 좋은 장비를 얻어 장착하기',()=>['weapon','armor','amulet','boots'].some(k=>P.eq[k]&&P.eq[k]!==eq0[k])],['귀환 버튼(H)으로 마을에 돌아오기',()=>fv&&P.zone=='town']];
setInterval(()=>{if(P.guideDone&&!fin){fin=true;$('quest').classList.add('fin')}if(fin)return;if(P.zone=='field')fv=true;const d=Q.map(q=>q[1]()),k=d.join();if(k===last)return;last=k;const cur=d.indexOf(false);
$('ql').innerHTML=Q.map((q,i)=>`<li class="${d[i]?'done':i==cur?'cur':''}"><i>${d[i]?'✅':i==cur?'▶':'⬜'}</i>${q[0]}</li>`).join('');
if(cur<0){fin=true;P.guideDone=1;saveGame&&saveGame();P.gold+=300;renderInv();toast('🎉 시작 가이드 완료! 보상: 300G','#ffd94a');setTimeout(()=>$('quest').classList.add('fin'),3500)}},400)})();

function sumHud(){const e=$('ssl');if(!e)return;const on=P.sumT>0,cast=SM.t>=0,sel=P.petEq!=null;e.classList.toggle('on',on||cast);$('ssi').textContent=sel?PETS[P.petEq].e:'🐾';$('sst').textContent=cast?'소환 중…':on?GR[P.sumG||0].n+' '+fmtT(P.sumT):'💎'+Math.min(P.gems,5)+'/5';$('sst').style.color=on?GR[P.sumG||0].c:'#cfe8ff';e.classList.toggle('none',!on&&!cast);$('ssb').style.width=on?(P.sumT/SUMD*100)+'%':'0'}
setInterval(sumHud,250);

