api('/rest/v1/content?select=modulo,dados&modulo=in.(resultados,rankings)&order=atualizado_em.desc').then(l=>{l=limpo(l);
const bloco=(m,f)=>l.filter(o=>o.modulo===m).map(o=>`<div>${f(o.dados)}</div>`).join('')||'<p class="m">Nada publicado ainda.</p>';
$('res').innerHTML=bloco('resultados',d=>`<b>${d.evento||''}</b><p>${d.data||''}<br>Campeão: ${d.campeao||'-'}<br>Vice: ${d.vice||'-'}</p>`);
$('rk').innerHTML=bloco('rankings',d=>`<b>${d.posicao?d.posicao+'º ':''}${d.nome||''}</b><p>${d.ranking||''}<br>${d.pontos?d.pontos+' pontos':''}</p>`)
}).catch(()=>{$('res').textContent='Sem conexão para carregar os resultados.'});
