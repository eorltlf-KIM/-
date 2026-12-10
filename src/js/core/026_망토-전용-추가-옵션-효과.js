/* ===== 망토 전용 추가 옵션 효과 ===== */
(function(){
 var _h=hurt;hurt=function(d,ml){if(P.inv_t>0||P.dead)return _h.apply(this,arguments);
  var k=1-Math.min(40,S.dr||0)/100;if(P._rng)k*=1-Math.min(60,S.rdr||0)/100;if(P.hp<S.hp*.3)k*=1-Math.min(60,S.lowdr||0)/100;
  var h0=P.hp,mel=P._mel;_h.call(this,d*k,ml);var lost=h0-P.hp;if(lost<=0)return;
  if(S.hspd&&tt-(P.hsCd||-99)>=4){P.hsCd=tt;P.hsT=tt+2}
  if(S.thorn&&mel&&!mel.dead){var v=Math.max(1,Math.round(lost*S.thorn/100*(mel.boss?.5:1)));mel.hp-=v;mel.fl=.1;txt(mel.x,mel.y-mel.r-10,v,'#c9a0ff');if(mel.hp<=0&&!mel.dead)kill(mel)}};
 var _ue=useE;useE=function(){var b=P.ecd||0;var r=_ue.apply(this,arguments);if(S.ecd&&(P.ecd||0)>b+.01){P.ecd*=1-Math.min(50,S.ecd)/100;P.ecdM=P.ecd}return r};
 var _e1=SK.e1;SK.e1=function(){var r=_e1.apply(this,arguments);if(S.shb&&P.shR)P.shR=Math.min(.85,P.shR*(1+S.shb/100));return r};
})();
