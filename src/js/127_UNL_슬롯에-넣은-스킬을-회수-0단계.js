
/* UNL: 슬롯에 넣은 스킬을 회수(0단계)하면 '미습득' 표시 */
(function(){
 function lv(i){try{if(i==null)return 1;var n=SN(i);return n?sk(n.id):1}catch(e){return 1}}
 function mark(el,off){if(!el)return;el.classList.toggle('unl',!!off);var b=el.querySelector(':scope>.unlb');if(off&&!b){b=document.createElement('span');b.className='unlb';b.innerHTML='🔒<em>미습득</em>';el.appendChild(b)}else if(!off&&b)b.remove()}
 function upd(){document.querySelectorAll('.sk.big').forEach(function(el){mark(el,!lv(P.slot))});
  document.querySelectorAll('.hks[data-k]').forEach(function(el){var k=+el.dataset.k;mark(el,P.hk&&P.hk[k]!=null&&!lv(P.hk[k]))});
  var ch=document.querySelectorAll('#chips .chip');for(var k=0;k<ch.length&&k<3;k++)mark(ch[k],P.hk&&P.hk[k]!=null&&!lv(P.hk[k]))}
 setInterval(upd,200);
 var _us=useSkill;useSkill=function(i){try{var n=SN(i);if(n&&!sk(n.id)&&P.zone!='town'){var t=performance.now();if(t-(window.__unlT||0)>1200){window.__unlT=t;toast('🔒 '+n.n+' — 스킬 포인트가 없어요. 스킬 창(T)에서 다시 배우세요','#ff8a6a')}return}}catch(e){}return _us.apply(this,arguments)};
 var st=document.createElement('style');st.textContent='.unl{position:relative}.unl>*:not(.unlb){filter:grayscale(1) brightness(.5)}.unl{border-color:#7a2a22!important;box-shadow:inset 0 0 0 1px #c0392b88!important}.unlb{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:16px;line-height:1;pointer-events:none;z-index:5;background:rgba(20,4,4,.35);border-radius:inherit}.unlb em{font-style:normal;font:800 11px/1 var(--uif);color:#ff8a7a;text-shadow:0 0 3px #000,0 0 3px #000;letter-spacing:-.3px}.sk.big .unlb{font-size:22px}.sk.big .unlb em{font-size:13px}';document.head.appendChild(st);
})();
