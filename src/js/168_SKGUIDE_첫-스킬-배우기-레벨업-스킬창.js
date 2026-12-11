/* SKGUIDE: 첫 스킬 배우기 가이드 + 레벨업 스킬창 안내
   - 새 캐릭터는 스킬 없이 포인트 1로 시작(코어 P 초기값). 마나운용 스킬을 1개 배워야 던전 입장 가능.
   - 처음 배운 스킬은 큰 칸(왼클릭)에 자동 장착 → 던전 안내인 화살표(TUTARROW)로 이어짐.
   - 레벨업하면 전투가 잠잠해졌을 때 스킬 창을 열고 포인트 사용을 안내(설정에서 끌 수 있음). */
(function(){
 var MOB=function(){return document.body.classList.contains('mob')};
 function learned(){for(var k in TREE){if(k=='sp'||k=='c')continue;var ns=TREE[k].nodes||[];for(var i=0;i<ns.length;i++){var n=ns[i];if(n.act=='E')continue;if((P.sk[n.id]||0)>0)return {c:k,i:i,n:n}}}return null}
 window.skLearned=learned;
 function canSpend(){if(!(P.sp>0))return false;var ns=(TREE[S.wt]&&TREE[S.wt].nodes)||[];for(var i=0;i<ns.length;i++){var n=ns[i],r=P.sk[n.id]||0;if(r<(n.max||5)&&P.sp>=r+1)return true}return false}
 var css=document.createElement('style');css.textContent=
  '#skgCard{position:fixed;left:50%;top:92px;transform:translateX(-50%);z-index:45;background:linear-gradient(#22180c,#120c06);border:1.5px solid #ffd94a;border-radius:12px;padding:12px 16px 12px;color:#f3e6c4;font-family:var(--uif);text-align:center;box-shadow:0 0 0 1px #000,0 6px 26px #000c,0 0 22px #ffb02a33;max-width:min(420px,88vw);display:none}'+
  '#skgCard.on{display:block;animation:skgIn .35s ease-out}@keyframes skgIn{from{opacity:0;transform:translate(-50%,-8px)}}'+
  '#skgCard h6{margin:0 0 4px;font-size:17px;color:#ffd94a;font-weight:800}#skgCard p{margin:0 0 10px;font-size:13.5px;line-height:1.5;color:#e8dcc0}#skgCard p b{color:#ffe28a}'+
  '#skgCard button{font:inherit;font-weight:800;font-size:15px;padding:9px 18px;border-radius:9px;border:1.5px solid #ffd94a;background:#5a3c10;color:#fff3c8;cursor:pointer;animation:skgP 1.2s ease-in-out infinite}'+
  '@keyframes skgP{50%{box-shadow:0 0 0 4px #ffd94a33,0 0 18px #ffb02a88}}'+
  '#tmMenu.skgp,#mtree.skgp{animation:skgP 1s ease-in-out infinite;border-color:#ffd94a!important}'+
  '.skgb{margin:8px 10px 6px;padding:9px 12px;border-radius:9px;border:1.5px solid #ffd94a;background:linear-gradient(90deg,#3a2808,#1c1306);color:#ffe9a8;font-family:var(--uif);font-size:13.5px;line-height:1.45;animation:skgP 1.3s ease-in-out infinite}.skgb b{color:#fff;font-size:15px}'+
  '#tree .node.skgn{outline:2px solid #ffd94a!important;outline-offset:-2px;box-shadow:0 0 14px #ffb02a99!important;animation:skgN 1.1s ease-in-out infinite}@keyframes skgN{50%{box-shadow:0 0 24px #ffb02add!important;outline-color:#fff3b0}}'+
  'body.mob #skgCard{top:118px}'+
  '#skgLv{position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:44;display:none;font-family:var(--uif);font-weight:800;font-size:15px;padding:9px 16px;border-radius:22px;border:1.5px solid #ffd94a;background:linear-gradient(#5a3c10,#2a1a06);color:#fff3c8;cursor:pointer;white-space:nowrap;box-shadow:0 0 0 1px #000,0 4px 16px #000a;animation:skgP 1.1s ease-in-out infinite}#skgLv.on{display:block}body.mob #skgLv{top:96px;font-size:14px}';
 document.head.appendChild(css);
 var card=document.createElement('div');card.id='skgCard';card.innerHTML='<h6>🔮 먼저 마법을 하나 배워야 해요</h6><p>사냥을 나가기 전에 <b>스킬 창</b>에서 마음에 드는 <b>마나운용 마법 1개</b>를 골라 배우세요.<br>처음 배운 마법은 <b class="skgSl">왼클릭 칸</b>에 자동으로 들어가요.</p><button type="button">📖 스킬 창 열기</button>';
 document.body.appendChild(card);card.querySelector('button').onclick=function(){openTree()};
 function hideCard(){card.classList.remove('on')}
 var lvb=document.createElement('button');lvb.id='skgLv';lvb.type='button';document.body.appendChild(lvb);lvb.onclick=function(){pend=0;mode='lvl';lvb.classList.remove('on');openTree()};
 function openTree(){try{if(window.tmClose)tmClose()}catch(_){}if($('tree').classList.contains('hid'))tog('tree');else renderTree()}
 /* 던전 입장 막기 */
 function block(){toast('먼저 스킬 창에서 마법을 1개 배워야 사냥을 나갈 수 있어요','#ffd94a');openTree()}
 var _gf=goField;goField=function(mi){if(!learned()&&!window.__skGateOff){block();return}return _gf.apply(this,arguments)};
 var _on=openNpc;openNpc=function(n){if(n&&n.id=='guide'&&!learned()&&!window.__skGateOff){block();return}return _on.apply(this,arguments)};
 /* 스킬 창 안 안내줄 + 배울 수 있는 노드 강조 */
 var mode=null;/* 'first' | 'lvl' */
 function decorate(){var t=$('tree');if(!t||t.classList.contains('hid'))return;var old=t.querySelector('.skgb');
  var need=!learned()?'first':(mode=='lvl'&&canSpend()?'lvl':null);
  t.querySelectorAll('.node.skgn').forEach(function(e){e.classList.remove('skgn')});
  if(!need){if(old)old.remove();return}
  var how=MOB()?'<b>▶</b> 버튼을 눌러':'아이콘을 클릭(또는 <b>▶</b>)',sl=MOB()?'큰 스킬 버튼':'왼클릭 칸';
  var html=need=='first'?'<b>✦ 스킬 포인트 '+P.sp+'</b> — 배우고 싶은 마법의 '+how+(MOB()?'':'해서')+' 배우세요.<br>처음 배운 마법은 '+sl+'에 자동으로 들어가요.':'<b>⬆ 레벨 업! 스킬 포인트 '+P.sp+'</b> — 새 마법을 배우거나 쓰던 마법을 올려보세요.';
  if(!old){old=document.createElement('div');old.className='skgb';var h=t.querySelector('h3');if(h)h.insertAdjacentElement('afterend',old);else t.prepend(old)}if(old.innerHTML!==html)old.innerHTML=html;
  t.querySelectorAll('.node[data-c="'+S.wt+'"]').forEach(function(nd){var n=(TREE[S.wt].nodes||[])[+nd.dataset.i];if(!n)return;var r=P.sk[n.id]||0;if(r<(n.max||5)&&P.sp>=r+1&&(need=='first'?r==0:true))nd.classList.add('skgn')})}
 var _rt=renderTree;renderTree=function(){var r=_rt.apply(this,arguments);try{decorate()}catch(_){}return r};
 /* 첫 스킬을 배운 순간: 큰 칸에 장착 */
 var had=!!learned();
 function onFirst(L){try{if(L.c==S.wt){var idx=L.i<3?L.i:L.i+2;if(idx!=null){var cur=SN(P.slot);if(!cur||!(P.sk[cur.id]>0))P.slot=idx}}buildBar();if(typeof eHud=='function')eHud(1)}catch(_){}
  hideCard();toast('✨ '+L.n.n+' 습득! '+(MOB()?'큰 스킬 버튼':'왼클릭 칸')+'에 넣었어요 — 이제 던전 안내인 가르에게 가보세요','#ffd94a');
  setTimeout(function(){try{if(!$('tree').classList.contains('hid')&&!canSpend())tog('tree')}catch(_){}},1400);try{saveGame()}catch(_){}}
 /* 새로 배운 스킬은 빈 단축 칸(1·2·3)에 자동으로 넣기 (큰 칸·단축 칸에 이미 있으면 그대로) */
 var prevR=null,prevL=null;
 function autoSlot(){var ns=(TREE[S.wt]&&TREE[S.wt].nodes)||[],cur={};ns.forEach(function(n){cur[n.id]=P.sk[n.id]||0});
  var nNew=0;if(prevR)ns.forEach(function(n){if(prevR[n.id]===0&&cur[n.id]>0)nNew++});var jump=Math.abs((P.lvl||1)-(prevL||P.lvl))>1;prevL=P.lvl;
  if(prevR&&nNew==1&&!jump){for(var i=0;i<ns.length;i++){var n=ns[i];if(n.act=='E')continue;if(prevR[n.id]===0&&cur[n.id]>0){var idx=i<3?i:i+2;if(!Array.isArray(P.hk))P.hk=[null,null,null];if(P.slot===idx||P.hk.indexOf(idx)>=0)continue;
     var cs=SN(P.slot);if(!cs||!(P.sk[cs.id]>0)){P.slot=idx;toast('✨ '+n.n+' → '+(MOB()?'큰 스킬 버튼':'왼클릭 칸'),'#ffd94a')}
     else{var e=P.hk.indexOf(null);if(e<0)for(var j=0;j<P.hk.length;j++){var h=SN(P.hk[j]);if(P.hk[j]==null||!h||!(P.sk[h.id]>0)){e=j;break}}if(e>=0){P.hk[e]=idx;toast('✨ '+n.n+' → '+(e+1)+'번 칸에 넣었어요','#ffd94a')}}
     try{buildBar();if(typeof eHud=='function')eHud(1)}catch(_){}}}}
  prevR=cur}
 /* 레벨업 감지 → 전투가 잠잠할 때 스킬 창 */
 var AUTO=true;try{AUTO=localStorage.getItem('arpg_lvtree')!=='0'}catch(_){}
 var lastLv=P.lvl,pend=0;
 function calm(){if(P.zone=='town')return true;var lc=window.mpLastC?mpLastC():-99;if(tt-lc<1.5)return false;for(var i=0;i<mon.length;i++){var m=mon[i];if(!m.dead&&m.ag&&hyp(m.x-P.x,m.y-P.y)<260)return false}return true}
 setInterval(function(){try{
   var L=learned();if(L&&!had){had=true;onFirst(L)}else if(!L)had=false;
   autoSlot();
   var tourOn=window.TOUR&&TOUR()&&!TOUR().done,wel=$('welcome')&&!$('welcome').classList.contains('hid');
   var q=card.querySelector('.skgSl');if(q)q.textContent=MOB()?'큰 스킬 버튼':'왼클릭 칸';var show=!L&&P.zone=='town'&&!tourOn&&!wel&&!P.dead&&$('tree').classList.contains('hid')&&$('npc').classList.contains('hid');card.classList.toggle('on',!!show);
   var pm=$('tmMenu');if(pm)pm.classList.toggle('skgp',!L&&!tourOn);
   if(P.lvl>lastLv){if(L)pend=1;lastLv=P.lvl}else if(P.lvl<lastLv)lastLv=P.lvl;
   if(pend&&AUTO&&L&&canSpend()&&!P.dead&&!tourOn&&calm()&&$('npc').classList.contains('hid')){pend=0;mode='lvl';if($('tree').classList.contains('hid'))tog('tree');else renderTree()}
   else if(pend&&!canSpend())pend=0;
   var showLv=pend&&L&&canSpend()&&!P.dead&&!tourOn&&$('tree').classList.contains('hid');if(showLv){var tx='⬆ 스킬 포인트 '+P.sp+' — '+(MOB()?'눌러서':'클릭해서')+' 찍기';if(lvb.textContent!==tx)lvb.textContent=tx}lvb.classList.toggle('on',!!showLv);
   if(mode=='lvl'&&($('tree').classList.contains('hid')||!canSpend())){if($('tree').classList.contains('hid'))mode=null;else decorate()}
  }catch(e){if(!window.__skgErr){window.__skgErr=e;console.error('SKGUIDE',e)}}},300);
 /* 설정: 레벨업 시 스킬 창 열기 */
 function add(){var p=document.getElementById('sndp');if(!p||document.getElementById('lvtb'))return;var b=document.createElement('button');b.id='lvtb';b.className='cfb';b.style.marginTop='8px';
  function lab(){b.textContent='📖 레벨업 시 스킬 창 열기: '+(AUTO?'켜짐':'꺼짐')}lab();b.onclick=function(){AUTO=!AUTO;try{localStorage.setItem('arpg_lvtree',AUTO?'1':'0')}catch(_){}lab()};
  var sb=document.getElementById('shkb');if(sb)sb.insertAdjacentElement('afterend',b);else p.appendChild(b)}
 setInterval(add,1000);
})();
