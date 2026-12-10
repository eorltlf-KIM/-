/* ===== 스킬 단축키 1·2·3 + 드래그 장착 ===== */
(function(){
 var st=document.createElement('style');st.textContent='#hkb{display:flex;gap:6px;align-items:flex-end;margin-right:8px}#hkb .hks{position:relative;width:58px;height:58px;border:2px solid #6a5030;border-radius:6px;background:#140e0ae6;box-sizing:border-box;display:flex;align-items:center;justify-content:center;pointer-events:auto;cursor:grab;touch-action:none;overflow:hidden}#hkb .hks.on{border-color:#c9a13a}#hkb .hks.emp{border-style:dashed;border-color:#4a3a28;cursor:default}#hkb .hks>b{position:absolute;left:4px;top:1px;font:bold 13px Georgia,serif;color:#ffd94a;z-index:2;text-shadow:0 0 3px #000}#hkb .hks .em{color:#6a5a44;font-size:10px;text-align:center;line-height:1.25}#hkb .hks u{position:absolute;left:0;right:0;bottom:0;background:#000a;height:0;pointer-events:none}#hkb .hks .cdt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:bold 15px sans-serif;color:#fff;text-shadow:0 0 4px #000;pointer-events:none}#hkb .hks.lock svg{filter:grayscale(1);opacity:.4}.hkdrop{box-shadow:0 0 0 2px #ffd94a,0 0 14px #ffd94a!important}#hkg{position:fixed;z-index:200;pointer-events:none;filter:drop-shadow(0 0 10px #ffd94a);opacity:.92;transform:translate(-50%,-50%)}#tree .node.dg .ni{cursor:grab}#tree .node.dg .ni:hover{filter:brightness(1.25)}@media (pointer:coarse){#hkb{display:none}}';document.head.appendChild(st);
 function nSlots(){return 3+(TREE.j?TREE.j.nodes.length:0)}
 function valid(i){return i!=null&&i>=0&&(i<nSlots()||i==5||i==6||i==7||i==8)&&SN(i)}
 if(!Array.isArray(P.hk))P.hk=[null,null,null];
 function fix(){if(!Array.isArray(P.hk))P.hk=[null,null,null];while(P.hk.length<3)P.hk.push(null);P.hk.length=3;for(var k=0;k<3;k++)if(!valid(P.hk[k]))P.hk[k]=null;
  if(!P._hkInit){P._hkInit=1;if(P.hk.every(function(x){return x==null})){var c=[];for(var i=0;i<nSlots();i++)if(i!==P.slot&&sk(SN(i).id))c.push(i);for(var k2=0;k2<3&&k2<c.length;k2++)P.hk[k2]=c[k2]}}}
 window.hkUse=function(k){fix();var i=P.hk[k];if(i==null)return toast('스킬 트리(T)에서 스킬을 '+(k+1)+'번 칸으로 끌어다 놓거나, 아이콘을 더블클릭해 장착하세요','#fc6');useSkill(i)};
 function slotHTML(k){var i=P.hk[k];if(i==null)return'<div class="hks emp" data-k="'+k+'"><b>'+(k+1)+'</b><span class="em">끌어서<br>장착</span></div>';var n=SN(i),r=sk(n.id);return'<div class="hks on'+(r?'':' lock')+'" data-k="'+k+'" title="'+n.n+' · MP '+mpC(n)+' · '+(k+1)+'번 키"><b>'+(k+1)+'</b>'+skIcon(n.id,i>=3&&i!=5&&i!=6&&i!=7&&i!=8?'j':S.wt,42)+'<u></u><span class="cdt"></span></div>'}
 function draw(){fix();var L=$('hL');if(!L)return;var b=$('hkb');if(!b){b=document.createElement('div');b.id='hkb'}if(b.parentElement!==L||L.firstChild!==b)L.insertBefore(b,L.firstChild);b.innerHTML=slotHTML(0)+slotHTML(1)+slotHTML(2);document.querySelectorAll('#chips .chip').forEach(function(c,k){var i=P.hk[k];c.innerHTML=i==null?(k+1)+'':'<span style="position:relative;display:inline-block">'+skIcon(SN(i).id,i>=3&&i!=5&&i!=6&&i!=7&&i!=8?'j':S.wt,30)+'<b style="position:absolute;left:-2px;top:-4px;font-size:11px;color:#ffd94a;text-shadow:0 0 3px #000">'+(k+1)+'</b></span>'})}
 var _bb=buildBar;buildBar=function(){var r=_bb.apply(this,arguments);draw();return r};
 setInterval(function(){var b=$('hkb');if(!b)return;b.querySelectorAll('.hks.on').forEach(function(el){var i=P.hk[+el.dataset.k];if(i==null)return;var n=SN(i),cd=P.cd[i]||0,mx_=cdOf(n)||1,u=el.querySelector('u'),t=el.querySelector('.cdt');if(u)u.style.height=cd>0?Math.min(100,cd/mx_*100)+'%':'0';if(t)t.textContent=cd>0?(cd>=1?Math.ceil(cd):cd.toFixed(1)):''})},100);
 /* 드래그 */
 var D=null;
 function treeIdx(node){var c=node.dataset.c,i=+node.dataset.i;if(c==S.wt&&i<3)return i;if(c==S.wt&&i==3)return 5;if(c==S.wt&&i==4)return 6;if(c==S.wt&&i==5)return 7;if(c==S.wt&&i==6)return 8;if(c=='j')return 3+i;return null}
 function mark(){if(!$('tree'))return;$('tree').querySelectorAll('.node').forEach(function(nd){var i=treeIdx(nd);nd.classList.toggle('dg',i!=null&&!!sk(SN(i).id))})}
 var _rt=renderTree;renderTree=function(){var r=_rt.apply(this,arguments);mark();return r};
 function start(e,src){D={src:src,x0:e.clientX,y0:e.clientY,on:0,g:null,tg:null}}
 document.addEventListener('pointerdown',function(e){if(e.button>0)return;var t=e.target;var nd=t.closest&&t.closest('#tree .node.dg .ni');if(nd){var i=treeIdx(nd.closest('.node'));if(i!=null){start(e,{i:i});e.preventDefault()}return}var hs=t.closest&&t.closest('#hkb .hks.on');if(hs){start(e,{i:P.hk[+hs.dataset.k],k:+hs.dataset.k});e.preventDefault()}},true);
 function target(x,y){var el=document.elementFromPoint(x,y);if(!el)return null;var h=el.closest('#hkb .hks');if(h)return{k:+h.dataset.k,el:h};var bg=el.closest('#hL .sk.big');if(bg)return{big:1,el:bg};var ch=el.closest('#chips .chip');if(ch){var all=[].slice.call(document.querySelectorAll('#chips .chip'));return{k:all.indexOf(ch),el:ch}}return null}
 document.addEventListener('pointermove',function(e){if(!D)return;if(!D.on){if(Math.hypot(e.clientX-D.x0,e.clientY-D.y0)<6)return;D.on=1;document.body.classList.add('hkdrag');var g=document.createElement('div');g.id='hkg';g.innerHTML=skIcon(SN(D.src.i).id,D.src.i>=3&&D.src.i!=5&&D.src.i!=6&&D.src.i!=7&&D.src.i!=8?'j':S.wt,48);document.body.appendChild(g);D.g=g}
  D.g.style.left=e.clientX+'px';D.g.style.top=e.clientY+'px';D.g.style.visibility='hidden';var tg=target(e.clientX,e.clientY);D.g.style.visibility='';if(D.tg&&D.tg.el)D.tg.el.classList.remove('hkdrop');D.tg=tg;if(tg)tg.el.classList.add('hkdrop')},true);
 function end(e){if(!D)return;document.body.classList.remove('hkdrag');var d=D;D=null;if(d.g)d.g.remove();if(d.tg&&d.tg.el)d.tg.el.classList.remove('hkdrop');if(!d.on)return;var i=d.src.i,tg=d.tg;
  if(tg&&tg.k!=null){var prev=P.hk[tg.k];for(var k=0;k<3;k++)if(P.hk[k]===i)P.hk[k]=null;if(d.src.k!=null&&d.src.k!==tg.k)P.hk[d.src.k]=prev;P.hk[tg.k]=i;sfx('skEq');toast(SN(i).n+' → '+(tg.k+1)+'번 칸','#ffd94a')}
  else if(tg&&tg.big){P.slot=i;sfx('skEq');toast(SN(i).n+' → 큰 칸 (왼클릭)','#ffd94a')}
  else if(d.src.k!=null){P.hk[d.src.k]=null;sfx('uneq')}
  buildBar();if(!$('tree').classList.contains('hid'))renderTree();try{saveGame()}catch(_){}}
 document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',function(){document.body.classList.remove('hkdrag');if(D){if(D.g)D.g.remove();if(D.tg&&D.tg.el)D.tg.el.classList.remove('hkdrop');D=null}},true);
 /* 더블클릭 장착: 스킬 아이콘 더블클릭 → 비어 있는 1~3번 칸에 자동 장착 (한 번 클릭 = 기존처럼 랭크업, 더블클릭 때는 랭크업 안 함) */
 var dbT=null,pass=0;
 function quickEq(nd){var i=treeIdx(nd);if(i==null||!sk(SN(i).id))return;fix();
  var have=P.hk.indexOf(i);if(have>=0){toast(SN(i).n+' — 이미 '+(have+1)+'번 칸에 있어요','#cdbf9f');return}
  var k=P.hk.indexOf(null);if(k<0){try{sfx('err')}catch(_){}toast('빈 칸이 없어요 — 끌어다 놓으면 바꿔 넣을 수 있어요','#fc6');return}
  P.hk[k]=i;try{sfx('skEq')}catch(_){}toast(SN(i).n+' → '+(k+1)+'번 칸','#ffd94a');buildBar();
  var el=document.querySelector('#hkb .hks[data-k="'+k+'"]');if(el){el.classList.add('hkdrop');setTimeout(function(){el.classList.remove('hkdrop')},450)}
  if(!$('tree').classList.contains('hid'))renderTree();try{saveGame()}catch(_){}}
 document.addEventListener('click',function(e){if(pass||IS_TOUCH)return;var ni=e.target.closest&&e.target.closest('#tree .node.dg .ni');if(!ni)return;var nd=ni.closest('.node');
  e.stopImmediatePropagation();e.preventDefault();
  if(e.detail>=2){clearTimeout(dbT);dbT=null;quickEq(nd);return}
  clearTimeout(dbT);var tg=e.target;dbT=setTimeout(function(){dbT=null;if(!document.body.contains(tg))return;pass=1;try{tg.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1}))}finally{pass=0}},260)},true);
 setTimeout(function(){fix();buildBar()},400);
})();

