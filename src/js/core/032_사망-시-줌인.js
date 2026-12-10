/* ===== 사망 시 줌인 ===== */
(function(){var cv=document.getElementById('c');if(!cv)return;cv.style.transformOrigin='50% 46%';
 (function f(){if(typeof P!='undefined'&&P.dead&&P.dieMs){var k=Math.min(1,(performance.now()-P.dieMs)/1000),e=1-Math.pow(1-k,3);cv.style.transform='scale('+(1+.38*e).toFixed(4)+')';cv.style.filter='saturate('+(1-.45*e).toFixed(3)+')'}
  else if(cv.style.transform){cv.style.transform='';cv.style.filter=''}requestAnimationFrame(f)})()})();

