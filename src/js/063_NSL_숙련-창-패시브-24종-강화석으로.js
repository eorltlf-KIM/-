
/* NSL: 숙련 창 — 패시브 24종 (강화석으로 강화) */
(function(){
 var f=function(v){return +(+v).toFixed(2)};
 function N(id,g,n,u,per,max,unit,pre){return{id:id,g:g,n:n,u:u,unit:unit,max:max,per:per,d:function(r){return u+' '+(pre||'+')+f(r*per)+unit+' (단계당 '+(pre||'+')+f(per)+unit+')'}}}
 var L=[
  N('c2','공격','치명적 일격','치명타 확률',.5,50,'%'),
  N('p1','공격','치명 강타','치명타 피해',2,50,'%'),
  N('p2','공격','신속','공격 속도',.5,30,'%'),
  N('p5','공격','파괴력','공격력',.5,50,'%'),
  N('p3','공격','정예 사냥꾼','정예·보스에게 주는 피해',1,40,'%'),
  N('p4','공격','처형자','생명력 30% 이하 적에게 피해',2,25,'%'),
  N('m4','마법','마나 순환','마나 재생',.15,50,'/초'),
  N('p6','마법','깊은 샘','최대 마나',1,50,'%'),
  N('p7','마법','시전 가속','쿨타임 감소',.4,25,'%'),
  N('p8','마법','절약','마나 소모 감소',.5,30,'%'),
  N('p9','마법','마력 폭주','마나 80% 이상일 때 피해',1,50,'%'),
  N('p10','마법','마나 흡수','적 처치 시 마나 회복',.3,20,''),
  N('c1','생존','강인함','최대 생명력',.5,50,'%'),
  N('p11','생존','재생','생명력 재생',.2,50,'/초'),
  N('p12','생존','철벽','받는 피해 감소',.3,30,'%'),
  N('p13','생존','흡혈','생명력 흡수',.1,20,'%'),
  N('p14','생존','회피','공격을 피할 확률',.3,25,'%'),
  N('p15','생존','물약 숙련','물약 회복량',2,25,'%'),
  N('c4','탐험','질풍','이동 속도',.5,50,'%'),
  N('c3','탐험','약탈자','아이템 드롭 품질',.25,50,''),
  N('p16','탐험','황금손','골드 획득',2,50,'%'),
  N('p17','탐험','배움','경험치 획득',1,30,'%'),
  N('p18','탐험','자석','아이템 줍기 범위',3,20,'%'),
  N('p19','탐험','영석 감각','정예 영석조각 추가 확률',.3,25,'%p')];
 var IC={"c2": "🎯", "p1": "💥", "p2": "🌪️", "p5": "🗡️", "p3": "👑", "p4": "🪓", "m4": "🔄", "p6": "💧", "p7": "⏳", "p8": "🪶", "p9": "🔥", "p10": "🌀", "c1": "❤️", "p11": "💚", "p12": "🛡️", "p13": "🩸", "p14": "💨", "p15": "🧪", "c4": "👟", "c3": "🎁", "p16": "💰", "p17": "📖", "p18": "🧲", "p19": "💎"};L.forEach(function(q){q.ic=IC[q.id]});TREE.c.nodes=L;window.NSLG=['공격','마법','생존','탐험'];var tab='공격';
 window.nslApply=function(s){s.critd+=sk('p1')*.02;s.aspd+=sk('p2')*.5;s.dmgp+=sk('p5')*.5;s.mp=Math.round(s.mp*(1+sk('p6')*.01));s.cdr+=sk('p7')*.4;s.mpc+=sk('p8')*.5;
  s.hpr=(s.hpr||0)+sk('p11')*.2;s.dr+=sk('p12')*.3;s.ls+=sk('p13')*.1;s.gf+=sk('p16')*2;s.xp+=sk('p17');s.pk+=sk('p18')*3};
 var _dm=dmg;dmg=function(m,mult){if(m&&!m.dead){var k=1;if((m.el||m.boss)&&sk('p3'))k*=1+sk('p3')*.01;if(sk('p4')&&m.mh&&m.hp<m.mh*.3)k*=1+sk('p4')*.02;if(sk('p9')&&S&&P.mp>=S.mp*.8)k*=1+sk('p9')*.01;if(k!=1)arguments[1]=(mult||1)*k}return _dm.apply(this,arguments)};
 var _k=kill;kill=function(m){var was=m&&m.dead,r=_k.apply(this,arguments);if(m&&!was&&m.dead&&P.zone!='town'){if(sk('p10')&&S)P.mp=Math.min(S.mp,P.mp+sk('p10')*.3);
  if(m.el&&!m.boss&&sk('p19')&&Math.random()*100<sk('p19')*.3){P.gems=(P.gems||0)+1;txt(m.x,m.y-46,'💎+1','#6cf')}}return r};
 var _h=hurt;hurt=function(d,ml){if(!(P.inv_t>0)&&!P.dead&&sk('p14')&&Math.random()*100<sk('p14')*.3){txt(P.x,P.y-24,'회피','#cde');return}return _h.apply(this,arguments)};
 var _dp=drinkPot;drinkPot=function(){var p0=P.pots,r=_dp.apply(this,arguments);if(P.pots<p0&&sk('p15'))P.hp=Math.min(S.hp,P.hp+S.hp*.3*sk('p15')*.02);return r};
 function idx(id){return L.findIndex(function(n){return n.id==id})}
 window.nslPlus=function(id){skPlus('c',idx(id));renderNsl()};
 window.nslMinus=function(id){skMinus(id);renderNsl()};
 window.nslTab=function(g){tab=g;renderNsl()};
 window.nslBulk=function(id,dir){var q=L[idx(id)];if(!q)return;var on=AU.on,c=0;try{if(dir>0){var k=Math.min(q.max-sk(id),shN());for(var i=0;i<k;i++){if(i==k-1)AU.on=on;else AU.on=false;var b0=sk(id);skPlus('c',idx(id));if(sk(id)==b0)break;c++}}
  else{var k2=sk(id);for(var j=0;j<k2;j++){if(j==k2-1)AU.on=on;else AU.on=false;var b1=sk(id);skMinus(id);if(sk(id)==b1)break;c++}}}finally{AU.on=on}renderNsl();if(c>1)toast('✦ '+q.n+' '+(dir>0?'+':'−')+c+'단계','#9cf')};
 window.renderNsl=function(){var e=$('nsl');if(!e)return;var n=shN(),h='<h3><span class="nslic">'+(window.SKIC||'')+'</span>숙련<span class=npt>숙련 강화석 <b>'+n+'</b>개</span><span class=x onclick="tog(\'nsl\')">✕</span></h3><div class=ntab>';
  NSLG.forEach(function(g){var t=0;L.forEach(function(q){if(q.g==g)t+=sk(q.id)});h+='<button class="'+(g==tab?'on':'')+'" onclick="nslTab(\''+g+'\')">'+g+(t?' <i>'+t+'</i>':'')+'</button>'});
  h+='</div><div class="ngrid g'+NSLG.indexOf(tab)+'">';L.forEach(function(q){if(q.g!=tab)return;var r=sk(q.id),mx=r>=q.max;
   h+='<div class="nc'+(r?' on':'')+(mx?' mx':'')+'"><div class=nh><span class=nic>'+q.ic+'</span><div class=nnm><b>'+q.n+'</b><span class=nlv>'+r+' / '+q.max+'</span></div></div><div class=nd><em>'+q.u+'</em> <strong'+(r?'':' class=z')+'>+'+f(r*q.per)+q.unit+'</strong></div><div class=nx>'+(mx?'최대 단계':'다음 단계 <b>+'+f((r+1)*q.per)+q.unit+'</b>')+'</div><div class=nb><i style="width:'+Math.round(r/q.max*100)+'%"></i></div><div class=nbt><button class=b2 title="전부 빼기" onclick="nslBulk(\''+q.id+'\',-99)"'+(r?'':' disabled')+'>|◀</button><button class=b1 title="1단계 빼기" onclick="nslMinus(\''+q.id+'\')"'+(r?'':' disabled')+'>◀</button><button class=pl title="1단계 올리기" onclick="nslPlus(\''+q.id+'\')"'+(mx||n<1?' disabled':'')+'>'+(mx?'최대':'▶ +1')+'</button><button class=b3 title="최대로 올리기 (가진 강화석만큼)" onclick="nslBulk(\''+q.id+'\',99)"'+(mx||n<1?' disabled':'')+'>▶|</button></div></div>'});
  h+='</div><div class=nft>▶ 1단계 · ▶| 가진 강화석만큼 최대로 · ◀ 1단계 빼기 · |◀ 전부 빼기 (빼면 강화석 반환)<br>강화석 드랍: 일반 0.3% · 정예 3% · 보스 30%</div>';e.innerHTML=h};
 var _sp=skPlus;skPlus=function(c){var r=_sp.apply(this,arguments);if(c=='c'&&!$('nsl').classList.contains('hid'))renderNsl();return r};
 var _rt=renderTree;renderTree=function(){if(treeTab=='c')treeTab='staff';_rt.apply(this,arguments);var t=$('tree');if(!t)return;t.querySelectorAll('.tb').forEach(function(b){if((b.getAttribute('onclick')||'').indexOf("setTab('c')")>=0)b.remove()});
  t.querySelectorAll('.col').forEach(function(c){if(c.querySelector('.node[data-c="c"]'))c.remove()})};
 setInterval(function(){var b=$('nsb');if(!b)return;var n=shN(),can=n>0&&L.some(function(q){return sk(q.id)<q.max});var v=can?String(n):'';if(b.textContent!==v)b.textContent=v;b.style.display=v?'':'none'},700);
 var st=document.createElement('style');st.textContent='#nsl{width:min(460px,96vw)}#nsl h3{display:flex;align-items:center;gap:10px}#nsl h3 .npt{font-size:12px;color:#b8a888;font-weight:normal}#nsl h3 .npt b{color:#9cf}#nsl h3 .x{margin-left:auto;cursor:pointer;color:#9a8a70;font-size:19px}'+
  '#nsl .ntab{display:flex;gap:6px;margin-bottom:10px}#nsl .ntab button{flex:1;padding:7px 0;background:#0f0b09;border:1px solid #3a2e20;color:#b8a888;border-radius:6px;font-size:13px;cursor:pointer}#nsl .ntab button.on{border-color:#c9a45a;color:#ffd98a;background:#2a1f12}#nsl .ntab i{font-style:normal;font-size:11px;color:#9cf}'+
  '#nsl .ngrid{display:grid;grid-template-columns:1fr 1fr;gap:8px}#nsl .nc{background:#120d0a;border:1px solid #3a2e20;border-radius:7px;padding:8px 9px;display:flex;flex-direction:column;gap:4px}#nsl .nc.on{border-color:#5a4a30}#nsl .nc.mx{border-color:#c9a45a}'+
  '#nsl .nh{display:flex;justify-content:space-between;align-items:baseline}#nsl .nh b{color:#eadcc0;font-size:13px}#nsl .nh span{font-size:11px;color:#9a8a70}#nsl .nc.mx .nh span{color:#ffd98a}#nsl .nd{font-size:11px;color:#a89878;line-height:1.35;min-height:30px}'+
  '#nsl .nb{height:3px;background:#2a2018;border-radius:2px;overflow:hidden}#nsl .nb i{display:block;height:100%;background:#6aa8ff}#nsl .nc.mx .nb i{background:#e0b860}'+
  '#nsl .nbt{display:flex;gap:5px}#nsl .nbt button{background:#1c1510;border:1px solid #4a3a26;color:#d8c8a8;border-radius:5px;padding:4px 0;font-size:12px;cursor:pointer;width:34px}#nsl .nbt button.pl{flex:1;color:#cfe4ff;border-color:#3a5a8a;background:#14202e}#nsl .nbt button:disabled{opacity:.35;cursor:default}'+
  '#nsl .nft{margin-top:10px;font-size:11px;color:#8a7a60;line-height:1.5;text-align:center}#tm #nsb:empty{display:none}#nsl h3 .npt{font-size:14px!important;color:#d8c8a8!important}#nsl h3 .npt b{font-size:16px}#nsl .ntab button{font-size:15px!important;padding:8px 0!important;color:#d8c8a8!important}#nsl .ntab button.on{color:#ffe2a0!important}#nsl .ntab i{font-size:12px!important}#nsl .nc{padding:10px!important;gap:6px!important}#nsl .nh{display:flex!important;align-items:center!important;gap:9px;justify-content:flex-start!important}#nsl .nh .nic{width:36px;height:36px;flex:none;display:flex;align-items:center;justify-content:center;font-size:22px!important;color:inherit!important;border-radius:8px;background:#1f1812;border:1px solid #4a3a26}#nsl .nnm{display:flex;flex-direction:column;line-height:1.2}#nsl .nnm b{font-size:15px!important;color:#fff3dc!important}#nsl .nh .nlv{font-size:12px!important;color:#b8a888!important}#nsl .nc.mx .nh .nlv{color:#ffd98a!important}#nsl .nd{font-size:13.5px!important;color:#e6d8bc!important;min-height:0!important;line-height:1.4!important}#nsl .nd em{font-style:normal;font-weight:bold;color:var(--kc)}#nsl .nd strong{color:#fff;font-size:15px}#nsl .nd strong.z{color:#9a8a70}#nsl .nx{font-size:11.5px;color:#a89878}#nsl .nx b{color:#bfe0a0}#nsl .nb{height:5px!important}#nsl .nb i{background:var(--kc)!important}#nsl .nbt{gap:4px!important}#nsl .nbt button{font-size:13px!important;padding:6px 0!important;width:auto!important;flex:0 0 34px;font-weight:bold;letter-spacing:-1px}#nsl .nbt button.pl{flex:1!important;letter-spacing:0}#nsl .nbt button.b2{color:#ffb0a0!important;border-color:#6a3a30!important}#nsl .nbt button.b3{color:#ffe08a!important;border-color:#8a6a2a!important;background:#2a2010!important}#nsl .nbt button:not(:disabled):hover{filter:brightness(1.35)}#nsl .nft{font-size:12px!important;color:#b0a080!important}#nsl .g0{--kc:#ff9a7a}#nsl .g1{--kc:#8fcbff}#nsl .g2{--kc:#86e08e}#nsl .g3{--kc:#ffd56a}#nsl .nc.on .nic{border-color:var(--kc)}html body.mob #tm{gap:3px!important}html body.mob #tm button{width:38px!important;height:42px!important}html body.mob #tm .lb{font-size:8.5px!important}html body.mob #top{max-width:calc(100% - 218px)!important}';document.head.appendChild(st);
 try{recalc()}catch(e){}
})();
