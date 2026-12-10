/* ===== 룬 합성 v2: 같은 등급 아무 룬 3개 → 20% 무작위 상위 룬 ===== */
(function(){
 window.FS=[];
 window.fsRes=function(id,g){return FS.filter(function(q){return q.id==id&&q.g==g}).length};
 window.fuseHTML=function(){var g=FS[0]&&FS[0].g,h='<h5>룬 합성 <small>같은 등급 아무 룬 3개 · 성공 20%</small></h5><div style="display:flex;align-items:center;gap:8px">';
  for(var i=0;i<3;i++){var q=FS[i];h+='<span class="rso'+(q?' on':'')+'" data-fs="'+i+'" style="width:40px;height:40px;'+(q?'border-color:'+RGC[q.g]+';box-shadow:0 0 8px '+RGC[q.g]+'66':'')+'" title="'+(q?'클릭: 빼기':'룬을 우클릭해서 넣기')+'">'+(q?runeSvg(q.id,q.g).replace('class="rsv"','class="rsv" style="width:36px;height:36px"'):'')+'</span>'}
  h+='<span style="color:#ffd36a;font-size:16px">→</span><span class="rso" style="width:40px;height:40px;border-color:'+(g?RGC[Math.min(3,g+1)]:'#5a4a6a')+'"><b style="color:'+(g?RGC[Math.min(3,g+1)]:'#776')+';font-size:15px">?</b></span>';
  h+='<button class="pbtn" data-act="fsauto" style="padding:9px 8px;white-space:nowrap">자동</button><button class="pbtn" data-act="fsgo" style="flex:1;padding:9px 0;white-space:nowrap" '+(FS.length==3&&g<3?'':'disabled')+'>합성</button></div>';
  h+='<div style="font-size:11px;color:#8a7a60;margin-top:5px">성공하면 한 단계 위 등급의 <b>무작위 룬</b> 1개 · 실패하면 넣은 룬 중 무작위 1개만 돌아와요</div>';return h};
 function add(id,g){if(g>=3)return toast('전설 룬은 더 이상 합성할 수 없어요','#fc6');if(FS.length>=3)return toast('합성 칸이 가득 찼어요','#fc6');if(FS.length&&FS[0].g!=g)return toast('같은 등급의 룬만 함께 합성할 수 있어요','#fc6');if(rCnt(id,g)-fsRes(id,g)<1)return toast('남은 룬이 없어요','#fc6');FS.push({id:id,g:g});try{sfx('tick')}catch(_){}renderGacha()}
 document.addEventListener('click',function(e){var t=e.target;if(!t.closest||!t.closest('#rtab'))return;var a=t.closest('[data-act]');
  if(a&&a.dataset.act=='fsadd'){var S_=window.__rsel&&__rsel();if(S_)add(S_.id,S_.g);e.stopPropagation();return}
  if(a&&a.dataset.act=='fsgo'){go();e.stopPropagation();return}
  var f=t.closest('[data-fs]');if(f&&FS[+f.dataset.fs]){FS.splice(+f.dataset.fs,1);renderGacha();e.stopPropagation()}},true);
 /* 탭 다시 열 때 비우기 */
 var _tg=tog;tog=function(id){var r=_tg.apply(this,arguments);if($('inv').classList.contains('hid'))FS.length=0;return r};
 function avail(id,g){return rCnt(id,g)-fsRes(id,g)}
 function auto(){var g=FS.length?FS[0].g:0;if(!g){for(var gg=1;gg<=2&&!g;gg++){var t=0;RUNES.forEach(function(r){t+=rCnt(r.id,gg)});if(t>=3)g=gg}}if(!g)return toast('같은 등급 룬이 3개 이상 있어야 해요','#fc6');
  var L=RUNES.map(function(r){return {id:r.id,n:avail(r.id,g)}}).filter(function(x){return x.n>0}).sort(function(a,b){return b.n-a.n});
  while(FS.length<3&&L.length){var x=L[0];FS.push({id:x.id,g:g});x.n--;if(x.n<=0)L.shift();L.sort(function(a,b){return b.n-a.n})}
  if(FS.length<3)toast('이 등급 룬이 부족해요','#fc6');try{sfx('tick')}catch(_){}renderGacha()}
 document.addEventListener('contextmenu',function(e){var c=e.target.closest&&e.target.closest('#rbag .rc');if(!c)return;e.preventDefault();if(c.dataset.id)add(c.dataset.id,+c.dataset.g)});
 document.addEventListener('click',function(e){var t=e.target;if(!t.closest||!t.closest('#rtab'))return;
  var c=t.closest('#rbag .rc');if(c&&c.dataset.id&&e.shiftKey){var id=c.dataset.id,g=+c.dataset.g,n=0;while(FS.length<3&&avail(id,g)>0&&(!FS.length||FS[0].g==g)&&g<3){FS.push({id:id,g:g});n++}if(!n)add(id,g);else{try{sfx('tick')}catch(_){}renderGacha()}e.stopPropagation();return}
  var f;if(f=t.closest('[data-rfg]')){RF.g=+f.dataset.rfg;renderGacha();e.stopPropagation();return}if(f=t.closest('[data-rfk]')){RF.k=RF.k==f.dataset.rfk?'all':f.dataset.rfk;renderGacha();e.stopPropagation();return}if(f=t.closest('[data-rfs]')){RF.so=RF.so=='g'?'n':'g';renderGacha();e.stopPropagation();return}
  var a=t.closest('[data-act="fsauto"]');if(a){auto();e.stopPropagation()}},true);
 var BUSY=0;window.FUSE_P=.2;
 function go(){if(BUSY||FS.length<3)return;var g=FS[0].g;for(var i=0;i<3;i++)if(rCnt(FS[i].id,g)<fsRes(FS[i].id,g)){FS.length=0;renderGacha();return toast('합성 칸의 룬이 부족해서 비웠어요','#fc6')}
  var ins=FS.slice();FS.length=0;ins.forEach(function(q){P.runes[q.id][g-1]--});var ok=Math.random()<FUSE_P,out;
  if(ok){out={id:pick(RUNES).id,g:g+1}}else{out=pick(ins)}addRune(out.id,out.g);if(window.__runeNew)__runeNew[out.id+out.g]=1;try{saveGame()}catch(_){}BUSY=1;
  var c=RGC[g],c2=RGC[out.g],r=RBY[out.id],d=document.createElement('div');d.id='fuse';
  d.innerHTML='<div class="bx"><div class="core"></div>'+ins.map(function(q,i){return '<div class="r">'+runeSvg(q.id,q.g)+'</div>'}).join('')+'<div class="res"></div><div class="k">클릭하면 닫혀요</div></div>';document.body.appendChild(d);
  var rs=d.querySelectorAll('.r'),core=d.querySelector('.core'),res=d.querySelector('.res');var P0=[[-90,40],[0,-70],[90,40]];
  rs.forEach(function(e,i){e.style.transform='translate('+P0[i][0]+'px,'+P0[i][1]+'px)'});
  try{tn(330,.25,'sine',.04);tn(392,.25,'sine',.04,{at:.25});tn(494,.3,'sine',.04,{at:.5})}catch(_){}
  setTimeout(function(){rs.forEach(function(e){e.style.transform='translate(0,0) scale(.6)';e.style.filter='drop-shadow(0 0 10px '+c+')'})},350);
  setTimeout(function(){rs.forEach(function(e){e.style.opacity='0'});core.style.cssText+='width:70px;height:70px;margin:-35px;background:radial-gradient(rgba(255,255,255,.55),'+c+' 40%,transparent 70%);box-shadow:0 0 18px '+c;d.querySelector('.bx').style.animation='fshk .25s 3'},1050);
  setTimeout(function(){core.style.opacity='0';
   if(ok){res.innerHTML='<div class="ic" style="filter:drop-shadow(0 0 18px '+c2+')">'+runeSvg(out.id,out.g)+'</div><div class="t" style="color:'+c2+'">합성 성공!</div><div class="s"><b style="color:'+c2+'">'+r.n+'</b> '+RGN[out.g]+' 등급<br>'+r.d(GM[out.g])+'</div>';
    try{tn(523,.4,'sine',.05);tn(659,.5,'sine',.045,{at:.1});tn(784,.6,'sine',.04,{at:.2});tn(1046,.8,'sine',.035,{at:.32})}catch(_){}}
   else{res.innerHTML='<div class="ic" style="opacity:.8;filter:grayscale(.3) drop-shadow(0 0 6px '+c+')">'+runeSvg(out.id,out.g)+'</div><div class="t" style="color:#c9a090">합성 실패…</div><div class="s">룬 2개가 부서지고 <b style="color:'+c+'">'+r.n+' '+RGN[g]+'</b> 1개만 돌아왔어요</div>';
    try{tn(220,.35,'sawtooth',.03,{to:110});tn(147,.5,'sine',.04,{at:.15})}catch(_){}}
   res.classList.add('on');BUSY=2;renderGacha()},1650);
  d.addEventListener('click',function(){if(BUSY!==2)return;d.remove();BUSY=0;renderGacha()})}
})();

