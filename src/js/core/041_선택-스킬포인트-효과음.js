/* ===== 선택·스킬포인트 효과음 ===== */
(function(){
 Object.assign(MINI,{tick:45,sel:60,skUp:60,skDown:60});
 SFXD.skUp=function(){ns(.22,.035,{f0:500,f1:3200,q:2});tn(523,.18,'triangle',.05);tn(784,.22,'sine',.045,{at:.06});tn(1047,.4,'sine',.04,{at:.12});tn(1568,.5,'sine',.018,{at:.18})};
 SFXD.skNew=function(){ns(.35,.04,{f0:400,f1:4500,q:2});tn(392,.25,'triangle',.06);tn(523,.3,'sine',.05,{at:.07});tn(784,.35,'sine',.05,{at:.14});tn(1047,.6,'sine',.045,{at:.21});tn(2093,.8,'sine',.015,{at:.3})};
 SFXD.skMax=function(){tn(1319,.6,'sine',.03,{at:.25});tn(1760,.8,'sine',.025,{at:.33});tn(2637,.9,'triangle',.01,{at:.42})};
 SFXD.skDown=function(){tn(784,.14,'triangle',.04,{to:523});tn(392,.18,'sine',.04,{at:.05,to:330});ns(.15,.02,{f0:2500,f1:600,q:1.5})};
 SFXD.skEq=function(){tn(330,.1,'sine',.07);tn(1245,.08,'triangle',.035,{at:.02});tn(1865,.35,'sine',.025,{at:.07});ns(.12,.03,{f0:3000,f1:900,q:2})};
 SFXD.sel=function(){tn(660,.06,'triangle',.045,{to:990});tn(1320,.12,'sine',.02,{at:.03})};
 SFXD.tick=function(){tn(1200,.035,'triangle',.03,{to:900});ns(.025,.015,{f0:5000,ft:'highpass'})};
 var lastS=0,_s=sfx;sfx=function(n){lastS=performance.now();return _s.apply(this,arguments)};
 var _p=skPlus;skPlus=function(c,i){var n=TREE[c]&&TREE[c].nodes[i],b=n?sk(n.id):0,r=_p.apply(this,arguments);if(n){var a=sk(n.id);if(a>b){sfx(b==0?'skNew':'skUp');if(a>=n.max)sfx('skMax')}}return r};
 var _m=skMinus;skMinus=function(id){var b=sk(id),r=_m.apply(this,arguments);if(sk(id)<b)sfx('skDown');return r};
 var _sl=selSlot;selSlot=function(i){var b=P.slot,r=_sl.apply(this,arguments);if(P.slot!==b)sfx('sel');return r};
 document.addEventListener('click',function(e){var t=e.target;if(!t.closest)return;var el=t.closest('button,.cell,.chip,.echip,.ch,.sw,.tab,.st,.nd,.nb,[onclick]');if(!el||el.id=='cfg'||t.closest('#tm'))return;if(!t.closest('.panel,#npc,#sndp,#potcfg,#stbar,#bar,#hud,#gacha,#pet,#tree,#inv,.tabs'))return;var t0=performance.now();setTimeout(function(){if(lastS<t0)sfx(el.classList.contains('cell')?'sel':'tick')},40)},true);
})();

