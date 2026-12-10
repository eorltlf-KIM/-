/* ===== 비전 광선 (마나운용 5번째, 채널링) ===== */
(function(){
 TREE.staff.nodes.push({id:'m7',n:'비전 광선',act:7,cd:0,mp:0,max:5,d:function(r){r=Math.max(r,1);return '키를 누르고 있는 동안 마우스 방향으로 광선을 유지합니다. 닿는 모든 적에게 0.2초마다 기본공격의 '+(45+(r-1)*10)+'% 피해 (사거리 420, 관통) · 초당 마나 12 소모'}});
 SKG.m7='<path d="M8 40 L40 8" stroke="#7cf" stroke-width="7" stroke-linecap="round" opacity=".45"/><path d="M8 40 L40 8" stroke="#e8f8ff" stroke-width="2.6" stroke-linecap="round"/><circle cx="40" cy="8" r="5" fill="none" stroke="#bfe8ff" stroke-width="1.5"/><circle cx="40" cy="8" r="9" fill="none" stroke="#7cf" stroke-width="1" opacity=".6"/><circle cx="9" cy="39" r="4" fill="#bfe8ff"/>';
 var H={};addEventListener('keydown',function(e){H[e.code]=1});addEventListener('keyup',function(e){H[e.code]=0});addEventListener('blur',function(){H={}});
 window.__beamH=H;var lastI=null,_us=useSkill;useSkill=function(i){lastI=i;return _us.apply(this,arguments)};
 function held(b){var i=b.i;if(P.slot==i&&P.atk)return true;if(P.hk)for(var k=0;k<3;k++)if(P.hk[k]==i&&H['Digit'+(k+1)])return true;if(IS_TOUCH){if(window.__mHeld)return __mHeld(i)||b.t<.25;if(b.t<1.6)return true}return false}
 function aim(){if(!IS_TOUCH)return curA();var bd=430,a=P.face;for(var q=0;q<mon.length;q++){var e=mon[q];if(e.dead)continue;var d=hyp(e.x-P.x,e.y-P.y);if(d<bd){bd=d;a=Math.atan2(e.y-P.y,e.x-P.x)}}return a}
 function bDraw(c,t,P0,P1){var dx=P1[0]-P0[0],dy=P1[1]-P0[1],L=Math.hypot(dx,dy),a=Math.atan2(dy,dx);c.save();c.globalCompositeOperation='lighter';c.translate(P0[0],P0[1]);c.rotate(a);
  function glow(x,y,r,col,al){var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+col+','+al+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
  function band(w,col,al){var g=c.createLinearGradient(0,-w,0,w);g.addColorStop(0,'rgba('+col+',0)');g.addColorStop(.5,'rgba('+col+','+al+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(0,-w,L,w*2)}
  var on=Math.min(1,t/.12);c.globalAlpha=on;band(9,'110,200,255',.28);band(3,'200,240,255',.85);band(1,'255,255,255',1);
  for(var i=0;i<3;i++){var u=((t*1.6+i/3)%1),x=u*L,g=c.createLinearGradient(x-30,0,x+30,0);g.addColorStop(0,'rgba(180,230,255,0)');g.addColorStop(.5,'rgba(220,245,255,.8)');g.addColorStop(1,'rgba(180,230,255,0)');c.fillStyle=g;c.fillRect(x-30,-5,60,10)}
  for(var r=0;r<3;r++){var q=((t*2+r/3)%1);c.strokeStyle='rgba(170,225,255,'+(1-q)*.8*on+')';c.lineWidth=1.3;c.beginPath();c.ellipse(L,0,6+q*20,(6+q*20)*1.4,0,0,6.283);c.stroke()}
  for(var k=0;k<10;k++){var an=k*.63+1.5,d=((t*4+k*.17)%1)*36;c.fillStyle='rgba(220,245,255,'+(1-d/36)*on+')';c.fillRect(L-Math.cos(an)*d*.4-d*.6,Math.sin(an)*d-1,3,1.5)}
  glow(0,0,16,'170,225,255',.8);glow(L,0,30,'150,215,255',.6);c.restore()}
 window.beamDrawC=bDraw;
 function rDraw(c,t,A,B){var dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy);c.save();c.globalCompositeOperation='lighter';c.translate(A[0],A[1]);c.rotate(Math.atan2(dy,dx));
  var g=c.createLinearGradient(0,-5,0,5);g.addColorStop(0,'rgba(120,205,255,0)');g.addColorStop(.5,'rgba(150,215,255,.45)');g.addColorStop(1,'rgba(120,205,255,0)');c.fillStyle=g;c.fillRect(0,-5,L,10);
  c.fillStyle='rgba(235,250,255,.9)';c.fillRect(0,-.6,L,1.2);var u=(t*2.2)%1;c.fillStyle='rgba(220,245,255,.8)';c.fillRect(u*L-10,-2,20,4);
  var rg=c.createRadialGradient(L,0,0,L,0,16);rg.addColorStop(0,'rgba(170,225,255,.7)');rg.addColorStop(1,'rgba(170,225,255,0)');c.fillStyle=rg;c.fillRect(L-16,-16,32,32);c.restore()}
 function stop(){if(P.beam){P.beam.f.life=0;P.beam=null}}
 SK.m7=function(r){if(P.beam){P.beam.r=r;return}var b={i:lastI,r:r,t:0,tk:0,a:aim()};
  b.f={x:P.x,y:P.y,life:1e9,t:0,dr:function(){if(!P.beam)return;ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);try{var tp=window.__tip&&performance.now()-__tip[2]<200?[__tip[0]/ZOOM,__tip[1]/ZOOM]:[sx(P.x,P.y)+10,sy(P.x,P.y)-40];var BL=b.L||420,ex=P.x+Math.cos(b.a)*BL,ey=P.y+Math.sin(b.a)*BL;bDraw(ctx,b.t,tp,[sx(ex,ey),sy(ex,ey)-26]);if(b.rf&&b.e0&&!b.e0.dead){var A=[sx(b.e0.x,b.e0.y),sy(b.e0.x,b.e0.y)-26];b.rf.forEach(function(m){if(m.dead)return;rDraw(ctx,b.t,A,[sx(m.x,m.y),sy(m.x,m.y)-24])})}}catch(_){}ctx.restore()}};
  fx.push(b.f);P.beam=b;try{sfx('eqW')}catch(_){}};
 var _st=stUpd;stUpd=function(dt){_st.apply(this,arguments);var b=P.beam;if(!b)return;
  if(P.dead||P.zone=='town'||!held(b)||!sk('m7')){stop();return}
  var cost=12*mpMul('m7')*(1-Math.min(40,(S&&S.mpc)||0)/100)*dt;if(P.mp<cost){stop();mpSay();return}P.mp-=cost;
  b.t+=dt;var ta=aim(),da=Math.atan2(Math.sin(ta-b.a),Math.cos(ta-b.a));b.a+=da*Math.min(1,dt*14);P.face=b.a;b.f.x=P.x;b.f.y=P.y;
  (function(){var cx=Math.cos(b.a),cy=Math.sin(b.a),L=420;for(var d=10;d<=420;d+=6){if(!walk(P.x+cx*d,P.y+cy*d)){L=Math.max(10,d-4);break}}b.L=L})();
  b.tk-=dt;if(b.tk<=0){b.tk=.2;var cx=Math.cos(b.a),cy=Math.sin(b.a),mu=.45+(b.r-1)*.1,hits=[],e0=null,bu=1e9,gF=rG('m7','focus'),gR=rG('m7','refract');
   for(var q=0;q<mon.length;q++){var e=mon[q];if(e.dead)continue;var rx=e.x-P.x,ry=e.y-P.y,u=rx*cx+ry*cy;if(u<0||u>(b.L||420)+e.r*.5)continue;var w=Math.abs(rx*cy-ry*cx);if(w<e.r+14){hits.push(e);if(u<bu){bu=u;e0=e}}}
   if(gF){if(e0&&e0===b.ft)b.fs=(b.fs||0)+1;else{b.ft=e0;b.fs=0}mu*=1+Math.min(.8*gF,.08*b.fs)}
   hits.forEach(function(e){dmg(e,mu,0)});b.e0=e0;b.rf=null;
   if(gR&&e0){var cand=mon.filter(function(m){return !m.dead&&hits.indexOf(m)<0&&hyp(m.x-e0.x,m.y-e0.y)<260}).sort(function(m1,m2){return hyp(m1.x-e0.x,m1.y-e0.y)-hyp(m2.x-e0.x,m2.y-e0.y)}).slice(0,2);b.rf=cand;cand.forEach(function(m){dmg(m,mu*.3*gR,0)})}}};
 if(P.cd.length<7)P.cd.push(0);
})();

