
/* FEV: 사냥터 돌발 이벤트 — 보물 고블린 · 제단(30초 버프) · 저주받은 상자(3웨이브) */
(function(){
 var F=window.FEV={sh:[],ch:[],gob:null};
 MV['보물 고블린']={k:'imp',col:'#6a4a0a',skin:'#f0c840',leg:'#3a2808',eye:'#fff'};
 var BUF={rage:{n:'분노의 제단',ic:'🔥',c:'#ff6a3a',d:'공격력 +60%'},swift:{n:'신속의 제단',ic:'💨',c:'#6af0ff',d:'공격 속도 +50% · 이동 속도 +30%'},ward:{n:'수호의 제단',ic:'🛡️',c:'#ffe08a',d:'받는 피해 -50%'},wis:{n:'지혜의 제단',ic:'📖',c:'#b08aff',d:'경험치 2배'},luck:{n:'행운의 제단',ic:'🍀',c:'#7dff86',d:'아이템 품질 +100 · 골드 2배'}};
 var BK=Object.keys(BUF),DUR=30;P.shB=P.shB||{};
 function tiles(minD){if(!D||!D.ft)return null;var c=[];for(var i=0;i<D.ft.length;i++){var t=D.ft[i];if(D.bs&&D.bs.has&&D.bs.has(t[0]+','+t[1]))continue;var x=(t[0]+.5)*TS,y=(t[1]+.5)*TS;if(Math.hypot(x-P.x,y-P.y)<minD)continue;c.push([x,y])}return c}
 function pickPos(minD,avoid){var c=tiles(minD);if(!c||!c.length)return null;for(var k=0;k<30;k++){var q=c[Math.floor(Math.random()*c.length)],ok=true;(avoid||[]).forEach(function(a){if(Math.hypot(a.x-q[0],a.y-q[1])<400)ok=false});if(ok&&(!walk||walk(q[0],q[1],24)))return{x:q[0],y:q[1]}}return null}
 function mlv(){var r=MAPS[P.map].ml;return r[1]}
 function tpl(){var ts=MT.filter(function(t){return (t.mp||0)==P.map&&t.mp!=99&&!t.fan});return ts.length?ts:MT.filter(function(t){return (t.mp||0)==P.map})}
 /* 배치 */
 function roll(){F.sh=[];F.ch=[];F.gob=null;if(P.zone!='field'||!D||P.map==11||P.map==12||P.map==14)return;var used=[];
  if(Math.random()<.7){var p=pickPos(500,used);if(p){p.k=BK[Math.floor(Math.random()*BK.length)];F.sh.push(p);used.push(p)}}
  if(Math.random()<.25){var p2=pickPos(500,used);if(p2){p2.k=BK[Math.floor(Math.random()*BK.length)];F.sh.push(p2);used.push(p2)}}
  if(Math.random()<.4){var c=pickPos(600,used);if(c){c.st=0;c.w=0;c.ms=[];F.ch.push(c);used.push(c)}}
  if(Math.random()<.35){setTimeout(spawnGob,4000+Math.random()*8000)}}
 F.roll=roll;F.spawnGob=function(){spawnGob()};F.open=function(c){chOpen(c)};
 var _bd=buildDungeon;buildDungeon=function(){var r=_bd.apply(this,arguments);try{roll()}catch(e){}return r};
 var _gt=goTown;goTown=function(){F.sh=[];F.ch=[];F.gob=null;return _gt.apply(this,arguments)};
 /* 보물 고블린 */
 function spawnGob(){if(P.zone!='field'||!D||F.gob)return;var p=pickPos(450,[]);if(!p)return;var base=MT.find(function(t){return t.n=='화염 임프'})||MT[0];var t=Object.assign({},base,{n:'보물 고블린',col:'#f0c840',sp:0,dm:0,hp:2.6,r:13,mp:P.map});
  var n0=mon.length;mkMon(t,mlv(),false,p.x,p.y,false);var g=mon[n0];if(!g)return;g.gob=1;g.name='💰 보물 고블린';g.ac=999;g.rg=0;g.gt=0;g.gf=0;F.gob=g;toast('💰 어디선가 보물 고블린의 웃음소리가 들린다…','#ffd94a');try{sfx('coin')}catch(e){}}
 function gobUpd(dt){var g=F.gob;if(!g)return;if(g.dead){F.gob=null;return}g.ac=999;var dx=g.x-P.x,dy=g.y-P.y,d=Math.hypot(dx,dy)||1;
  if(g.hp<g.mh&&!g.gf){g.gf=1;g.gt=0;toast('💰 보물 고블린이 도망친다! 20초 안에 잡으세요','#ffd94a')}
  if(g.gf){g.gt+=dt;if(g.gt>20){for(var k=0;k<20;k++)sparks.push({x:g.x+R(-12,12),y:g.y+R(-20,4),vx:R(-60,60),vy:R(-90,-20),life:.8,t:0,c:k%2?'#ffd94a':'#fff',r:R(1.5,3)});g.dead=1;g.hp=0;F.gob=null;toast('보물 고블린이 차원문으로 사라졌다…','#c8b898');return}}
  var sp=d<360||g.gf?150:40,ax,ay;if(d<360||g.gf){ax=dx/d;ay=dy/d}else{g.wa=(g.wa||Math.random()*6)+R(-.6,.6)*dt*3;ax=Math.cos(g.wa);ay=Math.sin(g.wa)}
  var nx=g.x+ax*sp*dt,ny=g.y+ay*sp*dt;if(!D||walk(nx,ny,12)){g.x=nx;g.y=ny}else if(walk(g.x-ay*sp*dt,g.y+ax*sp*dt,12)){g.x-=ay*sp*dt;g.y+=ax*sp*dt}else if(walk(g.x+ay*sp*dt,g.y-ax*sp*dt,12)){g.x+=ay*sp*dt;g.y-=ax*sp*dt}else g.wa=Math.random()*6;
  if(Math.random()<.25)sparks.push({x:g.x+R(-8,8),y:g.y-R(10,30),vx:R(-15,15),vy:R(-40,-10),life:.6,t:0,c:'#ffd94a',r:R(1,2)})}
 var _k=kill;kill=function(m){var was=m&&m.dead,r=_k.apply(this,arguments);if(m&&!was&&m.gob){var ml=m.l;for(var i=0;i<14;i++)loot.push({k:'g',x:m.x+R(-50,50),y:m.y+R(-35,35),v:Math.round(RI(3,6)*ml*4*(1+(S.gf||0)/100))});loot.push({k:'h',x:m.x+R(-20,20),y:m.y+R(-20,20)});if(Math.random()<.5)loot.push({k:'h',x:m.x+R(-30,30),y:m.y+R(-30,30)});if(Math.random()<.5){var it=genItem(ml+2,70);loot.push({k:'i',x:m.x+R(-30,30),y:m.y+R(-30,30),it:it,t:0})}
   ring(m.x,m.y,140,'#ffd94a');toast('💰 보물 고블린 처치! 보물이 쏟아진다','#ffd94a');try{sfx('fbig')}catch(e){}F.gob=null}
   if(m&&!was){F.ch.forEach(function(c){if(c.st==1&&c.ms.indexOf(m)>=0){c.ms=c.ms.filter(function(x){return x!==m&&!x.dead})}})}return r};
 /* 제단 */
 function bufOn(k){return P.shB&&P.shB[k]&&P.shB[k]>tt}
 function shUpd(){F.sh.forEach(function(s){if(s.used)return;if(Math.hypot(P.x-s.x,P.y-s.y)<46){s.used=1;var b=BUF[s.k];P.shB[s.k]=tt+DUR;recalc();ring(s.x,s.y,120,b.c);for(var i=0;i<24;i++)sparks.push({x:s.x+R(-20,20),y:s.y+R(-10,10),vx:R(-80,80),vy:R(-160,-40),life:1,t:0,c:b.c,r:R(1.5,3)});toast(b.ic+' '+b.n+' — '+b.d+' (30초)',b.c);try{sfx('fok')}catch(e){}}})}
 var _rc=recalc;recalc=function(){var r=_rc.apply(this,arguments);try{if(typeof S!='undefined'&&S){if(bufOn('rage'))S.dmgp+=60;if(bufOn('swift')){S.aspd+=50;S.ms+=30}if(bufOn('wis'))S.xp=(S.xp||0)+100;if(bufOn('luck')){S.mf=(S.mf||0)+100;S.gf=(S.gf||0)+100}}}catch(e){}return r};
 var _h=hurt;hurt=function(d,ml){if(bufOn('ward'))d*=.5;return _h.call(this,d,ml)};
 var act={};setInterval(function(){var ch=false;BK.forEach(function(k){var on=bufOn(k);if(!!act[k]!==on){act[k]=on;ch=true}});if(ch)try{recalc()}catch(e){}},250);
 BK.forEach(function(k){var b=BUF[k];STDEF.push(['sh_'+k,b.ic,b.n+' — '+b.d,0,function(){var r=(P.shB&&P.shB[k]||0)-tt;return r>0?r:0}])});
 /* 저주받은 상자 */
 var WV=[[6,1],[8,2],[6,1]];
 function chOpen(c){if(c.st!==0)return;c.st=1;c.w=0;toast('💀 저주가 풀려났다! 몰려오는 몬스터를 모두 처치하세요 (3웨이브)','#ff7a6a');try{sfx('boom')}catch(e){}ring(c.x,c.y,160,'#c040ff');wave(c)}
 function wave(c){var ts=tpl(),n=WV[c.w][0],el=WV[c.w][1],ml=mlv();c.ms=[];for(var i=0;i<n+el;i++){var a=i/(n+el)*6.28+Math.random()*.4,rr=R(150,240),x=c.x+Math.cos(a)*rr,y=c.y+Math.sin(a)*rr;if(D&&!walk(x,y,14)){x=c.x+Math.cos(a)*60;y=c.y+Math.sin(a)*60}var n0=mon.length;mkMon(ts[Math.floor(Math.random()*ts.length)],ml,i<el,x,y,false);var m=mon[n0];if(m){m.ag=1;m.cw=1;c.ms.push(m);for(var k=0;k<6;k++)sparks.push({x:x+R(-10,10),y:y+R(-10,10),vx:R(-30,30),vy:R(-70,-20),life:.7,t:0,c:'#c040ff',r:R(1.5,3)})}}
  toast('💀 웨이브 '+(c.w+1)+' / 3','#ff9a8a')}
 function chUpd(){F.ch.forEach(function(c){if(c.st!==1)return;c.ms=c.ms.filter(function(m){return !m.dead});if(c.ms.length)return;c.w++;if(c.w<3){wave(c);return}
  c.st=2;var ml=mlv();var it=genItem(ml+3,90);if(it.rar<2)it.rar=2;loot.push({k:'i',x:c.x+R(-30,30),y:c.y+R(10,40),it:it,t:0});loot.push({k:'i',x:c.x+R(-40,40),y:c.y+R(10,50),it:genItem(ml+2,60),t:0});for(var i=0;i<8;i++)loot.push({k:'g',x:c.x+R(-60,60),y:c.y+R(-20,60),v:Math.round(RI(4,8)*ml*3*(1+(S.gf||0)/100))});loot.push({k:'h',x:c.x+R(-20,20),y:c.y+R(20,40)});if(Math.random()<.35)loot.push({k:'h',x:c.x+R(-30,30),y:c.y+R(20,50)});
  ring(c.x,c.y,180,'#ffd94a');toast('🎁 저주를 이겨냈다! 상자의 보물을 챙기세요','#ffd94a');try{sfx('fbig')}catch(e){}})}
 function hitChest(cx,cy){if(P.zone!='field')return null;var a=cx/ZOOM,b=cy/ZOOM;for(var i=0;i<F.ch.length;i++){var c=F.ch[i];if(c.st!==0)continue;var X=sx(c.x,c.y),Y=sy(c.x,c.y);if(Math.abs(a-X)<32&&b>Y-50&&b<Y+14)return c}return null}
 function useChest(c){if(Math.hypot(P.x-c.x,P.y-c.y)<130){chOpen(c);return}c.want=1;P.atk=false;P.goto={x:c.x,y:c.y+20,pt:1}}
 var sw=0;
 addEventListener('pointerdown',function(e){if(e.button||e.target!==cv)return;var c=hitChest(e.clientX,e.clientY);if(!c)return;e.stopImmediatePropagation();e.preventDefault();sw=performance.now();useChest(c)},true);
 addEventListener('mousedown',function(e){if(performance.now()-sw<500){e.stopImmediatePropagation();e.preventDefault()}},true);
 addEventListener('touchstart',function(e){if(e.target!==cv)return;for(var i=0;i<e.changedTouches.length;i++){var q=e.changedTouches[i],c=hitChest(q.clientX,q.clientY);if(c){e.stopImmediatePropagation();if(performance.now()-sw>400){sw=performance.now();useChest(c)}return}}},{capture:true,passive:false});
 addEventListener('mousemove',function(e){if(e.target!==cv)return;var h=!!hitChest(e.clientX,e.clientY);if(h!==cv.__ch){cv.__ch=h;cv.style.cursor=h?'pointer':''}});
 /* 매 프레임 */
 var _up=update;update=function(dt){var r=_up.apply(this,arguments);if(P.zone=='field'&&!P.dead){try{gobUpd(dt);shUpd();chUpd();F.ch.forEach(function(c){if(c.want&&c.st===0&&Math.hypot(P.x-c.x,P.y-c.y)<70){c.want=0;chOpen(c)}})}catch(e){}}return r};
 /* 그리기 */
 function drawShrine(s){var X=sx(s.x,s.y),Y=sy(s.x,s.y),b=BUF[s.k],T=tt,on=!s.used;ctx.save();
  ctx.save();ctx.translate(X,Y);ctx.scale(1,.45);if(on){ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(0,0,0,0,0,58);g.addColorStop(0,b.c+'66');g.addColorStop(1,b.c+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,58,0,7);ctx.fill();ctx.globalCompositeOperation='source-over'}ctx.strokeStyle=on?b.c:'#4a4440';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,34,0,7);ctx.stroke();ctx.restore();
  ctx.fillStyle='#2a2622';ctx.strokeStyle='#0a0806';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(X-14,Y);ctx.lineTo(X-10,Y-46);ctx.lineTo(X+10,Y-46);ctx.lineTo(X+14,Y);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#3a3530';ctx.fillRect(X-16,Y-52,32,7);
  if(on){var fy=Y-70+Math.sin(T*2.5)*4;ctx.shadowColor=b.c;ctx.shadowBlur=16;ctx.font='22px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(b.ic,X,fy);ctx.shadowBlur=0;ctx.font='bold 11px sans-serif';ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.strokeText(b.n,X,Y-92);ctx.fillStyle=b.c;ctx.fillText(b.n,X,Y-92);
   if(Math.random()<.2)sparks.push({x:s.x+R(-12,12),y:s.y,vx:0,vy:R(-50,-20),life:.8,t:0,c:b.c,r:R(1,2)})}
  ctx.restore()}
 function drawChest(c){var X=sx(c.x,c.y),Y=sy(c.x,c.y),T=tt,op=c.st>0;ctx.save();
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(X,Y+2,26,9,0,0,7);ctx.fill();
  if(c.st===0){ctx.save();ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(X,Y-14,0,X,Y-14,46);g.addColorStop(0,'rgba(180,60,255,'+(.3+.15*Math.sin(T*3))+')');g.addColorStop(1,'rgba(180,60,255,0)');ctx.fillStyle=g;ctx.fillRect(X-50,Y-60,100,80);ctx.restore()}
  ctx.fillStyle='#3a2414';ctx.strokeStyle='#120a04';ctx.lineWidth=1.5;ctx.fillRect(X-22,Y-22,44,22);ctx.strokeRect(X-22,Y-22,44,22);ctx.fillStyle='#6a5a3a';ctx.fillRect(X-22,Y-14,44,3);
  ctx.save();ctx.translate(X,Y-22);if(op)ctx.rotate(-.9);ctx.fillStyle='#4a2c18';ctx.beginPath();ctx.moveTo(-22,0);ctx.quadraticCurveTo(0,-16,22,0);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
  ctx.fillStyle=c.st===0?'#c040ff':'#ffd94a';ctx.beginPath();ctx.arc(X,Y-16,3.5,0,7);ctx.fill();
  ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#000';var t1=c.st===0?'💀 저주받은 상자':c.st===1?'💀 웨이브 '+(c.w+1)+' / 3':'🎁 열린 상자',t2=c.st===0?(IS_TOUCH?'눌러서 열기':'클릭해서 열기'):'';
  ctx.strokeText(t1,X,Y-46);ctx.fillStyle=c.st===2?'#ffe08a':'#e0a0ff';ctx.fillText(t1,X,Y-46);if(t2){ctx.font='10px sans-serif';ctx.strokeText(t2,X,Y-33);ctx.fillStyle='#f0e0ff';ctx.fillText(t2,X,Y-33)}ctx.restore()}
 F.drawList=function(L){F.sh.forEach(function(s){L.push({d:s.x+s.y-1,f:function(){try{drawShrine(s)}catch(e){}}})});F.ch.forEach(function(c){L.push({d:c.x+c.y-1,f:function(){try{drawChest(c)}catch(e){}}})});
  var g=F.gob;if(g&&!g.dead)L.push({d:g.x+g.y+1,f:function(){var X=sx(g.x,g.y),Y=sy(g.x,g.y);ctx.save();ctx.font='16px sans-serif';ctx.textAlign='center';ctx.fillText('💰',X+12,Y-30+Math.sin(tt*8)*2);if(g.gf){ctx.font='bold 11px sans-serif';ctx.lineWidth=3;ctx.strokeStyle='#000';var r=Math.max(0,20-g.gt).toFixed(0)+'초';ctx.strokeText(r,X,Y-52);ctx.fillStyle='#ffd94a';ctx.fillText(r,X,Y-52)}ctx.restore()}})};
 F.mapMarks=function(c,px,py,SM){function star(x,y,col){var X=px(x,y),Y=py(x,y),r=SM?4.5:6;c.fillStyle=col;c.strokeStyle='#000';c.lineWidth=1;c.beginPath();c.moveTo(X,Y-r);c.lineTo(X+r,Y);c.lineTo(X,Y+r);c.lineTo(X-r,Y);c.closePath();c.fill();c.stroke()}
  F.sh.forEach(function(s){if(!s.used)star(s.x,s.y,BUF[s.k].c)});F.ch.forEach(function(ch){if(ch.st<2)star(ch.x,ch.y,'#c040ff')});var g=F.gob;if(g&&!g.dead){c.fillStyle='#ffd94a';c.strokeStyle='#000';c.beginPath();c.arc(px(g.x,g.y),py(g.x,g.y),SM?4:5,0,7);c.fill();c.stroke()}};
})();
