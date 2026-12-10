/* ===================== 신화 돌파 · 각인 ===================== */
var SMMAT=null,SMINS=null;
var INS={
 echo:{s:'weapon',n:'반향',v:[6,9,12],d:v=>`스킬 피해 시 ${v}% 확률로 그 피해의 50%를 한 번 더 줍니다`},
 meteor:{s:'weapon',n:'유성의 인장',v:[8,7,6],d:v=>`스킬을 ${v}번 쓸 때마다 가까운 적에게 유성이 떨어집니다 (무기 피해 ×3)`},
 overload:{s:'weapon',n:'과부하',v:[1.5,2,2.5],d:v=>`치명타 시 ${v}초 동안 스킬 마나 소모가 없습니다 (재발동 10초)`},
 mshield:{s:'armor',n:'마나 방벽',v:[8,12,16],d:v=>`받는 피해의 ${v}%를 마나로 대신 받습니다`},
 undying:{s:'armor',n:'불사의 맹세',v:[180,150,120],d:v=>`죽을 피해를 받으면 생명력 10%로 버티고 2초간 무적 (재사용 ${v}초)`},
 frost:{s:'armor',n:'서리 가시',v:[.6,.8,1],d:v=>`피격 시 주변에 냉기가 터져 무기 피해 ×${v}, 적 둔화 (2초마다)`},
 twarp:{s:'amulet',n:'시간 왜곡',v:[.1,.15,.2],d:v=>`스킬을 쓸 때마다 다른 스킬 재사용 대기시간 ${v}초 감소`},
 harvest:{s:'amulet',n:'영혼 수확',v:[.5,.8,1.2],d:v=>`적 처치 시 생명력과 마나 ${v}% 회복`},
 pact:{s:'amulet',n:'계약의 인장',v:[15,25,35],d:v=>`소환수 피해 +${v}%`},
 aimg:{s:'boots',n:'잔상 폭발',v:[6,9,12],d:v=>`스킬 사용 시 ${v}% 확률로 그 자리에 잔상이 남아 폭발 (무기 피해 ×1.2)`},
 hunt:{s:'boots',n:'사냥꾼의 질주',v:[10,15,20],d:v=>`적 처치 시 2초간 이동속도 +${v}%`},
 ghost:{s:'boots',n:'유령 걸음',v:[5,8,12],d:v=>`이동 중 받는 피해 ${v}% 감소`},
 veil:{s:'cloak',n:'그림자 장막',v:[4,6,8],d:v=>`${v}% 확률로 공격을 회피합니다`},
 star:{s:'cloak',n:'별의 장막',v:[2,4,6],d:v=>`쿨타임 감소 상한 +${v}% (40% → ${40+v}%)`},
 grace:{s:'cloak',n:'밤의 가호',v:[20,30,40],d:v=>`중독·출혈·동상 지속시간 ${v}% 감소`},
 gtouch:{s:'ring',n:'황금 손길',v:[3,5,7],d:v=>`몬스터 처치 시 ${v}% 확률로 골드 주머니가 터집니다 (일반 골드의 10배)`},
 bcrys:{s:'ring',n:'핏빛 결정',v:[1,1.5,2],d:v=>`치명타 시 최대 마나의 ${v}% 회복 (0.5초마다)`},
 lstar:{s:'ring',n:'행운의 별',v:[10,15,20],d:v=>`정예 몬스터 처치 시 ${v}% 확률로 아이템 1개 추가 드롭`}};
var BTC=[100000,250000,500000];
function insV(id){for(const k in P.eq){const it=P.eq[k];if(it&&it.ins==id&&it.bt)return INS[id].v[Math.min(3,it.bt)-1]}return 0}
function insTip(it){const I=INS[it.ins];if(!I)return '';const b=it.bt||1;return `<div class=instip>✦ 각인: <b>${I.n}</b> <span style="color:#ffd9fb">${'★'.repeat(b)}${'☆'.repeat(3-b)}</span>${b>=3?' <small style="color:#ffcf6a">완전 돌파</small>':''}<br><small>${I.d(I.v[b-1])}</small></div>`}
function btHTML(){let h=`<p>"신화를 신화로 벼려 각인을 새기지. 재료는 어느 부위든 상관없네."</p><p>💰 ${P.gold.toLocaleString()}</p><b>돌파할 신화 장비</b><div class=grid style="margin:6px 0">`;
 for(const s0 of['weapon','armor','amulet','ring','boots','cloak']){const it=P.eq[s0];h+=cell(it&&it.rar==4?it:null,'fq',s0)}for(let i=0;i<24;i++){const it=P.inv[i];if(it&&it.rar==4&&!it.scr)h+=cell(it,'fb',i)}h+='</div>';
 const it=smItem();if(!it||it.rar!=4)return h+`<div class=fbox style="color:#9a8a70">돌파할 신화 장비를 선택하세요 (최대 ★★★)</div>`;
 const b=it.bt||0;h+=`<div class=fbox><div class=fstage><div class=fres></div><div class="fslot myth" style="border-color:${RAR[4].c}">${ic(it)}<span class=flv style="color:#ffd9fb">${b?'★'.repeat(b):''}</span></div></div><div style="color:${RAR[4].c};font-weight:bold">${it.en?'+'+it.en+' ':''}${it.name} ${'★'.repeat(b)}${'☆'.repeat(3-b)}</div>`;
 if(b>=3)return h+insTip(it)+`<div style="color:#ffcf6a;margin-top:6px">완전 돌파한 장비입니다 ✦</div></div>`;
 if(b==0){h+=`<div style="color:#b8a8c8;margin:6px 0 2px">새길 각인을 고르세요 (나중에 바꿀 수 없음)</div>`;for(const id in INS){const I=INS[id];if(I.s!=it.slot)continue;h+=`<button class="nb insb${SMINS==id?' on':''}" onclick="SMINS='${id}';renderNpc()">✦ ${I.n}<small>${I.d(I.v[0])} <span style="color:#9a8aa8">→ ★3: ${I.d(I.v[2]).match(/[\d.]+/)[0]}</span></small></button>`}}
 else{const I=INS[it.ins];h+=insTip(it)+`<div style="color:#b8a8c8;margin-top:4px">★${b+1} 돌파 후: ${I.d(I.v[b])}</div>`}
 h+=`<div style="margin-top:8px"><b>재료 신화 장비</b> <small style="color:#9a8a70">(가방, 부위 무관 · 사라짐)</small></div><div class=grid style="margin:6px 0">`;let any=0;
 for(let i=0;i<24;i++){const m=P.inv[i];if(m&&m.rar==4&&!m.scr&&m!==it){any=1;h+=cell(m,'fm',i)}}h+='</div>';if(!any)h+=`<div style="color:#9a8a70">가방에 재료로 쓸 다른 신화 장비가 없습니다</div>`;
 const c=BTC[b],ok=SMMAT!=null&&P.inv[SMMAT]&&P.inv[SMMAT].rar==4&&P.inv[SMMAT]!==it&&(b>0||SMINS);
 h+=`<button class="nb fbtn" onclick="doBt()" ${!ok||P.gold<c||FBUSY?'style="opacity:.5"':''}>✦ ★${b+1} 돌파하기 · ${c.toLocaleString()}G</button>`;if(SMMAT!=null&&P.inv[SMMAT]&&P.inv[SMMAT].en)h+=`<div style="color:#f8a08a;font-size:12px;margin-top:4px">재료의 강화 +${P.inv[SMMAT].en}는 사라집니다</div>`;return h+'</div>'}
function doBt(){if(FBUSY)return;const it=smItem();if(!it||it.rar!=4)return;const b=it.bt||0;if(b>=3)return;const m=P.inv[SMMAT];if(!m||m.rar!=4||m===it)return toast('재료 신화 장비를 선택하세요','#fc6');if(!b&&!SMINS)return toast('새길 각인을 고르세요','#fc6');const c=BTC[b];if(P.gold<c)return toast('골드 부족 ('+c.toLocaleString()+'G 필요)','#f66');
 P.gold-=c;P.inv.splice(SMMAT,1);if(SMSEL.s=='fb'){SMSEL.k=String(P.inv.indexOf(it))}SMMAT=null;if(!b)it.ins=SMINS;SMINS=null;it.bt=b+1;FBUSY=true;smAfter(it);
 const sl=fxEl();sfx('fhit');setTimeout(()=>sfx('fhit'),200);if(sl)sl.style.animation='fglow 1.1s ease';fxRing('#e6a0ff',800);fxRing('#ffd9fb',1000,200);fxBurst(it.bt>=3?60:36,['#ffd9fb','#e6a0ff','#c86bff','#fff'],it.bt>=3?130:100,true);
 fxText(it.bt>=3?'✦ 완전 돌파 ✦':'★'+it.bt+' 돌파 성공!','#ffd9fb');sfx(it.bt>=3?'fbig':'fok');toast('✦ '+it.name+' ★'+it.bt+' 돌파 — '+INS[it.ins].n,'#e6a0ff');setTimeout(()=>{FBUSY=false;renderNpc()},1000)}
/* 각인 효과 */
function insCrit(){const v=insV('overload');if(v&&tt-(P.olCd||-99)>10){P.olCd=tt;P.olT=v;txt(P.x,P.y-40,'과부하!','#7cf')}}
function insEcho(m,v){const c=insV('echo');if(!c||m.dead||P._ec)return;if(Math.random()*100<c){const x=Math.round(v*.5);m.hp-=x;txt(m.x+10,m.y-m.r-20,x,'#c9a0ff')}}
function insBoom(x,y,mult,r,col){ring(x,y,r,col);for(let i=0;i<14;i++)sparks.push({x,y,vx:R(-140,140),vy:R(-140,140),life:.5,t:0,c:col,r:2});for(const e of mon)if(!e.dead&&hyp(e.x-x,e.y-y)<r+e.r)dmg(e,mult,10,1)}
var _usIns=useSkill;useSkill=function(i){const cd0=P.cd[i],mp0=P.mp;_usIns(i);if(!(P.cd[i]>0&&!(cd0>0)))return;
 if(P.olT>0)P.mp=mp0;
 const tw=insV('twarp');if(tw)for(let j=0;j<P.cd.length;j++)if(j!=i&&P.cd[j]>0)P.cd[j]=Math.max(0,P.cd[j]-tw);
 const mt=insV('meteor');if(mt){P.mtc=(P.mtc||0)+1;if(P.mtc>=mt){P.mtc=0;let t=null,bd=520;for(const e of mon)if(!e.dead){const d=hyp(e.x-P.x,e.y-P.y);if(d<bd){bd=d;t=e}}if(t){const x=t.x,y=t.y;ring(x,y,60,'#ffb070');setTimeout(()=>{if(P.zone!='town')insBoom(x,y,3,100,'#ffb070')},450)}}}
 const ai=insV('aimg');if(ai&&Math.random()*100<ai){const x=P.x,y=P.y;ring(x,y,40,'#b8b0ff');setTimeout(()=>{if(P.zone!='town')insBoom(x,y,1.2,110,'#b8b0ff')},400)}};
var _hurtIns=hurt;hurt=function(d,ml){if(P.inv_t>0||P.dead||(typeof JA!='undefined'&&JA))return _hurtIns(d,ml);
 const vl=insV('veil');if(vl&&Math.random()*100<vl){txt(P.x,P.y-30,'회피','#cfd');return}
 const gs=insV('ghost');if(gs&&P._mvT>0)d*=1-gs/100;
 const ms=insV('mshield');if(ms&&P.mp>0){const a=d*ms/100,u=Math.min(P.mp,a);P.mp-=u;d-=u}
 const h0=P.hp;const r=_hurtIns(d,ml);
 const fr=insV('frost');if(fr&&P.hp<h0&&tt-(P.frCd||-99)>2){P.frCd=tt;ring(P.x,P.y,120,'#9fdcff');for(let i=0;i<12;i++)sparks.push({x:P.x,y:P.y,vx:R(-150,150),vy:R(-150,150),life:.5,t:0,c:'#cfefff',r:2});for(const e of mon)if(!e.dead&&hyp(e.x-P.x,e.y-P.y)<120+e.r){if(!e.el&&!e.boss)e.sl=Math.max(e.sl||0,1.5);dmg(e,fr,20,1)}}
 return r};
var _dieIns=die;die=function(){const u=insV('undying');if(u&&!P.dead&&tt-(P.udCd||-1e9)>u){P.udCd=tt;P.hp=Math.max(1,Math.round(S.hp*.1));P.inv_t=2;ring(P.x,P.y,110,'#ffd9fb');txt(P.x,P.y-50,'불사의 맹세!','#ffd9fb',1);toast('✦ 불사의 맹세 발동 — '+u+'초 후 재사용','#ffd9fb');return}return _dieIns()};
var _killIns=kill;kill=function(m){const r=_killIns(m);const hv=insV('harvest');if(hv&&typeof S!='undefined'){P.hp=Math.min(S.hp,P.hp+S.hp*hv/100);P.mp=Math.min(S.mp,P.mp+S.mp*hv/100)}const hn=insV('hunt');if(hn)P.huT=2;return r};
var _pmIns=pmove;pmove=function(dx,dy){const hn=P.huT>0?insV('hunt'):0;if(hn){dx*=1+hn/100;dy*=1+hn/100}const x0=P.x,y0=P.y;_pmIns(dx,dy);if(P.x!=x0||P.y!=y0)P._mvT=.15};
var _muIns=mapUpd;mapUpd=function(dt){_muIns(dt);if(P.olT>0)P.olT-=dt;if(P.huT>0)P.huT-=dt;if(P._mvT>0)P._mvT-=dt;const g=insV('grace');if(g){const k=g/(100-g);if(P.psn>0)P.psn-=dt*k;if(P.bld>0)P.bld-=dt*k;if(P.chl>0)P.chl-=dt*k}};
STDEF.push(['olT','⚡','과부하 — 스킬 마나 소모 없음',0,()=>P.olT>0?P.olT:0],['huT','💨','사냥꾼의 질주 — 이동속도 증가',0,()=>P.huT>0?P.huT:0],['ud','✦','불사의 맹세 재사용 대기',1,()=>{const u=insV('undying');const r=u?u-(tt-(P.udCd??-1e9)):0;return r>0?r:0}]);

