
/* FTEST: 테스트 — 최종 보스 바로 도전 (저장 안 됨, 마을로 돌아오면 원래 상태로 새로고침). 출시 전 제거 */
(function(){
 window.FTEST=0;
 window.ftestGo=function(){if(P.zone!='town')return toast('마을에서 시작할 수 있어요','#fc6');
  try{noSave=true}catch(e){}window.FTEST=1;P.tomb=P.tomb||{};P.tomb.lamp=6;P.tomb.sun=0;window.SUNUP=false;
  var q=document.getElementById('sndp');if(q)q.classList.remove('on');
  toast('🧪 테스트 도전 — 진행 상황은 저장되지 않아요. 마을로 돌아오면 원래 상태로 돌아가요','#9fd');
  if(P.lvl<60){P.lvl=60;try{recalc()}catch(e){}P.hp=S.hp;P.mp=S.mp}
  setTimeout(function(){try{finalGo()}catch(e){}},300)};
 function back(){if(!window.FTEST)return;window.FTEST=0;toast('🧪 테스트 끝 — 원래 상태로 돌아갑니다','#9fd');setTimeout(function(){location.reload()},900)}
 var _gt=goTown;goTown=function(){var r=_gt.apply(this,arguments);try{if(window.FTEST)back()}catch(e){}return r};
 function add(){var p=document.getElementById('sndp'),c=document.getElementById('chrst');if(!p||!c||document.getElementById('ftestb'))return;
  var b=document.createElement('button');b.id='ftestb';b.className='cfb';b.textContent='☀️ 최종 보스 바로 도전 (저장 안 됨)';b.style.cssText='margin-top:6px;border-color:#8a6a2a;color:#ffe08a';
  b.onclick=ftestGo;c.insertAdjacentElement('afterend',b)}
 add();setInterval(add,1500);
})();
