/* ===== 모바일 터치 조작 ===== */
function drinkPot(){if(P.pots>0&&P.pcd<=0&&P.hp<S.hp){P.pots--;P.pcd=5*(1-Math.min(60,(S&&S.potcd)||0)/100);P.hp=Math.min(S.hp,P.hp+S.hp*.3);txt(P.x,P.y-30,'+생명력','#6f6')}}
function selSlot(i){P.slot=i;buildBar();toast(SN(i).n+' 선택','#ffd94a')}
function tapAct(key,html,fn){if(!IS_TOUCH){fn();return}if(tcKey!==key){tcKey=key;const t=$('tip');t.innerHTML=html;t.style.display='block';t.style.left=Math.max(6,(innerWidth-250)/2)+'px';t.style.top='64px';return}tcKey=null;$('tip').style.display='none';fn()}
(function(){const jel=$('joy'),jk=$('jk');
 function jMove(t){const r=jel.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=t.clientX-cx,dy=t.clientY-cy;const d=Math.hypot(dx,dy),m=50;if(d>m){dx*=m/d;dy*=m/d}jk.style.transform=`translate(${dx}px,${dy}px)`;if(d/m>.2){joy.x=dx/m;joy.y=dy/m;joy.on=true}else{joy.x=joy.y=0;joy.on=false}}
 jel.addEventListener('touchstart',e=>{e.preventDefault();const t=e.changedTouches[0];joy.id=t.identifier;jMove(t)},{passive:false});
 jel.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches)if(t.identifier===joy.id)jMove(t)},{passive:false});
 const jEnd=e=>{for(const t of e.changedTouches)if(t.identifier===joy.id){joy.id=null;joy.x=joy.y=0;joy.on=false;jk.style.transform=''}};
 jel.addEventListener('touchend',jEnd);jel.addEventListener('touchcancel',jEnd);
 cv.addEventListener('touchstart',e=>{e.preventDefault();if(tdown!==null)return;const t=e.changedTouches[0];tdown=t.identifier;cvDown({button:0,clientX:t.clientX,clientY:t.clientY})},{passive:false});
 cv.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches)if(t.identifier===tdown){mx=t.clientX/ZOOM;my=t.clientY/ZOOM;if(P.zone=='town'&&P.goto&&!P.goto.npc)P.goto={x:mwx(),y:mwy()}}},{passive:false});
 const tEnd=e=>{for(const t of e.changedTouches)if(t.identifier===tdown){tdown=null;P.atk=false}};
 cv.addEventListener('touchend',tEnd);cv.addEventListener('touchcancel',tEnd)})();
const KM={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d'};
addEventListener('keydown',e=>{const _ae=document.activeElement;if(_ae&&(_ae.tagName=='INPUT'||_ae.tagName=='TEXTAREA'||_ae.isContentEditable))return;const k=KM[e.code];if(k){keys[k]=1;e.preventDefault();return}const c=e.code;
 if((c=='Digit1'||c=='Digit2'||c=='Digit3')&&!e.repeat&&typeof hkUse=='function')hkUse(+c.slice(5)-1);if(c=='Space'){e.preventDefault();if(!e.repeat)useE()}
 if(c=='KeyQ')drinkPot();
 if(c=='Tab'){e.preventDefault();if(!e.repeat)tog('inv')}if(c=='KeyT')tog('tree');if(c=='KeyK')tog('nsl');if(c=='KeyM'&&window.fmTog)fmTog();if(c=='KeyP')tog('pet');if(c=='KeyH')recall();if(c=='Escape'){$('inv').classList.add('hid');$('tree').classList.add('hid');$('pet').classList.add('hid');$('gacha').classList.add('hid');if($('nsl'))$('nsl').classList.add('hid');closeNpc()}if(c=='KeyB')tog('gacha');if(c=='KeyR')tog('gacha')});
let wheelT=0;cv.addEventListener('wheel',e=>{e.preventDefault();const n=performance.now();if(n-wheelT<110||!e.deltaY)return;wheelT=n;if(typeof setZoomU=='function')setZoomU(getZoomU()+(e.deltaY>0?-.05:.05))},{passive:false});
addEventListener('keyup',e=>{const k=KM[e.code];if(k)keys[k]=0});addEventListener('blur',()=>{keys={};P.atk=false;P.mv=false});
cv.addEventListener('mousemove',e=>{mx=e.clientX/ZOOM;my=e.clientY/ZOOM;let h=null;for(const l of loot)if(l.rc&&mx>l.rc[0]&&mx<l.rc[0]+l.rc[2]&&my>l.rc[1]&&my<l.rc[1]+l.rc[3])h=l;const t=$('tip');if(h){t.innerHTML=tipHTML(h.it);t.style.display='block';var tw=t.offsetWidth||250,th=t.offsetHeight||160,cx=e.clientX,cy=e.clientY;t.style.left=Math.max(6,Math.min(innerWidth-tw-6,cx-24))+'px';t.style.top=(cy+26+th<innerHeight-6?cy+26:Math.max(6,cy-th-16))+'px'}else t.style.display='none'});
function cvDown(e){window.focus();mx=e.clientX/ZOOM;my=e.clientY/ZOOM;if(e.button==2){P.mv=true;P.goto={x:mwx(),y:mwy(),pt:1};ring(P.goto.x,P.goto.y,26,'#9f9');return}if(e.button)return;mx=e.clientX/ZOOM;my=e.clientY/ZOOM;for(let i=loot.length-1;i>=0;i--){const l=loot[i];if(l.k=='i'&&l.rc&&mx>l.rc[0]&&mx<l.rc[0]+l.rc[2]&&my>l.rc[1]&&my<l.rc[1]+l.rc[3]){P.goto={x:l.x,y:l.y,l};P.atk=false;return}}if(P.zone=='town'){const nn=npcAt(mx,my);P.goto=nn?{x:nn.x,y:nn.y,npc:nn}:{x:mwx(),y:mwy()};return}P.goto=null;P.atk=true;leftSkill()}
cv.addEventListener('mousedown',cvDown);
addEventListener('mouseup',e=>{if(e.button==2)P.mv=false;else P.atk=false});cv.addEventListener('contextmenu',e=>e.preventDefault());
$('hb').textContent='일반,매직 아이템숨기기:꺼짐';buildBar();renderInv();renderTree();toast(IS_TOUCH?'왼쪽 조이스틱으로 이동 · 공격은 자동!':'몬스터를 처치하고 전리품을 모으세요!','#ffd94a');

