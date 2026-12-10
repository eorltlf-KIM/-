
/* PROPS: 마을 소품 — 우물·의뢰 게시판·노점 천막·길목 화로·짐마차·무기 거치대·책 더미와 촛불·이정표 */
(function(){
 function P2(x,y,z){return [sx(x,y),sy(x,y)-(z||0)]}
 function poly(pts,fill,st,lw){ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw||1;ctx.stroke()}}
 function shadow(X,Y,rx,ry){ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(X,Y+2,rx,ry,0,0,7);ctx.fill()}
 function box(x,y,hw,hd,z0,z1,top,l,r,st){poly([P2(x-hw,y-hd,z1),P2(x+hw,y-hd,z1),P2(x+hw,y+hd,z1),P2(x-hw,y+hd,z1)],top,st);poly([P2(x-hw,y+hd,z0),P2(x+hw,y+hd,z0),P2(x+hw,y+hd,z1),P2(x-hw,y+hd,z1)],l,st);poly([P2(x+hw,y+hd,z0),P2(x+hw,y-hd,z0),P2(x+hw,y-hd,z1),P2(x+hw,y+hd,z1)],r,st)}
 function flame(X,Y,sz,seed){var T=tt,f=Math.sin(T*11+seed)*1.5+Math.sin(T*23+seed*2);ctx.save();ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(X,Y-sz*.5,1,X,Y-sz*.5,sz*3);g.addColorStop(0,'rgba(255,190,90,.6)');g.addColorStop(1,'rgba(255,120,40,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y-sz*.5,sz*3,0,7);ctx.fill();ctx.restore();
  ctx.fillStyle='#ff7a24';ctx.beginPath();ctx.moveTo(X-sz*.55,Y);ctx.quadraticCurveTo(X-sz*.6,Y-sz*.9,X+f*.3,Y-sz*1.6-f);ctx.quadraticCurveTo(X+sz*.6,Y-sz*.8,X+sz*.55,Y);ctx.closePath();ctx.fill();ctx.fillStyle='#ffd27a';ctx.beginPath();ctx.moveTo(X-sz*.28,Y);ctx.quadraticCurveTo(X-sz*.3,Y-sz*.6,X+f*.2,Y-sz*1-f*.6);ctx.quadraticCurveTo(X+sz*.3,Y-sz*.5,X+sz*.28,Y);ctx.closePath();ctx.fill();
  if(Math.random()<.12)sparks.push({x:0,y:0,vx:0,vy:0,life:0,t:1})}
 var O=[];function A(t,dx,dy,o){o=o||{};o.t=t;o.x=TC+dx;o.y=TC+dy;O.push(o);return o}
 A('well',-560,160);A('board',455,-235);A('stall',530,-140);A('wagon',-430,95);A('rack',300,165);A('books',-610,-150,{v:0});A('books',-735,-40,{v:1});
 /* 우물 */
 function well(o){var p=P2(o.x,o.y),X=p[0],Y=p[1];shadow(X,Y,40,16);
  var g=ctx.createLinearGradient(X-34,0,X+34,0);g.addColorStop(0,'#4a4440');g.addColorStop(.5,'#5a524c');g.addColorStop(1,'#2a2622');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y-4,34,15,0,0,Math.PI);ctx.lineTo(X-34,Y-26);ctx.ellipse(X,Y-26,34,15,0,Math.PI,0,true);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;for(var r=0;r<3;r++){ctx.beginPath();ctx.ellipse(X,Y-8-r*7,34,15,0,.1,Math.PI-.1);ctx.stroke()}
  ctx.fillStyle='#6a625a';ctx.beginPath();ctx.ellipse(X,Y-26,34,15,0,0,7);ctx.fill();ctx.fillStyle='#0a0c10';ctx.beginPath();ctx.ellipse(X,Y-26,25,10,0,0,7);ctx.fill();ctx.fillStyle='rgba(90,120,150,.25)';ctx.beginPath();ctx.ellipse(X+2,Y-24,14,5,0,0,7);ctx.fill();
  ctx.fillStyle='#3a2a1a';ctx.fillRect(X-30,Y-74,5,50);ctx.fillRect(X+25,Y-74,5,50);ctx.fillStyle='#2a1c10';ctx.beginPath();ctx.moveTo(X-38,Y-70);ctx.lineTo(X,Y-92);ctx.lineTo(X+38,Y-70);ctx.lineTo(X+34,Y-66);ctx.lineTo(X,Y-86);ctx.lineTo(X-34,Y-66);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#4a3420';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(X-27,Y-58);ctx.lineTo(X+27,Y-58);ctx.stroke();ctx.strokeStyle='#8a7a5a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(X+2,Y-58);ctx.lineTo(X+2,Y-40);ctx.stroke();ctx.fillStyle='#4a3420';ctx.fillRect(X-3,Y-42,10,8)}
 /* 의뢰 게시판 */
 function board(o){var p=P2(o.x,o.y),X=p[0],Y=p[1];shadow(X,Y,30,9);ctx.fillStyle='#3a2a1a';ctx.fillRect(X-26,Y-70,5,70);ctx.fillRect(X+21,Y-70,5,70);
  ctx.fillStyle='#4a3622';ctx.fillRect(X-30,Y-74,60,42);ctx.strokeStyle='#2a1c10';ctx.lineWidth=2;ctx.strokeRect(X-30,Y-74,60,42);ctx.fillStyle='#2a1c10';ctx.beginPath();ctx.moveTo(X-36,Y-74);ctx.lineTo(X,Y-88);ctx.lineTo(X+36,Y-74);ctx.closePath();ctx.fill();
  [[-24,-70,16,18,-.08],[-5,-69,14,12,.06],[10,-70,15,20,-.04],[-20,-50,18,14,.05],[2,-54,12,16,-.07]].forEach(function(q,i){ctx.save();ctx.translate(X+q[0]+q[2]/2,Y+q[1]+q[3]/2);ctx.rotate(q[4]+Math.sin(tt*1.5+i)*.02);ctx.fillStyle=i==2?'#c8b48a':'#ddd0b0';ctx.fillRect(-q[2]/2,-q[3]/2,q[2],q[3]);ctx.fillStyle='rgba(60,40,20,.6)';for(var k=0;k<3;k++)ctx.fillRect(-q[2]/2+2,-q[3]/2+3+k*4,q[2]-4,1);ctx.fillStyle='#8a2a1a';ctx.beginPath();ctx.arc(0,-q[3]/2+1.5,1.5,0,7);ctx.fill();ctx.restore()});
  ctx.font='bold '+(10*FZ)+'px sans-serif';ctx.textAlign='center';ctx.fillStyle='#c8b080';ctx.fillText('의뢰',X,Y-77)}
 /* 노점 천막 */
 function stall(o){var x=o.x,y=o.y,p=P2(x,y),X=p[0],Y=p[1];shadow(X,Y,56,20);
  box(x,y,46,22,0,26,'#4a3420','#3a2818','#2a1c10','#1a1008');
  [[x-30,y-6,'#a83a2a'],[x-12,y-6,'#d8a040'],[x+8,y-6,'#6a8a3a'],[x+26,y-6,'#8a5a3a']].forEach(function(q){var a=P2(q[0],q[1],30);ctx.fillStyle=q[2];ctx.beginPath();ctx.ellipse(a[0],a[1],7,4,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.ellipse(a[0]-2,a[1]-1.5,2.5,1.2,0,0,7);ctx.fill()});
  [[x-46,y-22],[x+46,y-22],[x+46,y+22],[x-46,y+22]].forEach(function(q){var a=P2(q[0],q[1]),b=P2(q[0],q[1],78);ctx.strokeStyle='#2a1c10';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()});
  var c1=P2(x-52,y-28,78),c2=P2(x+52,y-28,78),c3=P2(x+52,y+28,78),c4=P2(x-52,y+28,78),rd=P2(x,y,96);
  poly([c4,c3,rd],'#5a2a22','#2a120e');poly([c3,c2,rd],'#4a2018','#2a120e');
  for(var i=0;i<6;i++){var t=i/6,a=[c4[0]+(c3[0]-c4[0])*t,c4[1]+(c3[1]-c4[1])*t],b=[c4[0]+(c3[0]-c4[0])*(t+1/6),c4[1]+(c3[1]-c4[1])*(t+1/6)];ctx.fillStyle=i%2?'#c8b48a':'#5a2a22';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo((a[0]+b[0])/2,(a[1]+b[1])/2+7+Math.sin(tt*2+i)*.8);ctx.closePath();ctx.fill()}
  var lp=P2(x+40,y+26,70);ctx.strokeStyle='#2a1c10';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(lp[0],lp[1]-6);ctx.lineTo(lp[0],lp[1]);ctx.stroke();ctx.fillStyle='rgba(255,190,90,.95)';ctx.fillRect(lp[0]-3,lp[1],6,7);try{LTS.push([lp[0],lp[1]+3,120,'#ffb060'])}catch(e){}}
 /* 짐마차 */
 function wagon(o){var x=o.x,y=o.y,p=P2(x,y),X=p[0],Y=p[1];shadow(X,Y,60,18);
  box(x,y,58,26,14,22,'#4a3420','#3a2818','#2a1c10','#1a1008');
  box(x-22,y-4,16,14,22,46,'#5a4228','#4a3420','#3a2818','#1a1008');box(x+8,y-6,15,13,22,42,'#5a4228','#4a3420','#3a2818','#1a1008');box(x-12,y-2,13,11,46,64,'#6a5030','#5a4228','#4a3420','#1a1008');
  var sk=P2(x+30,y+2,30);ctx.fillStyle='#8a7a5a';ctx.beginPath();ctx.ellipse(sk[0],sk[1],12,9,0,0,7);ctx.fill();ctx.strokeStyle='#5a4a30';ctx.stroke();
  [[x-40,y+26],[x+40,y+26]].forEach(function(q){var a=P2(q[0],q[1],12);ctx.strokeStyle='#1a1008';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(a[0],a[1],10,13,-.3,0,7);ctx.stroke();ctx.lineWidth=1.2;for(var k=0;k<4;k++){var an=k*.785;ctx.beginPath();ctx.moveTo(a[0]+Math.cos(an)*9,a[1]+Math.sin(an)*12);ctx.lineTo(a[0]-Math.cos(an)*9,a[1]-Math.sin(an)*12);ctx.stroke()}});
  var h1=P2(x-58,y,16),h2=P2(x-100,y-10,6);ctx.strokeStyle='#2a1a0c';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(h1[0],h1[1]);ctx.lineTo(h2[0],h2[1]);ctx.stroke()}
 /* 무기 거치대 */
 function rack(o){var x=o.x,y=o.y,p=P2(x,y),X=p[0],Y=p[1];shadow(X,Y,34,10);ctx.fillStyle='#3a2a1a';var a=P2(x-34,y),b=P2(x+34,y);ctx.fillRect(a[0]-2,a[1]-52,5,52);ctx.fillRect(b[0]-2,b[1]-52,5,52);ctx.strokeStyle='#4a3420';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(a[0],a[1]-46);ctx.lineTo(b[0],b[1]-46);ctx.moveTo(a[0],a[1]-14);ctx.lineTo(b[0],b[1]-14);ctx.stroke();
  for(var i=0;i<5;i++){var t=(i+.5)/5,qx=a[0]+(b[0]-a[0])*t,qy=a[1]+(b[1]-a[1])*t,lean=(i%2?.08:-.06);ctx.save();ctx.translate(qx,qy-12);ctx.rotate(lean);if(i==1||i==3){ctx.fillStyle='#9a9aa4';ctx.fillRect(-1.6,-46,3.2,40);ctx.fillStyle='#5a4a30';ctx.fillRect(-4,-8,8,2.5);ctx.fillStyle='#3a2a1a';ctx.fillRect(-1.3,-6,2.6,8)}else if(i==2){ctx.fillStyle='#3a2a1a';ctx.fillRect(-1.2,-50,2.4,52);ctx.fillStyle='#8a8a94';ctx.beginPath();ctx.moveTo(0,-50);ctx.lineTo(9,-44);ctx.lineTo(9,-36);ctx.lineTo(0,-40);ctx.closePath();ctx.fill()}else{ctx.fillStyle='#3a2a1a';ctx.fillRect(-1.2,-56,2.4,58);ctx.fillStyle='#a0a0aa';ctx.beginPath();ctx.moveTo(0,-64);ctx.lineTo(-3,-56);ctx.lineTo(3,-56);ctx.closePath();ctx.fill()}ctx.restore()}
  var sh=P2(x+8,y+24);ctx.fillStyle='#5a3a24';ctx.beginPath();ctx.ellipse(sh[0],sh[1]-14,11,13,0,0,7);ctx.fill();ctx.strokeStyle='#8a7a5a';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#8a7a5a';ctx.beginPath();ctx.arc(sh[0],sh[1]-14,3,0,7);ctx.fill()}
 /* 책 더미 + 촛불 */
 function books(o){var p=P2(o.x,o.y),X=p[0],Y=p[1];shadow(X,Y,24,9);var C=['#5a2a6a','#2a3a6a','#6a2a2a','#3a5a3a','#6a5a2a','#2a2a4a'];var n=o.v?4:6;for(var i=0;i<n;i++){var w=24-i*1.5+(i%2)*3,dx=(i%2?2:-2);ctx.fillStyle=C[(i+o.v*2)%6];ctx.fillRect(X-w/2+dx,Y-6-i*5,w,5);ctx.fillStyle='#d8c8a0';ctx.fillRect(X+w/2+dx-2,Y-5.5-i*5,2,4)}
  if(!o.v){ctx.save();ctx.translate(X+20,Y-8);ctx.rotate(-.2);ctx.fillStyle='#e0d0a8';ctx.fillRect(-10,-3,20,6);ctx.fillStyle='#4a2a5a';ctx.fillRect(-11,-1,22,4);ctx.restore()}
  var cx=X+(o.v?-18:-16),cy=Y-2;ctx.fillStyle='#e8e0c8';ctx.fillRect(cx-2,cy-12,4,12);ctx.fillStyle='rgba(220,200,255,.9)';flame(cx,cy-12,4.5,o.v*3);ctx.fillStyle='#d8d0b8';ctx.fillRect(cx+8,cy-8,3.5,8);flame(cx+9.7,cy-8,3.6,o.v*3+1);try{LTS.push([cx,cy-16,90,'#c9a0ff'])}catch(e){}
  for(var k=0;k<2;k++){var a=tt*.8+k*3.14+o.v,rx=X+Math.cos(a)*26,ry=Y-34+Math.sin(a*1.3)*4;ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(180,130,255,.8)';ctx.beginPath();ctx.moveTo(rx,ry-5);ctx.lineTo(rx+3.5,ry);ctx.lineTo(rx,ry+5);ctx.lineTo(rx-3.5,ry);ctx.closePath();ctx.fill();ctx.restore()}}
 /* 길목 화로 */
 function brazier(o){var p=P2(o.x,o.y),X=p[0],Y=p[1];shadow(X,Y,14,6);ctx.strokeStyle='#1e1814';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(X-9,Y);ctx.lineTo(X-4,Y-20);ctx.moveTo(X+9,Y);ctx.lineTo(X+4,Y-20);ctx.moveTo(X,Y+2);ctx.lineTo(X,Y-20);ctx.stroke();
  ctx.fillStyle='#2a2420';ctx.beginPath();ctx.moveTo(X-12,Y-28);ctx.lineTo(X+12,Y-28);ctx.lineTo(X+8,Y-19);ctx.lineTo(X-8,Y-19);ctx.closePath();ctx.fill();ctx.fillStyle='#ff6a1a';ctx.beginPath();ctx.ellipse(X,Y-28,11,3.5,0,0,7);ctx.fill();flame(X,Y-28,9,o.seed||0);try{LTS.push([X,Y-36,200,'t'])}catch(e){}
  if(Math.random()<.08)sparks.push({x:o.x+R(-4,4),y:o.y+R(-4,4),vx:R(-10,10),vy:R(-60,-30),life:.8,t:0,c:'#ffb050',r:R(1,1.8)})}
 /* 이정표 */
 function sign(o){var p=P2(o.x,o.y),X=p[0],Y=p[1];shadow(X,Y,12,5);ctx.fillStyle='#3a2a1a';ctx.fillRect(X-2.5,Y-66,5,66);
  [['⚔ 사냥터',-1,-58,'#e0c890'],['🏘 마을',1,-44,'#c8b890'],['☠ 성벽 밖',-1,-30,'#c87a6a']].forEach(function(q){var w=50;ctx.save();ctx.translate(X,Y+q[2]);ctx.fillStyle='#4a3622';ctx.beginPath();if(q[1]<0){ctx.moveTo(-w,0);ctx.lineTo(-w+7,-6);ctx.lineTo(6,-6);ctx.lineTo(6,6);ctx.lineTo(-w+7,6)}else{ctx.moveTo(w,0);ctx.lineTo(w-7,-6);ctx.lineTo(-6,-6);ctx.lineTo(-6,6);ctx.lineTo(w-7,6)}ctx.closePath();ctx.fill();ctx.strokeStyle='#2a1c10';ctx.lineWidth=1;ctx.stroke();ctx.font='bold '+(8.5*FZ)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=q[3];ctx.fillText(q[0],q[1]<0?-w/2+3:w/2-3,.5);ctx.restore()})}
 var DR={well:well,board:board,stall:stall,wagon:wagon,rack:rack,books:books,brazier:brazier,sign:sign};
 var _tl=window.townList;window.townList=function(L){if(_tl)_tl(L);if(P.zone!='town')return;O.forEach(function(o){if(Math.abs((o.x-P.x)-(o.y-P.y))*IX>W/2+200||Math.abs((o.x-P.x)+(o.y-P.y))*IY>H/2+200)return;L.push({d:o.x+o.y,f:function(){try{DR[o.t](o)}catch(e){}}})})};
})();
