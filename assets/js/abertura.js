/* Abertura: o guindaste carrega o caminhão e os serviços passam conforme a rolagem */
{
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(x,a,b)=>clamp((x-a)/(b-a));
const I = {
 plane:'<path d="M2 16l20-8-6 12-3-5-5-2Z"/><path d="M13 15l9-7"/>',
 ship:'<path d="M3 17l2 4h14l2-4Z"/><path d="M6 17V9h12v8"/><path d="M9 9V5h6v4"/><path d="M2 21c2 1 4 1 6 0s4-1 6 0 4 1 6 0"/>',
 doc:'<path d="M6 2h9l4 4v16H6Z"/><path d="M14 2v5h5"/><path d="M9 14l2 2 4-4"/>',
 truck:'<path d="M2 6h12v10H2Z"/><path d="M14 9h4l3 4v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
 chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/>'
};
const svc=[
 ['doc','Desembaraço<br>aduaneiro','Importação e exportação em todas as modalidades de despacho, com classificação fiscal e documentação em dia.'],
 ['plane','Agenciamento<br>aéreo','Embarques consolidados e individuais, fretamento de aeronaves e cargas em ULD, como agente IATA.'],
 ['ship','Agenciamento<br>marítimo','FCL, LCL, part-lot, cargas fora de medida (OOG) e de projeto (break bulk) nas principais rotas.'],
 ['truck','Agenciamento<br>rodoviário','Cargas completas (FTL) e fracionadas (LTL), com coletas e entregas nacionais e internacionais.'],
 ['chart','Consultoria em<br>comércio exterior','Benefícios fiscais, redução de custos e otimização dos seus processos de importação e exportação.']
];
const cEl=document.getElementById('cards');if(!cEl.children.length)cEl.innerHTML=svc.map(s=>`<div class="card"><svg viewBox="0 0 24 24" aria-hidden="true">${I[s[0]]}</svg><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');
const track=document.getElementById('track'),scene=track.querySelector('.scene'),v=document.getElementById('kv'),giant=document.getElementById('giant'),strip=document.getElementById('strip'),band=document.getElementById('band'),speed=document.getElementById('speed'),cards=[...document.querySelectorAll('.card')],brand=document.getElementById('brand');
const kvSrc=innerWidth>900?'assets/video/kv-1080.mp4':'assets/video/kv-720.mp4';v.src=kvSrc;
v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');
fetch(kvSrc).then(r=>r.blob()).then(b=>{v.src=URL.createObjectURL(b);v.load()}).catch(()=>{});
/* iPhone: o vídeo só aceita avançar depois de tocar uma vez (mudo) */
const kick=()=>{const p=v.play();if(p&&p.then)p.then(()=>v.pause()).catch(()=>{})};
v.addEventListener('loadeddata',kick);
/* se o vídeo não carregar (economia de dados), o fundo preto aparece e o texto continua legível */
let nv=false;const noVideo=()=>{if(v.readyState<2){nv=true;track.classList.add('nv');layout()}};
v.addEventListener('error',noVideo);setTimeout(noVideo,6000);
const A=2.4;let vw,vh,B=1,edge=0,cur=0,dur=4.04,lastY=scrollY,lastT=performance.now(),spd=0;
function layout(){
 vw=innerWidth;vh=scene.clientHeight;
 const narrow=vw<768||vw<=vh;let w,h,l,t;
 if(!narrow){const s=Math.max(vw/1920,vh/1080);w=1920*s;h=1080*s;l=(vw-w)/2;t=(vh-h)/2}
 else{w=vw*1.55;h=w*1080/1920;l=vw/2-.4*w;t=.36*vh-.448*h}
 Object.assign(v.style,{width:w+'px',height:h+'px',left:l+'px',top:t+'px'});
 edge=t+.448*h;
 scene.style.setProperty('--split',(nv?edge:t+h-2)+'px');
 giant.style.top=(edge-giant.offsetHeight*.98)+'px';
 band.style.top=edge+'px';
 /* contêiner no último quadro: x 16,6%–56%, y 26,9%–39,4% do vídeo */
 Object.assign(brand.style,{left:(l+.170*w)+'px',top:(t+.279*h)+'px',width:(.385*w)+'px',height:(.108*h)+'px'});
 B=(strip.scrollWidth+.45*vw)/vw*1.1;
 track.style.height=((1+A+B)*vh)+'px';
}
v.addEventListener('loadedmetadata',()=>{dur=v.duration||dur});
v.addEventListener('seeked',()=>{});
const prime=()=>{kick();removeEventListener('touchstart',prime)};
addEventListener('touchstart',prime,{passive:true});
function frame(now){
 const y=scrollY-track.offsetTop;
 const q=clamp(y/(A*vh));const target=q*(dur-1/48);
 cur+=(target-cur)*.2;
 if(v.readyState>=1&&!v.seeking&&Math.abs(cur-v.currentTime)>1/60){try{v.currentTime=cur}catch(e){}}
 /* os textos só entram quando o caminhão já parou no vídeo: nunca texto branco sobre fundo branco */
 const ok=nv||(v.readyState>=2&&v.currentTime>=dur*.9);const ph=q>=.94&&ok?1:0;
 track.style.setProperty('--ph',ph);strip.style.opacity=ph;giant.style.opacity=ph;
 const r=clamp((y-A*vh)/(B*vh));
 strip.style.transform=`translateX(${vw-r*(strip.scrollWidth+.45*vw)}px)`;
 giant.style.transform=`translateX(${vw-r*(giant.scrollWidth+vw)}px)`;
 for(const c of cards){const L=c.getBoundingClientRect().left;c.style.setProperty('--s',clamp((.98-L/vw)/.3,-.4,1.6)*100+'%')}
 const dt=Math.max(16,now-lastT),dy=Math.abs(scrollY-lastY);spd+=(Math.min(99,dy/dt*1000/32)-spd)*.08;lastY=scrollY;lastT=now;
 speed.textContent=String(Math.round(spd)).padStart(2,'0')+' KM/H';
 waf.classList.toggle('on',scrollY>vh*.6);
 requestAnimationFrame(frame);
}
const waf=document.getElementById('waf'),WN=(window.INOVAR||{}).whats;
if(WN){waf.href='https://wa.me/'+WN+'?text='+encodeURIComponent('Olá, Inovar Comex! Vim pelo site e gostaria de falar sobre uma operação.');waf.target='_blank';waf.rel='noopener';
 const c=document.getElementById('wa-contato');if(c){c.hidden=false;c.querySelector('a').href=waf.href;c.querySelector('a').textContent='+'+WN.replace(/^(\d{2})(\d{2})(\d{4,5})(\d{4})$/,'$1 ($2) $3-$4')}}
addEventListener('resize',layout);
document.fonts?.ready.then(layout);layout();requestAnimationFrame(frame);
}
