
/* SPBOOK: 특수마법 = 마법책 드랍으로 배움 (한 번 배우면 끝, 최대 단계로 습득) — 정예·보스만 아주 낮은 확률 */
(function(){
 /* 몬스터 레벨별 확률 (정예 / 보스는 ×10): ~14 0.05% · ~44 0.1% · ~64 0.15% · ~84 0.2% · 85+ 0.25% */
 function ebCh(m){var l=m.l||1,e=l<15?.0005:l<45?.001:l<65?.0015:l<85?.002:.0025;return (m.boss||m.rfg)?e*10:e}window.ebCh=ebCh;
 function nodes(){return (TREE.sp&&TREE.sp.nodes)||[]}
 function isSp(id){return nodes().some(function(n){return n.id==id})}
 function node(id){return nodes().find(function(n){return n.id==id})}
 if(!RAR[5])RAR[5]={n:'특수마법',c:'#c88cff',m:1,a:0};nodes().forEach(function(n){var ty='eb_'+n.id;STK[ty]={name:'마법책: '+n.n,rar:5,il:0,eid:n.id};if(window.NOSELL)NOSELL[ty]='마법책: '+n.n});
 window.ebSvg=function(ty){var id=ty.slice(3),c=({e1:'#7cc8ff',m3:'#c88cff',e2:'#ffd27a',e3:'#a070ff',e4:'#9fe8ff',e5:'#ff7a9a',e6:'#8fe39a'})[id]||'#c88cff';
  return '<svg class=ico viewBox="0 0 64 64"><path d="M12 14 Q12 9 17 9 L50 9 L50 52 L17 52 Q12 52 12 57 Z" fill="#2a1640" stroke="#120a1c" stroke-width="2"/><path d="M12 57 Q12 52 17 52 L50 52 L50 57 Z" fill="#e8dcc0"/><path d="M15 12 L47 12 L47 49 L15 49 Z" fill="#3c1f5c"/><rect x="15" y="12" width="4" height="37" fill="#1e0f30"/><path d="M22 16 L44 16 L44 45 L22 45 Z" fill="none" stroke="#d8b04a" stroke-width="1.6"/><circle cx="33" cy="30.5" r="8.5" fill="'+c+'" opacity=".25"/><path d="M33 21 L35.2 28.3 L42.5 30.5 L35.2 32.7 L33 40 L30.8 32.7 L23.5 30.5 L30.8 28.3 Z" fill="'+c+'" stroke="#fff" stroke-width=".8"/><circle cx="33" cy="30.5" r="2" fill="#fff"/></svg>'};
 window.ebUse=function(it){var id=it.ty.slice(3),n=node(id);if(!n)return;
  if(sk(id)){$('tip').style.display='none';return toast('✦ 이미 배운 특수마법이에요 ('+n.n+') — 버리려면 바닥에 끌어다 놓으세요','#c8f')}
  useStk(it.ty);P.sk[id]=n.max||5;if(!P.esk||!sk(P.esk))P.esk=id;
  try{recalc();buildBar();renderInv();if(!$('tree').classList.contains('hid'))renderTree();eHud(1)}catch(e){}
  $('tip').style.display='none';ring(P.x,P.y,90,'#c8f');ring(P.x,P.y,140,'#fff');try{sfx('level')}catch(e){}
  try{if(window.ncard)ncard('📕 특수마법 습득: '+n.n,'**Space 키**(모바일: **특수마법 버튼**)로 사용해요');}catch(e){}
  toast('📕 특수마법 「'+n.n+'」을(를) 배웠다! — Space로 사용','#e0b0ff');try{saveGame()}catch(e){}};
 /* 툴팁 */
 var _t0=tipHTML0;tipHTML0=function(it){if(it&&it.scr&&/^eb_/.test(it.ty)){var id=it.ty.slice(3),n=node(id);if(!n)return _t0(it);var got=sk(id);
  return '<div class=tn style="color:#e0b0ff">📕 마법책: '+n.n+'</div><div class=ts>특수마법 책 · 읽으면 바로 습득</div><hr class=tl>'+
   '<div style="color:#e8dcff">'+n.d(n.max||5)+'</div><div style="color:#9cf;font-size:12.5px;margin-top:4px">쿨타임 '+(+cdOf(n).toFixed(1))+'초 · 마나 소모 없음</div>'+
   (got?'<div style="color:#8fe39a;font-weight:700;margin-top:6px">✓ 이미 배운 특수마법</div>':'<div style="color:#ffd94a;font-weight:700;margin-top:6px">'+(IS_TOUCH?'두 번 눌러':'더블클릭해서')+' 배우기 · 한 번 배우면 영구 습득</div>')+
   '<div style="color:#f8a08a;font-size:12.5px;margin-top:4px">🚫 판매 불가 · 버리려면 바닥에 끌어다 놓기</div>'}return _t0(it)};
 /* 스킬 포인트로 올리기·내리기 막기 */
 var _sp=skPlus;skPlus=function(c,i){if(c=='sp'){var n=TREE.sp.nodes[i];return toast(n&&sk(n.id)?'✦ 이미 배운 특수마법이에요':'📕 특수마법은 정예·보스가 떨어뜨리는 마법책으로만 배울 수 있어요','#c8f')}return _sp.apply(this,arguments)};
 var _sm=skMinus;skMinus=function(id){if(isSp(id))return;return _sm.apply(this,arguments)};
 var _rs=resetSkills;resetSkills=function(){var keep={};nodes().forEach(function(n){if(P.sk[n.id]){keep[n.id]=P.sk[n.id];delete P.sk[n.id]}});try{return _rs.apply(this,arguments)}finally{for(var k in keep)P.sk[k]=keep[k];try{recalc();buildBar();renderTree();eHud(1)}catch(e){}}};
 /* 예전에 포인트로 찍은 특수마법: 포인트 돌려주고 최대 단계로 습득 처리 */
 function mig(){if(P.spbk)return;var back=0;nodes().forEach(function(n){var r=P.sk[n.id]||0;if(r>0){back+=r*(r+1)/2;P.sk[n.id]=n.max||5}});P.spbk=1;if(back){P.sp=(P.sp||0)+back;try{recalc();buildBar();toast('✦ 특수마법이 마법책 방식으로 바뀌었어요 — 이미 배운 특수마법은 최대 단계로 유지, 쓴 스킬 포인트 '+back+'P 반환','#e0b0ff')}catch(e){}}}
 if(SKEYS.indexOf('spbk')<0)SKEYS.push('spbk');
 try{var _sd=JSON.parse(localStorage.getItem(SAVEK)||'null');if(_sd&&_sd.spbk)P.spbk=1}catch(e){}
 /* 스킬 포인트 보정: 반복 반환 버그로 불어난 포인트를 (레벨로 얻은 포인트 − 쓴 포인트)까지 낮춤 (늘리지는 않음) */
 function fixSp(){try{var spent=0,spIds={};nodes().forEach(function(n){spIds[n.id]=1});var cids={};(TREE.c&&TREE.c.nodes||[]).forEach(function(n){cids[n.id]=1});
   for(var k in P.sk){if(spIds[k]||cids[k])continue;var v=P.sk[k]||0;spent+=v*(v+1)/2}
   var exp=(P.lvl||1)-spent;/* 레벨업마다 1P + 시작 스킬 1단계(무료) */
   if(exp<0){/* 불어난 포인트로 이미 찍은 경우: 마나운용·전직 스킬을 처음 상태로 되돌리고 정상 포인트 지급 */
    for(var k in P.sk){if(!spIds[k]&&!cids[k])delete P.sk[k]}P.sk.m2=1;P.sp=Math.max(0,(P.lvl||1)-1);
    try{recalc();buildBar();renderTree();if(typeof eHud=='function')eHud(1);saveGame()}catch(e){}
    try{toast('⚠ 스킬 포인트 오류를 바로잡았어요 — 마나운용 스킬을 초기화하고 정상 포인트 '+P.sp+'P를 드렸어요. 스킬 창(T)에서 다시 찍어주세요','#ffd94a')}catch(e){}
    try{if(window.ncard)ncard('⚠ 스킬 포인트 보정','버그로 불어난 포인트를 바로잡으며 마나운용 스킬을 초기화했어요. 정상 포인트 '+P.sp+'P로 다시 찍어주세요')}catch(e){}}
   else if(P.sp>exp){P.sp=exp;try{renderTree();saveGame()}catch(e){}}}catch(e){}}
 function tick(){mig();fixSp()}
 setTimeout(tick,1500);setInterval(tick,2000);
 /* 드랍 */
 function want(){return nodes().filter(function(n){var ty='eb_'+n.id;return !sk(n.id)&&!stkN(ty)&&!loot.some(function(l){return l.k=='i'&&l.it&&l.it.ty==ty})})}
 var _k=kill;kill=function(m){var r=_k.apply(this,arguments);try{if(m&&!m.alt&&!m.spl&&!m.gob&&(m.el||m.boss||m.rfg)&&P.zone=='field'&&Math.random()<ebCh(m)){var w=want();if(w.length){var n=pick(w),ty='eb_'+n.id;
   loot.push({k:'i',x:m.x+R(-20,20),y:m.y+R(-20,20),it:Object.assign({scr:1,ty:ty,n:1,slot:'scr'},STK[ty]),t:0});txt(m.x,m.y-70,'📕 특수마법 책!','#e0b0ff');ring(m.x,m.y,80,'#c8f');ring(m.x,m.y,150,'#e0b0ff');try{sfx('ebDrop')}catch(e){}toast('📕 특수마법 책이 떨어졌다! — '+n.n,'#e0b0ff');try{window.ebFx&&ebFx()}catch(e){}}}}catch(e){}return r};
 /* 스킬 창 특수마법 탭 표시 */
 var _rt=renderTree;renderTree=function(){var r=_rt.apply(this,arguments);try{var t=$('tree');if(treeTab=='sp'){var cols=t.querySelector('.cols');if(cols&&!t.querySelector('.spnote')){var d=document.createElement('div');d.className='frnote spnote';d.innerHTML='<b>📕 마법책으로 습득</b><span>특수마법은 <em>정예·보스</em>가 아주 드물게 떨어뜨리는 마법책을 읽으면 배워요. 한 번 배우면 영구 습득이에요.</span><strong class="spmp">💧 모든 특수마법은 마나 소모 없음</strong>';cols.parentNode.insertBefore(d,cols)}}
   t.querySelectorAll('.node[data-c="sp"]').forEach(function(el){var n=TREE.sp.nodes[+el.dataset.i];if(!n)return;var got=sk(n.id),rk=el.querySelector('.rk');if(rk)rk.innerHTML=got?'<span class="spg ok">✓ 습득</span>':'<span class="spg no">📕 미습득</span>';var em=el.querySelector('em');if(em)em.textContent=got?'배운 특수마법 · 끌어서 Space 칸에 장착':'정예·보스가 떨어뜨리는 「마법책: '+n.n+'」을 읽으면 배워요';el.classList.toggle('spl',!got)})}catch(e){}return r};
 var st=document.createElement('style');st.textContent='#tree .spg{display:inline-block;padding:2px 9px;border-radius:10px;font:700 12.5px/1.5 var(--uif);white-space:nowrap}#tree .spg.ok{background:#173a22;border:1px solid #3f8a5a;color:#8fe39a}#tree .spg.no{background:#2a1838;border:1px solid #6a4a8a;color:#d8b8f0}#tree .spnote{border-color:#7a5aa8!important;background:linear-gradient(90deg,#24163a,#181022)!important}#tree .spnote b{color:#e0b0ff!important}#tree .spnote em{font-style:normal;color:#ffd94a;font-weight:700}#tree .spnote .spmp{display:block;flex-basis:100%;margin-top:6px;padding:6px 10px;border-radius:7px;background:linear-gradient(90deg,#0f2a4a,#132038);border:1px solid #4a8ad8;color:#9fd4ff;font:800 14.5px/1.4 var(--uif);text-align:center;letter-spacing:.2px}body.mob #tree .spnote .spmp{font-size:14px}#tree .node[data-c="sp"] em{color:#c8b0e0!important}';document.head.appendChild(st);
})();
