const EDICOES=publicados('edicoes').map(e=>({...e,ano:+String(e.data||'').slice(0,4)||+e.ano||2026}));
const anos=[...new Set([2026,...EDICOES.map(e=>e.ano)])].sort((a,b)=>b-a);$('ano').innerHTML=anos.map(a=>`<option>${a}</option>`).join('');
const jogos=c=>String(c||'').split(';').map(j=>j.split(/\s+x\s+/i).map(t=>t.trim())).filter(j=>j.length===2&&j[0]&&j[1]);
function chaveVisual(e){const J=jogos(e.chave),n=J.length;if(!n||(n&(n+1)))return `<p>${e.chave||''}</p>`;let i=0,o='<div class="arvore">';
for(let q=(n+1)/2;q>=1;q/=2){const pri=q===(n+1)/2;o+=`<div class="fase"><h3>${q===1?'Final':q===2?'Semifinal':q===4?'Quartas':q===8?'Oitavas':'Primeira fase'}</h3><div class="lista">`+J.slice(i,i+=q).map((j,k)=>`<div class="no${pri?'':' entra-no'}${q>1?' sai '+(k%2?'sobe':'desce'):' sai'}"><div class="jogo">${j.map(t=>`<span class="${t===e.campeao?'win':''}">${t}</span>`).join('')}</div></div>`).join('')+'</div></div>'}
return o+`<div class="fase"><h3>Campeão</h3><div class="lista"><div class="no entra-no"><div class="jogo campeao">${e.campeao||'-'}</div></div></div></div></div>`}
function estatisticas(l){const S={},s=n=>S[n]||(S[n]={p:0,c:0,v:0,s:0});
l.forEach(e=>{const J=jogos(e.chave),f=J[J.length-1],nomes=new Set(J.flat());if(e.campeao)nomes.add(e.campeao);nomes.forEach(n=>s(n).p++);if(e.campeao)s(e.campeao).c++;
if(f&&f.includes(e.campeao)){s(f.find(t=>t!==e.campeao)).v++;if(J.length>=3)J.slice(-3,-1).flat().filter(t=>!f.includes(t)).forEach(t=>s(t).s++)}});return Object.entries(S).sort((a,b)=>b[1].c-a[1].c||b[1].v-a[1].v||b[1].p-a[1].p)}
const norm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim(),cidadeDe=b=>b.cidade||'Salvador';
$('fc').innerHTML='<option value="">Todas</option>'+[...new Set(B.map(cidadeDe))].sort().map(c=>`<option>${c}</option>`).join('');
function mostra(){const nb=norm($('fb').value),mc=norm($('fm2').value),cid=$('fc').value;
const bats=B.filter(b=>norm(b.n).includes(nb)&&(!cid||cidadeDe(b)===cid));
const doAno=EDICOES.filter(e=>e.ano==$('ano').value&&bats.some(b=>b.n===e.batalha)&&(!mc||jogos(e.chave).flat().concat(e.campeao||[]).some(n=>norm(n).includes(mc))));
$('hist').innerHTML=bats.map(b=>{const l=doAno.filter(e=>e.batalha===b.n).sort((a,c)=>String(a.data).localeCompare(String(c.data)));if(mc&&!l.length)return '';return `<details${mc||nb?' open':''}><summary>${b.n} (${l.length})</summary>${l.map(e=>`<h3>Edição ${e.edicao}ª${e.tipo&&e.tipo!=='Regular'?' — '+e.tipo:''}</h3><p>${String(e.data||'').split('-').reverse().join('/')}</p>${chaveVisual(e)}`).join('')||'<p>Nenhuma edição registrada ainda.</p>'}</details>`}).join('')||'<p>Nada encontrado com esses filtros.</p>';
const r=estatisticas(doAno).filter(([n])=>norm(n).includes(mc));$('rank').innerHTML=r.length?`<div class="rola"><table><tr><th>MC</th><th>Títulos</th><th>Vice</th><th>Semi</th><th>Participações</th></tr>${r.map(([n,x])=>`<tr><td>${n}</td><td>${x.c}</td><td>${x.v}</td><td>${x.s}</td><td>${x.p}</td></tr>`).join('')}</table></div>`:'<p>Sem resultados para esses filtros.</p>'}
['fb','fm2'].forEach(i=>$(i).oninput=mostra);$('fc').onchange=mostra;
$('ano').onchange=mostra;mostra();
api('/rest/v1/avaliacoes?select=jurado_nome,edicao,confronto,resultado&order=id.desc&limit=50').then(l=>$('av').innerHTML=limpo(l).map(a=>`<details><summary>${a.edicao} · ${a.confronto}</summary><p>${a.resultado}<br>Jurado: ${a.jurado_nome}</p></details>`).join('')||'<p>Nenhuma avaliação postada.</p>').catch(()=>$('av').textContent='Sem conexão.');