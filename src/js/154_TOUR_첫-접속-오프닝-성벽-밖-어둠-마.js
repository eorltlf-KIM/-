
/* TOUR: 첫 접속 오프닝 — 성벽 밖 어둠 → 마을 → 모닥불 → 등불 → 내 캐릭터. 새 캐릭터 1회, 설정에서 다시 보기 */
(function(){
 var T=null;
 function lamp(){var n=NPCS.find(function(q){return q.id=='lamp0'});return n?[n.x-TC,n.y-TC]:[-300,120]}
 function npc(id,d){var n=NPCS.find(function(q){return q.id==id});return n?[n.x-TC,n.y-TC]:d}
 function ez(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
 function start(){if(T||P.zone!='town')return;
  try{localStorage.setItem('arpg_tour','1')}catch(e){}
  var L=lamp(),G=npc('guide',[-114,-252]);
  var K=[[0,1250,1150,.78],[3.2,1020,930,.8],[6.4,430,390,.9],[9.6,55,70,1.12],[12.6,L[0],L[1],1.05],[14.2,G[0],G[1],1.02],[16.4,null,null,1]];
  var C=[[.6,3.0,'빛이 사라진 세상…'],[3.6,6.0,'어둠 속에 남은 마지막 마을.'],[6.8,9.4,'사람들은 작은 불씨 하나에 기대어 버티고 있다.'],[10.0,13.2,'꺼진 여섯 개의 등불을 다시 밝혀라.']];
  var o=document.createElement('div');o.id='tour';o.innerHTML='<div class="bk"></div><div class="tb t"></div><div class="tb b"></div><div class="cap"></div><button class="sk">건너뛰기 ▸</button>';
  document.body.appendChild(o);document.body.classList.add('tourOn');
  T={t0:performance.now(),t:0,K:K,C:C,o:o,ci:-1,z0:ZOOM,w0:W,h0:H,end:0,cam:{x:TC+K[0][1],y:TC+K[0][2]}};
  P.mv=false;P.goto=null;P.atk=false;window.__hidePl=1;try{closeNpc()}catch(e){}
  setTimeout(function(){o.classList.add('on')},60);
  o.querySelector('.sk').onclick=function(e){e.stopPropagation();finish()};
  o.addEventListener('pointerdown',function(e){if(e.target.classList.contains('sk'))return;if(T&&T.t>1.2)finish()});
 }
 function finish(){if(!T||T.end)return;T.end=1;var o=T.o;o.classList.add('out');o.classList.remove('on');o.querySelector('.cap').classList.remove('v');
  ZOOM=T.z0;W=T.w0;H=T.h0;document.body.classList.remove('tourOn');window.__hidePl=0;try{arriveFx()}catch(e){}document.body.classList.add('tourEnd');
  var t0=T;setTimeout(function(){o.remove();document.body.classList.remove('tourEnd');if(T===t0)T=null},1200);T.done=1}
 window.startTour=start;window.TOUR=function(){return T};
 addEventListener('keydown',function(e){if(T&&!T.done){e.preventDefault();e.stopImmediatePropagation();if(T.t>1.2&&(e.key=='Escape'||e.key==' '||e.key=='Enter'))finish()}},true);
 function step(dt){var K=T.K;T.t=(performance.now()-T.t0)/1000;window.__hidePl=1;var t=T.t;
  if(t>=K[K.length-1][0]){finish();return}
  var i=0;while(i<K.length-2&&t>=K[i+1][0])i++;
  var a=K[i],b=K[i+1],u=ez(Math.min(1,(t-a[0])/(b[0]-a[0])));
  var bx=b[1]==null?P.x-TC:b[1],by=b[2]==null?P.y-TC:b[2],ax=a[1]==null?P.x-TC:a[1],ay=a[2]==null?P.y-TC:a[2];
  T.cam.x=TC+ax+(bx-ax)*u;T.cam.y=TC+ay+(by-ay)*u;var z=a[3]+(b[3]-a[3])*u;
  ZOOM=T.z0*z;W=innerWidth/ZOOM;H=innerHeight/ZOOM;
  var ci=-1;for(var j=0;j<T.C.length;j++)if(t>=T.C[j][0]&&t<T.C[j][1])ci=j;
  if(ci!==T.ci){var cp=T.o.querySelector('.cap');T.ci=ci;if(ci<0)cp.classList.remove('v');else{cp.classList.remove('v');(function(tx){setTimeout(function(){if(T&&T.ci==ci){cp.textContent=tx;cp.classList.add('v')}},cp.textContent?450:0)})(T.C[ci][2])}}
  P.mv=false;P.goto=null;P.atk=false}
 var lt=performance.now();
 var _d=draw;draw=function(){var now=performance.now(),dt=Math.min(.05,(now-lt)/1000);lt=now;
  if(!T||T.done||P.zone!='town'){if(T&&!T.done&&P.zone!='town')finish();return _d.apply(this,arguments)}
  step(dt);if(T.done)return _d.apply(this,arguments);
  var rx=P.x,ry=P.y;T.rx=rx;T.ry=ry;P.x=T.cam.x;P.y=T.cam.y;try{return _d.apply(this,arguments)}finally{P.x=rx;P.y=ry}};
 /* 새 캐릭터 첫 마을 진입 시 1회 */
 var ok=0;setInterval(function(){if(T)return;var seen=0;try{seen=localStorage.getItem('arpg_tour')=='1'}catch(e){}if(seen){ok=0;return}
  var lg=document.getElementById('lg'),w=document.getElementById('welcome');
  var ready=P.zone=='town'&&P.lvl<=1&&!P.dead&&(!lg||lg.classList.contains('hid'))&&!document.getElementById('dhin')&&!window.__hidePl&&(!w||w.classList.contains('hid'))&&!document.hidden;
  if(P.lvl>1){try{localStorage.setItem('arpg_tour','1')}catch(e){}return}
  ok=ready?ok+1:0;if(ok>=3)start()},500);
 /* 설정: 오프닝 다시 보기 */
 function add(){var p=document.getElementById('sndp');if(!p||document.getElementById('tourre'))return;
  var b=document.createElement('button');b.id='tourre';b.className='cfb';b.textContent='🎬 오프닝 다시 보기';b.style.marginTop='10px';
  b.onclick=function(){if(P.zone!='town'){try{toast('마을에서 볼 수 있어요','#ffd94a')}catch(e){}return}var q=document.getElementById('sndp');if(q)q.classList.remove('on');setTimeout(start,250)};
  var hs=p.querySelectorAll('h5'),tst=null;for(var i=0;i<hs.length;i++)if(hs[i].textContent.indexOf('🧪')>=0)tst=hs[i];
  if(tst)p.insertBefore(b,tst);else p.appendChild(b)}
 add();setInterval(add,1500);
})();
