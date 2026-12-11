/* ===== 재련: 옵션은 유지, 수치만 다시 뽑기 (최대치면 중단) ===== */
(function(){
 window.rfRange=function(it,k){var sl=it.slot,il=it.il||1,rar=it.rar,b,lo,hi;
  if(sl=='ring'||sl=='cloak'){b=AF[k][1]*Math.min(1+il*.02,3)*RAR[rar].m;lo=.8;hi=1.2}
  else{b=AF[k][1]*(AF[k][2]=='%'?Math.min(1+il*.03,4):1+il*.12)*(rar==4?1.9:rar==3?1.4:1)*(rar>=2&&sl!='cloak'?.5:1)*(sl=='cloak'&&k=='ms'?.5:1);lo=.7;hi=1.3}
  var mn=Math.max(1,Math.round(b*lo)),mx=Math.max(1,Math.round(b*hi)),cur=it.st[k];if(k=='ls'){mn=Math.max(.5,Math.round(b*lo*5)/10);mx=Math.max(.5,Math.round(b*hi*5)/10)}if(cur>mx)mx=cur;if(cur<mn)mn=cur;return [mn,mx]};
 var LAST=null;
 doRef=function(k){if(FBUSY)return;var it=smItem();if(!it||!it.st||it.st[k]==null)return;var rg=rfRange(it,k),cur=it.st[k];if(cur>=rg[1])return toast('이미 최대 수치입니다','#ffcf6a');var c=rfCost(it);if(P.gold<c)return toast('골드 부족 ('+c.toLocaleString()+'G 필요)','#f66');P.gold-=c;
  var v=(k=='ls'?Math.round((rg[0]+Math.random()*(rg[1]-rg[0]))*10)/10:rg[0]+Math.floor(Math.random()*(rg[1]-rg[0]+1))),ps=AF[k][2]=='/초',u=ps?'/초':AF[k][2];FBUSY=true;var bt=document.querySelector('#npc .rfb[data-k="'+k+'"] .rfv'),n=0;
  var step=function(){if(bt){bt.textContent=AF[k][0]+' +'+((k=='ls'?Math.round((rg[0]+Math.random()*(rg[1]-rg[0]))*10)/10:rg[0]+Math.floor(Math.random()*(rg[1]-rg[0]+1))))+u;bt.style.color='#b8a888'}try{sfx('frf')}catch(_){}n++;if(n<12)setTimeout(step,40+n*8);else{it.st[k]=v;if(k=='ls')it.lsH=v;it.rf=(it.rf||0)+1;FBUSY=false;LAST={it:it,k:k,o:cur,v:v,t:performance.now()};smAfter(it);try{sfx('frfend')}catch(_){}var d=v-cur;toast('🔮 '+AF[k][0]+' +'+cur+u+' → +'+v+u+(d>0?' ▲'+d:d<0?' ▼'+(-d):' (변화 없음)')+(v>=rg[1]?' · 최대치!':''),d>0?'#8f8':d<0?'#f99':'#c9a0ff')}};step()};
 function deco(){var it=smItem&&smItem();if(!it||!it.st)return;document.querySelectorAll('#npc .rfb[data-k]').forEach(function(b){var k=b.dataset.k;if(it.st[k]==null)return;var rg=rfRange(it,k),cur=it.st[k],mx=cur>=rg[1],v=b.querySelector('.rfv');if(!v||b.dataset.dc)return;b.dataset.dc=1;
  var ex='<small style="color:#8a7a60;margin-left:6px">'+rg[0]+'~'+rg[1]+'</small>';if(LAST&&LAST.it===it&&LAST.k==k&&performance.now()-LAST.t<6000){var d=Math.round((LAST.v-LAST.o)*10)/10;ex+=d>0?'<b style="color:#7f7;margin-left:6px">▲'+d+'</b>':d<0?'<b style="color:#f88;margin-left:6px">▼'+(-d)+'</b>':'<b style="color:#aaa;margin-left:6px">=</b>'}
  if(mx){ex+='<b style="color:#ffcf6a;margin-left:6px">MAX</b>';b.disabled=true;b.style.opacity='.6';b.style.cursor='default';var g=b.querySelector('span:last-child');if(g&&g!==v)g.textContent='최대 수치'}
  v.insertAdjacentHTML('beforeend',ex)})}
 var _rn=renderNpc;renderNpc=function(){var r=_rn.apply(this,arguments);try{deco()}catch(e){}return r};
})();
