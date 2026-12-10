
/* SBDARK: 삼성 인터넷 다크모드가 SVG 아이콘 색을 뒤집는 문제 — 아이콘을 같은 모양의 캔버스 그림으로 바꿔 끼움(캔버스는 뒤집지 않음) */
(function(){
 var on=/SamsungBrowser/i.test(navigator.userAgent)||/[?&]sbtest/.test(location.search);if(!on)return;
 var C={},DPR=Math.min(3,window.devicePixelRatio||1);
 function img(src,cb){var e=C[src];if(e){if(e.ok)cb(e.im);else e.q.push(cb);return}e=C[src]={ok:0,q:[cb],im:new Image()};e.im.onload=function(){e.ok=1;e.q.forEach(function(f){try{f(e.im)}catch(_){}});e.q=[]};e.im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src)}
 function conv(sv){if(!sv.parentNode||sv.__sb)return;sv.__sb=1;var w=+sv.getAttribute('width')||sv.getBoundingClientRect().width||32,h=+sv.getAttribute('height')||w;
  var src=sv.outerHTML;if(src.indexOf('xmlns=')<0)src=src.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
  var cv=document.createElement('canvas');cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);cv.style.width=w+'px';cv.style.height=h+'px';cv.className=(sv.getAttribute('class')||'')+' sbico';var st=sv.getAttribute('style');if(st)cv.style.cssText+=';'+st;cv.style.width=w+'px';cv.style.height=h+'px';
  img(src,function(im){try{cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);if(sv.parentNode)sv.parentNode.replaceChild(cv,sv)}catch(_){}})}
 function scan(n){if(n.nodeType!==1)return;if(n.matches&&n.matches('svg.ico'))conv(n);else if(n.querySelectorAll)n.querySelectorAll('svg.ico').forEach(conv)}
 function go(){scan(document.body);new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++)scan(a[j])}}).observe(document.body,{childList:true,subtree:true})}
 var st=document.createElement('style');st.textContent='canvas.sbico{position:static;inset:auto;display:inline-block;vertical-align:middle;cursor:inherit}';document.head.appendChild(st);
 if(document.body)go();else addEventListener('DOMContentLoaded',go);
})();
