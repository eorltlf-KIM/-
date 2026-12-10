
/* TOASTPOS: PC — 보스 체력바가 떠 있으면 알림을 그 아래로 */
(function(){if(IS_TOUCH)return;var last='';setInterval(function(){var b=$('bossbar'),t=$('toast');if(!b||!t)return;var v='';if(getComputedStyle(b).display!='none'){var r=b.getBoundingClientRect();if(r.height>0)v=Math.round(r.bottom+8)+'px'}if(v!==last){last=v;t.style.top=v}},120)})();
