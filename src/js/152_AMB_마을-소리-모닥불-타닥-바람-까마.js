
/* AMB: 마을 소리 — 모닥불 타닥, 바람, 까마귀·부엉이(밤), 사람들 웅성(등불 수만큼), 해 뜬 뒤 새소리, 대장간 망치 거리 반영 */
(function(){
 function ok(){return P.zone=='town'&&!document.hidden&&typeof AU!='undefined'&&AU.ctx&&AU.on}
 function prox(x,y,r){return Math.max(0,1-hyp(P.x-x,P.y-y)/r)}
 var K=2.8;function lit(){return window.SUNUP?7:(window.LAMPN||0)}
 var T={wind:5,crow:9,owl:18,mur:3,bird:4};
 setInterval(function(){try{if(typeof AU!='undefined'&&AU.ctx&&AU.music){var tg=AU.mv*.55*(P.zone=='town'?.55:1);if(Math.abs(AU.music.gain.value-tg)>.003)AU.music.gain.setTargetAtTime(tg,AU.ctx.currentTime,.6)}}catch(e){}if(!ok())return;var dt=.1,sun=!!window.SUNUP;
  /* 모닥불 타닥 */
  var pf=prox(TC,TC,650);if(pf>0&&Math.random()<.55){try{ns(.03+Math.random()*.05,K*.022*pf*(.5+Math.random()),{f0:1800+Math.random()*2500,f1:4000+Math.random()*3000,ft:'bandpass',q:2})}catch(e){}}
  if(pf>0&&Math.random()<.04){try{ns(.25,K*.012*pf,{f0:300,f1:180,ft:'lowpass'})}catch(e){}}
  /* 바람 */
  T.wind-=dt;if(T.wind<=0){T.wind=7+Math.random()*9;try{ns(2.6,K*(sun?.012:.022),{f0:280,f1:700+Math.random()*500,ft:'bandpass',q:.7})}catch(e){}}
  if(!sun){
   /* 까마귀 */
   T.crow-=dt;if(T.crow<=0){T.crow=14+Math.random()*18;try{var f=640+Math.random()*120;tn(f,.16,'sawtooth',K*.012,{to:f*.78});tn(f*.95,.18,'sawtooth',K*.011,{at:.26,to:f*.72});ns(.15,K*.008,{f0:1200,f1:900,ft:'bandpass',q:3})}catch(e){}}
   /* 부엉이 */
   T.owl-=dt;if(T.owl<=0){T.owl=26+Math.random()*20;try{tn(410,.28,'sine',K*.02,{to:380});tn(395,.5,'sine',K*.018,{at:.42,to:350})}catch(e){}}}
  else{/* 새소리 */T.bird-=dt;if(T.bird<=0){T.bird=2+Math.random()*4;try{var b=2600+Math.random()*900;for(var i=0;i<2+Math.floor(Math.random()*3);i++)tn(b+Math.random()*300,.07,'sine',K*.012,{at:i*.11,to:b*1.25})}catch(e){}}}
  /* 사람들 웅성 — 등불 수만큼 늘어남 */
  var L=lit();if(L>0){T.mur-=dt;if(T.mur<=0){T.mur=(sun?1.2:4.5-L*.45)+Math.random()*2;var v=K*(sun?.010:.005+L*.0008)*Math.max(.35,prox(TC,TC,900));try{var n=3+Math.floor(Math.random()*4),base=150+Math.random()*90;for(var i=0;i<n;i++){var f2=base*(1+(Math.random()-.5)*.25);tn(f2,.09+Math.random()*.08,'triangle',v,{at:i*.13,to:f2*(.9+Math.random()*.2)})}}catch(e){}}}
 },100);
 /* 대장간 망치 소리: 거리 따라 크기 (가까울수록 크게) */
 if(window.SFXD){var _cl=SFXD.clang;SFXD.clang=function(){try{var n=NPCS.find(function(q){return q.id=='smith'}),k=n?prox(n.x,n.y,520):1;if(k<=0)return;tn(1800,.18,'square',.05*k);tn(2700,.22,'sine',.06*k,{at:.01});ns(.08,.08*k,{f0:4000,f1:2000,ft:'highpass'})}catch(e){}}}
})();
