/* Filme na rolagem (estilo Livena): navio, porto, avião e caminhão */
{
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(x,a,b)=>clamp((x-a)/(b-a));
const fm=document.getElementById('film'),fv=document.getElementById('fv'),fb=[...fm.querySelectorAll('.fbar b')],fk=[...fm.querySelectorAll('.ffr>*')];
const fsrc=innerWidth>900?'assets/video/filme-1280.mp4':'assets/video/filme-854.mp4';fv.muted=true;fv.playsInline=true;fv.setAttribute('playsinline','');fv.src=fsrc;
fetch(fsrc).then(r=>r.blob()).then(b=>{fv.src=URL.createObjectURL(b);fv.load()}).catch(()=>{});
let fseek=false;fv.addEventListener('seeked',()=>{fseek=false});
const fprime=()=>{const p=fv.play();if(p&&p.then)p.then(()=>fv.pause()).catch(()=>{})};
fv.addEventListener('loadeddata',fprime);addEventListener('touchstart',fprime,{passive:true,once:true});
function ftick(){
 const H=innerHeight,W=innerWidth,mob=W<=820||W/H<1,r=fm.getBoundingClientRect(),len=fm.offsetHeight-H;
 if(r.top<H&&r.bottom>0){
  const p=clamp(-r.top/len),D=fv.duration||21.5,sc=-r.top/H,want=clamp((sc+.3)*4.3,0,D-.05);
  if(!fseek&&fv.readyState>=2&&Math.abs(fv.currentTime-want)>1/30){fseek=true;try{fv.currentTime=want}catch(e){fseek=false}}
  fb.forEach((b,i)=>b.style.width=clamp((sc+.5)-i)*100+'%');
  const a=mob?22:H*.06,b=mob?74:H*.22;
  for(const k of fk){const t=k.getBoundingClientRect().top,o=Math.min(seg(t,a,b),seg(H-t,H*.04,H*.2));
   k.style.opacity=o.toFixed(3);k.style.filter=o>=1?'':`blur(${((1-o)*9).toFixed(1)}px)`}
 }
 requestAnimationFrame(ftick);
}
requestAnimationFrame(ftick);
}
