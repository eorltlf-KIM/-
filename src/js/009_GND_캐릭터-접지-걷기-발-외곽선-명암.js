
/* GND: 캐릭터 접지·걷기 발·외곽선·명암 */
(function(){
window.GND_ON=true;
var OC=document.createElement('canvas'),SC=document.createElement('canvas'),RC=document.createElement('canvas'),G={lx:null,ly:null,ph:0,amp:0};
var OUT='drop-shadow(1px 0 0 #07040a) drop-shadow(-1px 0 0 #07040a) drop-shadow(0 1px 0 #07040a) drop-shadow(0 -1px 0 #07040a)';
function boot(c,x,y,d,lift,front){c.save();c.translate(x,y-lift);c.scale(d,1);
 c.fillStyle=front?'#241a14':'#120d0a';c.beginPath();c.moveTo(-4,0);c.lineTo(-4,-5);c.quadraticCurveTo(1,-5.8,3.4,-3);c.quadraticCurveTo(7,-2.4,6.8,0);c.closePath();c.fill();
 c.fillStyle=front?'#5a4432':'#2a2018';c.fillRect(-3.4,-5.2,5,1.2);c.restore()}
function wrap(fn,unit){return function(X,Y,d){
 if(!window.GND_ON||!window.__plDraw||window.__dollDraw)return fn.apply(this,arguments);
 var main=ctx,T=main.getTransform(),p=T.transformPoint(new DOMPoint(X,Y)),sc=Math.hypot(T.a,T.b)||1;
 var Sz=Math.ceil(230*sc),ax=Sz/2,ay=Math.round(Sz*.74);
 if(OC.width!=Sz){OC.width=OC.height=RC.width=RC.height=Sz}
 var dist=G.lx==null?0:Math.hypot(P.x-G.lx,P.y-G.ly);G.lx=P.x;G.ly=P.y;var mv=dist>.3&&dist<40&&!P.dead;
 G.amp+=((mv?1:0)-G.amp)*.25;if(mv)G.ph+=dist*.085;
 var sn=Math.sin(G.ph),cs=Math.cos(G.ph),A=G.amp,u=unit||1;
 var bob=(1-Math.abs(sn))*2.2*A*u,lean=.08*A,st=7.5*A*u;
 main.save();main.fillStyle='rgba(0,0,0,.42)';main.beginPath();main.ellipse(X,Y+1,15*u,5*u,0,0,7);main.fill();
 main.fillStyle='rgba(0,0,0,.55)';main.beginPath();main.ellipse(X+d*1*u,Y+.5,9*u,2.8*u,0,0,7);main.fill();main.restore();
 var o=OC.getContext('2d');o.setTransform(1,0,0,1,0,0);o.globalAlpha=1;o.globalCompositeOperation='source-over';o.filter='none';o.clearRect(0,0,Sz,Sz);
 o.setTransform(T.a,T.b,T.c,T.d,T.e-p.x+ax,T.f-p.y+ay);
 var fa=sn*st,fb=-sn*st,la=Math.max(0,cs)*2*A*u,lb=Math.max(0,-cs)*2*A*u;
 if(A<.05){fa=3.6*u;fb=-1.2*u;la=lb=0}
 var aFront=fa>=fb,F1=aFront?[fb,lb]:[fa,la],F2=aFront?[fa,la]:[fb,lb];
 var jc=null,_jc=window.jobCircle;window.jobCircle=function(){jc=arguments};
 ctx=o;var r;
 try{boot(o,X+d*F1[0]-d*1.5*u,Y,d,F1[1],0);
  var t0=performance.now();o.save();o.translate(X,Y);o.rotate(lean*d);o.translate(0,-bob);o.translate(-X,-Y);r=fn.apply(this,arguments);o.restore();
  if(window.__tip&&window.__tip[2]>=t0){window.__tip=[window.__tip[0]+Math.round(p.x-ax),window.__tip[1]+Math.round(p.y-ay),window.__tip[2]]}
  boot(o,X+d*F2[0]+d*1.5*u,Y,d,F2[1],1)}
 finally{ctx=main;window.jobCircle=_jc}
 if(jc)_jc.apply(null,jc);
 o.setTransform(1,0,0,1,0,0);o.globalCompositeOperation='source-atop';
 var g=o.createLinearGradient(0,ay-95*sc,0,ay);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.55,'rgba(0,0,0,.08)');g.addColorStop(1,'rgba(0,0,0,.38)');o.fillStyle=g;o.fillRect(0,0,Sz,Sz);
 var h=o.createLinearGradient(ax-26*sc,0,ax+26*sc,0);h.addColorStop(0,'rgba(0,0,0,0)');h.addColorStop(1,'rgba(0,0,0,.26)');o.fillStyle=h;o.fillRect(0,0,Sz,Sz);
 var rc=RC.getContext('2d');rc.setTransform(1,0,0,1,0,0);rc.globalCompositeOperation='source-over';rc.clearRect(0,0,Sz,Sz);rc.drawImage(OC,0,0);rc.globalCompositeOperation='source-in';rc.fillStyle='#f0dcc0';rc.fillRect(0,0,Sz,Sz);
 rc.globalCompositeOperation='destination-out';rc.drawImage(OC,1.2*sc,1*sc);rc.globalCompositeOperation='source-over';
 o.globalAlpha=.32;o.drawImage(RC,0,0);o.globalAlpha=1;o.globalCompositeOperation='source-over';
 main.save();main.setTransform(1,0,0,1,0,0);var _x0=Math.round(p.x-ax),_y0=Math.round(p.y-ay),_w=OC.width,_h=OC.height;if(SC.width!==_w||SC.height!==_h){SC.width=_w;SC.height=_h}var _s=SC.getContext('2d');_s.globalCompositeOperation='source-over';_s.clearRect(0,0,_w,_h);_s.drawImage(OC,0,0);_s.globalCompositeOperation='source-in';_s.fillStyle='#07040a';_s.fillRect(0,0,_w,_h);_s.globalCompositeOperation='source-over';main.drawImage(SC,_x0+1,_y0);main.drawImage(SC,_x0-1,_y0);main.drawImage(SC,_x0,_y0+1);main.drawImage(SC,_x0,_y0-1);main.drawImage(OC,_x0,_y0);main.restore();
 return r}}
drawNov2=wrap(drawNov2,1);drawJobMageR=wrap(drawJobMageR,1);
})();
