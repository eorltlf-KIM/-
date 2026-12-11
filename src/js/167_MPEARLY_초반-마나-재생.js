/* MPEARLY: 초보자 마나 재생 + 비전투 마나 재생 2배 — Lv1~20 마나 재생 +3/초, Lv20~35 사이 서서히 0 (기본 최대 마나 +22는 코어 recalc에서 44→66) */
(function(){
 window.mpEarly=function(lv){lv=lv||1;return lv<=20?3:lv>=35?0:3*(35-lv)/15};
 /* ③ 비전투 회복: 3초 동안 공격하지도 맞지도 않으면 마나 재생 2배 */
 var lastC=-99;window.mpCombat=function(){lastC=tt};window.mpLastC=function(){return lastC};
 var _dm=dmg;dmg=function(){lastC=tt;return _dm.apply(this,arguments)};
 var _hu=hurt;hurt=function(){var h0=P.hp,r=_hu.apply(this,arguments);if(P.hp<h0)lastC=tt;return r};
 var _up=update;update=function(dt){var r=_up.apply(this,arguments);try{if(!P.dead&&S&&P.mp<S.mp&&tt-lastC>=3){P.mp=Math.min(S.mp,P.mp+(S.mpr||0)*dt);window.MPOOC=1;if(Math.random()<dt*3)sparks.push({x:P.x+R(-12,12),y:P.y+R(-12,12),vx:-R(8,18),vy:-R(8,18),life:.7,t:0,c:'#7fb8ff',r:1.4})}else window.MPOOC=0}catch(_){}return r};
 var _rc=recalc;recalc=function(){var r=_rc.apply(this,arguments);try{var b=mpEarly(P.lvl);if(b>0&&S)S.mpr=Math.round(((S.mpr||0)+b)*100)/100}catch(_){}return r};
})();
