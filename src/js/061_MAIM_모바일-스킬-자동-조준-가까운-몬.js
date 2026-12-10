
/* MAIM: 모바일 스킬 자동 조준 — 가까운 몬스터 쪽으로 (순간이동은 조이스틱 방향) */
(function(){if(!IS_TOUCH)return;var ON=true,cur=null,RG=520;
 try{ON=localStorage.getItem('arpg_maim')!='0'}catch(e){}
 window.mAimT=function(){if(!ON||P.zone!='field'){cur=null;return null}
  var best=null,bd=1e9;for(var i=0;i<mon.length;i++){var e=mon[i];if(e.dead)continue;var d=hyp(e.x-P.x,e.y-P.y)-(e.r||0);if(d<RG&&d<bd){bd=d;best=e}}
  if(cur&&!cur.dead&&cur!==best){var dc=hyp(cur.x-P.x,cur.y-P.y)-(cur.r||0);if(dc<RG&&dc<bd*1.25+30)best=cur}
  cur=best;return best};
 function wrapTP(){if(typeof SK=='undefined'||!SK.m3||SK.m3.__mw)return;var o=SK.m3;SK.m3=function(){var sx0=mx,sy0=my;if(joy.on){mx=W/2+joy.x*200;my=H/2+joy.y*200}try{return o.apply(this,arguments)}finally{mx=sx0;my=sy0}};SK.m3.__mw=1}
 wrapTP();setTimeout(wrapTP,500);
 function add(){var p=$('sndp');if(!p||$('maimck'))return;var h=[].slice.call(p.querySelectorAll('h5')).find(function(e){return e.textContent.indexOf('게임')>=0});
  var l=document.createElement('label');l.className='ck';l.innerHTML='<input type="checkbox" id="maimck"> 스킬 자동 조준 (가까운 몬스터)';
  var hl=$('hidelow');if(hl&&hl.closest('label'))hl.closest('label').after(l);else if(h)h.after(l);else p.appendChild(l);
  var c=l.querySelector('input');c.checked=ON;c.onchange=function(){ON=c.checked;try{localStorage.setItem('arpg_maim',ON?'1':'0')}catch(e){}}}
 add();setInterval(add,1500);
})();
