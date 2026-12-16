/* Seções: vídeos sob demanda, contador, modais, linha do tempo e perguntas frequentes */
{
/* Vídeos */
const vio=new IntersectionObserver(es=>es.forEach(e=>{const x=e.target;if(e.isIntersecting){if(x.preload==='none'){x.preload='auto';x.load()}x.play().catch(()=>{})}else x.pause()}),{threshold:.15});
document.querySelectorAll('video[data-auto]').forEach(x=>vio.observe(x));

/* Contador */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const b=e.target,to=+b.dataset.count,from=to>100?to-40:0,t0=performance.now();cio.unobserve(b);
 const tick=n=>{const p=Math.min(1,(n-t0)/1400),k=1-(1-p)**3;b.textContent=Math.round(from+(to-from)*k);if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.6});
document.querySelectorAll('[data-count]').forEach(b=>cio.observe(b));

/* Modais */
const mod=[
 ['Marítimo','navio-por-do-sol','Rotas para os principais portos do mundo, com escolha do armador pelo custo e pelo prazo.',['FCL<small>contêiner exclusivo</small>','LCL<small>carga consolidada, quando você não ocupa um contêiner inteiro</small>','Part-lot<small>lotes parciais</small>','OOG e break bulk<small>cargas fora de medida e de projeto</small>']],
 ['Aéreo','aereo','Agente IATA credenciado, para cargas urgentes e de alto valor.',['Embarques consolidados e individuais','Fretamento de aeronaves para carga solta e em ULD','Transporte multimodal aéreo + marítimo','Verificação da carga no armazém de origem e do tratamento fitossanitário de madeira (NIMF 15)','Tarifas competitivas nas principais rotas']],
 ['Rodoviário','rodoviario','Coletas e entregas no Brasil e em países vizinhos.',['FTL<small>carga completa, caminhão exclusivo</small>','LTL<small>carga fracionada</small>','Coletas e entregas nacionais e internacionais','Integração com o embarque aéreo ou marítimo']],
 ['Portos e terminais','porto','Acompanhamento da carga no terminal até a liberação.',['Agendamento e acompanhamento de retiradas','Armazenagem alfandegada','Desembaraço aduaneiro integrado','Entrega no endereço do cliente']]
];
const tabs=document.getElementById('tabs'),mv=document.getElementById('mvid');
tabs.innerHTML=mod.map((m,i)=>`<button role="tab" id="tab-${i}" aria-selected="${i?'false':'true'}">${m[0]}</button>`).join('');
function show(i){const m=mod[i];[...tabs.children].forEach((b,j)=>b.setAttribute('aria-selected',j===i));
 document.getElementById('mt').textContent=m[0];document.getElementById('mp').textContent=m[2];
 document.getElementById('ml').innerHTML=m[3].map(x=>`<li>${x}</li>`).join('');
 mv.poster='assets/img/'+m[1]+'.jpg';mv.src='assets/video/'+m[1]+'.mp4';mv.play().catch(()=>{})}
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show([...tabs.children].indexOf(b))});
tabs.addEventListener('keydown',e=>{const i=[...tabs.children].indexOf(document.activeElement);if(i<0)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=(i+(e.key==='ArrowRight'?1:mod.length-1))%mod.length;tabs.children[n].focus();show(n)}});
show(0);

/* Linha do tempo */
const st=[['Cotação','Você envia os dados da carga e recebe a proposta.'],['Documentos','Conferimos fatura, packing list e certificados.'],['Embarque','Reservamos espaço e acompanhamos a saída na origem.'],['Trânsito','Atualizações durante todo o percurso.'],['Desembaraço','Registro, impostos e liberação aduaneira.'],['Entrega','A carga chega ao seu endereço.']];
const sEl=document.getElementById('steps');
if(!sEl.querySelector('.step'))sEl.insertAdjacentHTML('beforeend',st.map((s,i)=>`<div class="step"><i style="transition-delay:${i*.22}s">${i+1}</i><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join(''));
const sio=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&sEl.classList.add('on')),{threshold:.4});sio.observe(sEl);

/* Perguntas */
const fq=[
 ['O que é desembaraço aduaneiro?','É o conjunto de etapas que liberam a mercadoria na alfândega: conferência de documentos, classificação fiscal, cálculo e pagamento de impostos e registro da declaração. Cuidamos de tudo isso para você.'],
 ['Qual a diferença entre FCL e LCL?','No FCL você ocupa um contêiner inteiro. No LCL sua carga divide o contêiner com a de outros clientes, o que costuma compensar para volumes menores.'],
 ['O que é Incoterm e por que ele importa?','É a regra internacional que define até onde vai a responsabilidade e o custo de quem vende e de quem compra (por exemplo FOB, CIF, EXW). Ele muda o que entra na sua cotação.'],
 ['Preciso saber a NCM da minha mercadoria?','Não é obrigatório para pedir a cotação. Se você não souber, nossa equipe faz a classificação fiscal, que define os impostos e as exigências da operação.'],
 ['Vocês atendem empresas que estão começando a importar?','Sim. Orientamos desde os primeiros passos, com consultoria sobre documentos, custos e o modal mais vantajoso para o seu volume.'],
 ['Em quanto tempo recebo a cotação?','Respondemos em horário comercial. Quanto mais completos os dados enviados no formulário, mais rápida e precisa é a proposta.']
];
const fqEl=document.getElementById('faq');if(!fqEl.children.length)fqEl.innerHTML=fq.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');
}
