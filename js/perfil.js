(async()=>{const q=new URLSearchParams(location.search),igual=(a,b)=>String(a).toLowerCase()===String(b).toLowerCase();let todos=[];
try{todos=limpo(await api('/rest/v1/rpc/perfis_publicos',{metodo:'POST',corpo:{}}))}catch(e){}
const a=todos.find(p=>p.id===q.get('id')||(q.get('n')&&p.vinculo&&igual(p.vinculo,q.get('n'))));
const nome=a?a.vulgo:limpo(q.get('n')||''),oficial=a?a.vinculo:NOMES.find(n=>igual(n,nome));
if(!nome||arquivado('MC',oficial||nome)){$('perfil').innerHTML='<p>Perfil não encontrado.</p>';return}
const r=resumo(oficial||''),sp=(t,n)=>`<span>${t} <b>${n}x</b></span>`;
$('perfil').innerHTML=`<article class="dia" data-foto="mc|${(oficial||nome).toLowerCase()}"><img class="foto-mc" src="${RAIZ}icones/192.png" alt=""><h2>${nome}</h2>${a&&a.cidade?`<p>📍 ${a.cidade}</p>`:''}<p style="white-space:pre-wrap">${a&&a.bio||''}</p>${oficial?`<div class="titulos">${sp('Campeão',r.c)}${sp('Finalista',r.f)}${sp('Semifinal',r.s)}${sp('Participações',r.p)}</div>${r.nac.length?`<p><b>Campeão nacional:</b> ${r.nac.join(', ')}</p>`:''}${r.est.length?`<p><b>Campeão estadual:</b> ${r.est.join(', ')}</p>`:''}<h3>Edições</h3>${r.eds.map(e=>`<p>${String(e.data||'').split('-').reverse().join('/')} · ${e.batalha||''} ${e.edicao||''}ª · <b>${e.pos}</b></p>`).join('')||'<p class="m">Nenhuma edição registrada no site.</p>'}`:'<p class="m">Perfil ainda não verificado. Os títulos aparecem depois da confirmação.</p>'}</article>`;
const s=document.createElement('script');s.src=RAIZ+'js/fotos-publicas.js';document.body.append(s)})();
