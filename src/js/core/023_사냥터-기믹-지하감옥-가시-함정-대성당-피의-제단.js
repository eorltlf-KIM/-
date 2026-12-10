/* ===== 사냥터 기믹: 지하감옥 가시 함정 / 대성당 피의 제단 ===== */
var ALT_T={n:'피의 제단',hp:9,dm:0,r:28,rg:0,mp:5};
(function(){
 var _bd=buildDungeon;buildDungeon=function(mi){_bd.apply(this,arguments);if(!D)return;
  if(mi==2){var c=[],fl=D.ft.slice().sort(function(){return Math.random()-.5});for(var q=0;q<fl.length&&c.length<24;q++){var t=fl[q],i=t[0],j=t[1];if(i<12&&j<12)continue;if(D.bs.has(i+','+j))continue;var ok=1;for(var a=0;a<2&&ok;a++)for(var b=0;b<2;b++)if(!D.fl.has((i+a)+','+(j+b))||D.bs.has((i+a)+','+(j+b)))ok=0;if(!ok)continue;for(var z=0;z<c.length;z++)if(Math.abs(c[z].i-i)<5&&Math.abs(c[z].j-j)<5){ok=0;break}if(ok)c.push({i:i,j:j,ph:Math.random()*3.6,hit:-1,mh:-1})}D.spk=c}
  if(mi==5){var ml=MAPS[5].ml[1];D.alts=[];[[5,11],[5,29],[45,11],[45,29]].forEach(function(p){var x=p[0]*TS+32,y=p[1]*TS+32;mkMon(ALT_T,ml,0,x,y);var m=mon[mon.length-1];m.alt=1;m.ax=x;m.ay=y;m.name='피의 제단';m.ag=0;D.alts.push(m)})}};
 var _dm=dmg;dmg=function(m,mult){if(m&&m.ab&&!m.alt){arguments[1]=mult*.6}return _dm.apply(this,arguments)};
 var _k=kill;kill=function(m){var was=m&&m.dead;_k.apply(this,arguments);if(!m||was||!m.alt)return;
  txt(m.x,m.y-60,'피의 제단 파괴!','#ff6a6a',1);ring(m.x,m.y,90,'#ff4a4a');try{sfx('kill')}catch(e){}
  for(var i=0;i<2;i++){var it=genItem(m.l+RI(0,2),30+(S.mf||0),null,null,true);if(it.rar==4){toast('✦ 신화 아이템 등장! ✦','#e63cff');try{mythicDrop(m.x,m.y)}catch(e){}}loot.push({k:'i',x:m.x+R(-40,40),y:m.y+R(-40,40),it:it,t:0})}
  for(var j=0;j<4;j++)loot.push({k:'g',x:m.x+R(-50,50),y:m.y+R(-50,50),v:Math.round(RI(6,12)*m.l*(1+(S.gf||0)/100))});
  var left=D&&D.alts?D.alts.filter(function(a){return !a.dead}).length:0;toast(left?'🩸 피의 제단 파괴 ('+(4-left)+'/4)':'🩸 모든 피의 제단을 파괴했습니다!','#ff8a8a')};
})();
function tileQuad(i,j,w,h){var a=[[i*TS,j*TS],[(i+w)*TS,j*TS],[(i+w)*TS,(j+h)*TS],[i*TS,(j+h)*TS]];ctx.beginPath();for(var k=0;k<4;k++){var X=sx(a[k][0],a[k][1]),Y=sy(a[k][0],a[k][1]);k?ctx.lineTo(X,Y):ctx.moveTo(X,Y)}ctx.closePath()}
function dunDeco(L){
 if(P.map==2&&D.spk){L.push({d:-1e12,f:function(){var ml=MAPS[2].ml[1],cyc=Math.floor(tt/3.6);for(var n=0;n<D.spk.length;n++){var s=D.spk[n],cx=(s.i+1)*TS,cy=(s.j+1)*TS,X=sx(cx,cy),Y=sy(cx,cy);if(X<-200||X>W+200||Y<-200||Y>H+200)continue;var ph=((tt+s.ph)%3.6),c2=Math.floor((tt+s.ph)/3.6);
   tileQuad(s.i,s.j,2,2);ctx.fillStyle='rgba(30,22,18,.55)';ctx.fill();ctx.strokeStyle='rgba(90,70,55,.6)';ctx.lineWidth=1.5;ctx.stroke();
   for(var a=0;a<3;a++)for(var b=0;b<3;b++){var px=s.i*TS+20+a*44,py=s.j*TS+20+b*44;ctx.fillStyle='rgba(10,6,4,.8)';ctx.beginPath();ctx.ellipse(sx(px,py),sy(px,py),3,1.6,0,0,7);ctx.fill()}
   if(ph<1.0){var k=ph/1.0;tileQuad(s.i,s.j,2,2);ctx.fillStyle='rgba(255,50,30,'+(.08+.22*k*(.7+.3*Math.sin(tt*20)))+')';ctx.fill();ctx.strokeStyle='rgba(255,90,60,'+(.3+.5*k)+')';ctx.lineWidth=2;ctx.stroke()}
   else if(ph<1.6){var u=Math.min(1,(ph-1)/.08),dn=ph>1.45?1-(ph-1.45)/.15:1,hgt=22*u*dn;for(var a=0;a<3;a++)for(var b=0;b<3;b++){var px=s.i*TS+20+a*44,py=s.j*TS+20+b*44,Xs=sx(px,py),Ys=sy(px,py);ctx.fillStyle='#8a8a8a';ctx.beginPath();ctx.moveTo(Xs-4,Ys);ctx.lineTo(Xs,Ys-hgt);ctx.lineTo(Xs+4,Ys);ctx.closePath();ctx.fill();ctx.fillStyle='#cfcfcf';ctx.beginPath();ctx.moveTo(Xs-1,Ys-1);ctx.lineTo(Xs,Ys-hgt);ctx.lineTo(Xs+1.5,Ys-1);ctx.fill()}
    if(ph<1.5){var inP=P.x>=s.i*TS&&P.x<=(s.i+2)*TS&&P.y>=s.j*TS&&P.y<=(s.j+2)*TS;if(inP&&s.hit!=c2&&!P.dead){s.hit=c2;hurt((3+ml*1.6)*1.4,ml);ring(P.x,P.y,30,'#f66')}
     if(s.mh!=c2){s.mh=c2;for(var q=0;q<mon.length;q++){var m=mon[q];if(m.dead||m.boss||m.alt)continue;if(m.x>=s.i*TS&&m.x<=(s.i+2)*TS&&m.y>=s.j*TS&&m.y<=(s.j+2)*TS){var v=Math.max(1,Math.round(m.mh*.12));m.hp-=v;m.fl=.1;txt(m.x,m.y-m.r-8,v,'#f88');if(m.hp<=0&&!m.dead)kill(m)}}}}}}}})}
 if(P.map==5&&D.alts){var al=D.alts.filter(function(a){return !a.dead});for(var q=0;q<mon.length;q++){var m=mon[q];if(m.dead||m.alt){continue}var b=null;for(var z=0;z<al.length;z++)if(hyp(m.x-al[z].x,m.y-al[z].y)<320){b=al[z];break}m.ab=b?1:0;m.abA=b}
  L.push({d:-1e12+1,f:function(){ctx.save();for(var q=0;q<mon.length;q++){var m=mon[q];if(m.dead||m.alt||!m.ab||!m.abA)continue;if(m.hp<m.mh)m.hp=Math.min(m.mh,m.hp+m.mh*.02/60);var a=m.abA,X1=sx(a.x,a.y),Y1=sy(a.x,a.y)-40,X2=sx(m.x,m.y),Y2=sy(m.x,m.y)-20;ctx.strokeStyle='rgba(220,40,50,'+(.18+.1*Math.sin(tt*4+q))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(X1,Y1);ctx.quadraticCurveTo((X1+X2)/2,Math.min(Y1,Y2)-30,X2,Y2);ctx.stroke();ctx.save();ctx.translate(X2,sy(m.x,m.y));ctx.scale(1,.5);ctx.strokeStyle='rgba(255,60,60,.45)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,m.r*1.3,0,7);ctx.stroke();ctx.restore()}
   for(var z=0;z<al.length;z++){var a=al[z];ctx.save();ctx.translate(sx(a.x,a.y),sy(a.x,a.y));ctx.scale(1,.5);ctx.strokeStyle='rgba(200,30,40,.22)';ctx.setLineDash([10,12]);ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,320,tt*.2,tt*.2+6.283);ctx.stroke();ctx.restore()}ctx.restore()}})}
}
function altDraw(m){var X=sx(m.x,m.y),Y=sy(m.x,m.y),c=ctx,p=.5+.5*Math.sin(tt*2.5),f=m.fl>0;
 c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(X,Y,38,13,0,0,7);c.fill();
 c.fillStyle='rgba(120,10,20,.75)';c.beginPath();c.ellipse(X,Y+2,34,11,0,0,7);c.fill();
 c.fillStyle=f?'#fff':'#3a2a2a';c.beginPath();c.moveTo(X-26,Y);c.lineTo(X-20,Y-18);c.lineTo(X+20,Y-18);c.lineTo(X+26,Y);c.closePath();c.fill();
 c.fillStyle=f?'#fff':'#4a3434';c.fillRect(X-22,Y-24,44,7);c.fillStyle='#5a1a1a';c.fillRect(X-22,Y-24,44,2);
 c.fillStyle='#2a1a1a';c.fillRect(X-26,Y-40,5,22);c.fillRect(X+21,Y-40,5,22);
 var cy=Y-52+Math.sin(tt*1.8)*4;npcGlow(X,cy,40+p*8,'230,30,40',.35+p*.1);
 c.fillStyle=f?'#fff':'#b0141e';c.beginPath();c.moveTo(X,cy-18);c.lineTo(X+10,cy);c.lineTo(X,cy+16);c.lineTo(X-10,cy);c.closePath();c.fill();
 c.fillStyle='#ff6a6a';c.beginPath();c.moveTo(X,cy-14);c.lineTo(X+4,cy-2);c.lineTo(X,cy+6);c.lineTo(X-3,cy-2);c.closePath();c.fill();
 for(var i=0;i<3;i++){var k=(tt*.6+i/3)%1;c.fillStyle='rgba(200,20,30,'+(.6*(1-k))+')';c.beginPath();c.arc(X+Math.sin(i*2.3+tt)*14,Y-20-k*36,2,0,7);c.fill()}
 var hy=Y-82;c.fillStyle='#000b';c.fillRect(X-26,hy,52,5);c.fillStyle='#d02a2a';c.fillRect(X-26,hy,52*Math.max(0,m.hp/m.mh),5);
 c.fillStyle='#ff9a9a';c.font=(12*FZ)+'px Georgia,serif';c.textAlign='center';c.fillText('피의 제단',X,hy-5)}

