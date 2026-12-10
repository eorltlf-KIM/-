
/* BARTIP: 하단 스킬 칸에 마우스를 올리면 스킬 설명 (PC) */
(function(){if(IS_TOUCH)return;
 var tp=document.createElement('div');tp.id='bartip';document.body.appendChild(tp);var cur=null;
 function findCI(id){for(var c in TREE){var a=TREE[c].nodes;for(var i=0;i<a.length;i++)if(a[i].id==id)return[c,i]}return null}
 function nodeOf(el){if(el.closest('#esl')){var id=typeof eCur=='function'?eCur():null;return id?eNode(id):null}var h=el.closest('#hkb .hks');if(h){var i=P.hk&&P.hk[+h.dataset.k];return i==null?null:SN(i)}if(el.closest('#hL .sk.big'))return SN(P.slot);return null}
 function show(el){var n=nodeOf(el);if(!n){hide();return}var r=sk(n.id),ci=findCI(n.id),lv=Math.max(r,1);
  var key=el.closest('#esl')?'Space':el.closest('#hkb .hks')?(+el.closest('#hkb .hks').dataset.k+1)+'번 키':'왼클릭';
  var h='<div class="btH"><div class="btI">'+skIcon(n.id,ci?ci[0]:S.wt,36)+'</div><div><b>'+n.n+'</b><small>'+(r?'단계 '+r+'/'+(n.max||5):'아직 배우지 않음')+' · '+key+'</small></div></div>';
  if(ci&&window.skStatBox)h+=skStatBox(ci[0],ci[1]);
  try{h+='<div class="btD">'+n.d(lv)+'</div>'}catch(e){}
  if(r&&r<(n.max||5)){try{h+='<div class="btN"><b>다음 단계</b> '+n.d(r+1)+'</div>'}catch(e){}}
  if(tp._h!==h){tp.innerHTML=h;tp._h=h}tp.style.display='block';var rc=el.closest('#esl,#hkb .hks,#hL .sk.big').getBoundingClientRect(),w=tp.offsetWidth,hh=tp.offsetHeight,l=rc.left+rc.width/2-w/2;l=Math.max(6,Math.min(innerWidth-w-6,l));tp.style.left=l+'px';tp.style.top=Math.max(6,rc.top-hh-10)+'px'}
 function hide(){tp.style.display='none';cur=null}
 document.addEventListener('mouseover',function(e){var t=e.target;if(!t.closest)return;var el=t.closest('#esl,#hkb .hks,#hL .sk.big');if(!el){if(cur)hide();return}if(document.body.classList.contains('hkdrag')){hide();return}cur=el;show(el)});
 setInterval(function(){if(cur&&tp.style.display=='block'){if(!document.contains(cur)){hide();return}show(cur)}},300);
 var st=document.createElement('style');st.textContent='#bartip{position:fixed;display:none;z-index:60;width:290px;background:#120d0af5;border:1.5px solid #8a6a3a;border-radius:8px;padding:10px 12px;box-shadow:0 6px 18px #000c;pointer-events:none;color:#e8dcc0}'+
  '#bartip .btH{display:flex;gap:10px;align-items:center;margin-bottom:7px}#bartip .btI{width:36px;height:36px;flex:none}#bartip .btH b{display:block;font-size:15px;color:#ffd94a}#bartip .btH small{font-size:11.5px;color:#b8a888}'+
  '#bartip .btD{font-size:12.5px;line-height:1.55;color:#ddd0b0}#bartip .btN{margin-top:7px;padding-top:6px;border-top:1px solid #3a2a18;font-size:12px;line-height:1.5;color:#bfe0a0}#bartip .btN b{color:#9ef0a0;margin-right:3px}';document.head.appendChild(st);
})();
