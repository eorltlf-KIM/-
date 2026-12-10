/* ===== 하단 HUD 재배치: 1번 스킬은 체력 왼쪽, E는 마나 오른쪽 ===== */
(function(){
 var st=document.createElement('style');
 st.textContent='#hL,#hR{display:flex;align-items:flex-end;pointer-events:none}#hL .sk.big,#hR .sk{pointer-events:auto}'
 +'#hL .spk{position:absolute;right:4px;top:3px;z-index:1;display:flex;align-items:center;gap:3px;font:bold 9.5px/1 Arial,sans-serif;color:#2a1a08;background:linear-gradient(#f0d890,#c9a13a);border-radius:3px;padding:2px 4px;box-shadow:0 1px 0 #6a4a1a}@media (pointer:coarse){#hL .spk{display:none}}'
 +'#hR #esl{width:96px;height:86px;border-color:#9a7acb;padding-top:4px}#hR #esl>b{font-size:14px!important;left:5px!important;top:2px!important}#hR #esi{height:48px!important;margin-top:4px!important;display:flex;align-items:center;justify-content:center}#hR #esi svg{width:44px;height:44px}#hR #est{font-size:11px!important;margin-top:2px!important}';
 document.head.appendChild(st);
 var hud=$('hud'),hp=hud&&hud.querySelector('.flask.hp'),mp=hud&&hud.querySelector('.flask.mp');if(!hud||!hp||!mp)return;
 var L=document.createElement('div');L.id='hL';hud.insertBefore(L,hp);var Rr=document.createElement('div');Rr.id='hR';mp.after(Rr);
 function place(){var big=$('bar').querySelector('.sk.big');if(big){L.innerHTML='';if(!big.querySelector('.spk')){var k=document.createElement('i');k.className='spk';k.title='좌클릭';k.innerHTML='<svg viewBox="0 0 12 16" width="8" height="11" style="display:block"><rect x=".8" y=".8" width="10.4" height="14.4" rx="5.2" fill="#2a1a08" stroke="#2a1a08" stroke-width="1.2"/><path d="M6 .8 V6.6 M.8 6.6 H11.2" stroke="#2a1a08" stroke-width="1"/><path d="M6 1.2 V6.2 H1.2 V6 A4.8 4.8 0 0 1 6 1.2 Z" fill="#f6f0dc"/></svg>';big.appendChild(k)}L.appendChild(big)}var e=$('esl');if(e&&e.parentElement!==Rr){Rr.innerHTML='';Rr.appendChild(e)}}
 var _bb=buildBar;buildBar=function(){var r=_bb.apply(this,arguments);place();try{eHudId=-1;eHud(1)}catch(_){}return r};
 place();
})();
/* paper doll + equipped badge + compare arrows */
(function(){
 var st=document.createElement('style');
 st.textContent='#inv .eq.doll{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:10px 12px;margin:0 0 12px;background:radial-gradient(ellipse at 50% 58%,#2a1e30 0%,#140e0c 72%);border:1px solid #3a2a18;border-radius:8px}'+
 '#inv .doll .dc{display:flex;flex-direction:column;gap:12px}#inv .doll canvas{position:static;display:block;inset:auto;z-index:auto;pointer-events:none;flex:1;min-width:0;max-width:180px;aspect-ratio:9/10;height:auto}'+
 '#inv .eq .cell .eqE{position:absolute;right:2px;top:2px;font:bold 10px/1 Arial,sans-serif;font-style:normal;color:#1a1208;background:#ffd94a;border-radius:3px;padding:2px 3px;z-index:2;pointer-events:none}'+
 '#inv .grid .cell .cmpA{position:absolute;right:3px;bottom:2px;font:bold 11px/1 Arial,sans-serif;font-style:normal;z-index:2;text-shadow:0 0 3px #000;pointer-events:none}';
 st.textContent+='.cmpA{display:none!important}';document.head.appendChild(st);
 var dc=null;
 function better(a,b){if(a.rar!=b.rar)return a.rar>b.rar?1:-1;var x=a.il||0,y=b.il||0;return x>y?1:x<y?-1:0}
 var _r=renderInv;renderInv=function(){_r.apply(this,arguments);
  var eq=document.querySelector('#inv .eq');if(!eq)return;var cells={};eq.querySelectorAll('.cell').forEach(function(c){cells[c.dataset.i]=c});
  eq.classList.add('doll');eq.innerHTML='';
  var L=document.createElement('div'),Rr=document.createElement('div');L.className=Rr.className='dc';
  dc=document.createElement('canvas');dc.width=360;dc.height=400;
  ['cloak','armor','weapon'].forEach(function(k){cells[k]&&L.appendChild(cells[k])});
  ['amulet','ring','boots'].forEach(function(k){cells[k]&&Rr.appendChild(cells[k])});
  eq.appendChild(L);eq.appendChild(dc);eq.appendChild(Rr);
  for(var k in cells){var it=P.eq[k],c=cells[k];if(!it)continue;c.style.position='relative';c.style.boxShadow='0 0 0 1px '+RAR[it.rar].c+',0 0 10px '+RAR[it.rar].c+'66';var b=document.createElement('i');b.className='eqE';b.textContent='E';c.appendChild(b)}
  document.querySelectorAll('#inv .grid .cell').forEach(function(c){if(c.dataset.s!='inv')return;var it=P.inv[+c.dataset.i];if(!it||it.scr||!it.slot)return;var cur=P.eq[it.slot],v=cur?better(it,cur):1;if(!v)return;var a=document.createElement('i');a.className='cmpA';a.textContent=v>0?'▲':'▼';a.style.color=v>0?'#7fd17f':'#ff7a6a';c.style.position='relative';c.appendChild(a)});
  };
 var TG=[];function drawDoll(){
  var w=360,h=400;if(cv.width<w||cv.height<h)return;
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);ctx.translate(w/2,h*.84);ctx.scale(P.job?2.9:3.4,P.job?2.9:3.4);ctx.globalAlpha=1;
  try{var wa=-1.05,my=typeof myOf=='function'?myOf():{};
   if(P.job&&typeof drawJobMage=='function')drawJobMage(0,0,1,P.job,{wa:wa,noCircle:1,my:my});
   else fig(0,0,1,{k:'mage',my:my,d:1,col:'#3a3056',eye:'#222',skin:'#c9a07a',helm:'#7d828f',leg:'#2a2a32',wt:S.wt,wa:wa})}catch(e){}
  ctx.restore();TG.forEach(function(t){var q=t.getContext('2d');q.clearRect(0,0,w,h);q.drawImage(cv,0,0,w,h,0,0,w,h)})}
 var _dw=draw,dfc=0;draw=function(){if((dfc++&1)==0){TG=[];if(dc&&dc.isConnected&&dc.offsetParent)TG.push(dc);document.querySelectorAll('#npc canvas.dollcv').forEach(function(c){if(c.offsetParent)TG.push(c)});if(TG.length)try{drawDoll()}catch(e){}}return _dw.apply(this,arguments)};
})();


