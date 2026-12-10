/* ===== 저체력 붉은 화면 ===== */
(function(){var v=document.createElement('div');v.id='lowhp';v.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:4;opacity:0;transition:opacity .25s;background:radial-gradient(ellipse at center,rgba(150,0,0,0) 52%,rgba(170,0,0,.38) 78%,rgba(120,0,0,.7) 100%)';document.body.appendChild(v);
 (function f(){var on=typeof P!='undefined'&&typeof S!='undefined'&&S&&S.hp&&!P.dead&&P.zone!='town'&&P.hp<S.hp*.1;
  if(on){var r=1-P.hp/(S.hp*.1),t=performance.now()/1000,beat=Math.pow(Math.max(0,Math.sin(t*Math.PI*1.6)),6);v.style.transition='none';v.style.opacity=(.45+.25*r+.3*beat).toFixed(3)}
  else if(v.style.opacity!=='0'){v.style.transition='opacity .4s';v.style.opacity='0'}
  requestAnimationFrame(f)})()})();

