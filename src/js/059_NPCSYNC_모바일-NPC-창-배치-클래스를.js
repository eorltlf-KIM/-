
/* NPCSYNC: 모바일 NPC 창 배치 클래스를 열자마자 바로 적용 (아래에 잠깐 떴다 올라가는 깜빡임 방지) */
(function(){if(!IS_TOUCH)return;
 function sync(){var n=$('npc');var on=!!(n&&!n.classList.contains('hid'));document.body.classList.toggle('npco',on);document.body.className=document.body.className.replace(/\bnpc-\w+/g,'').trim();if(on&&typeof curNpc!='undefined'&&curNpc)document.body.classList.add('npc-'+curNpc.id);var m=on&&window.npcInvMode?npcInvMode():null;['sell','forge','stash'].forEach(function(k){document.body.classList.toggle('npcm-'+k,m==k)});requestAnimationFrame(function(){if(!on)return;var r=n.getBoundingClientRect();document.body.style.setProperty('--npcb',Math.round(r.bottom+4)+'px')})}
 setInterval(function(){if(document.body.classList.contains('npco'))sync()},300);
 ['openNpc','closeNpc','renderNpc'].forEach(function(f){var o=window[f];if(typeof o!='function')return;window[f]=function(){if(f=='openNpc')document.body.classList.add('npco');var r=o.apply(this,arguments);sync();return r}});
 new MutationObserver(sync).observe($('npc'),{attributes:true,attributeFilter:['class']});
})();
