/* ===== 장비 착용/해제 효과음 ===== */
(function(){
 SFXD.eqW=function(){ns(.09,.05,{f0:6000,ft:'highpass'});tn(150,.12,'sine',.1);tn(740,.09,'triangle',.05,{to:1100});tn(1480,.35,'sine',.035,{at:.05})};
 SFXD.eqA=function(){ns(.14,.07,{f0:900,f1:280,q:.8});tn(170,.13,'sine',.11,{to:120});tn(1050,.05,'square',.018,{at:.07});tn(1400,.18,'triangle',.025,{at:.08})};
 SFXD.eqJ=function(){tn(1568,.28,'sine',.045);tn(2093,.36,'sine',.032,{at:.05});tn(2637,.3,'triangle',.014,{at:.09});ns(.05,.02,{f0:8000,ft:'highpass',at:.02})};
 SFXD.eqR=function(){tn(1975,.5,'sine',.022,{at:.12});tn(2960,.6,'sine',.014,{at:.2});tn(3950,.5,'sine',.008,{at:.28})};
 SFXD.uneq=function(){ns(.1,.04,{f0:420,f1:1100,q:.9});tn(560,.12,'triangle',.035,{to:380});tn(240,.1,'sine',.05,{at:.03,to:180})};
 var SL=['weapon','armor','amulet','ring','boots','cloak'],snap=null,ready=0;
 function take(){var o={};SL.forEach(function(k){o[k]=P.eq[k]||null});return o}
 setTimeout(function(){snap=take();ready=1},1500);
 var _rc=recalc;recalc=function(){var r=_rc.apply(this,arguments);if(ready&&snap){var n=take(),on=null,off=0;SL.forEach(function(k){if(n[k]!==snap[k]){if(n[k])on=on&&on.rar>=n[k].rar?on:Object.assign({k:k},{rar:n[k].rar});else off=1}});snap=n;
  if(on){sfx(on.k=='weapon'?'eqW':(on.k=='ring'||on.k=='amulet')?'eqJ':'eqA');if(on.rar>=3)sfx('eqR')}else if(off)sfx('uneq')}return r};
})();

