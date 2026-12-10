/* ===== 기능 해금 ===== */
var ULD={
 pet:{n:'소환',e:'🐾',btn:'tmPet',why:'영석조각을 처음 얻으면 해금됩니다 (정예 몬스터 · 보스 처치 시 획득)',d:'**영석조각 5개**로 **소환수**를 불러낼 수 있습니다 (**P** 키)',ok:function(){return true}},
 rune:{n:'룬',e:'💠',btn:'tmRune',why:'룬을 처음 획득하면 해금됩니다 (Lv.60 이상 몬스터가 드랍)',d:'**전설·신화 장비**에 **룬**을 꽂아 능력을 키울 수 있습니다 (**R** 키)',ok:function(){var a=P.runes||{};for(var k in a)if(a[k].some(function(v){return v>0}))return true;var b=P.rsl||{};for(var k2 in b)if(b[k2]&&b[k2].length)return true;return false}},
 forge:{n:'강화 · 재련',e:'⚒',why:'Lv.15에 해금됩니다',d:'**대장장이 보른**에게서 장비를 **강화**하고 옵션을 다시 벼리는 **재련**을 할 수 있습니다',ok:function(){return P.lvl>=15}},
 bt:{n:'신화 돌파',e:'✦',why:'신화 장비를 처음 획득하면 해금됩니다',d:'**신화 장비**를 재료로 **각인**을 새길 수 있습니다 (**대장장이 보른**)',ok:function(){return P.inv.concat(Object.values(P.eq||{})).some(function(it){return it&&!it.scr&&it.rar==4})}}
};
if(SKEYS.indexOf('ul')<0)SKEYS.push('ul');
function ulOn(k){return !!(P.ul&&P.ul[k])}
function ulMsg(k){var u=ULD[k];toast('🔒 '+u.n+' — '+u.why,'#cdb98a');sfx('err')}
function ulBanner(k){var u=ULD[k],e=$('ulb');if(!e){e=document.createElement('div');e.id='ulb';document.body.appendChild(e)}e.innerHTML='<b>🔓 새 기능 해금: '+u.e+' '+u.n+'</b><span>'+String(u.d).replace(/\*\*/g,'')+'</span>';e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('on')},2600);sfx('fok')}
function ulDraw(){for(var k in ULD){var u=ULD[k];if(!u.btn)continue;var b=$(u.btn);if(!b)continue;if(!b.querySelector('.lki')){var i=document.createElement('i');i.className='lki';i.textContent='🔒';b.appendChild(i)}var on=ulOn(k);b.classList.toggle('lk',!on);b.title=on?'':'🔒 '+u.why}}
function ulChk(silent){P.ul=P.ul||{};var nw=[];for(var k in ULD)if(!P.ul[k]&&ULD[k].ok()){P.ul[k]=1;nw.push(k)}
 if(nw.length){ulDraw();if(!silent){nw.forEach(function(k,i){setTimeout(function(){ulBanner(k)},i*2900);var b=ULD[k].btn&&$(ULD[k].btn);if(b){b.classList.add('nwu','glw');setTimeout(function(){b.classList.remove('glw')},1700)}});try{if(curNpc)renderNpc()}catch(e){}}}}
function smTab(k,t){var lk=(k=='enh'||k=='ref')?!ulOn('forge'):k=='bt'?!ulOn('bt'):false;
 if(lk)return '<button class="nb lk" onclick="ulMsg(\''+(k=='bt'?'bt':'forge')+'\')">🔒 '+t.replace(/^\S+ /,'')+'</button>';
 return '<button class="nb'+(SMT==k?' on':'')+'" onclick="SMT=\''+k+'\';SMSEL={};SMMAT=null;SMINS=null;renderNpc()">'+t+'</button>'}
(function(){var _tg=tog;tog=function(id){if(id=='pet'&&!ulOn('pet'))return ulMsg('pet');if(id=='gacha'&&!ulOn('rune'))return ulMsg('rune');if(id=='pet'||id=='gacha'){var b=$(id=='pet'?'tmPet':'tmRune');if(b)b.classList.remove('nwu')}return _tg(id)};
 var _cs=castSummon;castSummon=function(a){if(!ulOn('pet')){if(!a)ulMsg('pet');return}return _cs(a)};
 if((SMT=='enh'||SMT=='ref')&&!ulOn('forge')||SMT=='bt'&&!ulOn('bt'))SMT='shop';
 setTimeout(function(){ulChk(true);ulDraw();setInterval(function(){ulChk(false);if((SMT=='enh'||SMT=='ref')&&!ulOn('forge')||SMT=='bt'&&!ulOn('bt'))SMT='shop'},500)},0)})();

