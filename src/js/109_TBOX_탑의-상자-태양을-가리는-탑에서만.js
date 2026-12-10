
/* TBOX: 탑의 상자 — 태양을 가리는 탑에서만 드랍 */
STK.tbox={name:'탑의 상자',rar:3,il:0};
function tboxSvg(){return '<svg class=ico viewBox="0 0 64 64"><defs><linearGradient id="tbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2a7a"/><stop offset="1" stop-color="#1a0e2e"/></linearGradient></defs><path d="M10 28 L32 18 L54 28 L54 50 L32 58 L10 50 Z" fill="url(#tbg)" stroke="#120820" stroke-width="2"/><path d="M10 28 L32 38 L54 28" fill="none" stroke="#c9a0ff" stroke-width="2"/><path d="M32 38 L32 58" stroke="#c9a0ff" stroke-width="2"/><path d="M26 6 L38 6 L36 18 L28 18 Z" fill="#2a1a40" stroke="#c9a0ff" stroke-width="1.5"/><circle cx="32" cy="12" r="2.5" fill="#ffd94a"/><path d="M32 40 l3 5 -3 5 -3 -5z" fill="#ffd94a"/></svg>'}
(function(){
 var _t0=tipHTML0;tipHTML0=function(it){if(it&&it.scr&&it.ty=='tbox')return '<div class=tn style="color:#c9a0ff">탑의 상자</div><div class=ts>태양을 가리는 탑에서만 나오는 상자 · 중첩 '+it.n+'/20</div><hr class=tl><div>열었을 때 나오는 보상</div><div class=ta><span>💰 골드 주머니</span><b>100%</b></div><div class=ta><span>✦ 숙련 강화석 1개</span><b>30%</b></div><div class=ta><span>💎 영석조각 1개</span><b>5%</b></div><div class=ta><span style="color:#e63cff">✦ 신화 장비 1개</span><b>1%</b></div><div style="color:#9ab;margin-top:6px">한 번 더 클릭하면 상자를 엽니다 · 판매 불가</div>';return _t0(it)};
 var _si=sellInv;sellInv=function(i){var it=P.inv[i];if(it&&it.ty=='tbox')return toast('탑의 상자는 판매할 수 없어요 — 열어서 사용하세요','#fc6');return _si(i)};
 var _pk=pickup;pickup=function(l){if(l&&l.it&&l.it.ty=='tbox'){if(!addStk('tbox',1)){toast('가방이 가득 찼습니다','#f66');return}loot.splice(loot.indexOf(l),1);txt(P.x,P.y-30,'📦 탑의 상자 +1','#c9a0ff');try{sfx('pick')}catch(e){}renderInv();return}return _pk.apply(this,arguments)};
 window.openTBox=function(){var idx=P.inv.findIndex(function(i){return i&&i.scr&&i.ty=='tbox'});if(idx<0)return;var bx=P.inv[idx];if(bx.n>1)bx.n--;else P.inv.splice(idx,1);
  var out=[],gold=Math.round((400+P.lvl*45)*(.8+Math.random()*.6)*(1+(S.gf||0)/100));P.gold+=gold;out.push('💰 '+gold.toLocaleString()+'G');
  if(Math.random()<.3){if(addStk('sheet',1))out.push('✦ 숙련 강화석 1');else{loot.push({k:'h',x:P.x+R(-20,20),y:P.y+R(-20,20)});out.push('✦ 숙련 강화석 1(바닥)')}}
  if(Math.random()<.05){var n=1;P.gems+=n;out.push('💎 영석조각 '+n)}
  var myth=null;if(Math.random()<.01){var SL=['weapon','armor','amulet','ring','boots','cloak'];for(var k=0;k<2000;k++){var g=genItem(Math.max(60,P.lvl+5),80,pick(SL),null,true,[100,100,100]);if(g.rar==4){myth=g;break}}}
  if(myth){if(P.inv.length<24)P.inv.push(myth);else loot.push({k:'i',x:P.x,y:P.y+30,it:myth,t:0});out.push('✦ 신화: '+myth.name);toast('✦ 신화 장비 등장! '+myth.name+' ✦','#e63cff');try{if(typeof mythicDrop=='function')mythicDrop(P.x,P.y)}catch(e){}}
  ring(P.x,P.y,80,'#c9a0ff');for(var i=0;i<16;i++)sparks.push({x:P.x+R(-14,14),y:P.y-20+R(-10,10),vx:R(-90,90),vy:R(-140,-30),life:.9,t:0,c:i%2?'#ffd94a':'#c9a0ff',r:R(1.5,3)});
  toast('📦 탑의 상자: '+out.join(' · '),'#c9a0ff');try{sfx(myth?'fbig':'fok')}catch(e){}recalc();renderInv();try{saveGame()}catch(e){}};
})();
