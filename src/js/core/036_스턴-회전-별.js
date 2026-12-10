/* ===== 스턴 회전 별 ===== */
function stunFx(X,Y,sd){var c=ctx,t=tt*4.2+sd,rx=18*FZ,ry=5.5*FZ,st=[];for(var i=0;i<3;i++){var a=t+i*2.094;st.push([Math.cos(a),Math.sin(a)])}st.sort(function(p,q){return p[1]-q[1]});
 c.save();c.globalAlpha=.35;c.strokeStyle='#ffe680';c.lineWidth=1;c.beginPath();c.ellipse(X,Y,rx,ry,0,0,7);c.stroke();
 for(var j=0;j<3;j++){var p=st[j],x=X+p[0]*rx,y=Y+p[1]*ry,k=.7+.3*(p[1]+1)/2,r=5.4*FZ*k;c.globalAlpha=.55+.45*(p[1]+1)/2;c.save();c.translate(x,y);c.rotate(t*1.5+j);c.shadowColor='#ffcf30';c.shadowBlur=6;c.fillStyle='#ffe14a';c.beginPath();for(var q=0;q<10;q++){var aa=q*.6283-1.5708,rr=q%2?r*.45:r;c.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr)}c.closePath();c.fill();c.shadowBlur=0;c.fillStyle='#fff8d0';c.beginPath();c.arc(0,0,r*.28,0,7);c.fill();c.restore()}
 c.restore()}

