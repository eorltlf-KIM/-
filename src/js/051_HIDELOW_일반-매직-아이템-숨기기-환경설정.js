
/* HIDELOW: 일반·매직 아이템 숨기기 → 환경설정 */
(function(){try{if(localStorage.getItem('arpg_hidelow')=='1'&&!hideLow)toggleHide()}catch(e){}
 function add(){var p=$('sndp');if(!p||$('hidelow'))return;var h=[].slice.call(p.querySelectorAll('h5')).find(function(e){return e.textContent.indexOf('게임')>=0});
  var l=document.createElement('label');l.className='ck';l.innerHTML='<input type="checkbox" id="hidelow"> 일반·매직 아이템 숨기기';
  if(h)h.after(l);else p.appendChild(l);
  var c=l.querySelector('input');c.checked=!!hideLow;c.onchange=function(){if(c.checked!==!!hideLow)toggleHide();try{localStorage.setItem('arpg_hidelow',hideLow?'1':'0')}catch(e){}}}
 setTimeout(add,600);setInterval(function(){var c=$('hidelow');if(!c)add();else if(c.checked!==!!hideLow)c.checked=!!hideLow},1000);
})();
