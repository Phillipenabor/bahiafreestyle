const MOD={mcs:['MCs',['n:Nome','u:Instagram','img:Link da foto (https, opcional)']],
batalhas:['Batalhas',['n:Nome','u:Instagram','q:Quando (ex.: Terça, 19h)','d:Dias (0=domingo … 6=sábado)','l:Local','t:Descrição']],
resultados:['Resultados',['evento:Batalha ou campeonato','data:Data','campeao:Campeão','vice:Vice-campeão']],
rankings:['Campeonatos e rankings',['nome:Nome','ranking:Campeonato ou ranking','posicao:Posição','pontos:Pontos']],
curiosidades:['Curiosidades',['ass:Assunto','tit:Título','exp:Explicação','ctx:Contexto','chaves:Palavras-chave','uso:Como usar na batalha','barra:Barra de exemplo']],
treinos:['Treinos',['tec:Técnica','prov:Provocação','obj:Objetivo','exp:Explicação da técnica','sug:Sugestão de resposta']],
improviso:['Improviso',['palavra:Palavra principal','assoc:Associações (separadas por vírgula)']]};
const ACOES=['visualizar','cadastrar','editar','aprovar','excluir'];
let S,EU,PERMS=[],CONT=[];
const x=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const q=(c,o={})=>api(c,{...o,token:S.access_token});
const rpc=(f,corpo)=>q('/rest/v1/rpc/'+f,{metodo:'POST',corpo});
const dono=()=>EU.role==='super_admin';
const pode=(m,a)=>dono()||PERMS.some(p=>p.modulo===m&&p.acao===a);
const titulo=d=>d.n||d.tit||d.prov||d.palavra||d.evento||d.nome||'(sem título)';
async function tenta(f){try{await f()}catch(e){toast(e.message,true);if(/jwt/i.test(e.message))sair()}}
function sair(){sessionStorage.removeItem('bf-sessao');location.reload()}
const op=(l,v)=>l.map(([a,b])=>`<option value="${x(a)}"${a===v?' selected':''}>${x(b)}</option>`).join('');
async function entrar(){
 const [p]=await q('/rest/v1/profiles?id=eq.'+S.user.id);
 if(!p||!p.ativo){sessionStorage.removeItem('bf-sessao');throw new Error('Esta conta não tem acesso ou foi bloqueada.')}
 EU=p;PERMS=await q('/rest/v1/permissions?user_id=eq.'+p.id);
 $('login').hidden=true;$('painel').hidden=false;
 $('quem').textContent=p.nome+' · '+({super_admin:'Administrador geral',admin:'Administrador',contributor:'Colaborador'})[p.role];
 const abas=[['sol','Central de Solicitações',ver],['nova','Nova solicitação',nova]];
 if(dono())abas.push(['cont','Conteúdo',conteudo],['usu','Usuários',usuarios],['aud','Auditoria',auditoria]);
 $('abas').innerHTML='';abas.forEach(([id,nome,f])=>{const b=document.createElement('button');b.className='btn';b.textContent=nome;
  b.onclick=()=>{[...$('abas').children].forEach(o=>o.setAttribute('aria-pressed',o===b));$('area').innerHTML='Carregando…';tenta(f)};$('abas').append(b)});
 $('abas').firstChild.onclick()}
async function ver(){
 const [l,h]=await Promise.all([q('/rest/v1/requests?order=id.desc&limit=200'),q('/rest/v1/request_history?order=id&limit=1000')]);
 $('area').innerHTML=l.map(r=>{const aberta=['pendente','em_analise'].includes(r.status),an=aberta&&pode(r.modulo,'aprovar')&&(dono()||r.solicitante!==EU.id);
  return `<article><b>#${r.id} · ${x(r.tipo)} · ${x(MOD[r.modulo][0])}</b><p>${x(r.status.replace('_',' '))} · ${x(r.solicitante_nome)} · ${new Date(r.criado_em).toLocaleString('pt-BR')}</p>
  <p>${Object.entries(r.dados).map(([k,v])=>`<b>${x(k)}:</b> ${x(v)}`).join('<br>')}</p><p class="m">${x(r.justificativa)}</p>
  <details><summary>Histórico</summary>${h.filter(e=>e.request_id===r.id).map(e=>`<p>${x(e.status)} · ${new Date(e.em).toLocaleString('pt-BR')} ${x(e.nota)}</p>`).join('')}</details>
  ${an?['em_analise:Analisar','aprovada:Aprovar','rejeitada:Rejeitar'].map(s=>{const [v,n]=s.split(':');return `<button class="btn" data-id="${r.id}" data-s="${v}">${n}</button>`}).join(' '):''}
  ${r.status==='pendente'&&r.solicitante===EU.id?`<button class="btn" data-id="${r.id}" data-s="cancelada">Cancelar</button>`:''}</article>`}).join('')||'<p>Nenhuma solicitação.</p>';
 $('area').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>tenta(async()=>{const s=b.dataset.s,nota=s==='rejeitada'?prompt('Motivo da rejeição'):null;
  await rpc('analisar_solicitacao',{p_id:+b.dataset.id,p_status:s,p_nota:nota});toast('Solicitação atualizada');await ver()}))}
const campos=(m,v={})=>MOD[m][1].map(c=>{const [k,n]=c.split(':');return `<label>${x(n)}<input data-k="${k}" value="${x(v[k])}"></label>`}).join('');
const lidos=()=>Object.fromEntries([...document.querySelectorAll('#area [data-k]')].map(i=>[i.dataset.k,i.value.trim()]).filter(a=>a[1]));
async function carrega(){CONT=await q('/rest/v1/content?order=atualizado_em.desc&limit=2000')}
async function nova(){await carrega();
 let mods=Object.keys(MOD);if(EU.role==='admin')mods=mods.filter(m=>['cadastrar','editar','excluir'].some(a=>pode(m,a)));
 const tipos=[['inclusao','Inclusão'],['atualizacao','Atualização'],['correcao','Correção']];if(EU.role!=='contributor')tipos.push(['exclusao','Exclusão']);
 $('area').innerHTML=`<div class="form"><label>Tipo<select id="tp">${op(tipos)}</select></label><label>Módulo<select id="md2">${op(mods.map(m=>[m,MOD[m][0]]))}</select></label><label id="la">Registro<select id="al"></select></label></div><div class="form" id="cp"></div><label>Justificativa ou observação<textarea id="ju" rows="3"></textarea></label><p><button class="btn" id="env">Enviar para aprovação</button></p>`;
 if(!mods.length){$('area').textContent='Você não tem módulos liberados.';return}
 const muda=()=>{const m=$('md2').value,t=$('tp').value;$('la').hidden=t==='inclusao';$('al').innerHTML=op(CONT.filter(c=>c.modulo===m).map(c=>[c.id,titulo(c.dados)]));$('cp').innerHTML=t==='exclusao'?'':campos(m)};
 $('tp').onchange=$('md2').onchange=muda;muda();
 $('env').onclick=()=>tenta(async()=>{const t=$('tp').value,d=lidos();
  if(t!=='inclusao'&&!$('al').value)throw new Error('Não há registro publicado neste módulo.');
  if(t!=='exclusao'&&!Object.keys(d).length)throw new Error('Preencha ao menos um campo.');
  await rpc('criar_solicitacao',{p_tipo:t,p_modulo:$('md2').value,p_dados:d,p_justificativa:$('ju').value,p_alvo:t==='inclusao'?null:$('al').value});toast('Solicitação enviada');muda();$('ju').value=''})}
function atual(){const b=x=>({...x,base:true});return [
 ...M.map(m=>['mcs',b({n:m.n,u:m.u,img:m.img.replace(RAIZ,'')})]),
 ...B.map(o=>['batalhas',b({n:o.n,u:o.u,s:o.s,d:o.d.join(','),q:o.q,l:o.l,t:o.t,img:o.img.replace(RAIZ,'')})]),
 ...CURIOSIDADES.map(c=>['curiosidades',b(Object.fromEntries(CUR.map((k,i)=>[k,c[i]])))]),
 ...DESAFIOS.map(c=>['treinos',b(Object.fromEntries(DES.map((k,i)=>[k,c[i]])))]),
 ...PALAVRAS.split('\n').map(l=>{const [palavra,assoc]=l.split(': ');return ['improviso',b({palavra,assoc})]})].map(([modulo,dados])=>({modulo,dados}))}
async function conteudo(){await carrega();
 $('area').innerHTML=(CONT.length?'':'<p>O banco está vazio.</p><button class="btn" id="imp">Importar o conteúdo atual do site</button>')+`<label>Módulo<select id="fm">${op(Object.keys(MOD).map(m=>[m,MOD[m][0]]))}</select></label><div id="ed"></div><div id="ls"></div>`;
 if($('imp'))$('imp').onclick=()=>tenta(async()=>{$('imp').disabled=true;await q('/rest/v1/content',{metodo:'POST',corpo:atual()});toast('Conteúdo importado');await conteudo()});
 const lista=()=>{const m=$('fm').value;$('ed').innerHTML='';$('ls').innerHTML=CONT.filter(c=>c.modulo===m).map(c=>`<div class="jogo">${x(titulo(c.dados))}<button class="btn" data-e="${c.id}">Editar</button><button class="btn" data-x="${c.id}">Excluir</button></div>`).join('');
  $('ls').querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const c=CONT.find(o=>o.id===b.dataset.e);$('ed').innerHTML=`<div class="form">${campos(m,c.dados)}</div><button class="btn" id="sv">Salvar</button>`;$('ed').scrollIntoView();
   $('sv').onclick=()=>tenta(async()=>{await q('/rest/v1/content?id=eq.'+c.id,{metodo:'PATCH',corpo:{dados:{...c.dados,...lidos()},atualizado_em:new Date().toISOString()}});toast('Salvo');await conteudo()})});
  $('ls').querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{if(confirm('Excluir este conteúdo?'))tenta(async()=>{await q('/rest/v1/content?id=eq.'+b.dataset.x,{metodo:'DELETE'});toast('Excluído');await conteudo()})})};
 $('fm').onchange=lista;lista()}
async function usuarios(){const [us,ps]=await Promise.all([q('/rest/v1/profiles?order=nome'),q('/rest/v1/permissions')]);
 $('area').innerHTML=`<h3>Criar conta</h3><div class="form"><label>Nome<input id="nn"></label><label>E-mail<input id="ne" type="email"></label><label>Senha inicial (8+)<input id="ns" type="password" autocomplete="new-password"></label><label>Nível<select id="nr">${op([['contributor','Colaborador'],['admin','Administrador secundário']])}</select></label></div><button class="btn" id="cr">Criar</button><h3>Contas</h3>`+
 us.filter(u=>u.role!=='super_admin').map(u=>`<article><b>${x(u.nome)}</b> · ${u.role==='admin'?'Administrador':'Colaborador'} · ${u.ativo?'ativo':'bloqueado'}<p><button class="btn" data-b="${u.id}">${u.ativo?'Bloquear':'Desbloquear'}</button> <button class="btn" data-r="${u.id}">Trocar nível</button></p>${u.role==='admin'?`<details><summary>Permissões</summary>${Object.keys(MOD).map(m=>`<p><b>${MOD[m][0]}</b><br>${ACOES.map(a=>`<label class="pm"><input type="checkbox" data-p="${u.id},${m},${a}"${ps.some(p=>p.user_id===u.id&&p.modulo===m&&p.acao===a)?' checked':''}> ${a}</label>`).join('')}</p>`).join('')}</details>`:''}</article>`).join('');
 $('cr').onclick=()=>tenta(async()=>{await q('/functions/v1/criar-usuario',{metodo:'POST',corpo:{nome:$('nn').value,email:$('ne').value,senha:$('ns').value,role:$('nr').value}});toast('Conta criada');await usuarios()});
 const muda=(u,extra)=>tenta(async()=>{await rpc('definir_usuario',{p_uid:u.id,p_nome:u.nome,p_role:u.role,p_ativo:u.ativo,...extra});toast('Conta atualizada');await usuarios()});
 $('area').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const u=us.find(o=>o.id===b.dataset.b);muda(u,{p_ativo:!u.ativo})});
 $('area').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const u=us.find(o=>o.id===b.dataset.r);muda(u,{p_role:u.role==='admin'?'contributor':'admin'})});
 $('area').querySelectorAll('[data-p]').forEach(c=>c.onchange=()=>tenta(async()=>{const [p_uid,p_modulo,p_acao]=c.dataset.p.split(',');await rpc('definir_permissao',{p_uid,p_modulo,p_acao,p_liga:c.checked});toast('Permissão salva')}))}
async function auditoria(){const [l,us]=await Promise.all([q('/rest/v1/audit?order=id.desc&limit=200'),q('/rest/v1/profiles')]);
 $('area').innerHTML=l.map(a=>`<details><summary>${new Date(a.em).toLocaleString('pt-BR')} · ${x(us.find(u=>u.id===a.ator)?.nome||'sistema')} · ${x(a.acao)} em ${x(a.tabela)}</summary><p>Registro: ${x(a.registro)}</p><p><b>Antes:</b> ${x(JSON.stringify(a.antes))}</p><p><b>Depois:</b> ${x(JSON.stringify(a.depois))}</p></details>`).join('')||'<p>Sem registros.</p>'}
$('entrar').onclick=()=>tenta(async()=>{S=await api('/auth/v1/token?grant_type=password',{metodo:'POST',corpo:{email:$('em').value,password:$('pw').value}});sessionStorage.setItem('bf-sessao',JSON.stringify(S));$('pw').value='';await entrar()});
$('sair').onclick=sair;
try{S=JSON.parse(sessionStorage.getItem('bf-sessao'))}catch(e){}
if(S)tenta(entrar);
