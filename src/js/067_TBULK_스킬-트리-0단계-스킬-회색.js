
/* TBULK: 스킬 트리 |◀ ◀ ▶ ▶| + 0단계 스킬 회색 */
(function(){
 function quiet(k,fn){var on=AU.on;try{for(var i=0;i<k;i++){AU.on=(i==k-1)?on:false;if(fn()===false)break}}finally{AU.on=on}}
 window.skBulk=function(c,i,dir){var n=TREE[c]&&TREE[c].nodes[i];if(!n)return;var c0=sk(n.id),cnt=0;
  if(dir>0){quiet(n.max,function(){var b=sk(n.id);if(b>=n.max||!can(c,i))return false;skPlus(c,i);if(sk(n.id)==b)return false;cnt++})}
  else{quiet(c0,function(){var b=sk(n.id);if(!b)return false;skMinus(n.id);if(sk(n.id)==b)return false;cnt++})}
  if(dir>0&&!cnt){if(sk(n.id)>=n.max)toast('이미 최대 단계입니다','#fc6');else toast('스킬 포인트가 부족합니다 (필요 '+(sk(n.id)+1)+'P)','#fc6')}
  else if(cnt>1)toast(n.n+' '+(dir>0?'+':'−')+cnt+'단계','#9cf');renderTree()};
 var _rt=renderTree;renderTree=function(){_rt.apply(this,arguments);var t=$('tree');if(!t)return;
  t.querySelectorAll('.node[data-c]').forEach(function(nd){var c=nd.dataset.c,i=+nd.dataset.i;if(c=='c')return;var n=TREE[c]&&TREE[c].nodes[i];if(!n)return;var r=sk(n.id);
   nd.classList.toggle('z0',!r);var rk=nd.querySelector('.rk');if(!rk||rk.querySelector('.rbx'))return;var bs=rk.querySelectorAll('button.rb');if(bs.length<2)return;
   var a=document.createElement('button');a.className='rb rbx b2';a.textContent='|◀';a.title='전부 빼기';a.disabled=!r;a.onclick=function(e){e.stopPropagation();skBulk(c,i,-1)};
   var z=document.createElement('button');z.className='rb rbx b3';z.textContent='▶|';z.title='최대로 올리기 (가진 포인트만큼)';z.disabled=r>=n.max;z.onclick=function(e){e.stopPropagation();skBulk(c,i,1)};
   bs[0].textContent='◀';bs[0].title='1단계 빼기';bs[0].disabled=!r;bs[1].textContent='▶';bs[1].title='1단계 올리기';bs[1].disabled=r>=n.max;
   rk.insertBefore(a,bs[0]);rk.appendChild(z)})};
 var st=document.createElement('style');st.textContent='#tree .rk .rb{min-width:26px;font-weight:bold;letter-spacing:-1px}#tree .rk .rb:disabled{opacity:.3;cursor:default}#tree .rk .rbx.b2{color:#ffb0a0;border-color:#6a3a30}#tree .rk .rbx.b3{color:#ffe08a;border-color:#8a6a2a;background:#2a2010}'+
  '#tree .node.z0{border-color:#3a3530!important;background:#141210!important;box-shadow:none!important}#tree .node.z0 .ni{filter:grayscale(1) brightness(.6)}#tree .node.z0 .nt b{color:#8a8278!important}#tree .node.z0 .rk{color:#8a8278}#tree .node.z0 small{opacity:.6}';document.head.appendChild(st);
})();
