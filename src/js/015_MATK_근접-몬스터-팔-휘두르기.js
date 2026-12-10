
/* MATK: 근접 몬스터 팔 휘두르기 */
(function(){
window.monAtk=function(m){if(!m||m.rg||m.stun>0||m.dead)return 0;var dx=P.x-m.x,dy=P.y-m.y,d=Math.hypot(dx,dy),w=0,a=0;
 if(d<m.r+P.r+46&&m.ac<.35&&m.ac>0)w=1-m.ac/.35;var f=m.l>=60&&!m.boss?1/1.1:1;if(m.ac>f-.18&&m.ac<=f)a=1-(f-m.ac)/.18;
 w=Math.max(0,Math.min(1,w));a=Math.max(0,Math.min(1,a));var v=-w*1.3+a*.55;return Math.round(v*5)/5};
})();
