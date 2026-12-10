/* ===== 창고: 인벤토리에서 바로 넣기 ===== */
(function(){var st=document.createElement('style');st.textContent='#npc.stw{left:calc((100% - var(--rpw,414px)) / 2)!important;top:calc(50% - 45px)!important;bottom:auto!important;transform:translate(-50%,-50%)!important;right:auto!important;width:auto!important;max-width:calc(100% - var(--rpw,414px) - 24px);max-height:calc(100vh - 170px);overflow-y:auto}#npc.stw .stg{display:grid!important;grid-template-columns:repeat(8,69px)!important;gap:5px!important}#npc.stw .stg .cell{width:69px!important;height:69px!important}#npc.stw p{max-width:587px}';document.head.appendChild(st);
 function stOpen(){return typeof curNpc!='undefined'&&curNpc&&curNpc.id=='stash'&&!$('npc').classList.contains('hid')}
 var dn=null;$('inv').addEventListener('pointerdown',function(e){if(e.button||!stOpen())return;var c=e.target.closest&&e.target.closest('.cell');if(!c||c.dataset.s!='inv')return;dn={i:+c.dataset.i,x:e.clientX,y:e.clientY}});
 addEventListener('pointerup',function(e){var d=dn;dn=null;if(!d||!stOpen())return;if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<7)return;var el=document.elementFromPoint(e.clientX,e.clientY);if(el&&el.closest&&el.closest('#npc'))stashMv('si',d.i)});
 $('inv').addEventListener('dblclick',function(e){if(!stOpen())return;var c=e.target.closest&&e.target.closest('.cell');if(!c||c.dataset.s!='inv')return;e.stopImmediatePropagation();stashMv('si',+c.dataset.i)},true);
 var _cn=closeNpc;closeNpc=function(){var was=stOpen();var r=_cn.apply(this,arguments);$('npc').classList.remove('stw');if(was&&window.__stInv)$('inv').classList.add('hid');window.__stInv=0;return r};
})();

