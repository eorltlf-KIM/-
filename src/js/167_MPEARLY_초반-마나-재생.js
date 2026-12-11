/* MPEARLY: 초보자 마나 재생 — Lv1~20 마나 재생 +3/초, Lv20~35 사이 서서히 0 (기본 최대 마나 +22는 코어 recalc에서 44→66) */
(function(){
 window.mpEarly=function(lv){lv=lv||1;return lv<=20?3:lv>=35?0:3*(35-lv)/15};
 var _rc=recalc;recalc=function(){var r=_rc.apply(this,arguments);try{var b=mpEarly(P.lvl);if(b>0&&S)S.mpr=Math.round(((S.mpr||0)+b)*100)/100}catch(_){}return r};
})();
