/* ===== 소환수 스킬 이펙트 강화 ===== */
function pfxScr(life,fn){fx.push({x:0,y:0,life:life,t:0,pfx:1,dr:function(k){ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);try{fn(k,k*life)}finally{ctx.restore()}}})}
function pfxGlow(X,Y,r,rgb,a){var g=ctx.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,r,0,7);ctx.fill()}
/* 여우: 불꽃탄 꼬리 + 폭발 */
function pfxFire(p){var tr=[],dead=-1,bx=0,by=0;pfxScr(1.6,function(k,E){var c=ctx;c.globalCompositeOperation='lighter';
  if(!p.dead){var X=sx(p.x,p.y),Y=sy(p.x,p.y)-18;tr.push([X,Y]);if(tr.length>12)tr.shift();bx=p.x;by=p.y}else if(dead<0){dead=E}
  for(var i=0;i<tr.length;i++){var q=i/tr.length,a=tr[i];pfxGlow(a[0],a[1],(7+q*15)*(dead>=0?Math.max(0,1-(E-dead)/.3):1),'255,'+(90+q*90|0)+',30',.65*q)}
  if(!p.dead){var h=tr[tr.length-1];pfxGlow(h[0],h[1],28,'255,150,50',.9);c.fillStyle='#fff2c0';c.beginPath();c.arc(h[0],h[1],6,0,7);c.fill()}
  else{var e=E-dead;if(e<.6){var X=sx(bx,by),Y=sy(bx,by)-10,q=e/.6;pfxGlow(X,Y,40+q*60,'255,120,30',.85*(1-q));c.strokeStyle='rgba(255,170,70,'+(1-q)+')';c.lineWidth=3.5;c.beginPath();c.ellipse(X,Y+10,14+q*90,(14+q*90)*.5,0,0,7);c.stroke();for(var j=0;j<9;j++){var a=j*.7,rr=q*70;c.fillStyle='rgba(255,'+(140+j*10)+',60,'+(1-q)+')';c.fillRect(X+Math.cos(a)*rr,Y+Math.sin(a)*rr*.6-q*20,3.5,3.5)}}}})}
/* 거북: 육각 방패 + 회복 잎 */
function pfxShell(dur){pfxScr(dur+.4,function(k,e){var c=ctx,X=sx(P.x,P.y),Y=sy(P.x,P.y),inA=Math.min(1,e/.25),out=e>dur?Math.max(0,1-(e-dur)/.4):1,a=inA*out;
  c.save();c.globalAlpha=a;var g=c.createRadialGradient(X,Y-26,4,X,Y-26,40);g.addColorStop(0,'rgba(120,230,140,.05)');g.addColorStop(.8,'rgba(110,220,130,.32)');g.addColorStop(1,'rgba(160,255,170,.8)');c.fillStyle=g;c.beginPath();c.ellipse(X,Y-26,38,46,0,0,7);c.fill();
  c.strokeStyle='rgba(170,255,180,'+(.65+.25*Math.sin(e*6))+')';c.lineWidth=1.5;for(var i=0;i<16;i++){var an=i*.393+e*.5,hx=X+Math.cos(an)*28,hy=Y-26+Math.sin(an)*34;c.beginPath();for(var j=0;j<6;j++){var b=j*1.047;c.lineTo(hx+Math.cos(b)*6.5,hy+Math.sin(b)*6.5)}c.closePath();c.stroke()}
  c.strokeStyle='rgba(200,255,210,.95)';c.lineWidth=2.4;c.beginPath();c.ellipse(X,Y-26,38,46,0,0,7);c.stroke();
  for(var i=0;i<6;i++){var q=((e*.6+i/6)%1),lx=X+Math.sin(i*2.1+e)*20,ly=Y-q*60;c.fillStyle='rgba(140,230,120,'+(1-q)*.8+')';c.beginPath();c.ellipse(lx,ly,4,2,i+e*2,0,7);c.fill()}
  c.restore()})}
/* 올빼미: 하늘에서 떨어지는 별 */
function pfxStar(ex,ey,delay){pfxScr(.95+delay,function(k,E){var c=ctx,e=E-delay;if(e<0)return;var X=sx(ex,ey),Y=sy(ex,ey);c.globalCompositeOperation='lighter';
  if(e<.35){var q=e/.35,sxx=X-60+60*q,syy=Y-260+250*q;c.strokeStyle='rgba(255,245,200,'+(.8)+')';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(sxx-30*(1-q*.3),syy-110*(1-q*.3));c.lineTo(sxx,syy);c.stroke();pfxGlow(sxx,syy,26,'255,240,180',1);
   c.fillStyle='#fff';c.save();c.translate(sxx,syy);c.rotate(e*12);c.beginPath();for(var i=0;i<10;i++){var a=i*.628,r=i%2?4:10;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill();c.restore()}
  else{var q=(e-.35)/.6;if(q>1)return;pfxGlow(X,Y-8,50+q*60,'255,240,170',.8*(1-q));c.strokeStyle='rgba(255,240,190,'+(1-q)+')';c.lineWidth=3;c.beginPath();c.ellipse(X,Y,18+q*85,(18+q*85)*.5,0,0,7);c.stroke();
   for(var i=0;i<8;i++){var a=i*.785,rr=14+q*60;c.save();c.translate(X+Math.cos(a)*rr,Y-8+Math.sin(a)*rr*.6-q*12);c.rotate(q*4);c.fillStyle='rgba(255,250,210,'+(1-q)+')';c.beginPath();for(var j=0;j<8;j++){var b=j*.785,r2=j%2?1.6:5;c.lineTo(Math.cos(b)*r2,Math.sin(b)*r2)}c.fill();c.restore()}}})}
/* 늑대: 얼음 잔상 질주 + 얼음 가시 */
function pfxRush(x0,y0,tg){pfxScr(.9,function(k,e){var c=ctx;
  var px=x0,py=y0;tg.forEach(function(t,ii){var X0=sx(px,py),Y0=sy(px,py),X1=sx(t.x,t.y),Y1=sy(t.x,t.y),d0=ii*.08,q=Math.max(0,Math.min(1,(e-d0)/.2));
   if(q>0){c.save();c.globalCompositeOperation='lighter';var fa=Math.max(0,1-(e-d0-.2)/.5);c.strokeStyle='rgba(160,215,255,'+(.7*fa)+')';c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(X0,Y0-14);c.lineTo(X0+(X1-X0)*q,Y0-14+(Y1-Y0)*q);c.stroke();c.strokeStyle='rgba(240,250,255,'+fa+')';c.lineWidth=3;c.stroke();c.restore();
    if(q>=1){var s=Math.min(1,(e-d0-.2)/.15),f2=Math.max(0,1-(e-d0-.35)/.5);c.save();c.globalAlpha=f2;for(var j=0;j<7;j++){var a=j*.9+ii,h=(24+(j%2)*14)*s;var bx=X1+Math.cos(a)*15,by=Y1+Math.sin(a)*7;var g=c.createLinearGradient(bx,by,bx,by-h);g.addColorStop(0,'#5a8ab8');g.addColorStop(1,'#e8f6ff');c.fillStyle=g;c.beginPath();c.moveTo(bx-5,by);c.lineTo(bx+Math.cos(a)*5,by-h);c.lineTo(bx+5,by);c.fill()}
     c.strokeStyle='rgba(190,230,255,.9)';c.lineWidth=3;c.beginPath();c.ellipse(X1,Y1,16+s*55,(16+s*55)*.5,0,0,7);c.stroke();c.restore()}}px=t.x;py=t.y})})}
/* 용: 황금 브레스 + 금화 */
function pfxBreath(a0){var parts=[];for(var i=0;i<40;i++)parts.push([Math.random(),(Math.random()-.5)*1.1,Math.random()]);pfxScr(.85,function(k,e){var c=ctx,X=sx(P.x,P.y),Y=sy(P.x,P.y)-20,len=480;c.globalCompositeOperation='lighter';var ce=Math.min(1,e/.25),cf=Math.max(0,1-(e-.35)/.5);if(cf>0){c.save();var pts=[];for(var i=0;i<=12;i++){var aa=a0-.6+1.2*i/12,d=len*ce;pts.push([sx(P.x+Math.cos(aa)*d,P.y+Math.sin(aa)*d),sy(P.x+Math.cos(aa)*d,P.y+Math.sin(aa)*d)-6])}var mx_=sx(P.x+Math.cos(a0)*len*ce,P.y+Math.sin(a0)*len*ce),my_=sy(P.x+Math.cos(a0)*len*ce,P.y+Math.sin(a0)*len*ce);var g=c.createLinearGradient(X,Y,mx_,my_);g.addColorStop(0,'rgba(255,240,170,'+.75*cf+')');g.addColorStop(.4,'rgba(255,180,50,'+.5*cf+')');g.addColorStop(1,'rgba(255,120,20,0)');c.fillStyle=g;c.beginPath();c.moveTo(X,Y);pts.forEach(function(q){c.lineTo(q[0],q[1])});c.closePath();c.fill();c.restore()}
  parts.forEach(function(p){var q=((e*1.6)+p[0]*.5);if(q>1)return;var d=q*len,a=a0+p[1]*(.4+q*.6),wx=P.x+Math.cos(a)*d,wy=P.y+Math.sin(a)*d,XX=sx(wx,wy),YY=sy(wx,wy)-20*(1-q);pfxGlow(XX,YY,(14+q*44)*(1-e*.5),'255,'+(150+p[2]*80|0)+',40',.5*(1-q))});
  for(var i=0;i<10;i++){var q=Math.min(1,e*1.4+i*.05),d=q*len*(.5+i*.05),a=a0+((i*37)%11/11-.5)*.9,wx=P.x+Math.cos(a)*d,wy=P.y+Math.sin(a)*d,XX=sx(wx,wy),YY=sy(wx,wy)-20-Math.sin(q*3.14)*30;if(q>=1)continue;c.fillStyle='rgba(255,215,90,'+(1-q*.5)+')';c.beginPath();c.ellipse(XX,YY,5,3.6*Math.abs(Math.cos(e*14+i)),0,0,7);c.fill()}})}
(function(){var _pc=petCast;petCast=function(p,lv){var n0=proj.length,x0=pt.x,y0=pt.y,ts=mon.filter(function(e){return !e.dead&&hyp(e.x-P.x,e.y-P.y)<520}).sort(function(a,b){return hyp(a.x-P.x,a.y-P.y)-hyp(b.x-P.x,b.y-P.y)});var r=_pc.apply(this,arguments);if(!r)return r;
 try{var k=p.ab;if(k=='fire'){for(var i=n0;i<proj.length;i++)pfxFire(proj[i])}else if(k=='shell'){pfxShell(Math.max(.8,P.inv_t||1))}else if(k=='star'){ts.slice(0,2+lv).forEach(function(e,i){pfxStar(e.x,e.y,i*.08)})}else if(k=='rush'){pfxRush(x0,y0,ts.slice(0,2+lv))}else{if(ts[0])pfxBreath(Math.atan2(ts[0].y-P.y,ts[0].x-P.x))}}catch(e){}return r}})();

