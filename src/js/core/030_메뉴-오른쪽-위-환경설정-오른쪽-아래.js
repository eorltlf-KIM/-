/* ===== 메뉴 오른쪽 위 + 환경설정(오른쪽 아래) ===== */
(function(){
 var st=document.createElement('style');
 st.textContent='@media (pointer:fine){#tm{top:10px!important;bottom:auto!important;right:14px;transition:right .15s}body.rpo #tm{right:var(--rpw,414px)}}body.rpo #cfg{right:var(--rpw,414px)}body.rpo #sndp{right:var(--rpw,414px)!important}'
 +'#hq,#snd{display:none!important}#lgo{display:none!important}'
 +'#cfg{position:fixed;right:14px;bottom:14px;z-index:7;width:44px;height:44px;border-radius:50%;background:#140e0ae6;border:1px solid #6a4a22;color:#d9b24a;font-size:22px;line-height:42px;text-align:center;cursor:pointer;box-shadow:0 2px 10px #000a;padding:0;font-family:inherit}#cfg:hover{color:#ffd94a;border-color:#c9a13a}#cfg.on{background:#3a2a14;color:#ffd94a}'
 +'#sndp{left:auto!important;top:auto!important;right:14px!important;bottom:66px!important;width:230px!important;z-index:9!important}'
 +'#sndp .cfh{display:flex;justify-content:space-between;align-items:center;margin:-2px 0 8px;padding-bottom:6px;border-bottom:1px solid #3a2e20}#sndp .cfh b{color:#ffd94a;font-size:14px}#sndp .cfh span{cursor:pointer;color:#9a8a70}'
 +'#sndp .cfb{display:block;width:100%;margin-top:6px;padding:7px;background:#1e1610;color:#d8cbb0;border:1px solid #4a3a28;border-radius:6px;cursor:pointer;font-family:inherit;font-size:12.5px;text-align:left}#sndp .cfb:hover{border-color:#c9a13a;color:#ffd94a}';
 document.head.appendChild(st);
 var p=$('sndp');if(!p)return;
 var h=document.createElement('div');h.className='cfh';h.innerHTML='<b>⚙ 환경설정</b><span id="cfx">✕</span>';p.insertBefore(h,p.firstChild);
 var h5=document.createElement('h5');h5.style.marginTop='12px';h5.textContent='🎮 게임';
 var hb=document.createElement('button');hb.className='cfb';hb.textContent='❓ 조작법 보기 (F1)';hb.onclick=function(){close();try{togHelp()}catch(e){}};
 var lb=document.createElement('button');lb.className='cfb';lb.id='cflg';lb.textContent='🚪 로그아웃';lb.style.display='none';lb.onclick=function(){var l=document.getElementById('lgo');if(l)l.click()};
 var save=p.querySelector('h5:nth-of-type(3)')||null;
 var zr=document.createElement('div');zr.id='cfzm';zr.style.cssText='display:flex;align-items:center;gap:6px;margin-top:6px;font-size:12.5px;color:#d8cbb0';zr.innerHTML='<span style="white-space:nowrap">🔍 화면 배율</span><input type=range min=60 max=130 step=5 style="flex:1;width:auto"><b style="width:38px;text-align:right;color:#ffd94a;font-weight:normal"></b>';zr.querySelector('input').oninput=function(){setZoomU(this.value/100,1)};if(save){p.insertBefore(h5,save);p.insertBefore(zr,save);p.insertBefore(hb,save);p.insertBefore(lb,save)}else{p.appendChild(h5);p.appendChild(zr);p.appendChild(hb);p.appendChild(lb)}setZoomU(getZoomU(),1);
 var g=document.createElement('button');g.id='cfg';g.title='환경설정';g.textContent='⚙';document.body.appendChild(g);
 function close(){p.classList.remove('on');g.classList.remove('on')}
 g.onclick=function(){var on=!p.classList.contains('on');if(on){sndPanel();if(!p.classList.contains('on'))p.classList.add('on')}else close();g.classList.toggle('on',p.classList.contains('on'));
  var l=document.getElementById('lgo');lb.style.display=l?'block':'none';if(l)lb.textContent=(l.textContent=='로그인'?'🔑 로그인하기':'🚪 로그아웃')};
 document.getElementById('cfx').onclick=close;
 document.addEventListener('keydown',function(e){if(e.code=='Escape')close()});
 setInterval(function(){var w=0;['inv','tree','pet','gacha'].forEach(function(id){var e=$(id);if(e&&!e.classList.contains('hid')){var r=e.getBoundingClientRect();if(r.right>=innerWidth-2&&r.height>innerHeight*.8)w=Math.max(w,r.width)}});document.body.classList.toggle('rpo',w>0);if(w)document.body.style.setProperty('--rpw',(w+14)+'px')},150);
})();

