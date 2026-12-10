
/* PCSEL: PC도 한 번 클릭 = 선택(할 일 표시), 한 번 더 클릭 = 실행 (더블클릭 대신) */
(function(){if(IS_TOUCH)return;var sel=null,syn=0;
 function item(c){var s=c.dataset.s,i=c.dataset.i;if(s=='inv')return P.inv[+i];if(s=='eq')return P.eq[i];return null}
 function act(c){var s=c.dataset.s,m=window.npcInvMode?npcInvMode():null,it=item(c);
  if(c.closest('#npc')){return s=='shop'||s=='gb'||s=='pot'?'구매':s=='st'?'가방으로':s=='bb'?'되사기':'선택'}
  if(m=='stash')return s=='inv'?'창고에 넣기':'해제';
  if(m=='sell')return s=='inv'?(it&&it.scr&&/^(sheet|mbox|tbox|light|eb_\w+)$/.test(it.ty)?'판매 불가':'판매'):'해제';
  if(m=='forge')return '선택';
  if(s=='eq')return '해제';
  if(it&&it.scr)return it.ty=='sheet'?'숙련 열기':(it.ty=='mbox'||it.ty=='tbox')?'열기':it.ty=='light'?'등불 보기':/^eb_/.test(it.ty)?'배우기':'사용';
  return '착용'}
 function clear(){document.querySelectorAll('.cell.msel').forEach(function(e){e.classList.remove('msel')});sel=null}
 function empty(c){return c.closest('#npc')?(!c.children.length&&!c.textContent.trim()):!item(c)}
 setInterval(function(){if(!sel)return;var c=document.querySelector('.cell[data-s="'+sel.s+'"][data-i="'+sel.i+'"]');document.querySelectorAll('.cell.msel').forEach(function(e){if(e!==c)e.classList.remove('msel')});if(!c||empty(c)){sel=null;return}if(!c.classList.contains('msel')){c.dataset.act=act(c);c.classList.add('msel')}else c.dataset.act=act(c)},150);
 document.addEventListener('click',function(e){if(e.button)return;var t=e.target;if(!t.closest)return;var c=t.closest('#inv .cell,#npc .cell');
  if(!c){if(!t.closest('#tip,#tip2'))clear();return}
  if(!c.dataset.s||c.dataset.i==null)return;if(empty(c)){clear();return}
  var k=c.dataset.s+':'+c.dataset.i;
  if(!sel||sel.k!==k){clear();sel={k:k,s:c.dataset.s,i:c.dataset.i};c.dataset.act=act(c);c.classList.add('msel');e.stopImmediatePropagation();e.preventDefault();try{sfx('sel')}catch(_){}return}
  sel=null;c.classList.remove('msel');
  if(c.closest('#npc'))return; /* 상점·창고 칸: 원래 클릭 동작(구매·꺼내기) 실행 */
  e.stopImmediatePropagation();e.preventDefault();try{$('tip').style.display='none'}catch(_){}
  syn=1;try{c.dispatchEvent(new MouseEvent('dblclick',{bubbles:true,cancelable:true,clientX:e.clientX,clientY:e.clientY}))}finally{syn=0}
 },true);
 document.addEventListener('dblclick',function(e){if(syn)return;var t=e.target;if(t.closest&&t.closest('#inv .cell,#npc .cell')){e.stopImmediatePropagation();e.preventDefault()}},true);
 addEventListener('keydown',function(e){if(e.code=='Escape')clear()});
 var st=document.createElement('style');st.textContent='body:not(.mob) .cell.msel{outline:3px solid #ffd94a!important;outline-offset:-3px;box-shadow:0 0 12px #ffd94aaa!important;position:relative}body:not(.mob) .cell.msel::after{content:attr(data-act);position:absolute;left:0;right:0;bottom:0;background:#ffd94a;color:#1a1004;font:bold 11px/16px sans-serif;text-align:center;z-index:3;pointer-events:none;white-space:nowrap;overflow:hidden}';document.head.appendChild(st);
})();
