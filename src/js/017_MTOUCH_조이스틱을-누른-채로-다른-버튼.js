
/* MTOUCH: 조이스틱을 누른 채로 다른 버튼 동시 터치 */
(function(){if(!IS_TOUCH)return;
document.addEventListener('touchstart',function(e){if(joy.id==null)return;var t=null;for(var i=0;i<e.changedTouches.length;i++){if(e.changedTouches[i].identifier!==joy.id){t=e.changedTouches[i];break}}if(!t)return;
 var tg=document.elementFromPoint(t.clientX,t.clientY);if(!tg||!tg.closest)return;if(tg.closest('#joy,canvas'))return;
 var el=tg.closest('[onclick],button');if(!el)return;if(el.closest('.panel,#npc,#inv,#tree,#sndp,#mbo,#gacha,#pet,#potcfg,#deadov'))return;
 e.preventDefault();el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:t.clientX,clientY:t.clientY,view:window}))},{capture:true,passive:false});
})();
