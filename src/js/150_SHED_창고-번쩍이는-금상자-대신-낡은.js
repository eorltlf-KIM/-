
/* SHED: 창고 — 번쩍이는 금상자 대신 낡은 나무 창고 */
(function(){
 function P2(x,y,z){return [sx(x,y),sy(x,y)-(z||0)]}
 function poly(p,f,s,lw){ctx.beginPath();ctx.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length;i++)ctx.lineTo(p[i][0],p[i][1]);ctx.closePath();if(f){ctx.fillStyle=f;ctx.fill()}if(s){ctx.strokeStyle=s;ctx.lineWidth=lw||1;ctx.stroke()}}
 function shed(n,hv){return box(n,hv)}
 function shedOld(n,hv){var x=n.x,y=n.y-6,hw=32,hd=24,H=42,R=20,c=ctx;
  var a=P2(x-hw,y-hd),b=P2(x+hw,y-hd),cc=P2(x+hw,y+hd),d=P2(x-hw,y+hd),au=P2(x-hw,y-hd,H+R),bu=P2(x+hw,y-hd,H+R),cu=P2(x+hw,y+hd,H),du=P2(x-hw,y+hd,H);
  /* 그림자 */
  var C=P2(x,y);c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(C[0],C[1]+8,62,24,0,0,7);c.fill();
  /* 벽: 앞(낮음)·옆 — 세로 판자 */
  var gf=c.createLinearGradient(d[0],0,cc[0],0);gf.addColorStop(0,'#3e3226');gf.addColorStop(1,'#2a2018');poly([d,cc,cu,du],gf,'#120c08');
  var gs=c.createLinearGradient(cc[0],0,b[0],0);gs.addColorStop(0,'#241a12');gs.addColorStop(1,'#16100a');poly([cc,b,P2(x+hw,y-hd,H+R),cu],gs,'#120c08');
  c.strokeStyle='rgba(10,6,4,.55)';c.lineWidth=1;for(var i=1;i<8;i++){var t=i/8,p0=[d[0]+(cc[0]-d[0])*t,d[1]+(cc[1]-d[1])*t],p1=[du[0]+(cu[0]-du[0])*t,du[1]+(cu[1]-du[1])*t];c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke()}
  for(var i=1;i<6;i++){var t=i/6,p0=[cc[0]+(b[0]-cc[0])*t,cc[1]+(b[1]-cc[1])*t],z=H+R*t;var p1=P2(x+hw,y+hd-2*hd*t,z);c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke()}
  /* 판자 얼룩·이끼 */
  c.fillStyle='rgba(70,90,50,.35)';c.beginPath();c.ellipse(d[0]+12,d[1]-4,10,4,0,0,7);c.fill();c.fillStyle='rgba(0,0,0,.18)';c.fillRect(d[0]+30,d[1]-38,6,26);
  /* 문 (살짝 열림, 안은 어두움) */
  var dx0=x-6,dp=[P2(dx0-14,y+hd),P2(dx0+14,y+hd),P2(dx0+14,y+hd,38),P2(dx0-14,y+hd,38)];poly(dp,'#0a0705','#1a120c',1.5);
  var dr=[P2(dx0+14,y+hd),P2(dx0+24,y+hd+14),P2(dx0+24,y+hd+14,38),P2(dx0+14,y+hd,38)];poly(dr,'#4a3828','#1a120c');c.strokeStyle='#2a2018';c.lineWidth=1.6;c.beginPath();var q1=P2(dx0+15,y+hd+2,10),q2=P2(dx0+23,y+hd+12,10),q3=P2(dx0+15,y+hd+2,30),q4=P2(dx0+23,y+hd+12,30);c.moveTo(q1[0],q1[1]);c.lineTo(q2[0],q2[1]);c.moveTo(q3[0],q3[1]);c.lineTo(q4[0],q4[1]);c.stroke();
  c.fillStyle='rgba(255,170,90,.10)';c.beginPath();c.moveTo(dp[0][0]+3,dp[0][1]-2);c.lineTo(dp[1][0]-3,dp[1][1]-2);c.lineTo(dp[1][0]-3,dp[1][1]-20);c.lineTo(dp[0][0]+3,dp[0][1]-20);c.fill();
  /* 경사 지붕 (뒤가 높음) + 빠진 널빤지 */
  var ra=P2(x-hw-6,y-hd-6,H+R+2),rb=P2(x+hw+6,y-hd-6,H+R+2),rc=P2(x+hw+6,y+hd+8,H-4),rd=P2(x-hw-6,y+hd+8,H-4);
  var gr=c.createLinearGradient(0,ra[1],0,rd[1]);gr.addColorStop(0,'#3a2c20');gr.addColorStop(1,'#241a12');poly([ra,rb,rc,rd],gr,'#0e0906',1.2);
  c.strokeStyle='rgba(14,9,6,.7)';c.lineWidth=1;for(var i=1;i<7;i++){var t=i/7,l=[rd[0]+(ra[0]-rd[0])*t,rd[1]+(ra[1]-rd[1])*t],r=[rc[0]+(rb[0]-rc[0])*t,rc[1]+(rb[1]-rc[1])*t];c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(r[0],r[1]);c.stroke()}
  var hl=[rd[0]+(rc[0]-rd[0])*.62,rd[1]+(rc[1]-rd[1])*.62],ht=[ra[0]+(rb[0]-ra[0])*.62,ra[1]+(rb[1]-ra[1])*.62];c.fillStyle='#0a0705';c.beginPath();c.moveTo(hl[0]+(ht[0]-hl[0])*.3,hl[1]+(ht[1]-hl[1])*.3);c.lineTo(hl[0]+(ht[0]-hl[0])*.3+14,hl[1]+(ht[1]-hl[1])*.3-6);c.lineTo(hl[0]+(ht[0]-hl[0])*.55+14,hl[1]+(ht[1]-hl[1])*.55-6);c.lineTo(hl[0]+(ht[0]-hl[0])*.55,hl[1]+(ht[1]-hl[1])*.55);c.fill();
  c.fillStyle='rgba(70,90,50,.4)';c.beginPath();c.ellipse(rd[0]+14,rd[1]-6,12,4,-.4,0,7);c.fill();
  /* 옆에 쌓인 상자·통 */
  function crate(cx,cy,z,s2){var w=s2;poly([P2(cx-w,cy-w,z+w*1.2),P2(cx+w,cy-w,z+w*1.2),P2(cx+w,cy+w,z+w*1.2),P2(cx-w,cy+w,z+w*1.2)],'#4a3a28','#1a120c');poly([P2(cx-w,cy+w,z),P2(cx+w,cy+w,z),P2(cx+w,cy+w,z+w*1.2),P2(cx-w,cy+w,z+w*1.2)],'#3a2c1e','#1a120c');poly([P2(cx+w,cy+w,z),P2(cx+w,cy-w,z),P2(cx+w,cy-w,z+w*1.2),P2(cx+w,cy+w,z+w*1.2)],'#261c12','#1a120c');var l=P2(cx-w,cy+w,z),r=P2(cx+w,cy+w,z+w*1.2);c.strokeStyle='rgba(20,12,6,.8)';c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(r[0],r[1]);c.stroke()}
  crate(x-hw-20,y+hd-4,0,15);crate(x-hw-18,y+hd-6,18,11);
  var br=P2(x+hw+14,y+hd+16);var g2=c.createLinearGradient(br[0]-10,0,br[0]+10,0);g2.addColorStop(0,'#4a3624');g2.addColorStop(1,'#20160c');c.fillStyle=g2;c.beginPath();c.moveTo(br[0]-9,br[1]);c.quadraticCurveTo(br[0]-11,br[1]-12,br[0]-9,br[1]-24);c.lineTo(br[0]+9,br[1]-24);c.quadraticCurveTo(br[0]+11,br[1]-12,br[0]+9,br[1]);c.closePath();c.fill();c.strokeStyle='#14100a';c.lineWidth=1.6;c.beginPath();c.moveTo(br[0]-10,br[1]-6);c.lineTo(br[0]+10,br[1]-6);c.moveTo(br[0]-10,br[1]-18);c.lineTo(br[0]+10,br[1]-18);c.stroke();
  /* 처마 밑 희미한 등 */
  var lp=P2(x+hw-8,y+hd+6,H-6),f=.75+.15*Math.sin(tt*7+1);c.strokeStyle='#1a120c';c.lineWidth=1;c.beginPath();c.moveTo(lp[0],lp[1]);c.lineTo(lp[0],lp[1]+5);c.stroke();c.fillStyle='#1e1610';c.fillRect(lp[0]-3.5,lp[1]+5,7,9);c.fillStyle='rgba(255,'+Math.round(160*f)+',80,.85)';c.fillRect(lp[0]-2,lp[1]+6.5,4,6);
  c.save();c.globalCompositeOperation='lighter';var lg=c.createRadialGradient(lp[0],lp[1]+10,1,lp[0],lp[1]+10,20);lg.addColorStop(0,'rgba(255,160,80,.22)');lg.addColorStop(1,'rgba(255,140,60,0)');c.fillStyle=lg;c.beginPath();c.arc(lp[0],lp[1]+10,20,0,7);c.fill();c.restore();try{LTS.push([lp[0],lp[1]+10,90,'#ff9a50'])}catch(e){}
  /* 이름 (NLABEL이 자연스러운 이름표로 다시 그림) */
  var X=sx(n.x,n.y),Y=sy(n.x,n.y);c.font='14px Georgia,serif';c.textAlign='center';c.fillStyle='#f0e0b0';c.fillText('📦 창고',X,Y-84)}
 function box(n,hv){var x=n.x,y=n.y,c=ctx,hw=26,hd=17,H=26;
  var C=P2(x,y);c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(C[0],C[1]+4,44,15,0,0,7);c.fill();
  /* 옆 자루·작은 상자 */
  var sk=P2(x-hw-10,y+hd+4);var sg=c.createRadialGradient(sk[0]-3,sk[1]-14,2,sk[0],sk[1]-10,14);sg.addColorStop(0,'#8a7a5a');sg.addColorStop(1,'#4a3e2a');c.fillStyle=sg;c.beginPath();c.moveTo(sk[0]-10,sk[1]);c.quadraticCurveTo(sk[0]-13,sk[1]-14,sk[0]-4,sk[1]-20);c.lineTo(sk[0]+3,sk[1]-22);c.quadraticCurveTo(sk[0]+12,sk[1]-14,sk[0]+10,sk[1]);c.closePath();c.fill();c.strokeStyle='#3a2a18';c.lineWidth=1.2;c.beginPath();c.moveTo(sk[0]-4,sk[1]-18);c.lineTo(sk[0]+4,sk[1]-19);c.stroke();
  /* 상자 몸통 */
  var a=P2(x-hw,y-hd),b=P2(x+hw,y-hd),cc=P2(x+hw,y+hd),d=P2(x-hw,y+hd),au=P2(x-hw,y-hd,H),bu=P2(x+hw,y-hd,H),cu=P2(x+hw,y+hd,H),du=P2(x-hw,y+hd,H);
  var gf=c.createLinearGradient(d[0],0,cc[0],0);gf.addColorStop(0,'#4a3826');gf.addColorStop(1,'#33261a');poly([d,cc,cu,du],gf,'#140c08');
  var gs=c.createLinearGradient(cc[0],0,b[0],0);gs.addColorStop(0,'#2a1e14');gs.addColorStop(1,'#1c140c');poly([cc,b,bu,cu],gs,'#140c08');
  c.strokeStyle='rgba(12,8,4,.55)';c.lineWidth=1;for(var k=1;k<3;k++){var z=H*k/3,l=P2(x-hw,y+hd,z),r=P2(x+hw,y+hd,z),r2=P2(x+hw,y-hd,z);c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(r[0],r[1]);c.lineTo(r2[0],r2[1]);c.stroke()}
  /* 둥근 뚜껑 */
  var lid=function(t){var yy=y+hd-2*hd*t;return [P2(x-hw,yy,H+Math.sin(t*Math.PI)*10),P2(x+hw,yy,H+Math.sin(t*Math.PI)*10)]};
  c.beginPath();var p0=lid(0);c.moveTo(p0[0][0],p0[0][1]);c.lineTo(p0[1][0],p0[1][1]);for(var i=1;i<=8;i++){var q=lid(i/8);c.lineTo(q[1][0],q[1][1])}for(var i=8;i>=0;i--){var q=lid(i/8);c.lineTo(q[0][0],q[0][1])}c.closePath();var gl=c.createLinearGradient(0,du[1]-14,0,du[1]);gl.addColorStop(0,'#5a4430');gl.addColorStop(1,'#3a2a1c');c.fillStyle=gl;c.fill();c.strokeStyle='#140c08';c.stroke();
  c.strokeStyle='rgba(12,8,4,.5)';for(var i=1;i<4;i++){c.beginPath();for(var j=0;j<=8;j++){var t=j/8,yy=y+hd-2*hd*t,pp=P2(x-hw+2*hw*i/4,yy,H+Math.sin(t*Math.PI)*10);j?c.lineTo(pp[0],pp[1]):c.moveTo(pp[0],pp[1])}c.stroke()}
  /* 녹슨 쇠띠 */
  c.strokeStyle='#4a4038';c.lineWidth=2.4;[-.62,.62].forEach(function(f){var xx=x+hw*f;c.beginPath();var b0=P2(xx,y+hd,0),b1=P2(xx,y+hd,H);c.moveTo(b0[0],b0[1]);c.lineTo(b1[0],b1[1]);for(var j=0;j<=8;j++){var t=j/8,pp=P2(xx,y+hd-2*hd*t,H+Math.sin(t*Math.PI)*10);c.lineTo(pp[0],pp[1])}c.stroke()});
  c.strokeStyle='rgba(120,70,40,.45)';c.lineWidth=1;[-.62,.62].forEach(function(f){var pp=P2(x+hw*f,y+hd,H*.5);c.beginPath();c.arc(pp[0],pp[1],1.6,0,7);c.stroke()});
  /* 자물쇠 고리 */
  var lk=P2(x,y+hd,H-3);c.fillStyle='#3a3430';c.fillRect(lk[0]-4,lk[1]-2,8,8);c.strokeStyle='#5a524a';c.lineWidth=1.4;c.beginPath();c.arc(lk[0],lk[1]-2,3,Math.PI,0);c.stroke();c.fillStyle='#14100c';c.fillRect(lk[0]-.8,lk[1]+1.5,1.6,3);
  /* 이끼·긁힘 */
  c.fillStyle='rgba(70,90,50,.35)';c.beginPath();c.ellipse(d[0]+8,d[1]-3,8,3,0,0,7);c.fill();c.strokeStyle='rgba(200,180,140,.18)';c.lineWidth=.8;c.beginPath();var s1=P2(x-hw*.3,y+hd,H*.6),s2=P2(x-hw*.05,y+hd,H*.45);c.moveTo(s1[0],s1[1]);c.lineTo(s2[0],s2[1]);c.stroke();
  
  var X=sx(n.x,n.y),Y=sy(n.x,n.y);c.font='14px Georgia,serif';c.textAlign='center';c.fillStyle='#f0e0b0';c.fillText('📦 창고',X,Y-60)}
 var _dn=drawNpc;drawNpc=function(n){if(n&&n.id=='stash'&&P.zone=='town'){var hv=false;try{hv=npcAt(mx,my)===n}catch(e){}try{shed(n,hv)}catch(e){}return}return _dn.apply(this,arguments)};
})();
