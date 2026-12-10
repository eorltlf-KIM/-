/* ===== 로그인 + 클라우드 저장 (Firebase) ===== */
function lgScene(cv,host){var c=cv.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1);
 function rs(){cv.width=innerWidth*dpr;cv.height=innerHeight*dpr}rs();addEventListener('resize',rs);
 function G(x,y,r,rgb,a){var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
 function fr(ms){if(host.classList.contains('hid'))return;var t=ms/1000,W=cv.width,H=cv.height,k=H/540;
  var sk=c.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#05070f');sk.addColorStop(.6,'#120c10');sk.addColorStop(1,'#1a120c');c.fillStyle=sk;c.fillRect(0,0,W,H);
  var n=Math.round(90*W/(960*k));for(var i=0;i<n;i++){var x=(i*97*k)%W,y=(i*53)%300*k;c.fillStyle='rgba(220,220,255,'+(.25+.25*Math.sin(t*1.5+i))+')';c.fillRect(x,y,1.4*k,1.4*k)}
  c.fillStyle='#0a0808';c.beginPath();c.moveTo(0,330*k);for(var x2=0;x2<=W+60*k;x2+=60*k)c.lineTo(x2,(320-Math.abs(Math.sin(x2/k*.013))*50)*k);c.lineTo(W,H);c.lineTo(0,H);c.fill();
  var fx=W>900*dpr?W*.7:W*.5,fy=430*k;G(fx,fy-20*k,300*k,'255,130,40',.32);c.fillStyle='#2a1a10';c.beginPath();c.ellipse(fx,fy+40*k,320*k,60*k,0,0,7);c.fill();
  c.save();c.translate(fx,fy);c.scale(k,k);c.fillStyle='#3a2a1a';c.fillRect(-26,-4,52,10);var f=Math.sin(t*8)*.1;c.fillStyle='#ff7a2a';c.beginPath();c.moveTo(-24,0);c.quadraticCurveTo(-8,-70-f*30,0,-80);c.quadraticCurveTo(10,-60+f*30,24,0);c.fill();c.fillStyle='#ffd06a';c.beginPath();c.moveTo(-12,0);c.quadraticCurveTo(0,-44-f*20,12,0);c.fill();
  [[-170,10,1],[160,16,1.1],[-90,56,.9],[90,60,.95]].forEach(function(p){c.fillStyle='#070505';c.save();c.translate(p[0],p[1]);c.scale(p[2],p[2]);c.beginPath();c.moveTo(-18,0);c.lineTo(-12,-46);c.quadraticCurveTo(0,-78,12,-46);c.lineTo(18,0);c.fill();c.restore();c.fillStyle='rgba(255,150,60,.5)';c.fillRect(p[0]+(p[0]<0?8:-12),p[1]-50*p[2],4,26*p[2])});
  for(var q2=0;q2<18;q2++){var q=(t*.3+q2/18)%1;c.fillStyle='rgba(255,'+(140+q2*5)+',50,'+(.9*(1-q))+')';c.beginPath();c.arc(Math.sin(q2*1.9+t)*40+q*30*Math.sin(q2),-60-q*380,1.8*(1-q*.4),0,7);c.fill()}c.restore();
  requestAnimationFrame(fr)}requestAnimationFrame(fr)}
/* ===== 로그인 배경 v2 ===== */
function lgScene2(cv,host,V){var c=cv.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1);V=V||'A';
 function rs(){cv.width=innerWidth*dpr;cv.height=innerHeight*dpr}rs();addEventListener('resize',rs);
 function G(x,y,r,rgb,a){var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
 function hash(n){var x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)}
 var STARS=[];for(var i=0;i<160;i++)STARS.push([hash(i),hash(i+.3)*.55,hash(i+.7)*1.4+.4,hash(i+.9)*6]);
 var EMB=[];for(var i=0;i<70;i++)EMB.push([hash(i*3.1),hash(i*7.7),hash(i*1.9)]);
 var ASH=[];for(var i=0;i<90;i++)ASH.push([hash(i*5.3),hash(i*2.1),hash(i*9.4)]);
 var mx=0,my=0,tmx=0,tmy=0;addEventListener('mousemove',function(e){tmx=e.clientX/innerWidth-.5;tmy=e.clientY/innerHeight-.5});
 function ridge(seed,y0,amp,col,par,W,H,k){c.fillStyle=col;c.beginPath();c.moveTo(-60*k,H);for(var x=-60*k;x<=W+60*k;x+=14*k){var u=(x/k+par)*.004;var h=Math.sin(u*1.3+seed)*.5+Math.sin(u*3.1+seed*2)*.28+Math.sin(u*7.3+seed*3)*.12;c.lineTo(x,(y0-Math.abs(h)*amp)*k)}c.lineTo(W+60*k,H);c.fill()}
 function fog(y,a,sp,t,W,k,rgb){for(var i=0;i<5;i++){var x=((i*0.27+t*sp)%1.4-.2)*W;var g=c.createRadialGradient(x,y*k,0,x,y*k,260*k);g.addColorStop(0,'rgba('+(rgb||'120,110,130')+','+a+')');g.addColorStop(1,'rgba('+(rgb||'120,110,130')+',0)');c.fillStyle=g;c.fillRect(x-300*k,(y-120)*k,600*k,240*k)}}
 function hooded(x,y,s,cl,flick){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=cl;c.beginPath();c.moveTo(-18,0);c.quadraticCurveTo(-16,-30,-11,-46);c.quadraticCurveTo(0,-80,11,-46);c.quadraticCurveTo(16,-30,18,0);c.fill();if(flick){c.fillStyle='rgba(255,150,60,'+(.35*flick)+')';c.beginPath();c.moveTo(-11,-46);c.quadraticCurveTo(-15,-28,-17,-2);c.lineTo(-14,-2);c.quadraticCurveTo(-12,-28,-9,-44);c.fill()}c.restore()}
 function fr(ms){if(host.classList.contains('hid'))return;var t=ms/1000,W=cv.width,H=cv.height,k=H/540;mx+=(tmx-mx)*.04;my+=(tmy-my)*.04;c.setTransform(1,0,0,1,0,0);var zp=window.__lgz?Math.min(1,(performance.now()-window.__lgz)/1800):0;if(zp>0&&V=='C'){var ze=zp*zp*(3-2*zp),hx0=W*.66-mx*90*k,hy0=380*k,zs=1+ze*1.6;c.translate(hx0,hy0);c.scale(zs,zs);c.translate(-hx0,-hy0)}
  var fl=.85+.15*Math.sin(t*9)+.08*Math.sin(t*23);
  if(V=='A'||V=='C'){
   var sk=c.createLinearGradient(0,0,0,H);sk.addColorStop(0,'#04050c');sk.addColorStop(.55,V=='C'?'#1a0c10':'#110b14');sk.addColorStop(1,V=='C'?'#2a120a':'#1a110b');c.fillStyle=sk;c.fillRect(0,0,W,H);
   STARS.forEach(function(s){var a=.25+.35*(.5+.5*Math.sin(t*1.3+s[3]));c.fillStyle='rgba(225,225,255,'+a+')';c.fillRect(s[0]*W-mx*8*k,s[1]*H,s[2]*k,s[2]*k)});
   var sh=(t%9)/9;if(sh<.08){var p=sh/.08,sx0=W*(.2+.5*hash(Math.floor(t/9))),sy0=H*.08;c.strokeStyle='rgba(255,255,255,'+(1-p)*.8+')';c.lineWidth=1.4*k;c.beginPath();c.moveTo(sx0+p*220*k,sy0+p*80*k);c.lineTo(sx0+p*220*k-50*k,sy0+p*80*k-18*k);c.stroke()}
   var MX=W*(V=='C'?.86:.78)-mx*14*k,MY=H*.2;G(MX,MY,140*k,'200,210,255',.12);c.fillStyle='#d8dcef';c.beginPath();c.arc(MX,MY,26*k,0,7);c.fill();c.fillStyle='rgba(10,8,16,.18)';c.beginPath();c.arc(MX+8*k,MY-4*k,22*k,0,7);c.fill();
   for(var i=0;i<3;i++){var cx=((t*.012+i*.37)%1.3-.15)*W;c.fillStyle='rgba(20,16,26,.55)';c.beginPath();c.ellipse(cx,MY+(i-1)*24*k,160*k,14*k,0,0,7);c.fill()}
   ridge(1.2,300,90,'#120d16',t*6+mx*40,W,H,k);fog(300,.06,.006,t,W,k);ridge(2.7,350,70,'#0c080d',t*12+mx*80,W,H,k);
   if(V=='C'){/* 멀리 불타는 성 */var cx2=W*.62-mx*60*k,cy2=318*k;G(cx2,cy2,170*k,'255,90,30',.28*fl);c.fillStyle='#0a0607';[[-40,-60,14],[-18,-90,16],[6,-70,12],[26,-110,18],[52,-56,12]].forEach(function(q){c.fillRect(cx2+q[0]*k,cy2+q[1]*k,q[2]*k,-q[1]*k);c.beginPath();c.moveTo(cx2+q[0]*k-3*k,cy2+q[1]*k);c.lineTo(cx2+(q[0]+q[2]/2)*k,cy2+(q[1]-22)*k);c.lineTo(cx2+(q[0]+q[2]+3)*k,cy2+q[1]*k);c.fill()});
    for(var i=0;i<6;i++){var u=(t*.06+i/6)%1;c.fillStyle='rgba(40,30,30,'+(.35*(1-u))+')';c.beginPath();c.arc(cx2+(i-3)*12*k+u*60*k,cy2-110*k-u*160*k,(18+u*50)*k,0,7);c.fill()}}
   fog(380,.07,.01,t+3,W,k);
   c.fillStyle='#070506';c.beginPath();c.moveTo(0,H);c.lineTo(0,420*k);c.quadraticCurveTo(W*.3,395*k,W*.55,410*k);c.quadraticCurveTo(W*.8,425*k,W,400*k);c.lineTo(W,H);c.fill();
   if(V=='A'){var fx=W>900*dpr?W*.7:W*.5,fy=440*k;fx-=mx*30*k;
    G(fx,fy-30*k,340*k*fl,'255,120,40',.3);
    for(var i=0;i<8;i++){var u=(t*.08+i/8)%1;c.fillStyle='rgba(60,50,55,'+(.22*(1-u))+')';c.beginPath();c.arc(fx+Math.sin(t*.7+i)*14*k+u*40*k,fy-70*k-u*260*k,(10+u*42)*k,0,7);c.fill()}
    [[-150,8,1,1],[150,14,1.08,-1],[-86,48,.92,1],[92,52,.96,-1]].forEach(function(p){hooded(fx+p[0]*k,fy+p[1]*k,p[2]*k,'#060405',fl)});
    c.save();c.translate(fx,fy);c.scale(k,k);c.fillStyle='#2a1a10';c.fillRect(-28,-3,56,8);var f=Math.sin(t*8)*.1;
    [[1,'#c2410c',30,84],[.8,'#ff7a2a',24,70],[.55,'#ffd06a',13,44]].forEach(function(L,j){c.fillStyle=L[1];c.beginPath();c.moveTo(-L[2],0);c.bezierCurveTo(-L[2]*.6,-L[3]*.5,-6+Math.sin(t*7+j)*4,-L[3]*.8,Math.sin(t*5+j)*5,-L[3]*fl);c.bezierCurveTo(6+Math.sin(t*6+j)*4,-L[3]*.7,L[2]*.6,-L[3]*.4,L[2],0);c.fill()});
    EMB.forEach(function(e,i){var q=(t*(.18+e[2]*.2)+e[0])%1;var x=Math.sin(q*6+i)*30*(1+q)+ (e[1]-.5)*40+q*50*Math.sin(t*.3);c.fillStyle='rgba(255,'+(150+e[2]*80|0)+',60,'+(1-q)+')';c.beginPath();c.arc(x,-50-q*420,1.6*(1-q*.5),0,7);c.fill()});c.restore()}
   if(V=='C'){/* 절벽 위 사냥꾼 */var hx=W*.66-mx*90*k,hy=430*k,wd=Math.sin(t*1.6)*4;c.save();c.translate(hx,hy);c.scale(1.5*k,1.5*k);c.fillStyle='#050304';
    c.beginPath();c.moveTo(-10,0);c.quadraticCurveTo(-12,-28,-8,-46);c.quadraticCurveTo(0,-66,8,-46);c.quadraticCurveTo(10,-30,9,-8);c.quadraticCurveTo(18+wd,-14,30+wd*1.6,-6);c.quadraticCurveTo(18+wd,-2,10,0);c.fill();
    c.strokeStyle='#050304';c.lineWidth=2.2;c.beginPath();c.moveTo(-12,4);c.lineTo(-17,-58);c.stroke();var gl=.6+.4*Math.sin(t*2.4);G(-17,-60,16,'120,190,255',.5*gl);c.fillStyle='rgba(200,235,255,'+gl+')';c.beginPath();c.arc(-17,-60,2.2,0,7);c.fill();
    c.fillStyle='rgba(150,220,255,'+(.7+.3*Math.sin(t*1.3))+')';c.fillRect(-2,-50,1.6,1.2);c.fillRect(2.4,-50,1.6,1.2);c.restore();
    ASH.forEach(function(a){var q=(t*(.04+a[2]*.05)+a[1])%1;var x=(a[0]*W+q*120*k-mx*20*k)%W,y=q*H;c.fillStyle='rgba(255,'+(120+a[2]*90|0)+',70,'+(.55*Math.sin(q*3.14))+')';c.fillRect(x,y,1.8*k,1.8*k)})}
  }
  if(V=='B'){/* 지하성당 차원문 */
   c.fillStyle='#07050a';c.fillRect(0,0,W,H);var px=W>900*dpr?W*.68:W*.5,py=H*.5;px-=mx*20*k;
   for(var i=0;i<9;i++){var x=W*(i/8),d0=Math.abs(i-4)/4;c.fillStyle='rgba(28,20,30,'+(.9-d0*.4)+')';c.fillRect(x-30*k,0,60*k*(1-d0*.5),H)}
   G(px,py,320*k,'140,60,220',.22+.05*Math.sin(t*1.2));
   c.save();c.translate(px,py);c.scale(k,k);c.save();c.beginPath();c.moveTo(-96,190);c.lineTo(-96,-82);c.quadraticCurveTo(0,-196,96,-82);c.lineTo(96,190);c.closePath();c.clip();var ig=c.createRadialGradient(0,0,0,0,0,200);ig.addColorStop(0,'rgba(230,200,255,.55)');ig.addColorStop(.35,'rgba(120,50,200,.45)');ig.addColorStop(1,'rgba(20,8,40,.9)');c.fillStyle=ig;c.fillRect(-100,-200,200,400);for(var r=0;r<5;r++){c.save();c.rotate(t*(.25+r*.08)*(r%2?-1:1));c.strokeStyle='rgba('+(160+r*15)+','+(80+r*20)+',255,'+(.5-r*.07)+')';c.lineWidth=5-r*.7;c.beginPath();for(var a=0;a<12.56;a+=.08){var rr=10+a*8+r*5;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr*1.3)}c.stroke();c.restore()}c.restore();
   c.fillStyle='#0c0810';c.beginPath();c.moveTo(-120,190);c.lineTo(-120,-90);c.quadraticCurveTo(0,-230,120,-90);c.lineTo(120,190);c.lineTo(96,190);c.lineTo(96,-82);c.quadraticCurveTo(0,-196,-96,-82);c.lineTo(-96,190);c.fill();
   c.font='bold 16px serif';c.fillStyle='rgba(200,140,255,'+(.4+.3*Math.sin(t*2))+')';for(var i=0;i<9;i++){var a=-2.6+i*.65;c.fillText('ᛟᛉᛊᛏᛞᛜᛗᚻᛝ'[i],Math.cos(a)*108-5,Math.sin(a)*130-30)}c.restore();
   EMB.forEach(function(e,i){var q=(t*(.1+e[2]*.12)+e[0])%1;var a=e[1]*6.28+t*.2,rr=(1-q)*280*k;c.fillStyle='rgba(200,150,255,'+q*.8+')';c.fillRect(px+Math.cos(a)*rr,py+Math.sin(a)*rr*1.2,1.8*k,1.8*k)});
   fog(470,.08,.008,t,W,k,'90,60,120');
   c.fillStyle='#030204';c.fillRect(0,H-40*k,W,40*k)}
  c.setTransform(1,0,0,1,0,0);var vg=c.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.9);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=vg;c.fillRect(0,0,W,H);
  requestAnimationFrame(fr)}requestAnimationFrame(fr)}

var FB_CONFIG={apiKey:"AIzaSyAIAG_yjEdqU4eqeaN6zqhFyND0M4aoKqc",authDomain:"dark-hunter-93aaa.firebaseapp.com",projectId:"dark-hunter-93aaa",storageBucket:"dark-hunter-93aaa.firebasestorage.app",messagingSenderId:"498044062268",appId:"1:498044062268:web:4ace40c68f0c3e2e175139"};
var FB_DOMAIN='darkhunter.game';
(function(){
 var css=document.createElement('style');
 css.textContent='#lg{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;background:#05070f;font-family:Georgia,serif;color:#e8d9b8}#lgbg{position:absolute;inset:0;width:100%;height:100%;display:block}#lg .bx{position:relative}@media(min-width:900px){#lg{justify-content:flex-start;padding-left:max(7vw,40px)}}'
 +'#lg.hid{display:none}#lg .bx{width:min(340px,90vw);background:#1d1614f2;border:1.5px solid #6a4a22;border-radius:10px;padding:26px 24px 20px;box-shadow:0 10px 40px #000c;text-align:center}'
 +'#lg h1{margin:0 0 2px;font-size:28px;color:#ffd94a;letter-spacing:2px;font-weight:normal;text-shadow:0 0 18px #ff8a2a66}#lg .sub{font-size:12px;color:#9a8a6a;margin-bottom:20px}'
 +'#lg label{display:block;text-align:left;font-size:12px;color:#c9a13a;margin:10px 0 4px}#lg input{width:100%;box-sizing:border-box;height:40px;border-radius:6px;border:1px solid #4a3418;background:#0f0b09;color:#f4e4b8;padding:0 12px;font:15px Georgia,serif;outline:none}'
 +'#lg input:focus{border-color:#c9a13a;box-shadow:0 0 0 2px #c9a13a33}#lg .row{display:flex;gap:8px;margin-top:18px}#lg button{flex:1;height:42px;border-radius:6px;border:1px solid #8a6a2a;font:15px Georgia,serif;cursor:pointer}'
 +'#lg .pri{background:linear-gradient(#5a3a14,#3a2410);color:#ffd94a}#lg .pri:hover{background:linear-gradient(#6a4618,#46300f)}#lg .sec{background:#14100e;color:#c9a13a}#lg .sec:hover{background:#221a14}'
 +'#lg .msg{min-height:18px;margin-top:12px;font-size:13px;color:#ff8a7a}#lg .msg.ok{color:#8fe39a}#lg .gst{margin-top:10px;font-size:12px;color:#8a7a5a;cursor:pointer;text-decoration:underline;background:none;border:0;height:auto}'
 +'#lg .ft{margin-top:14px;font-size:11px;color:#6a5a4a}#lgo{position:fixed;right:182px;top:14px;z-index:30;font:12px Georgia,serif;color:#b89a6a;background:#000a;border:1px solid #4a3418;border-radius:5px;padding:4px 9px;cursor:pointer}#lgo:hover{color:#ffd94a}';
 document.head.appendChild(css);
 var w=document.createElement('div');w.id='lg';
 w.innerHTML='<form class="bx" autocomplete="on"><h1>어둠의 사냥꾼</h1><div class="sub">어둠이 깊어질수록, 이 불은 사냥꾼을 기다린다</div>'
 +'<label for="lgid">아이디</label><input id="lgid" name="username" autocomplete="username" maxlength="64" placeholder="영문·숫자 4~16자 (또는 복구 이메일)">'
 +'<label for="lgpw">비밀번호</label><input id="lgpw" name="password" type="password" autocomplete="current-password" maxlength="64" placeholder="6자 이상">'
 +'<div class="row"><button type="submit" class="pri" id="lgin">로그인</button><button type="button" class="sec" id="lgup">회원가입</button></div>'
 +'<div class="msg" id="lgm"></div><button type="button" class="gst" id="lgf" style="display:block;margin:8px auto 0;color:#c9a13a">비밀번호를 잊으셨나요?</button><button type="button" class="gst" id="lgg">로그인 없이 이 PC에서만 플레이</button><div class="ft">아이디와 비밀번호는 Firebase 인증으로 안전하게 처리됩니다</div></form>';
 document.body.appendChild(w);
 setTimeout(function(){var pb=document.getElementById('preb');if(pb){pb.style.transition='opacity .25s';pb.style.opacity='0';setTimeout(function(){pb.remove()},300)}},30);
 if(sessionStorage.getItem('dh_intro')){var cv0=document.createElement('div');cv0.id='dhin';cv0.style.cssText='position:fixed;inset:0;background:#000;z-index:250;pointer-events:none;transition:opacity 1.3s ease';document.body.appendChild(cv0);setTimeout(function(){var e=document.getElementById('dhin');if(e&&sessionStorage.getItem('dh_intro')){e.remove();sessionStorage.removeItem('dh_intro')}},8000)}
 var bg=document.createElement('canvas');bg.id='lgbg';w.insertBefore(bg,w.firstChild);lgScene2(bg,w,'C');
 var $m=function(t,ok){var e=document.getElementById('lgm');e.textContent=t||'';e.className='msg'+(ok?' ok':'')};
 var busy=0;function setBusy(b){busy=b;['lgin','lgup','lgg','lgf'].forEach(function(i){document.getElementById(i).disabled=b})}
 var ERR={'auth/invalid-credential':'아이디 또는 비밀번호가 맞지 않습니다','auth/wrong-password':'아이디 또는 비밀번호가 맞지 않습니다','auth/user-not-found':'없는 아이디입니다','auth/email-already-in-use':'이미 사용 중인 아이디입니다','auth/weak-password':'비밀번호는 6자 이상이어야 합니다','auth/too-many-requests':'시도가 너무 많습니다. 잠시 후 다시 해주세요','auth/invalid-email':'이메일 형식이 올바르지 않습니다','auth/requires-recent-login':'보안을 위해 다시 로그인한 뒤 시도해 주세요','auth/missing-email':'이메일을 입력해 주세요','auth/network-request-failed':'서버에 연결할 수 없습니다. 인터넷 연결을 확인해 주세요'};
 function emsg(e){return ERR[e&&e.code]||('오류가 발생했습니다 ('+((e&&e.code)||e)+')')}
 function idOk(id){return /^[A-Za-z0-9]{4,16}$/.test(id)}
 var noSaveWas=false;try{noSaveWas=noSave}catch(e){}
 /* 로그인 화면이 떠 있는 동안 게임 조작·저장을 막음 */
 function block(on){try{noSave=on?true:noSaveWas}catch(e){}}
 function hide(){w.classList.add('hid');block(false);addLogout()}
 function guest(){sessionStorage.setItem('dh_mode','guest');hide()}
 document.getElementById('lgg').onclick=function(){guest()};
 if(sessionStorage.getItem('dh_mode')=='guest'){w.classList.add('hid');addLogout();return}
 block(true);
 if(!FB_CONFIG){$m('서버 설정 전입니다. 지금은 로그인 없이 플레이만 가능합니다');document.getElementById('lgin').disabled=true;document.getElementById('lgup').disabled=true;return}
 var V='10.12.2',B='https://www.gstatic.com/firebasejs/'+V+'/';
 function load(src){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src;s.onload=res;s.onerror=function(){rej(new Error('load'))};document.head.appendChild(s)})}
 $m('서버에 연결 중...',1);setBusy(1);
 load(B+'firebase-app-compat.js').then(function(){return Promise.all([load(B+'firebase-auth-compat.js'),load(B+'firebase-firestore-compat.js')])}).then(start).catch(function(){setBusy(0);$m('서버에 연결할 수 없습니다. 로그인 없이 플레이할 수 있습니다')});
 var auth,db,uid=null,pushT=0,lastPush=0;
 function ref(u){return db.collection('saves').doc(u)}
 function idsGet(id){return db.collection('ids').doc(id.toLowerCase()).get().then(function(sn){return sn.exists?sn.data():null}).catch(function(){return null})}
 function mask(e){var a=e.split('@');return a[0].slice(0,2)+'***@'+(a[1]||'')}
 function myId(u){var m=u&&u.email&&u.email.slice(-FB_DOMAIN.length-1)=='@'+FB_DOMAIN?u.email.split('@')[0]:null;return m||sessionStorage.getItem('dh_id')||null}
 function claim(u){var id=myId(u);if(!id)return;sessionStorage.setItem('dh_id',id);db.collection('ids').doc(id).set({uid:u.uid},{merge:true}).catch(function(){})}
 function localSave(){try{return localStorage.getItem(SAVEK)}catch(e){return null}}
 function push(force){if(!uid||!db)return;var d=localSave();if(!d)return;var now=Date.now();if(!force&&now-lastPush<15000){clearTimeout(pushT);pushT=setTimeout(function(){push(1)},15000-(now-lastPush));return}lastPush=now;
  ref(uid).set({data:d,updatedAt:firebase.firestore.FieldValue.serverTimestamp(),lv:(typeof P!='undefined'&&P.lvl)||1}).catch(function(e){try{toast('☁ 서버 저장 실패 — 잠시 후 다시 시도합니다','#f88')}catch(_){}})}
 function hook(){window.__cloudPush=function(){push(1)};var _sg=saveGame;saveGame=function(){var r=_sg.apply(this,arguments);if(!noSave)push(0);return r};
  window.addEventListener('beforeunload',function(){push(1)});document.addEventListener('visibilitychange',function(){if(document.hidden)push(1)});
  var _gt=goTown;goTown=function(){var r=_gt.apply(this,arguments);setTimeout(function(){try{saveGame()}catch(e){}push(1)},300);return r}}
 function enter(user,fresh){uid=user.uid;
  if(sessionStorage.getItem('dh_uid')===uid){hook();hide();if(sessionStorage.getItem('dh_intro'))intro();claim(user);accUI(user);try{toast('☁ '+(myId(user)||user.email.split('@')[0])+' 님, 환영합니다','#8fe39a')}catch(e){}return Promise.resolve()}
  return ref(uid).get().then(function(snap){
   if(snap.exists&&snap.data().data){localStorage.setItem(SAVEK,snap.data().data)}
   else if(fresh&&localSave()&&confirmMove()){/* 지금 브라우저 캐릭터를 새 계정으로 */}
   else{localStorage.removeItem(SAVEK)}
   sessionStorage.setItem('dh_uid',uid);
   var go_=function(){sessionStorage.setItem('dh_intro','1');outro(function(){location.reload()})};
   if(!(snap.exists&&snap.data().data)&&localSave()){return ref(uid).set({data:localSave(),updatedAt:firebase.firestore.FieldValue.serverTimestamp()}).then(go_)}
   go_()})}
 function outro(cb){var done=0,fin=function(){if(done)return;done=1;cb()};window.__lgz=performance.now();var bx=w.querySelector('.bx');if(bx){bx.style.transition='opacity .35s,transform .5s';bx.style.opacity='0';bx.style.transform='scale(.96)';bx.style.pointerEvents='none'}
  var bg=document.getElementById('lgbg');if(bg){bg.style.transformOrigin='50% 55%';bg.style.transition='transform 1.2s cubic-bezier(.5,0,.75,0)';requestAnimationFrame(function(){bg.style.transform='scale(1.45)'})}
  var ov=document.createElement('div');ov.style.cssText='position:absolute;inset:0;background:#000;opacity:0;transition:opacity .5s ease .75s;z-index:5;pointer-events:none';w.appendChild(ov);requestAnimationFrame(function(){ov.style.opacity='1'});
  setTimeout(fin,1300)}
 function intro(){try{sessionStorage.removeItem('dh_intro')}catch(e){}
  var ov=document.getElementById('dhin');if(!ov){ov=document.createElement('div');ov.id='dhin';ov.style.cssText='position:fixed;inset:0;background:#000;z-index:250;pointer-events:none';document.body.appendChild(ov)}
  window.__hidePl=1;
  var z0=performance.now();(function zl(){var p=Math.min(1,(performance.now()-z0)/2000),e=1-Math.pow(1-p,3);try{var zu=1;try{zu=+localStorage.getItem('arpg_zoom')||1}catch(_){}ZOOM=(TCH?.7:1)*Math.max(1,Math.min(1.8,innerWidth/1280,innerHeight/720))*zu*(1+.25*(1-e));W=innerWidth/ZOOM;H=innerHeight/ZOOM}catch(_){}if(p<1)requestAnimationFrame(zl)})();
  setTimeout(function(){ov.style.transition='opacity 1.1s ease';ov.style.opacity='0'},120);
  setTimeout(function(){try{arriveFx()}catch(e){window.__hidePl=0}},450);
  setTimeout(function(){window.__hidePl=0;ov.remove()},2000)}
 function introBolt(){var x=P.x,y=P.y,pts=[],n=12;for(var i=0;i<=n;i++)pts.push([i==n?0:(Math.random()*2-1)*(i==0?30:16),-560+530*i/n]);
  var br=[];for(var b=0;b<3;b++){var at=3+Math.floor(Math.random()*6),q=[pts[at]];for(var j=1;j<4;j++)q.push([q[j-1][0]+(Math.random()*2-1)*18+(b%2?14:-14),q[j-1][1]+22]);br.push([at,q])}
  var hit=0;
  sfxs(x,y,1.5,function(k,X,Y){var c=ctx,pr=Math.min(1,k/.4),fade=k<.4?1:Math.max(0,1-(k-.4)/.6),seg=Math.floor(pr*n),fr=pr*n-seg;
   if(pr>=1&&!hit){hit=1;window.__hidePl=0;if(typeof sfx=='function'){try{sfx('eqW');sfx('eqR')}catch(e){}}}
   c.save();c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';c.shadowColor='#8cf';c.shadowBlur=18;
   for(var L=0;L<2;L++){c.strokeStyle=L?'rgba(255,255,255,'+fade+')':'rgba(110,180,255,'+fade*.8+')';c.lineWidth=L?2.4:8;c.beginPath();c.moveTo(X+pts[0][0],Y+pts[0][1]);for(var i=1;i<=seg&&i<=n;i++)c.lineTo(X+pts[i][0],Y+pts[i][1]);if(seg<n){var a=pts[seg],b=pts[seg+1];c.lineTo(X+a[0]+(b[0]-a[0])*fr,Y+a[1]+(b[1]-a[1])*fr)}c.stroke()}
   br.forEach(function(B){if(B[0]>seg)return;c.strokeStyle='rgba(150,200,255,'+fade*.6+')';c.lineWidth=1.6;c.beginPath();c.moveTo(X+B[1][0][0],Y+B[1][0][1]);for(var j=1;j<B[1].length;j++)c.lineTo(X+B[1][j][0],Y+B[1][j][1]);c.stroke()});
   var hx=X+(seg<n?pts[seg][0]:0),hy=Y+(seg<n?pts[seg][1]:-30);var g=c.createRadialGradient(hx,hy,0,hx,hy,26);g.addColorStop(0,'rgba(230,245,255,'+fade*.8+')');g.addColorStop(1,'rgba(120,180,255,0)');c.fillStyle=g;c.beginPath();c.arc(hx,hy,26,0,7);c.fill();c.restore()});
  setTimeout(function(){sfxs(x,y,1.1,function(k,X,Y){var c=ctx;c.save();c.globalCompositeOperation='lighter';var g=c.createRadialGradient(X,Y-30,0,X,Y-30,110);g.addColorStop(0,'rgba(255,255,255,'+(1-k)*.55+')');g.addColorStop(.35,'rgba(140,200,255,'+(1-k)*.4+')');g.addColorStop(1,'rgba(60,120,255,0)');c.fillStyle=g;c.beginPath();c.arc(X,Y-30,110,0,7);c.fill();c.restore();c.save();for(var r=0;r<2;r++){var kk=Math.max(0,k-r*.15);c.strokeStyle='rgba(140,200,255,'+(1-kk)*(r?.5:1)+')';c.lineWidth=3-r;c.beginPath();c.ellipse(X,Y,30+kk*150,(30+kk*150)*.5,0,0,7);c.stroke()}c.restore()})},600)}
 (function(){var _f=fig;fig=function(X,Y,s,o){if(window.__hidePl&&o&&o.col=='#3a3056')return;return _f.apply(this,arguments)};if(typeof drawJobMage=='function'){var _j=drawJobMage;drawJobMage=function(){if(window.__hidePl)return;return _j.apply(this,arguments)}}})();
 var moveAns=false;function confirmMove(){return moveAns}
 function start(){firebase.initializeApp(FB_CONFIG);auth=firebase.auth();auth.languageCode='ko';db=firebase.firestore();setBusy(0);$m('');
  auth.onAuthStateChanged(function(u){if(u&&!busy){setBusy(1);$m('캐릭터를 불러오는 중...',1);enter(u,false).catch(function(e){setBusy(0);$m(emsg(e))})}});
  w.querySelector('form').onsubmit=function(ev){ev.preventDefault();if(busy)return;var id=document.getElementById('lgid').value.trim(),pw=document.getElementById('lgpw').value;
   var isMail=id.indexOf('@')>0;if(!isMail&&!idOk(id))return $m('아이디는 영문·숫자 4~16자입니다');if(pw.length<6)return $m('비밀번호는 6자 이상입니다');
   setBusy(1);$m('로그인 중...',1);var fake=id.toLowerCase()+'@'+FB_DOMAIN;
   var p0=isMail?Promise.resolve(id):idsGet(id).then(function(d){return d&&d.e?d.e:fake});
   p0.then(function(em){return auth.signInWithEmailAndPassword(em,pw).catch(function(e){if(em!==fake&&!isMail)return auth.signInWithEmailAndPassword(fake,pw);throw e})}).then(function(c){if(!isMail)sessionStorage.setItem('dh_id',id.toLowerCase());return enter(c.user,false)}).catch(function(e){setBusy(0);$m(emsg(e))})};
  document.getElementById('lgf').onclick=function(){if(busy)return;var id=document.getElementById('lgid').value.trim().toLowerCase();if(!idOk(id)&&id.indexOf('@')<0)return $m('먼저 아이디 칸에 아이디를 입력한 뒤 눌러 주세요');
   setBusy(1);$m('확인 중...',1);var p1=id.indexOf('@')>0?Promise.resolve({e:id}):idsGet(id);
   p1.then(function(d){if(!d||!d.e){setBusy(0);return $m('이 아이디에는 복구 이메일이 등록되어 있지 않습니다. 관리자에게 문의해 주세요')}return auth.sendPasswordResetEmail(d.e).then(function(){setBusy(0);$m('📧 '+mask(d.e)+' 로 비밀번호 재설정 메일을 보냈습니다',1)})}).catch(function(e){setBusy(0);$m(emsg(e))})};
  document.getElementById('lgup').onclick=function(){if(busy)return;var id=document.getElementById('lgid').value.trim(),pw=document.getElementById('lgpw').value;
   if(!idOk(id))return $m('아이디는 영문·숫자 4~16자입니다');if(pw.length<6)return $m('비밀번호는 6자 이상입니다');
   moveAns=false;if(localSave())askMove(go);else go();
   function go(){setBusy(1);$m('계정을 만드는 중...',1);auth.createUserWithEmailAndPassword(id.toLowerCase()+'@'+FB_DOMAIN,pw).then(function(c){sessionStorage.setItem('dh_id',id.toLowerCase());return enter(c.user,true)}).catch(function(e){setBusy(0);$m(emsg(e))})}}}
 function accUI(user){var cf=document.getElementById('cflg');if(!cf||document.getElementById('cfem'))return;
  var be=document.createElement('button');be.className='cfb';be.id='cfem';be.textContent='📧 복구 이메일 등록';var bp=document.createElement('button');bp.className='cfb';bp.id='cfpw';bp.textContent='🔑 비밀번호 변경';var hh=document.createElement('h5');hh.id='cfach';hh.style.marginTop='12px';hh.textContent='👤 계정';cf.before(hh);cf.after(be);be.after(bp);
  function real(){var u=auth.currentUser;return u&&u.email&&u.email.slice(-FB_DOMAIN.length-1)!=='@'+FB_DOMAIN?u.email:null}
  function lab(){var r=real();be.textContent=r?'📧 복구 이메일: '+mask(r):'📧 복구 이메일 등록 (권장)';be.style.color=r?'':'#ffd94a'}lab();
  function modal(title,html,onOk){var o=document.createElement('div');o.id='accm';o.style.cssText='position:fixed;inset:0;z-index:300;background:#000a;display:flex;align-items:center;justify-content:center;font-family:Pretendard,"Noto Sans KR",sans-serif';
   o.innerHTML='<div style="width:min(340px,92vw);background:#1d1614;border:1.5px solid #6a4a22;border-radius:10px;padding:18px 18px 14px;color:#e8d9b8;box-shadow:0 10px 40px #000c"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b style="color:#ffd94a;font-size:15px">'+title+'</b><span id="acx" style="cursor:pointer;color:#9a8a70">✕</span></div>'+html+'<div id="acm" style="min-height:18px;margin-top:10px;font-size:12.5px;color:#ff8a7a;line-height:1.5"></div><div style="display:flex;gap:8px;margin-top:10px"><button id="acok" style="flex:1;height:38px;border-radius:6px;border:1px solid #8a6a2a;background:linear-gradient(#5a3a14,#3a2410);color:#ffd94a;font:14px inherit;cursor:pointer">확인</button><button id="acc" style="flex:1;height:38px;border-radius:6px;border:1px solid #4a3a28;background:#14100e;color:#c9a13a;font:14px inherit;cursor:pointer">닫기</button></div></div>';
   document.body.appendChild(o);o.querySelectorAll('input').forEach(function(i){i.style.cssText='width:100%;box-sizing:border-box;height:38px;margin:4px 0 8px;border-radius:6px;border:1px solid #4a3418;background:#0f0b09;color:#f4e4b8;padding:0 10px;font:14px inherit;outline:none';i.addEventListener('keydown',function(e){e.stopPropagation();if(e.key=='Enter')o.querySelector('#acok').click()})});
   var cl=function(){o.remove()};o.querySelector('#acx').onclick=cl;o.querySelector('#acc').onclick=cl;var msg=function(t,ok){var m=o.querySelector('#acm');m.textContent=t;m.style.color=ok?'#8fe39a':'#ff8a7a'};
   o.querySelector('#acok').onclick=function(){var b=this;if(b.disabled)return;b.disabled=true;msg('처리 중...',1);onOk(o,msg).then(function(done){b.disabled=false;if(done){b.style.display='none';o.querySelector('#acc').textContent='확인'}}).catch(function(e){b.disabled=false;msg(emsg(e))})};var f=o.querySelector('input');if(f)f.focus()}
  function reauth(pw){var u=auth.currentUser;return u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,pw))}
  var L='<div style="font-size:12px;color:#c9a13a">';
  be.onclick=function(){var r=real();modal('📧 복구 이메일',(r?'<div style="font-size:13px;margin-bottom:8px">지금 등록된 이메일: <b>'+mask(r)+'</b><br><span style="color:#9a8a70;font-size:12px">바꾸려면 새 이메일을 입력하세요</span></div>':'<div style="font-size:12.5px;color:#cdbb95;line-height:1.5;margin-bottom:8px">비밀번호를 잊었을 때 재설정 메일을 받을 이메일입니다. 등록하면 로그인할 때 아이디 대신 이메일로도 로그인할 수 있습니다.</div>')+L+'이메일</div><input id="ae" type="email" autocomplete="email" placeholder="you@example.com">'+L+'지금 비밀번호 (본인 확인)</div><input id="ap" type="password" autocomplete="current-password">',
   function(o,msg){var e=o.querySelector('#ae').value.trim(),pw=o.querySelector('#ap').value;if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){msg('이메일 형식을 확인해 주세요');return Promise.resolve(0)}if(!pw){msg('지금 비밀번호를 입력해 주세요');return Promise.resolve(0)}
    var id=myId(auth.currentUser);return reauth(pw).then(function(){return auth.currentUser.verifyBeforeUpdateEmail(e)}).then(function(){return id?db.collection('ids').doc(id).set({uid:auth.currentUser.uid,e:e},{merge:true}).catch(function(){}):0}).then(function(){msg('📧 '+e+' 로 인증 메일을 보냈습니다. 메일의 링크를 누르면 등록이 끝납니다. (스팸함도 확인해 주세요)',1);return 1})})};
  bp.onclick=function(){modal('🔑 비밀번호 변경',L+'지금 비밀번호</div><input id="p0" type="password" autocomplete="current-password">'+L+'새 비밀번호 (6자 이상)</div><input id="p1" type="password" autocomplete="new-password">'+L+'새 비밀번호 확인</div><input id="p2" type="password" autocomplete="new-password">',
   function(o,msg){var a=o.querySelector('#p0').value,b=o.querySelector('#p1').value,c=o.querySelector('#p2').value;if(b.length<6){msg('새 비밀번호는 6자 이상이어야 합니다');return Promise.resolve(0)}if(b!==c){msg('새 비밀번호가 서로 다릅니다');return Promise.resolve(0)}if(a===b){msg('지금 비밀번호와 다른 비밀번호를 입력해 주세요');return Promise.resolve(0)}
    return reauth(a).then(function(){return auth.currentUser.updatePassword(b)}).then(function(){msg('✅ 비밀번호가 바뀌었습니다. 다음 로그인부터 새 비밀번호를 쓰세요',1);return 1})})};
  auth.onAuthStateChanged(function(){lab()})}
 function askMove(cb){var d=document.createElement('div');d.style.cssText='margin-top:12px;padding:10px;border:1px solid #6a4a22;border-radius:6px;background:#120d0c;font-size:13px;line-height:1.5';
  d.innerHTML='이 PC에 저장된 캐릭터가 있습니다.<br>새 계정으로 옮길까요?<div class="row" style="margin-top:10px"><button type="button" class="pri" id="mvY">옮기기</button><button type="button" class="sec" id="mvN">새로 시작</button></div>';
  w.querySelector('.bx').appendChild(d);d.querySelector('#mvY').onclick=function(){moveAns=true;d.remove();cb()};d.querySelector('#mvN').onclick=function(){moveAns=false;d.remove();cb()}}
 function addLogout(){if(document.getElementById('lgo'))return;var mode=sessionStorage.getItem('dh_mode');var b=document.createElement('div');b.id='lgo';b.textContent=mode=='guest'?'로그인':'로그아웃';
  b.onclick=function(){if(mode=='guest'){sessionStorage.removeItem('dh_mode');location.reload();return}try{saveGame()}catch(e){}push(1);setTimeout(function(){(auth?auth.signOut():Promise.resolve()).then(function(){sessionStorage.removeItem('dh_uid');localStorage.removeItem(SAVEK);location.reload()})},600)};document.body.appendChild(b)}
})();
