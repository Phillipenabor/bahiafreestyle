const CAT=document.body.dataset.cat||document.querySelector('[data-cat]').dataset.cat,TIPO_CAT={MC:'mc',Cantor:'cantor',DJ:'dj',Beatmaker:'beatmaker',Jurado:'jurado',Apresentador:'apresentador'}[CAT];
const pessoas=publicados('mcs').filter(x=>(x.categoria||'MC')===CAT&&x.n);if(CAT==='MC')NOMES.filter(n=>!arquivado('MC',n)).forEach(n=>{if(!pessoas.some(p=>p.n===n))pessoas.push({n,u:INSTA[n]})});
if(CAT==='DJ'&&!pessoas.some(p=>p.n==='DJ Chiba D'))!arquivado('DJ','DJ Chiba D')&&pessoas.push({n:'DJ Chiba D'});
function lista(){const q=($('busca')?.value||'').toLowerCase(),l=pessoas.filter(p=>p.n.toLowerCase().includes(q));
$('elenco').innerHTML=l.map(p=>`<div class="artista" data-foto="${TIPO_CAT}|${p.n.toLowerCase()}"><img src="${RAIZ}icones/192.png" alt="" loading="lazy"><b>${p.n}</b>${p.u?`<a href="https://instagram.com/${String(p.u).replace('@','')}" target="_blank" rel="noopener">@${String(p.u).replace('@','')}</a>`:''}</div>`).join('')||'<p>Ninguém cadastrado ainda.</p>'}
if($('busca'))$('busca').oninput=()=>{lista()};lista();
