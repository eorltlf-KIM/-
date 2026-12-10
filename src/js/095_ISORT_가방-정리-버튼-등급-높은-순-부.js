
/* ISORT: 가방 정리 버튼 — 등급 높은 순 · 부위 순 · 아이템 레벨 순, 소모품은 뒤로(같은 종류 합치기) */
(function(){
 var SO={weapon:0,armor:1,cloak:2,amulet:3,ring:4,boots:5,helm:6,gloves:7};
 window.sortInv=function(){var eq=[],sc={};P.inv.forEach(function(it){if(!it)return;if(it.scr){var k=it.ty;if(!sc[k])sc[k]={it:it,n:0};sc[k].n+=it.n||1}else eq.push(it)});
  eq.sort(function(a,b){return (b.rar-a.rar)||((SO[a.slot]??9)-(SO[b.slot]??9))||((b.il||0)-(a.il||0))||String(a.name).localeCompare(String(b.name))});
  var out=eq.slice(),ord=['tbox','sheet','light','mbox'];Object.keys(sc).sort(function(a,b){return (ord.indexOf(a)<0?9:ord.indexOf(a))-(ord.indexOf(b)<0?9:ord.indexOf(b))}).forEach(function(k){var n=sc[k].n,base=sc[k].it;while(n>0){var t=Math.min(typeof stMax=='function'?stMax(k):20,n);out.push(Object.assign({},base,{n:t}));n-=t}});
  if(out.length>24){/* 합친 뒤에도 넘치면 원래대로 */return false}P.inv=out;return true};
 window.invSortBtn=function(){if(!sortInv())return toast('정리할 수 없어요','#f66');try{document.querySelectorAll('.cell.msel').forEach(function(e){e.classList.remove('msel')})}catch(e){}renderInv();try{sfx('ui')}catch(e){}toast('🧹 가방을 정리했어요','#9cf');try{saveGame()}catch(e){}};
 function put(){var inv=$('inv');if(!inv||inv.classList.contains('hid'))return;var ft=inv.querySelector('.ft');if(!ft||ft.querySelector('.isb'))return;var b=document.createElement('button');b.className='isb';b.innerHTML='🧹 정리';b.title='등급 높은 순으로 정리 (소모품은 뒤로)';b.onclick=function(e){e.stopPropagation();invSortBtn()};ft.appendChild(b)}
 var _ri=renderInv;renderInv=function(){var r=_ri.apply(this,arguments);try{put()}catch(e){}return r};setInterval(put,500);
 var st=document.createElement('style');st.textContent='#inv .ft{display:flex;align-items:center;gap:8px}#inv .ft .isb{margin-left:auto;padding:5px 12px;background:#1c1510;border:1px solid #8a6a3a;border-radius:6px;color:#ffe2a0;font-size:13px;font-weight:bold;cursor:pointer;font-family:inherit}#inv .ft .isb:hover{background:#2a1f12;border-color:#e0b860}';document.head.appendChild(st);
})();
