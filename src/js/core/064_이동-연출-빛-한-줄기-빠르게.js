/* ===== 이동 연출: 빛 한 줄기 (빠르게) ===== */
arriveFx=function(){var hit=0,L=.6;window.__hidePl=1;setTimeout(function(){window.__hidePl=0},400);
 fx.push({x:P.x,y:P.y,life:L,t:0,dr:function(k){var e=k*L;if(e>=.13&&!hit){hit=1;window.__hidePl=0;window.__apT=performance.now();try{tn(880,.35,'sine',.03);tn(1320,.45,'sine',.02,{at:.05})}catch(_){}}
  var c=ctx;c.save();c.setTransform(ZOOM,0,0,ZOOM,0,0);try{var X=sx(P.x,P.y),Y=sy(P.x,P.y),top=-20,d=Math.min(1,e/.13),head=top+(Y-top)*d,fd=e<.13?1:Math.max(0,1-(e-.13)/(L-.13));
   c.globalCompositeOperation='lighter';
   var w=7*fd+2,g=c.createLinearGradient(0,top,0,head);g.addColorStop(0,'rgba(200,220,255,0)');g.addColorStop(.7,'rgba(210,228,255,'+.35*fd+')');g.addColorStop(1,'rgba(235,245,255,'+.75*fd+')');c.fillStyle=g;c.fillRect(X-w,top,w*2,head-top);
   c.fillStyle='rgba(255,255,255,'+.85*fd+')';c.fillRect(X-1,top+(head-top)*.25,2,(head-top)*.75);
   if(e>=.1){var q=Math.min(1,(e-.1)/.4),gr=c.createRadialGradient(X,Y,0,X,Y,34+q*26);gr.addColorStop(0,'rgba(220,235,255,'+.45*(1-q)+')');gr.addColorStop(1,'rgba(220,235,255,0)');c.fillStyle=gr;c.save();c.translate(X,Y);c.scale(1,.42);c.beginPath();c.arc(0,0,34+q*26,0,7);c.fill();c.restore()}
  }catch(_){}c.restore()}})};

