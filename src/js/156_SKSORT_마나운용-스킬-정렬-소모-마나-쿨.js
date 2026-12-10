
/* SKSORT: 마나운용 스킬 정렬 — 소모 마나 · 쿨타임 · 피해 % (누를 때마다 ▲ → ▼ → 해제), 각 줄에 피해 % 배지 */
(function(){
 var K=null,A=1;try{var v=(localStorage.getItem('arpg_sksort')||'').split(':');if(v[0]=='mp'||v[0]=='cd'||v[0]=='dm'){K=v[0];A=+v[1]?1:0}}catch(e){}
 function save(){try{localStorage.setItem('arpg_sksort',K?K+':'+A:'')}catch(e){}}
 function first(k){return k=='dm'?0:1}
 function num(t){var m=(t||'').replace(/,/g,'').match(/(\d+(?:\.\d+)?)/);return m?+m[1]:0}
 function val(nd,k){var nt=nd.querySelector('.nt');if(!nt)return 0;
  if(k=='mp'){var m=nt.querySelector('.skst i.m');return m?num(m.textContent):0}
  if(k=='cd'){var c=nt.querySelector('.skst i.c');if(!c||/유지형|없음/.test(c.textContent))return 0;return num(c.textContent)}
  return +nd.dataset.dm||0}
 function dmOf(nd){var p=nd.querySelector('.nt p');var t=p?p.textContent:'';var m=t.match(/기본공격의\s*(\d+(?:\.\d+)?)%/);return m?+m[1]:0}
 window.skSort=function(k){if(k=='base'){K=null}else if(K!==k){K=k;A=first(k)}else A=1-A;save();renderTree()};
 var _rt=renderTree;renderTree=function(){var r=_rt.apply(this,arguments);try{fix()}catch(e){}return r};
 function fix(){var t=$('tree');if(!t||typeof treeTab!='undefined'&&treeTab!='staff')return;
  var nodes=[].slice.call(t.querySelectorAll('.node[data-c="staff"]'));if(!nodes.length)return;
  nodes.forEach(function(nd,i){nd.dataset.o=i;var d=dmOf(nd);nd.dataset.dm=d;var st=nd.querySelector('.skst');if(st&&d&&!st.querySelector('i.d')){var e=document.createElement('i');e.className='d';e.textContent='💥'+d+'%';st.appendChild(e)}});
  var bar=t.querySelector('.sksort');if(!bar){bar=document.createElement('div');bar.className='sksort';var fn=t.querySelector('.frnote');if(fn)fn.insertAdjacentElement('afterend',bar);else{var c=t.querySelector('.cols');if(c)c.parentNode.insertBefore(bar,c)}}
  var mb=document.body.classList.contains('mob'),L=mb?{base:'기본',mp:'💧마나',cd:'⏱쿨',dm:'💥피해'}:{base:'기본',mp:'💧 마나',cd:'⏱ 쿨타임',dm:'💥 피해 %'},D={mp:['많은 순','적은 순'],cd:['긴 순','짧은 순'],dm:['낮은 순','높은 순']};
  bar.innerHTML='<span class="sl">정렬</span>'+['base','mp','cd','dm'].map(function(k){var on=k=='base'?!K:K==k;var dir=on&&k!='base'?'<em>'+(A?'▼':'▲')+'</em>':'';return '<button class="ssb'+(on?' on':'')+'" onclick="skSort(\''+k+'\')" title="'+(k=='base'?'원래 순서로':'▲ 많은·긴·높은 순 / ▼ 적은·짧은·낮은 순 — 누를 때마다 바뀌어요')+'">'+L[k]+dir+'</button>'}).join('');
  var par=nodes[0].parentNode,arr=nodes.slice();
  if(K){arr.sort(function(a,b){var x=val(a,K),y=val(b,K);return (A?x-y:y-x)||(a.dataset.o-b.dataset.o)})}
  arr.forEach(function(nd){par.appendChild(nd)})}
 var st=document.createElement('style');st.textContent='#tree .sksort{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:0 0 10px}#tree .sksort .sl{font-size:12.5px;color:#a8946c;margin-right:2px}'+
  '#tree .ssb{font:bold 12.5px var(--uif,sans-serif);padding:5px 11px;border-radius:7px;border:1px solid #4a3a26;background:#1a130d;color:#cdbf9f;cursor:pointer}#tree .ssb:hover{border-color:#8a6a3a;color:#ffe2a0}#tree .ssb.on{background:#3a2a12;border-color:#c9a13a;color:#ffd94a}#tree .ssb em{font-style:normal;font-size:11px;margin-left:5px;color:#ffe9b0}'+
  '#tree .nt .skst i.d{background:#2e1212;color:#ff9a8a;border:1px solid #7a3030}body.mob #tree .sksort{gap:4px;flex-wrap:nowrap}body.mob #tree .sksort .sl{display:none}body.mob #tree .ssb{padding:6px 7px;font-size:12px;white-space:nowrap}body.mob #tree .ssb em{margin-left:3px}';document.head.appendChild(st);
})();
