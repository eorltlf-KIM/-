
/* TMDD: 상단 메뉴 묶기 — [🎒 가방] [☰ 메뉴▾] , 메뉴 안에 소환·룬·숙련·스킬 */
(function(){
 var tm=$('tm');if(!tm)return;
 var inv=tm.querySelector('button[onclick="tog(\'inv\')"]');var items=[].slice.call(tm.querySelectorAll('button')).filter(function(b){return b!==inv});
 if(inv){var lb=inv.querySelector('.lb');if(lb)lb.textContent='가방';inv.id='tmInv'}
 var mb=document.createElement('button');mb.id='tmMenu';mb.innerHTML='<span class="ic">☰</span><span class="lb">메뉴</span><b id="tmmb"></b>';
 var dd=document.createElement('div');dd.id='tmdd';items.forEach(function(b){dd.appendChild(b);b.addEventListener('click',function(){setTimeout(close,0)})});
 tm.innerHTML='';if(inv)tm.appendChild(inv);tm.appendChild(mb);tm.appendChild(dd);
 function close(){dd.classList.remove('on');mb.classList.remove('on');tm.style.zIndex=''}
 mb.onclick=function(e){e.stopPropagation();dd.classList.toggle('on');mb.classList.toggle('on',dd.classList.contains('on'));tm.style.zIndex=dd.classList.contains('on')?'40':''};
 document.addEventListener('pointerdown',function(e){if(!dd.classList.contains('on'))return;if(e.target.closest&&(e.target.closest('#tmdd')||e.target.closest('#tmMenu')))return;close()},true);
 addEventListener('keydown',function(e){if(e.code=='Escape')close()});
 window.tmClose=close;
 setInterval(function(){var n=0,dot=0;dd.querySelectorAll('button').forEach(function(b){if(b.classList.contains('lk'))return;var x=b.querySelector('b');var v=x?parseInt(x.textContent,10):0;if(v>0&&getComputedStyle(x).display!='none')n+=v;if(b.classList.contains('nwu'))dot=1});
  var t=$('tmmb'),s=n?String(n):(dot?'!':'');if(t.textContent!==s)t.textContent=s},500);
})();
