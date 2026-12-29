// nada é salvo nem enviado: tudo fica só nesta tela
let extra=false;
const num=v=>Number(String(v).replace(',','.'));
const rotulo=l=>esc($('n'+l).value.trim()||'Lado '+l);
function bloco(r,v){return `<fieldset><legend>Round ${r}</legend>${Array.from({length:v},(_,i)=>`<div class="volta"><span>Volta ${i+1}</span><input inputmode="decimal" data-l="A" aria-label="Round ${r}, volta ${i+1}, nota do lado A" placeholder="Lado A"><input inputmode="decimal" data-l="B" aria-label="Round ${r}, volta ${i+1}, nota do lado B" placeholder="Lado B"></div>`).join('')}</fieldset>`}
$('monta').onclick=()=>{const r=+$('nr').value,v=+$('nv').value;if(!(r>=1&&v>=1&&r<=20&&v<=20))return toast('Informe rounds e voltas (de 1 a 20)',true);
extra=false;$('rounds').innerHTML=Array.from({length:r},(_,i)=>bloco(i+1,v)).join('');$('fim').hidden=false;$('res').innerHTML=''};
function mostra(a,b,campeao){const escolha=campeao===null?`<p>Empate. Escolha o campeão:</p><button class="btn" data-c="A">${rotulo('A')}</button> <button class="btn" data-c="B">${rotulo('B')}</button>`:`<h3>Campeão: ${rotulo(campeao)}</h3>`;
$('res').innerHTML=`<p>${esc($('mod').value)}</p><p><b>${rotulo('A')}:</b> ${a.toLocaleString('pt-BR')}<br><b>${rotulo('B')}:</b> ${b.toLocaleString('pt-BR')}</p>${escolha}`;
$('res').querySelectorAll('[data-c]').forEach(x=>x.onclick=()=>mostra(a,b,x.dataset.c))}
$('fim').onclick=()=>{const c=[...$('rounds').querySelectorAll('input')];
if(c.some(i=>i.value.trim()===''||!Number.isFinite(num(i.value))))return toast('Preencha todas as notas com números',true);
const lim=num($('dif').value);if(!extra&&($('dif').value.trim()===''||!(lim>=0&&lim<=4)))return toast('A diferença máxima vai de 0 a 4',true);
const soma=l=>Math.round(c.filter(i=>i.dataset.l===l).reduce((s,i)=>s+num(i.value),0)*1000)/1000,a=soma('A'),b=soma('B'),vence=a>b?'A':b>a?'B':null;
if(extra||Math.round(Math.abs(a-b)*1000)/1000>lim)return mostra(a,b,vence);
$('res').innerHTML=`<p>Diferença de ${Math.abs(a-b).toLocaleString('pt-BR',{maximumFractionDigits:3})}. Realizar o 3º round?</p><button class="btn" id="sim">Sim</button> <button class="btn" id="nao">Não</button>`;
$('sim').onclick=()=>{extra=true;$('rounds').insertAdjacentHTML('beforeend',bloco('3º (extra)',+$('nv').value));$('res').innerHTML=''};
$('nao').onclick=()=>mostra(a,b,vence)};

// inteiros em rounds e voltas; inteiro ou decimal nas notas e na diferença (0 a 4)
document.addEventListener('input',e=>{const c=e.target,m=c.inputMode;if(m!=='numeric'&&m!=='decimal')return;
let v=c.value.replace(m==='numeric'?/\D/g:/[^0-9.,]/g,'');if(m==='decimal'){const p=v.split(/[.,]/);if(p.length>1)v=p[0]+(v.match(/[.,]/)[0])+p.slice(1).join('');if(/^[.,]/.test(v))v='0'+v}
if(c.id==='dif'&&num(v)>4)v=c.dataset.ok||'';c.value=c.dataset.ok=v});
(async()=>{await renovar();const s=sessao();if(!s)return;try{const [p]=await api('/rest/v1/profiles?id=eq.'+s.user.id,{token:s.access_token});if(!p||!p.ativo||![p.role,...(p.cargos||[])].includes('jurado'))return;
$('quem-julga').hidden=false;const pronto=()=>$('edi').value.trim()&&$('conf').value.trim();
$('monta').addEventListener('click',e=>{if(!pronto()){e.stopImmediatePropagation();toast('Informe a edição e o confronto antes de começar',true)}},true);
new MutationObserver(()=>{const h=$('res').querySelector('h3');if(!h||$('postar'))return;const b=document.createElement('button');b.id='postar';b.className='btn';b.textContent='Postar avaliação';$('res').append(b);
b.onclick=async()=>{if(!pronto())return toast('Informe a edição e o confronto',true);if(!confirm('Depois de postar não dá para alterar. Postar?'))return;b.disabled=true;
try{const t=[...$('res').querySelectorAll('p')].slice(0,2).map(e=>e.innerText.replace(/\n/g,' | ')).join(' | ')+' | '+h.textContent;await api('/rest/v1/rpc/postar_avaliacao',{metodo:'POST',token:s.access_token,corpo:{p_edicao:$('edi').value,p_confronto:$('conf').value,p_resultado:t.slice(0,400)}});toast('Avaliação postada')}catch(x){b.disabled=false;toast(x.message,true)}}}).observe($('res'),{childList:true})}catch(e){}})();