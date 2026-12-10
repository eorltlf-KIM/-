/* ===== 사운드 (WebAudio 합성) ===== */
const AU={ctx:null,on:true,sv:.7,mv:.5,last:{}};
try{const q=JSON.parse(localStorage.getItem('arpg_snd')||'null');if(q){AU.on=q.on!==false;if(typeof q.sv=='number')AU.sv=q.sv;if(typeof q.mv=='number')AU.mv=q.mv}}catch(e){}
function auSave(){try{localStorage.setItem('arpg_snd',JSON.stringify({on:AU.on,sv:AU.sv,mv:AU.mv}))}catch(e){}}
function auVol(){if(!AU.ctx)return;AU.master.gain.setTargetAtTime(AU.on?1:0,AU.ctx.currentTime,.05);AU.sfx.gain.value=AU.sv*.9;AU.music.gain.value=AU.mv*.55}
function auInit(){if(AU.ctx){if(AU.ctx.state=='suspended')AU.ctx.resume();return}try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=AU.ctx=new C();AU.master=c.createGain();AU.sfx=c.createGain();AU.music=c.createGain();AU.an=c.createAnalyser();AU.an.fftSize=1024;AU.sfx.connect(AU.master);AU.music.connect(AU.master);AU.master.connect(AU.an);AU.an.connect(c.destination);const b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.nb=b;auVol();if(c.state=='suspended')c.resume();mLoop()}catch(e){}}
addEventListener('pointerdown',auInit,true);addEventListener('keydown',auInit,true);
function tn(f,d,type,v,o){o=o||{};if(!AU.ctx||!AU.on)return;const c=AU.ctx,t=c.currentTime+(o.at||0),g=c.createGain(),os=c.createOscillator();os.type=type||'sine';os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+(o.a||.008));g.gain.exponentialRampToValueAtTime(.0001,t+d);os.connect(g);g.connect(o.dest||AU.sfx);os.start(t);os.stop(t+d+.05)}
function ns(d,v,o){o=o||{};if(!AU.ctx||!AU.on)return;const c=AU.ctx,t=c.currentTime+(o.at||0),g=c.createGain(),s0=c.createBufferSource(),fl=c.createBiquadFilter();s0.buffer=AU.nb;fl.type=o.ft||'bandpass';fl.Q.value=o.q||1;fl.frequency.setValueAtTime(o.f0||1000,t);if(o.f1)fl.frequency.exponentialRampToValueAtTime(o.f1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+(o.a||.006));g.gain.exponentialRampToValueAtTime(.0001,t+d);s0.connect(fl);fl.connect(g);g.connect(o.dest||AU.sfx);s0.start(t,Math.random()*.5);s0.stop(t+d+.05)}
const arp=(ns_,type,v,gap,d)=>ns_.forEach((f,i)=>tn(f,d||.35,type,v,{at:i*gap}));
const MINI={hit:45,swing:70,die:55,coin:70,pick:60,boom:90,hurt:140,err:160,ui:40};
const SFXD={
 fhit:()=>{tn(900+Math.random()*120,.12,'square',.05);tn(180,.08,'sine',.12);ns(.06,.12,{f0:3000,ft:'highpass'})},
 fok:()=>{tn(1320,.5,'triangle',.1);tn(1760,.6,'sine',.06,{at:.08})},
 fbig:()=>{tn(1320,.5,'triangle',.1);tn(1760,.6,'sine',.06,{at:.08});tn(990,.8,'sine',.06,{at:.2});tn(1480,1,'sine',.05,{at:.35})},
 ffail:()=>{tn(110,.35,'sawtooth',.06);tn(80,.4,'sine',.12)},
 frf:()=>{tn(600+Math.random()*300,.04,'square',.03)},
 frfend:()=>{tn(1040,.3,'triangle',.08)},
 swing:()=>{ns(.12,.45,{f0:2400,f1:500,q:1.5});tn(340,.09,'triangle',.12,{to:150})},
 hit:()=>{tn(200,.09,'square',.13,{to:70});ns(.07,.22,{f0:1600,ft:'highpass'})},
 die:()=>{tn(260,.22,'sawtooth',.08,{to:55});ns(.2,.1,{f0:900,f1:150,ft:'lowpass'})},
 hurt:()=>{tn(150,.16,'square',.1,{to:70});ns(.1,.08,{f0:600,ft:'lowpass'})},
 sk_m1:()=>{ns(.3,.2,{f0:500,f1:3000,q:1.5});tn(280,.28,'triangle',.08,{to:900})},
 sk_m2:()=>{ns(.5,.12,{f0:6000,f1:2500,ft:'highpass'});[1760,2349,2637,3136].forEach((f,i)=>tn(f,.25,'sine',.05,{at:i*.07}))},
 sk_m3:()=>{tn(180,.22,'sine',.14,{to:1400});tn(1400,.18,'sine',.08,{to:200,at:.18});ns(.25,.08,{f0:3000,f1:500})},
 sk_m5:()=>{tn(1000,.55,'sine',.07,{to:180});ns(.5,.06,{f0:2500,f1:300});SFXD.boom2(.55)},
 boom2:(at)=>{ns(.55,.28,{f0:700,f1:60,ft:'lowpass',at});tn(75,.5,'sine',.3,{to:35,at})},
 boom:()=>{ns(.3,.16,{f0:900,f1:90,ft:'lowpass'});tn(90,.28,'sine',.18,{to:40})},
 coin:()=>{tn(1318,.08,'square',.08);tn(1760,.14,'square',.08,{at:.06})},
 pick:()=>{tn(620,.09,'triangle',.08,{to:940})},
 legend:()=>{arp([523,659,784,1047,1319],'triangle',.07,.09,.5);tn(130,.7,'sine',.1,{to:90})},
 mythic:()=>{arp([392,523,659,784,1047,1319,1568],'triangle',.09,.085,.7);tn(65,1.2,'sine',.18,{to:40});ns(.9,.14,{f0:300,f1:2500,at:.05});tn(2093,.9,'sine',.05,{at:.5})},
 level:()=>{arp([440,554,659,880,1109],'sine',.14,.08,.5);ns(.5,.06,{f0:2000,f1:5000,ft:'highpass',at:.2})},
 boss:()=>{tn(110,.9,'sawtooth',.15,{to:55});arp([220,277,330,440],'square',.06,.12,.6);ns(.8,.14,{f0:600,f1:80,ft:'lowpass'})},
 dead:()=>{tn(330,.9,'sawtooth',.12,{to:60});tn(165,1.1,'sine',.18,{to:40})},
 potion:()=>{for(let i=0;i<4;i++)tn(300+i*90,.1,'sine',.09,{to:560+i*60,at:i*.07})},
 ui:()=>{tn(880,.05,'triangle',.06,{to:1100})},
 err:()=>{tn(200,.12,'square',.05,{to:150})},
 summon:()=>{tn(180,1,'sine',.14,{to:900});tn(270,1,'triangle',.08,{to:1350});ns(1,.08,{f0:400,f1:4000,q:3})},
 summonDone:()=>{arp([784,1047,1319],'sine',.14,.06,.8);ns(.4,.12,{f0:3000,f1:800,ft:'highpass'})},
 recall:()=>{tn(700,1.4,'sine',.08,{to:260});ns(1.3,.06,{f0:2400,f1:300,q:2})},
 portal:()=>{ns(.6,.14,{f0:300,f1:3500,q:2});tn(220,.5,'sine',.1,{to:660})},
 book:()=>{ns(.7,.16,{f0:400,f1:5000,q:2});arp([330,494,659,988],'sawtooth',.06,.07,.5)}};
function sfx(n){if(!AU.ctx||!AU.on||AU.ctx.state!='running')return;const t=performance.now();if(MINI[n]&&t-(AU.last[n]||0)<MINI[n])return;AU.last[n]=t;const F=SFXD[n];if(F)try{F()}catch(e){}}
/* 배경음: 장면별 생성형 */
let mS=0,mSc='';const ROOT=[73.4,87.3,65.4,82.4,61.7,55,51.9,58.3,49,65.4];
const mTn=(f,d,t,v)=>tn(f,d,t,v,{dest:AU.music,a:.25});
function mScene(){if(P.zone=='town')return'town';return mon.some(m=>m.boss&&m.ag&&!m.dead)?'boss':'dun'}
function mLoop(){try{if(AU.ctx&&AU.on&&AU.ctx.state=='running'){const sc=mScene();if(sc!=mSc){mSc=sc;mS=0}
 if(sc=='town'){townMus()}
 else if(sc=='dun'){if(window.FMUS){}else{const r=ROOT[P.map]||73.4;if(mS%16==0){mTn(r,8,'sine',.3);mTn(r*1.5,8,'triangle',.1);mTn(r*1.0595,8,'sine',.1)}if(mS%3==0&&Math.random()<.4)mTn(r*[2,2.38,3,3.56][RI(0,3)],.9,'triangle',.14);if(Math.random()<.12)tn(1500+Math.random()*1200,.18,'sine',.02,{dest:AU.music})}}
 else{bossMus()}
 mS++}}catch(e){}
 setTimeout(mLoop,mSc=='town'?560:mSc=='boss'?(mBI>=3?215:mBI==2?255:300):880)}

/* 보스전 BGM: 보스 체력/분노에 따라 3단계로 고조 */
var mBI=1;
ROOT[10]=46.2;ROOT[11]=41.2;
function bossMus(){
 var b=mon.find(function(m){return m.boss&&m.ag&&!m.dead});
 var f=b?b.hp/b.mh:1,I=(b&&b.rage)||f<.3?3:f<.6?2:1,tomb=P.map==11;
 if(tomb&&I<2)I=2;
 var r=(ROOT[P.map]||73.4),st=mS%16,bar=mS>>4,k=function(n){return Math.pow(2,n/12)},M=AU.music;
 if(mS==0||I>mBI){tn(r,1.4,'sine',.55,{to:r*.5,dest:M});ns(.9,.22,{f0:1400,f1:90,ft:'lowpass',dest:M});if(I>mBI&&mS>0){tn(r*4,.9,'sawtooth',.06,{to:r*2,dest:M});mTn(r*8,1.6,'square',.04)}}
 mBI=I;
 /* 저음 지속음 */
 if(st==0){mTn(r,4.6,'sawtooth',.06);mTn(r*1.5,4.6,'sine',.09)}
 /* 베이스 리프 (프리지안) */
 var BP=[0,0,-1,0,0,-1,1,0,0,0,-1,0,3,-1,1,0],bn=BP[st];
 if(bn>=0)tn(r*2*k(bn),.2,'sawtooth',.075,{dest:M});
 /* 북: 킥/스네어/하이햇 */
 if(st%4==0||(I>=3&&st%2==0&&st%4!=0&&st>8))tn(95,.2,'sine',.5,{to:38,dest:M});
 if(I>=2){if(st==4||st==12)ns(.17,.16,{f0:2000,f1:900,ft:'bandpass',q:.8,dest:M});if(st%2==1||I>=3)ns(.04,.045,{f0:9000,ft:'highpass',dest:M})}
 /* 현악 스탭: 단2도 긴장 코드 */
 if(I>=2&&(st==0||st==10)){[0,1,7,12].forEach(function(n){tn(r*4*k(n),.5,'sawtooth',.03,{dest:M})})}
 /* 리드 선율 (2마디마다 변주) */
 if(I>=3){var LP=bar%2?[12,-1,13,-1,12,-1,10,-1,7,-1,8,-1,7,-1,-1,-1]:[12,-1,-1,15,13,-1,12,-1,10,-1,12,-1,13,-1,15,-1],ln=LP[st];
  if(ln>=0){tn(r*8*k(ln),.24,'square',.04,{dest:M});tn(r*8*k(ln)*1.005,.24,'sawtooth',.02,{dest:M})}}
 else if(I==2&&st%8==6){mTn(r*8*k([0,1,3,1][bar%4]),.5,'triangle',.07)}
}

/* 타격감 강화: 저음 충격 + 변주, 크리티컬 전용음 */
MINI.crit=70;
SFXD.hit=function(){var v=.9+Math.random()*.25;tn(210*v,.09,'square',.11,{to:70});tn(120*v,.16,'sine',.3,{to:42});ns(.07,.2,{f0:1700*v,ft:'highpass'});ns(.1,.1,{f0:500,f1:140,ft:'lowpass'})};
SFXD.crit=function(){tn(95,.28,'sine',.5,{to:32});tn(330,.1,'sawtooth',.1,{to:90});tn(1568,.35,'triangle',.07,{to:2093,at:.02});tn(2349,.3,'sine',.05,{at:.05});ns(.18,.3,{f0:2600,f1:600,ft:'bandpass',q:1.2});ns(.25,.14,{f0:400,f1:90,ft:'lowpass'})};
SFXD.die=function(){var v=.9+Math.random()*.2;tn(260*v,.24,'sawtooth',.09,{to:50});tn(100*v,.3,'sine',.4,{to:30});ns(.22,.13,{f0:900,f1:140,ft:'lowpass'});ns(.08,.12,{f0:3000,ft:'highpass'})};
(function(){var o=txt;if(typeof o!='function')return;txt=function(x,y,v,c,k){if(k&&c=='#ffd23a')sfx('crit');return o.apply(this,arguments)}})();

/* 마을 BGM: Am-F-C-G 진행 + 하프 아르페지오 + 2종 선율 교대 */
function townMus(){
 var CH=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]],BS=[110,87.3,130.8,98],
 M1=[[659,0,523,0,587,659,0,440],[698,0,523,0,440,0,523,587],[659,0,784,0,659,0,523,0],[587,0,494,0,587,659,587,0]],
 M2=[[880,0,784,659,0,523,659,0],[698,0,880,698,0,523,0,0],[784,659,523,0,659,0,784,0],[587,494,587,0,494,440,392,0]],
 ci=(mS>>3)&3,st=mS&7,cy=mS>>5,ch=CH[ci];
 if(st==0){ch.forEach(function(f){mTn(f,4.7,'triangle',.055)});mTn(ch[0]*2,4.7,'sine',.03)}
 if(st==0||st==4)mTn(BS[ci],st?1.6:2.2,'sine',.17);
 if(st%2==0)tn(ch[(st>>1)%3]*2,.9,'triangle',.05,{dest:AU.music,a:.01});
 var m=((cy&1)?M2:M1)[ci][st];
 if(m){tn(m,1.1,'triangle',.095,{dest:AU.music,a:.015});tn(m*2,.6,'sine',.025,{dest:AU.music,a:.01})}
 if(st==6&&ci==3&&Math.random()<.5)tn(1760+Math.random()*400,.5,'sine',.022,{dest:AU.music});
 if(st==7&&Math.random()<.18)tn([1318,1568,1760][RI(0,2)],.9,'sine',.025,{dest:AU.music})
}

/* 골드 소리 묶음 재생: 연속 획득은 합쳐서, 금액이 클수록 풍성하게 */
SFXD.coin=function(){};
SFXD.coin0=function(){tn(1568,.07,'triangle',.045);tn(2093,.1,'triangle',.035,{at:.04})};
SFXD.coin1=function(){[1318,1568,2093].forEach(function(f,i){tn(f,.16,'triangle',.05,{at:i*.055})})};
SFXD.coin2=function(){[1046,1318,1568,2093,2637].forEach(function(f,i){tn(f,.28,'triangle',.055,{at:i*.05})});ns(.35,.05,{f0:7000,f1:9000,ft:'highpass',at:.15});tn(2637,.6,'sine',.03,{at:.25})};
(function(){var cg=P.gold,acc=0,cnt=0,t0=0,t1=0,ema=0,idle=1;
setInterval(function(){var now=performance.now(),g=P.gold-cg;cg=P.gold;
 if(g>0){if(idle){sfx('coin0');idle=0;t0=now;acc=0;cnt=0}acc+=g;cnt++;t1=now;ema=ema?ema*.85+g*.15:g}
 if(!idle&&now-t1>260){var r=ema>0?acc/ema:1;if(cnt>=2||r>=3){sfx(r>=10||cnt>=8?'coin2':'coin1')}idle=1;acc=0;cnt=0}
},90)})();

function sndPanel(){$('sndp').classList.toggle('on');$('gfx').checked=GFX;if($('gnd'))$('gnd').checked=!!window.GND_ON;$('sv').value=AU.sv*100;$('mv').value=AU.mv*100;$('son').checked=AU.on}
function sndSet(){AU.sv=$('sv').value/100;AU.mv=$('mv').value/100;AU.on=$('son').checked;$('snd').textContent=AU.on?'🔊':'🔇';$('snd').classList.toggle('off',!AU.on);auVol();auSave();sfx('ui')}
$('snd').textContent=AU.on?'🔊':'🔇';$('snd').classList.toggle('off',!AU.on);
/* 효과음 연결 */
(function(){
const w=(n,fn)=>{const o=window[n];window[n]=function(){return fn(o,this,arguments)}};
w('dmg',(o,t,a)=>{sfx('hit');return o.apply(t,a)});
w('hurt',(o,t,a)=>{const b=P.hp;const r=o.apply(t,a);if(P.hp<b)sfx('hurt');return r});
w('die',(o,t,a)=>{const b=P.dead;const r=o.apply(t,a);if(!b&&P.dead)sfx('dead');return r});
w('useSkill',(o,t,a)=>{const i=a[0],b=P.cd[i],r=o.apply(t,a);if(P.cd[i]>b){const n=SN(i);sfx('sk_'+n.id)}return r});
w('kill',(o,t,a)=>{const n=loot.length,lv=P.lvl,m=a[0];const r=o.apply(t,a);sfx(m.boss?'boss':'die');for(let i=n;i<loot.length;i++){const l=loot[i];if(l.k=='i'&&l.it.rar==3){sfx('legend');break}}return r});
w('levelBlast',(o,t,a)=>{sfx('level');return o.apply(t,a)});
w('explode',(o,t,a)=>{sfx('boom');return o.apply(t,a)});
w('mythicDrop',(o,t,a)=>{sfx('mythic');return o.apply(t,a)});
w('pickup',(o,t,a)=>{const n=P.inv.length,l=a[0],r=o.apply(t,a);if(P.inv.length>n)sfx(l.it.rar>=4?'mythic':l.it.rar==3?'legend':'pick');return r});
w('drinkPot',(o,t,a)=>{const b=P.pots;const r=o.apply(t,a);if(P.pots<b)sfx('potion');return r});
w('tog',(o,t,a)=>{sfx('ui');return o.apply(t,a)});
w('goTown',(o,t,a)=>{sfx('portal');return o.apply(t,a)});
w('goField',(o,t,a)=>{sfx('portal');return o.apply(t,a)});
w('castSummon',(o,t,a)=>{const b=SM.t;const r=o.apply(t,a);if(SM.t>=0&&b<0)sfx('summon');return r});
w('summonDone',(o,t,a)=>{sfx('summonDone');return o.apply(t,a)});
w('recall',(o,t,a)=>{const b=P.rc;const r=o.apply(t,a);if(P.rc>0&&b<=0)sfx('recall');return r});
w('useBook',(o,t,a)=>{const b=P.bcd;const r=o.apply(t,a);if(P.bcd>b)sfx('book');return r});
const tb=toast;window.toast=function(s,c){if(c=='#f66'||c=='#fc6')sfx('err');return tb.apply(this,arguments)};
let lg=P.gold,lp=P.pots,ls=shN();setInterval(()=>{if(P.gold>lg)sfx('coin');lg=P.gold;if(P.pots>lp||shN()>ls)sfx('pick');lp=P.pots;ls=shN()},120)})();

