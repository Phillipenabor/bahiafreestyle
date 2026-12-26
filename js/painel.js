const MOD={mcs:['MCs',['n:Nome artístico','u:Instagram']],
batalhas:['Batalhas e agenda',['n:Nome','u:Instagram','cidade:Cidade','d:Dia da semana','h:Horário','l:Local','t:Descrição']],
edicoes:['Edições, chaves e campeões',['batalha:Batalha','edicao:Número da edição','tipo:Tipo de edição','data:Data','chave:Chaveamento (A x B; C x D; … final por último)','campeao:Campeão']],
historias:['Histórias',['categoria:Categoria','titulo:Título','texto:Texto']],
avisos:['Mural de avisos',['data:Data','titulo:Título','texto:Aviso','importante:Importante']]};
const PAPEL={super_admin:'Administrador geral',admin:'Administrador',organizador:'Organizador',mc:'MC',jurado:'Jurado',apresentador:'Apresentador',dj:'DJ',beatmaker:'Beatmaker',contributor:'Colaborador'};
const LIBERA={organizador:['batalhas','edicoes'],mc:['mcs','historias']};
const ACOES=['visualizar','cadastrar','editar','aprovar','excluir'];
let S,EU,PERMS=[],CONT=[];
const x=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const q=(c,o={})=>api(c,{...o,token:S.access_token});
const rpc=(f,corpo)=>q('/rest/v1/rpc/'+f,{metodo:'POST',corpo});
const dono=()=>EU.role==='super_admin';
const pode=(m,a)=>dono()||PERMS.some(p=>p.modulo===m&&p.acao===a);
const titulo=d=>d.n||d.titulo||(d.batalha?d.batalha+' · edição '+(d.edicao||''):d.texto)||'(sem título)';
async function tenta(f){try{await f()}catch(e){toast(e.message,true);if(/jwt/i.test(e.message))sair()}}
function sair(){sessionStorage.removeItem('bf-sessao');sessionStorage.removeItem('bf-cargo');location.reload()}
const op=(l,v)=>l.map(([a,b])=>`<option value="${x(a)}"${a===v?' selected':''}>${x(b)}</option>`).join('');
async function entrar(){
 const [p]=await q('/rest/v1/profiles?id=eq.'+S.user.id);
 if(!p||!p.ativo){sessionStorage.removeItem('bf-sessao');throw new Error('Esta conta não tem acesso ou foi bloqueada.')}
 EU=p;PERMS=await q('/rest/v1/permissions?user_id=eq.'+p.id);
 $('login').hidden=true;sessionStorage.setItem('bf-cargo',PAPEL[p.role]+((p.cargos||[]).length?' +'+p.cargos.length:''));rotuloConta();document.querySelector('main h2').textContent='Minha área';$('painel').hidden=false;
 const t=[p.role,...(p.cargos||[])],tem=r=>t.includes(r);
 $('quem').textContent=p.nome+' · '+t.map(r=>PAPEL[r]).join(', ');
 const adm=dono()||tem('admin'),pede=!adm&&(tem('organizador')||tem('mc')||tem('contributor'));
 const link=tem('jurado')?'<p><a class="btn" href="../avaliacao/index.html">Abrir a avaliação de jurado</a></p>':'';
 $('jur').innerHTML=link;
 if(!adm&&!pede){$('abas').innerHTML='';$('area').innerHTML=link?'':'<p>Sua conta ainda não tem funções de envio.</p>';return}
 const abas=[['sol','Solicitações',ver]];
 if(pede)abas.push(['nova','Nova solicitação',nova]);
 if(adm)abas.push(['cont','Conteúdo',conteudo]);
 if(dono())abas.push(['usu','Usuários',usuarios],['aud','Auditoria',auditoria]);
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
const LISTAS={d:['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'].map((n,i)=>[String(i),n]),tipo:['Regular','Clandestina','Aniversário'].map(t=>[t,t]),importante:[['não','Não'],['sim','Sim']]};
const TIPO={data:'date',h:'time'};
const campos=(m,v={})=>MOD[m][1].map(c=>{const [k,n]=c.split(':');return `<label>${x(n)}`+(LISTAS[k]?`<select data-k="${k}"><option value="">Escolha</option>${op(LISTAS[k],String(v[k]??''))}</select>`:`<input data-k="${k}" type="${TIPO[k]||'text'}"${k==='edicao'?' inputmode="numeric"':''} value="${x(v[k])}">`)+'</label>'}).join('');
document.addEventListener('input',e=>{if(e.target.dataset.k==='edicao')e.target.value=e.target.value.replace(/\D/g,'').replace(/^0+/,'')});
const lidos=()=>Object.fromEntries([...document.querySelectorAll('#area [data-k]')].map(i=>[i.dataset.k,i.value.trim()]).filter(a=>a[1]));
async function carrega(){CONT=await q('/rest/v1/content?order=atualizado_em.desc&limit=2000')}
async function nova(){await carrega();
 let mods=[...new Set([EU.role,...(EU.cargos||[])].flatMap(r=>LIBERA[r]||(r==='contributor'?Object.keys(MOD):[])))];
 const tipos=[['inclusao','Inclusão'],['atualizacao','Atualização'],['correcao','Correção']];
 $('area').innerHTML=`<div class="form"><label>Tipo<select id="tp">${op(tipos)}</select></label><label>Módulo<select id="md2">${op(mods.map(m=>[m,MOD[m][0]]))}</select></label><label id="la">Registro<select id="al"></select></label></div><div class="form" id="cp"></div><label>Justificativa ou observação<textarea id="ju" rows="3"></textarea></label><p><button class="btn" id="env">Enviar para aprovação</button></p>`;
 if(!mods.length){$('area').textContent='Você não tem módulos liberados.';return}
 const muda=()=>{const m=$('md2').value,t=$('tp').value;$('la').hidden=t==='inclusao';$('al').innerHTML=op(CONT.filter(c=>c.modulo===m).map(c=>[c.id,titulo(c.dados)]));$('cp').innerHTML=t==='exclusao'?'':campos(m)};
 $('tp').onchange=$('md2').onchange=muda;muda();
 $('env').onclick=()=>tenta(async()=>{const t=$('tp').value,d=lidos();
  if(t!=='inclusao'&&!$('al').value)throw new Error('Não há registro publicado neste módulo.');
  if(t!=='exclusao'&&!Object.keys(d).length)throw new Error('Preencha ao menos um campo.');
  await rpc('criar_solicitacao',{p_tipo:t,p_modulo:$('md2').value,p_dados:d,p_justificativa:$('ju').value,p_alvo:t==='inclusao'?null:$('al').value});toast('Solicitação enviada');muda();$('ju').value=''})}
function atual(){return [...NOMES.map(n=>({modulo:'mcs',dados:{n,u:INSTA[n]||'',base:true}})),
 ...B.map(o=>({modulo:'batalhas',dados:{n:o.n,u:o.u,cidade:'Salvador',d:String(o.d[0]??''),...(/(\d+)h(\d*)/.test(o.q)?{h:o.q.match(/(\d+)h(\d*)/).slice(1).map((v,i)=>(v||'0').padStart(2,'0')).join(':')}:{}),q:o.q,l:o.l,t:o.t,img:o.img.replace(RAIZ,''),base:true}}))]}
async function conteudo(){await carrega();
 const vazio=!CONT.some(c=>c.modulo==='mcs'||c.modulo==='batalhas');
 $('area').innerHTML=(vazio&&dono()?'<p>Importe os MCs e batalhas do site para poder editar ou remover.</p><button class="btn" id="imp">Importar</button>':'')+`<label>Módulo<select id="fm">${op(Object.keys(MOD).map(m=>[m,MOD[m][0]]))}</select></label><p><button class="btn" id="add">Adicionar</button></p><div id="ed"></div><div id="ls"></div>`;
 if($('imp'))$('imp').onclick=()=>tenta(async()=>{$('imp').disabled=true;await q('/rest/v1/content',{metodo:'POST',corpo:atual()});toast('Importado');await conteudo()});
 const form=(m,c)=>{$('ed').innerHTML=`<div class="form">${campos(m,c?c.dados:{})}</div><button class="btn" id="sv">Salvar</button>`;$('ed').scrollIntoView();
  $('sv').onclick=()=>tenta(async()=>{const d=lidos();if(!Object.keys(d).length)throw new Error('Preencha os campos.');
   if(c)await q('/rest/v1/content?id=eq.'+c.id,{metodo:'PATCH',corpo:{dados:{...c.dados,...d},atualizado_em:new Date().toISOString()}});
   else await q('/rest/v1/content',{metodo:'POST',corpo:{modulo:m,dados:d}});toast('Salvo');const v=$('fm').value;await conteudo();$('fm').value=v;$('fm').onchange()})};
 const lista=()=>{const m=$('fm').value;$('ed').innerHTML='';$('add').onclick=()=>form(m);$('ls').innerHTML=CONT.filter(c=>c.modulo===m).map(c=>`<div class="jogo">${x(titulo(c.dados))}<button class="btn" data-e="${c.id}">Editar</button><button class="btn" data-x="${c.id}">Remover</button></div>`).join('')||'<p>Nada cadastrado.</p>';
  $('ls').querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>form(m,CONT.find(o=>o.id===b.dataset.e)));
  $('ls').querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{if(confirm('Remover este item?'))tenta(async()=>{await q('/rest/v1/content?id=eq.'+b.dataset.x,{metodo:'DELETE'});toast('Removido');await conteudo()})})};
 $('fm').onchange=lista;lista()}
async function usuarios(){const [us,ps]=await Promise.all([q('/rest/v1/profiles?order=nome'),q('/rest/v1/permissions')]);
 $('area').innerHTML=`<h3>Criar conta</h3><div class="form"><label>Nome<input id="nn"></label><label>E-mail<input id="ne" type="email"></label><label>Senha inicial (8+)<input id="ns" type="password" autocomplete="new-password"></label><label>Nível<select id="nr">${op(['organizador','mc','jurado','admin'].map(r=>[r,PAPEL[r]]))}</select></label></div><button class="btn" id="cr">Criar</button><h3>Contas</h3>`+
 us.filter(u=>u.role!=='super_admin').map(u=>`<article><b>${x(u.nome)}</b> · ${PAPEL[u.role]} · ${u.ativo?'ativo':'bloqueado'}<p><button class="btn" data-b="${u.id}">${u.ativo?'Bloquear':'Desbloquear'}</button> <button class="btn" data-s="${u.id}">Redefinir senha</button></p><details><summary>Cargos</summary><p>${['admin','organizador','mc','jurado','apresentador','dj','beatmaker'].map(r=>`<label class="pm"><input type="checkbox" data-c="${u.id}" value="${r}"${u.role===r?' checked disabled':(u.cargos||[]).includes(r)?' checked':''}> ${PAPEL[r]}</label>`).join('')}</p></details>${[u.role,...(u.cargos||[])].includes('admin')?`<details><summary>Permissões</summary>${Object.keys(MOD).map(m=>`<p><b>${MOD[m][0]}</b><br>${ACOES.map(a=>`<label class="pm"><input type="checkbox" data-p="${u.id},${m},${a}"${ps.some(p=>p.user_id===u.id&&p.modulo===m&&p.acao===a)?' checked':''}> ${a}</label>`).join('')}</p>`).join('')}</details>`:''}</article>`).join('');
 $('cr').onclick=()=>tenta(async()=>{await q('/functions/v1/criar-usuario',{metodo:'POST',corpo:{nome:$('nn').value,email:$('ne').value,senha:$('ns').value,role:$('nr').value}});toast('Conta criada');await usuarios()});
 const muda=(u,extra)=>tenta(async()=>{await rpc('definir_usuario',{p_uid:u.id,p_nome:u.nome,p_role:u.role,p_ativo:u.ativo,...extra});toast('Conta atualizada');await usuarios()});
 $('area').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const u=us.find(o=>o.id===b.dataset.b);muda(u,{p_ativo:!u.ativo})});
 $('area').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const senha=prompt('Nova senha (8 ou mais caracteres)');if(senha)tenta(async()=>{await q('/functions/v1/criar-usuario',{metodo:'POST',corpo:{acao:'senha',id:b.dataset.s,senha}});toast('Senha redefinida')})});
 $('area').querySelectorAll('[data-c]').forEach(c=>c.onchange=()=>tenta(async()=>{const id=c.dataset.c,p_cargos=[...$('area').querySelectorAll(`[data-c="${id}"]:checked:not(:disabled)`)].map(i=>i.value);await rpc('definir_cargos',{p_uid:id,p_cargos});toast('Cargos atualizados');await usuarios()}));
 $('area').querySelectorAll('[data-p]').forEach(c=>c.onchange=()=>tenta(async()=>{const [p_uid,p_modulo,p_acao]=c.dataset.p.split(',');await rpc('definir_permissao',{p_uid,p_modulo,p_acao,p_liga:c.checked});toast('Permissão salva')}))}
async function auditoria(){const [l,us]=await Promise.all([q('/rest/v1/audit?order=id.desc&limit=200'),q('/rest/v1/profiles')]);
 $('area').innerHTML=l.map(a=>`<details><summary>${new Date(a.em).toLocaleString('pt-BR')} · ${x(us.find(u=>u.id===a.ator)?.nome||'sistema')} · ${x(a.acao)} em ${x(a.tabela)}</summary><p>Registro: ${x(a.registro)}</p><p><b>Antes:</b> ${x(JSON.stringify(a.antes))}</p><p><b>Depois:</b> ${x(JSON.stringify(a.depois))}</p></details>`).join('')||'<p>Sem registros.</p>'}
$('entrar').onclick=()=>tenta(async()=>{S=await api('/auth/v1/token?grant_type=password',{metodo:'POST',corpo:{email:$('em').value,password:$('pw').value}});sessionStorage.setItem('bf-sessao',JSON.stringify(S));$('pw').value='';await entrar()});
$('sair').onclick=sair;
S=sessao();
if(S)tenta(entrar);

$('mostra').onchange=e=>$('pw').type=e.target.checked?'text':'password';
$('fl').onsubmit=e=>{e.preventDefault();$('entrar').click()};$('pw').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('entrar').click()}};