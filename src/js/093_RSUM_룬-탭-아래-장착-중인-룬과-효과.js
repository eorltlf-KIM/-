
/* RSUM: 룬 탭 아래 — 장착 중인 룬과 효과 한눈에 */
(function(){
 var SLN2={weapon:'무기',armor:'갑옷',amulet:'목걸이',ring:'반지',boots:'신발',cloak:'망토',helm:'투구',gloves:'장갑'};
 function html(){var L=[];for(var sl in P.eq){var it=P.eq[sl];if(!it||!it.rn)continue;it.rn.forEach(function(q){if(q&&RBY[q.id])L.push({q:q,it:it,sl:sl})})}
  var h='<div id="rsum"><h5>장착 중인 룬 효과 <small>'+L.length+'개</small></h5>';
  if(!L.length)return h+'<div class="rsE">장착한 룬이 없어요. 소켓이 있는 전설·신화 장비에 룬을 꽂으면 여기에 효과가 모여 보여요.</div></div>';
  L.sort(function(a,b){var ra=RBY[a.q.id],rb=RBY[b.q.id];return (ra.st?0:1)-(rb.st?0:1)||b.q.g-a.q.g});
  L.forEach(function(o){var R=RBY[o.q.id],g=o.q.g,c=RGC[g];h+='<div class="rsR" style="border-left-color:'+c+'"><span class="rsI">'+runeSvg(o.q.id,g)+'</span><div class="rsT"><div class="rsN"><b style="color:'+c+'">'+R.n+'</b><i>'+RGN[g]+'</i><em>'+(SLN2[o.sl]||o.sl)+'</em></div><div class="rsD">'+R.d(GM[g])+'</div></div></div>'});
  return h+'</div>'}
 function put(){var t=$('rtab');if(!t)return;var o=$('rsum');var nh=html();if(o){if(o.__h!==nh){o.outerHTML=nh;$('rsum').__h=nh}}else{t.insertAdjacentHTML('beforeend',nh);$('rsum').__h=nh}}
 var _ri=renderInv;renderInv=function(){var r=_ri.apply(this,arguments);try{put()}catch(e){}return r};
 setInterval(function(){if($('rtab')&&!$('inv').classList.contains('hid'))try{put()}catch(e){}},600);
 var st=document.createElement('style');st.textContent='#rsum{margin-top:12px;padding-top:4px;border-top:1px solid #3a2e20}#rsum .rsE{font-size:12.5px;color:#b8a888;line-height:1.5;padding:6px 2px}'+
  '#rsum .rsR{display:flex;align-items:center;gap:9px;padding:6px 8px;margin:5px 0;background:#15100c;border:1px solid #3a2e20;border-left-width:3px;border-radius:6px}#rsum .rsI{width:30px;height:30px;flex:none;display:block}#rsum .rsI svg{width:30px;height:30px;display:block}'+
  '#rsum .rsT{flex:1;min-width:0}#rsum .rsN{display:flex;align-items:baseline;gap:6px;font-size:13.5px}#rsum .rsN i{font-style:normal;font-size:11px;color:#b8a888}#rsum .rsN em{margin-left:auto;font-style:normal;font-size:11px;color:#9a8a70;border:1px solid #4a3a26;border-radius:4px;padding:0 5px}#rsum .rsD{font-size:13px;color:#f0e4c8;margin-top:1px}';document.head.appendChild(st);
})();
