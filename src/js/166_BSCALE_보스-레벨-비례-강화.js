/* BSCALE: 보스 레벨 비례 강화 — 글라시아(Lv14)=0 ~ 녹스(Lv120)=1, 일식의 군주는 1+보너스. 벨라토르 제외.
   이동속도·공격속도·패턴 쿨·탄 속도·탄 개수·장판 크기·스킬 피해, 접근기 쿨/예고 연동, Lv70+ 연계 광역기, Lv85+ 2페이즈 60% */
(function(){
 var SKIP='타락한 수도원장 벨라토르',EC='일식의 군주';
 function L(a,b,t){return a+(b-a)*t}
 function calc(m){var n=m.t&&m.t.n;if(!m.boss||n==SKIP)return {off:1,t:0};var ec=n==EC,t=ec?1:Math.max(0,Math.min(1,((m.l||1)-14)/(120-14)));
  return {t:t,ms:ec?.5:L(.10,.45,t),as:ec?.45:L(.10,.40,t),cd:ec?.40:L(.08,.35,t),ps:ec?.40:L(.08,.35,t),pc:ec?3:Math.floor(t*3+1e-4),ar:L(.05,.25,t),dm:ec?.45:L(.10,.40,t),combo:!ec&&(m.l||1)>=70||ec,ph2:!ec&&(m.l||1)>=85?.6:0}}
 window.bsInfo=calc;
 function setup(m){var s=calc(m);m._bs=s;if(s.off)return s;m.spM=1+s.ms;m.asM=s.as;if(s.ph2)m.ph2T=s.ph2;return s}
 var TK=['s2','s3','s4','s5','s6','s7','s8','s9'];
 /* 탄 개수 늘리기: 한 번에 나온 묶음 기준 — 부채꼴은 양끝으로, 원형은 빈틈 사이에 추가 */
 function addShots(list,extra){if(extra<=0||list.length<3)return;var a=list.map(function(p){return Math.atan2(p.vy,p.vx)}),sp=Math.hypot(list[0].vx,list[0].vy)||300,src=list[0],ord=a.slice().sort(function(x,y){return x-y}),span=ord[ord.length-1]-ord[0];
  function mk(an){ep.push({x:src.x,y:src.y,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,dm:src.dm,l:src.l,life:src.life,ar:src.ar})}
  if(span<3){var st=span/(ord.length-1)||.28;for(var i=0;i<extra;i++){if(i%2==0)mk(ord[ord.length-1]+st*(1+(i>>1)));else mk(ord[0]-st*(1+(i>>1)))}}
  else{var n=ord.length,stp=6.2832/n;for(var i=0;i<extra*2;i++)mk(ord[Math.floor(Math.random()*n)]+stp*.5)}}
 var _ba=bossAI;bossAI=function(m,dt,d){var s=m._bs||setup(m);if(s.off)return _ba.apply(this,arguments);
  var e0=ep.length,z0=bz.length,k=1+s.dm,r;m.dm*=k;
  try{r=_ba.apply(this,arguments)}finally{m.dm/=k}
  try{
   /* 패턴 쿨: 타이머를 더 빨리 흐르게 (광선 회전 속도 등은 그대로) */
   var ex=1/(1-s.cd)-1;for(var i=0;i<TK.length;i++){var q=TK[i];if(typeof m[q]=='number')m[q]-=dt*ex}
   /* 새로 나온 탄: 속도·개수 */
   if(ep.length>e0){var nw=ep.slice(e0);for(var i=0;i<nw.length;i++){nw[i].vx*=1+s.ps;nw[i].vy*=1+s.ps}
    if(s.pc>0){var near=nw.filter(function(p){return hyp(p.x-m.x,p.y-m.y)<m.r+40});addShots(near,s.pc)}}
   /* 새로 나온 장판: 크기 */
   for(var i=z0;i<bz.length;i++){if(!bz[i]._bs){bz[i]._bs=1;bz[i].r*=1+s.ar}}
  }catch(e){if(!window.__bsErr){window.__bsErr=e;console.error('BSCALE',e)}}
  return r};
 /* Lv70+ 연계: 접근기가 끝나면 바로 발밑 광역기(예고 원 → 폭발) */
 var KIND={'늪의 어머니 모르가':'po','서리 여왕 글라시아':'ice','심해의 무녀 레비아':'ice','공허의 감시자 네메시스':'vo','심연의 눈 아자토스':'vo','일식의 화신 녹스':'vo','일식의 군주':'vo'};
 window.bsCombo=function(m,A){var s=m._bs||setup(m);if(s.off||!s.combo||m.dead||P.zone!='field')return;var o={x:m.x,y:m.y,r:150*(1+s.ar),t:0,dur:.8,dm:m.dm*1.6,l:m.l,_bs:1},kd=KIND[m.t.n];if(kd)o[kd]=1;bz.push(o);
  if(hyp(P.x-m.x,P.y-m.y)>o.r*.6){var a=Math.atan2(P.y-m.y,P.x-m.x),o2={x:m.x+Math.cos(a)*o.r*1.2,y:m.y+Math.sin(a)*o.r*1.2,r:o.r*.7,t:0,dur:1.05,dm:o.dm,l:m.l,_bs:1};if(kd)o2[kd]=1;bz.push(o2)}};
})();
