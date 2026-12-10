/* ===== 장비: 더블클릭으로 착용/해제 ===== */
(function(){var inv=$('inv');
 inv.addEventListener('click',function(e){if(IS_TOUCH)return;var c=e.target.closest&&e.target.closest('.cell');if(!c||(c.dataset.s!='inv'&&c.dataset.s!='eq'))return;e.stopImmediatePropagation()},true);
 inv.addEventListener('dblclick',function(e){if(IS_TOUCH)return;var c=e.target.closest&&e.target.closest('.cell');if(!c)return;
  if(c.dataset.s=='eq'){var sl=c.dataset.i;if(P.eq[sl])unequip(sl);return}
  if(c.dataset.s!='inv')return;var i=+c.dataset.i,it=P.inv[i];if(!it)return;
  if(it.scr){it.ty=='sheet'?openSheetTab():it.ty=='mbox'?openMBox():it.ty=='tbox'?openTBox():it.ty=='light'&&window.lightUse?lightUse():/^eb_/.test(it.ty)&&window.ebUse?ebUse(it):recall();return}
  var old=P.eq[it.slot];P.eq[it.slot]=it;if(old)P.inv[i]=old;else P.inv.splice(i,1);recalc();buildBar();renderInv();$('tip').style.display='none';toast(it.name+' 장착',RAR[it.rar].c);try{saveGame()}catch(_){}});
})();

