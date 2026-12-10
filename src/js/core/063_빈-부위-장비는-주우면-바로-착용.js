/* ===== 빈 부위 장비는 주우면 바로 착용 ===== */
(function(){var _pk=pickup;pickup=function(l){var it=l&&l.it;if(it&&!it.scr&&it.slot&&!P.eq[it.slot]&&['weapon','armor','amulet','ring','boots','cloak'].indexOf(it.slot)>=0){P.eq[it.slot]=it;loot.splice(loot.indexOf(l),1);recalc();buildBar();renderInv();toast(it.name+' 착용',RAR[it.rar].c);try{sfx('eqA')}catch(_){}try{saveGame()}catch(_){}return}return _pk.apply(this,arguments)}})();

