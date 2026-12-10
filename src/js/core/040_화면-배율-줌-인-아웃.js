/* ===== 화면 배율 (줌 인/아웃) ===== */
function getZoomU(){var z=TCH?.9:1;try{z=+localStorage.getItem('arpg_zoom')||z}catch(e){}return z}
function setZoomU(z,quiet){z=Math.max(.6,Math.min(1.3,Math.round(z*20)/20));try{localStorage.setItem('arpg_zoom',z)}catch(e){}rs();var r=document.getElementById('cfzm');if(r){r.querySelector('input').value=Math.round(z*100);r.querySelector('b').textContent=Math.round(z*100)+'%'}if(!quiet)toast('🔍 화면 배율 '+Math.round(z*100)+'%','#ffd94a')}
addEventListener('keydown',function(e){if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.code=='Minus'||e.code=='NumpadSubtract'){setZoomU(getZoomU()-.05)}else if(e.code=='Equal'||e.code=='NumpadAdd'){setZoomU(getZoomU()+.05)}});

