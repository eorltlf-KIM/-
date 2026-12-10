
/* ROADWALK: 마을 돌길 4갈래를 따라 성벽 문 앞까지 이동 가능 · 막히면 머리 위 말풍선 */
(function(){
 var PR=430,HW=62,LEN=1390,bub={t:0,m:''},last=0;
 function cand(x,y){var dx=x-TC,dy=y-TC,c=[];var d=hyp(dx,dy)||1;c.push(d<=PR?[x,y]:[TC+dx/d*PR,TC+dy/d*PR]);
  c.push([TC+Math.max(-LEN,Math.min(LEN,dx)),TC+Math.max(-HW,Math.min(HW,dy))]);c.push([TC+Math.max(-HW,Math.min(HW,dx)),TC+Math.max(-LEN,Math.min(LEN,dy))]);
  var b=null,bd=1e9;c.forEach(function(q){var e=hyp(q[0]-x,q[1]-y);if(e<bd){bd=e;b=q}});return [b,bd]}
 var push=0,lastC=0;window.townClamp=function(){var r=cand(P.x,P.y),n=performance.now();if(r[1]>.01){P.x=r[0][0];P.y=r[0][1];if(r[1]>.3){if(n-lastC>350)push=0;push+=n-lastC<350?n-lastC:0;lastC=n;if(push>900)say()}}};
 function say(){var n=performance.now();if(n-last<5000)return;push=0;last=n;window.__bubN=(window.__bubN||0)+1;bub.t=n+2200;bub.m=window.SUNUP?'길 너머는 아직 갈 수 없어..':'지금은 어두워서 갈 수가 없어..'}
 window.townSay=function(m){bub.t=performance.now()+2200;bub.m=m};
 var _dr=draw;draw=function(){var r=_dr.apply(this,arguments);try{var n=performance.now();if(bub.t>n&&P.zone=='town'){var a=Math.min(1,(bub.t-n)/300,(2200-(bub.t-n))/150+.0001);ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);ctx.globalAlpha=Math.max(0,Math.min(1,a));
   var X=sx(P.x,P.y),Y=sy(P.x,P.y)-96-(P.tomb&&P.tomb.sun?14:0);ctx.font='bold '+(12.5*FZ)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';var w=ctx.measureText(bub.m).width+22,h=24*FZ;
   ctx.fillStyle='rgba(18,13,10,.92)';ctx.strokeStyle='#8a7a5a';ctx.lineWidth=1.5;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(X-w/2,Y-h/2,w,h,8);else ctx.rect(X-w/2,Y-h/2,w,h);ctx.fill();ctx.stroke();
   ctx.beginPath();ctx.moveTo(X-6,Y+h/2-.5);ctx.lineTo(X,Y+h/2+7);ctx.lineTo(X+6,Y+h/2-.5);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(X-6,Y+h/2);ctx.lineTo(X,Y+h/2+7);ctx.lineTo(X+6,Y+h/2);ctx.stroke();
   ctx.fillStyle='#efe2c8';ctx.fillText(bub.m,X,Y+.5);ctx.restore()}}catch(e){}return r};
})();
