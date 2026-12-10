/* ===== 일반·정예 몬스터 처치 연출 ===== */
(function(){
 window.MKV='B';
 function H(n){n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n)}
 function cl(v){return v<0?0:v>1?1:v}
 function sm(a,b,v){v=cl((v-a)/(b-a));return v*v*(3-2*v)}
 function now(b){return window.__MT!=null?window.__MT:(performance.now()-b.t0)/1000}
 function spr(b,X,Y,o2){var v=MV[b.m.t.n]||{},o=Object.assign({d:b.dr},v);if(o2)Object.assign(o,o2);try{fig(X,Y,b.s,o)}catch(_){}}
 var DUR={A:1.0,B:.9,C:3.2};
 // A: 쓰러짐
 function dA(b,e){var X=sx(b.x,b.y),Y=sy(b.x,b.y),s=b.s,f=sm(0,.38,e),fa=1-sm(.45,1,e);
  if(e<.12){}ctx.save();ctx.globalAlpha=fa;ctx.translate(X,Y);ctx.rotate(b.dr*-1.35*f*f);ctx.scale(1,1-.15*f);ctx.translate(-X,-Y+s*3*f);spr(b,X,Y,e<.07?{col:'#fff',skin:'#fff',leg:'#fff'}:{});ctx.restore();
  var d=sm(.3,.45,e)*(1-sm(.45,1,e));if(d>0){ctx.save();for(var i=0;i<7;i++){var a=H(b.id+i)*6.28,r=s*(8+16*sm(.3,1,e));ctx.fillStyle='rgba(70,60,55,'+.35*d+')';ctx.beginPath();ctx.arc(X-b.dr*s*28+Math.cos(a)*r,Y+Math.sin(a)*r*.4-s*3,s*(3+H(i+b.id)*3),0,7);ctx.fill()}ctx.restore()}}
 // B: 재로 흩어짐
 function dB(b,e){var X=sx(b.x,b.y),Y=sy(b.x,b.y),s=b.s,h=s*66,dk=sm(0,.25,e),dis=sm(.2,.65,e);
  if(dis<1){ctx.save();var cut=Y-h*1.1+h*1.2*dis;ctx.beginPath();ctx.rect(X-s*50,cut,s*100,h*2);ctx.clip();ctx.globalAlpha=1-dis*.3;
   spr(b,X,Y,e<.06?{col:'#fff',skin:'#fff',leg:'#fff'}:dk>.5?{col:'#1a1412',skin:'#241c18',leg:'#16110f'}:{});ctx.restore();
   if(dis>0){ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,140,60,'+.55*(1-dis)+')';ctx.fillRect(X-s*16,cut-1.5,s*32,3);ctx.restore()}}
  ctx.save();for(var i=0;i<(b.el?34:20);i++){var st=.15+H(b.id+i)*.45,k=e-st;if(k<0||k>.6)continue;var q=k/.6,px=X+(H(i+3+b.id)-.5)*s*30+q*s*10*(H(i+7)-.4),py=Y-h*(.1+H(i+5)*.85)-q*s*40*(.5+H(i+9));
   var hot=H(i+11+b.id)<.3;if(hot){ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,'+(130+Math.round(70*H(i)))+',60,'+(1-q)+')'}else{ctx.globalCompositeOperation='source-over';ctx.fillStyle='rgba(38,32,28,'+.8*(1-q)+')'}var z=hot?1.6:2.2+H(i+13)*1.6;ctx.fillRect(px,py,z,z)}ctx.restore()}
 // C: 무너짐 + 핏자국
 function dC(b,e){var X=sx(b.x,b.y),Y=sy(b.x,b.y),s=b.s,f=sm(0,.3,e),fa=1-sm(.35,.75,e);
  var ba=sm(.15,.45,e)*(1-sm(2.4,3.2,e));if(ba>0){ctx.save();ctx.globalAlpha=ba;for(var i=0;i<5;i++){var a=H(b.id+i*3)*6.28,r=s*(4+H(i+b.id)*10)*sm(.15,.6,e);ctx.fillStyle=i?'rgba(70,6,8,.75)':'rgba(55,4,6,.85)';ctx.beginPath();ctx.ellipse(X+Math.cos(a)*r,Y+Math.sin(a)*r*.45,s*(6+H(i+5+b.id)*7)*sm(.15,.6,e)+1,s*(2.6+H(i+6)*3)*sm(.15,.6,e)+.5,0,0,7);ctx.fill()}ctx.restore()}
  if(fa>0){ctx.save();ctx.beginPath();ctx.rect(X-s*60,Y-s*140,s*120,s*140+s*4);ctx.clip();ctx.globalAlpha=fa;ctx.translate(X,Y+s*52*f*f);ctx.rotate(b.dr*.12*f);ctx.translate(-X,-Y);spr(b,X,Y,e<.07?{col:'#fff',skin:'#fff',leg:'#fff'}:{});ctx.restore()}
  ctx.save();for(var i=0;i<6;i++){var st=.1+H(i+b.id)*.25,k=e-st;if(k<0||k>.9)continue;var q=k/.9;ctx.fillStyle='rgba(20,14,16,'+.45*Math.sin(Math.PI*q)+')';ctx.beginPath();ctx.arc(X+(H(i+2+b.id)-.5)*s*24,Y-s*10-q*s*34,s*(4+q*8),0,7);ctx.fill()}ctx.restore()}
 var DR={A:dA,B:dB,C:dC};
 window.MDY=[];var CAP=40;
 window.mdyDraw=function(b){var e=now(b);if(e>DUR[b.V]){b.done=1;return}ctx.save();try{DR[b.V](b,e)}catch(_){}ctx.restore()};
 var _k=kill;kill=function(m){var go=m&&!m.dead&&!m.boss&&!m.alt&&m.t;var r=_k.apply(this,arguments);
  if(go&&P.zone!='town'){MDY=MDY.filter(function(b){return !b.done});if(MDY.length<CAP)MDY.push({x:m.x,y:m.y,m:{t:m.t},s:m.r/15*.95*(m.el?1.25:1),el:m.el,dr:sx(P.x,P.y)>=sx(m.x,m.y)?1:-1,V:window.MKV,t0:performance.now(),id:(m.id||Math.random()*999)%97})}return r};
 var _gt=goTown,_gf=goField;goTown=function(){MDY.length=0;return _gt.apply(this,arguments)};goField=function(){MDY.length=0;return _gf.apply(this,arguments)};
})();
