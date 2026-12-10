
/* HPFIX: 접속 시 생명력·마나가 비어 있는 문제 방지 — 모든 모듈이 붙은 뒤 다시 계산해서 가득 채움, NaN 복구 */
(function(){
 function full(){try{recalc()}catch(e){}if(typeof S=='undefined'||!S||P.dead)return;if(isFinite(S.hp))P.hp=S.hp;if(isFinite(S.mp))P.mp=S.mp}
 function guard(){if(typeof S=='undefined'||!S)return;if(!isFinite(S.hp)||!isFinite(S.mp)){try{recalc()}catch(e){}}if(!isFinite(P.hp)&&isFinite(S.hp))P.hp=P.dead?0:S.hp;if(!isFinite(P.mp)&&isFinite(S.mp))P.mp=S.mp}
 if(P.zone=='town')full();
 addEventListener('load',function(){setTimeout(function(){if(P.zone=='town')full()},60)});
 setInterval(guard,500);
})();
