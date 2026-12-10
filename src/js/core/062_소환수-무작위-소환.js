/* ===== 소환수 무작위 소환 ===== */
(function(){var _cs=castSummon;castSummon=function(auto){if(P.sumT<=0&&SM.t<0&&!P.dead&&P.zone!='town'&&P.gems>=5)P.petEq=RI(0,PETS.length-1);return _cs.apply(this,arguments)};
 var _ds=dismissSummon;dismissSummon=function(){if(P.petEq==null){P.sumT=0;return}var r=_ds.apply(this,arguments);P.petEq=null;try{sumHud();if(!$('pet').classList.contains('hid'))renderPet()}catch(_){}return r};
 if(P.sumT<=0)P.petEq=null;
 setTimeout(function(){if(P.sumT<=0&&SM.t<0){P.petEq=null;try{recalc();sumHud()}catch(_){}}},800);})();

