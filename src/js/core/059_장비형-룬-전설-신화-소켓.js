/* ===== 장비형 룬 (전설·신화 소켓) ===== */
(function(){
 function G(m){return m>=2.5?3:m>=1.6?2:1}
 function S_(id,n,e,st,v,lab,unit){return {id:id,n:n,e:e,st:st,v:v,d:function(m){return lab+' +'+v[G(m)-1]+unit}}}
 function X_(id,n,e,v,fn){return {id:id,n:n,e:e,fx:id,v:v,d:function(m){return fn(v[G(m)-1])}}}
 var NR=[S_('pow','힘의 룬','⚔','dmgp',[6,10,15],'공격력','%'),S_('keen','예리함의 룬','🎯','crit',[3,5,7],'치명타 확률','%'),S_('ruin','파괴의 룬','💢','critd',[15,25,40],'치명타 피해','%'),S_('haste','신속의 룬','💨','aspd',[5,8,12],'공격 속도','%'),
  S_('life','생명의 룬','❤','hpp',[8,13,20],'최대 생명력','%'),S_('arc','마력의 룬','🔷','mpp',[10,16,25],'최대 마나','%'),S_('ward','수호의 룬','🛡','defp',[10,16,25],'방어력','%'),S_('leech','흡혈의 룬','🩸','ls',[1,1.6,2.5],'생명력 흡수','%'),
  S_('focus2','집중의 룬','⏳','cdr',[3,5,7],'쿨타임 감소','%'),S_('thrift','절제의 룬','💧','mpc',[4,6,10],'마나 소모 감소','%'),S_('swift','질주의 룬','🏃','ms',[4,6,10],'이동 속도','%'),S_('greed','탐욕의 룬','💰','gfmf',[10,16,25],'골드·아이템 발견','%'),
  X_('bolt','번개의 룬','⚡',[1.5,2.4,3.75],function(v){return '스킬 적중 시 8% 확률로 낙뢰 (무기 피해 ×'+v+')'}),X_('frost2','서리의 룬','❄',[1,1.6,2.5],function(v){return '피격 시 10% 확률로 주변 적 '+v+'초 빙결'}),
  X_('flame','불꽃의 룬','🔥',[10,16,25],function(v){return '처치한 적이 폭발해 주변에 그 적 최대 생명력의 '+v+'% 피해'}),X_('soul','영혼의 룬','👻',[1,1.6,2.5],function(v){return '적 처치 시 최대 마나의 '+v+'% 회복'}),
  X_('fort','불굴의 룬','🗿',[10,16,25],function(v){return '생명력 30% 이하일 때 받는 피해 '+v+'% 감소'}),X_('echo2','메아리의 룬','🔔',[5,8,12],function(v){return '피해를 줄 때 '+v+'% 확률로 그 피해의 50%를 한 번 더'})];
 var OLD=RUNES.map(function(r){return r.id});
 RUNES.length=0;NR.forEach(function(r){RUNES.push(r)});for(var k in RBY)delete RBY[k];RUNES.forEach(function(r){RBY[r.id]=r});
 window.RUNE_V=2;
 /* 소켓 */
 function rollSock(it){if(!it||it.scr||it.sock!=null||it.rar<3)return;it.sock=it.rar==4?(Math.random()<.5?1:2):(Math.random()<.5?0:1);it.rn=[]}
 var _gi=genItem;genItem=function(){var it=_gi.apply(this,arguments);try{rollSock(it)}catch(_){}return it};
 function allItems(){var a=[];for(var k in P.eq)if(P.eq[k])a.push(P.eq[k]);(P.inv||[]).forEach(function(i){if(i&&!i.scr)a.push(i)});(Array.isArray(P.stash)?P.stash:[]).forEach(function(i){if(i&&!i.scr)a.push(i)});loot.forEach(function(l){if(l.k=='i'&&l.it)a.push(l.it)});return a}
 window.runeItems=allItems;
 /* 이전 룬 → 새 룬 교환 */
 function migrate(){var ch=0;P.runes=P.runes||{};
  if(P.rsl){for(var s in P.rsl)(P.rsl[s]||[]).forEach(function(q){if(q){var a=P.runes[q.id]||(P.runes[q.id]=[0,0,0]);a[q.g-1]++}});P.rsl={};}
  for(var id in P.runes){if(RBY[id])continue;var a=P.runes[id];for(var g=1;g<=3;g++)for(var n=0;n<(a[g-1]||0);n++){var r=pick(RUNES);addRune(r.id,g);ch++}delete P.runes[id]}
  loot.forEach(function(l){if(l.k=='r'&&!RBY[l.rid])l.rid=pick(RUNES).id});
  var seen={};var eqs=[];for(var k in P.eq)if(P.eq[k])eqs.push(P.eq[k]);var ord=eqs.concat(allItems().filter(function(x){return eqs.indexOf(x)<0}));ord.forEach(function(it){if(it.sock==null&&it.rar>=3){rollSock(it);ch++}if(it.rn)it.rn=it.rn.map(function(q){return q&&RBY[q.id]?q:null});var mx=it.rar==4?2:it.rar==3?1:0;if(it.sock>mx){for(var i=mx;i<(it.rn||[]).length;i++){var q=it.rn[i];if(q){addRune(q.id,q.g);ch++}}if(it.rn)it.rn=it.rn.slice(0,mx);it.sock=mx;ch++}(it.rn||[]).forEach(function(q,i){if(!q)return;if(seen[q.id]){addRune(q.id,q.g);it.rn[i]=null;ch++}else seen[q.id]=1})});P.__rv=3;
  return ch}
 window.runeMigrate=migrate;
 /* 효과값 */
 var EFF={};function effRecalc(){EFF={};var seen={};for(var k in P.eq){var it=P.eq[k];if(!it||!it.rn)continue;it.rn.forEach(function(q){if(!q||seen[q.id])return;seen[q.id]=1;var r=RBY[q.id];if(!r)return;var key=r.st||r.fx;EFF[key]=(EFF[key]||0)+r.v[q.g-1]})}}
 window.runeEff=function(k){return EFF[k]||0};
 var _rc=recalc;recalc=function(){var r=_rc.apply(this,arguments);try{effRecalc();var s=S;
   s.dmgp+=EFF.dmgp||0;s.crit+=EFF.crit||0;s.critd+=(EFF.critd||0)/100;s.aspd+=EFF.aspd||0;if(EFF.hpp)s.hp=Math.round(s.hp*(1+EFF.hpp/100));if(EFF.mpp)s.mp=Math.round(s.mp*(1+EFF.mpp/100));if(EFF.defp)s.def=Math.round(s.def*(1+EFF.defp/100));
   s.ls+=EFF.ls||0;s.cdr+=EFF.cdr||0;s.mpc+=EFF.mpc||0;s.ms+=EFF.ms||0;if(EFF.gfmf){s.gf+=EFF.gfmf;s.mf+=EFF.gfmf}P.hp=Math.min(P.hp,s.hp);P.mp=Math.min(P.mp,s.mp)}catch(e){}return r};
 /* 특수 효과 */
 var busy=0,bcd=0,fcd=0;
 var _dm=dmg;dmg=function(m,mult,kb,fixd){var h0=m&&m.hp;var r=_dm.apply(this,arguments);if(busy||!m)return r;busy=1;try{
   if(EFF.echo2&&Math.random()*100<EFF.echo2&&!m.dead){var d=Math.max(1,Math.round((h0-m.hp)*.5));if(d>0){m.hp-=d;txt(m.x,m.y-m.r-18,d,'#c9b0ff');if(m.hp<=0&&!m.dead)kill(m)}}
   if(EFF.bolt&&tt>bcd&&Math.random()<.08&&!m.dead){bcd=tt+.25;var tx=m.x,ty=m.y;_dm(m,EFF.bolt,0,1);sfxs(tx,ty,.35,function(k,X,Y){ctx.globalCompositeOperation='lighter';ctx.strokeStyle='rgba(190,225,255,'+(1-k)+')';ctx.lineWidth=2*(1-k)+.6;ctx.beginPath();var x=X,y=Y-150;ctx.moveTo(x,y);for(var i=0;i<6;i++){x+=(Math.sin(i*7.1+X)*10);y+=25;ctx.lineTo(x,y)}ctx.stroke();var g=ctx.createRadialGradient(X,Y-10,0,X,Y-10,26);g.addColorStop(0,'rgba(170,215,255,'+.6*(1-k)+')');g.addColorStop(1,'rgba(170,215,255,0)');ctx.fillStyle=g;ctx.fillRect(X-26,Y-36,52,52)})}
  }finally{busy=0}return r};
 var _hu=hurt;hurt=function(d,ml){if(EFF.fort&&P.hp<S.hp*.3)d*=1-Math.min(60,EFF.fort)/100;var h0=P.hp;var r=_hu.call(this,d,ml);
  if(EFF.frost2&&P.hp<h0&&tt>fcd&&Math.random()<.1){fcd=tt+2;mon.forEach(function(e){if(!e.dead&&hyp(e.x-P.x,e.y-P.y)<170+e.r)freeze(e,EFF.frost2)});ring(P.x,P.y,170,'#bfe6ff')}return r};
 var _kl=kill;kill=function(m){var was=m&&m.dead,mx=m&&m.x,my=m&&m.y,mh=m&&m.mh,fk=m&&m.__fk;var r=_kl.apply(this,arguments);if(!m||was||P.zone=='town')return r;
  if(EFF.soul)P.mp=Math.min(S.mp,P.mp+S.mp*EFF.soul/100);
  if(EFF.flame&&!fk&&!m.boss){var dmgv=Math.max(1,Math.round(mh*EFF.flame/100));mon.forEach(function(e){if(!e.dead&&e!==m&&hyp(e.x-mx,e.y-my)<120+e.r){e.__fk=1;var v=e.boss?Math.round(dmgv*.3):dmgv;e.hp-=v;e.fl=.1;txt(e.x,e.y-e.r-8,v,'#ff9a50');if(e.hp<=0&&!e.dead)kill(e);e.__fk=0}});
   sfxs(mx,my,.45,function(k,X,Y){ctx.globalCompositeOperation='lighter';var g=ctx.createRadialGradient(X,Y-8,0,X,Y-8,70*(.4+k));g.addColorStop(0,'rgba(255,150,60,'+.55*(1-k)+')');g.addColorStop(1,'rgba(255,90,20,0)');ctx.fillStyle=g;ctx.fillRect(X-90,Y-98,180,180)})}return r};
 /* 사라진 장비의 룬 회수 */
 var REG=new Set();function reg(){allItems().forEach(function(it){if(it.rn&&it.rn.some(Boolean))REG.add(it)})}
 window.runeReg=function(it){REG.add(it)};
 setInterval(function(){try{if(!P||!P.inv)return;var pres=new Set(allItems()),ret=0;REG.forEach(function(it){if(pres.has(it)){if(!it.rn||!it.rn.some(Boolean))REG.delete(it);return}(it.rn||[]).forEach(function(q){if(q){addRune(q.id,q.g);ret++}});it.rn=[];REG.delete(it)});if(ret){toast('💠 장비에 꽂혀 있던 룬 '+ret+'개가 룬 주머니로 돌아왔습니다','#9cf');renderGacha()}}catch(e){}},700);
 /* 장비 툴팁 + 칸 점 */
 window.sockHTML=function(it){if(!it||it.scr||!it.sock)return '';var h='<div style="margin-top:6px;border-top:1px solid #3a2c1c;padding-top:5px;font-size:12px;color:#c9a65a">💠 룬 소켓 '+it.sock+'</div>';
  for(var i=0;i<it.sock;i++){var q=it.rn&&it.rn[i];h+=q?'<div style="display:flex;align-items:center;gap:6px;margin-top:3px"><span style="width:20px;height:20px;display:inline-block">'+runeSvg(q.id,q.g)+'</span><span><b style="color:'+RGC[q.g]+'">'+RBY[q.id].n+'</b> <small style="color:'+RGC[q.g]+'">'+RGN[q.g]+'</small><br><span style="color:#d8ccb4">'+RBY[q.id].d(GM[q.g])+'</span></span></div>':'<div style="color:#7a6a58;margin-top:3px">◇ 빈 소켓 <small>· 룬 탭에서 룬을 더블클릭해 장착</small></div>'}return h};
 var _th=tipHTML;tipHTML=function(it){return _th.apply(this,arguments)+sockHTML(it)};
 var _ce=cell;cell=function(it){var h=_ce.apply(this,arguments);if(!it||it.scr||!it.sock)return h;var d='<i class="skd" style="position:absolute;bottom:2px;left:50%;transform:translateX(-50%);display:flex;gap:2px;pointer-events:none">';for(var i=0;i<it.sock;i++){var q=it.rn&&it.rn[i];d+='<b style="width:6px;height:6px;border-radius:50%;'+(q?'background:'+RGC[q.g]+';box-shadow:0 0 3px '+RGC[q.g]:'border:1px solid #9a8ab0;background:#0a080e')+'"></b>'}d+='</i>';return h.replace(/<\/div>$/,d+'</div>')};
 /* 소켓에 끼우기/빼기 */
 window.runeWhere=function(id,exIt,exI){var f=null;allItems().forEach(function(x){if(f||!x.rn)return;x.rn.forEach(function(q,j){if(!f&&q&&q.id==id&&!(x===exIt&&j===exI))f=x})});return f};
 window.sockIn=function(it,i,id,g){if(!it||!it.sock||i>=it.sock||rCnt(id,g)<1)return false;var w=runeWhere(id,it,i);if(w){toast('같은 종류 룬은 1개만 장착할 수 있어요 ('+w.name+'에 장착 중)','#fc6');return false}if(window.fsRes&&rCnt(id,g)-fsRes(id,g)<1){toast('그 룬은 합성 칸에 들어가 있어요','#fc6');return false}it.rn=it.rn||[];var old=it.rn[i];if(old)addRune(old.id,old.g);P.runes[id][g-1]--;it.rn[i]={id:id,g:g};REG.add(it);recalc();try{sfx('eqJ')}catch(_){}toast(RBY[id].n+' ('+RGN[g]+') → '+it.name,RGC[g]);renderGacha();try{saveGame()}catch(_){}return true};
 window.sockOut=function(it,i){var q=it&&it.rn&&it.rn[i];if(!q)return;addRune(q.id,q.g);it.rn[i]=null;recalc();try{sfx('uneq')}catch(_){}renderGacha();try{saveGame()}catch(_){}};
 addEventListener('mousemove',function(){var t=$('tip');if(!t||t.style.display=='none')return;var h=t.offsetHeight,tp=parseFloat(t.style.top)||0;if(tp+h>innerHeight-6)t.style.top=Math.max(4,innerHeight-h-6)+'px'});
 /* 로드 후 마이그레이션 */
 function mig(){try{if(migrate()){recalc();try{saveGame()}catch(_){}}reg()}catch(e){}}
 var _lg=typeof loadGame=='function'?loadGame:null;if(_lg)loadGame=function(){var r=_lg.apply(this,arguments);mig();return r};
 setTimeout(mig,500);setInterval(function(){try{var bad=0;for(var id in (P.runes||{}))if(!RBY[id])bad=1;if(P.rsl&&Object.keys(P.rsl).length)bad=1;if(P.__rv!==3)bad=1;if(bad)mig()}catch(_){}},1500);
})();
/* 룬 합성 연출 스타일 */
(function(){var st=document.createElement('style');st.textContent='#fuse{position:fixed;inset:0;z-index:70;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.55);font-family:Georgia,"Noto Serif KR",serif}#fuse .bx{width:340px;height:280px;position:relative;text-align:center}#fuse .r{position:absolute;width:58px;height:58px;left:141px;top:90px;transition:transform .7s cubic-bezier(.5,0,.8,.4),opacity .3s}#fuse .r svg{width:100%;height:100%}#fuse .core{position:absolute;left:170px;top:119px;width:10px;height:10px;margin:-5px;border-radius:50%;transition:all .5s}#fuse .res{position:absolute;left:0;right:0;top:40px;opacity:0;transition:opacity .35s,transform .35s;transform:scale(.8)}#fuse .res.on{opacity:1;transform:none}#fuse .res .ic{width:96px;height:96px;margin:0 auto}#fuse .res .ic svg{width:100%;height:100%}#fuse .res .t{font-size:22px;font-weight:bold;margin-top:8px}#fuse .res .s{font-size:13px;color:#d8ccb4;margin-top:6px}#fuse .k{position:absolute;left:0;right:0;bottom:0;font-size:11px;color:#8a7a60}@keyframes fshk{0%,100%{transform:translate(0,0)}25%{transform:translate(-3px,1px)}50%{transform:translate(3px,-1px)}75%{transform:translate(-2px,-1px)}}';document.head.appendChild(st);
 })();
