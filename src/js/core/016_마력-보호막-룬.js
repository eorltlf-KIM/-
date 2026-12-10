/* ===== 마력 보호막 룬 ===== */
(function(){
 var R1={id:'retort',sk:'e1',n:'반격의 룬',e:'💥',d:function(g){return '보호막이 끝날 때 막아낸 피해에 비례한 충격파가 반경 220에 터짐 (기본공격의 '+Math.round(100*g)+'% ~ 최대 '+Math.round(500*g)+'%)'}},
     R2={id:'manacrystal',sk:'e1',n:'마나 결정의 룬',e:'🔹',d:function(g){return '보호막 중 맞으면 최대 마나의 '+(+(2*g).toFixed(1))+'% 회복 (0.3초마다) · 보호막 쿨타임 '+Math.round(15*g)+'% 감소'}};
 [R1,R2].forEach(function(r){if(!RBY[r.id]){RUNES.push(r);RBY[r.id]=r}});
 var _rs=rSkills;rSkills=function(){var a=_rs().filter(function(x){return x!='m3'});var i=a.indexOf('m5');a.splice(i+1,0,'m3','e1');return a};
 skCls=function(id){return id=='m3'||id=='e1'?'sp':id[0]=='m'?'staff':'j'};
 var _e1=SK.e1;SK.e1=function(r){P.shAbs=0;P.shWas=1;var g=rG('e1','manacrystal');if(g&&P.ecd>0){P.ecd*=1-.15*g;P.ecdM=P.ecd}return _e1(r)};
 var _h=hurt;hurt=function(d,ml){if(P.shT>0&&!P.dead&&!(P.inv_t>0)){P.shAbs=(P.shAbs||0)+d*(P.shR||.5);var g=rG('e1','manacrystal');if(g&&tt-(P.mcT||-9)>.3){P.mcT=tt;P.mp=Math.min(S.mp,P.mp+S.mp*.02*g);txt(P.x,P.y-44,'+마나','#8cf')}}return _h.call(this,d,ml)};
 function shEnd(){var g=rG('e1','retort');if(!g||P.zone!='field'||P.dead)return;var b=(S.wmin+S.wmax)/2*(1+(S.dmgp||0)/100)||1,m=Math.max(1*g,Math.min(5*g,(P.shAbs||0)*1.5/b));
  for(var i=0;i<mon.length;i++){var e=mon[i];if(!e.dead&&hyp(e.x-P.x,e.y-P.y)<220+e.r)dmg(e,m,e.boss?10:60,1)}
  ring(P.x,P.y,220,'#bfe6ff');ring(P.x,P.y,120,'#fff');for(var j=0;j<24;j++){var a=j/24*6.283;sparks.push({x:P.x,y:P.y,vx:Math.cos(a)*380,vy:Math.sin(a)*380,t:0,life:.4,c:'#cfeaff',r:1.8})}sfx('boom');P.shAbs=0}
 function shBase(){if(!P.shBm||P.zone!='field'||P.dead){P.shBm=0;return}var mm=P.shBm;P.shBm=0;
  for(var i=0;i<mon.length;i++){var e=mon[i];if(!e.dead&&hyp(e.x-P.x,e.y-P.y)<230+e.r)dmg(e,mm,e.boss?25:e.el?90:150,1)}
  ring(P.x,P.y,230,'#9cf');ring(P.x,P.y,140,'#eaf6ff');for(var j=0;j<18;j++){var a=j/18*6.283;sparks.push({x:P.x,y:P.y,vx:Math.cos(a)*300,vy:Math.sin(a)*300,t:0,life:.45,c:'#bfe6ff',r:1.6})}try{sfx('boom')}catch(e){}}
 (function tk(){if(P.shWas&&!(P.shT>0)){P.shWas=0;try{shBase()}catch(e){}try{shEnd()}catch(e){}}requestAnimationFrame(tk)})();
 var st=document.createElement('style');st.textContent='#gacha .rsk svg{width:34px;height:34px;flex:none}#gacha .rsk b{white-space:nowrap}';document.head.appendChild(st);
})();

