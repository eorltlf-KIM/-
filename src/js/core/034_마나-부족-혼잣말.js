/* ===== 마나 부족 혼잣말 ===== */
var MPS={t:-99,cd:-99};
function mpSay(){var n=performance.now()/1000;if(n-(MPS.sh||-9)>.6){MPS.sh=n;document.querySelectorAll('.flask.mp,#mbars .b.mp').forEach(function(e){e.classList.remove('mpshk');void e.offsetWidth;e.classList.add('mpshk')})}if(n-MPS.cd<3)return;MPS.cd=n;MPS.t=n}
(function(){var st=document.createElement('style');st.textContent='@keyframes mpshk{0%,100%{transform:translateX(0)}15%{transform:translateX(-4px)}30%{transform:translateX(4px)}45%{transform:translateX(-3px)}60%{transform:translateX(3px)}75%{transform:translateX(-1px)}}@keyframes mpglw{0%,100%{box-shadow:none}30%{box-shadow:0 0 0 2px #7fb0ff,0 0 14px #4a8cff}}.flask.mp.mpshk,#mbars .b.mp.mpshk{animation:mpshk .45s ease-out,mpglw .6s ease-out}';document.head.appendChild(st);document.addEventListener('animationend',function(e){if(e.animationName=='mpglw')e.target.classList.remove('mpshk')})})();
(function(){var _d=draw;draw=function(){var r=_d.apply(this,arguments);var e=performance.now()/1000-MPS.t;
 if(e>=0&&e<1.9&&!P.dead){var a=e<.15?e/.15:e>1.4?Math.max(0,(1.9-e)/.5):1,X=sx(P.x,P.y),Y=sy(P.x,P.y)-(P.job?(P.eq.amulet&&P.eq.amulet.rar==4?86:76):66)-14-e*4;
  ctx.save();ctx.setTransform(ZOOM,0,0,ZOOM,0,0);ctx.globalAlpha=a;ctx.font='bold 16px Georgia,serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='#000';ctx.strokeText('마나가 부족해...',X,Y);ctx.shadowColor='#3a7cff';ctx.shadowBlur=10;ctx.fillStyle='#d6e4ff';ctx.fillText('마나가 부족해...',X,Y);ctx.restore()}
 return r}})();

