
/* NOSELL: 숙련 강화석·상자 등 중요 재화는 판매 불가 (바닥에 버리기만) */
(function(){var NS={sheet:'숙련 강화석',mbox:'신화 장비 상자',tbox:'탑의 상자',light:'빛의 조각'};window.NOSELL=NS;
 var _si=sellInv;sellInv=function(i){var it=P.inv[i];if(it&&it.scr&&NS[it.ty]){$('tip').style.display='none';return toast('🚫 '+NS[it.ty]+'은(는) 판매할 수 없어요 — 버리려면 바닥에 끌어다 놓으세요','#fc6')}return _si(i)};
 var _pk=pickup;pickup=function(l){if(l&&l.k=='i'&&l.it&&l.it.scr&&NS[l.it.ty]&&l.it.n>0){var n=l.it.n,got=addStk(l.it.ty,n);if(!got){toast('가방이 가득 찼습니다','#f66');return}if(got<n){l.it.n=n-got}else loot.splice(loot.indexOf(l),1);toast(NS[l.it.ty]+' ×'+got+' 획득','#fc6');try{renderInv()}catch(e){}return}return _pk.apply(this,arguments)};
 var _t0=tipHTML0;tipHTML0=function(it){var h=_t0(it);if(it&&it.scr&&it.ty=='sheet'&&h.indexOf('판매 불가')<0)h+='<div style="color:#f8a08a;font-size:12.5px;margin-top:6px">🚫 판매 불가 · 버리려면 바닥에 끌어다 놓기</div>';return h};
})();
