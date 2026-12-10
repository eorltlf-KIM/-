
/* MOBLIGHT: 모바일은 조명 효과 끔(시야 확보), PC만 설정에서 켜고 끄기 */
(function(){function f(){if(document.body.classList.contains('mob')||(typeof IS_TOUCH!='undefined'&&IS_TOUCH)){GFX=false;var c=$('gfx');if(c)c.checked=false}}f();setInterval(f,1000);
 var st=document.createElement('style');st.textContent='body.mob label.ck:has(#gfx){display:none!important}';document.head.appendChild(st)})();
