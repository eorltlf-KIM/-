
/* FMUS: 사냥터 배경음악 (생성형 작곡 엔진) — 맵마다 조성·템포·악기가 다르고 8마디 단위로 전개 */
(function(){
 var SC={minor:[0,2,3,5,7,8,10],phryg:[0,1,3,5,7,8,10],harm:[0,2,3,5,7,8,11],dor:[0,2,3,5,7,9,10]};
 var PR={minor:[0,5,3,4],phryg:[0,1,0,6],harm:[0,5,3,4],dor:[0,3,0,6]};
 /* 맵별 성격: m 조성, b 템포, dr 북, ch 합창, bl 종, ar 아르페지오, wd 바람, br 밝기, tk 시계, lo 저음 강조 */
 var MP=[
  {m:'minor',b:66,dr:.5,ch:.8,bl:.8,ar:.6,wd:.3,br:.4},
  {m:'dor',b:58,dr:0,ch:.4,bl:1,ar:.7,wd:.9,br:.9},
  {m:'phryg',b:70,dr:.9,ch:.3,bl:.4,ar:.5,wd:.2,br:.2,lo:1},
  {m:'harm',b:82,dr:1,ch:.3,bl:.3,ar:.9,wd:.3,br:.6},
  {m:'dor',b:62,dr:.3,ch:.9,bl:.9,ar:.8,wd:.5,br:.8},
  {m:'harm',b:72,dr:.6,ch:1,bl:.6,ar:.6,wd:.2,br:.5},
  {m:'phryg',b:64,dr:.5,ch:.5,bl:.3,ar:.6,wd:.6,br:.15,lo:1},
  {m:'minor',b:76,dr:.6,ch:.4,bl:.9,ar:.7,wd:.2,br:.6,tk:1},
  {m:'phryg',b:68,dr:.8,ch:.7,bl:.4,ar:.5,wd:.4,br:.25,lo:1},
  {m:'dor',b:74,dr:.6,ch:.6,bl:.8,ar:1,wd:.5,br:1},
  {m:'harm',b:70,dr:.7,ch:1,bl:.6,ar:.6,wd:.3,br:.4},
  {m:'minor',b:64,dr:.7,ch:.8,bl:.5,ar:.5,wd:.3,br:.3},
  {m:'dor',b:60,dr:.35,ch:.9,bl:.8,ar:.5,wd:.8,br:.35,lo:1},
  {m:'dor',b:60,dr:.35,ch:.9,bl:.8,ar:.5,wd:.8,br:.35,lo:1}];MP[13]=MP[13]||MP[12];
 var RT=[73.4,87.3,65.4,82.4,61.7,55,51.9,58.3,49,65.4,46.2,41.2,55,55];
 function rnd(st){st.s=(st.s*16807)%2147483647;return (st.s-1)/2147483646}
 function noiseBuf(ctx){var n=ctx.sampleRate*2,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;return b}
 function ir(ctx,dur,dec){var n=ctx.sampleRate*dur|0,b=ctx.createBuffer(2,n,ctx.sampleRate);for(var c=0;c<2;c++){var d=b.getChannelData(c);for(var i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,dec)}return b}
 function mk(ctx){var o={ctx:ctx};o.out=ctx.createGain();o.out.gain.value=0;
  o.comp=ctx.createDynamicsCompressor();o.comp.threshold.value=-18;o.comp.ratio.value=3;o.comp.connect(o.out);
  o.dry=ctx.createGain();o.dry.gain.value=.9;o.dry.connect(o.comp);
  o.rev=ctx.createConvolver();o.rev.buffer=ir(ctx,3.6,2.4);o.rvIn=ctx.createGain();o.rvIn.connect(o.rev);o.rvG=ctx.createGain();o.rvG.gain.value=.6;o.rev.connect(o.rvG);o.rvG.connect(o.comp);
  o.dl=ctx.createDelay(2);o.dl.delayTime.value=.4;o.fb=ctx.createGain();o.fb.gain.value=.36;o.dlf=ctx.createBiquadFilter();o.dlf.type='lowpass';o.dlf.frequency.value=2000;o.dlIn=ctx.createGain();o.dlIn.connect(o.dl);o.dl.connect(o.dlf);o.dlf.connect(o.fb);o.fb.connect(o.dl);o.dlf.connect(o.dry);o.dlf.connect(o.rvIn);
  o.nb=noiseBuf(ctx);
  /* 바람: 계속 흐르는 노이즈 */
  var ws=ctx.createBufferSource();ws.buffer=o.nb;ws.loop=true;o.wf=ctx.createBiquadFilter();o.wf.type='bandpass';o.wf.frequency.value=500;o.wf.Q.value=.7;o.wg=ctx.createGain();o.wg.gain.value=0;ws.connect(o.wf);o.wf.connect(o.wg);o.wg.connect(o.dry);o.wg.connect(o.rvIn);ws.start();
  return o}
 function env(g,t,a,h,r,v){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+a+h);g.gain.exponentialRampToValueAtTime(.0001,t+a+h+r)}
 function send(o,node,dry,rv,dl){if(dry){var a=o.ctx.createGain();a.gain.value=dry;node.connect(a);a.connect(o.dry)}if(rv){var b=o.ctx.createGain();b.gain.value=rv;node.connect(b);b.connect(o.rvIn)}if(dl){var c=o.ctx.createGain();c.gain.value=dl;node.connect(c);c.connect(o.dlIn)}}
 function osc(o,type,f,t,end,det){var x=o.ctx.createOscillator();x.type=type;x.frequency.setValueAtTime(f,t);if(det)x.detune.setValueAtTime(det,t);x.start(t);x.stop(end);return x}
 /* 악기들 */
 function pad(o,t,fs,d,v,br){var g=o.ctx.createGain(),lp=o.ctx.createBiquadFilter();lp.type='lowpass';lp.Q.value=.8;var c0=300+br*500;lp.frequency.setValueAtTime(c0,t);lp.frequency.linearRampToValueAtTime(c0*2.2,t+d*.5);lp.frequency.linearRampToValueAtTime(c0,t+d);
  fs.forEach(function(f){[-8,8].forEach(function(dt){osc(o,'sawtooth',f,t,t+d+2.2,dt).connect(lp)})});lp.connect(g);env(g,t,1.6,d-1.6,2,v/fs.length);send(o,g,.45,.9,0)}
 function bass(o,t,f,d,v){var g=o.ctx.createGain();osc(o,'sine',f,t,t+d+1.2).connect(g);var g2=o.ctx.createGain();g2.gain.value=.25;osc(o,'triangle',f*2,t,t+d+1.2).connect(g2);g2.connect(g);env(g,t,.8,d-.8,1,v);send(o,g,1,.15,0)}
 function pluck(o,t,f,v,br){var g=o.ctx.createGain(),lp=o.ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(1200+br*2200,t);lp.frequency.exponentialRampToValueAtTime(400,t+.9);osc(o,'triangle',f,t,t+1.4).connect(lp);var s=o.ctx.createGain();s.gain.value=.35;osc(o,'sine',f*2,t,t+1.4).connect(s);s.connect(lp);lp.connect(g);env(g,t,.006,.04,1.1,v);send(o,g,.7,.35,.45)}
 function bell(o,t,f,v){var g=o.ctx.createGain();[[1,1],[2.76,.32],[5.4,.13],[8.9,.05]].forEach(function(p){var gg=o.ctx.createGain();gg.gain.value=p[1];osc(o,'sine',f*p[0],t,t+4).connect(gg);gg.connect(g)});env(g,t,.004,.02,3.2,v);send(o,g,.5,1,.3)}
 function drum(o,t,v,lo){var g=o.ctx.createGain(),x=o.ctx.createOscillator();x.type='sine';x.frequency.setValueAtTime(lo?70:90,t);x.frequency.exponentialRampToValueAtTime(lo?34:42,t+.35);x.start(t);x.stop(t+.6);x.connect(g);env(g,t,.004,.02,.5,v);
  var n=o.ctx.createBufferSource();n.buffer=o.nb;var nf=o.ctx.createBiquadFilter();nf.type='lowpass';nf.frequency.value=380;var ng=o.ctx.createGain();n.connect(nf);nf.connect(ng);env(ng,t,.002,.01,.18,v*.5);n.start(t,Math.random());n.stop(t+.3);ng.connect(g);send(o,g,1,.25,0)}
 function tom(o,t,v,f){var g=o.ctx.createGain(),x=o.ctx.createOscillator();x.type='sine';x.frequency.setValueAtTime(f,t);x.frequency.exponentialRampToValueAtTime(f*.55,t+.25);x.start(t);x.stop(t+.5);x.connect(g);env(g,t,.003,.01,.35,v);send(o,g,.9,.35,0)}
 function hiss(o,t,v,f,d){var n=o.ctx.createBufferSource();n.buffer=o.nb;var hf=o.ctx.createBiquadFilter();hf.type='bandpass';hf.frequency.value=f;hf.Q.value=1.2;var g=o.ctx.createGain();n.connect(hf);hf.connect(g);env(g,t,.003,.005,d,v);n.start(t,Math.random());n.stop(t+d+.1);send(o,g,.8,.2,0)}
 function choir(o,t,f,d,v){var g=o.ctx.createGain(),mix=o.ctx.createGain();var lfo=o.ctx.createOscillator(),lg=o.ctx.createGain();lfo.frequency.value=5.2;lg.gain.value=f*.006;lfo.connect(lg);lfo.start(t);lfo.stop(t+d+3);
  [-10,0,10].forEach(function(dt){var x=osc(o,'sawtooth',f,t,t+d+3,dt);lg.connect(x.frequency);x.connect(mix)});[[700,6,1],[1150,7,.6],[2600,8,.2]].forEach(function(fm){var bp=o.ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=fm[0];bp.Q.value=fm[1];var fg=o.ctx.createGain();fg.gain.value=fm[2];mix.connect(bp);bp.connect(fg);fg.connect(g)});env(g,t,2.2,d-2.2,2.6,v);send(o,g,.35,1,0)}
 /* 화음: 음계 위 3화음 */
 function chord(sc,deg){return [0,2,4].map(function(k){var i=deg+k,o=Math.floor(i/7);return sc[i%7]+12*o})}
 function hz(root,semi){return root*Math.pow(2,semi/12)}
 function newState(map){var p=MP[map]||MP[0];return{map:map,p:p,sc:SC[p.m],pr:PR[p.m],root:RT[map]||73.4,step:0,bar:0,s:(map*7919+1)%2147483646+1,mel:4,arpI:0}}
 /* 16분음표 한 칸 연주 */
 function stepAt(o,st,t){var p=st.p,spb=60/p.b,sd=spb/4,bar=st.bar,s=st.step,sec=Math.floor(bar/8)%4,inBar=bar%8,ci=st.pr[Math.floor(bar/2)%4],cs=chord(st.sc,ci),R=st.root,r=function(){return rnd(st)};
  var full=sec==2,arp=sec>=1,perc=(sec==1||sec==2)&&p.dr>0;
  if(s==0){
   if(bar%2==0){pad(o,t,cs.map(function(x){return hz(R*4,x)}),spb*8,.10+.04*(sec==2),p.br);bass(o,t,hz(R,cs[0]),spb*8,p.lo?.34:.26)}
   if(p.ch>0&&inBar==0&&(sec==2||sec==3||(sec==0&&bar%16==0)))choir(o,t,hz(R*4,cs[r()<.5?0:2]),spb*16,.05*p.ch);
   /* 바람 세기 변화 */
   try{o.wg.gain.setTargetAtTime(.012*p.wd*(sec==0?1.4:.8),t,2);o.wf.frequency.setTargetAtTime(300+r()*700,t,2.5)}catch(e){}
  }
  /* 아르페지오 */
  if(arp&&p.ar>0){var every=(full&&p.b>=72)?1:2;if(s%every==0&&r()<.88){var pat=[0,1,2,3,2,1],k=pat[st.arpI%pat.length];st.arpI++;var semi=cs[k%3]+12*(k>=3?1:0)+24;pluck(o,t,hz(R*2,semi),.075*p.ar*(full?1:.75),p.br)}}
  /* 북: 심장 박동 */
  if(perc){if(s==0)drum(o,t,.42*p.dr,p.lo);if(s==6&&r()<.85)drum(o,t,.24*p.dr,p.lo);if(full&&s==8)drum(o,t,.3*p.dr,p.lo);
   if(full&&inBar%4==3&&(s==12||s==14))tom(o,t,.22*p.dr,s==12?140:110);if(full&&s%4==2)hiss(o,t,.02*p.dr,7000,.06)}
  if(p.tk&&s%4==0)hiss(o,t,s%8==0?.05:.03,s%8==0?3200:4200,.035);
  /* 종소리 선율 */
  if(p.bl>0&&(sec==0||sec==2)&&(s==0||s==6||s==10||s==12)&&r()<(sec==2?.55:.35)){st.mel+=Math.round((r()-.5)*3);if(st.mel<2)st.mel=3;if(st.mel>9)st.mel=7;var dg=st.mel,oc=Math.floor(dg/7);bell(o,t,hz(R*8,st.sc[dg%7]+12*oc),.06*p.bl)}
  st.step++;if(st.step>=16){st.step=0;st.bar++}return sd}
 var F=window.FMUS={MP:MP,mk:mk,newState:newState,stepAt:stepAt,o:null,st:null,next:0,on:false};
 /* 실시간 재생 */
 function tick(){var c=(typeof AU!='undefined'&&AU)?AU.ctx:null;if(!c||c.state!='running')return;var want=AU.on&&typeof mScene=='function'&&mScene()=='dun';
  if(!F.o){F.o=mk(c);F.o.out.connect(AU.music)}
  var g=F.o.out.gain,now=c.currentTime;
  if(want){if(!F.on||!F.st||F.st.map!==P.map){F.st=newState(P.map);F.next=now+.15;g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(1,now+2.5);F.on=true}
   while(F.next<now+.3)F.next+=stepAt(F.o,F.st,F.next)}
  else if(F.on){g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(0,now+1.5);F.on=false}}
 setInterval(tick,50);
 /* 미리듣기 렌더 (테스트용) */
 F.render=function(map,secs){var sr=44100,ctx=new OfflineAudioContext(2,sr*secs,sr),o=mk(ctx);o.out.gain.value=1;o.out.connect(ctx.destination);var st=newState(map),t=.1;while(t<secs-4)t+=stepAt(o,st,t);return ctx.startRendering()};
})();
