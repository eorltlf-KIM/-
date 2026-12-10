
/* MHOLD: 모바일 스킬 버튼 누르고 있기 = 계속 시전 (비전 광선 유지, 연쇄 번개 연속) */
(function(){if(!IS_TOUCH)return;var H={};
 window.__mHeld=function(i){for(var k in H)if(H[k]&&H[k].i===i)return true;return false};
 function idxOf(el){if(el.closest('.sk.big'))return P.slot;var ch=el.closest('#chips .chip');if(ch){var all=[].slice.call(document.querySelectorAll('#chips .chip')),k=all.indexOf(ch);return P.hk?P.hk[k]:null}return null}
 function cast(i){if(i==null||P.dead||P.zone=='town')return;var n=SN(i);if(!n||!sk(n.id)||P.cd[i]>0||P.dash)return;if(P.mp<mpC(n))return;useSkill(i)}
 function start(e){var el=e.target.closest&&e.target.closest('.sk.big,#chips .chip');if(!el)return;var t=e.changedTouches[0];var i=idxOf(el);
  e.preventDefault();e.stopPropagation();
  if(i==null){if(el.closest('#chips .chip')){var all=[].slice.call(document.querySelectorAll('#chips .chip'));hkUse(all.indexOf(el.closest('#chips .chip')))}return}
  var n=SN(i);if(P.mp<mpC(n)&&!(P.cd[i]>0)){useSkill(i);return}
  H[t.identifier]={i:i,el:el};el.classList.add('mhold');cast(i)}
 function end(e){for(var q=0;q<e.changedTouches.length;q++){var h=H[e.changedTouches[q].identifier];if(h){h.el.classList.remove('mhold');delete H[e.changedTouches[q].identifier]}}}
 document.addEventListener('touchstart',start,{capture:true,passive:false});document.addEventListener('touchend',end,true);document.addEventListener('touchcancel',end,true);
 setInterval(function(){for(var k in H){var h=H[k];if(h)cast(h.i)}},50);
 var st=document.createElement('style');st.textContent='.sk.big.mhold,#chips .chip.mhold{filter:brightness(1.25);transform:scale(.95)}';document.head.appendChild(st);
})();
