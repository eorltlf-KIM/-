/* ===== 새로 해금된 스킬 N 표시 ===== */
(function(){
 var st=document.createElement('style');st.textContent='#tree .nt{position:relative}#tree .nbad{position:absolute;left:0;top:-13px;font:bold 11px/1 Arial,sans-serif;color:#fff;background:#e0242a;border-radius:3px;padding:2px 4px;box-shadow:0 0 6px #ff3a3a99;letter-spacing:.5px}#tree .node.hasn{padding-top:16px}#tree .tb .tbn{display:inline-block;margin-left:4px;font:bold 10px/1 Arial,sans-serif;color:#fff;background:#e0242a;border-radius:3px;padding:2px 3px;vertical-align:2px}';
 document.head.appendChild(st);
 function isNew(c,i){if(c=='c')return false;var n=TREE[c]&&TREE[c].nodes[i];if(!n)return false;if(c=='j'&&!P.job)return false;P.sksn=P.sksn||{};if(c!='sp'&&c!='staff'&&i>0&&!sk(TREE[c].nodes[i-1].id))return false;return P.lvl>=lvReq(c,i)&&!sk(n.id)&&!P.sksn[n.id]}
 var _rt=renderTree;renderTree=function(){_rt.apply(this,arguments);var tr=$('tree');if(!tr)return;var tabs={};
  tr.querySelectorAll('.node[data-c]').forEach(function(el){var c=el.dataset.c,i=+el.dataset.i;if(isNew(c,i)){el.classList.add('hasn');var nt=el.querySelector('.nt');if(nt&&!nt.querySelector('.nbad')){var b=document.createElement('span');b.className='nbad';b.textContent='N';nt.insertBefore(b,nt.firstChild)}tabs[c]=1}});
  tr.querySelectorAll('.tb').forEach(function(bt){var m=(bt.getAttribute('onclick')||'').match(/setTab\('([^']+)'\)/);if(m&&tabs[m[1]]&&!bt.querySelector('.tbn')){var x=document.createElement('span');x.className='tbn';x.textContent='N';bt.appendChild(x)}})};
 document.addEventListener('click',function(e){var el=e.target.closest&&e.target.closest('#tree .node[data-c]');if(!el)return;var c=el.dataset.c,i=+el.dataset.i,n=TREE[c]&&TREE[c].nodes[i];if(n&&isNew(c,i)){P.sksn[n.id]=1;try{saveGame()}catch(_){}setTimeout(function(){if(!$('tree').classList.contains('hid'))renderTree()},0)}},true);
})();

