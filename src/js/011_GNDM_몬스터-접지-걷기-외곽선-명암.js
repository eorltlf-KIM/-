
/* GNDM: 몬스터 접지·걷기·외곽선·명암 */
(function(){
window.GNDM_ON=true;
window.GFLOAT={wraith:1,watcher:1,clock:1};
var LEG={zombie:1,knight:1,skel:1,archer:1,demon:1,giant:1,golem:1,imp:1,vampire:1};
var ROBE={caster:1,abbot:1,queen:1};
var HIP={giant:22,golem:20,imp:10,demon:17};
var OC=document.createElement('canvas'),LC=document.createElement('canvas'),RC=document.createElement('canvas');
var OUT='drop-shadow(1px 0 0 #07040a) drop-shadow(-1px 0 0 #07040a) drop-shadow(0 1px 0 #07040a) drop-shadow(0 -1px 0 #07040a)';
window.GNDM_STAT={n:0,hit:0,miss:0};var CACHE=new Map(),PX=0;window.GNDM_CACHE=CACHE;
function boot(c,x,y,d,lift,front,col){c.save();c.translate(x,y-lift);c.scale(d,1);c.fillStyle=front?col:'#0e0a08';c.beginPath();c.moveTo(-4,0);c.lineTo(-4,-5);c.quadraticCurveTo(1,-5.8,3.4,-3);c.quadraticCurveTo(7,-2.4,6.8,0);c.closePath();c.fill();c.restore()}
var TCV=document.createElement('canvas');
function hitTint(cv){var q=window.__hfxQ||0;if(q<=0)return cv;if(TCV.width<cv.width||TCV.height<cv.height){TCV.width=Math.max(TCV.width,cv.width);TCV.height=Math.max(TCV.height,cv.height)}var x=TCV.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,cv.width,cv.height);x.drawImage(cv,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(150,34,12,'+(.5*q).toFixed(3)+')';x.fillRect(0,0,cv.width,cv.height);x.globalCompositeOperation='source-over';return TCV}
window.hitTint=hitTint;
window.monFig=function(X,Y,s,o,m){
 var k=o.k,d=o.d||1,main=ctx,T=main.getTransform(),p=T.transformPoint(new DOMPoint(X,Y)),sc=Math.hypot(T.a,T.b)||1;
 if(p.x<-150||p.y<-150||p.x>main.canvas.width+150||p.y>main.canvas.height+250){return}
 GNDM_STAT.n++;
 var big=k=='giant'||k=='golem'||k=='watcher'||k=='clock'?1.5:1,q=m.boss?Math.min(1,1.2/sc):1,scD=sc;sc=sc*q;
 var Sz=Math.ceil((m.boss?140:170)*s*big*sc),ax=Sz/2,ay=Math.round(Sz*.72);
 if(OC.width<Sz||OC.height<Sz){OC.width=OC.height=LC.width=LC.height=RC.width=RC.height=Sz}
 var Z=OC.width;
 var g=m._g||(m._g={lx:m.x,ly:m.y,ph:Math.random()*6,amp:0});
 var dist=Math.hypot(m.x-g.lx,m.y-g.ly);g.lx=m.x;g.ly=m.y;var mv=dist>.15&&dist<40;
 g.amp+=((mv?1:0)-g.amp)*.2;if(mv)g.ph+=dist*(k=='golem'||k=='giant'?.06:.11);
 var NP=6,walking=g.amp>.35,pi=walking?Math.floor((((g.ph%6.2832)+6.2832)%6.2832)/(6.2832/NP)):-1,qph=pi*(6.2832/NP);
 var A=walking?1:0,sn=Math.sin(qph),cs=Math.cos(qph),fl=GFLOAT[k];
 var bob=fl?0:(1-Math.abs(sn))*1.8*A*s,lean=fl?0:.06*A;
 var sr=(k=='giant'||k=='golem'||k=='watcher'||k=='clock'?22:k=='spider'?18:15)*s;
 main.save();main.fillStyle='rgba(0,0,0,.42)';main.beginPath();main.ellipse(X,Y+1,sr,sr*.36,0,0,7);main.fill();
 if(!fl){main.fillStyle='rgba(0,0,0,.5)';main.beginPath();main.ellipse(X,Y+.5,sr*.6,sr*.2,0,0,7);main.fill()}main.restore();
 var key=k+'|'+o.col+'|'+o.skin+'|'+o.eye+'|'+o.leg+'|'+d+'|'+Math.round(s*100)+'|'+pi+'|'+Math.round(sc*100)+'|'+(m.boss?'B':'')+(m.fl>0?1:0)+'|'+(o.atk||0)+'|'+(o.wt||'')+(o.wt?'|'+Math.round((o.wa||0)*4):'');
 var ce=CACHE.get(key);
 if(ce){CACHE.delete(key);CACHE.set(key,ce);GNDM_STAT.hit++;main.save();main.setTransform(1,0,0,1,0,0);var _tc=hitTint(ce.cv);main.drawImage(_tc,0,0,ce.cv.width,ce.cv.height,Math.round(p.x-ce.ax/q),Math.round(p.y-ce.ay/q),ce.cv.width/q,ce.cv.height/q);main.restore();return}
 GNDM_STAT.miss++;
 var c=OC.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,Z,Z);
 c.setTransform(T.a*q,T.b*q,T.c*q,T.d*q,T.e*q-p.x*q+ax,T.f*q-p.y*q+ay);
 var st=6*A*s,fa=sn*st,fb=-sn*st,la=Math.max(0,cs)*2*A*s,lb=Math.max(0,-cs)*2*A*s;if(A<.05){fa=3*s;fb=-1.5*s;la=lb=0}
 var fr=fa>=fb,F1=fr?[fb,lb]:[fa,la],F2=fr?[fa,la]:[fb,lb],bc=m.fl>0?'#fff':'#20170f';
 ctx=c;window.__monG=1;
 try{if(ROBE[k])boot(c,X+d*F1[0],Y,d,F1[1],0,bc);
  c.save();c.translate(X,Y);c.rotate(lean*d);c.translate(0,-bob);c.translate(-X,-Y);fig(X,Y,s,o);c.restore();
  if(ROBE[k])boot(c,X+d*F2[0],Y,d,F2[1],1,bc)}
 finally{ctx=main;window.__monG=0}
 var l=LC.getContext('2d');l.setTransform(1,0,0,1,0,0);l.globalAlpha=1;l.globalCompositeOperation='source-over';l.clearRect(0,0,Z,Z);
 if(LEG[k]&&A>.02){var hip=ay-((HIP[k]||15)*s*sc)-bob*sc,kk=sn*.42*A;
  l.save();l.beginPath();l.rect(0,0,Z,hip);l.clip();l.drawImage(OC,0,0);l.restore();
  l.save();l.beginPath();l.rect(0,hip,ax,Z);l.clip();l.setTransform(1,0,kk,1,-kk*hip,0);l.drawImage(OC,0,0);l.restore();
  l.save();l.beginPath();l.rect(ax,hip,Z,Z);l.clip();l.setTransform(1,0,-kk,1,kk*hip,0);l.drawImage(OC,0,0);l.restore();
 }else l.drawImage(OC,0,0);
 if(!(m.fl>0)){l.globalCompositeOperation='source-atop';
  var gr=l.createLinearGradient(0,ay-70*s*big*sc,0,ay);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.55,'rgba(0,0,0,.08)');gr.addColorStop(1,'rgba(0,0,0,.36)');l.fillStyle=gr;l.fillRect(0,0,Z,Z);
  var hg=l.createLinearGradient(ax-24*s*sc,0,ax+24*s*sc,0);hg.addColorStop(0,'rgba(0,0,0,0)');hg.addColorStop(1,'rgba(0,0,0,.24)');l.fillStyle=hg;l.fillRect(0,0,Z,Z);
  var r=RC.getContext('2d');r.setTransform(1,0,0,1,0,0);r.globalCompositeOperation='source-over';r.clearRect(0,0,Z,Z);r.drawImage(LC,0,0);r.globalCompositeOperation='source-in';r.fillStyle='#f0dcc0';r.fillRect(0,0,Z,Z);r.globalCompositeOperation='destination-out';r.drawImage(LC,1.2*sc,1*sc);r.globalCompositeOperation='source-over';
  l.globalAlpha=.3;l.drawImage(RC,0,0);l.globalAlpha=1;l.globalCompositeOperation='source-over'}
 var cv=document.createElement('canvas');cv.width=Sz+4;cv.height=Sz+4;var cx=cv.getContext('2d');cx.filter=OUT;cx.drawImage(LC,0,0,Sz,Sz,2,2,Sz,Sz);
 CACHE.set(key,{cv:cv,ax:ax+2,ay:ay+2});PX+=cv.width*cv.height;while(CACHE.size>240||PX>24e6){var ok=CACHE.keys().next().value,ov=CACHE.get(ok);PX-=ov.cv.width*ov.cv.height;CACHE.delete(ok)}
 main.save();main.setTransform(1,0,0,1,0,0);var _tc2=hitTint(cv);main.drawImage(_tc2,0,0,cv.width,cv.height,Math.round(p.x-(ax+2)/q),Math.round(p.y-(ay+2)/q),cv.width/q,cv.height/q);main.restore();
};
})();
