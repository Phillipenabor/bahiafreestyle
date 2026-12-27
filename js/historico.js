const EDICOES=publicados('edicoes').map(e=>({...e,ano:+String(e.data||'').slice(0,4)||+e.ano||2026}));
const anos=[...new Set([2026,...EDICOES.map(e=>e.ano)])].sort((a,b)=>b-a);$('ano').innerHTML=anos.map(a=>`<option>${a}</option>`).join('');
const jogos=c=>String(c||'').split(';').map(j=>j.split(/\s+x\s+/i).map(t=>t.trim())).filter(j=>j.length===2&&j[0]&&j[1]);
function chaveVisual(e){const J=jogos(e.chave),n=J.length;if(!n||(n&(n+1)))return `<p>${e.chave||''}</p>`;let i=0,o='<div class="arvore">';
for(let q=(n+1)/2;q>=1;q/=2){o+=`<div class="fase"><b>${q===1?'Final':q===2?'Semifinais':q===4?'Quartas':'Fase de '+q*2}</b>`+J.slice(i,i+=q).map(j=>`<div class="duelo">${j.map(t=>`<span class="${t===e.campeao?'venc':''}">${t}</span>`).join('')}</div>`).join('')+'</div>'}
return o+`<div class="fase"><b>Campeão</b><div class="duelo"><span class="venc">${e.campeao||'-'}</span></div></div></div>`}
function estatisticas(l){const S={},s=n=>S[n]||(S[n]={p:0,c:0,v:0,s:0});
l.forEach(e=>{const J=jogos(e.chave),f=J[J.length-1],nomes=new Set(J.flat());if(e.campeao)nomes.add(e.campeao);nomes.forEach(n=>s(n).p++);if(e.campeao)s(e.campeao).c++;
if(f&&f.includes(e.campeao)){s(f.find(t=>t!==e.campeao)).v++;if(J.length>=3)J.slice(-3,-1).flat().filter(t=>!f.includes(t)).forEach(t=>s(t).s++)}});return Object.entries(S).sort((a,b)=>b[1].c-a[1].c||b[1].v-a[1].v||b[1].p-a[1].p)}
function mostra(){const doAno=EDICOES.filter(e=>e.ano==$('ano').value);
$('hist').innerHTML=B.map(b=>{const l=doAno.filter(e=>e.batalha===b.n).sort((a,c)=>String(a.data).localeCompare(String(c.data)));return `<details><summary>${b.n} (${l.length})</summary>${l.map(e=>`<h3>Edição ${e.edicao}ª${e.tipo&&e.tipo!=='Regular'?' — '+e.tipo:''}</h3><p>${String(e.data||'').split('-').reverse().join('/')}</p>${chaveVisual(e)}`).join('')||'<p>Nenhuma edição registrada ainda.</p>'}</details>`}).join('');
const r=estatisticas(doAno);$('rank').innerHTML=r.length?`<div class="rola"><table><tr><th>MC</th><th>Títulos</th><th>Vice</th><th>Semi</th><th>Participações</th></tr>${r.map(([n,x])=>`<tr><td>${n}</td><td>${x.c}</td><td>${x.v}</td><td>${x.s}</td><td>${x.p}</td></tr>`).join('')}</table></div>`:'<p>Sem edições aprovadas neste ano.</p>'}
$('ano').onchange=mostra;mostra();
api('/rest/v1/avaliacoes?select=jurado_nome,edicao,confronto,resultado&order=id.desc&limit=50').then(l=>$('av').innerHTML=limpo(l).map(a=>`<details><summary>${a.edicao} · ${a.confronto}</summary><p>${a.resultado}<br>Jurado: ${a.jurado_nome}</p></details>`).join('')||'<p>Nenhuma avaliação postada.</p>').catch(()=>$('av').textContent='Sem conexão.');