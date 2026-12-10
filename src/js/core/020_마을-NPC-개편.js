/* ===== 마을 NPC 개편 ===== */
function npcGlow(x,y,r,c,a){ctx.save();ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+c+','+a+')');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.restore()}
function npcArt(n,X,Y){
 var c=ctx,d=sx(P.x,P.y)>=X?1:-1;
 if(n.id=='guide'){
  /* 던전 문 */
  var gx=X+62,gy=Y;c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(gx,gy,40,10,0,0,7);c.fill();
  c.fillStyle='#2a2420';c.beginPath();c.moveTo(gx-34,gy);c.lineTo(gx-34,gy-78);c.quadraticCurveTo(gx-34,gy-116,gx,gy-116);c.quadraticCurveTo(gx+34,gy-116,gx+34,gy-78);c.lineTo(gx+34,gy);c.closePath();c.fill();
  c.strokeStyle='#4a3e34';c.lineWidth=2;c.stroke();
  c.strokeStyle='#3a302a';c.lineWidth=1;for(var i=1;i<5;i++){c.beginPath();c.moveTo(gx-34,gy-i*18);c.lineTo(gx-25,gy-i*18);c.moveTo(gx+25,gy-i*18);c.lineTo(gx+34,gy-i*18);c.stroke()}
  c.fillStyle='#2a0c08';c.beginPath();c.moveTo(gx-25,gy);c.lineTo(gx-25,gy-76);c.quadraticCurveTo(gx-25,gy-106,gx,gy-106);c.quadraticCurveTo(gx+25,gy-106,gx+25,gy-76);c.lineTo(gx+25,gy);c.closePath();c.fill();
  npcGlow(gx,gy-52,46,'255,90,40',.35);
  c.save();c.translate(gx,gy-52);c.lineWidth=2.5;for(var i=0;i<3;i++){c.strokeStyle=['#ff5a2a','#ffa060','#ffd6a8'][i];c.beginPath();c.ellipse(0,0,17-i*5,40-i*11,0,tt*2.4+i*1.3,tt*2.4+i*1.3+4.6);c.stroke()}c.restore();
  c.fillStyle='#4a3e34';c.fillRect(gx-38,gy-96,8,10);c.fillRect(gx+30,gy-96,8,10);
  var f=.8+Math.sin(tt*9)*.1+Math.sin(tt*23)*.06;
  /* 길잡이 */if(window.NPCR_ON){NPCR.guide(X,Y,d,1.3);}else{
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(X,Y,20,6,0,0,7);c.fill();
  c.fillStyle='#5a2418';c.beginPath();c.moveTo(X-17,Y);c.lineTo(X-11,Y-52);c.lineTo(X+11,Y-52);c.lineTo(X+17,Y);c.closePath();c.fill();
  c.fillStyle='#46190f';c.fillRect(X-3,Y-50,6,48);
  c.fillStyle='#6a4a2a';c.fillRect(X-13,Y-32,26,4);
  c.fillStyle='#3a160e';c.beginPath();c.moveTo(X-15,Y-48);c.quadraticCurveTo(X,Y-84,X+15,Y-48);c.closePath();c.fill();
  c.fillStyle='#120806';c.beginPath();c.ellipse(X+d*2,Y-56,8,9,0,0,7);c.fill();
  c.fillStyle='#ffb060';c.beginPath();c.arc(X+d*2-3,Y-57,1.5,0,7);c.arc(X+d*2+3,Y-57,1.5,0,7);c.fill();
  var sx2=X-d*20;c.strokeStyle='#6a4a2a';c.lineWidth=3;c.beginPath();c.moveTo(sx2,Y);c.lineTo(sx2,Y-78);c.stroke();
  c.beginPath();c.moveTo(sx2,Y-78);c.lineTo(sx2-d*8,Y-78);c.stroke();
  npcGlow(sx2-d*8,Y-66,30*f,'255,200,100',.45);
  c.fillStyle='#ffcf6a';c.strokeStyle='#5a3a1a';c.lineWidth=1.5;c.fillRect(sx2-d*8-5,Y-74,10,13);c.strokeRect(sx2-d*8-5,Y-74,10,13);
  c.fillStyle='#fff3c8';c.fillRect(sx2-d*8-2,Y-71,4,6);
  }
  return 1}
 if(n.id=='smith'){
  /* 용광로 */
  var fx2=X+58,fy=Y-8;c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(fx2,fy+6,34,9,0,0,7);c.fill();
  c.fillStyle='#3a3430';c.fillRect(fx2-26,fy-56,52,58);c.strokeStyle='#5a504a';c.lineWidth=2;c.strokeRect(fx2-26,fy-56,52,58);
  c.fillStyle='#3a3430';c.fillRect(fx2-6,fy-92,14,36);c.strokeRect(fx2-6,fy-92,14,36);
  c.fillStyle='#1a0a06';c.beginPath();c.moveTo(fx2-18,fy-14);c.quadraticCurveTo(fx2,fy-40,fx2+18,fy-14);c.closePath();c.fill();
  var fl=.85+Math.sin(tt*7)*.1;npcGlow(fx2,fy-20,40*fl,'255,120,40',.5);
  c.fillStyle='#ff7a2a';c.beginPath();c.ellipse(fx2,fy-16,14,6,0,0,7);c.fill();c.fillStyle='#ffd06a';c.beginPath();c.ellipse(fx2,fy-17,7,3,0,0,7);c.fill();
  for(var i=0;i<3;i++){var k=(tt*.5+i/3)%1;c.fillStyle='rgba(110,100,95,'+(.45*(1-k))+')';c.beginPath();c.arc(fx2+1+Math.sin(k*5+i)*5,fy-96-k*40,4+k*8,0,7);c.fill()}
  /* 모루 */
  var ax=X+d*24,ay=Y;c.fillStyle='#444';c.beginPath();c.moveTo(ax-10,ay);c.lineTo(ax-6,ay-10);c.lineTo(ax+6,ay-10);c.lineTo(ax+10,ay);c.closePath();c.fill();
  c.fillStyle='#8a8a8a';c.fillRect(ax-14,ay-19,28,9);c.fillStyle='#bbb';c.fillRect(ax-14,ay-19,28,2);c.beginPath();c.moveTo(ax+d*14,ay-19);c.lineTo(ax+d*21,ay-16);c.lineTo(ax+d*14,ay-12);c.fill();
  /* 드워프 */
  var ph=(tt*1.4)%1,sw=ph<.25?ph/.25:ph<.35?1:1-(ph-.35)/.65;if(window.NPCR_ON){NPCR.smith(X,Y,d,1.2,sw);}else{
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(X,Y,22,6,0,0,7);c.fill();
  c.fillStyle='#2a1a10';c.fillRect(X-12,Y-14,9,14);c.fillRect(X+3,Y-14,9,14);
  c.fillStyle='#6a4a2a';c.beginPath();c.moveTo(X-20,Y-12);c.lineTo(X-17,Y-46);c.lineTo(X+17,Y-46);c.lineTo(X+20,Y-12);c.closePath();c.fill();
  c.fillStyle='#3a2a1a';c.fillRect(X-12,Y-44,24,30);
  c.fillStyle='#c99a70';c.beginPath();c.arc(X,Y-56,12,0,7);c.fill();
  c.fillStyle='#8a5a2a';c.beginPath();c.moveTo(X-12,Y-54);c.quadraticCurveTo(X,Y-26,X+12,Y-54);c.lineTo(X+12,Y-50);c.quadraticCurveTo(X,Y-20,X-12,Y-50);c.closePath();c.fill();
  c.fillStyle='#7a7a7a';c.beginPath();c.moveTo(X-13,Y-60);c.quadraticCurveTo(X,Y-76,X+13,Y-60);c.closePath();c.fill();c.fillStyle='#9a9a9a';c.fillRect(X-1.5,Y-73,3,13);
  c.fillStyle='#222';c.beginPath();c.arc(X+d*3-4,Y-57,1.5,0,7);c.arc(X+d*3+4,Y-57,1.5,0,7);c.fill();
  var ang=d>0?(-1.9+sw*1.6):(Math.PI+1.9-sw*1.6),sxh=X+d*13,syh=Y-40;
  c.strokeStyle='#c99a70';c.lineWidth=5;c.beginPath();c.moveTo(sxh,syh);var hx=sxh+Math.cos(ang)*14,hy=syh+Math.sin(ang)*14;c.lineTo(hx,hy);c.stroke();
  c.strokeStyle='#6a4a2a';c.lineWidth=3;var ex=hx+Math.cos(ang)*12,ey=hy+Math.sin(ang)*12;c.beginPath();c.moveTo(hx,hy);c.lineTo(ex,ey);c.stroke();
  c.save();c.translate(ex,ey);c.rotate(ang);c.fillStyle='#9a9a9a';c.fillRect(-3,-7,7,14);c.restore();
  }
  if(ph>.24&&ph<.5){var q=(ph-.24)/.26;for(var i=0;i<6;i++){var a=-1.57+(i-2.5)*.45,r=4+q*20;c.fillStyle=i%2?'rgba(255,220,110,'+(1-q)+')':'rgba(255,170,60,'+(1-q)+')';c.beginPath();c.arc(ax+Math.cos(a)*r,ay-20+Math.sin(a)*r*.8+q*q*8,1.6,0,7);c.fill()}npcGlow(ax,ay-20,18*(1-q),'255,190,90',.5)}
  return 1}
 if(n.id=='gamble'){
  var L=X-54,Rr=X+54;c.fillStyle='#3a2a1a';c.fillRect(L,Y-84,4,84);c.fillRect(Rr-4,Y-84,4,84);
  c.fillStyle='#4a1a4a';c.beginPath();c.moveTo(L-8,Y-84);c.lineTo(X,Y-100);c.lineTo(Rr+8,Y-84);c.lineTo(Rr+4,Y-78);c.lineTo(L-4,Y-78);c.closePath();c.fill();
  c.strokeStyle='#8a3a8a';c.lineWidth=2;c.beginPath();for(var i=0;i<6;i++){var a0=L-2+i*19;c.moveTo(a0,Y-78);c.quadraticCurveTo(a0+9.5,Y-70,a0+19,Y-78)}c.stroke();
  var lt=[[L+8,'255,200,100','#ffcf6a'],[Rr-8,'195,138,255','#c38aff']];
  for(var i=0;i<2;i++){var lx=lt[i][0],sw2=Math.sin(tt*1.6+i)*2;c.strokeStyle='#6a4a2a';c.lineWidth=1.2;c.beginPath();c.moveTo(lx,Y-78);c.lineTo(lx+sw2,Y-68);c.stroke();npcGlow(lx+sw2,Y-62,22,lt[i][1],.4);c.fillStyle=lt[i][2];c.beginPath();c.ellipse(lx+sw2,Y-62,5,7,0,0,7);c.fill()}
  /* 상인 */if(window.NPCR_ON){NPCR.gamble(X,Y-10,d,1.2);}else{
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(X,Y-10,18,5,0,0,7);c.fill();
  c.fillStyle='#3a1a3a';c.beginPath();c.moveTo(X-15,Y-12);c.lineTo(X-10,Y-50);c.lineTo(X+10,Y-50);c.lineTo(X+15,Y-12);c.closePath();c.fill();
  c.fillStyle='#2a102a';c.beginPath();c.moveTo(X-14,Y-46);c.quadraticCurveTo(X,Y-82,X+14,Y-46);c.closePath();c.fill();
  c.fillStyle='#c9a07a';c.beginPath();c.ellipse(X+d*2,Y-54,8,9,0,0,7);c.fill();
  c.fillStyle='#1a1a1a';c.beginPath();c.moveTo(X+d*2-8,Y-53);c.quadraticCurveTo(X+d*2,Y-47,X+d*2+8,Y-53);c.lineTo(X+d*2+8,Y-48);c.quadraticCurveTo(X+d*2,Y-42,X+d*2-8,Y-48);c.closePath();c.fill();
  c.fillStyle='#222';c.beginPath();c.arc(X+d*2-3,Y-56,1.4,0,7);c.arc(X+d*2+3,Y-56,1.4,0,7);c.fill();
  }
  /* 탁자 + 상자 */
  c.fillStyle='#3a2418';c.fillRect(X-46,Y-14,92,12);c.fillStyle='#5a3a24';c.fillRect(X-46,Y-18,92,5);
  var bx=[[X-34,'#6a3a1a','#ffd94a','255,210,80'],[X+22,'#4a2a6a','#c38aff','200,150,255']];
  for(var i=0;i<2;i++){var b=bx[i],bob=Math.max(0,Math.sin(tt*2+i*2))*2.5;npcGlow(b[0]+6,Y-26,20,b[3],.3+bob*.06);c.fillStyle=b[1];c.fillRect(b[0],Y-30,13,12);c.strokeStyle=b[2];c.lineWidth=1.2;c.strokeRect(b[0],Y-30,13,12);c.fillStyle=b[1];c.fillRect(b[0]-1,Y-34-bob,15,5);c.strokeRect(b[0]-1,Y-34-bob,15,5);if(bob>.5){c.fillStyle=b[2];c.fillRect(b[0]+1,Y-30,11,1.5)}c.fillStyle=b[2];c.fillRect(b[0]+5,Y-27,3,3)}
  c.fillStyle='#eee';c.fillRect(X-15,Y-25,7,7);c.save();c.translate(X+12,Y-22);c.rotate(.3);c.fillRect(-3.5,-3.5,7,7);c.restore();
  c.fillStyle='#222';c.fillRect(X-13,Y-23,1.5,1.5);c.fillRect(X-10,Y-20,1.5,1.5);c.fillRect(X+11,Y-23,1.5,1.5);
  return 1}
 return 0}
/* 마을 도착 시 물약 3개까지 무료 충전 */
(function(){var _gt=goTown;goTown=function(){var b=P.pots;_gt.apply(this,arguments);if(P.pots<10){P.pots=10;setTimeout(function(){toast('🧪 생명력 물약이 10개로 충전되었습니다','#7f7')},600)}}})();

