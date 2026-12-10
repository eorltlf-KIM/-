/* ===== 화면 배율 버튼 (왼쪽 아래) ===== */
(function(){
 var st=document.createElement('style');st.textContent='#zmb{position:fixed;left:14px;bottom:14px;z-index:7;width:44px;height:44px;border-radius:50%;background:#140e0ae6;border:1px solid #6a4a22;color:#d9b24a;font-size:19px;line-height:42px;text-align:center;cursor:pointer;box-shadow:0 2px 10px #000a;padding:0;font-family:inherit}#zmb:hover,#zmb.on{color:#ffd94a;border-color:#c9a13a;background:#3a2a14}#zmb i{position:absolute;left:50%;bottom:-7px;transform:translateX(-50%);font:bold 9px/1 sans-serif;font-style:normal;color:#ffd94a;background:#000c;border-radius:4px;padding:1px 3px;white-space:nowrap}'
 +'#zmp{position:fixed;left:14px;z-index:9;width:230px;background:#1a1410f5;border:1px solid #6a4a24;border-radius:10px;padding:10px 12px;box-shadow:0 6px 24px #000a;font-family:Pretendard,"Noto Sans KR",sans-serif;color:#e8d9b8;display:none;box-sizing:border-box}#zmp.on{display:block}#zmp .t{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}#zmp .t b{color:#ffd94a;font-size:13px}#zmp .t span{font-size:18px;font-weight:700;color:#fff;font-variant-numeric:tabular-nums}#zmp .r{display:flex;align-items:center;gap:6px}#zmp .r button{width:30px;height:28px;border-radius:6px;border:1px solid #4a3a28;background:#1e1610;color:#ffd94a;font-size:16px;cursor:pointer;padding:0}#zmp .r button:hover{border-color:#c9a13a}#zmp input{flex:1;accent-color:#c9a13a;min-width:0}#zmp .ft{display:flex;justify-content:space-between;align-items:center;margin-top:8px;font-size:11px;color:#8a7a5a}#zmp .ft button{font-size:11px;padding:3px 8px;border-radius:5px;border:1px solid #4a3a28;background:#1e1610;color:#d8cbb0;cursor:pointer;font-family:inherit}';
 document.head.appendChild(st);
 var old=document.getElementById('cfzm');if(old)old.remove();
 var b=document.createElement('button');b.id='zmb';b.title='화면 배율 (− / +)';b.innerHTML='🔍<i></i>';document.body.appendChild(b);
 var p=document.createElement('div');p.id='zmp';p.innerHTML='<div class="t"><b>🔍 화면 배율</b><span></span></div><div class="r"><button data-d="-1">−</button><input type=range min=60 max=130 step=5><button data-d="1">+</button></div><div class="ft"><span>키보드 − / + 로도 조절</span><button data-z="1">100%로</button></div>';document.body.appendChild(p);
 function pos(){var bot=14,j=document.getElementById('joy');var r=j&&j.getBoundingClientRect();if(r&&r.width>0&&getComputedStyle(j).display!='none'){bot=innerHeight-r.top+10}b.style.bottom=bot+'px';p.style.bottom=(bot+54)+'px'}
 function ui(){var z=Math.round(getZoomU()*100);p.querySelector('input').value=z;p.querySelector('.t span').textContent=z+'%';b.querySelector('i').textContent=z+'%';b.querySelector('i').style.display=z==100?'none':'block'}
 var _sz=setZoomU;setZoomU=function(z,q){_sz(z,q);ui()};
 b.onclick=function(e){e.stopPropagation();var on=!p.classList.contains('on');p.classList.toggle('on',on);b.classList.toggle('on',on);pos();ui()};
 p.addEventListener('click',function(e){e.stopPropagation();var t=e.target;if(t.dataset.d)setZoomU(getZoomU()+.05*t.dataset.d,1);else if(t.dataset.z)setZoomU(1,1)});
 p.querySelector('input').oninput=function(){setZoomU(this.value/100,1)};
 document.addEventListener('click',function(e){if(p.classList.contains('on')&&!e.target.closest('#zmp,#zmb')){p.classList.remove('on');b.classList.remove('on')}});
 addEventListener('resize',pos);setTimeout(function(){pos();ui()},500);setInterval(pos,1000);
})();


