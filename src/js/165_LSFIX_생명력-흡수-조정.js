/* LSFIX: 생명력 흡수 조정 — ① 장비 옵션 수치 절반 ③ 광역 감소(가장 큰 1타 100%, 나머지 20%) ⑤ 소환물 피해로는 회복 안 됨 */
(function(){
 /* ⑤ 소환물 피해: 해골 군단·마나 분신·돌골렘·소환수 */
 window.dmgNL=function(){window.__noLs=1;try{return dmg.apply(this,arguments)}finally{window.__noLs=0}};
 if(typeof petUpd=='function'){var _pu=petUpd;petUpd=function(){window.__noLs=1;try{return _pu.apply(this,arguments)}finally{window.__noLs=0}}}
 /* ③ 광역 감소: 0.1초 안에 들어온 타격을 한 묶음으로 보고, 가장 큰 1타는 100%, 나머지는 20%만 회복 */
 var W={t:-1,mx:0,sum:0},REST=.2;
 function tot(){return W.mx+REST*(W.sum-W.mx)}
 window.lsAmt=function(v){v=+v||0;if(v<=0)return 0;var now=tt;if(now-W.t>.1||now<W.t){W.t=now;W.mx=0;W.sum=0}var h0=tot();W.sum+=v;if(v>W.mx)W.mx=v;return Math.max(0,tot()-h0)};
 /* ① 장비 옵션 절반: 새로 뽑힌 값·예전 장비 모두 자동 반영 (it.lsH = 반영된 값) */
 function half(v){return Math.max(.5,Math.round(v*5)/10)}
 function fix(it){if(!it||!it.st||it.st.ls==null)return 0;if(it.lsH!=null&&it.st.ls===it.lsH)return 0;it.st.ls=half(it.st.ls);it.lsH=it.st.ls;return 1}
 function sweep(){var n=0;try{(P.inv||[]).forEach(function(it){n+=fix(it)});if(P.eq)for(var k in P.eq)n+=fix(P.eq[k]);if(Array.isArray(P.stash))P.stash.forEach(function(it){n+=fix(it)});if(typeof loot!='undefined')loot.forEach(function(l){if(l&&l.it)n+=fix(l.it)})}catch(_){}return n}
 window.lsSweep=sweep;
 var _gi=genItem;genItem=function(){var it=_gi.apply(this,arguments);try{fix(it)}catch(_){}return it};
 var _rc=recalc;recalc=function(){sweep();return _rc.apply(this,arguments)};
 setInterval(function(){if(sweep())try{recalc()}catch(_){}},800);
})();
