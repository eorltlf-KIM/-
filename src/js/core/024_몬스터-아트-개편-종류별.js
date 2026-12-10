/* ===== 몬스터 아트 개편 (종류별) ===== */
var NARTK=null;
(function(){
 var _dm=dmg;dmg=function(m){if(m)m.hitT=tt;return _dm.apply(this,arguments)};
 function hx(c){if(c&&c.length==4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];return c}
 var MIXC={};function mix(h,t,k){h=hx(h);t=hx(t);var key=h+t+k;if(MIXC[key])return MIXC[key];var a=parseInt(h.slice(1),16),b=parseInt(t.slice(1),16);var r=Math.round(((a>>16)&255)*(1-k)+((b>>16)&255)*k),g=Math.round(((a>>8)&255)*(1-k)+((b>>8)&255)*k),bl=Math.round((a&255)*(1-k)+(b&255)*k);return MIXC[key]='#'+((1<<24)|(r<<16)|(g<<8)|bl).toString(16).slice(1)}
 function dk(c,k){return mix(c,'#000000',k)}function lt(c,k){return mix(c,'#ffffff',k)}
 var RGBC={};function rgb(c){c=hx(c);if(RGBC[c])return RGBC[c];var a=parseInt(c.slice(1),16);return RGBC[c]=((a>>16)&255)+','+((a>>8)&255)+','+(a&255)}
 var C,F,O='#140808',FL=0,PL=null,LW=2.1;
 function Q(pts,fill,ns){C.beginPath();C.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)C.lineTo(pts[i][0],pts[i][1]);C.closePath();C.fillStyle=F(fill);C.fill();if(!ns)C.stroke()}
 function E(x,y,rx,ry,fill,ns){C.beginPath();C.ellipse(x,y,rx,ry,0,0,7);C.fillStyle=F(fill);C.fill();if(!ns)C.stroke()}
 function glow(x,y,r,col,a){if(FL)return;var g=C.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb(col)+','+a+')');g.addColorStop(1,'rgba('+rgb(col)+',0)');C.fillStyle=g;C.fillRect(x-r,y-r,r*2,r*2)}
 function eyes(x1,x2,y,col,rx,ry){glow((x1+x2)/2,y,10,col,.55);C.fillStyle=F(col);C.beginPath();C.ellipse(x1,y,rx||2,ry||1.5,0,0,7);C.ellipse(x2,y,rx||2,ry||1.5,0,0,7);C.fill()}
 function bone(x1,y1,x2,y2,w,c){C.lineCap='round';C.strokeStyle=O;C.lineWidth=w+LW*1.6;C.beginPath();C.moveTo(x1,y1);C.lineTo(x2,y2);C.stroke();C.strokeStyle=F(c);C.lineWidth=w;C.stroke();C.strokeStyle=O;C.lineWidth=LW;C.lineCap='butt'}
 function line(pts,c,w){C.strokeStyle=F(c);C.lineWidth=w;C.beginPath();C.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)C.lineTo(pts[i][0],pts[i][1]);C.stroke();C.strokeStyle=O;C.lineWidth=LW}
 function st(m,melee){PL=P;var dx=PL.x-m.x,dy=PL.y-m.y,d=Math.hypot(dx,dy),w=0,a=0;
  if(melee){if(d<m.r+PL.r+46&&m.ac<.35&&m.ac>0)w=1-m.ac/.35;var f=m.l>=60&&!m.boss?1/1.1:1;if(m.ac>f-.18&&m.ac<=f)a=1-(f-m.ac)/.18}
  else{if(m.ac<.45&&m.ac>0&&d<(m.rg||0)+50)w=1-m.ac/.45;var f2=m.l>=60&&!m.boss?2/1.1:2;if(m.ac>f2-.2&&m.ac<=f2)a=1-(f2-m.ac)/.2}
  var mv=Math.hypot(m.x-(m._lx??m.x),m.y-(m._ly??m.y));m._lx=m.x;m._ly=m.y;m.wph=(m.wph||0)+mv*.18;
  return{w:Math.max(0,Math.min(1,w)),a:Math.max(0,Math.min(1,a)),h:m.hitT!=null?Math.max(0,1-(tt-m.hitT)/.16):0,ph:m.wph,mv:mv>.2}}
 function begin(X,Y,s,d,m,sh,k){C=ctx;FL=m.fl>0;var sl=m.sl>0||m.sz>0;F=FL?function(){return '#ffffff'}:sl?function(c){return c.charAt(0)=='#'?mix(c,'#8ac8ff',.45):c}:function(c){return c};
  C.save();C.translate(X,Y);C.fillStyle='rgba(0,0,0,.45)';C.beginPath();C.ellipse(0,2,18*s*sh,6*s*sh,0,0,7);C.fill();k=k||1;C.scale(s*d*k,s*k);LW=2.1/(s*k);C.lineJoin='round';C.lineWidth=LW;C.strokeStyle=O}
 function sq(S){if(S.h>0){var q=S.h;C.scale(1+.14*q,1-.14*q);C.rotate(-.14*q)}}
 function end(){C.restore()}
 NARTK={
 knight:function(X,Y,s,d,m,v){var S=st(m,1);begin(X,Y,s,d,m,1.2);sq(S);C.translate(0,S.mv?Math.sin(S.ph)*1.2:0);C.rotate(S.w*-.12+S.a*.1);var k=.46;C.scale(k,k);LW=2.1/(s*k);C.lineWidth=LW;
  var A=lt(v.col,.22),B=v.col,L1=dk(lt(v.col,.1),.2),L2=dk(v.col,.3),cape=mix(v.skin,'#000000',.62),ac=v.skin,lg=S.mv?Math.sin(S.ph)*5:0;
  Q([[-18,-2+lg],[-14,-40],[-2,-40],[-4,-2+lg]],L1);Q([[4,-2-lg],[2,-40],[14,-40],[18,-2-lg]],L2);
  Q([[-26,-92],[26,-92],[36,-18],[0,-30],[-38,-16]],cape);Q([[-26,-40],[-30,-92],[30,-92],[26,-40]],A);Q([[2,-40],[2,-92],[30,-92],[26,-40]],B);
  if(!FL)line([[-14,-80],[-4,-62],[-12,-50]],ac,2/(s*k)),line([[10,-84],[4,-66]],ac,2/(s*k));
  Q([[-28,-46],[28,-46],[27,-38],[-27,-38]],dk(v.col,.4));Q([[-5,-47],[5,-47],[5,-37],[-5,-37]],'#c9a13a');
  Q([[-44,-94],[-24,-102],[-16,-86],[-34,-78]],lt(v.col,.32));Q([[44,-94],[24,-102],[16,-86],[34,-78]],lt(v.col,.12));Q([[-40,-96],[-48,-112],[-34,-100]],'#d8c8a8');Q([[40,-96],[48,-112],[34,-100]],'#b8a888');
  Q([[-17,-100],[-19,-128],[0,-140],[19,-128],[17,-100]],lt(v.col,.15));Q([[0,-140],[19,-128],[17,-100],[0,-100]],dk(v.col,.1));Q([[-14,-118],[14,-118],[12,-110],[-12,-110]],'#140808');
  eyes(-6,6,-114,v.eye,3.5,2);Q([[-16,-130],[-30,-150],[-10,-136]],'#d8c8a8');Q([[16,-130],[30,-150],[10,-136]],'#b8a888');
  C.save();C.translate(30,-84);C.rotate(-.9-1.4*S.w+1.3*S.a);Q([[-6,-4],[6,-4],[5,30],[-5,30]],lt(v.col,.15));C.translate(0,34);Q([[-4,0],[4,0],[3,10],[-3,10]],dk(v.col,.4));Q([[-14,-2],[14,-2],[14,3],[-14,3]],'#c9a13a');
  glow(0,50,34,ac,.22+S.w*.25);Q([[-6,6],[6,6],[4,84],[0,96],[-4,84]],ac);Q([[-1.5,10],[1.5,10],[1,82],[0,88],[-1,82]],lt(ac,.6),1);C.restore();
  Q([[-34,-82],[-46,-56],[-36,-28],[-24,-50]],dk(lt(v.col,.1),.1));end()},
 imp:function(X,Y,s,d,m,v){var S=st(m,1);begin(X,Y,s,d,m,1);sq(S);C.translate(0,-(S.mv?Math.abs(Math.sin(S.ph*1.3))*4:0)+S.w*4);
  var body=v.skin,sh=mix(v.skin,v.col,.45),wg=v.col,fp=Math.sin(tt*14+m.ac*3)*.5;
  C.save();C.translate(-4,-34);C.rotate(-.5+fp*.6);Q([[0,0],[-22,-14],[-18,-4],[-24,2],[-14,4],[-16,10],[-4,6]],wg);C.restore();
  C.save();C.translate(4,-34);C.rotate(.2-fp*.5);Q([[0,0],[16,-16],[14,-6],[20,-2],[11,2],[12,8],[2,6]],dk(wg,.2));C.restore();
  line([[-6,-14],[-16,-10],[-24,-18],[-24,-26]],dk(wg,.1),3);glow(-24,-30,10,v.skin,.6);Q([[-24,-36],[-20,-28],[-24,-24],[-28,-28]],lt(v.skin,.3));
  var lg=S.mv?Math.sin(S.ph*1.3)*3:0;Q([[-8,-14],[-12,-6+lg],[-14,0],[-7,0],[-4,-12]],v.leg);Q([[4,-12],[8,-6-lg],[10,0],[3,0],[0,-12]],dk(v.leg,.2));
  Q([[-11,-16],[-12,-32],[0,-38],[12,-32],[11,-16],[0,-12]],body);Q([[0,-38],[12,-32],[11,-16],[0,-12]],sh);
  C.save();C.translate(9,-30);C.rotate(.5-S.w*1.6+S.a*1.2);Q([[-2,0],[3,0],[4,13],[-1,13]],sh);Q([[-2,13],[5,13],[6,17],[3,15],[1,18],[-1,15],[-3,17]],'#f0e0c0');C.restore();
  Q([[-10,-36],[-12,-50],[-4,-58],[8,-58],[13,-50],[11,-37],[0,-33]],lt(body,.1));Q([[3,-58],[8,-58],[13,-50],[11,-37],[3,-34]],sh);
  if(v.horn){Q([[-8,-54],[-15,-66],[-4,-58]],'#f0e0c0');Q([[6,-56],[11,-68],[10,-56]],'#d8c8a8')}else{Q([[-9,-50],[-17,-58],[-8,-56]],sh);Q([[9,-52],[16,-60],[10,-56]],sh)}
  eyes(-1,7,-47,v.eye,2.2,1.6);line([[-3,-41],[3,-39],[9,-41]],dk(v.col,.5),1.4/s);end()},
 golem:function(X,Y,s,d,m,v){var S=st(m,1);begin(X,Y,s,d,m,1.2,.82);sq(S);C.translate(0,-(S.mv?Math.abs(Math.sin(S.ph*.7))*2:0));var pu=.55+.45*Math.sin(tt*2.2+(m.x%7)),A=lt(v.col,.15),B=v.col,ac=v.skin;
  var lg=S.mv?Math.sin(S.ph*.7)*3:0;Q([[-16,0],[-18,-16],[-6,-18],[-4,lg]],lt(v.col,.05));Q([[4,-lg],[6,-18],[18,-16],[16,0]],dk(v.col,.15));
  Q([[-22,-14],[-28,-36],[-20,-56],[0,-62],[20,-56],[28,-36],[22,-14],[0,-10]],A);Q([[0,-62],[20,-56],[28,-36],[22,-14],[0,-10]],B);
  if(!FL){glow(0,-36,30,ac,.22*pu);C.globalAlpha=.65+.35*pu;line([[-14,-50],[-6,-38],[-12,-26]],ac,2.2/(s*.82));line([[4,-54],[10,-40],[6,-30],[14,-20]],ac,2.2/(s*.82));line([[-4,-22],[2,-14]],ac,2.2/(s*.82));C.globalAlpha=1}
  Q([[-9,-58],[-10,-70],[0,-74],[10,-70],[9,-58]],lt(v.col,.1));Q([[0,-74],[10,-70],[9,-58],[0,-58]],dk(v.col,.1));glow(0,-65,10,v.eye,.7);C.fillStyle=F(v.eye);C.fillRect(-6,-67,4,2.5);C.fillRect(2,-67,4,2.5);
  function arm(x,sg,c){C.save();C.translate(x,-50);C.rotate(sg*.05-S.w*2.4+S.a*2.2);Q([[-6,0],[6,0],[7,20],[-7,20]],c);Q([[-10,20],[10,20],[11,34],[0,38],[-11,34]],lt(c,.08));C.restore()}
  arm(-24,1,A);arm(24,-1,B);if(S.a>.2&&S.a<.9&&!FL){C.fillStyle='rgba(120,100,90,'+(.4*(1-S.a))+')';C.beginPath();C.ellipse(22,2,18*(1.2-S.a),5,0,0,7);C.fill()}end()},
 caster:function(X,Y,s,d,m,v){var S=st(m,0);begin(X,Y,s,d,m,1);sq(S);C.translate(0,Math.sin(tt*3+(m.y%5))*.6);var A=lt(v.col,.1),B=dk(v.col,.25);
  Q([[-12,0],[-9,-34],[9,-34],[12,0],[0,3]],A);Q([[0,-34],[9,-34],[12,0],[0,3]],B);Q([[-12,0],[12,0],[11,-4],[-11,-4]],'#c9a13a');
  Q([[-10,-32],[-11,-52],[0,-60],[11,-52],[10,-32]],v.col);Q([[0,-60],[11,-52],[10,-32],[0,-34]],dk(v.col,.35));Q([[-6,-50],[6,-50],[5,-38],[-5,-38]],'#120606');eyes(-2.4,2.4,-45,v.eye,1.5,1.5);
  C.save();C.translate(10,-30);C.rotate(-.15-S.w*.7+S.a*.6);line([[0,22],[0,-28]],'#6a4a2a',3);var o=4+S.w*4+Math.sin(tt*8)*.6;glow(0,-32,16+S.w*14,v.skin,.55+S.w*.3);E(0,-32,o,o,v.skin);C.fillStyle=F(lt(v.skin,.6));C.beginPath();C.arc(-1,-33,o*.45,0,7);C.fill();Q([[-3,-4],[3,-4],[3,4],[-3,4]],lt(v.col,.3));C.restore();
  Q([[-9,-30],[-15,-16],[-11,-14],[-6,-26]],v.col);end()},
 zombie:function(X,Y,s,d,m,v){var S=st(m,1);begin(X,Y,s,d,m,1);sq(S);var lur=S.mv?Math.sin(S.ph*.8)*.08:0;C.rotate(.12+lur-S.w*.08);
  var lg=S.mv?Math.sin(S.ph*.8)*4:0;Q([[-9,0+lg*.3],[-8,-24],[-2,-24],[-3,0]],v.leg);Q([[3,0],[2,-24],[8,-24],[10,-lg*.3]],dk(v.leg,.25));
  C.save();C.translate(-4,-44);C.rotate(-.2-S.w*1.1+S.a*.9);Q([[0,-3],[22,-2],[22,3],[0,3]],dk(v.skin,.25));C.restore();
  Q([[-12,-22],[-13,-48],[10,-50],[13,-22],[7,-17],[3,-22],[-3,-17],[-8,-22]],v.col);Q([[0,-49],[10,-50],[13,-22],[7,-17],[3,-22],[0,-20]],dk(v.col,.25));
  line([[-8,-40],[-2,-34]],dk(v.col,.45),1.5);line([[4,-30],[8,-26]],dk(v.col,.45),1.5);
  Q([[-1,-50],[-2,-62],[6,-67],[14,-62],[14,-52],[6,-48]],v.skin);Q([[6,-67],[14,-62],[14,-52],[6,-48]],dk(v.skin,.2));line([[7,-53],[13,-53]],'#2a1a10',1.6);eyes(6,11,-58,v.eye,1.7,1.7);
  C.save();C.translate(6,-44);C.rotate(-.1-S.w*1.2+S.a*1);Q([[0,-3],[24,-2],[24,3],[0,3]],v.skin);Q([[24,-3],[29,-4],[28,0],[29,4],[24,3]],dk(v.skin,.1));C.restore();end()},
 skel:function(X,Y,s,d,m,v){var S=st(m,1);begin(X,Y,s,d,m,.9);sq(S);C.translate(0,S.mv?Math.abs(Math.sin(S.ph))*1.5:0);var b=v.skin,lg=S.mv?Math.sin(S.ph)*5:0;
  bone(-4,-26,-6+lg,0,3,dk(b,.15));bone(4,-26,6-lg,0,3,b);Q([[-8,-26],[8,-26],[6,-22],[-6,-22]],b);bone(0,-26,0,-48,3,b);
  for(var i=0;i<3;i++){C.strokeStyle=O;C.lineWidth=3.2;C.beginPath();C.ellipse(0,-32-i*5,8-i*.6,2.6,0,3.3,6.1);C.stroke();C.strokeStyle=F(b);C.lineWidth=1.8;C.stroke()}C.lineWidth=LW;
  Q([[-12,-48],[-4,-50],[-4,-44],[-12,-42]],v.col);
  C.save();C.translate(7,-46);C.rotate(.3-S.w*1.6+S.a*1.5);bone(0,0,0,16,2.4,b);C.translate(0,16);Q([[-2,0],[2,0],[2,4],[-2,4]],'#4a3a2a');Q([[-7,0],[7,0],[7,2],[-7,2]],dk(v.col,.2));Q([[-2.5,4],[2.5,4],[2,28],[0,32],[-2,28]],mix(v.col,'#9a9a9a',.4));C.restore();
  Q([[-7,-50],[-8,-60],[0,-65],[8,-60],[7,-50],[3,-47],[-3,-47]],b);Q([[0,-65],[8,-60],[7,-50],[3,-47],[0,-48]],dk(b,.12));Q([[-5,-58],[-1,-58],[-2,-54],[-5,-54]],'#140808',1);Q([[1,-58],[5,-58],[5,-54],[2,-54]],'#140808',1);eyes(-3,3,-56,v.eye,1.2,1.2);
  bone(-7,-46,-11,-30,2.2,dk(b,.15));end()},
 archer:function(X,Y,s,d,m,v){var S=st(m,0);begin(X,Y,s,d,m,.9);sq(S);var b=v.skin,lg=S.mv?Math.sin(S.ph)*5:0;
  bone(-4,-26,-6+lg,0,3,dk(b,.15));bone(4,-26,6-lg,0,3,b);Q([[-8,-26],[8,-26],[6,-22],[-6,-22]],b);bone(0,-26,0,-48,3,b);
  for(var i=0;i<3;i++){C.strokeStyle=O;C.lineWidth=3.2;C.beginPath();C.ellipse(0,-32-i*5,8-i*.6,2.6,0,3.3,6.1);C.stroke();C.strokeStyle=F(b);C.lineWidth=1.8;C.stroke()}C.lineWidth=LW;
  Q([[-9,-50],[9,-50],[11,-40],[-11,-40]],v.col);
  var pull=S.w*8;C.save();C.translate(14,-40);C.strokeStyle=O;C.lineWidth=4;C.beginPath();C.arc(-8,0,16,-1.1,1.1);C.stroke();C.strokeStyle=F('#6a4a2a');C.lineWidth=2.4;C.stroke();
  C.strokeStyle=F('#ddd');C.lineWidth=.8;C.beginPath();C.moveTo(-8+16*Math.cos(-1.1),16*Math.sin(-1.1));C.lineTo(-pull-1,0);C.lineTo(-8+16*Math.cos(1.1),16*Math.sin(1.1));C.stroke();
  if(S.w>0||S.a<.3){line([[-pull-1,0],[14,0]],'#c8b890',1.4);Q([[14,-2],[18,0],[14,2]],'#aaa',1)}C.restore();C.lineWidth=LW;
  bone(6,-46,12,-40,2.2,b);bone(-6,-46,6-pull,-40,2.2,dk(b,.15));
  Q([[-7,-50],[-8,-60],[0,-65],[8,-60],[7,-50],[3,-47],[-3,-47]],b);Q([[0,-65],[8,-60],[7,-50],[3,-47],[0,-48]],dk(b,.12));Q([[-6,-60],[0,-67],[8,-61],[8,-57],[-8,-57]],v.col);Q([[1,-56],[5,-56],[5,-52],[2,-52]],'#140808',1);eyes(3,3.2,-54,v.eye,1.3,1.3);end()},
 demon:function(X,Y,s,d,m,v){var S=st(m,1);begin(X,Y,s,d,m,1.2);sq(S);C.translate(0,S.mv?Math.abs(Math.sin(S.ph*.8))*1.5:0);var A=v.skin,B=dk(v.skin,.28),wf=Math.sin(tt*3+m.x%3)*.12;
  C.save();C.translate(-4,-50);C.rotate(-.3+wf);Q([[0,0],[-30,-26],[-26,-10],[-36,-4],[-24,0],[-28,10],[-10,6]],v.col);C.restore();C.save();C.translate(4,-50);C.rotate(.3-wf);Q([[0,0],[26,-28],[24,-12],[34,-6],[22,0],[24,10],[8,6]],dk(v.col,.2));C.restore();
  var lg=S.mv?Math.sin(S.ph*.8)*4:0;Q([[-11,-24],[-14,-12],[-8,-4+lg*.4],[-12,0],[-4,0],[-3,-10],[-4,-24]],v.leg);Q([[4,-24],[3,-10],[6,0],[13,0],[9,-6],[12,-14],[10,-24]],dk(v.leg,.25));
  Q([[-14,-24],[-18,-50],[-8,-56],[8,-56],[18,-50],[14,-24],[0,-20]],A);Q([[0,-56],[8,-56],[18,-50],[14,-24],[0,-20]],B);line([[-8,-44],[-2,-42]],B,1.4);line([[-7,-36],[-2,-34]],B,1.4);
  C.save();C.translate(15,-48);C.rotate(.3-S.w*1.8+S.a*1.6);Q([[-4,0],[4,0],[5,18],[-4,18]],A);Q([[-5,18],[6,18],[8,24],[4,22],[2,26],[0,22],[-3,25]],'#f0e0c0');C.restore();
  Q([[-8,-54],[-9,-66],[0,-71],[9,-66],[8,-54],[0,-51]],A);Q([[0,-71],[9,-66],[8,-54],[0,-51]],B);
  if(v.horn){Q([[-6,-66],[-16,-82],[-12,-66]],'#e8dcc4');Q([[6,-66],[16,-82],[12,-66]],'#c8bca4')}eyes(-3,4,-62,v.eye,2,1.5);line([[-3,-56],[4,-56]],'#2a0a08',1.4);
  C.save();C.translate(-15,-48);C.rotate(-.2);Q([[-4,0],[4,0],[4,16],[-4,16]],B);C.restore();end()},
 giant:function(X,Y,s,d,m,v){var S=st(m,1);begin(X,Y,s,d,m,1.3,.85);sq(S);C.translate(0,-(S.mv?Math.abs(Math.sin(S.ph*.6))*2:0));var A=v.skin,B=dk(v.skin,.3);
  var lg=S.mv?Math.sin(S.ph*.6)*3:0;Q([[-15,0],[-16,-18],[-4,-18],[-4,lg]],dk(A,.15));Q([[4,-lg],[4,-18],[16,-18],[16,0]],B);
  Q([[-20,-16],[-26,-40],[-16,-60],[6,-64],[24,-54],[26,-34],[20,-16],[0,-12]],A);Q([[6,-64],[24,-54],[26,-34],[20,-16],[0,-12]],B);
  Q([[-21,-20],[21,-20],[19,-8],[8,-4],[0,-10],[-8,-4],[-19,-8]],v.col);line([[-12,-46],[-2,-42]],B,1.6);
  Q([[0,-60],[-2,-72],[8,-77],[17,-70],[15,-60]],A);Q([[8,-77],[17,-70],[15,-60],[8,-60]],B);eyes(5,12,-69,v.eye,1.8,1.4);if(v.horn){Q([[2,-72],[-6,-84],[5,-75]],'#e8e8f0');Q([[13,-73],[20,-85],[16,-72]],'#d0d0dc')}else{Q([[5,-62],[4,-57],[7,-61]],'#f0e8d0',1);Q([[12,-62],[13,-57],[10,-61]],'#f0e8d0',1)}
  C.save();C.translate(22,-50);C.rotate(.4-S.w*2.2+S.a*2);Q([[-5,0],[5,0],[5,18],[-5,18]],A);Q([[-3,16],[3,16],[5,44],[-5,44]],'#6a4a2a');Q([[-8,40],[8,40],[10,58],[-10,58]],'#5a3a1e');Q([[6,44],[12,46],[7,48]],'#ccc',1);Q([[-6,50],[-12,52],[-7,54]],'#ccc',1);C.restore();
  C.save();C.translate(-20,-50);C.rotate(-.15);Q([[-5,0],[5,0],[5,20],[-5,20]],B);C.restore();end()},
 wraith:function(X,Y,s,d,m,v){var S=st(m,1);begin(X,Y,s,d,m,.8);sq(S);var fl=Math.sin(tt*2.4+m.x%5)*3;C.translate(0,-8+fl);if(!FL)C.globalAlpha=.88;var A=lt(v.col,.12),B=dk(v.col,.25);
  var w=tt*4;Q([[-12,-30],[-14,-4],[-9,4+Math.sin(w)*3],[-5,-2],[-1,6+Math.sin(w+1)*3],[3,-1],[7,5+Math.sin(w+2)*3],[11,-2],[13,-30]],A);Q([[0,-30],[13,-30],[11,-2],[7,5+Math.sin(w+2)*3],[3,-1],[0,0]],B);
  Q([[-11,-28],[-12,-52],[0,-60],[12,-52],[11,-28]],v.col);Q([[0,-60],[12,-52],[11,-28],[0,-30]],B);Q([[-6,-50],[6,-50],[5,-38],[-5,-38]],'#080410');eyes(-2.5,2.5,-45,v.eye,1.8,1.4);
  C.save();C.translate(10,-34);C.rotate(-.2-S.w*1.4+S.a*1.3);Q([[-2,-3],[14,-2],[14,2],[-2,3]],A);line([[14,-2],[20,-5]],v.skin,1.4);line([[14,0],[21,0]],v.skin,1.4);line([[14,2],[20,5]],v.skin,1.4);C.restore();
  if(!FL){C.globalAlpha=.5;for(var i=0;i<3;i++){var k=(tt*.7+i/3)%1;C.fillStyle=F(v.skin);C.beginPath();C.arc(Math.sin(i*2+tt)*8,6-k*20+fl*.2,1.5*(1-k),0,7);C.fill()}}C.globalAlpha=1;end()},
 vampire:function(X,Y,s,d,m,v){var S=st(m,1);begin(X,Y,s,d,m,1);sq(S);var sp=S.w*.5,lg=S.mv?Math.sin(S.ph)*4:0;
  Q([[-12,-52],[-22-sp*16,-6],[-4,-10],[12,-6],[22+sp*14,-8],[12,-52]],'#6a0a1a');
  Q([[-6,0],[-5,-26],[-1,-26],[-2,lg*.3]],v.leg);Q([[2,-lg*.3],[1,-26],[5,-26],[6,0]],dk(v.leg,.3));
  Q([[-9,-24],[-10,-50],[10,-50],[9,-24]],v.col);Q([[0,-50],[10,-50],[9,-24],[0,-24]],dk(v.col,.35));Q([[-3,-50],[3,-50],[2,-38],[-2,-38]],'#e8e0d8');Q([[-1,-46],[1,-46],[1,-40],[-1,-40]],'#a01020',1);
  Q([[-12,-50],[-14,-62],[-6,-54]],dk(v.col,.2));Q([[12,-50],[14,-62],[6,-54]],dk(v.col,.4));
  C.save();C.translate(9,-46);C.rotate(.2-S.w*1.5+S.a*1.4);Q([[-3,0],[3,0],[3,16],[-3,16]],v.col);Q([[-3,16],[4,16],[5,21],[2,19],[0,22],[-2,19]],v.skin);C.restore();
  Q([[-6,-52],[-7,-62],[0,-66],[7,-62],[6,-52],[0,-49]],v.skin);Q([[0,-66],[7,-62],[6,-52],[0,-49]],dk(v.skin,.15));Q([[-7,-60],[-7,-66],[0,-69],[7,-66],[7,-61],[0,-64]],'#140a10');eyes(-2.5,3,-57,v.eye,1.6,1.1);
  if(v.horn){Q([[-5,-64],[-10,-74],[-3,-66]],'#d8d0c8');Q([[5,-64],[10,-74],[3,-66]],'#b8b0a8')}end()},
 spider:function(X,Y,s,d,m,v){var S=st(m,1);begin(X,Y,s,d,m,1.3);sq(S);var w=S.mv?S.ph*2:tt*.5,rear=S.w*.4-S.a*.1;
  var lc=v.leg;for(var i=0;i<4;i++){var o=Math.sin(w+i*1.6)*3,bx=-4+i*4,sp=(i-1.5);
   line([[bx,-14],[bx-10+sp*2,-24+o],[bx-18+sp*4,0+o*.3]],O,4.2);line([[bx,-14],[bx-10+sp*2,-24+o],[bx-18+sp*4,0+o*.3]],dk(lc,.1),2.4);
   var o2=Math.sin(w+i*1.6+3)*3;line([[bx,-14],[bx+10+sp*2,-24+o2],[bx+18+sp*4,0+o2*.3]],O,4.2);line([[bx,-14],[bx+10+sp*2,-24+o2],[bx+18+sp*4,0+o2*.3]],lc,2.4)}
  C.save();C.rotate(-rear);E(-10,-16,14,11,v.col);E(-12,-20,7,5,dk(v.col,.15),1);if(!FL){glow(-10,-17,14,v.skin,.25)}Q([[-14,-22],[-10,-14],[-6,-22],[-10,-18]],v.skin,1);Q([[-17,-14],[-10,-10],[-3,-14],[-10,-12]],v.skin,1);
  E(8,-16,9,7,dk(v.col,.2));Q([[14,-14],[20,-8],[16,-10]],'#e8dcc4',1);Q([[14,-18],[21,-14],[16,-15]],'#d8ccb4',1);
  glow(13,-19,8,v.eye,.6);C.fillStyle=F(v.eye);for(var j=0;j<3;j++){C.beginPath();C.arc(11+j*2,-20+(j%2),1.2,0,7);C.fill()}C.restore();end()}
 };
})();
