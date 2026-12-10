/* ===== 반지 각인 ===== */
(function(){
 var _ic=insCrit;insCrit=function(){_ic.apply(this,arguments);var v=insV('bcrys');if(v&&tt-(P.bcCd||-99)>=.5){P.bcCd=tt;var g=Math.round(S.mp*v/100);if(g>0&&P.mp<S.mp){P.mp=Math.min(S.mp,P.mp+g);txt(P.x+14,P.y-34,'+'+g,'#7af')}}};
 var _k=kill;kill=function(m){var was=m&&m.dead;_k.apply(this,arguments);if(!m||was||P.zone=='town')return;
  var g=insV('gtouch');if(g&&Math.random()*100<g){var v=Math.round(RI(2,6)*m.l*(m.el?4:1)*(1+(S.gf||0)/100)*10);for(var i=0;i<4;i++)loot.push({k:'g',x:m.x+R(-30,30),y:m.y+R(-30,30),v:Math.round(v/4)});txt(m.x,m.y-40,'💰 황금 손길!','#ffd94a',1);ring(m.x,m.y,50,'#ffd94a');try{sfx('coin2')}catch(e){}}
  var l=insV('lstar');if(l&&m.el&&!m.boss&&Math.random()*100<l){var it=genItem(m.l+RI(0,2),5+(S.mf||0),null,null,true);if(it.rar==4){toast('✦ 신화 아이템 등장! ✦','#e63cff');try{mythicDrop(m.x,m.y)}catch(e){}}loot.push({k:'i',x:m.x+R(-30,30),y:m.y+R(-30,30),it:it,t:0});txt(m.x,m.y-52,'🌟 행운의 별!','#bfe0ff',1)}};
})();

