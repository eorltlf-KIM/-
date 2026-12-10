/* ===== 캐릭터 창 (능력치 + 장비/가방) ===== */
(function(){
 var st=document.createElement('style');
 st.textContent='#chst{margin:0 0 12px;padding-bottom:12px;border-bottom:1px solid #4a3418;font-family:Georgia,serif;color:#e8d9b8}'
 +'#chst .hd{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}#chst .hd b{color:#c9a13a;font-size:13px;letter-spacing:1px}#chst .hd span{font-size:12px;color:#8a7a5a}'
 +'#chst .tl{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}#chst .tl>div{background:#120d0c;border:1px solid #3a2a18;border-radius:6px;padding:5px 7px;min-width:0}#chst .tl small{display:block;font-size:10.5px;color:#b89a6a}#chst .tl b{font-size:15px;font-weight:normal;white-space:nowrap}'
 +'#chst .tg{margin-top:8px;text-align:center;font-size:12px;color:#c9a13a;cursor:pointer;user-select:none}#chst .tg:hover{color:#ffd94a}'
 +'#chst .dt{display:grid;grid-template-columns:1fr 1fr;column-gap:14px;margin-top:6px}#chst .r{display:flex;justify-content:space-between;font-size:12px;padding:2px 0;border-bottom:1px dashed #2e2218;gap:4px}#chst .r span{color:#b8a888;white-space:nowrap}#chst .r i{font-style:normal;color:#f4e4b8;white-space:nowrap}'
 +'#chst .tl,#chst .hd span{font-family:Pretendard,"Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif}#chst .tl>div{padding:6px 8px}#chst .tl small{font-size:11px;color:#a8946c;margin-bottom:1px}#chst .tl b{font-size:17px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.2px}#chst .tl .d{font-weight:600}'+'#chst .dtb{font-family:Pretendard,"Noto Sans KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}#chst .bg{background:#120d0c;border:1px solid #3a2a18;border-radius:8px;padding:7px 9px;min-width:0}#chst .bg.w{grid-column:1/3}#chst .bg.w .bb{display:grid;grid-template-columns:1fr 1fr;column-gap:14px}#chst .bh{font-size:12px;font-weight:700;margin-bottom:3px;letter-spacing:.5px}#chst .br{display:flex;justify-content:space-between;gap:4px;font-size:13px;padding:3px 0}#chst .br span{color:#c8b896;white-space:nowrap}#chst .br i{font-style:normal;color:#fff;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}#chst .br i.z{color:#5e5444;font-weight:400}@media(max-height:480px){#chst .dtb{grid-template-columns:1fr}#chst .bg.w{grid-column:auto}}'+'#chst .up{color:#7fd17f!important}#chst .dn{color:#ff7a6a!important}#chst .d{font-size:10px;margin-left:3px}';
 document.head.appendChild(st);
 var open=0;try{open=localStorage.getItem('arpg_stopen')=='1'}catch(e){}
 function dps(){var a=(S.wmin+S.wmax)/2*(1+(S.dmgp||0)/100),c=Math.min(100,S.crit)/100,cr=1+c*((S.critd||1.5)-1),sp=WT[S.wt].spd*(1+(S.aspd||0)/100);return a*cr*sp}
 function V(){return{atk:(S.wmin+S.wmax)/2,def:S.def,hp:S.hp,mp:S.mp,dps:dps(),crit:Math.min(100,S.crit),critd:(S.critd||1.5)*100,dmgp:S.dmgp||0,aspd:S.aspd||0,cdr:S.cdr||0,ls:S.ls||0,dr:Math.min(40,S.dr||0),rdr:Math.min(60,S.rdr||0),hpr:S.hpr||0,mpr:S.mpr||0,ms:S.ms||0,mf:S.mf||0,gf:S.gf||0,xp:S.xp||0,mpc:Math.min(40,S.mpc||0),pk:S.pk||0}}
 var dif={},dT=0;
 var _rc=recalc;recalc=function(){var o=S?V():null;_rc.apply(this,arguments);if(o&&P.zone!==undefined){var n=V(),ch=0;for(var k in n){var d=n[k]-o[k];if(Math.abs(d)>.05){dif[k]=d;ch=1}}if(ch){dT=3.5;upd()}}};
 function f(v,u){return (Math.round(v*10)/10)+(u||'')}
 function cl(k){var d=dif[k];return d&&dT>0?(d>0?' class="up"':' class="dn"'):''}
 function dd(k,u){var d=dif[k];if(!d||dT<=0)return'';return'<span class="d '+(d>0?'up':'dn')+'">'+(d>0?'▲':'▼')+f(Math.abs(d),u)+'</span>'}
 function T(l,k,v,col){return'<div><small>'+l+'</small><b'+(cl(k)||(col?' style="color:'+col+'"':' style="color:#ffd23a"'))+'>'+v+'</b>'+dd(k,'')+'</div>'}
 function R(l,k,v,u){return'<div class="r"><span>'+l+'</span><i'+cl(k)+'>'+v+dd(k,u)+'</i></div>'}
 function html(){var n=V(),jb=P.job=='white'?'백마법사':P.job=='black'?'흑마법사':P.job=='summon'?'소환술사':'마법사';
  var h='<div class="hd"><b>능력치</b><span>Lv.'+P.lvl+' '+jb+'</span></div><div class="tl">'
   +T('공격력','atk',S.wmin+'~'+S.wmax)+T('방어력','def',Math.round(S.def))+T('초당 피해','dps','≈ '+Math.round(n.dps).toLocaleString(),'#ffcf6a')
   +T('생명력','hp',Math.round(S.hp),'#ff8a7a')+T('마나','mp',Math.round(S.mp),'#8cb4ff')+T('치명타','crit',f(n.crit,'%')+' · '+Math.round(n.critd)+'%')+'</div>'
   +(P.job&&JOBS[P.job]?'<div class="jpas" style="--jc:'+JOBS[P.job].c+'">'+JOBS[P.job].e+' <i>직업 패시브</i> <b>'+JOBS[P.job].pas+'</b></div>':'')
   +'<div class="tg" id="chtg">상세 능력치 '+(open?'▲':'▼')+'</div>';
  if(open){var E={dmgp:['공격력 증가','+'+f(n.dmgp,'%'),'%'],aspd:['공격 속도','+'+f(n.aspd,'%'),'%'],cdr:['쿨타임 감소',f(n.cdr,'%'),'%'],mpc:['마나 소모 감소',f(n.mpc,'%'),'%'],dr:['받는 피해 감소',f(n.dr,'%'),'%'],rdr:['원거리 피해 감소',f(n.rdr,'%'),'%'],ls:['생명력 흡수',f(n.ls,'%'),'%'],hpr:['생명력 재생',f(n.hpr,'/초'),''],mpr:['마나 재생',f(n.mpr,'/초'),''],ms:['이동 속도','+'+f(n.ms,'%'),'%'],mf:['아이템 발견','+'+f(n.mf),''],gf:['골드 획득','+'+f(n.gf,'%'),'%'],xp:['경험치 획득','+'+f(n.xp,'%'),'%'],pk:['줍기 범위','+'+f(n.pk,'%'),'%']};
   function RB(k){var e=E[k],z=!n[k];return'<div class="br"><span>'+e[0]+'</span><i'+(cl(k)||(z?' class="z"':''))+'>'+e[1]+dd(k,e[2])+'</i></div>'}
   function G(t,c,ks,w){return'<div class="bg'+(w?' w':'')+'"><div class="bh" style="color:'+c+'">'+t+'</div><div class="bb">'+ks.map(RB).join('')+'</div></div>'}
   h+='<div class="dtb">'+G('⚔ 공격','#ff9a6a',['dmgp','aspd','cdr','mpc'])+G('🛡 생존','#7fd17f',['dr','rdr','ls','hpr','mpr'])+G('✦ 탐험','#8cb4ff',['ms','mf','gf','xp','pk'],1)+'</div>'}
  return h}
 function upd(){var e=document.getElementById('chst');if(e&&!$('inv').classList.contains('hid'))e.innerHTML=html()}
 var _ri=renderInv;renderInv=function(){_ri.apply(this,arguments);var inv=$('inv'),t=inv.querySelector('h3');if(!t)return;t.firstChild.nodeValue='캐릭터';var d=document.createElement('div');d.id='chst';d.innerHTML=html();t.after(d)};
 document.addEventListener('click',function(e){if(e.target&&e.target.id=='chtg'){open=!open;try{localStorage.setItem('arpg_stopen',open?'1':'0')}catch(_){}upd()}});
 window.stTog=function(){tog('inv')};window.stDraw=upd;
 setInterval(function(){if(dT>0){dT-=.5;if(dT<=0)upd()}},500);
 document.addEventListener('keydown',function(e){var a=document.activeElement;if(a&&(a.tagName=='INPUT'||a.tagName=='TEXTAREA'))return;if(e.code=='KeyC'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){if(typeof P!='undefined'&&!P.dead)tog('inv')}});
})();


