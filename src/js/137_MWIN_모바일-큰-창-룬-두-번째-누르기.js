
/* MWIN: 모바일 큰 창 — 룬 두 번째 누르기 = 장착·합성 메뉴, 메뉴에 "합성 칸에 넣기" 버튼 */
(function(){if(!IS_TOUCH)return;
 addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('#rbag .rc[data-id]');if(!c)return;var s=window.__rsel&&__rsel();
  if(s&&s.id==c.dataset.id&&s.g==+c.dataset.g)window.__rlc=[c.dataset.id+c.dataset.g,performance.now()];else window.__rlc=null},true);
 new MutationObserver(function(){var d=document.getElementById('rpop');if(!d||d.querySelector('.mwfz'))return;var s=window.__rsel&&__rsel();if(!s||s.g>=3)return;
  var b=document.createElement('button');b.className='pbtn mwfz';b.textContent='⚗ 합성 칸에 넣기';b.style.cssText='width:100%;margin:8px 0 2px;padding:10px 4px;font-size:14px';
  b.onclick=function(ev){ev.stopPropagation();var c=document.querySelector('#rbag .rc[data-id="'+s.id+'"][data-g="'+s.g+'"]');var x=d.querySelector('.x');if(x)x.click();else d.remove();
   if(c)c.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true}))};
  var h=d.querySelector('.d');if(h&&h.nextSibling)h.parentNode.insertBefore(b,h.nextSibling);else d.appendChild(b)}).observe(document.body,{childList:true});
})();
