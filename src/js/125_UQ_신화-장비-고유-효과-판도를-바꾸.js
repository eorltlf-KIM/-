
/* UQ: 신화 장비 고유 효과 (판도를 바꾸는 효과) */
(function(){
 var U={
  orbSplit:{s:'weapon',n:'삼중 구체',ic:'🔮',d:'기본 마법구가 3갈래로 나갑니다 (양옆 구체는 피해 60%)'},
  critChain:{s:'weapon',n:'천둥의 지팡이',ic:'⚡',d:'치명타가 터지면 가까운 적 2명에게 번개가 튕깁니다 (피해 60%)'},
  manaShell:{s:'armor',n:'마나 갑주',ic:'💠',d:'받는 피해의 30%를 생명력 대신 마나로 받습니다'},
  frostArmor:{s:'armor',n:'서리의 보복',ic:'❄️',d:'피격 시 20% 확률로 주변(120)에 냉기 폭발 — 피해 150% + 2초 둔화 (1.5초에 한 번)'},
  novaKill:{s:'amulet',n:'죽음의 메아리',ic:'💥',d:'적 처치 시 25% 확률로 그 자리가 폭발 (범위 110, 피해 130%)'},
  spellEcho:{s:'amulet',n:'주문 메아리',ic:'🌀',d:'스킬 사용 시 10% 확률로 쿨타임이 즉시 초기화됩니다'},
  frostTouch:{s:'ring',n:'얼음 손길',ic:'🧊',d:'공격이 20% 확률로 적을 1초간 얼립니다 (보스 제외)'},
  execute:{s:'ring',n:'처형자의 인장',ic:'🪓',d:'체력이 12% 이하로 떨어진 적을 즉시 처형합니다 (보스 제외)'},
  fireWalk:{s:'boots',n:'불꽃 발자국',ic:'🔥',d:'걸어간 자리에 2초간 불길이 남아 적을 태웁니다 (0.5초마다 피해 35%)'},
  blinkBoom:{s:'boots',n:'차원 파열',ic:'🌌',d:'순간이동한 출발·도착 지점이 폭발합니다 (범위 120, 피해 200%)'},
  lastStand:{s:'cloak',n:'불멸의 망토',ic:'🕯️',d:'쓰러질 피해를 받으면 대신 생명력 30%로 버티고 3초 무적 (90초에 한 번)'},
  hasteKill:{s:'cloak',n:'학살의 바람',ic:'🌪️',d:'적 처치 시 3초간 공격 속도 +30%, 이동 속도 +15%'}};
 window.UQ=U;
 function byS(s){return Object.keys(U).filter(function(k){return U[k].s==s})}
 function give(it){if(it&&it.rar==4&&!it.uq&&it.slot){var l=byS(it.slot);if(l.length)it.uq=l[Math.floor(Math.random()*l.length)]}}
 var _g=genItem;genItem=function(){var it=_g.apply(this,arguments);try{give(it)}catch(e){}return it};
 function sweep(){try{(P.inv||[]).forEach(give);for(var k in P.eq)give(P.eq[k]);if(Array.isArray(P.stash))P.stash.forEach(give);loot.forEach(function(l){if(l.it)give(l.it)})}catch(e){}}
 sweep();setInterval(sweep,1000);
 function has(id){for(var k in P.eq){var it=P.eq[k];if(it&&it.uq==id)return true}return false}window.uqHas=has;
 var G=0;/* 재귀 방지 */
 function boom(x,y,r,mult,col){ring(x,y,r,col);for(var i=0;i<16;i++)sparks.push({x:x,y:y,vx:R(-160,160),vy:R(-160,160),life:.55,t:0,c:col,r:R(2,3.5)});G++;try{for(var q=0;q<mon.length;q++){var e=mon[q];if(!e.dead&&hyp(e.x-x,e.y-y)<r+e.r)dmg(e,mult,12)}}finally{G--}}
 function bolt(a,b){fx.push({x:a.x,y:a.y,life:.25,t:0,dr:function(k){var X=(b.x-a.x),Y=(b.y-a.y),ex=(X-Y)*IX,ey=(X+Y)*IY;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(180,230,255,'+(1-k)+')';ctx.lineWidth=3;ctx.shadowColor='#7cf';ctx.shadowBlur=10;ctx.beginPath();ctx.moveTo(0,-20);for(var i=1;i<6;i++){ctx.lineTo(ex*i/6+R(-8,8),ey*i/6-20+R(-8,8))}ctx.lineTo(ex,ey-20);ctx.stroke();ctx.restore()}})}
 /* 치명타 감지 */
 var crit=false;var _ic=window.insCrit;window.insCrit=insCrit=function(){crit=true;if(_ic)return _ic.apply(this,arguments)};
 var _dm=dmg;dmg=function(m,mult){crit=false;var r=_dm.apply(this,arguments);if(G||!m)return r;var wasCrit=crit;crit=false;try{G++;
  if(!m.dead&&!m.boss&&has('frostTouch')&&Math.random()<.2){m.stun=Math.max(m.stun||0,1);m.frz=tt+1;txt(m.x,m.y-m.r-24,'빙결','#9fe8ff');ring(m.x,m.y,m.r+14,'#9fe8ff')}
  if(!m.dead&&!m.boss&&!m.alt&&has('execute')&&m.hp>0&&m.hp<m.mh*.12){txt(m.x,m.y-m.r-30,'처형!','#ff6a4a',1);m.hp=0;kill(m)}
  if(wasCrit&&has('critChain')){var c=mon.filter(function(e){return!e.dead&&e!==m&&hyp(e.x-m.x,e.y-m.y)<240}).sort(function(a,b){return hyp(a.x-m.x,a.y-m.y)-hyp(b.x-m.x,b.y-m.y)}).slice(0,2);c.forEach(function(e){bolt(m,e);dmg(e,(mult||1)*.6)})}
 }catch(e){}finally{G--}return r};
 var _k=kill;kill=function(m){var r=_k.apply(this,arguments);try{if(m&&!m.alt){if(!G&&has('novaKill')&&Math.random()<.25)boom(m.x,m.y,110,1.3,'#ff9a5a');if(has('hasteKill')){var on=P.hkT>0;P.hkT=3;if(!on)recalc()}}}catch(e){}return r};
 var _rc=recalc;recalc=function(){var r=_rc.apply(this,arguments);try{if(P.hkT>0&&has('hasteKill')){S.aspd+=30;S.ms+=15}}catch(e){}return r};
 var _us=useSkill;useSkill=function(i){var c0=P.cd[i];var r=_us.apply(this,arguments);try{if(P.cd[i]>0&&P.cd[i]!==c0&&has('spellEcho')&&Math.random()<.1){P.cd[i]=0;txt(P.x,P.y-60,'🌀 주문 메아리!','#c9a0ff');ring(P.x,P.y,50,'#c9a0ff')}}catch(e){}return r};
 var _h=hurt;var fcd=0;hurt=function(d,ml){if(P.inv_t>0||P.dead)return _h.apply(this,arguments);if(has('manaShell')&&d>0){var ab=Math.min(P.mp,d*.3);P.mp-=ab;d-=ab}var h0=P.hp;var r=_h.call(this,d,ml);try{if(P.hp<h0&&has('frostArmor')&&tt-fcd>1.5&&Math.random()<.2){fcd=tt;boom(P.x,P.y,120,1.5,'#9fe8ff');mon.forEach(function(e){if(!e.dead&&hyp(e.x-P.x,e.y-P.y)<120+e.r)e.sl=2})}}catch(e){}return r};
 var lcd=-999;var _die=die;die=function(){if(has('lastStand')&&tt-lcd>90&&!P.dead){lcd=tt;P.hp=Math.round(S.hp*.3);P.inv_t=3;txt(P.x,P.y-70,'🕯️ 불멸!','#ffe08a',1);ring(P.x,P.y,90,'#ffe08a');try{sfx('fbig')}catch(e){}return}return _die.apply(this,arguments)};
 if(typeof SK!='undefined'&&SK.m3){var _m3=SK.m3;SK.m3=function(r){var x0=P.x,y0=P.y,res=_m3.apply(this,arguments);if(has('blinkBoom')){boom(x0,y0,120,2,'#b07aff');if(P.dash){var cb=P.dash.cb;P.dash.cb=function(){cb&&cb();try{boom(P.x,P.y,120,2,'#b07aff')}catch(e){}}}else boom(P.x,P.y,120,2,'#b07aff')}return res}}
 var _b=basic;basic=function(){var n0=proj.length;var r=_b.apply(this,arguments);try{if(proj.length==n0+1&&has('orbSplit')){var p=proj[n0];[-.26,.26].forEach(function(a){var c=Object.assign({},p,{tr:[],hit:new Set(),mult:p.mult*.6}),ca=Math.cos(a),sa=Math.sin(a);c.vx=p.vx*ca-p.vy*sa;c.vy=p.vx*sa+p.vy*ca;proj.push(c)})}}catch(e){}return r};
 /* 불꽃 발자국 */
 var FW=[],lx=0,ly=0,ft=0;
 var _up=update;update=function(dt){var r=_up.apply(this,arguments);try{
  if(P.hkT>0){P.hkT-=dt;if(P.hkT<=0)recalc()}
  if(P.zone=='field'&&!P.dead&&has('fireWalk')){ft-=dt;if(hyp(P.x-lx,P.y-ly)>36&&ft<=0){FW.push({x:P.x,y:P.y,t:2,tk:0});lx=P.x;ly=P.y;ft=.12}}
  for(var i=FW.length-1;i>=0;i--){var f=FW[i];f.t-=dt;f.tk-=dt;if(f.t<=0||P.zone!='field'){FW.splice(i,1);continue}if(f.tk<=0){f.tk=.5;G++;try{for(var q=0;q<mon.length;q++){var e=mon[q];if(!e.dead&&hyp(e.x-f.x,e.y-f.y)<44+e.r)dmg(e,.35)}}finally{G--}}if(Math.random()<dt*6)sparks.push({x:f.x+R(-14,14),y:f.y+R(-8,8),vx:0,vy:R(-50,-20),life:.5,t:0,c:Math.random()<.5?'#ff7a2a':'#ffcf5a',r:R(1.5,3)})}
 }catch(e){}return r};
 var hk=0;setInterval(function(){if(hk||!window.FEV)return;hk=1;var _dl=FEV.drawList;FEV.drawList=function(L){_dl(L);if(FW.length&&P.zone=='field')L.push({d:-1e11,f:function(){for(var i=0;i<FW.length;i++){var f=FW[i],a=Math.min(1,f.t/1.2);gp(f.x,f.y,function(){ctx.save();ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(0,0,0,0,0,44);g.addColorStop(0,'rgba(255,170,60,'+(.45*a)+')');g.addColorStop(1,'rgba(255,60,10,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,44,0,7);ctx.fill();ctx.restore()})}}})}},500);
 /* 설명창 */
 var _t0=tipHTML0;tipHTML0=function(it){var h=_t0(it);try{if(it&&it.rar==4){give(it);var u=it.uq&&U[it.uq];if(u)h+='<div class="uqbox"><div class="uqh">'+u.ic+' 고유 효과 · '+u.n+'</div><div class="uqd">'+u.d+'</div></div>'}}catch(e){}return h};
 var st=document.createElement('style');st.textContent='#tip .uqbox,#tip2 .uqbox,.uqbox{margin-top:9px;padding:8px 10px;border:1px solid #b04ae0;border-radius:7px;background:linear-gradient(135deg,#2a0f36,#170a20);box-shadow:0 0 10px #e63cff44 inset;font-family:var(--uif)}.uqh{color:#f0a0ff;font-weight:800;font-size:14px;margin-bottom:3px}.uqd{color:#f3e2ff;font-size:13px;line-height:1.45}';document.head.appendChild(st);
})();
