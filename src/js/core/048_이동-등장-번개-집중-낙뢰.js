/* ===== 이동·등장 번개 (집중 낙뢰) ===== */
function BR(n){var x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)}
function bPath(x0,y0,x1,y1,n,amp,seed){var p=[[x0,y0]];for(var i=1;i<n;i++){var t=i/n;p.push([x0+(x1-x0)*t+(BR(seed+i)-.5)*2*amp*(1-Math.abs(t-.5)),y0+(y1-y0)*t+(BR(seed+i+50)-.5)*amp*.4])}p.push([x1,y1]);return p}
function bStroke(c,p,upto,w,col,blur){c.save();c.lineCap='round';c.lineJoin='round';c.shadowColor=col;c.shadowBlur=blur||0;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(p[0][0],p[0][1]);var n=p.length-1,m=upto*n,k=Math.floor(m);for(var i=1;i<=Math.min(k,n);i++)c.lineTo(p[i][0],p[i][1]);if(k<n){var a=p[k],b=p[k+1],f=m-k;c.lineTo(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f)}c.stroke();c.restore()}
function bGl(c,x,y,r,rgb,a){var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function boltE(c,e,X,Y){c.save();c.globalCompositeOperation='lighter';var pr=Math.min(1,e/.48),fd=e<.5?1:Math.max(0,1-(e-.5)/.6),fl=(Math.floor(e*30)%3==0)?.7:1;
 for(var i=0;i<6;i++){var sx0=X+(i-2.5)*55,p=bPath(sx0,Y-620,X+(BR(i+9)-.5)*10,Y-26,16,26,i*7+Math.floor(e*12)*(e>.3?1:0));var d=Math.max(0,Math.min(1,pr*1.15-i*.03));bStroke(c,p,d,4,'rgba(110,170,255,'+.4*fd*fl+')',12);bStroke(c,p,d,1.1,'rgba(245,250,255,'+fd*fl+')',3)}
 if(e>=.3){var q=(e-.3)/.6;bGl(c,X,Y-24,100,'190,220,255',.65*(1-q));for(var r=0;r<2;r++){var kk=Math.max(0,q-r*.12);c.strokeStyle='rgba(150,200,255,'+(1-kk)*(r?.5:1)+')';c.lineWidth=2-r*.6;c.beginPath();c.ellipse(X,Y,24+kk*140,(24+kk*140)*.5,0,0,7);c.stroke()}
  for(var i=0;i<8;i++){var a=i*.785+e*5,L=20+q*40;var ar=bPath(X,Y-20,X+Math.cos(a)*L,Y-20+Math.sin(a)*L*.6,3,5,i+90+Math.floor(e*15));bStroke(c,ar,1,1,'rgba(200,230,255,'+(1-q)+')',4)}}
 c.restore()}
function apWrap(fn,self,args){var ap=window.__apT?(performance.now()-window.__apT)/200:1;if(ap>=1)return fn.apply(self,args);ctx.save();ctx.globalAlpha*=Math.max(0,ap);var r=fn.apply(self,args);ctx.restore();return r}
(function(){var _f=fig;fig=function(X,Y,s,o){if(o&&o.col=='#3a3056'){if(window.__hidePl)return;return apWrap(_f,this,arguments)}return _f.apply(this,arguments)};var _j=drawJobMage;drawJobMage=function(){if(window.__hidePl&&!window.__dollDraw)return;return apWrap(_j,this,arguments)}})();
function arriveFx(){var hit=0,L=1.15;window.__hidePl=1;setTimeout(function(){window.__hidePl=0},1000);try{fx=fx.filter(function(f){return !(f.life==.3&&f.t<.05&&Math.abs(f.x-P.x)<1&&Math.abs(f.y-P.y)<1)})}catch(_){}
 fx.push({x:0,y:0,life:L,t:0,dr:function(k){var e=k*L;if(e>=.5&&!hit){hit=1;window.__hidePl=0;window.__apT=performance.now();if(typeof sfx=='function'){try{sfx('eqW');sfx('eqR')}catch(_){}}}ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);try{boltE(ctx,e,sx(P.x,P.y),sy(P.x,P.y))}catch(_){}ctx.restore()}})}
(function(){var _gt=goTown;goTown=function(){var r=_gt.apply(this,arguments);try{arriveFx()}catch(e){}return r};
 var _gf=goField;goField=function(mi){var z=P.zone,r=_gf.apply(this,arguments);try{if(P.zone=='field'&&(z!='field'||mi!=null))arriveFx()}catch(e){}return r}})();

