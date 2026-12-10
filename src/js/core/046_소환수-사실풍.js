/* ===== 소환수 — 사실풍 ===== */
function petReal(c,id,o){var t=o.t,r=o.run||0,ph=t*(r>.15?14:3),sn=Math.sin(ph);
 function L(x0,y0,x1,y1,stops){var g=c.createLinearGradient(x0,y0,x1,y1);for(var i=0;i<stops.length;i++)g.addColorStop(stops[i][0],stops[i][1]);return g}
 function RG(x,y,r0,stops){var g=c.createRadialGradient(x,y,0,x,y,r0);for(var i=0;i<stops.length;i++)g.addColorStop(stops[i][0],stops[i][1]);return g}
 function el(x,y,rx,ry,f,rot){c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,7);c.fillStyle=f;c.fill()}
 function glow(x,y,rr,rgb,a){c.save();c.globalCompositeOperation='lighter';c.fillStyle=RG(x,y,rr,[[0,'rgba('+rgb+','+a+')'],[1,'rgba('+rgb+',0)']]);c.beginPath();c.arc(x,y,rr,0,7);c.fill();c.restore()}
 function leg(x,top,len,w,col,dz,paw){c.strokeStyle=col;c.lineCap='round';c.lineWidth=w;c.beginPath();c.moveTo(x,top);c.quadraticCurveTo(x+dz*.3,top+len*.55,x+dz,top+len);c.stroke();if(paw){el(x+dz+.6,top+len,w*.7,w*.4,paw)}}
 function fur(x,y,n,len,col,ang){c.strokeStyle=col;c.lineWidth=.6;c.beginPath();for(var i=0;i<n;i++){var a=(ang||0)+(i/n-.5)*.9,xx=x+(i-n/2)*1.6;c.moveTo(xx,y);c.lineTo(xx+Math.cos(a-1.57)*len*.3,y+Math.sin(a-1.57)*len)}c.stroke()}
 c.save();c.lineJoin='round';c.scale(1.3,1.3);
 if(id==0){/* 불꽃여우 */var g=.5+.5*Math.sin(t*9),tw=Math.sin(t*4)*.18;
  c.save();c.translate(-10,-13);c.rotate(-.55+tw);
  c.fillStyle=L(0,0,-20,-6,[[0,'#b4471a'],[.6,'#d8742c'],[1,'#f0c890']]);c.beginPath();c.moveTo(0,-3);c.bezierCurveTo(-8,-9,-18,-9,-23,-3);c.bezierCurveTo(-18,2,-8,4,0,3);c.fill();
  glow(-23,-3,11,'255,140,40',.55+.3*g);c.fillStyle=L(-18,0,-29,0,[[0,'rgba(255,200,90,.9)'],[1,'rgba(255,80,20,0)']]);c.beginPath();c.moveTo(-18,-5);c.quadraticCurveTo(-27-g*3,-9,-31-g*2,-2);c.quadraticCurveTo(-26,2,-18,3);c.fill();c.restore();
  leg(-6,-9,9,2.4,'#7a3214',-sn*3,'#1e0f08');leg(6,-9,9,2.4,'#7a3214',sn*3,'#1e0f08');
  el(0,-13,11.5,6.8,L(0,-20,0,-6,[[0,'#c25a20'],[.55,'#a8441a'],[1,'#e8c8a0']]));
  leg(-3,-9,9,2.6,'#9a4418',sn*3,'#24120a');leg(8,-9,9,2.6,'#9a4418',-sn*3,'#24120a');
  fur(-4,-18,6,2.5,'rgba(255,190,120,.35)');
  el(10,-12,5,5.5,L(0,-16,0,-6,[[0,'#d06a28'],[1,'#f4e6d0']]));
  c.fillStyle=L(10,-26,22,-12,[[0,'#c85e22'],[.7,'#b04a1a'],[1,'#e8d2b0']]);c.beginPath();c.moveTo(8,-22);c.quadraticCurveTo(13,-26,17,-21);c.lineTo(23,-15.5);c.quadraticCurveTo(18,-13,13,-13.5);c.quadraticCurveTo(8,-16,8,-22);c.fill();
  c.fillStyle='#f2e4cc';c.beginPath();c.moveTo(14,-16);c.lineTo(23,-15.5);c.quadraticCurveTo(18,-13,13,-13.8);c.fill();el(23,-15.6,1.1,.9,'#140a06');
  [[9.5,-23,7.5,-30,12,-25],[13,-24,13.5,-31,16,-23.5]].forEach(function(e,i){c.fillStyle=i?'#a8441a':'#8a3614';c.beginPath();c.moveTo(e[0],e[1]);c.lineTo(e[2],e[3]);c.lineTo(e[4],e[5]);c.fill();c.fillStyle='#1e0f08';c.beginPath();c.moveTo(e[2],e[3]);c.lineTo(e[2]+(e[0]-e[2])*.35,e[3]+(e[1]-e[3])*.35);c.lineTo(e[2]+(e[4]-e[2])*.35,e[3]+(e[5]-e[3])*.35);c.fill()});
  el(16.5,-19.5,1.3,1,'#1a0a02');glow(16.5,-19.6,3,'255,170,60',.6);c.fillStyle='#ffd88a';c.fillRect(16.6,-20,.6,.5)}
 else if(id==1){/* 이끼거북 */var bob=Math.sin(t*2)*.3;
  [[-9,1],[8,-1]].forEach(function(q){el(q[0]+(r>.1?sn*1.2*q[1]:0),-2.5,3.2,2.6,'#5a5a3a')});
  c.fillStyle=L(16,-12,24,-4,[[0,'#7a7a52'],[1,'#4a4a30']]);c.beginPath();c.moveTo(11,-8);c.quadraticCurveTo(17,-12+bob,22,-9+bob);c.quadraticCurveTo(24,-6+bob,20,-4.5+bob);c.quadraticCurveTo(15,-4,11,-4);c.fill();
  c.strokeStyle='rgba(30,30,15,.5)';c.lineWidth=.5;c.beginPath();c.moveTo(14,-9);c.lineTo(15,-5);c.moveTo(16.5,-9.5);c.lineTo(17,-5.5);c.stroke();el(20,-8.6+bob,.9,.8,'#0e0c06');glow(20,-8.6+bob,2,'200,230,120',.25);
  el(0,-4,14,3.5,'#3a3622');
  c.fillStyle=L(0,-22,0,-3,[[0,'#5a6a3a'],[.5,'#3e4a28'],[1,'#22281a']]);c.beginPath();c.moveTo(-15,-4);c.bezierCurveTo(-14,-20,14,-20,15,-4);c.quadraticCurveTo(0,-1,-15,-4);c.fill();
  c.strokeStyle='rgba(15,20,8,.45)';c.lineWidth=.7;c.beginPath();[[-7,-14],[0,-16],[7,-14],[-10,-8],[-3,-9],[4,-9],[10,-8]].forEach(function(h){for(var i=0;i<6;i++){var a=i*1.047;c[i?'lineTo':'moveTo'](h[0]+Math.cos(a)*3.4,h[1]+Math.sin(a)*2.4)}c.closePath()});c.stroke();
  [[-6,-16,5,2.4],[4,-17,4,2],[9,-12,3.5,2],[-11,-10,3,1.8]].forEach(function(m){el(m[0],m[1],m[2],m[3],'rgba(110,150,60,.85)');el(m[0]-.6,m[1]-.6,m[2]*.6,m[3]*.5,'rgba(160,190,90,.6)')});
  [[-4,-18,'#f0a0c0'],[5,-18.5,'#fff2c0'],[9,-13.5,'#f0a0c0'],[-10,-11.5,'#fff']].forEach(function(f){c.fillStyle=f[2];for(var i=0;i<5;i++){var a=i*1.257+t*.2;c.beginPath();c.arc(f[0]+Math.cos(a)*1.1,f[1]+Math.sin(a)*.8,.7,0,7);c.fill()}el(f[0],f[1],.5,.5,'#f0c040')});
  c.strokeStyle='rgba(200,220,150,.18)';c.lineWidth=1;c.beginPath();c.moveTo(-12,-11);c.quadraticCurveTo(-8,-18,0,-18.5);c.stroke()}
 else if(id==2){/* 별빛 올빼미 */var fl=Math.sin(t*(r>.15?16:6)),hv=Math.sin(t*2)*1.2;c.translate(0,hv);
  for(var i=0;i<5;i++){var a=t*.8+i*1.257,rr=16+Math.sin(t+i)*2;glow(Math.cos(a)*rr,-18+Math.sin(a)*rr*.45,2.5,'255,240,190',.7)}
  [-1,1].forEach(function(s){c.save();c.translate(s*5,-19);c.rotate(s*(.5+fl*.45));c.fillStyle=L(0,0,s*14,8,[[0,'#3a3a52'],[1,'#1a1a2a']]);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(s*10,-4,s*15,2);c.lineTo(s*13,5);c.lineTo(s*14,8);c.lineTo(s*10,8);c.quadraticCurveTo(s*4,7,0,6);c.fill();c.strokeStyle='rgba(180,180,210,.25)';c.lineWidth=.5;c.beginPath();for(var j=1;j<4;j++){c.moveTo(s*j*3,1+j*.3);c.lineTo(s*(j*3+2),7)}c.stroke();c.restore()});
  el(0,-15,7.5,10,L(0,-25,0,-5,[[0,'#56566e'],[.6,'#3a3a50'],[1,'#7a7088']]));
  c.fillStyle='rgba(220,210,190,.55)';for(var i=0;i<12;i++){var x=-4+(i%4)*2.6,y=-14+Math.floor(i/4)*3;c.beginPath();c.moveTo(x-.8,y);c.lineTo(x,y+1.2);c.lineTo(x+.8,y);c.fill()}
  el(0,-25,6.5,5.8,'#4a4a62');[-1,1].forEach(function(s){c.fillStyle='#3a3a52';c.beginPath();c.moveTo(s*3,-29.5);c.lineTo(s*5.5,-33);c.lineTo(s*5.5,-28);c.fill()});
  el(0,-24.5,5.6,4.6,RG(0,-24.5,6,[[0,'#d8ccb0'],[1,'#8a8070']]));
  [-2.4,2.4].forEach(function(x){el(x,-25,2,2,'#1a1206');glow(x,-25,4.5,'255,220,120',.55);el(x,-25,1.4,1.4,RG(x,-25,1.4,[[0,'#fff0b0'],[1,'#e09020']]));el(x,-25,.6,.7,'#000');c.fillStyle='#fff';c.fillRect(x+.2,-25.7,.5,.5)});
  c.fillStyle='#6a5030';c.beginPath();c.moveTo(-.9,-23.2);c.lineTo(.9,-23.2);c.lineTo(0,-21);c.fill();
  [-2,2].forEach(function(x){c.strokeStyle='#8a7040';c.lineWidth=.8;c.beginPath();c.moveTo(x,-5.5);c.lineTo(x-1,-3.5);c.moveTo(x,-5.5);c.lineTo(x+1,-3.5);c.stroke()})}
 else if(id==3){/* 서리늑대 */
  glow(26,-18,6,'170,220,255',.25+.15*Math.sin(t*3));
  c.save();c.translate(-13,-17);c.rotate(.35+Math.sin(t*3)*.1+(r>.1?-.3:0));c.fillStyle=L(0,0,-14,6,[[0,'#8a96a8'],[1,'#dfe8f0']]);c.beginPath();c.moveTo(0,-2);c.quadraticCurveTo(-9,-3,-15,5);c.quadraticCurveTo(-8,4,0,3);c.fill();c.restore();
  leg(-8,-12,12,2.6,'#5a6676',-sn*4,'#2a323c');leg(8,-12,12,2.6,'#5a6676',sn*4,'#2a323c');
  el(0,-16,14,7.2,L(0,-24,0,-9,[[0,'#7a8698'],[.5,'#9aa6b6'],[1,'#e8eef4']]));
  c.fillStyle=L(6,-28,16,-10,[[0,'#8e9aac'],[1,'#e0e8f0']]);c.beginPath();c.moveTo(4,-22);c.quadraticCurveTo(10,-27,15,-23);c.quadraticCurveTo(17,-15,12,-10);c.quadraticCurveTo(6,-12,4,-16);c.fill();
  fur(7,-24,7,3,'rgba(240,248,255,.4)',.3);
  leg(-4,-12,12,2.8,'#7a8698',sn*4,'#323a46');leg(10,-12,12,2.8,'#7a8698',-sn*4,'#323a46');
  c.fillStyle=L(12,-30,25,-18,[[0,'#7e8a9c'],[.6,'#a6b2c0'],[1,'#e8eef4']]);c.beginPath();c.moveTo(11,-25);c.quadraticCurveTo(15,-30,19,-26);c.lineTo(26,-21);c.quadraticCurveTo(24,-18.5,19,-18);c.quadraticCurveTo(13,-19,11,-25);c.fill();
  c.fillStyle='#eef4f8';c.beginPath();c.moveTo(18,-21);c.lineTo(26,-21);c.quadraticCurveTo(23,-18.4,18,-18.4);c.fill();el(26,-21.1,1.1,.9,'#10141a');
  [[12.5,-26,11.5,-33,15,-27],[15.5,-27,17,-33.5,18.5,-26]].forEach(function(e,i){c.fillStyle=i?'#8a96a8':'#6a7686';c.beginPath();c.moveTo(e[0],e[1]);c.lineTo(e[2],e[3]);c.lineTo(e[4],e[5]);c.fill()});
  el(19.5,-24.3,1.3,.9,'#0a1420');glow(19.5,-24.3,3.6,'140,210,255',.75);c.fillStyle='#e8f8ff';c.fillRect(19.6,-24.7,.6,.5);
  for(var i=0;i<3;i++){var q=(t*.6+i/3)%1;c.fillStyle='rgba(220,240,255,'+(.35*(1-q))+')';c.beginPath();c.arc(27+q*7,-20-q*3,1.2+q*2.5,0,7);c.fill()}}
 else if(id==4){/* 보물용 */var fl=Math.sin(t*(r>.15?14:5)),hv=Math.sin(t*2.2)*1.4;c.translate(0,hv-5);
  glow(0,-14,22,'255,190,60',.16);
  function wing(s,a){c.save();c.translate(-1,-19);c.scale(s,1);c.rotate(a);c.fillStyle=L(0,0,-4,-20,[[0,'rgba(170,90,20,.92)'],[1,'rgba(240,170,70,.75)']]);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-3,-12,-2,-21);c.quadraticCurveTo(-7,-15,-12,-16);c.quadraticCurveTo(-11,-10,-17,-9);c.quadraticCurveTo(-11,-5,-12,0);c.quadraticCurveTo(-6,-1,0,3);c.fill();c.strokeStyle='#7a4a12';c.lineWidth=1.1;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-3,-12,-2,-21);c.moveTo(-1,-6);c.lineTo(-12,-16);c.moveTo(-1,-3);c.lineTo(-17,-9);c.stroke();c.restore()}
  wing(-1,.25-fl*.45);
  c.strokeStyle=L(-20,0,-6,0,[[0,'#a87020'],[1,'#d8a838']]);c.lineWidth=3.6;c.lineCap='round';c.beginPath();c.moveTo(-6,-11);c.quadraticCurveTo(-14,-6,-16,-11+Math.sin(t*3)*2);c.quadraticCurveTo(-17,-15,-14,-16);c.stroke();c.fillStyle='#a87020';c.beginPath();c.moveTo(-14,-17.5);c.lineTo(-11,-18.5);c.lineTo(-13,-14.5);c.fill();
  [[-4,1],[4,-1]].forEach(function(q){c.strokeStyle='#b88428';c.lineWidth=2.4;c.beginPath();c.moveTo(q[0],-9);c.lineTo(q[0]+1,-4.5);c.stroke();el(q[0]+1.5,-4.3,1.4,.8,'#7a5014')});
  el(0,-13,9,7,L(0,-20,0,-6,[[0,'#e2aa32'],[.55,'#c48c20'],[1,'#f2dc94']]));
  c.fillStyle='rgba(250,232,170,.8)';c.beginPath();c.ellipse(2,-9.5,5,3,0,0,7);c.fill();c.strokeStyle='rgba(150,100,30,.45)';c.lineWidth=.5;c.beginPath();for(var i=0;i<4;i++){c.moveTo(-2+i*2.4,-12);c.lineTo(-2.4+i*2.4,-7)}c.stroke();
  c.fillStyle='rgba(255,240,180,.35)';for(var i=0;i<6;i++){c.beginPath();c.arc(-6+i*2,-17+(i%2),.8,0,7);c.fill()}
  c.fillStyle=L(4,-22,10,-14,[[0,'#e8b438'],[1,'#c89028']]);c.beginPath();c.moveTo(4,-17);c.quadraticCurveTo(7,-21,9,-22);c.lineTo(12,-20);c.quadraticCurveTo(10,-17,8,-13);c.fill();
  el(12,-23,5.5,4.6,L(12,-28,12,-19,[[0,'#f0c24a'],[1,'#c48c20']]));
  c.fillStyle=L(14,-24,20,-20,[[0,'#e8b438'],[1,'#d29a2a']]);c.beginPath();c.moveTo(14,-25.5);c.quadraticCurveTo(19,-25,20.5,-22.5);c.quadraticCurveTo(19,-20,14.5,-20.5);c.fill();
  el(19.6,-23.4,.6,.45,'#3a1a00');c.strokeStyle='#7a4a12';c.lineWidth=.5;c.beginPath();c.moveTo(15.5,-21.4);c.lineTo(20,-21.8);c.stroke();
  c.fillStyle='#f6e6b8';[[9,-26,4,-29.5,8,-24.5],[11.5,-27,8,-31.5,12,-26]].forEach(function(e){c.beginPath();c.moveTo(e[0],e[1]);c.quadraticCurveTo((e[0]+e[2])/2-1,(e[1]+e[3])/2-1,e[2],e[3]);c.lineTo(e[4],e[5]);c.fill()});
  el(14.2,-24.2,1.3,1.1,'#2a0e00');glow(14.2,-24.2,3,'255,120,30',.6);c.fillStyle='#ffe080';c.fillRect(14.4,-24.8,.6,.5);
  wing(1,-.15-fl*.5);
  for(var i=0;i<3;i++){var q=(t*.5+i/3)%1;c.fillStyle='rgba(255,220,120,'+(.6*(1-q))+')';c.fillRect(-4+i*5+Math.sin(t+i)*2,-4+q*8,1,1)}}
 c.restore()}

petSpr=petReal;try{for(var _k in _pic)delete _pic[_k]}catch(e){}

