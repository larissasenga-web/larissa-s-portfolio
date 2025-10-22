
document.addEventListener('DOMContentLoaded',()=>{
  const el = document.querySelector('#typing');
  const phrases = ["a Data Analyst","a Front‑End Developer"];
  let idx=0, pos=0, dir=1, pause=0;
  function tick(){
    if(pause>0){ pause--; return requestAnimationFrame(tick); }
    const text = phrases[idx];
    pos += dir;
    el.textContent = text.slice(0,pos);
    if(dir>0 && pos===text.length){ dir=-1; pause=30; }
    if(dir<0 && pos===0){ dir=1; idx=(idx+1)%phrases.length; pause=10; }
    requestAnimationFrame(tick);
  }
  tick();
});
