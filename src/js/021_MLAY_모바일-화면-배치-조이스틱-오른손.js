
/* MLAY: 모바일 화면 배치 (조이스틱 + 오른손 버튼 묶음, 하단 HP/MP 바) */
(function(){if(!IS_TOUCH)return;document.body.classList.add('mob');
 var bars=document.createElement('div');bars.id='mbars';bars.innerHTML='<div class="b hp"><i id="mhpf"></i><span id="mhpt"></span></div><div class="b mp"><i id="mmpf"></i><span id="mmpt"></span></div>';document.body.appendChild(bars);
 function place(){var land=innerWidth>innerHeight;document.body.classList.toggle('land',land);var t=$('top'),mm=$('mm'),hb=$('hb');var tb=t?t.getBoundingClientRect().bottom:50;var y=Math.max(tb,50)+6;if(mm)mm.style.setProperty('top',y+'px','important');if(hb){hb.style.setProperty('top',(y+5)+'px','important');hb.style.setProperty('left','48px','important')}var bb=$('bossbar');if(bb)bb.style.setProperty('top',(y+2)+'px','important');var to=$('toast');if(to)to.style.setProperty('top',(y+60)+'px','important');return;if(mm)mm.style.setProperty('top',y+'px','important');var mh=mm?mm.getBoundingClientRect().height:90;if(hb)hb.style.setProperty('top',(y+mh+4)+'px','important')}
 function upd(){try{var h=Math.max(0,Math.min(1,P.hp/S.hp)),m=Math.max(0,Math.min(1,P.mp/S.mp));$('mhpf').style.width=(h*100)+'%';$('mmpf').style.width=(m*100)+'%';$('mhpt').textContent=Math.ceil(P.hp)+' / '+Math.round(S.hp);$('mmpt').textContent=Math.floor(P.mp)+' / '+Math.round(S.mp)}catch(e){}}
 (function nc(){var n=$('npc');document.body.classList.toggle('npco',!!(n&&!n.classList.contains('hid')&&getComputedStyle(n).display!='none'));var cid=typeof curNpc!='undefined'&&curNpc?curNpc.id:'';document.body.className=document.body.className.replace(/\bnpc-\w+/g,'').trim();if(cid)document.body.classList.add('npc-'+cid);setTimeout(nc,150)})();
 (function tc(){var t2=$('tip2'),t=$('tip');document.body.classList.toggle('tcmp',!!(t2&&t&&t2.style.display=='block'&&t.style.display!='none'));requestAnimationFrame(tc)})();
 setInterval(function(){var q=document.querySelector('#potsl .qcap');if(q&&q.textContent.indexOf('Q')>=0)q.textContent=q.textContent.replace(/Q\s*\+\s*/,'')},300);
 setInterval(upd,100);setInterval(place,500);addEventListener('resize',place);setTimeout(place,50);upd();
})();
