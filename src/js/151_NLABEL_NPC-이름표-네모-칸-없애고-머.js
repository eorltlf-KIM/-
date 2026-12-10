
/* NLABEL: NPC 이름표 — 네모 칸 없애고 머리 위 가까이 자연스러운 글씨로 */
(function(){
 var HH={smith:96,gamble:112,guide:94,stash:58,arch:104,tomb:118,rift:104};
 var _dn=drawNpc;drawNpc=function(n){if(!n||P.zone!='town')return _dn.apply(this,arguments);
  var X=sx(n.x,n.y),Y=sy(n.x,n.y),cap=[],c=ctx,fr=c.fillRect,sr=c.strokeRect,ft=c.fillText,st=c.strokeText;
  function plate(w,h){return Math.abs(h)>=17&&Math.abs(h)<=27&&Math.abs(w)>=40}
  c.fillRect=function(x,y,w,h){if(plate(w,h))return;return fr.apply(this,arguments)};
  c.strokeRect=function(x,y,w,h){if(plate(w,h))return;return sr.apply(this,arguments)};
  c.fillText=function(t,x,y){var f=c.font||'';if(/Georgia|—/.test(f+t)&&Math.abs(x-X)<60){var m=/(\d+(?:\.\d+)?)px/.exec(f);cap.push({t:String(t),y:y,sz:m?+m[1]:12,col:c.fillStyle});return}return ft.apply(this,arguments)};
  c.strokeText=function(t,x,y){var f=c.font||'';if(/Georgia|—/.test(f+t)&&Math.abs(x-X)<60)return;return st.apply(this,arguments)};
  var r;try{r=_dn.apply(this,arguments)}finally{c.fillRect=fr;c.strokeRect=sr;c.fillText=ft;c.strokeText=st}
  if(cap.length){try{label(n,X,Y,cap)}catch(e){}}return r};
 function clean(t){return t.replace(/^[^가-힣A-Za-z0-9—]+\s*/,'').trim()}
 function label(n,X,Y,cap){var c=ctx,hv=false;try{hv=npcAt(mx,my)===n}catch(e){}
  cap.sort(function(a,b){return b.sz-a.sz});var main=cap[0],subs=cap.slice(1).filter(function(q){return q.t.trim()});
  var lift=HH[n.id]!=null?HH[n.id]:(n.lamp!=null?112:100);var y=Math.max(main.y,Y-lift);
  var name=clean(main.t),z=window.FZ||1;c.save();c.textAlign='center';c.textBaseline='alphabetic';
  c.font='bold '+(13.5*z)+'px Georgia,"Noto Serif KR",serif';var w=c.measureText(name).width;
  /* 은은한 어두운 번짐 바탕 */
  var g=c.createRadialGradient(X,y-5,2,X,y-5,w*.75);g.addColorStop(0,'rgba(0,0,0,.42)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.ellipse(X,y-5,w*.75,13*z,0,0,7);c.fill();
  c.lineJoin='round';c.lineWidth=3.2;c.strokeStyle='rgba(10,6,4,.9)';c.strokeText(name,X,y);
  c.shadowColor=hv?'rgba(255,200,90,.8)':'rgba(0,0,0,.6)';c.shadowBlur=hv?10:4;c.fillStyle=hv?'#ffe08a':(n.lamp!=null?'#e8dcc0':'#f1e4c6');c.fillText(name,X,y);c.shadowBlur=0;
  /* 가는 장식선 */
  var lw=Math.min(w*.7,90);var lg=c.createLinearGradient(X-lw/2,0,X+lw/2,0);lg.addColorStop(0,'rgba(201,164,74,0)');lg.addColorStop(.5,hv?'rgba(255,217,74,.95)':'rgba(201,164,74,.75)');lg.addColorStop(1,'rgba(201,164,74,0)');c.strokeStyle=lg;c.lineWidth=1;c.beginPath();c.moveTo(X-lw/2,y+4.5);c.lineTo(X+lw/2,y+4.5);c.stroke();
  c.fillStyle=hv?'#ffd94a':'#c9a44a';c.beginPath();c.moveTo(X,y+2.4);c.lineTo(X+2.2,y+4.5);c.lineTo(X,y+6.6);c.lineTo(X-2.2,y+4.5);c.closePath();c.fill();
  /* 부제 */
  if(subs.length){c.font='italic '+(10.5*z)+'px Georgia,serif';var sy0=y+16*z;subs.forEach(function(q,i){var t=q.t.replace(/—/g,'').trim();c.lineWidth=2.6;c.strokeStyle='rgba(10,6,4,.85)';c.strokeText(t,X,sy0+i*13*z);c.fillStyle=typeof q.col=='string'?q.col:'#c8b898';c.globalAlpha=.9;c.fillText(t,X,sy0+i*13*z);c.globalAlpha=1})}
  c.restore()}
})();
