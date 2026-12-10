/* ===== 상태이상 상세 툴팁 ===== */
(function(){
 var st=document.createElement('style');st.textContent='#sttip{position:fixed;z-index:70;min-width:190px;max-width:250px;background:#140e0af5;border:1px solid #6a4a24;border-radius:8px;padding:9px 11px;font-family:Georgia,serif;color:#e8d9b8;box-shadow:0 6px 20px #000b;pointer-events:none;display:none}#sttip .h{display:flex;align-items:center;gap:6px;font-size:14px;margin-bottom:2px}#sttip .ty{font-size:10px;padding:1px 5px;border-radius:4px;margin-left:auto;font-family:sans-serif}#sttip .ty.b{background:#1f3a1f;color:#8fe08f;border:1px solid #4ac06a}#sttip .ty.d{background:#3a1616;color:#ff9a8a;border:1px solid #e04a3a}#sttip .ln{font-size:12px;line-height:1.55;color:#cdbb95}#sttip .ln b{color:#fff;font-weight:normal}#sttip .ln.g b{color:#8fe08f}#sttip .ln.r b{color:#ff8a7a}#sttip .tm{margin-top:5px;padding-top:5px;border-top:1px solid #3a2a18;font-size:11px;color:#9a8a6a}#stbar .st{cursor:help}';document.head.appendChild(st);
 var tp=document.createElement('div');tp.id='sttip';document.body.appendChild(tp);
 function f1(v){return Math.round(v*10)/10}
 function ticks(t,d){var n=Math.ceil(Math.max(0,t)/.5);return Math.round(n*d)}
 var DET={
  swamp:function(){return{n:'늪',L:[['r','이동속도 <b>-40%</b>'],['','늪 지대를 벗어나면 풀립니다']],tm:'늪 위에 있는 동안 지속'}},
  chl:function(){return{n:'동상',L:[['r','이동속도 <b>-30%</b>']]}},
  psn:function(){var d=P.psnd||0;return{n:'중독',L:[['r','0.5초마다 <b>'+Math.round(d)+'</b> 피해'],['r','남은 예상 피해 <b>'+ticks(P.psn,d)+'</b>']]}},
  bld:function(){var d=P.bldd||0;return{n:'출혈',L:[['r','0.5초마다 <b>'+Math.round(d)+'</b> 피해'],['r','남은 예상 피해 <b>'+ticks(P.bld,d)+'</b>']]}},
  ecl:function(){return{n:'개기일식',L:[['r','몬스터 이동속도 <b>+35%</b>'],['r','몬스터가 주는 피해 <b>+40%</b>']]}},
  ward:function(){return{n:'수호의 결계',L:[['g','받는 피해 <b>-'+Math.round((P.wardR||0)*100)+'%</b>']]}},
  ally:function(){var n=(typeof ALLY!='undefined'&&ALLY)?ALLY.length:0;return{n:'해골 군단',L:[['g','함께 싸우는 해골 <b>'+n+'</b>마리']]}},
  inv:function(){return{n:'무적',L:[['g','받는 피해 <b>0</b> (모든 공격 무시)']]}},
  rc:function(){return{n:'귀환 주문',L:[['','시전이 끝나면 <b>마을로 이동</b>합니다']]}},
  rg:function(){return{n:'소환수 축복',L:[['g','공격력 <b>+'+f1(P.rgv||0)+'%</b>']]}},
  sum:function(){if(P.petEq==null||typeof PETS=='undefined')return{n:'소환',L:[]};var p=PETS[P.petEq],lv=(P.pets&&P.pets[p.id])||1,g=(typeof GR!='undefined'&&GR[P.sumG||0])||{n:'',c:'#fff'},L=[['','<span style="color:'+g.c+'">['+g.n+']</span> '+p.n+' · Lv.'+lv]];
   p.st.forEach(function(q){var k=q[0],v=petVal(q[1],lv)*(P.job=='summon'?1.8:1),m=PSM[k]||[k,''];L.push(['g',m[0]+' <b>+'+f1(v)+m[1]+'</b>'])});if(P.job=='summon')L.push(['','소환술사 효과로 능력치 ×1.8']);return{n:'소환',ic:p.e,L:L}},
  olT:function(){return{n:'과부하',L:[['g','스킬 마나 소모 <b>없음</b>']]}},
  huT:function(){var v=typeof insV=='function'?insV('hunt'):0;return{n:'사냥꾼의 질주',L:[['g','이동속도 <b>+'+f1(v)+'%</b>']]}},
  ud:function(){return{n:'불사의 맹세 대기',L:[['r','대기 중에는 죽음을 막아 주지 <b>않습니다</b>']],tm:'남은 대기 시간'}}
 };
 var cur=null,el=null;
 function rem(k){for(var i=0;i<STDEF.length;i++)if(STDEF[i][0]==k)return STDEF[i][4]();return 0}
 function isDb(k){for(var i=0;i<STDEF.length;i++)if(STDEF[i][0]==k)return STDEF[i][3];return 0}
 function show(){if(!cur)return;var v=rem(cur);if(!v){hide();return}var e=document.querySelector('#stbar .st[data-k="'+cur+'"]');if(!e){hide();return}
  var D=(DET[cur]||function(){var n='';STDEF.forEach(function(q){if(q[0]==cur)n=q[2]});return{n:n,L:[]}})(),db=isDb(cur),ic=D.ic||e.childNodes[0].textContent;
  var h='<div class="h"><span style="font-size:17px">'+ic+'</span><span style="color:'+(db?'#ffb0a0':'#bff0bf')+'">'+D.n+'</span><span class="ty '+(db?'d':'b')+'">'+(db?'약화':'강화')+'</span></div>';
  D.L.forEach(function(l){h+='<div class="ln '+l[0]+'">'+l[1]+'</div>'});
  h+='<div class="tm">'+(v<0?(D.tm||'조건이 풀릴 때까지 지속'):(D.tm||'남은 시간')+' <b style="color:#fff">'+(v>=60?Math.floor(v/60)+'분 '+Math.ceil(v%60)+'초':f1(v)+'초')+'</b>')+'</div>';
  if(tp._h!==h){tp.innerHTML=h;tp._h=h}tp.style.display='block';var r=e.getBoundingClientRect(),w=tp.offsetWidth,hh=tp.offsetHeight,l=r.right+8;if(l+w>innerWidth-4)l=r.left-w-8;tp.style.left=Math.max(4,l)+'px';tp.style.top=Math.max(4,Math.min(innerHeight-hh-4,r.top-4))+'px'}
 function hide(){cur=null;tp.style.display='none'}
 var bar=$('stbar');
 bar.addEventListener('mouseover',function(e){var t=e.target.closest('.st');if(t){cur=t.dataset.k;show()}});
 bar.addEventListener('mouseleave',hide);
 bar.addEventListener('click',function(e){var t=e.target.closest('.st');if(!t)return;e.stopPropagation();if(cur==t.dataset.k&&TCH)hide();else{cur=t.dataset.k;show()}});
 document.addEventListener('touchstart',function(e){if(cur&&!e.target.closest('#stbar'))hide()},{passive:true});
 setInterval(function(){if(cur)show()},150);
})();

/* 재련: 인형 + 가방 나란히 */
function rfPick(){var L=['cloak','armor','weapon'],R=['amulet','ring','boots'];function cl(s){return cell(P.eq[s],'fq',s).replace(/<\/div>$/,(P.eq[s]?'':'<svg class="ico ghost" viewBox="0 0 64 64">'+ICP[s](ICS)+'</svg>')+'<i class=sln>'+SLN[s]+'</i></div>')}
 var h='<div class=frow><div class="eq fdoll"><div class=dc>'+L.map(cl).join('')+'</div><canvas class=dollcv width=360 height=400></canvas><div class=dc>'+R.map(cl).join('')+'</div></div><div class=fbag><b>가방 장비</b><div class="grid fbg">';for(var i=0;i<24;i++){var it=P.inv[i];h+=cell(it&&!it.scr?it:null,'fb',i)}return h+'</div></div></div>'}
(function(){var st=document.createElement('style');st.textContent='#npc .frow{display:flex;gap:12px;align-items:stretch;margin:8px 0 10px}#npc .fdoll{flex:0 0 290px;min-width:0;max-width:290px;display:flex;justify-content:space-between;align-items:center;gap:4px;padding:10px;margin:0;box-sizing:border-box;background:radial-gradient(ellipse at 50% 58%,#2a1e30 0%,#140e0c 72%);border:1px solid #3a2a18;border-radius:8px}#npc .fdoll .dc{display:flex;flex-direction:column;gap:12px}#npc .fdoll .cell{width:54px;height:54px;position:relative;overflow:hidden}#npc .fdoll canvas{position:static;inset:auto;display:block;pointer-events:none;flex:1 1 0;width:0;min-width:0;aspect-ratio:9/10;height:auto}#npc .fbag{flex:1;min-width:0}#npc .fbg{grid-template-columns:repeat(6,1fr)!important;gap:4px!important;margin:6px 0 0!important}#npc .fbg .cell{width:auto!important;height:auto!important;aspect-ratio:1}@media(max-width:640px){#npc .frow{flex-direction:column}#npc .fdoll{flex:none}}';document.head.appendChild(st)})();

