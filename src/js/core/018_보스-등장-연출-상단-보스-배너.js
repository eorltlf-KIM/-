/* ===== 보스 등장 연출 + 상단 보스 배너 ===== */
(function(){
 var st=document.createElement('style');
 st.textContent='#bossbar{top:34px;width:min(460px,60vw);text-align:left;text-shadow:none}#bossbar .bbx{display:flex;align-items:center;gap:10px;padding:8px 12px;background:#0c080ee8;border:1.5px solid #7a2a2a;border-radius:6px;box-shadow:0 2px 14px #000a}#bossbar .bbi{flex:none;width:34px;height:34px}#bossbar .bbm{flex:1;min-width:0}#bossbar .bbt{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:5px}#bossn{font-size:14.5px;color:#f4e4b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#bbl{font-style:normal;font-size:12px;color:#c9a13a;flex:none}#bossbar .bf{height:10px;border:1px solid #3a1a1a;background:#2a1010;margin:0;border-radius:2px;position:relative;overflow:hidden}#bossf{background:linear-gradient(#e0483a,#a02620)}#bossbar .bf:after{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:#ff9a8a;opacity:.35}';
 document.head.appendChild(st);
 var bb=$('bossbar');if(bb)bb.innerHTML='<div class="bbx"><svg class="bbi" viewBox="0 0 34 34"><circle cx="17" cy="17" r="15" fill="#2a0e0e" stroke="#c9a13a" stroke-width="1.6"/><ellipse cx="17" cy="15" rx="7" ry="7.5" fill="#e8d8b8"/><circle cx="14.5" cy="15" r="2" fill="#2a0e0e"/><circle cx="19.5" cy="15" r="2" fill="#2a0e0e"/><rect x="14" y="21" width="6" height="4" rx="1" fill="#e8d8b8"/><path d="M15.5 21v4M18.5 21v4" stroke="#2a0e0e" stroke-width=".8"/></svg><div class="bbm"><div class="bbt"><b id="bossn"></b><em id="bbl"></em></div><div class="bf"><i id="bossf"></i></div></div></div>';
 var _mini=mini;mini=function(){_mini.apply(this,arguments);var b=D&&mon.find(function(m){return m.boss&&!m.dead&&m.ag});if(b){var e=$('bbl');if(e)e.textContent='Lv.'+b.l;var n=$('bossn');if(n)n.textContent=b.name.replace(/^\[[^\]]*\] /,'')}};

})();

