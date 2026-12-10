
/* NCARD: 기능 해금 알림을 화면 오른쪽 작은 카드로 — 누르거나 ✕로 닫기 */
(function(){var box=document.createElement('div');box.id='ncards';document.body.appendChild(box);
 window.ncard=function(title,desc){for(var e of box.children)if(e.dataset.t===title)return;var c=document.createElement('div');c.className='ncard';c.innerHTML='<button class="nx" aria-label="닫기">✕</button><small class="nk"></small><b></b><span></span>';var mt=/^(\S+)\s+(.+?):\s*(.+)$/.exec(title);if(mt){c.querySelector('.nk').textContent=mt[1]+' '+mt[2];c.querySelector('b').textContent=mt[3];c.classList.add('hd')}else c.querySelector('b').textContent=title;c.dataset.t=title;var esc=function(t){return String(t).replace(/[&<>"]/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]})};c.querySelector('span').innerHTML=esc(desc||'').replace(/\*\*(.+?)\*\*/g,'<em>$1</em>');
  c.onclick=function(e){e.stopPropagation();c.classList.add('out');setTimeout(function(){c.remove()},200)};box.appendChild(c);while(box.children.length>4)box.firstChild.remove()};
 ulBanner=function(k){var u=ULD[k];if(!u)return;ncard('🔓 새 기능 해금: '+u.e+' '+u.n,u.d);try{sfx('fok')}catch(e){}};
 function place(){if(!document.body.classList.contains('mob'))return;var z=$('zmb');if(z){var r=z.getBoundingClientRect();box.style.top=(r.bottom+8)+'px'}var bb=$('bossbar');if(bb&&getComputedStyle(bb).display!='none'){var q=bb.getBoundingClientRect();if(q.height)box.style.top=(q.bottom+8)+'px'}}
 setInterval(place,500);
})();
