
/* MSKILL: 모바일 스킬 트리 — 누르면 설명 + 스킬칸에 넣기 */
(function(){if(!IS_TOUCH)return;
 var box=document.createElement('div');box.id='msk';document.body.appendChild(box);
 function tIdx(c,i){if(c==S.wt&&i<3)return i;if(c==S.wt&&i==3)return 5;if(c==S.wt&&i==4)return 6;if(c==S.wt&&i==5)return 7;if(c==S.wt&&i==6)return 8;if(c=='j')return 3+i;return null}
 function close(){box.classList.remove('on')}
 function sb(key,si,lab,idx){var attr=key=='m'?'data-m="1"':'data-k="'+key.slice(1)+'"',cur=si===idx,n=null;try{if(si!=null)n=SN(si)}catch(e){}
  var body;if(cur)body='<span class="si">'+skIcon(n.id,si>=3&&si!=5&&si!=6&&si!=7&&si!=8?'j':S.wt,26)+'</span><span class="sn ok">✓ 장착됨</span>';
  else if(n){var r=sk(n.id);body='<span class="si'+(r?'':' off')+'">'+skIcon(n.id,si>=3&&si!=5&&si!=6&&si!=7&&si!=8?'j':S.wt,26)+'</span><span class="sn">'+n.n+'</span><span class="sw">'+(r?'↻ 교체':'미습득 · 교체')+'</span>'}
  else body='<span class="si emp">＋</span><span class="sn em">비어 있음</span>';
  return '<button '+attr+' class="sbt'+(cur?' cur':'')+(n&&!cur?' occ':'')+'"><span class="sl">'+lab+'</span>'+body+'</button>'}
 function open(c,i){var n=TREE[c]&&TREE[c].nodes[i];if(!n)return;var r=sk(n.id),idx=tIdx(c,i);
  var info=n.act?((n.act=='E'?'특수마법 · 마나 소모 없음':'액티브 · MP '+mpC(n))+' · 쿨 '+(+cdOf(n).toFixed(2))+'초'):'패시브';
  var h='<div class="hd"><div>'+skIcon(n.id,c,40)+'</div><div><b>'+n.n+'</b><small>'+(c=='sp'?(r?'✓ 습득':'📕 미습득'):r+' / '+n.max+'단계')+' · '+info+'</small></div><span class="x">✕</span></div>';
  h+='<div class="ds">'+n.d(c=='sp'?(n.max||5):Math.max(r,1))+'</div>';
  if(!r)h+='<div class="ms">'+(c=='sp'?'정예·보스가 아주 드물게 떨어뜨리는 「마법책: '+n.n+'」을 읽으면 배워요.':'아직 배우지 않은 스킬이에요. + 버튼으로 배울 수 있어요.')+'</div>';
  else if(n.act=='E'){var on=P.esk==n.id;h+='<div class="rw"><button data-e="1" class="'+(on?'cur':'')+'">'+(on?'✓ 특수마법 칸에 장착됨':'특수마법 칸에 넣기')+'</button></div>'}
  else if(n.act&&idx!=null){h+='<div class="lb">스킬칸에 넣기 · 지금 들어 있는 스킬</div><div class="rw">'+sb('m',P.slot,'큰 칸',idx);for(var k=0;k<3;k++)h+=sb('k'+k,P.hk[k],(k+1)+'번',idx);h+='</div>'}
  box.innerHTML=h;box.classList.add('on');box._c=c;box._i=i;
  box.querySelector('.x').onclick=close;
  box.querySelectorAll('button[data-k]').forEach(function(b){b.onclick=function(){var k=+b.dataset.k;var prev=P.hk[k];for(var q=0;q<3;q++)if(P.hk[q]===idx)P.hk[q]=null;P.hk[k]=idx;try{sfx('skEq')}catch(e){}toast(n.n+' → '+(k+1)+'번 칸','#ffd94a');done()}});
  var m=box.querySelector('button[data-m]');if(m)m.onclick=function(){P.slot=idx;try{sfx('skEq')}catch(e){}toast(n.n+' → 큰 칸','#ffd94a');done()};
  var eb=box.querySelector('button[data-e]');if(eb)eb.onclick=function(){P.esk=n.id;try{sfx('skEq')}catch(e){}toast(n.n+' → 특수마법 칸','#ffd94a');done()};
  function done(){buildBar();try{renderTree()}catch(e){}try{saveGame()}catch(e){}open(c,i)}}
 document.addEventListener('click',function(e){var t=e.target;if(!t.closest||!document.contains(t))return;if(t.closest('#msk'))return;var nd=t.closest('#tree .node[data-c]');if(nd&&!t.closest('button')){open(nd.dataset.c,+nd.dataset.i);return}if(t.closest('#tree .rb')&&box.classList.contains('on')){setTimeout(function(){open(box._c,box._i)},0);return}if(!t.closest('#tree'))close()});
 var _tg=tog;tog=function(){var r=_tg.apply(this,arguments);if($('tree').classList.contains('hid'))close();return r};
})();
