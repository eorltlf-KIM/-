
/* SP5: 특수마법 5종 추가 — 시간 되감기·공허의 소용돌이·거울 미끼·영혼 사슬·운명 뒤틀기 (마법책으로 습득) */
(function(){
 if(!TREE.sp)return;
 var L=[
  {id:'e2',n:'시간 되감기',act:'E',cd:40,mp:0,max:1,d:function(){return '3초 전의 위치로 되돌아가고, 생명력·마나도 그때 값으로 되돌림(지금보다 높을 때만). 떠난 자리의 잔상이 0.5초 뒤 터지며 주변(140) 적에게 기본공격의 200% 피해'}},
  {id:'e3',n:'공허의 소용돌이',act:'E',cd:18,mp:0,max:1,d:function(){return '커서 위치에 2.5초간 블랙홀 — 주변(반경 280) 몬스터를 한가운데로 빨아들이고 0.5초마다 기본공격의 25% 피해 (정예는 약하게 끌려오고, 보스는 끌려오지 않음)'}},
  {id:'e4',n:'거울 미끼',act:'E',cd:20,mp:0,max:1,d:function(){return '내 자리에 4초간 거울 미끼 — 주변(560) 몬스터가 나 대신 미끼를 쫓아 공격 (보스 제외). 사라질 때 냉기가 터져 주변(160) 적에게 기본공격의 150% 피해 + 2초 둔화'}},
  {id:'e5',n:'영혼 사슬',act:'E',cd:25,mp:0,max:1,d:function(){return '가까운 적 최대 5마리(450 안)를 6초간 사슬로 묶음 — 묶인 적 하나가 받은 피해의 40%가 묶인 나머지 적에게도 들어감'}},
  {id:'e6',n:'운명 뒤틀기',act:'E',cd:60,mp:0,max:1,d:function(){return '8초간 처치한 몬스터의 드랍(골드·장비·숙련 강화석)을 한 번 더 굴림'}}];
 L.forEach(function(n){if(!TREE.sp.nodes.some(function(o){return o.id==n.id}))TREE.sp.nodes.push(n)});
 /* 아이콘 */
 SKG.e2='<circle cx="24" cy="24" r="15" fill="#ffd27a22" stroke="#ffd27a" stroke-width="2.5"/><path d="M24 14v10l6 4" stroke="#fff3c8" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M10 18a15 15 0 0 1 6-7" stroke="#ffd27a" stroke-width="2.5" fill="none"/><polygon points="8,10 9,20 17,15" fill="#ffd27a"/>';
 SKG.e3='<circle cx="24" cy="24" r="17" fill="#2a1048"/><path d="M24 24m-13 0a13 13 0 0 1 20-11M24 24m13 0a13 13 0 0 1-20 11M24 24m0-9a9 9 0 0 1 8 8M24 24m0 9a9 9 0 0 1-8-8" stroke="#b890ff" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="24" cy="24" r="4" fill="#000" stroke="#e0c8ff" stroke-width="1.5"/>';
 SKG.e4='<path d="M15 38c0-9 3-15 9-15s9 6 9 15z" fill="#9fe8ff33" stroke="#9fe8ff" stroke-width="2"/><circle cx="24" cy="16" r="6" fill="#9fe8ff33" stroke="#9fe8ff" stroke-width="2"/><path d="M10 10l6 6M38 10l-6 6M10 40l5-4M38 40l-5-4" stroke="#e6faff" stroke-width="1.8" stroke-linecap="round"/>';
 SKG.e5='<g fill="none" stroke="#ff7a9a" stroke-width="2.6"><ellipse cx="14" cy="16" rx="6" ry="4" transform="rotate(35 14 16)"/><ellipse cx="24" cy="24" rx="6" ry="4" transform="rotate(35 24 24)"/><ellipse cx="34" cy="32" rx="6" ry="4" transform="rotate(35 34 32)"/></g><circle cx="10" cy="38" r="3" fill="#ffc0d0"/><circle cx="38" cy="10" r="3" fill="#ffc0d0"/>';
 SKG.e6='<rect x="11" y="11" width="15" height="15" rx="3" fill="#8fe39a33" stroke="#8fe39a" stroke-width="2" transform="rotate(-12 18 18)"/><rect x="22" y="22" width="15" height="15" rx="3" fill="#8fe39a33" stroke="#8fe39a" stroke-width="2" transform="rotate(14 29 29)"/><circle cx="16" cy="16" r="1.8" fill="#fff"/><circle cx="20" cy="20" r="1.8" fill="#fff"/><circle cx="26" cy="27" r="1.8" fill="#fff"/><circle cx="32" cy="31" r="1.8" fill="#fff"/><circle cx="29" cy="34" r="1.8" fill="#fff"/>';
 function hitR(x,y,r,mult,col,eff){ring(x,y,r,col);for(var i=0;i<14;i++)sparks.push({x:x,y:y-10,vx:R(-160,160),vy:R(-160,100),life:.55,t:0,c:col,r:R(2,3.5)});for(var q=0;q<mon.length;q++){var e=mon[q];if(!e.dead&&hyp(e.x-x,e.y-y)<r+e.r){if(eff)eff(e);dmg(e,mult,10)}}}
 var lt0=performance.now();
 /* ── 시간 되감기: 0.1초마다 기록 ── */
 var HIS=[],hz=null,acc=0;
 /* ── 공허의 소용돌이 ── */ var VX=[];
 /* ── 거울 미끼 ── */ window.DECOY=null;
 /* ── 영혼 사슬 ── */ var CH=null;
 /* ── 운명 뒤틀기 ── */ var FATE=0;
 (function tk(){var nw=performance.now(),dt=Math.min(.1,(nw-lt0)/1000);lt0=nw;try{
   var key=P.zone+':'+P.map;if(key!==hz){HIS=[];hz=key}
   if(!P.dead&&P.zone=='field'){acc+=dt;if(acc>=.1){acc=0;HIS.push({x:P.x,y:P.y,hp:P.hp,mp:P.mp,t:tt});while(HIS.length&&tt-HIS[0].t>3.4)HIS.shift()}}
   for(var i=VX.length-1;i>=0;i--){var v=VX[i];v.t-=dt;v.tk-=dt;if(v.t<=0||P.zone!='field'){VX.splice(i,1);continue}
    for(var q=0;q<mon.length;q++){var e=mon[q];if(e.dead||e.boss||e.alt)continue;var dx=v.x-e.x,dy=v.y-e.y,d=hyp(dx,dy);if(d>280||d<8)continue;var sp=(e.el?95:300)*dt;var nx=e.x+dx/d*Math.min(sp,d-6),ny=e.y+dy/d*Math.min(sp,d-6);if(!D||walk(nx,ny,e.r*.6)){e.x=nx;e.y=ny}}
    if(v.tk<=0){v.tk=.5;for(var q=0;q<mon.length;q++){var e=mon[q];if(!e.dead&&hyp(e.x-v.x,e.y-v.y)<280)dmg(e,.25,0)}}}
   var Dc=window.DECOY;if(Dc){Dc.t-=dt;if(Dc.fl>0)Dc.fl-=dt;if(Dc.t<=0||P.zone!='field'){if(P.zone=='field'){hitR(Dc.x,Dc.y,160,1.5,'#9fe8ff',function(e){e.sl=2});try{sfx('fbig')}catch(e){}}window.DECOY=null}}
   if(CH){CH.t-=dt;CH.l=CH.l.filter(function(e){return !e.dead});if(CH.t<=0||CH.l.length<2||P.zone!='field')CH=null}
   if(FATE>0)FATE=Math.max(0,FATE-dt);
  }catch(e){}requestAnimationFrame(tk)})();
 SK.e2=function(){var h=null;for(var i=0;i<HIS.length;i++){if(tt-HIS[i].t<=3.05){h=HIS[i];break}}if(!h)h=HIS[0];if(!h)return;var x0=P.x,y0=P.y;
  P.x=h.x;P.y=h.y;P.goto=null;P.hp=Math.min(S.hp,Math.max(P.hp,h.hp));P.mp=Math.min(S.mp,Math.max(P.mp,h.mp));HIS=[];
  ring(P.x,P.y,70,'#ffd27a');ring(P.x,P.y,120,'#fff3c8');txt(P.x,P.y-60,'⏳ 되감기','#ffd27a');
  sfxs(x0,y0,.5,function(k,X,Y){ctx.globalAlpha=(1-k)*.7;ctx.fillStyle='#ffd27a';ctx.beginPath();ctx.ellipse(X,Y-26,14,26,0,0,7);ctx.fill();ctx.globalAlpha=1});
  setTimeout(function(){if(P.zone=='field')hitR(x0,y0,140,2,'#ffd27a')},500)};
 SK.e3=function(){var p=toward(520),v={x:p[0],y:p[1],t:2.5,tk:.25,M:2.5};VX.push(v);
  sfxs(v.x,v.y,2.5,function(k,X,Y){var T=tt;ctx.save();ctx.translate(X,Y);ctx.scale(1,.5);var a=Math.min(1,(1-k)*4,k*8);
   var g=ctx.createRadialGradient(0,0,4,0,0,150);g.addColorStop(0,'rgba(0,0,0,'+.9*a+')');g.addColorStop(.35,'rgba(60,20,110,'+.55*a+')');g.addColorStop(1,'rgba(120,60,220,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,150,0,7);ctx.fill();
   ctx.strokeStyle='rgba(200,160,255,'+.8*a+')';ctx.lineWidth=2.2;for(var i=0;i<4;i++){ctx.beginPath();for(var j=0;j<=24;j++){var r=140*(1-j/24),an=T*4+i*1.57+j*.35;ctx[j?'lineTo':'moveTo'](Math.cos(an)*r,Math.sin(an)*r)}ctx.stroke()}
   ctx.fillStyle='#000';ctx.beginPath();ctx.arc(0,0,14,0,7);ctx.fill();ctx.strokeStyle='rgba(230,210,255,'+a+')';ctx.beginPath();ctx.arc(0,0,15,0,7);ctx.stroke();ctx.restore()})};
 SK.e4=function(){window.DECOY={x:P.x,y:P.y,t:4,r:P.r||12,hit:0,fl:0};var D0=window.DECOY;ring(P.x,P.y,60,'#9fe8ff');
  sfxs(D0.x,D0.y,4.05,function(k,X,Y){if(window.DECOY!==D0)return;var f=D0.fl>0;ctx.shadowColor='#5fd0ff';ctx.shadowBlur=14;ctx.globalAlpha=.55+.15*Math.sin(tt*8);ctx.fillStyle=f?'#ffffff':'#6fd4ff';
   ctx.beginPath();ctx.ellipse(X,Y-2,16,7,0,0,7);ctx.globalAlpha=.25;ctx.fill();ctx.globalAlpha=.6;ctx.beginPath();ctx.moveTo(X-11,Y);ctx.quadraticCurveTo(X-12,Y-30,X,Y-34);ctx.quadraticCurveTo(X+12,Y-30,X+11,Y);ctx.closePath();ctx.fill();ctx.beginPath();ctx.arc(X,Y-42,8,0,7);ctx.fill();
   ctx.globalAlpha=.9;ctx.strokeStyle='#e6faff';ctx.lineWidth=1.4;ctx.stroke();ctx.shadowBlur=0;ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#000';var tx='미끼 '+Math.max(0,D0.t).toFixed(1);ctx.strokeText(tx,X,Y-58);ctx.fillStyle='#bff0ff';ctx.fillText(tx,X,Y-58);ctx.globalAlpha=1})};
 SK.e5=function(){var a=mon.filter(function(e){return !e.dead&&!e.alt&&hyp(e.x-P.x,e.y-P.y)<450}).sort(function(p,q){return hyp(p.x-P.x,p.y-P.y)-hyp(q.x-P.x,q.y-P.y)}).slice(0,5);
  if(a.length<2){if(a.length)toast('사슬로 묶을 적이 2마리 이상 있어야 효과가 있어요','#fc6')}CH={t:6,l:a};var C0=CH;a.forEach(function(e){ring(e.x,e.y,e.r+14,'#ff7a9a')});
};
 var _dr=draw;draw=function(){var r=_dr.apply(this,arguments);try{if(CH&&P.zone=='field'){var l=CH.l;ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);ctx.globalCompositeOperation='lighter';ctx.shadowColor='#ff5a8a';ctx.shadowBlur=8;ctx.strokeStyle='rgba(255,122,154,.9)';ctx.lineWidth=2.6;ctx.setLineDash([7,5]);ctx.lineDashOffset=-tt*40;ctx.beginPath();
   for(var i=0;i<l.length;i++){var X=sx(l[i].x,l[i].y),Y=sy(l[i].x,l[i].y)-(l[i].r||14)-6;ctx[i?'lineTo':'moveTo'](X,Y)}ctx.stroke();ctx.setLineDash([]);for(var i=0;i<l.length;i++){var X=sx(l[i].x,l[i].y),Y=sy(l[i].x,l[i].y)-(l[i].r||14)-6;ctx.fillStyle='#ffd0dc';ctx.beginPath();ctx.arc(X,Y,4,0,7);ctx.fill()}ctx.restore()}}catch(e){}return r};
 SK.e6=function(){FATE=8;ring(P.x,P.y,80,'#8fe39a');ring(P.x,P.y,130,'#d8ffd8');txt(P.x,P.y-60,'✨ 운명 뒤틀기 8초','#8fe39a')};
 /* 사슬 피해 공유 */
 var G=0,_dm=dmg;dmg=function(m){var h0=m?m.hp:0;var r=_dm.apply(this,arguments);try{if(!G&&CH&&m&&CH.l.indexOf(m)>=0){var lost=h0-Math.max(m.hp,0);if(lost>0){G++;try{CH.l.forEach(function(o){if(o===m||o.dead)return;var v=Math.round(lost*.4);o.hp-=v;o.fl=.1;txt(o.x,o.y-o.r-8,v,'#ff9ab4');if(o.hp<=0&&!o.dead)kill(o)})}finally{G--}}}}catch(e){}return r};
 /* 운명 뒤틀기 — 드랍 다시 굴림 */
 var _k=kill;kill=function(m){var r=_k.apply(this,arguments);try{if(FATE>0&&m&&!m.alt&&!m.spl&&P.zone=='field'){var lb=sk('c3')*.25+(S.mf||0);
   loot.push({k:'g',x:m.x+8,y:m.y-6,v:Math.round(RI(2,6)*m.l*(m.el?4:1)*(1+(S.gf||0)/100))});if(Math.random()<(m.boss?.30:m.el?.03:.003))loot.push({k:'h',x:m.x-12,y:m.y+8});
   var n=m.el?RI(1,3):0;if(Math.random()<.2+lb/200)n++;if(m.boss)n+=3;for(var i=0;i<n;i++){var it=genItem(m.l+RI(0,2),lb+(m.el?5:0),null,null,true);if(Math.random()<.5)continue;if(it.rar>=2&&Math.random()<.4)continue;if(it.rar==4){toast('✦ 신화 아이템 등장! ✦','#e63cff');mythicDrop(m.x,m.y)}loot.push({k:'i',x:m.x+R(-30,30),y:m.y+R(-30,30),it:it,t:0})}
   txt(m.x,m.y-m.r-30,'✨','#8fe39a')}}catch(e){}return r};
 /* 효과음 */
 SFXD.sk_e2=function(){tn(880,.5,'sine',.1,{to:220});tn(660,.4,'triangle',.06,{at:.05,to:165});ns(.3,.06,{f0:4000,f1:800,ft:'bandpass'})};
 SFXD.sk_e3=function(){tn(60,1.2,'sawtooth',.12,{to:30});tn(120,1,'sine',.08,{to:50});ns(1,.08,{f0:600,f1:120,ft:'lowpass'})};
 SFXD.sk_e4=function(){tn(1320,.3,'sine',.06);tn(1760,.35,'sine',.05,{at:.06});tn(2640,.3,'triangle',.03,{at:.12})};
 SFXD.sk_e5=function(){ns(.25,.1,{f0:2000,f1:600,ft:'bandpass'});tn(330,.4,'square',.04);tn(247,.5,'square',.03,{at:.1})};
 SFXD.sk_e6=function(){tn(523,.3,'triangle',.08);tn(784,.3,'triangle',.07,{at:.1});tn(1047,.5,'sine',.07,{at:.2});ns(.4,.05,{f0:5000,f1:9000,ft:'highpass',at:.15})};
 /* 상태 아이콘 줄 표시용 */
 window.SP5={fate:function(){return FATE},chain:function(){return CH},vx:function(){return VX}};
})();
