/* ===== 보스 처치 연출 ===== */
(function(){
 window.BDY=[];window.BKV='A';
 function H(n){n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n)}
 function cl(v){return v<0?0:v>1?1:v}
 function sm(a,b,v){v=cl((v-a)/(b-a));return v*v*(3-2*v)}
 function gl(X,Y,r,col,al){if(al<=0)return;var g=ctx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba('+col+','+al+')');g.addColorStop(1,'rgba('+col+',0)');ctx.fillStyle=g;ctx.fillRect(X-r,Y-r,r*2,r*2)}
 function sprite(b,X,Y,o2){var m=b.m,v=MV[m.t.n]||{},s=b.s,o=Object.assign({d:b.dr},v);if(window.BOSSHQ&&BOSSHQ[m.t.n]){try{BOSSHQ[m.t.n](X,Y,s,b.dr,{ac:0,hp:1,mh:1,dead:1})}catch(_){}return}if(o2)Object.assign(o,o2);try{fig(X,Y,s,o)}catch(_){}}
 function now(b){return window.__BT!=null?window.__BT:(performance.now()-b.t0)/1000}
 var DUR={A:3.6,B:3.6,C:3.2};
 /* A: 재의 붕괴 */
 function drA(b,e){var X=sx(b.x,b.y),Y=sy(b.x,b.y),s=b.s,h=s*((window.BOSSHQ&&BOSSHQ[b.m.t.n])?96:70);
  var sink=sm(.3,1.6,e),dis=sm(1.3,2.5,e);
  // 바닥 그을음
  ctx.save();ctx.globalAlpha=sm(.2,1.2,e)*(1-sm(3,3.6,e));var g=ctx.createRadialGradient(X,Y,0,X,Y,s*40);g.addColorStop(0,'rgba(10,4,2,.85)');g.addColorStop(.6,'rgba(20,8,4,.4)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,s*40,s*18,0,0,7);ctx.fill();ctx.restore();
  ctx.save();ctx.globalCompositeOperation='lighter';for(var i=0;i<14;i++){var a=H(i)*6.28,r=s*(8+H(i+9)*30),fl=.5+.5*Math.sin(e*5+i);gl(X+Math.cos(a)*r,Y+Math.sin(a)*r*.45,3+H(i+3)*3,'255,120,40',.5*fl*sm(.5,1.2,e)*(1-sm(2.6,3.6,e)))}ctx.restore();
  // 몸체
  if(dis<1){ctx.save();var cut=Y-h*1.15+h*1.25*dis;ctx.beginPath();ctx.rect(X-s*60,cut,s*120,h*2);ctx.clip();
   ctx.translate(X,Y);ctx.rotate(b.dr*.08*sink);ctx.scale(1,1-.06*sink);ctx.translate(-X,-Y+s*4*sink);
   var br=1-.78*sink;ctx.filter='brightness('+br+') sepia('+(.6*sink)+') saturate('+(1-.5*sink)+')';sprite(b,X,Y,e<.12?{col:'#fff',skin:'#fff',leg:'#fff'}:null);ctx.filter='none';
   // 균열 발광
   ctx.globalCompositeOperation='lighter';var ca=sm(.25,.9,e);for(var k=0;k<7;k++){var px=X+(H(k+20)-.5)*s*22,py=Y-h*(.15+H(k+30)*.75);ctx.strokeStyle='rgba(255,'+(110+Math.round(60*H(k)))+',40,'+(.85*ca)+')';ctx.lineWidth=1.3;ctx.shadowColor='rgba(255,90,20,.9)';ctx.shadowBlur=6;ctx.beginPath();ctx.moveTo(px,py);var qx=px,qy=py;for(var j=0;j<4;j++){qx+=(H(k*7+j)-.5)*s*12;qy+=(H(k*5+j+2)-.3)*s*9;ctx.lineTo(qx,qy)}ctx.stroke()}
   ctx.restore();
   // 경계선 불씨
   if(dis>0){ctx.save();ctx.globalCompositeOperation='lighter';var gg=ctx.createLinearGradient(0,cut-4,0,cut+4);gg.addColorStop(0,'rgba(255,140,50,0)');gg.addColorStop(.5,'rgba(255,150,60,'+.7*(1-dis*.5)+')');gg.addColorStop(1,'rgba(255,140,50,0)');ctx.fillStyle=gg;ctx.fillRect(X-s*22,cut-4,s*44,8);ctx.restore()}}
  // 재 입자
  ctx.save();for(var i=0;i<130;i++){var st=1.0+H(i)*1.7,k2=e-st;if(k2<0||k2>1.8)continue;var q=k2/1.8,px=X+(H(i+1)-.5)*s*36+Math.sin(k2*2+i)*s*6+q*s*14*(H(i+5)-.3),py=Y-h*(.1+H(i+2)*.9)-q*s*60*(.6+H(i+4));
   var hot=H(i+6)<.35;if(hot){ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,'+(120+Math.round(80*H(i+7)))+',50,'+(1-q)+')'}else{ctx.globalCompositeOperation='source-over';ctx.fillStyle='rgba(40,34,30,'+.85*(1-q)+')'}var z=hot?2:2.6+H(i+8)*2.2;ctx.fillRect(px,py,z,z)}ctx.restore()}
 /* B: 영혼 승천 */
 function drB(b,e){var X=sx(b.x,b.y),Y=sy(b.x,b.y),s=b.s,h=s*70;
  var kn=sm(.15,.9,e),fd=sm(1.2,2.6,e),sr=sm(.6,2.8,e);
  // 바닥 룬 원
  ctx.save();ctx.globalCompositeOperation='lighter';var ra=sm(.3,1,e)*(1-sm(2.6,3.6,e));ctx.strokeStyle='rgba(160,200,255,'+.55*ra+')';ctx.lineWidth=1.2;var R0=s*(26+10*sm(.3,2.5,e));ctx.beginPath();ctx.ellipse(X,Y,R0,R0*.42,0,0,7);ctx.stroke();ctx.beginPath();ctx.ellipse(X,Y,R0*.78,R0*.33,0,0,7);ctx.stroke();
  for(var i=0;i<12;i++){var a=i/12*6.283+e*.4;ctx.fillStyle='rgba(190,220,255,'+.7*ra+')';ctx.fillRect(X+Math.cos(a)*R0*.89-1.5,Y+Math.sin(a)*R0*.375-1.5,3,3)}
  // 빛기둥 (부드럽게)
  var pa=sm(.4,1.2,e)*(1-sm(2.4,3.4,e));var g=ctx.createLinearGradient(0,Y-h*4,0,Y);g.addColorStop(0,'rgba(150,190,255,0)');g.addColorStop(1,'rgba(170,205,255,'+.32*pa+')');ctx.fillStyle=g;ctx.fillRect(X-s*12,Y-h*4,s*24,h*4);var g2=ctx.createLinearGradient(0,Y-h*4,0,Y);g2.addColorStop(0,'rgba(220,235,255,0)');g2.addColorStop(1,'rgba(230,240,255,'+.5*pa+')');ctx.fillStyle=g2;ctx.fillRect(X-s*2.5,Y-h*4,s*5,h*4);ctx.restore();
  // 무릎 꿇는 몸체
  if(fd<1){ctx.save();ctx.globalAlpha=1-fd;ctx.translate(X,Y);ctx.rotate(b.dr*.1*kn);ctx.scale(1,1-.18*kn);ctx.translate(-X,-Y);ctx.filter='saturate('+(1-.85*kn)+') brightness('+(1-.45*kn)+')';sprite(b,X,Y,e<.12?{col:'#fff',skin:'#fff',leg:'#fff'}:null);ctx.restore()}
  // 영혼
  if(e>.6&&sr<1){ctx.save();ctx.globalCompositeOperation='lighter';var up=sr*h*1.5,al=Math.sin(Math.PI*sm(.6,2.8,e))*.6;ctx.globalAlpha=al;ctx.translate(X,Y-up);ctx.scale(1+.25*sr,1+.4*sr);ctx.translate(-X,-Y);ctx.filter='grayscale(1) brightness(1.7) blur('+(1+sr*3)+'px)';sprite(b,X,Y,{col:'#9cc4ff',skin:'#cfe2ff',leg:'#9cc4ff'});ctx.restore()}
  // 혼백 실가닥
  ctx.save();ctx.globalCompositeOperation='lighter';for(var i=0;i<16;i++){var st=.7+H(i)*1.4,k=e-st;if(k<0||k>1.6)continue;var q=k/1.6,bx=X+(H(i+1)-.5)*s*26,by=Y-h*(.3+H(i+2)*.5);ctx.strokeStyle='rgba(190,215,255,'+.6*Math.sin(Math.PI*q)+')';ctx.lineWidth=1.2;ctx.beginPath();for(var j=0;j<=10;j++){var u=j/10,yy=by-q*h*1.8-u*s*26,xx=bx+Math.sin(u*5+e*3+i)*s*5*(1+q);j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke()}ctx.restore()}
 /* C: 심연 붕괴 */
 function drC(b,e){var X=sx(b.x,b.y),Y=sy(b.x,b.y),s=b.s,h=s*70,cy=Y-h*.45;
  var pull=sm(0,.9,e),imp=sm(.85,1.15,e),bur=sm(1.1,2.2,e);
  // 바닥 균열 (잔존)
  ctx.save();var ca=sm(1.1,1.4,e)*(1-sm(2.6,3.2,e));ctx.strokeStyle='rgba(14,6,8,'+.9*ca+')';ctx.lineWidth=2.4;for(var k=0;k<9;k++){var a=k/9*6.283+H(k)*.5;ctx.beginPath();ctx.moveTo(X,Y);var qx=X,qy=Y,L=s*(18+H(k+3)*26);for(var j=1;j<=4;j++){qx=X+Math.cos(a+(H(k*4+j)-.5)*.5)*L*j/4;qy=Y+Math.sin(a+(H(k*4+j)-.5)*.5)*L*j/4*.45;ctx.lineTo(qx,qy)}ctx.stroke()}
  ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,40,40,'+.45*ca*(.6+.4*Math.sin(e*7))+')';ctx.lineWidth=.9;ctx.stroke();ctx.restore();
  // 수렴 입자
  if(e<1.0){ctx.save();for(var i=0;i<46;i++){var a=H(i)*6.283,d0=s*(40+H(i+1)*50),q=cl((e-H(i+2)*.35)/.6);if(q<=0)continue;var d=d0*(1-q*q),px=X+Math.cos(a)*d,py=cy+Math.sin(a)*d*.6;ctx.fillStyle='rgba(8,4,10,'+(.85*q)+')';ctx.fillRect(px-1.5,py-1.5,3,3);ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(200,30,40,'+(.5*q)+')';ctx.fillRect(px-.5,py-.5,1.2,1.2);ctx.globalCompositeOperation='source-over'}ctx.restore()}
  // 몸체 → 실루엣 → 수축
  if(imp<1){ctx.save();var j1=pull*3*(1-imp);ctx.translate(X+(H(Math.floor(e*40))-.5)*j1*2,Y);var sc=1-imp;ctx.scale(sc,sc*(1+.15*imp));ctx.translate(-X,-Y);ctx.filter='brightness('+(1-.92*pull)+')';ctx.shadowColor='rgba(220,30,40,'+.8*pull+')';ctx.shadowBlur=14*pull;sprite(b,X,Y,e<.1?{col:'#fff',skin:'#fff',leg:'#fff'}:null);ctx.restore()}
  // 검은 구체
  var sp=Math.sin(Math.PI*sm(.75,1.25,e));if(sp>0){ctx.save();var r=s*20*sp;var g=ctx.createRadialGradient(X,cy,0,X,cy,r*1.6);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.6,'rgba(10,0,4,.85)');g.addColorStop(.78,'rgba(190,25,35,.6)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,cy,r*1.6,0,7);ctx.fill();ctx.restore()}
  // 충격파
  if(e>1.1&&bur<1){ctx.save();var R=s*(10+110*Math.pow(bur,.6));ctx.globalAlpha=1-bur;ctx.strokeStyle='rgba(20,6,10,.85)';ctx.lineWidth=7*(1-bur)+1;ctx.beginPath();ctx.ellipse(X,Y,R,R*.45,0,0,7);ctx.stroke();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(255,70,55,.85)';ctx.lineWidth=1.8;ctx.beginPath();ctx.ellipse(X,Y,R*1.02,R*.46,0,0,7);ctx.stroke();ctx.restore();
   // 먼지
   ctx.save();for(var i=0;i<30;i++){var a=H(i+50)*6.283,d=R*(.8+H(i+51)*.3),px=X+Math.cos(a)*d,py=Y+Math.sin(a)*d*.45-H(i+52)*s*10*bur;ctx.fillStyle='rgba(60,50,48,'+.5*(1-bur)+')';ctx.beginPath();ctx.arc(px,py,2+H(i+53)*4+bur*5,0,7);ctx.fill()}ctx.restore()}
  // 잔여 연기
  ctx.save();for(var i=0;i<14;i++){var st=1.15+H(i+70)*.5,k=e-st;if(k<0||k>1.8)continue;var q=k/1.8;ctx.fillStyle='rgba(18,12,16,'+.45*Math.sin(Math.PI*q)+')';ctx.beginPath();ctx.arc(X+(H(i+71)-.5)*s*30+q*s*8,cy-q*s*50,s*(5+q*12),0,7);ctx.fill()}ctx.restore()}
 var DR={A:drA,B:drB,C:drC};
 window.bdyDraw=function(b){var e=now(b);if(e>DUR[b.V]){b.done=1;return}ctx.save();try{DR[b.V](b,e)}catch(err){}ctx.restore()};
 function banner(name){var el=document.getElementById('bkb');if(el)el.remove();el=document.createElement('div');el.id='bkb';
  el.innerHTML='<div class="l"></div><div class="n">'+name+'</div><div class="s">처 치</div><div class="l"></div>';document.body.appendChild(el);setTimeout(function(){el.remove()},5200)}
 var st=document.createElement('style');st.textContent='#bkb{position:fixed;left:0;right:0;top:17%;text-align:center;z-index:7;pointer-events:none;font-family:Georgia,"Noto Serif KR",serif;animation:bkb 5s ease forwards}#bkb .n{font-size:18px;letter-spacing:2px;color:#e9dcc0;text-shadow:0 0 18px rgba(0,0,0,.95),0 2px 2px #000}#bkb .s{font-size:13px;letter-spacing:7px;margin-top:4px;color:#f0c66a;font-weight:bold;text-shadow:0 0 6px #000,0 0 3px #000,0 1px 1px #000}#bkb .l{height:1px;width:180px;margin:7px auto;background:linear-gradient(90deg,transparent,#b8924a,transparent)}@keyframes bkb{0%{opacity:0;transform:translateY(6px);letter-spacing:0}14%{opacity:1;transform:none}78%{opacity:1}100%{opacity:0}}';document.head.appendChild(st);
 window.__bkBanner=banner;
 // 슬로모션
 var SL=null,_up=update;update=function(dt){if(SL){var k=(performance.now()-SL)/1000;var f=k<.35?.18:k<1.6?.18+.82*sm(.35,1.6,k):1;if(k>1.6)SL=null;dt*=f}return _up.call(this,dt)};
 function shake(a,d){var c=cv;var t0=performance.now();(function f(){var k=(performance.now()-t0)/d;if(k>=1){c.style.translate='';return}var m=a*(1-k);c.style.translate=((Math.random()-.5)*m)+'px '+((Math.random()-.5)*m)+'px';requestAnimationFrame(f)})()}
 function snd(V){try{if(V=='C'){tn(70,.9,'sine',.12,{to:30});setTimeout(function(){sfx('boom');tn(45,1.4,'triangle',.14,{to:25})},950)}else if(V=='B'){tn(220,1.6,'sine',.05,{to:440});tn(330,1.8,'sine',.03,{to:660,at:.2});setTimeout(function(){tn(660,1.4,'sine',.025,{to:880})},700)}else{sfx('boom');tn(60,1.6,'sawtooth',.04,{to:35})}}catch(_){}}
 var HOLD={A:1.45,B:1.3,C:1.15};
 var _k=kill;kill=function(m){if(!m||!m.boss||m.dead||m.tomb==null&&false)return _k.apply(this,arguments);
  var V=window.BKV||'A',n0=loot.length,_t=toast,nm=m.name;toast=function(s){if(typeof s=='string'&&s.indexOf('처치!')>=0)return;return _t.apply(this,arguments)};
  var r;try{r=_k.apply(this,arguments)}finally{toast=_t}
  var nl=loot.splice(n0);BDY.push({x:m.x,y:m.y,m:{t:m.t,r:m.r,el:m.el},s:m.r/15*.95*(m.el?1.25:1),dr:sx(P.x,P.y)>=sx(m.x,m.y)?1:-1,V:V,t0:performance.now()});
  banner(nm);snd(V);if(V=='C')setTimeout(function(){shake(7,380)},950);else if(V=='A')shake(3,250);
  setTimeout(function(){for(var i=0;i<nl.length;i++){nl[i].x=m.x+(nl[i].x-m.x)*.3;nl[i].y=m.y+(nl[i].y-m.y)*.3;loot.push(nl[i])}},HOLD[V]*1000);
  BDY=BDY.filter(function(b){return !b.done});return r};
})();

(function(){var _gt=goTown,_gf=goField;goTown=function(){BDY.length=0;return _gt.apply(this,arguments)};goField=function(){BDY.length=0;return _gf.apply(this,arguments)}})();
