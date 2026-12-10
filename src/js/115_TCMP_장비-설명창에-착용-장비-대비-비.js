
/* TCMP: 장비 설명창에 착용 장비 대비 ▲▼ 비교 */
 (function(){var st=document.createElement('style');st.textContent='#tip .tb2{display:flex;flex-direction:column;gap:2px}#tip .tb2 .tbr{white-space:nowrap}';document.head.appendChild(st)})();
(function(){
 var t=$('tip');if(!t)return;
 function f1(x){return Math.round(x*10)/10}
 function tag(d,u,inv){if(Math.abs(d)<.05)return '<em class="cmv eq">±0</em>';var up=inv?d<0:d>0;return '<em class="cmv '+(up?'up':'dn')+'">'+(d>0?'▲':'▼')+f1(Math.abs(d)).toLocaleString()+(u||'')+'</em>'}
 function run(){var it=TI;if(t.style.display=='none'||!it||it.scr||!it.slot||!t.querySelector('.tn')||t.querySelector('.cmpok'))return;var eq0=P.eq[it.slot];if(!eq0||eq0===it||eq0.id===it.id)return;
  var a=it.en?enView(it):it,b=eq0.en?enView(eq0):eq0;
  t.querySelectorAll('.tb .tbr').forEach(function(r){if(r.querySelector('.cmv'))return;var k=r.dataset.k,d=(a[k]||0)-(b[k]||0);r.insertAdjacentHTML('beforeend',' '+tag(d,k=='mpr'?'/초':'%'))});
  t.querySelectorAll('.tb').forEach(function(r){if(r.querySelector('.cmv')||r.querySelector('.tbr'))return;var d=null,u='';
   if(it.slot=='weapon'&&a.dmg&&b.dmg){d=(a.dmg[0]+a.dmg[1])/2-(b.dmg[0]+b.dmg[1])/2;u=''}
   else if(/방어/.test(r.textContent)&&a.def!=null){d=a.def-(b.def||0)}
   else if(/치명타 피해/.test(r.textContent)&&a.critd!=null){d=a.critd-(b.critd||0);u='%'}
   if(d!=null)r.insertAdjacentHTML('beforeend',' '+tag(d,u))});
  var used={};
  t.querySelectorAll('.ta').forEach(function(r){if(r.querySelector('.cmv'))return;var sp=r.querySelector('span'),bb=r.querySelector('b');if(!sp||!bb)return;var lb=sp.textContent,d=null,u='%',nw=false;
   if(/\(기본\)/.test(lb)){if(/쿨타임/.test(lb)){d=(a.cdr||0)-(b.cdr||0)}else if(/이동 속도/.test(lb)){d=(a.ms||0)-(b.ms||0)}}
   else{var k=null,bl=0;for(var q in a.st){var nm=AF[q]&&AF[q][0];if(nm&&lb.indexOf(nm)>=0&&nm.length>bl&&!used[q]){k=q;bl=nm.length}}if(!k)return;used[k]=1;u=AF[k][2]=='/초'?'':AF[k][2];
    if(b.st&&b.st[k]!=null)d=a.st[k]-b.st[k];else nw=true}
   if(nw)bb.insertAdjacentHTML('afterend','<em class="cmv nw">신규</em>');else if(d!=null)bb.insertAdjacentHTML('afterend',tag(d,u))});
  var lost=[];for(var k in (b.st||{}))if(!(a.st&&a.st[k]!=null)){var ps=AF[k]&&AF[k][2]=='/초';lost.push('<div class="ta cml"><span>'+(AF[k]?AF[k][0]:k)+(ps?' (초당)':'')+'</span><b>−'+b.st[k]+(ps?'':AF[k]?AF[k][2]:'')+'</b><em class="cmv dn">▼</em></div>')}
  var h='<div class="cmpok"></div>';if(lost.length)h='<div class="cmpok cmlh">▼ 바꾸면 사라지는 옵션</div>'+lost.join('');t.insertAdjacentHTML('beforeend',h)}
 new MutationObserver(function(){try{run()}catch(e){}}).observe(t,{childList:true,attributes:true,attributeFilter:['style']});
 var st=document.createElement('style');st.textContent='#tip .ta:has(.cmv){align-items:baseline}#tip .ta>b{margin-left:auto}#tip .cmv{font-style:normal;font-weight:800;font-size:12.5px;margin-left:7px;min-width:46px;text-align:right;white-space:nowrap;font-family:var(--uif)}#tip .ta .cmv{flex:none}#tip .cmv.up{color:#5cf07a}#tip .cmv.dn{color:#ff6a5a}#tip .cmv.eq{color:#9a8a70}#tip .cmv.nw{color:#ffd94a;font-size:11.5px}#tip .cmlh{margin-top:8px;padding-top:6px;border-top:1px dashed #6a3a32;color:#ff8a7a;font-size:12.5px;font-weight:700;font-family:var(--uif)}#tip .cml{opacity:.85}#tip .ta.cml>span:first-child::before{content:none!important}#tip .cmv{line-height:1.4}#tip .cml b{color:#ff8a7a!important}';document.head.appendChild(st);
})();
