/* ===== 아이템 드랍 퍼짐 (이름표 겹침 방지) ===== */
(function(){
 function lw(l){ctx.save();ctx.font=(12*FZ)+'px Georgia,serif';var w=ctx.measureText(l.it.name).width+12;ctx.restore();return w}
 function rectAt(x,y,w){var X=sx(x,y),Y=sy(x,y)-24;return [X-w*.42,Y-8.5,w*.84,17]}
 function ov(a,b){return a[0]<b[0]+b[2]&&b[0]<a[0]+a[2]&&a[1]<b[1]+b[3]&&b[1]<a[1]+a[3]}
 function place(){var nw=[];for(var i=0;i<loot.length;i++){var l=loot[i];if(l.k=='i'&&!l._pl)nw.push(l)}if(!nw.length)return;
  var cx=0,cy=0;nw.forEach(function(l){cx+=l.x;cy+=l.y});cx/=nw.length;cy/=nw.length;
  nw.sort(function(a,b){return b.it.rar-a.it.rar});
  var placed=[];for(var i=0;i<loot.length;i++){var l=loot[i];if(l.k=='i'&&l._pl){var tx=l._sp?l._sp.x1:l.x,ty=l._sp?l._sp.y1:l.y;placed.push(rectAt(tx,ty,l._w||lw(l)))}}
  nw.forEach(function(l,n){l._pl=1;l._w=lw(l);var best=null;
   if(nw.length==1&&!placed.some(function(r){return ov(r,rectAt(l.x,l.y,l._w))})){placed.push(rectAt(l.x,l.y,l._w));return}
   for(var ring=0;ring<14&&!best;ring++){var R=ring*22,steps=ring?Math.max(6,Math.round(R*2*Math.PI/38)):1,a0=n*.7;
    for(var k=0;k<steps;k++){var an=a0+k/steps*6.283+(Math.random()-.5)*.5,dX=Math.cos(an)*R*1.6+(Math.random()-.5)*14,dY=Math.sin(an)*R*.9+(Math.random()-.5)*8;
     var x=cx+(dX/IX+dY/IY)/2,y=cy+(dY/IY-dX/IX)/2;if(typeof walk=='function'&&P.zone=='field'&&!walk(x,y,10))continue;
     var r=rectAt(x,y,l._w),ok=true;for(var q=0;q<placed.length;q++)if(ov(r,placed[q])){ok=false;break}
     if(ok){best=[x,y,r];break}}}
   if(!best)best=[l.x,l.y,rectAt(l.x,l.y,l._w)];placed.push(best[2]);
   l._sp={x0:cx,y0:cy,x1:best[0],y1:best[1],t:0,d:.32+n*.03};l.x=cx;l.y=cy})}
 function anim(dt){for(var i=0;i<loot.length;i++){var l=loot[i],a=l._sp;if(!a||a.t>=a.d)continue;a.t=Math.min(a.d,a.t+dt);var k=a.t/a.d,e=1-Math.pow(1-k,3);l.x=a.x0+(a.x1-a.x0)*e;l.y=a.y0+(a.y1-a.y0)*e}}
 var _st=stUpd;stUpd=function(dt){_st.apply(this,arguments);try{place();anim(dt)}catch(_){}};
})();
