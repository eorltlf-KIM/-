
/* PCMAP: PC는 화면 왼쪽 위에 지도가 항상 보임 (누르면 크게, M키 그대로) */
(function(){if(IS_TOUCH)return;
 var mm=$('mm');var w=document.createElement('div');w.id='pmm';w.innerHTML='<div class="h"><span id="pmt"></span><button id="pmx" title="지도 접기/펴기">−</button></div><canvas id="pmc"></canvas><div class="f">내 주변 · 누르면 전체 지도 (M)</div>';mm.insertBefore(w,mm.firstChild);
 var hid=false;try{hid=localStorage.getItem('arpg_pmm')=='0'}catch(e){}
 function apply(){w.classList.toggle('min',hid);$('pmx').textContent=hid?'＋':'−';try{localStorage.setItem('arpg_pmm',hid?'0':'1')}catch(e){}}
 $('pmx').onclick=function(e){e.stopPropagation();hid=!hid;apply()};
 $('pmc').onclick=function(e){e.stopPropagation();if(window.fmTog)fmTog()};w.querySelector('.h').onclick=function(e){if(e.target.id!='pmx'&&window.fmTog)fmTog()};
 apply();
 /* 위 정보 바 높이에 맞춰 지도 위치 (겹치지 않게) */
 function pos(){try{if(document.body.classList.contains('mob'))return;if(IS_TOUCH)return;var t=$('top');if(!t)return;var r=t.getBoundingClientRect();if(!r.height)return;var b=Math.round(r.bottom+6);if(mm.__tp!==b){mm.__tp=b;mm.style.setProperty('top',b+'px','important')}var q=$('quest');if(q){var mb=Math.round(mm.getBoundingClientRect().bottom+10),qt=Math.max(b,mb);if(q.__tp!==qt){q.__tp=qt;q.style.setProperty('top',qt+'px','important')}}}catch(e){}}pos();setInterval(pos,200);addEventListener('resize',pos);$('pmx').addEventListener('click',function(){setTimeout(pos,0)});
 (function loop(){requestAnimationFrame(loop);if(hid||document.hidden||!window.renderMap)return;var t=$('pmt'),nm=P.zone=='town'?'🏘️ 마을':'📍 '+MAPS[P.map].n;if(t.textContent!==nm)t.textContent=nm;try{renderMap($('pmc'),200,160,true)}catch(e){}})();
 var st=document.createElement('style');st.textContent='body:not(.mob) #fmb{display:none!important}body:not(.mob) #mm{width:auto!important}#pmm{pointer-events:auto;width:204px;background:#120d0ae8;border:1.5px solid #8a6a3a;border-radius:9px;padding:4px;box-shadow:0 3px 10px #000b;text-align:left}'+
  '#pmm .h{display:flex;align-items:center;gap:6px;padding:0 2px 4px;cursor:pointer}#pmm .h span{flex:1;font-size:12px;color:#ffd98a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pmm #pmx{width:22px;height:20px;padding:0;border:1px solid #5a4a30;border-radius:5px;background:#1c1510;color:#d8c8a8;font-size:14px;line-height:16px;cursor:pointer}'+
  '#pmm canvas{display:block;position:static!important;width:200px;height:160px;border-radius:5px;cursor:zoom-in}#pmm .f{font-size:10.5px;color:#9a8a70;text-align:center;padding-top:3px}#pmm.min canvas,#pmm.min .f{display:none}#pmm.min{width:auto}#pmm.min .h{padding:0 2px}';document.head.appendChild(st);
})();
