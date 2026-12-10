
/* CHRESET: 환경설정 → 캐릭터 초기화 (테스트용, 두 번 눌러 확인) */
(function(){
 try{if(sessionStorage.getItem('arpg_rst')){sessionStorage.removeItem('arpg_rst');setTimeout(function(){try{saveGame()}catch(e){}try{window.__cloudPush&&__cloudPush()}catch(e){}try{toast('🔄 캐릭터를 초기화했어요','#ffd94a')}catch(e){}},2500)}}catch(e){}
 function add(){var p=$('sndp');if(!p||$('chrst'))return;
  var h=document.createElement('h5');h.style.marginTop='12px';h.textContent='🧪 테스트';
  var b=document.createElement('button');b.id='chrst';b.className='cfb';b.textContent='🔄 캐릭터 초기화';b.style.cssText='border-color:#7a2a2a;color:#ff9a8a';
  var armed=0,t=null;
  b.onclick=function(){
   if(!armed){armed=1;b.textContent='⚠ 정말 초기화할까요? 한 번 더 누르세요';b.style.background='#4a1414';b.style.color='#fff';clearTimeout(t);t=setTimeout(function(){armed=0;b.textContent='🔄 캐릭터 초기화';b.style.background='';b.style.color='#ff9a8a'},3500);try{sfx('err')}catch(e){}return}
   clearTimeout(t);b.disabled=true;b.textContent='초기화 중…';
   try{noSave=true}catch(e){}
   try{localStorage.removeItem(SAVEK)}catch(e){}
   try{sessionStorage.setItem('arpg_rst','1')}catch(e){}try{localStorage.removeItem('arpg_tour')}catch(e){}
   setTimeout(function(){location.reload()},150)};
  var n=document.createElement('div');n.style.cssText='font-size:11px;color:#a08a70;margin:3px 2px 0;line-height:1.4';n.textContent='레벨·장비·골드·스킬 등 캐릭터 정보가 모두 지워지고 1레벨로 다시 시작해요 (설정은 유지)';
  p.appendChild(h);p.appendChild(b);p.appendChild(n)}
 add();setInterval(add,1500);
})();
