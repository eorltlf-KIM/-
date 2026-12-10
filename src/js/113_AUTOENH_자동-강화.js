
/* AUTOENH: 자동 강화 */
(function(){
 window.AUTOE=null;var AET=0;
 function stop(msg,col){var A=AUTOE;AUTOE=null;if(A&&msg)toast('🔁 자동 강화 종료 — '+msg+' · '+A.n+'회 · '+A.g.toLocaleString()+'G 소모',col||'#ffcf6a');try{renderNpc()}catch(e){}}
 window.aeTg=function(d){var it=smItem();if(!it)return;var e=it.en||0;AET=Math.max(e+1,Math.min(15,(AET||e+1)+d));renderNpc()};
 window.aeGo=function(){if(AUTOE){stop('직접 중지','#c9b88a');return}var it=smItem();if(!it||it.scr)return;var e=it.en||0;if(e>=15)return;if(!AET||AET<=e)AET=Math.min(15,e+1);if(P.gold<enCost(it))return toast('골드 부족 ('+enCost(it).toLocaleString()+'G 필요)','#f66');AUTOE={it:it,tg:AET,n:0,g:0,st:e};renderNpc()};
 setInterval(function(){var A=AUTOE;if(!A||FBUSY)return;var it=smItem(),n=$('npc');
  if(!n||n.classList.contains('hid')||SMT!='enh'||!document.querySelector('#npc .fbtn')&&!document.querySelector('#npc .aebox')){AUTOE=null;return}
  if(it!==A.it){stop('장비 변경');return}var e=it.en||0;
  if(e>=A.tg){try{sfx('fbig')}catch(_){}stop('🎉 목표 +'+A.tg+' 달성!','#9f9');return}
  var c=enCost(it);if(P.gold<c){stop('골드 부족','#f88');return}
  A.n++;A.g+=c;doEnh()},120);
 var _rn=renderNpc;renderNpc=function(){var r=_rn.apply(this,arguments);try{deco()}catch(e){}return r};
 function deco(){if(SMT!='enh')return;var it=smItem();if(!it||it.scr)return;var e=it.en||0;if(e>=15&&!AUTOE)return;var b=document.querySelector('#npc .fbtn');if(!b||document.querySelector('#npc .aebox'))return;
  if(!AET||AET<=e)AET=Math.min(15,AUTOE?AUTOE.tg:e+1);var tg=AUTOE?AUTOE.tg:AET,A=AUTOE;
  var est=0,lv=e;for(var i=lv;i<tg;i++)est+=Math.round(Math.max(1,it.il)*20*Math.pow(1.45,i))/(ENR[i]/100);
  var h='<div class="aebox"><div class="aer"><span>자동 강화 목표</span><span class="aes"><button class="aeb" onclick="aeTg(-1)"'+(A?' disabled':'')+'>−</button><b>+'+tg+'</b><button class="aeb" onclick="aeTg(1)"'+(A?' disabled':'')+'>＋</button></span></div>'+
   (A?'<div class="aep">진행 중 · '+A.n+'회 시도 · <b style="color:#ffd94a">'+A.g.toLocaleString()+'G</b> 소모 · +'+A.st+' → 현재 +'+e+'</div>':'<div class="aep">예상 소모 약 <b style="color:#ffd94a">'+Math.round(est).toLocaleString()+'G</b>~ (운에 따라 달라져요)'+(tg>=7?'<br><span style="color:#f8a08a">+7부터 실패 시 1단계 하락</span>':'')+'</div>')+
   '<button class="nb aego'+(A?' on':'')+'" onclick="aeGo()">'+(A?'⏹ 자동 강화 중지':'🔁 자동 강화 시작')+'</button><div class="aen">목표 달성 · 골드 부족 · 장비 변경 · 창을 닫으면 멈춰요</div></div>';
  var after=b.nextElementSibling&&b.nextElementSibling.tagName=='DIV'&&/부족/.test(b.nextElementSibling.textContent)?b.nextElementSibling:b;after.insertAdjacentHTML('afterend',h);if(A){b.disabled=true;b.style.opacity=.5}}
 var st=document.createElement('style');st.textContent='.aebox{margin-top:10px;padding:10px 12px;border:1px solid #6a5232;border-radius:8px;background:#120d09;font-family:var(--uif)}.aer{display:flex;justify-content:space-between;align-items:center;font-size:14px;color:#e8d8b8}.aes{display:flex;align-items:center;gap:8px}.aes b{font-size:18px;color:#ffcf6a;min-width:40px;text-align:center}.aeb{width:30px;height:28px;border:1px solid #8a6a3a;background:#2a1e12;color:#ffd94a;border-radius:6px;font-size:16px;cursor:pointer;font-family:inherit}.aeb:disabled{opacity:.4;cursor:default}.aep{font-size:12.5px;color:#cbbb98;margin:7px 0 8px;line-height:1.5}.aego{width:100%;font-size:15px!important;padding:9px!important;background:linear-gradient(#3a2a52,#241834)!important;border-color:#9a7acc!important;color:#ead8ff!important}.aego.on{background:linear-gradient(#5a2222,#3a1414)!important;border-color:#d66!important;color:#ffd8d8!important;animation:aepl 1.2s ease-in-out infinite}@keyframes aepl{50%{box-shadow:0 0 12px #f66a}}.aen{font-size:11.5px;color:#8a7a60;text-align:center;margin-top:5px}';document.head.appendChild(st);
})();
