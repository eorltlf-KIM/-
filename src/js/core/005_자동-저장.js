/* ===== 자동 저장 ===== */
const SAVEK='arpg_save_v1';let noSave=false,lastSave=0;
const SKEYS=['hk','apot','sksn','stash','tomb','bb','lvl','xp','sp','gold','pots','sk','eq','inv','kills','slot','map','pages','books','bsel','pets','petEq','gems','pulls','guideDone','job'];
function saveGame(){if(noSave)return;try{const d={v:1,t:Date.now()};for(const k of SKEYS)d[k]=P[k];localStorage.setItem(SAVEK,JSON.stringify(d));lastSave=Date.now();const e=$('svt');if(e)e.textContent='· 마지막 저장 '+new Date(lastSave).toLocaleTimeString()}catch(e){}}
function loadGame(){let d=null;try{d=JSON.parse(localStorage.getItem(SAVEK)||'null')}catch(e){}if(!d||d.v!==1)return false;
 for(const k of SKEYS)if(d[k]!==undefined)P[k]=d[k];if(P.lvl>MAXLV)P.lvl=MAXLV;if(P.map>=MAPS.length||P.lvl<MAPS[P.map].lv||MAPS[P.map].hide)P.map=0;P.inv=(P.inv||[]).filter(it=>it&&!(it.scr&&it.ty=='scr')).slice(0,24);P.sk=P.sk||{};P.eq=P.eq||{};for(const it of[...P.inv,...Object.values(P.eq)])if(it&&it.slot=='boots'&&it.ms!=null)it.ms=bootMs(it.il,it.rar);
 let mid=0;for(const it of[...P.inv,...Object.values(P.eq),...(Array.isArray(P.stash)?P.stash:[])])if(it&&it.id>mid)mid=it.id;if(typeof uid!=='undefined'&&uid<=mid)uid=mid+1;
 try{recalc()}catch(e){}try{P.hp=S.hp;P.mp=S.mp}catch(e){}try{buildBar();renderInv()}catch(e){}return true}

if(loadGame())setTimeout(()=>toast('💾 저장된 캐릭터를 불러왔습니다 (Lv.'+P.lvl+')','#9f9'),900);
setInterval(saveGame,5000);addEventListener('beforeunload',saveGame);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveGame()});
;(function(){const g=goTown;goTown=function(){const r=g.apply(this,arguments);saveGame();return r}})();

