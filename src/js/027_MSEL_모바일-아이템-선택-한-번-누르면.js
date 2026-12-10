
/* MSEL: 모바일 아이템 선택 — 한 번 누르면 테두리+할 일 글자, 한 번 더 누르면 실행 */
(function(){if(!IS_TOUCH)return;var sel=null;
 function key(c){return c.dataset.s+':'+c.dataset.i}
 function item(c){var s=c.dataset.s,i=c.dataset.i;if(s=='inv')return P.inv[+i];if(s=='eq')return P.eq[i];return null}
 function act(c){var s=c.dataset.s,m=window.npcInvMode?npcInvMode():null,it=item(c);
  if(c.closest('#npc')){return s=='shop'||s=='gb'?'구매':s=='st'?'가방으로':s=='bb'?'되사기':'선택'}
  if(m=='stash')return s=='inv'?'창고에 넣기':'해제';
  if(m=='sell')return s=='inv'?(it&&it.scr&&/^(sheet|mbox|tbox|light|eb_\w+)$/.test(it.ty)?'판매 불가':'판매'):'해제';
  if(m=='forge')return '선택';
  if(s=='eq')return '해제';
  if(it&&it.scr)return it.ty=='sheet'?'숙련 열기':(it.ty=='mbox'||it.ty=='tbox')?'열기':it.ty=='light'?'등불 보기':/^eb_/.test(it.ty)?'배우기':'사용';
  return '착용'}
 function clear(){document.querySelectorAll('.cell.msel').forEach(function(e){e.classList.remove('msel')});sel=null}
 function mark(){if(!sel)return;var c=document.querySelector('.cell[data-s="'+sel.s+'"][data-i="'+sel.i+'"]');document.querySelectorAll('.cell.msel').forEach(function(e){if(e!==c)e.classList.remove('msel')});if(!c||!item(c)&&!c.closest('#npc')){if(!c)return;}if(c&&!c.classList.contains('msel')){c.dataset.act=act(c);c.classList.add('msel')}}
 setInterval(mark,150);
 document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;var c=t.closest('#inv .cell,#npc .cell');
  if(!c){if(!t.closest('#tip,#tip2'))clear();return}
  if(!c.dataset.s||c.dataset.i==null)return;
  var empty=c.closest('#npc')?(!c.children.length&&!c.textContent.trim()):!item(c);if(empty){clear();return}
  var k=key(c),m=window.npcInvMode?npcInvMode():null;
  if(!sel||sel.k!==k){clear();sel={k:k,s:c.dataset.s,i:c.dataset.i};c.dataset.act=act(c);c.classList.add('msel');
   if(!c.closest('#npc')&&m){try{tcKey=null}catch(_){}}
   return}
  /* 두 번째 누름: 실행 */
  sel=null;c.classList.remove('msel');
  if(!c.closest('#npc')&&m){e.stopImmediatePropagation();e.preventDefault();try{tcKey=null;$('tip').style.display='none';$('tip2').style.display='none'}catch(_){}c.dispatchEvent(new MouseEvent('dblclick',{bubbles:true,cancelable:true,clientX:e.clientX,clientY:e.clientY}));return}
  if(!c.closest('#npc')){try{tcKey=k=='x'?null:tcKey}catch(_){}}
 },true);
})();
