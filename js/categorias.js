const CAT=document.querySelector('[data-cat]').dataset.cat,TIPO_CAT={MC:'mc',Cantor:'cantor',DJ:'dj',Beatmaker:'beatmaker',Jurado:'jurado',Apresentador:'apresentador'}[CAT];
const pessoas=publicados('mcs').filter(x=>(x.categoria||'MC')===CAT&&x.n).map(x=>({...x}));if(CAT==='MC')NOMES.forEach(n=>{if(!pessoas.some(p=>p.n===n))pessoas.push({n,u:INSTA[n]})});
if(CAT==='DJ'&&!arquivado('DJ','DJ Chiba D')&&!pessoas.some(p=>p.n==='DJ Chiba D'))pessoas.push({n:'DJ Chiba D'});
const igual=(a,b)=>String(a).toLowerCase()===String(b).toLowerCase();
$('busca').insertAdjacentHTML('afterend','<label class="cid">Cidade<select id="cidade"></select></label>');
function cidades(){const l=[...new Set(pessoas.map(p=>p.cidade).filter(Boolean))].sort(),v=$('cidade').value;$('cidade').innerHTML='<option value="">Todas</option>'+l.map(c=>`<option>${c}</option>`).join('');$('cidade').value=l.includes(v)?v:''}
function lista(){const q=$('busca').value.toLowerCase(),c=$('cidade').value,l=pessoas.filter(p=>p.n.toLowerCase().includes(q)&&(!c||p.cidade===c));
$('elenco').innerHTML=l.map(p=>{const ig=p.u&&String(p.u).replace('@','');return `<div class="artista" data-foto="${TIPO_CAT}|${p.n.toLowerCase()}"><img src="${RAIZ}icones/192.png" alt="" loading="lazy">${CAT==='MC'?`<b><a href="${RAIZ}mc/index.html?${p.id?'id='+p.id:'n='+encodeURIComponent(p.n)}">${p.n}</a></b>`:`<b>${p.n}</b>`}${p.cidade?`<small>${p.cidade}</small>`:''}${p.conta&&!p.ok?'<small>não verificado</small>':''}${ig?`<a href="https://instagram.com/${ig}" target="_blank" rel="noopener">@${ig}</a>`:''}</div>`}).join('')||'<p>Ninguém encontrado.</p>'}
$('busca').oninput=lista;cidades();$('cidade').onchange=lista;lista();
// contas de MC: a ligada a um nome do Elenco vira um só cartão
if(CAT==='MC')api('/rest/v1/rpc/perfis_publicos',{metodo:'POST',corpo:{}}).then(l=>{limpo(l).forEach(a=>{if(arquivado('MC',a.vinculo||a.vulgo))return;const p=a.vinculo&&pessoas.find(x=>igual(x.n,a.vinculo)),d={id:a.id,cidade:a.cidade,conta:true,ok:!!a.vinculo};p?Object.assign(p,d):pessoas.push({n:a.vulgo,...d})});cidades();lista()}).catch(()=>{});
