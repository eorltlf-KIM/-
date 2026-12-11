/* BMOVE: 보스 접근기 13종 — 분노 추격 · 거리 비례 쿨 단축 · 3페이즈 연속 사용 · 고품질 예고/타격 이펙트 */
(function(){
 var L=window.BHQL;if(!L||!window.BOSSHQ)return;
 var EC='일식의 군주';
 var CFG={
  '타락한 수도원장 벨라토르':{k:'charge',v:'shield',cd:7,C:'214,120,70'},
  '서리 여왕 글라시아':{k:'charge',v:'ice',cd:6.5,C:'150,205,255'},
  '심해의 무녀 레비아':{k:'charge',v:'water',cd:6.5,C:'90,205,215'},
  '공허의 감시자 네메시스':{k:'charge',v:'void',cd:8,n:3,C:'150,110,255'},
  '용암의 군주 이그니스':{k:'leap',v:'fire',cd:7,C:'255,120,40'},
  '늪의 어머니 모르가':{k:'leap',v:'poison',cd:7.5,C:'150,205,70'},
  '감옥의 군주':{k:'chain',v:'chain',cd:7.5,C:'190,140,235'},
  '심연의 눈 아자토스':{k:'tent',v:'tent',cd:7,C:'215,70,175'},
  '피의 군주 사리엘':{k:'blink',v:'blood',cd:6,C:'235,45,65'},
  '시간의 지배자 크로노스':{k:'blink',v:'time',cd:6,C:'235,195,110'},
  '일식의 화신 녹스':{k:'blink',v:'shadow',cd:5,C:'165,120,255'},
  '종말의 대천사 세라핌':{k:'dive',v:'holy',cd:8.5,C:'255,228,170'},
 };
 CFG[EC]={k:'ec',v:'eclipse',cd:5.5,C:'175,135,255'};
 window.BMOVE={CFG:CFG};
 /* ---------- 공용 ---------- */
 function cl(v){return v<0?0:v>1?1:v}function eo(k){k=cl(k);return 1-(1-k)*(1-k)*(1-k)}function ei(k){k=cl(k);return k*k*k}
 function rgba(C,a){return 'rgba('+C+','+(a<0?0:a>1?1:a).toFixed(3)+')'}
 function rnd(a,b){return a+Math.random()*(b-a)}
 function near(x,y,r){return hyp(P.x-x,P.y-y)<r}
 function FX(x,y,life,dr,o){var f={x:x,y:y,life:life,t:o&&o.dl?-o.dl:0,D:D};f.dr=function(k){if(f.D!==D){f.t=f.life;return}if(k<0)return;dr(k,f)};fx.push(f);return f}
 function LT(x,y,r,col){try{LTS.push([sx(x,y),sy(x,y)-10,r,col||'#fff'])}catch(_){}}
 function rr(c,x,y,w,h,r){r=Math.min(r,h/2,Math.abs(w)/2);c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.arc(x+w-r,y+r,r,-1.5708,1.5708);c.lineTo(x+r,y+h);c.arc(x+r,y+r,r,1.5708,4.7124);c.closePath()}
 function snd(f){try{if(typeof tn=='function'&&AU&&AU.ctx&&AU.on)f()}catch(_){}}
 function phase3(m){var h=m.mh?m.hp/m.mh:1;return m.t.n==EC?h<=.33:h<.3}
 function okAt(x,y,r){try{return walk(x,y,r)}catch(_){return true}}
 /* 벽까지 광선: 갈 수 있는 거리 */
 function ray(x,y,a,len,r){var c=Math.cos(a),s=Math.sin(a),d=0;while(d<len){var n=d+10;if(!okAt(x+c*n,y+s*n,r))break;d=n}return d}
 /* 걸을 수 있는 목적지(실패하면 보스 쪽으로 당김) */
 function spot(m,x,y){var r=m.r*.6;for(var i=0;i<12;i++){var q=i/12,tx=x+(m.x-x)*q,ty=y+(m.y-y)*q;if(okAt(tx,ty,r))return [tx,ty]}return [m.x,m.y]}
 /* ---------- 플레이어 피해/넉백/끌기 ---------- */
 function hitP(m,mul,kbA,kb){if(P.dead||P.inv_t>0)return false;P._mel=m;try{hurt(m.dm*mul,m.l)}finally{P._mel=null}
  if(kb){P._bmKb={vx:Math.cos(kbA)*kb*5,vy:Math.sin(kbA)*kb*5,t:.2}}P.chl=Math.max(P.chl||0,.45);try{if(window.HFX)HFX.heavy(2.4)}catch(_){}return true}
 function golemHit(m,mul){var G=window.GOLEM;if(!G||!(G.hp>0)||!G.onHit)return;try{G.onHit({dm:m.dm*mul,l:m.l,x:m.x,y:m.y,boss:1})}catch(_){}}
 function golemOn(x,y,r){var G=window.GOLEM;return G&&G.hp>0&&hyp(G.x-x,G.y-y)<r+(G.r||22)}
 /* ---------- 지속 장판 ---------- */
 var ZN=[];
 function zone(x,y,r,dur,v,m){var z={x:x,y:y,r:r,dur:dur,t:0,v:v,dm:m.dm,l:m.l,tk:0,D:D,sd:Math.random()*99};ZN.push(z);
  FX(x,y,dur,function(k){drawZone(z,k)});return z}
 function drawZone(z,k){var c=ctx,fi=Math.min(1,z.t*4)*Math.min(1,(z.dur-z.t)*1.6),r=z.r,t=tt+z.sd;if(fi<=0)return;c.save();
  if(z.v=='fire'){LT(z.x,z.y,r*1.6*fi,'#f84');
   var g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(40,8,2,'+.55*fi+')');g.addColorStop(1,'rgba(20,4,2,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();
   c.globalCompositeOperation='lighter';for(var i=0;i<9;i++){var a=i*.698+z.sd,l=r*(.55+.4*((i*37)%10)/10),fl=.5+.5*Math.sin(t*3+i*1.7);c.strokeStyle='rgba(255,'+(90+60*fl|0)+',30,'+(.35+.3*fl)*fi+')';c.lineWidth=2.4;c.beginPath();c.moveTo(0,0);for(var j=1;j<=4;j++){var w=Math.sin(i*9+j*5)*.35;c.lineTo(Math.cos(a+w)*l*j/4,Math.sin(a+w)*l*j/4)}c.stroke()}
   var g2=c.createRadialGradient(0,0,0,0,0,r*.5);g2.addColorStop(0,'rgba(255,140,50,'+.22*fi*(.8+.2*Math.sin(t*5))+')');g2.addColorStop(1,'rgba(255,80,20,0)');c.fillStyle=g2;c.beginPath();c.arc(0,0,r*.5,0,7);c.fill();
   if(Math.random()<.35)sparks.push({x:z.x+rnd(-r,r)*.7,y:z.y+rnd(-r,r)*.7,vx:-rnd(10,30),vy:-rnd(10,30),life:rnd(.5,.9),t:0,c:Math.random()<.6?'#ff8a3a':'#ffd27a',r:rnd(1,2)})}
  else if(z.v=='poison'){LT(z.x,z.y,r*1.3*fi,'#9f4');
   for(var i=0;i<6;i++){var a=t*.35+i*1.047,rx=Math.cos(a)*r*.35,ry=Math.sin(a)*r*.35,rr2=r*(.55+.12*Math.sin(t*1.3+i));var g=c.createRadialGradient(rx,ry,0,rx,ry,rr2);g.addColorStop(0,'rgba(120,170,50,'+.2*fi+')');g.addColorStop(.6,'rgba(70,110,30,'+.12*fi+')');g.addColorStop(1,'rgba(40,70,20,0)');c.fillStyle=g;c.beginPath();c.arc(rx,ry,rr2,0,7);c.fill()}
   c.strokeStyle='rgba(170,220,90,'+.22*fi+')';c.lineWidth=1.2;c.setLineDash([6,10]);c.lineDashOffset=-t*20;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.setLineDash([]);
   if(Math.random()<.3)sparks.push({x:z.x+rnd(-r,r)*.6,y:z.y+rnd(-r,r)*.6,vx:-rnd(8,20),vy:-rnd(8,20),life:rnd(.8,1.3),t:0,c:Math.random()<.5?'#9fcf4a':'#5a7a2a',r:rnd(1.5,3)})}
  else if(z.v=='ice'){var g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(200,235,255,'+.22*fi+')');g.addColorStop(1,'rgba(140,200,255,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();
   c.strokeStyle='rgba(225,245,255,'+.4*fi+')';c.lineWidth=1;for(var i=0;i<5;i++){var a=i*1.26+z.sd;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*r*.8,Math.sin(a)*r*.8);c.stroke()}}
  else if(z.v=='water'){c.strokeStyle='rgba(150,235,240,'+.35*fi+')';c.lineWidth=1.6;for(var i=0;i<3;i++){var q=((t*.8+i/3)%1);c.globalAlpha=(1-q);c.beginPath();c.arc(0,0,r*(.3+.7*q),0,7);c.stroke()}c.globalAlpha=1;
   var g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(40,120,140,'+.25*fi+')');g.addColorStop(1,'rgba(20,80,100,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill()}
  else if(z.v=='void'){LT(z.x,z.y,r*1.2*fi,'#a7f');var g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(10,4,24,'+.7*fi+')');g.addColorStop(.7,'rgba(60,30,130,'+.2*fi+')');g.addColorStop(1,'rgba(60,30,130,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();
   c.globalCompositeOperation='lighter';c.strokeStyle='rgba(170,130,255,'+.35*fi+')';c.lineWidth=1.4;for(var i=0;i<3;i++){c.beginPath();for(var j=0;j<=24;j++){var q=j/24,a=-t*1.6+i*2.09+q*4,rr2=r*(1-q)*.95;c.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2)}c.stroke()}}
  c.restore()}
 function zoneTick(dt){for(var i=ZN.length-1;i>=0;i--){var z=ZN[i];z.t+=dt;if(z.t>=z.dur||z.D!==D||P.zone!='field'){ZN.splice(i,1);continue}
   if(!near(z.x,z.y,z.r+(P.r||12)*.5))continue;z.tk-=dt;
   if(z.v=='ice'||z.v=='water'){P.chl=Math.max(P.chl||0,.3)}
   if(z.v=='poison')P.chl=Math.max(P.chl||0,.3);
   if((z.v=='fire'||z.v=='poison'||z.v=='void')&&z.tk<=0){z.tk=.5;try{hurt(z.dm*(z.v=='fire'?.28:.22),z.l)}catch(_){}}}}
 /* ---------- 예고 그리기 ---------- */
 function tLine(C,len,w,k){var c=ctx,h=w/2;c.save();
  c.fillStyle='rgba(0,0,0,'+(.2+.12*k)+')';rr(c,0,-h,len,w,h);c.fill();
  var g=c.createLinearGradient(0,-h,0,h);g.addColorStop(0,rgba(C,.2+.35*k));g.addColorStop(.25,rgba(C,.07+.08*k));g.addColorStop(.75,rgba(C,.07+.08*k));g.addColorStop(1,rgba(C,.2+.35*k));c.fillStyle=g;rr(c,0,-h,len,w,h);c.fill();
  var pl=Math.max(2,len*eo(k));var g2=c.createLinearGradient(0,0,pl,0);g2.addColorStop(0,rgba(C,.03));g2.addColorStop(1,rgba(C,.24+.3*k));c.fillStyle=g2;rr(c,0,-h*.72,pl,h*1.44,h*.72);c.fill();
  c.globalCompositeOperation='lighter';c.strokeStyle=rgba(C,.45+.45*k);c.lineWidth=2.4;c.setLineDash([12,7]);c.lineDashOffset=-tt*110;c.beginPath();c.moveTo(h*.6,-h);c.lineTo(len-h*.6,-h);c.moveTo(h*.6,h);c.lineTo(len-h*.6,h);c.stroke();c.setLineDash([]);
  var n=Math.max(3,Math.round(len/70));c.lineWidth=3;c.lineJoin='round';c.lineCap='round';for(var i=0;i<n;i++){var x=((i/n+tt*1.3)%1)*len,e=Math.sin(Math.PI*x/len);c.strokeStyle=rgba(C,(.25+.6*k)*e);c.beginPath();c.moveTo(x-w*.18,-h*.5);c.lineTo(x+w*.06,0);c.lineTo(x-w*.18,h*.5);c.stroke()}
  c.strokeStyle=rgba(C,.35+.5*k);c.lineWidth=2;c.beginPath();c.arc(len,0,h*1.05,-1.2,1.2);c.stroke();
  if(k>.82){var q=(k-.82)/.18;c.strokeStyle=rgba(C,.5*(1-q));c.lineWidth=3;rr(c,-q*6,-h-q*6,len+q*12,w+q*12,h+q*6);c.stroke()}
  c.restore()}
 function tCirc(C,r,k,v){var c=ctx;c.save();
  var g0=c.createRadialGradient(0,0,r*.2,0,0,r*1.15);g0.addColorStop(0,'rgba(0,0,0,'+(.12+.18*k)+')');g0.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g0;c.beginPath();c.arc(0,0,r*1.15,0,7);c.fill();
  var g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,rgba(C,.03));g.addColorStop(.75,rgba(C,.1+.12*k));g.addColorStop(1,rgba(C,.22+.3*k));c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();
  var ir=r*eo(k);c.fillStyle=rgba(C,.1+.16*k);c.beginPath();c.arc(0,0,ir,0,7);c.fill();
  c.globalCompositeOperation='lighter';c.strokeStyle=rgba(C,.25+.35*k);c.lineWidth=1.4;c.beginPath();c.arc(0,0,ir,0,7);c.stroke();
  c.strokeStyle=rgba(C,.55+.4*k);c.lineWidth=3;c.beginPath();c.arc(0,0,r,0,7);c.stroke();
  var cr=r*(1+.9*(1-k));c.strokeStyle=rgba(C,.45*k);c.lineWidth=1.4;c.beginPath();c.arc(0,0,cr,0,7);c.stroke();
  c.save();c.rotate(tt*.7*(v=='time'?-1:1));c.strokeStyle=rgba(C,.3+.4*k);c.lineWidth=2;for(var i=0;i<16;i++){var a=i/16*6.2832;c.beginPath();c.moveTo(Math.cos(a)*r*.86,Math.sin(a)*r*.86);c.lineTo(Math.cos(a)*r*(i%4?.93:.98),Math.sin(a)*r*(i%4?.93:.98));c.stroke()}c.restore();
  if(v=='time'){c.strokeStyle=rgba(C,.55+.3*k);c.lineCap='round';c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(-1.57+k*6.28)*r*.7,Math.sin(-1.57+k*6.28)*r*.7);c.stroke();c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(-1.57+k*.52)*r*.45,Math.sin(-1.57+k*.52)*r*.45);c.stroke();for(var i=0;i<12;i++){var a=i/12*6.2832;c.fillStyle=rgba(C,.5*k+.2);c.beginPath();c.arc(Math.cos(a)*r*.78,Math.sin(a)*r*.78,2.2,0,7);c.fill()}}
  else if(v=='blood'){for(var i=0;i<7;i++){var a=i*.9+1.3,l=r*(.3+.5*eo(k)*((i*13)%7)/7);c.fillStyle=rgba(C,.25+.3*k);c.beginPath();c.arc(Math.cos(a)*l,Math.sin(a)*l,3+2*k,0,7);c.fill()}}
  else if(v=='shadow'||v=='eclipse'){c.strokeStyle=rgba(C,.3+.3*k);c.lineWidth=1.5;for(var i=0;i<3;i++){c.beginPath();for(var j=0;j<=20;j++){var q=j/20,a=tt*2+i*2.09+q*3.4,rr2=r*(1-q*.85);c.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2)}c.stroke()}}
  else if(v=='holy'){c.strokeStyle=rgba(C,.35+.4*k);c.lineWidth=2;for(var i=0;i<4;i++){var a=i*1.5708+tt*.3;c.beginPath();c.moveTo(Math.cos(a)*r*.2,Math.sin(a)*r*.2);c.lineTo(Math.cos(a)*r*.7,Math.sin(a)*r*.7);c.stroke()}c.beginPath();c.arc(0,0,r*.2,0,7);c.stroke()}
  else if(v=='tent'){for(var i=0;i<6;i++){var a=i*1.047+Math.sin(tt*2+i)*.3,l=r*(.5+.3*Math.sin(tt*3+i*2));c.strokeStyle='rgba(30,6,24,'+(.5+.3*k)+')';c.lineWidth=7*(1-.3*Math.sin(tt*4+i));c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(Math.cos(a+.6)*l*.6,Math.sin(a+.6)*l*.6,Math.cos(a)*l,Math.sin(a)*l);c.stroke()}}
  if(k>.85){var q=(k-.85)/.15;c.strokeStyle=rgba(C,.6*(1-q));c.lineWidth=4;c.beginPath();c.arc(0,0,r*(1+q*.08),0,7);c.stroke()}
  c.restore()}
 /* ---------- 타격 이펙트 ---------- */
 var DUST={shield:'110,96,86',ice:'200,230,255',water:'120,200,210',void:'60,40,110',fire:'90,60,50',poison:'90,120,50',blood:'120,20,30',time:'180,150,100',shadow:'30,20,50',holy:'230,215,180',eclipse:'40,28,60',chain:'90,80,90',tent:'60,20,50'};
 var SPK={shield:['#d07a3a','#5a4a40','#ffc070'],ice:['#e8f8ff','#9fd8ff','#5aa0e0'],water:['#bff4ff','#5ad0dc','#2a8a9a'],void:['#c8a8ff','#6a4ad0','#2a1a50'],fire:['#ffb050','#ff6a20','#ffe0a0'],poison:['#b8e060','#6a9a2a','#3a5a1a'],blood:['#ff4a5a','#a01020','#5a0810'],time:['#ffe0a0','#c8a060','#7a6040'],shadow:['#a080ff','#2a1a40','#000'],holy:['#fff4d8','#ffe0a0','#d8c090'],eclipse:['#ffd27a','#8a6ad8','#1a1028'],chain:['#c8b0e8','#5a4a6a','#2a2030'],tent:['#e060b0','#5a1040','#200818']};
 function cracks(x,y,R,v,life,glowC){var n=7+(R>100?3:0),rays=[];for(var i=0;i<n;i++){var a=i/n*6.2832+rnd(-.25,.25),pts=[[0,0]],l=R*rnd(.55,1.05),ca=a;for(var j=1;j<=5;j++){ca+=rnd(-.4,.4);pts.push([Math.cos(ca)*l*j/5,Math.sin(ca)*l*j/5])}rays.push(pts)}
  FX(x,y,life,function(k){var c=ctx,fi=Math.min(1,(1-k)*3);c.save();c.lineCap='round';c.lineJoin='round';
   for(var i=0;i<rays.length;i++){var p=rays[i],m2=Math.min(p.length,1+Math.ceil(eo(k*6)*5));c.strokeStyle='rgba(8,5,4,'+.75*fi+')';c.lineWidth=3.2;c.beginPath();c.moveTo(p[0][0],p[0][1]);for(var j=1;j<m2;j++)c.lineTo(p[j][0],p[j][1]);c.stroke();
    if(glowC){c.globalCompositeOperation='lighter';c.strokeStyle=rgba(glowC,.6*fi*(1-k*.5));c.lineWidth=1.3;c.stroke();c.globalCompositeOperation='source-over'}}
   c.restore()})}
 function puffs(x,y,R,v,n){var C=DUST[v]||'100,90,80';for(var i=0;i<n;i++){(function(){var a=rnd(0,6.28),d=rnd(.2,.9)*R,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d,r0=rnd(6,12),r1=r0+rnd(16,34),lf=rnd(.6,1.1),dx=Math.cos(a)*rnd(14,40),dy=Math.sin(a)*rnd(14,40),al=rnd(.14,.24);
   FX(px,py,lf,function(k){var c=ctx,e=eo(k),r=r0+(r1-r0)*e,ox=dx*e,oy=dy*e;var g=c.createRadialGradient(ox,oy,0,ox,oy,r);g.addColorStop(0,rgba(C,al*(1-k)));g.addColorStop(1,rgba(C,0));c.fillStyle=g;c.beginPath();c.arc(ox,oy,r,0,7);c.fill()},{dl:rnd(0,.08)})})()}}
 function debris(x,y,R,v,n){var cs=SPK[v]||SPK.shield;for(var i=0;i<n;i++){var a=rnd(0,6.28),sp=rnd(60,200)*(R/100);sparks.push({x:x+Math.cos(a)*R*.2,y:y+Math.sin(a)*R*.2,vx:Math.cos(a)*sp-rnd(10,50),vy:Math.sin(a)*sp-rnd(10,50),life:rnd(.4,.9),t:0,c:cs[i%cs.length],r:rnd(1,2.6)})}}
 function shock(x,y,R,C,str){FX(x,y,.6,function(k){var c=ctx,e=eo(k);c.save();LT(x,y,R*2*(1-k),'#fff');
   var g=c.createRadialGradient(0,0,0,0,0,R*(.5+.6*e));g.addColorStop(0,rgba(C,.35*str*(1-k)*(1-k)));g.addColorStop(1,rgba(C,0));c.globalCompositeOperation='lighter';c.fillStyle=g;c.beginPath();c.arc(0,0,R*(.5+.6*e),0,7);c.fill();
   c.strokeStyle=rgba(C,.75*str*Math.pow(1-k,1.4));c.lineWidth=7*(1-k)+1;c.beginPath();c.arc(0,0,R*(.35+.85*e),0,7);c.stroke();
   var e2=eo(Math.max(0,k-.1)/.9);c.strokeStyle='rgba(255,255,255,'+(.25*str*Math.pow(1-k,2))+')';c.lineWidth=3*(1-k)+.5;c.beginPath();c.arc(0,0,R*(.2+1.05*e2),0,7);c.stroke();
   c.restore()})}
 function impact(m,x,y,R,v,C,big){shock(x,y,R,C,big?1:.8);var gl=v=='fire'?'255,140,50':v=='eclipse'?'255,210,120':v=='void'?'170,130,255':v=='blood'?'235,45,65':v=='holy'?'255,235,190':null;cracks(x,y,R*.95,v,1.4,gl);puffs(x,y,R,v,big?9:6);debris(x,y,R,v,big?26:16);
  if(v=='ice'){for(var i=0;i<8;i++)(function(i){var a=i/8*6.28+rnd(-.2,.2),l=R*rnd(.5,.85),h=rnd(14,26);FX(x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.5,1.1,function(k){var c=ctx,g=eo(k*4),fi=Math.min(1,(1-k)*3);c.save();c.rotate(a);c.fillStyle='rgba(210,240,255,'+.5*fi+')';c.strokeStyle='rgba(255,255,255,'+.6*fi+')';c.lineWidth=1;c.beginPath();c.moveTo(0,-h*.25*g);c.lineTo(h*g,0);c.lineTo(0,h*.25*g);c.closePath();c.fill();c.stroke();c.restore()})})(i)}
  if(v=='holy'){for(var i=0;i<14;i++)sparks.push({x:x+rnd(-R,R)*.6,y:y+rnd(-R,R)*.6,vx:-rnd(10,40),vy:-rnd(10,40),life:rnd(.9,1.5),t:0,c:i%3?'#fff2d0':'#e8d098',r:rnd(1.4,2.6)})}
  try{if(near(x,y,800)){sfx('boom');snd(function(){tn(52,.45,'sine',.2,{to:28});ns(.4,.08,{f0:600,f1:80,ft:'lowpass'})})}}catch(_){}
  try{if(window.HFX&&near(x,y,700))HFX.heavy(big?2.2:1.6)}catch(_){}}
 /* ---------- 잔상(스냅샷) ---------- */
 var POOL=[];
 function snap(m,B,tint,a0,life,X,Yg,o){var S=L.last;if(!S||!L.OC)return;var Z=S.Z,h=Math.ceil(Z/2),c=POOL.pop()||document.createElement('canvas');if(c.width!==h){c.width=c.height=h}var x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.filter='none';x.clearRect(0,0,h,h);x.drawImage(L.OC,0,0,Z,Z,0,0,h,h);x.globalCompositeOperation='source-atop';x.fillStyle=tint;x.fillRect(0,0,h,h);
  var pg=ctx.getTransform().transformPoint(new DOMPoint(X,Yg));var g={c:c,wx:m.x,wy:m.y,ox:S.x0-pg.x,oy:S.y0-pg.y,Z:Z,t:0,life:life,a0:a0};if(o)for(var q in o)g[q]=o[q];B.gh.push(g);return g}
 function drawGhosts(m,B){if(!B.gh.length)return;var main=ctx,T=main.getTransform();main.save();main.setTransform(1,0,0,1,0,0);
  for(var i=0;i<B.gh.length;i++){var g=B.gh[i],k=g.t/g.life;if(k>=1||g.hold)continue;var al=g.fade?g.fade(k):g.a0*Math.pow(1-k,1.6);if(al<=.01)continue;var q=T.transformPoint(new DOMPoint(sx(g.wx,g.wy),sy(g.wx,g.wy)));main.globalAlpha=al;main.drawImage(g.c,q.x+g.ox,q.y+g.oy,g.Z,g.Z)}
  main.restore()}
 function ghostTick(B,dt){for(var i=B.gh.length-1;i>=0;i--){var g=B.gh[i];g.t+=dt;if(g.t>=g.life){if(POOL.length<10)POOL.push(g.c);B.gh.splice(i,1)}}}
 /* ---------- 보스에 붙는 오버레이 ---------- */
 function scrDir(a){var dx=Math.cos(a),dy=Math.sin(a);return [(dx-dy)*IX,(dx+dy)*IY]}
 function preOver(m,B,A,X,Y,s){var c=ctx;
  if(A&&A.k=='charge'&&A.ph=='go'){var sd=scrDir(A.a),C=A.C;c.save();c.globalCompositeOperation='lighter';c.lineCap='round';for(var i=0;i<7;i++){var off=(i-3)*9,ln=60+((i*37)%5)*18,y0=Y-30-((i*23)%60);c.strokeStyle=rgba(C,.08+.05*(i%3));c.lineWidth=2+((i*7)%3);c.beginPath();c.moveTo(X-sd[0]*20+off*.4,y0+off*.3);c.lineTo(X-sd[0]*(20+ln)+off*.4,y0-sd[1]*ln+off*.3);c.stroke()}c.restore()}
  if(A&&A.k=='dive'&&A.lift>40){var C=A.C,h=Math.min(520,A.lift+80);c.save();c.globalCompositeOperation='lighter';var g=c.createLinearGradient(0,Y-h,0,Y);g.addColorStop(0,rgba(C,0));g.addColorStop(1,rgba(C,A.ph=='go'?.28:.1));c.fillStyle=g;c.fillRect(X-16,Y-h,32,h);c.restore()}
  if(A&&A.k=='leap'&&A.lift>4){var C=A.C;c.save();c.globalCompositeOperation='lighter';c.strokeStyle=rgba(C,.12);c.lineWidth=3;for(var i=0;i<4;i++){c.beginPath();c.moveTo(X-20+i*13,Y-A.lift-40+i*6);c.lineTo(X-20+i*13-A.vx*.04,Y-A.lift-40+i*6+30+A.lift*.15);c.stroke()}c.restore()}}
 function postOver(m,B,A,X,Y,s){var c=ctx;if(!A)return;
  if(A.k=='chain'&&(A.ph=='go'||A.ph=='pull'||A.ph=='back')){var hx=sx(A.hx,A.hy),hy=sy(A.hx,A.hy)-26,bx=X+(hx>X?18:-18),by=Y-62,dx=hx-bx,dy=hy-by,L2=Math.hypot(dx,dy),n=Math.max(2,L2/11|0),an=Math.atan2(dy,dx),sag=Math.min(30,L2*.06)*(A.ph=='go'?.3:1);
   c.save();c.lineCap='round';for(var i=0;i<n;i++){var q=i/n,px=bx+dx*q,py=by+dy*q+Math.sin(q*Math.PI)*sag;c.save();c.translate(px,py);c.rotate(an+(i%2?1.5708:0)*.0);c.strokeStyle=i%2?'#3a3242':'#57506a';c.lineWidth=i%2?2.4:3.2;c.beginPath();if(i%2){c.moveTo(-4,0);c.lineTo(4,0)}else c.ellipse(0,0,6,3.4,0,0,7);c.stroke();c.restore()}
   c.globalCompositeOperation='lighter';c.strokeStyle=rgba(A.C,.18);c.lineWidth=6;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+dx/2,by+dy/2+sag*2,hx,hy);c.stroke();c.globalCompositeOperation='source-over';
   c.translate(hx,hy);c.rotate(an);c.fillStyle='#2a2430';c.strokeStyle='#8a7aa8';c.lineWidth=1.2;c.beginPath();c.moveTo(14,0);c.lineTo(-4,-9);c.lineTo(0,0);c.lineTo(-4,9);c.closePath();c.fill();c.stroke();c.restore();LT(A.hx,A.hy,90,'#c8f')}
  if(A.k=='tent'&&A.ph!='tele'){var k=A.ph=='go'?cl(A.t/.25):A.ph=='pull'?1:1-cl(A.t/.45);for(var i=0;i<A.tn.length;i++){var T2=A.tn[i],tx=A.ph=='pull'?P.x+T2.ox*.25:T2.x,ty=A.ph=='pull'?P.y+T2.oy*.25:T2.y,X2=sx(tx,ty),Y2=sy(tx,ty),h=T2.h*eo(k),sw=Math.sin(tt*6+i*1.7)*14*k,gx=sx(T2.x,T2.y),gy=sy(T2.x,T2.y);if(h<2)continue;
    c.save();c.lineCap='round';var seg=14,pts=[];for(var j=0;j<=seg;j++){var q=j/seg;pts.push([gx+(X2-gx)*q+Math.sin(q*3.2+tt*5+i)*sw*q,gy+(Y2-gy)*q-h*Math.sin(q*1.5708)])}
     c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(gx,gy,16,7,0,0,7);c.fill();
     for(var j=1;j<=seg;j++){var q=j/seg,w=(1-q)*20+3;c.strokeStyle='#1e0618';c.lineWidth=w+3;c.beginPath();c.moveTo(pts[j-1][0],pts[j-1][1]);c.lineTo(pts[j][0],pts[j][1]);c.stroke()}
     for(var j=1;j<=seg;j++){var q=j/seg,w=(1-q)*20+3;c.strokeStyle=j%2?'#4a1238':'#5a1844';c.lineWidth=w;c.beginPath();c.moveTo(pts[j-1][0],pts[j-1][1]);c.lineTo(pts[j][0],pts[j][1]);c.stroke()}
     c.globalCompositeOperation='lighter';for(var j=1;j<=seg;j++){var q=j/seg,w=(1-q)*20+3;c.strokeStyle='rgba(235,110,190,'+(.22*(1-q*.5))+')';c.lineWidth=Math.max(1,w*.25);c.beginPath();c.moveTo(pts[j-1][0]-w*.28,pts[j-1][1]);c.lineTo(pts[j][0]-w*.28,pts[j][1]);c.stroke();if(j%2==0&&q<.85){c.fillStyle='rgba(255,140,210,.35)';c.beginPath();c.arc(pts[j][0]+w*.22,pts[j][1],Math.max(1.2,w*.16),0,7);c.fill()}}c.restore()}LT(A.tx,A.ty,140,'#c4a')}
  if(A.k=='blink'&&A.v=='time'&&A.ph=='tele'){var X3=sx(P.x,P.y),Y3=sy(P.x,P.y)-24,k=cl(A.t/A.T);c.save();c.globalCompositeOperation='lighter';c.strokeStyle=rgba(A.C,.35*(1-k*.5));c.lineWidth=1.5;c.setLineDash([4,6]);c.lineDashOffset=tt*20;c.beginPath();c.ellipse(X3,Y3+20,46,23,0,0,7);c.stroke();c.setLineDash([]);c.restore()}}
 /* ---------- 접근기 시작 ---------- */
 function kindOf(m,c){if(c.k!='ec')return c;var h=m.mh?m.hp/m.mh:1;return h>.66?{k:'charge',v:'eclipse',C:c.C}:h>.33?{k:'leap',v:'eclipse',C:c.C}:{k:'blink',v:'eclipse',C:c.C}}
 function start(m,c,B){var K=kindOf(m,c),p3=phase3(m),T=p3?.5:Math.max(.55,.7-.15*((m._bs&&m._bs.t)||0)),dd=hyp(P.x-m.x,P.y-m.y),A={k:K.k,v:K.v,C:K.C,ph:'tele',t:0,T:T,x:m.x,y:m.y,p3:p3,second:!!B.sec};B.sec=0;
  if(A.k=='charge'){A.n=c.n||1;A.i=0;aimCharge(m,A,dd,A.n>1?320:640)}
  else if(A.k=='leap'){var a=Math.atan2(P.y-m.y,P.x-m.x),l=Math.min(dd,560),s0=spot(m,m.x+Math.cos(a)*l,m.y+Math.sin(a)*l);A.sx=m.x;A.sy=m.y;A.tx=s0[0];A.ty=s0[1];A.R=A.v=='eclipse'?130:115;A.lift=0;A.vx=0;
   A.f=FX(A.tx,A.ty,T,function(k){tCirc(A.C,A.R,k,A.v);LT(A.tx,A.ty,A.R*1.4,'#f84')});snd(function(){tn(80,.5,'sawtooth',.04,{to:140});ns(.5,.05,{f0:200,f1:700})})}
  else if(A.k=='blink'){var a=Math.atan2(P.y-m.y,P.x-m.x),s0=spot(m,P.x+Math.cos(a)*85,P.y+Math.sin(a)*85);A.tx=s0[0];A.ty=s0[1];A.R=A.v=='eclipse'?110:100;
   if(A.v=='time'){P.chl=Math.max(P.chl||0,T+.15);txt(P.x,P.y-60,'시간 정지','#f0d090');snd(function(){for(var i=0;i<5;i++)tn(1800,.04,'square',.025,{at:i*.11})})}
   else snd(function(){tn(700,.35,'sine',.05,{to:150});ns(.3,.05,{f0:2600,f1:500,ft:'highpass'})});
   if(A.v=='shadow'||A.v=='eclipse')B.wclone=1;A.f=FX(A.tx,A.ty,T,function(k){tCirc(A.C,A.R,k,A.v=='eclipse'?'shadow':A.v);LT(A.tx,A.ty,A.R*1.4,'#c8f')});
   for(var i=0;i<14;i++){var aa=rnd(0,6.28);sparks.push({x:m.x+Math.cos(aa)*40,y:m.y+Math.sin(aa)*40,vx:-Math.cos(aa)*60-30,vy:-Math.sin(aa)*60-30,life:rnd(.4,.7),t:0,c:(SPK[A.v]||SPK.shadow)[i%3],r:rnd(1.2,2.4)})}}
  else if(A.k=='dive'){A.tx=P.x;A.ty=P.y;A.R=120;A.lift=0;A.sx=m.x;A.sy=m.y;A.f=FX(A.tx,A.ty,T*1.25,function(k,f){f.x=A.tx;f.y=A.ty;tCirc(A.C,A.R,k,'holy');LT(A.tx,A.ty,A.R*1.5,'#ffe')});A.T=T*1.25;snd(function(){ns(.6,.06,{f0:500,f1:3000});tn(440,.6,'sine',.04,{to:880})})}
  else if(A.k=='chain'){A.a=Math.atan2(P.y-m.y,P.x-m.x);A.len=ray(m.x,m.y,A.a,640,8);A.f=FX(m.x,m.y,T,function(k,f){var c=ctx;c.save();c.rotate(A.a);var fl=.5+.5*Math.sin(tt*30);c.fillStyle='rgba(0,0,0,'+(.18+.1*k)+')';rr(c,m.r,-18,A.len-m.r,36,18);c.fill();var g=c.createLinearGradient(0,-18,0,18);g.addColorStop(0,rgba(A.C,.22+.3*k));g.addColorStop(.5,rgba(A.C,.05+.08*k));g.addColorStop(1,rgba(A.C,.22+.3*k));c.fillStyle=g;rr(c,m.r,-18,A.len-m.r,36,18);c.fill();c.globalCompositeOperation='lighter';c.strokeStyle=rgba(A.C,(.35+.5*k)*(.75+.25*fl));c.lineWidth=2.6;c.setLineDash([4,8]);c.lineDashOffset=-tt*160;c.beginPath();c.moveTo(m.r,0);c.lineTo(A.len,0);c.stroke();c.setLineDash([]);c.strokeStyle=rgba(A.C,.5+.4*k);c.lineWidth=2;c.beginPath();c.moveTo(A.len-14,-12);c.lineTo(A.len,0);c.lineTo(A.len-14,12);c.stroke();c.restore();LT(m.x+Math.cos(A.a)*A.len*.5,m.y+Math.sin(A.a)*A.len*.5,A.len*.4,'#c8f')});
   snd(function(){for(var i=0;i<6;i++)tn(900+i*60,.05,'square',.02,{at:i*.07})})}
  else if(A.k=='tent'){A.tx=P.x;A.ty=P.y;A.R=85;A.f=FX(A.tx,A.ty,T,function(k){tCirc(A.C,A.R,k,'tent');LT(A.tx,A.ty,A.R*1.4,'#c4a')});snd(function(){tn(60,.6,'sawtooth',.05,{to:45});ns(.6,.05,{f0:150,f1:400,ft:'lowpass'})})}
  B.act=A;return A}
 function aimCharge(m,A,dd,cap){A.a=Math.atan2(P.y-m.y,P.x-m.x);A.len=Math.max(60,ray(m.x,m.y,A.a,Math.min(dd+140,cap),m.r*.6));A.w=m.r*2+26;A.x0=m.x;A.y0=m.y;A.hit=0;var Tt=A.i>0?.3:A.T;A.Tc=Tt;A.t=0;A.ph='tele';
  A.f=FX(m.x,m.y,Tt,function(k){var c=ctx;c.save();c.rotate(A.a);tLine(A.C,A.len,A.w,k);c.restore();LT(A.x0+Math.cos(A.a)*A.len*.5,A.y0+Math.sin(A.a)*A.len*.5,A.len*.45,'#f84')});
  snd(function(){tn(70,.45,'sawtooth',.05,{to:120});ns(.35,.04,{f0:300,f1:900})})}
 /* ---------- 진행 ---------- */
 function finish(m,c,B){var A=B.act;B.act=null;m._lift=0;m._alpha=null;if(A&&A.f)A.f.t=A.f.life;
  if(phase3(m)&&!A.second){B.sec=1;B.cd=.35}else{B.cd=c.cd*(A&&A.second?1.1:1)*(1-((m._bs&&m._bs.cd)||0));try{if(window.bsCombo)bsCombo(m,A)}catch(_){}}m.ac=.35}
 function cancel(m,B){if(B.act&&B.act.f)B.act.f.t=B.act.f.life;B.act=null;m._lift=0;m._alpha=null;if(P._bmPull&&P._bmPull.m===m)P._bmPull=null}
 function step(m,c,B,A,dt){A.t+=dt;var T=A.T;
  if(A.k=='charge'){
   if(A.ph=='tele'){m.ac=Math.max(.04,.4-.36*cl(A.t/.3));if(A.t>=A.Tc){A.ph='go';A.t=0;A.dur=Math.max(.12,A.len/1500);A.gt=0;A.tr=0;snd(function(){ns(.35,.13,{f0:400,f1:2600});tn(120,.3,'sawtooth',.04,{to:60})})}}
   else if(A.ph=='go'){m.ac=.95;var q=cl(A.t/A.dur),e=1-(1-q)*(1-q),px=A.x0+Math.cos(A.a)*A.len*e,py=A.y0+Math.sin(A.a)*A.len*e;
    if(golemOn(px,py,m.r+6)){golemHit(m,2.5);txt(px,py-80,'돌골렘이 막아냈다!','#c8c0b0');A.x=px;A.y=py;impact(m,px+Math.cos(A.a)*m.r,py+Math.sin(A.a)*m.r,90,A.v,A.C,0);A.ph='rec';A.t=0;A.rd=.5;return}
    A.x=px;A.y=py;A.gt-=dt;if(A.gt<=0){A.gt=.035;B.wsnap=1}
    A.tr+=A.len*(e-(A.pe||0));A.pe=e;if(A.tr>40){A.tr=0;
     if(A.v=='ice')zone(px,py,46,3.2,'ice',m);else if(A.v=='water')zone(px,py,50,2.6,'water',m);else if(A.v=='void')zone(px,py,44,2.4,'void',m);
     puffs(px,py,30,A.v,1);if(A.v=='eclipse'||A.v=='fire')debris(px,py,40,A.v,4)}
    if(!A.hit&&hyp(P.x-px,P.y-py)<m.r+(P.r||12)+16){A.hit=1;hitP(m,1.5,A.a,A.v=='shield'?260:200);debris(P.x,P.y,50,A.v,10)}
    if(q>=1){A.ph='rec';A.t=0;A.rd=A.i<A.n-1?.12:.45;var ex=px+Math.cos(A.a)*m.r,ey=py+Math.sin(A.a)*m.r;
     if(A.v=='water'){impact(m,ex,ey,110,A.v,A.C,0);if(near(ex,ey,110+12))hitP(m,.6,Math.atan2(P.y-ey,P.x-ex),200)}
     else if(A.v=='ice'){impact(m,ex,ey,80,A.v,A.C,0)}
     else impact(m,ex,ey,A.v=='void'&&A.i<A.n-1?60:85,A.v,A.C,0)}}
   else{m.ac=.6;if(A.t>=A.rd){A.i++;if(A.i<A.n&&!P.dead){aimCharge(m,A,hyp(P.x-m.x,P.y-m.y),320)}else finish(m,c,B)}}}
  else if(A.k=='leap'){var cr=T*.38;
   if(A.ph=='tele'&&A.t<cr){m.ac=Math.max(.04,.4-.36*cl(A.t/.25));A.x=A.sx;A.y=A.sy}
   else if(A.ph=='tele'){var e=cl((A.t-cr)/(T-cr)),ee=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2,px=A.sx+(A.tx-A.sx)*ee,py=A.sy+(A.ty-A.sy)*ee,H=150+hyp(A.tx-A.sx,A.ty-A.sy)*.25;A.vx=(sx(px,py)-sx(A.x,A.y))/Math.max(dt,.001);A.x=px;A.y=py;A.lift=Math.sin(Math.PI*e)*H;m._lift=A.lift;m.ac=.6;
    if(!A.up){A.up=1;puffs(A.sx,A.sy,50,A.v,5);debris(A.sx,A.sy,40,A.v,10);snd(function(){ns(.3,.1,{f0:300,f1:1600})})}
    A.gt=(A.gt||0)-dt;if(A.gt<=0){A.gt=.05;B.wsnap=1}
    if(e>=1){m._lift=0;A.lift=0;A.ph='rec';A.t=0;A.rd=.5;m.ac=.95;impact(m,A.tx,A.ty,A.R,A.v,A.C,1);
     if(near(A.tx,A.ty,A.R+(P.r||12)))hitP(m,1.5,Math.atan2(P.y-A.ty,P.x-A.tx),220);if(golemOn(A.tx,A.ty,A.R))golemHit(m,2);
     if(A.v=='fire')zone(A.tx,A.ty,A.R*.95,3,'fire',m);else if(A.v=='poison')zone(A.tx,A.ty,A.R*1.1,3.5,'poison',m);else if(A.v=='eclipse')zone(A.tx,A.ty,A.R*.8,2.4,'void',m)}}
   else{m.ac=Math.max(.5,m.ac);if(A.t>=A.rd)finish(m,c,B)}}
  else if(A.k=='blink'){
   if(A.ph=='tele'){var k=A.t/T;
    if(k<.3){m._alpha=1-k/.3;m.ac=.2;if(Math.random()<.6)sparks.push({x:A.x+rnd(-30,30),y:A.y+rnd(-30,30),vx:-rnd(20,50),vy:-rnd(20,50),life:.6,t:0,c:(SPK[A.v]||SPK.shadow)[Math.random()*3|0],r:rnd(1.4,2.6)})}
    else if(k<.72){m._alpha=0;m.ac=.6;if(!A.mv){A.mv=1;puffs(A.x,A.y,40,A.v,4)}A.x=A.tx;A.y=A.ty}
    else{m._alpha=(k-.72)/.28;A.x=A.tx;A.y=A.ty;m.ac=.06;if(Math.random()<.7)sparks.push({x:A.tx+rnd(-40,40),y:A.ty+rnd(-40,40),vx:rnd(-20,20),vy:rnd(-20,20),life:.5,t:0,c:(SPK[A.v]||SPK.shadow)[Math.random()*3|0],r:rnd(1.4,2.6)})}
    if(A.t>=T){m._alpha=null;m.ac=.95;A.ph='rec';A.t=0;A.rd=.45;impact(m,A.tx,A.ty,A.R,A.v,A.C,1);if(near(A.tx,A.ty,A.R+(P.r||12)))hitP(m,1.5,Math.atan2(P.y-A.ty,P.x-A.tx),200);if(golemOn(A.tx,A.ty,A.R))golemHit(m,2);if(A.v=='blood')zone(A.tx,A.ty,A.R*.7,1.6,'void',m)}}
   else{m.ac=Math.max(.5,m.ac);if(A.t>=A.rd)finish(m,c,B)}}
  else if(A.k=='dive'){var k=A.t/A.T;
   if(A.ph=='tele'&&k<.32){var e=ei(k/.32);A.lift=e*700;m._lift=A.lift;m._alpha=1-Math.max(0,(k-.2)/.12);A.x=A.sx;A.y=A.sy;m.ac=.5;if(!A.up){A.up=1;puffs(A.sx,A.sy,60,'holy',6);debris(A.sx,A.sy,50,'holy',12)}}
   else if(A.ph=='tele'&&k<.82){m._alpha=0;m.ac=.6;A.lift=700;m._lift=700;if(k<.62){A.tx+=(P.x-A.tx)*Math.min(1,dt*6);A.ty+=(P.y-A.ty)*Math.min(1,dt*6)}A.x=A.tx;A.y=A.ty;var s0=spot(m,A.tx,A.ty);A.x=s0[0];A.y=s0[1]}
   else if(A.ph=='tele'){var e=ei((k-.82)/.18);A.lift=700*(1-e);m._lift=A.lift;m._alpha=Math.min(1,(k-.82)/.06);m.ac=.95;B.wsnap=1;
    if(k>=1){A.lift=0;m._lift=0;m._alpha=null;A.ph='rec';A.t=0;A.rd=.5;impact(m,A.x,A.y,A.R,'holy',A.C,1);if(near(A.x,A.y,A.R+(P.r||12)))hitP(m,1.5,Math.atan2(P.y-A.y,P.x-A.x),230);if(golemOn(A.x,A.y,A.R))golemHit(m,2)}}
   if(A.ph=='rec'){m.ac=Math.max(.5,m.ac);if(A.t>=A.rd)finish(m,c,B)}}
  else if(A.k=='chain'){
   if(A.ph=='tele'){m.ac=Math.max(.04,.4-.36*cl(A.t/.3));if(A.t>=T){A.ph='go';A.t=0;A.hd=m.r;A.hx=m.x;A.hy=m.y;snd(function(){ns(.25,.1,{f0:1500,f1:4000});for(var i=0;i<4;i++)tn(1400,.04,'square',.02,{at:i*.04})})}}
   else if(A.ph=='go'){m.ac=.95;A.hd+=1300*dt;var hx=m.x+Math.cos(A.a)*A.hd,hy=m.y+Math.sin(A.a)*A.hd;A.hx=hx;A.hy=hy;
    if(golemOn(hx,hy,8)){golemHit(m,1.5);A.ph='back';A.t=0;debris(hx,hy,40,'chain',10)}
    else if(hyp(P.x-hx,P.y-hy)<(P.r||12)+22&&P.inv_t<=0&&!P.dead){A.ph='pull';A.t=0;hitP(m,1.0,0,0);P._bmPull={m:m,d:m.r+46,t:0,dur:.38};txt(P.x,P.y-60,'끌려간다!','#d0b0ff');debris(hx,hy,40,'chain',12);snd(function(){tn(200,.25,'sawtooth',.06,{to:90})})}
    else if(A.hd>=A.len){A.ph='back';A.t=0}}
   else if(A.ph=='pull'){m.ac=.6;A.hx=P.x;A.hy=P.y;if(A.t>=.4){A.ph='rec';A.t=0;A.rd=.4;m.ac=.95;var ex=m.x+Math.cos(A.a)*(m.r+30),ey=m.y+Math.sin(A.a)*(m.r+30);shock(ex,ey,80,A.C,.8);debris(ex,ey,60,'chain',14);if(near(ex,ey,80+12))hitP(m,.8,A.a,160)}}
   else if(A.ph=='back'){A.hd=Math.max(m.r,A.hd-1600*dt);A.hx=m.x+Math.cos(A.a)*A.hd;A.hy=m.y+Math.sin(A.a)*A.hd;if(A.hd<=m.r){A.ph='rec';A.t=0;A.rd=.3}}
   else{m.ac=Math.max(.5,m.ac);if(A.t>=A.rd)finish(m,c,B)}}
  else if(A.k=='tent'){
   if(A.ph=='tele'){m.ac=Math.max(.04,.4-.36*cl(A.t/.3));if(A.t>=T){A.ph='go';A.t=0;A.tn=[];for(var i=0;i<6;i++){var a=i/6*6.28+rnd(-.3,.3),l=A.R*rnd(.55,.85);A.tn.push({x:A.tx+Math.cos(a)*l,y:A.ty+Math.sin(a)*l,ox:Math.cos(a)*l,oy:Math.sin(a)*l,h:rnd(70,110)})}
     shock(A.tx,A.ty,A.R,A.C,.9);cracks(A.tx,A.ty,A.R,'tent',1.2,'215,70,175');puffs(A.tx,A.ty,A.R,'tent',6);debris(A.tx,A.ty,A.R,'tent',18);try{sfx('boom');if(window.HFX&&near(A.tx,A.ty,700))HFX.heavy(1.8)}catch(_){}
     if(near(A.tx,A.ty,A.R+(P.r||12))&&P.inv_t<=0){A.grab=1;hitP(m,1.5,0,0);P._bmPull={m:m,d:m.r+60,t:0,dur:.45};txt(P.x,P.y-60,'촉수에 붙잡혔다!','#e070c0')}}}
   else if(A.ph=='go'){if(A.t>=.25){A.ph=A.grab?'pull':'down';A.t=0}}
   else if(A.ph=='pull'){if(A.t>=.45){A.ph='down';A.t=0}}
   else if(A.ph=='down'){if(A.t>=.45){A.ph='rec';A.t=0;A.rd=.2}}
   else{if(A.t>=A.rd)finish(m,c,B)}
   if(A.ph!='tele'&&A.ph!='rec')m.ac=.6}
  m.x=A.x;m.y=A.y}
 /* ---------- 보스 제어 ---------- */
 function ctl(m,dt){var c=CFG[m.t.n];if(!c||m.dead||m.alt)return;var B=m._bm||(m._bm={cd:2.5,far:0,rc:0,gh:[],gt:0});
  if(P.dead||P.zone!='field'){cancel(m,B);return}
  if(B.act){step(m,c,B,B.act,dt);return}
  var dd=hyp(P.x-m.x,P.y-m.y);
  if(dd>260){B.far+=dt;if(B.far>2&&B.rc<=0){B.rc=3;txt(m.x,m.y-140,'분노 추격!','#ff7a5a');snd(function(){tn(90,.5,'sawtooth',.05,{to:60})})}}else B.far=Math.max(0,B.far-dt*2);
  if(B.rc>0){B.rc-=dt;if(dd<150)B.rc=Math.min(B.rc,.3);var sp=m.t.sp*1.1*.5*(m.rage?1.2:1)*dt,ax=(P.x-m.x)/(dd||1),ay=(P.y-m.y)/(dd||1),nx=m.x+ax*sp,ny=m.y+ay*sp;if(okAt(nx,m.y,m.r*.6))m.x=nx;if(okAt(m.x,ny,m.r*.6))m.y=ny;
   B.gt-=dt;if(B.gt<=0){B.gt=.09;B.wsnap=2}if(Math.random()<.5)sparks.push({x:m.x+rnd(-20,20),y:m.y+rnd(-20,20),vx:-rnd(10,40),vy:-rnd(10,40),life:rnd(.4,.7),t:0,c:Math.random()<.5?'#ff5a3a':'#a02010',r:rnd(1,2)})}
  var rate=dd>420?1.8:dd>260?1.35:1;B.cd-=dt*rate;
  var need=B.sec?40:(c.k=='blink'||c.k=='ec'?130:170);
  if(B.cd<=0&&dd>need&&dd<900&&!(m.lon>0)){start(m,c,B)}}
 var _ba=bossAI;bossAI=function(m,dt,d){var r=_ba.apply(this,arguments);try{ctl(m,dt)}catch(e){if(!window.__bmErr){window.__bmErr=e;console.error('BMOVE',e)}}return r};
 /* ---------- 매 프레임: 넉백 · 끌기 · 장판 · 잔상 ---------- */
 var _up=update;update=function(dt){var r=_up.apply(this,arguments);try{
   if(P._bmKb){var K=P._bmKb;K.t-=dt;pmove(K.vx*dt,K.vy*dt);K.vx*=.86;K.vy*=.86;if(K.t<=0)P._bmKb=null}
   if(P._bmPull){var U=P._bmPull,m=U.m;U.t+=dt;if(!m||m.dead||P.dead||U.t>U.dur+.1)P._bmPull=null;else{var dx=P.x-m.x,dy=P.y-m.y,l=hyp(dx,dy)||1,tx=m.x+dx/l*U.d,ty=m.y+dy/l*U.d,f=Math.min(1,dt*14);pmove((tx-P.x)*f,(ty-P.y)*f);P.goto=null;if(Math.random()<.5)sparks.push({x:P.x,y:P.y,vx:rnd(-30,30),vy:rnd(-30,30),life:.4,t:0,c:'#c8a8ff',r:1.6})}}
   zoneTick(dt);
   for(var i=0;i<mon.length;i++){var m=mon[i];if(m._bm){ghostTick(m._bm,dt);if(m.dead&&m._bm.act)cancel(m,m._bm)}}
  }catch(e){if(!window.__bmErr){window.__bmErr=e;console.error('BMOVE',e)}}return r};
 /* ---------- 그리기 래퍼 ---------- */
 var GT={shield:'rgba(120,60,30,.55)',ice:'rgba(120,190,255,.55)',water:'rgba(40,150,170,.55)',void:'rgba(80,50,180,.6)',fire:'rgba(200,70,20,.55)',poison:'rgba(80,120,30,.55)',chain:'rgba(90,60,130,.55)',tent:'rgba(110,20,80,.55)',blood:'rgba(150,10,30,.6)',time:'rgba(190,150,70,.55)',shadow:'rgba(20,10,40,.7)',holy:'rgba(240,220,170,.5)',eclipse:'rgba(40,20,80,.65)'};
 function wrap(n){var f=BOSSHQ[n];if(!f||f.__bm)return;var g=function(X,Y,s,d,m){var B=m&&m._bm;if(!B||!(B.act||B.gh.length||B.rc>0||B.wsnap||B.wclone))return f(X,Y,s,d,m);var A=B.act,main=ctx;
   try{drawGhosts(m,B);preOver(m,B,A,X,Y,s)}catch(_){}
   var al=m._alpha==null?1:m._alpha,a0=main.globalAlpha;if(al>.01){main.globalAlpha=a0*al;try{f(X,Y,s,d,m)}finally{main.globalAlpha=a0}}
   try{var v=A?A.v:(CFG[n]&&CFG[n].v)||'shadow';
    if(B.wsnap&&al>.01){if(B.wsnap==2)snap(m,B,'rgba(170,30,20,.6)',.32,.35,X,Y);else snap(m,B,GT[v]||GT.shadow,.5,.3,X,Y)}
    if(B.wclone&&A&&al>.01){B.wclone=0;snap(m,B,GT[v]||GT.shadow,.8,A.T,X,Y,{wx:A.tx,wy:A.ty,fade:function(k){return k<.22?0:k<.42?.8*(k-.22)/.2:k<.72?.8:k<.86?.8*(.86-k)/.14:0}})}
    B.wsnap=0;postOver(m,B,A,X,Y,s)}catch(_){B.wsnap=0}};g.__bm=1;BOSSHQ[n]=g}
 for(var n in CFG)wrap(n);
})();
