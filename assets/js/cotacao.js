/* Cotação em etapas: monta o pedido e envia por WhatsApp ou e-mail */
{
const f=document.getElementById('qf'),fs=[...f.querySelectorAll('.fs')],pr=[...f.querySelectorAll('.prog i')],nx=document.getElementById('nx'),bk=document.getElementById('bk'),err=document.getElementById('err');
let step=0;
const val=id=>document.getElementById(id).value.trim();
function go(n){step=n;fs.forEach((x,i)=>x.classList.toggle('on',i===n));pr.forEach((x,i)=>x.classList.toggle('on',i<=n));bk.style.visibility=n?'visible':'hidden';nx.textContent=n===2?'Gerar pedido':'Continuar';err.textContent=''}
function check(){
 if(step===1&&(!val('q-orig')||!val('q-dest')||!val('q-merc')))return'Preencha origem, destino e mercadoria.';
 if(step===2){if(!val('q-nome')||!val('q-tel'))return'Preencha nome e telefone.';if(!/^\S+@\S+\.\S+$/.test(val('q-mail')))return'Informe um e-mail válido.';if(!document.getElementById('q-lgpd').checked)return'Marque a concordância com o uso dos dados.'}
 return''}
nx.addEventListener('click',()=>{const m=check();if(m){err.textContent=m;return}if(step<2)return go(step+1);finish()});
bk.addEventListener('click',()=>go(step-1));
f.addEventListener('submit',e=>e.preventDefault());
function finish(){
 const op=f.querySelector('[name=op]:checked').value,md=f.querySelector('[name=md]:checked').value;
 const t=`Olá, Inovar Comex! Gostaria de uma cotação.\n\nOperação: ${op}\nModal: ${md}\nOrigem: ${val('q-orig')}\nDestino: ${val('q-dest')}\nMercadoria: ${val('q-merc')}\nPeso: ${val('q-peso')||'-'} kg\nVolume: ${val('q-vol')||'-'}\nIncoterm: ${val('q-inc')}\nNCM: ${val('q-ncm')||'-'}\n\nNome: ${val('q-nome')}\nEmpresa: ${val('q-emp')||'-'}\nE-mail: ${val('q-mail')}\nTelefone: ${val('q-tel')}\nObservações: ${val('q-obs')||'-'}`;
 document.getElementById('sum').textContent=t;
 const wa=document.getElementById('wa');
 if(window.INOVAR.whats){wa.href='https://wa.me/'+window.INOVAR.whats+'?text='+encodeURIComponent(t)}else wa.style.display='none';
 document.getElementById('em').href='mailto:'+window.INOVAR.mail+'?subject='+encodeURIComponent('Cotação - '+op+' '+md)+'&body='+encodeURIComponent(t);
 fs.forEach(x=>x.classList.remove('on'));pr.forEach(x=>x.classList.add('on'));
 document.getElementById('nv').style.display='none';document.getElementById('done').classList.add('on');err.textContent='';
}
document.getElementById('cp').addEventListener('click',()=>{const m=document.getElementById('cpmsg');navigator.clipboard.writeText(document.getElementById('sum').textContent).then(()=>m.textContent='Pedido copiado. Cole no WhatsApp ou no e-mail.').catch(()=>m.textContent='Não foi possível copiar; selecione o texto acima.')});
}
