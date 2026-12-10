
/* ZMPOS: 화면 배율 창을 돋보기 옆에 + 닫기 ✕ */
(function(){var p=$('zmp'),b=$('zmb');if(!p||!b)return;
 var t=p.querySelector('.t');if(t&&!t.querySelector('.zx')){var x=document.createElement('button');x.className='zx';x.setAttribute('aria-label','닫기');x.textContent='✕';t.appendChild(x);x.addEventListener('click',function(e){e.stopPropagation();p.classList.remove('on');b.classList.remove('on')})}
 function place(){if(!p.classList.contains('on'))return;var r=b.getBoundingClientRect();if(!r.width)return;var pw=p.offsetWidth||230,ph=p.offsetHeight||120;
  p.classList.toggle('zt',r.top<innerHeight/2);if(r.top<innerHeight/2){var top=Math.max(6,r.top);var left=r.left>innerWidth/2?r.left-pw-8:r.right+8;left=Math.max(6,Math.min(innerWidth-pw-6,left));
   p.style.setProperty('top',top+'px','important');p.style.setProperty('left',left+'px','important');p.style.setProperty('right','auto','important')}
  else{p.style.removeProperty('top');p.style.removeProperty('right');p.style.setProperty('left',Math.max(6,Math.min(innerWidth-pw-6,r.left))+'px','important')}}
 b.addEventListener('click',function(){place()});setInterval(place,300);addEventListener('resize',place);
})();
