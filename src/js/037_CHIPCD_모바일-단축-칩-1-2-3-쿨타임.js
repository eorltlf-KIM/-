
/* CHIPCD: 모바일 단축 칩 1·2·3 쿨타임 표시 */
(function(){
 function upd(){var ch=document.querySelectorAll('#chips .chip');for(var k=0;k<ch.length&&k<3;k++){var el=ch[k],i=P.hk?P.hk[k]:null;var u=el.querySelector('.ccd'),t=el.querySelector('.cct');if(!u){u=document.createElement('i');u.className='ccd';el.appendChild(u);t=document.createElement('b');t.className='cct';el.appendChild(t)}
  var cd=0,mx=1;if(i!=null){try{var n=SN(i);cd=P.cd[i]||0;mx=cdOf(n)||1}catch(e){}}
  u.style.height=cd>0?Math.min(100,cd/mx*100)+'%':'0';t.textContent=cd>0?(cd>=1?Math.ceil(cd):cd.toFixed(1)):'';el.classList.toggle('cdn',cd>0)}}
 setInterval(upd,100);
})();
