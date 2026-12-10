
/* BIGCD: 큰 스킬 칸·특수마법 칸 남은 쿨타임 숫자 */
(function(){function f(v){return v>0?(v>=1?Math.ceil(v):v.toFixed(1)):''}
 function put(el,v){if(!el)return;var t=el.querySelector('.bcdt');if(!t){t=document.createElement('span');t.className='bcdt';el.appendChild(t)}var s=f(v);if(t.textContent!==s)t.textContent=s}
 setInterval(function(){try{put(document.querySelector('#hL .sk.big'),P.cd[P.slot]||0)}catch(e){}try{put($('esl'),P.ecd||0)}catch(e){}},100)})();
