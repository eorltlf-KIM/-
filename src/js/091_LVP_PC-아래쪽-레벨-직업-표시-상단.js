
/* LVP: PC 아래쪽 레벨·직업 표시 + 상단 정보창 가독성 */
(function(){
 var st=document.createElement('style');st.textContent=
 '#top .loc{font-size:14px;color:#ffe2a0}#top .tgold b{color:#ffd94a;font-size:16px;text-shadow:0 0 6px #ffb02a66,0 1px 2px #000}#top .tgold small{color:#d8b860;margin-left:1px}#top .tgem b{color:#8fd8ff}#top .tkill{color:#c8b898}#top .tst{color:#e8d8b8}'+
 '#top .tsp{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:9px;background:#3a2a08;border:1px solid #c9a45a;color:#ffe08a;font-size:12px;vertical-align:1px}#top .tsp b{color:#fff;font-size:13px}#top .tsp small{color:#c9a45a}'+
 'body:not(.mob) #top{font-size:13.5px!important;padding:6px 14px!important}body:not(.mob) #top .tlv{display:none}'+
 '#lvp{position:fixed;left:68px;bottom:14px;z-index:5;display:flex;align-items:center;gap:10px;padding:6px 14px 6px 6px;background:#140e0ae6;border:1.5px solid #6a5636;border-radius:34px;box-shadow:0 3px 10px #000b;pointer-events:none}'+
 '#lvp .ring{width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none}#lvp .in{width:42px;height:42px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#3a2a12,#120c06);border:1px solid #8a6a3a;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}'+
 '#lvp .in small{font-size:9px;color:#c9a45a;letter-spacing:1px}#lvp .in b{font-size:19px;color:#ffe08a;text-shadow:0 0 6px #ffb02a88}#lvp .tx{display:flex;flex-direction:column;line-height:1.25}#lvp .jb{font-size:16px;font-weight:bold;text-shadow:0 1px 2px #000}#lvp .xp{font-size:12px;color:#c8b898}#lvp .xp b{color:#a8e8ff}'+
 'body.mob #lvp{display:none}#xp{height:7px!important}#top span{white-space:nowrap}body.mob #top .loc{font-size:11.5px}body.mob #top .tgold b{font-size:13px}body.mob #top .tsp{font-size:10px;padding:0 6px;margin-left:4px}body.mob #top .tsp b{font-size:11px}body.mob #top .tsp small{display:none}';document.head.appendChild(st);
 if(IS_TOUCH)return;
 var e=document.createElement('div');e.id='lvp';document.body.appendChild(e);var last='';
 function up(){var mx=P.lvl>=MAXLV,pc=mx?100:Math.max(0,Math.min(100,P.xp/need()*100)),J=P.job&&JOBS&&JOBS[P.job],jn=J?J.n:'마법사',jc=J?J.c:'#cfd8ff';
  var k=P.lvl+'|'+jn+'|'+pc.toFixed(1);if(k===last)return;last=k;
  e.innerHTML='<div class="ring" style="background:conic-gradient(#6ad0ff '+pc+'%,#2a2018 0)"><div class="in"><small>LV</small><b>'+P.lvl+'</b></div></div><div class="tx"><span class="jb" style="color:'+jc+'">'+jn+'</span><span class="xp">'+(mx?'<b>최고 레벨</b>':'경험치 <b>'+pc.toFixed(1)+'%</b>')+'</span></div>'}
 up();setInterval(up,250);
})();
