const BANCO=Object.fromEntries(PALAVRAS.split('\n').map(l=>{const [p,a]=l.split(': ');return [p,a.split(',')]}));
let hist=[],atual,escondido=false;
try{hist=(JSON.parse(localStorage.getItem('bf-palavras'))||[]).filter(p=>BANCO[p])}catch(e){}
function mostra(p){atual=p;$('pp').textContent=p.toUpperCase();
$('assoc').innerHTML=mix(BANCO[p]).map(a=>`<span class="tag">${a}</span>`).join('')}
function lista(){$('hist').innerHTML=hist.map(p=>`<button class="btn">${p}</button>`).join('')||'<p class="m">Nada ainda.</p>'}
$('ger').onclick=()=>{const livres=Object.keys(BANCO).filter(p=>!hist.includes(p)&&p!=atual),p=mix(livres)[0];mostra(p);
hist=[p,...hist].slice(0,8);try{localStorage.setItem('bf-palavras',JSON.stringify(hist))}catch(e){}lista()};
$('oc').onclick=()=>{escondido=!escondido;$('assoc').classList.toggle('oculto',escondido);$('oc').textContent=escondido?'Revelar associações':'Ocultar associações'};
$('cop').onclick=async()=>{if(!atual)return toast('Gere uma palavra primeiro',true);try{await navigator.clipboard.writeText(atual+': '+BANCO[atual].join(', '));toast('Palavras copiadas')}catch(e){toast('Não consegui copiar',true)}};
$('hist').onclick=e=>{const b=e.target.closest('button');if(b)mostra(b.textContent)};
lista();
