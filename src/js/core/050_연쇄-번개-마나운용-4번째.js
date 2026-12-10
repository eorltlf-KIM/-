/* ===== 연쇄 번개 (마나운용 4번째) ===== */
(function(){
 TREE.staff.nodes.push({id:'m6',n:'연쇄 번개',act:4,cd:.6,mp:16,max:5,d:function(r){r=Math.max(r,1);return '쿨타임 없이 누르고 있으면 계속 시전(0.6초 간격). 가까운 적에게 번개를 쏘아 주변 적에게 '+(r+2)+'번 튕깁니다(튕기는 거리 260): 첫 타 기본공격의 '+(160+(r-1)*30)+'% 피해, 튕길 때마다 15% 감소 + 0.3초 감전'}});
 SKG.m6='<path d="M27 6 L15 25 L23 25 L17 42 L33 19 L25 19 L31 6 Z" fill="#bfe3ff" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/><circle cx="9" cy="34" r="3" fill="#7bf"/><circle cx="40" cy="36" r="3" fill="#7bf"/><path d="M12 33 L16 30 M36 34 L32 30" stroke="#bfe3ff" stroke-width="1.6"/>';
 function chainFx(T){var hop=.07,L=hop*T.length+.45,tip0=window.__tip&&performance.now()-window.__tip[2]<300?[window.__tip[0]/ZOOM,window.__tip[1]/ZOOM]:null,ox=P.x,oy=P.y;
  fx.push({x:P.x,y:P.y,life:L,t:0,dr:function(k){var e=k*L;ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);try{var P0=tip0?[tip0[0]+(sx(P.x,P.y)-sx(ox,oy)),tip0[1]+(sy(P.x,P.y)-sy(ox,oy))]:[sx(P.x,P.y)+10,sy(P.x,P.y)-40];
   var pts=T.map(function(m){return [sx(m.x,m.y),sy(m.x,m.y)-(m.boss?40:24)]});chainDrawA(ctx,e,P0,pts)}catch(_){}ctx.restore()}})}
 window.chainDrawA=function(c,e,P0,T){var hop=.07;c.save();c.globalCompositeOperation='lighter';for(var i=0;i<T.length;i++){var a=i==0?P0:T[i-1],b=T[i],e2=e-i*hop;if(e2<0)break;var pr=Math.min(1,e2/.04),fd=Math.max(0,1-(e2-.04)/.35),dm=1-i*.1;if(fd<=0)continue;var seed=i*31+Math.floor(e*30);
   var p=bPath(a[0],a[1],b[0],b[1],10,18,seed);bStroke(c,p,pr,6*dm,'rgba(100,170,255,'+.45*fd+')',14);bStroke(c,p,pr,1.8*dm,'rgba(240,250,255,'+fd+')',4);
   if(pr>=1){var br=bPath(b[0],b[1],b[0]+(BR(seed)-.5)*40,b[1]+(BR(seed+1)-.5)*30,4,8,seed+5);bStroke(c,br,1,1,'rgba(180,220,255,'+.7*fd+')',4);bGl(c,b[0],b[1],26*dm,'170,215,255',.8*fd);for(var k2=0;k2<6;k2++){var aa=k2*1.05+i,rr=8+(1-fd)*22;c.fillStyle='rgba(220,240,255,'+fd+')';c.fillRect(b[0]+Math.cos(aa)*rr,b[1]+Math.sin(aa)*rr*.7,2,2)}}}c.restore()};
 SK.m6=function(r){var hops=r+2,mx_=mwx(),my_=mwy(),alive=mon.filter(function(m){return !m.dead&&!(m.alt&&m.hp<=0)});
  var first=null,bd=1e9;alive.forEach(function(m){var dp=hyp(m.x-P.x,m.y-P.y);if(dp>520)return;var dc=hyp(m.x-mx_,m.y-my_);if(dc<bd){bd=dc;first=m}});
  if(!first){toast('주변에 적이 없습니다','#9cf');P.cd[5]=0;P.mp+=mpC(TREE.staff.nodes[3]);return}
  var gO=rG('m6','overload'),gC=rG('m6','conduct');if(gO)hops++;var T=[first],cur=first;for(var h=1;h<=hops;h++){var nx=null,nd=1e9;alive.forEach(function(m){if(m===cur)return;var rep=T.indexOf(m)>=0;if(rep&&!gC)return;var d=hyp(m.x-cur.x,m.y-cur.y)+(rep?200:0),rg=260+40*gC;if(d<rg+(rep?200:0)&&d<nd){nd=d;nx=m}});if(!nx)break;T.push(nx);cur=nx}
  chainFx(T);var base=1.6+(r-1)*.3;if(typeof sfx=='function'){try{sfx('eqW')}catch(_){}}
  var seen=[];T.forEach(function(m,i){var rep=seen.indexOf(m)>=0;seen.push(m);setTimeout(function(){if(m.dead)return;dmg(m,base*Math.pow(.85,i)*(rep?.5:1),10);if(!m.boss)m.stun=Math.max(m.stun||0,.3)},i*70)});
  if(gO){var L_=T[T.length-1],lx=L_.x,ly=L_.y;setTimeout(function(){if(!L_.dead){lx=L_.x;ly=L_.y}for(var q=0;q<mon.length;q++){var e=mon[q];if(!e.dead&&hyp(e.x-lx,e.y-ly)<120+e.r)dmg(e,.6*gO,30)}
   sfxs(lx,ly,.55,function(k,X,Y){ctx.globalCompositeOperation='lighter';var a=1-k;bGl(ctx,X,Y-10,70*(.5+k*.6),'150,200,255',.75*a);ctx.strokeStyle='rgba(190,225,255,'+(.8*a)+')';ctx.lineWidth=2*a+.5;ctx.beginPath();ctx.ellipse(X,Y,120*Math.min(1,k*2.2),60*Math.min(1,k*2.2),0,0,6.283);ctx.stroke();
    for(var j=0;j<7;j++){var an=j*.9+1.3,rr=110*Math.min(1,k*2.5);var p=bPath(X,Y-12,X+Math.cos(an)*rr,Y+Math.sin(an)*rr*.5,6,12,j*13+7);bStroke(ctx,p,1,1.4,'rgba(200,232,255,'+a+')',6)}})},T.length*70+40)}};
})();

