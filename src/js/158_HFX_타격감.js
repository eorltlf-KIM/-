
/* HFX: 타격감 — 피격 시 어두운 붉은 기운·움찔·재 불씨 / 치명타 짧은 멈칫·베기 선·둔탁음 / 무거운 한 방·정예 처치 미세 흔들림 / 크게 맞으면 가장자리 붉은 숨 */
(function(){
 window.HFX_ON=true;
 function mob(){return document.body.classList.contains('mob')||!!window.IS_TOUCH}
 var SHK=true;try{SHK=localStorage.getItem('arpg_shake')!=='0'}catch(e){}
 var HSE=0,hsL=0,shL=0,sndL=0,crit=0,bud=0,REC=140;
 (function rf(){bud=0;requestAnimationFrame(rf)})();
 function now(){return performance.now()}
 /* 짧은 멈칫: 게임 시간을 아주 잠깐 거의 멈춤 */
 function stop(ms,gap){var t=now();if(t-hsL<(gap||180))return;hsL=t;HSE=Math.max(HSE,t+ms)}
 var _up=update;update=function(dt){if(now()<HSE)dt*=.05;return _up.call(this,dt)};
 /* 미세 흔들림 (설정에서 끌 수 있음) */
 var cvs=document.querySelector('canvas');
 function shake(a,d,gap){if(!SHK)return;var t=now();if(t-shL<(gap||240))return;shL=t;var t0=t;(function f(){var k=(now()-t0)/d;if(k>=1){cvs.style.translate='';return}var m=a*(1-k)*(1-k);cvs.style.translate=((Math.random()-.5)*2*m).toFixed(2)+'px '+((Math.random()-.5)*2*m).toFixed(2)+'px';requestAnimationFrame(f)})()}
 window.HFX={heavy:function(a){shake(a||2,130)},shake:shake,stop:stop};
 /* 치명타 감지 */
 var _ic=window.insCrit;window.insCrit=function(){crit=1;if(typeof _ic=='function')return _ic.apply(this,arguments)};
 /* 맞은 몬스터: 움찔 위치 · 붉은 기운 */
 window.hfxOff=function(m){var h=m._hr;if(!h)return 0;var k=(now()-h.t)/(h.rc||REC);if(k>=1){m._hr=null;return 0}var d=h.a*Math.sin(k*Math.PI)*(1-k*.35);return [h.dx*d,h.dy*d]};
 window.hfxTint=function(m){var h=m._hr,f=m.fl;if(f>0)m.fl=0;if(!h){return f>0?{f:f,fil:0}:null}var k=(now()-h.t)/(REC+40);if(k>=1)return f>0?{f:f,fil:0}:null;var q=(1-k)*(m.boss?.5:1);
  q=q*q*(3-2*q);
  /* 빠른 경로: 필터 대신 전역 세기만 넘김(GNDM 캐시 그림·보스 고품질 그림이 합성으로 붉게 칠함) */
  if(window.GNDM_ON||(m.boss&&window.BOSSHQ&&BOSSHQ[m.t.n])){window.__hfxQ=Math.round(q*6)/6;return {f:f,fil:0,q:1}}
  ctx.filter='sepia('+(.9*q).toFixed(2)+') saturate('+(1+2.6*q).toFixed(2)+') hue-rotate('+(-32*q).toFixed(0)+'deg) brightness('+(1+.06*q).toFixed(2)+')';return {f:f,fil:1}};
 window.hfxTintEnd=function(m,s){if(s.fil)ctx.filter='none';if(s.q)window.__hfxQ=0;if(s.f>0&&!(m.fl>0))m.fl=s.f};
 function lift(m,h){var d=h/.8;return [m.x-d,m.y-d]}
 function embers(m,a,n){if(mob())n=Math.ceil(n/2);n=Math.min(n,24-bud);if(n<=0)return;bud+=n;var p=lift(m,m.r*1.5);
  for(var i=0;i<n;i++){var aa=a+R(-.7,.7),sp=R(60,170);sparks.push({x:p[0]+R(-4,4),y:p[1]+R(-4,4),vx:Math.cos(aa)*sp,vy:Math.sin(aa)*sp-R(10,40),life:R(.3,.55),t:0,c:pick(['#7a2e18','#a2482a','#c0602e','#4a3c34','#2e2622']),r:R(1,2.1)})}}
 function slash(m,a){var p=lift(m,m.r*1.4),L0=m.r*2.2+14;fx.push({x:p[0],y:p[1],life:.16,t:0,dr:function(k){ctx.save();ctx.rotate(a+1.25);var w=1-k;ctx.strokeStyle='rgba(235,200,150,'+(.55*w)+')';ctx.lineWidth=2.2*w+.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-L0*(.3+.7*Math.min(1,k*3)),0);ctx.lineTo(L0*(.3+.7*Math.min(1,k*3)),0);ctx.stroke();ctx.strokeStyle='rgba(150,40,25,'+(.35*w)+')';ctx.lineWidth=5*w;ctx.stroke();ctx.restore()}})}
 function thud(){var t=now();if(t-sndL<90)return;sndL=t;try{tn(88,.09,'sine',.07,{to:52});ns(.05,.03,{f0:900,f1:300,ft:'lowpass'})}catch(e){}}
 function react(m,mult,c,killed,kb){var X=sx(m.x,m.y)-sx(P.x,P.y),Y=sy(m.x,m.y)-sy(P.x,P.y),L=Math.hypot(X,Y)||1,wa=Math.atan2(m.y-P.y,m.x-P.x);
  var amp=m.boss?1.5+Math.min(4.5,(kb||0)*.045)+(c?1:0):c?4:2.6,rc=m.boss&&kb>=30?190:REC;if(!(m.boss&&m._hr&&now()-m._hr.t<(m._hr.rc||REC)*.5&&m._hr.a>amp))m._hr={t:now(),dx:X/L,dy:Y/L,a:amp,rc:rc};
  embers(m,wa,c?6:3);
  if(c){stop(32);slash(m,wa);thud()}
  if(mult>=4)shake(2.2,130);
  if(killed&&m.el&&!m.boss){stop(50,120);shake(2,140,120)}}
 var _dm=dmg;dmg=function(m){if(!m||m.dead)return _dm.apply(this,arguments);crit=0;var h0=m.hp,r=_dm.apply(this,arguments);try{if(h0-m.hp>0||m.dead)react(m,arguments[1]||1,crit,m.dead||m.hp<=0,arguments[2]||0)}catch(e){}crit=0;return r};
 /* 크게 맞을 때: 화면 가장자리 붉은 숨 + 살짝 밀림 */
 var vg=document.createElement('div');vg.id='hfxv';document.body.appendChild(vg);
 var st=document.createElement('style');st.textContent='#hfxv{position:fixed;inset:0;pointer-events:none;z-index:6;opacity:0;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 52%,rgba(70,6,6,.5) 82%,rgba(40,0,0,.75) 100%);transition:opacity .5s ease-out}#hfxv.on{opacity:1;transition:opacity .08s ease-in}';document.head.appendChild(st);
 var vgT=0;
 var _hu=hurt;hurt=function(){var h0=P.hp,r=_hu.apply(this,arguments);try{var lost=h0-P.hp;if(lost>0&&S&&lost>=S.hp*.1){vg.classList.add('on');clearTimeout(vgT);vgT=setTimeout(function(){vg.classList.remove('on')},110);shake(1.3,110,300);
   if(!P.dead&&typeof mon!='undefined'){var nb=null,bd=140;for(var i=0;i<mon.length;i++){var e=mon[i];if(e.dead)continue;var d=hyp(e.x-P.x,e.y-P.y);if(d<bd){bd=d;nb=e}}if(nb){var a=Math.atan2(P.y-nb.y,P.x-nb.x),nx=P.x+Math.cos(a)*7,ny=P.y+Math.sin(a)*7;if(typeof walk!='function'||walk(nx,ny,6)){P.x=nx;P.y=ny}}}}}catch(e){}return r};
 /* 설정: 화면 흔들림 켜기/끄기 */
 function add(){var p=document.getElementById('sndp');if(!p||document.getElementById('shkb'))return;var b=document.createElement('button');b.id='shkb';b.className='cfb';b.style.marginTop='8px';
  function lab(){b.textContent='📳 화면 흔들림: '+(SHK?'켜짐':'꺼짐')}lab();b.onclick=function(){SHK=!SHK;try{localStorage.setItem('arpg_shake',SHK?'1':'0')}catch(e){}lab();if(SHK)shake(2,140,0)};
  var hs=p.querySelectorAll('h5'),tst=null;for(var i=0;i<hs.length;i++)if(hs[i].textContent.indexOf('🧪')>=0)tst=hs[i];var tr=document.getElementById('tourre');
  if(tr)tr.insertAdjacentElement('beforebegin',b);else if(tst)p.insertBefore(b,tst);else p.appendChild(b)}
 add();setInterval(add,1500);
})();
