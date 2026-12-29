const MOD={mcs:['Elenco Baiano',['categoria:Categoria','n:Nome artístico','u:Instagram','cidade:Cidade']],
batalhas:['Batalhas e agenda',['n:Nome','u:Instagram','cidade:Cidade','d:Dia da semana','h:Horário','q:Texto do horário (só se não houver dia e hora fixos)','l:Local','t:Descrição']],
edicoes:['Edições, chaves e campeões',['batalha:Batalha','edicao:Número da edição','tipo:Tipo de edição','data:Data','chave:Chaveamento (A x B; C x D; … final por último)','campeao:Campeão']],
historias:['Histórias',['categoria:Categoria','titulo:Título','texto:Texto']],
avisos:['Mural de avisos',['data:Data','titulo:Título','texto:Aviso','importante:Importante']]};
const PAPEL={super_admin:'Administrador geral',admin:'Administrador',organizador:'Organizador',mc:'MC',jurado:'Jurado',apresentador:'Apresentador',dj:'DJ',beatmaker:'Beatmaker',contributor:'Colaborador'};
const LIBERA={organizador:['mcs','batalhas','edicoes'],mc:['mcs','historias'],dj:['mcs','historias'],beatmaker:['mcs','historias'],apresentador:['mcs','historias']};
const ACOES=['visualizar','cadastrar','editar','aprovar','excluir'];
let MINHAS=null,S,EU,PERMS=[],CONT=[];
const ST={aprovada:['ok','Aprovado'],mantida:['ok','Mantida'],ativo:['ok','Ativo'],pendente:['esp','Pendente'],em_analise:['esp','Em análise'],aguardando:['esp','Aguardando ou bloqueado'],rejeitada:['nao','Negado'],cancelada:['nao','Cancelado'],suspensa:['nao','Suspensa'],removida:['nao','Retirada'],substituida:['neutro','Substituída']};
const selo=s=>{const [c,t]=ST[s]||['neutro',s];return `<span class="selo-st ${c}">${t}</span>`};
const x=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const q=(c,o={})=>api(c,{...o,token:S.access_token});
const rpc=(f,corpo)=>q('/rest/v1/rpc/'+f,{metodo:'POST',corpo});
const dono=()=>EU.role==='super_admin';
const pode=(m,a)=>dono()||PERMS.some(p=>p.modulo===m&&p.acao===a);
const titulo=d=>d.n||d.titulo||(d.batalha?d.batalha+' · edição '+(d.edicao||''):d.texto)||'(sem título)';
async function tenta(f){try{await f()}catch(e){toast(e.message,true);if(/jwt/i.test(e.message)){await renovar();S=sessao();if(!S)sair()}}}
async function sair(){try{await api('/auth/v1/logout?scope=local',{metodo:'POST',token:S.access_token})}catch(e){}esquece();location.reload()}
const op=(l,v)=>l.map(([a,b])=>`<option value="${x(a)}"${a===v?' selected':''}>${x(b)}</option>`).join('');
async function entrar(){
 const [p]=await q('/rest/v1/profiles?id=eq.'+S.user.id);
 if(!p||!p.ativo){sessionStorage.removeItem('bf-sessao');throw new Error('Conta aguardando aprovação ou bloqueada.')}
 if(!p.vulgo){const v=($('vg')?.value||'').trim();if(v.length<2){sessionStorage.removeItem('bf-sessao');throw new Error('Informe o seu vulgo no campo Vulgo.')}await rpc('definir_vulgo',{p_vulgo:v});p.vulgo=v;p.nome_vulgo=v}
 EU=p;PERMS=await q('/rest/v1/permissions?user_id=eq.'+p.id);
 $('login').hidden=true;sessionStorage.setItem('bf-cargo',PAPEL[p.role]+((p.cargos||[]).length?' +'+p.cargos.length:''));guarda(S);rotuloConta();document.querySelector('main h2').textContent='Minha área';$('painel').hidden=false;
 const t=[p.role,...(p.cargos||[])],tem=r=>t.includes(r);
 $('quem').textContent=p.vulgo+' · '+t.map(r=>PAPEL[r]).join(', ');
 const adm=dono()||tem('admin'),pede=!adm&&['organizador','mc','dj','beatmaker','apresentador','contributor'].some(tem);
 const link=tem('jurado')?'<p><a class="btn" href="../avaliacao/index.html">Abrir a avaliação de jurado</a></p>':'';
 $('jur').innerHTML=link;
  MINHAS=adm?null:tem('organizador')?(await q('/rest/v1/organizador_batalhas?user_id=eq.'+p.id)).map(o=>o.batalha):null;
 if(MINHAS)$('jur').innerHTML+=`<p>Suas batalhas: <b>${x(MINHAS.join(', ')||'nenhuma ainda, peça ao admin')}</b></p>`;
 const abas=[['foto','Fotos',fotos],['conta','Minha conta',conta]];
 if(tem('mc'))abas.unshift(['perfil','Meu perfil',meuPerfil]);
 if(adm||pede)abas.splice(tem('mc')?1:0,0,['sol','Solicitações',ver]);
 if(adm)abas.push(['mod','Aprovar fotos',moderar],['org','Organizadores',organizadores],['vinc','Perfis de MC',perfis],['arq','Arquivar perfis',arquivo]);
 if(!adm&&tem('organizador'))abas.push(['mural','Mural de avisos',mural]);
 if(pede)abas.push(['nova','Nova solicitação',nova]);
 if(adm)abas.push(['cont','Conteúdo',conteudo]);
 if(dono())abas.push(['usu','Usuários',usuarios],['aud','Auditoria',auditoria]);
 if(adm||tem('organizador'))abas.push(['rec','Recesso',recesso]);
 $('abas').innerHTML='';abas.forEach(([id,nome,f])=>{const b=document.createElement('button');b.className='btn';b.textContent=nome;
  b.onclick=()=>{[...$('abas').children].forEach(o=>o.setAttribute('aria-pressed',o===b));$('area').innerHTML='Carregando…';tenta(f)};$('abas').append(b)});
 $('abas').firstChild.onclick()}
async function ver(){
 const [l,h]=await Promise.all([q('/rest/v1/requests?order=id.desc&limit=200'),q('/rest/v1/request_history?order=id&limit=1000')]);
 $('area').innerHTML=l.map(r=>{const aberta=['pendente','em_analise'].includes(r.status),an=aberta&&pode(r.modulo,'aprovar')&&(dono()||r.solicitante!==EU.id);
  return `<article><b>#${r.id} · ${x(r.tipo)} · ${x(MOD[r.modulo][0])}</b><p>${selo(r.status)}</p><p>${x(r.solicitante_nome)} · ${new Date(r.criado_em).toLocaleString('pt-BR')}</p>
  <p>${Object.entries(r.dados).map(([k,v])=>`<b>${x(k)}:</b> ${x(v)}`).join('<br>')}</p><p class="m">${x(r.justificativa)}</p>
  ${r.status==='rejeitada'?`<p><b>Motivo:</b> ${x(h.filter(e=>e.request_id===r.id&&e.status==='rejeitada').pop()?.nota)}</p>${r.solicitante===EU.id?`<button class="btn" data-re="${r.id}">Corrigir e reenviar</button>`:''}`:''}
  <details><summary>Histórico</summary>${h.filter(e=>e.request_id===r.id).map(e=>`<p>${selo(e.status)} ${new Date(e.em).toLocaleString('pt-BR')} ${x(e.nota)}</p>`).join('')}</details>
  ${an?['em_analise:Analisar','aprovada:Aprovar','rejeitada:Rejeitar'].map(s=>{const [v,n]=s.split(':');return `<button class="btn" data-id="${r.id}" data-s="${v}">${n}</button>`}).join(' '):''}
  ${r.status==='pendente'&&r.solicitante===EU.id?`<button class="btn" data-id="${r.id}" data-s="cancelada">Cancelar</button>`:''}</article>`}).join('')||'<p>Nenhuma solicitação.</p>';
 $('area').querySelectorAll('[data-re]').forEach(b=>b.onclick=()=>{const r=l.find(o=>o.id===+b.dataset.re);b.insertAdjacentHTML('afterend',Object.entries(r.dados).map(([k,v])=>`<label>${x(k)}<textarea data-k="${x(k)}" rows="2">${x(v)}</textarea></label>`).join('')+'<button class="btn">Reenviar</button>');const art=b.parentElement,env=art.querySelector('textarea~button')||art.querySelector('label:last-of-type+button');b.remove();
  env.onclick=()=>tenta(async()=>{const d=Object.fromEntries([...art.querySelectorAll('textarea[data-k]')].map(i=>[i.dataset.k,i.value.trim()]));await rpc('criar_solicitacao',{p_tipo:r.tipo,p_modulo:r.modulo,p_dados:d,p_justificativa:'Correção do pedido #'+r.id,p_alvo:r.alvo});toast('Reenviado');await ver()})});
 $('area').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>tenta(async()=>{const s=b.dataset.s,nota=s==='rejeitada'?prompt('Motivo da rejeição (obrigatório)'):null;if(s==='rejeitada'&&!(nota||'').trim())throw new Error('Informe o motivo da rejeição.');
  await rpc('analisar_solicitacao',{p_id:+b.dataset.id,p_status:s,p_nota:nota});toast('Solicitação atualizada');await ver()}))}
const LISTAS={categoria:['MC','Cantor','DJ','Beatmaker','Jurado','Apresentador'].map(t=>[t,t]),d:['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'].map((n,i)=>[String(i),n]),tipo:['Regular','Clandestina','Aniversário'].map(t=>[t,t]),importante:[['não','Não'],['sim','Sim']]};
const TIPO={data:'date',h:'time'};
const campos=(m,v={})=>MOD[m][1].map(c=>{const [k,n]=c.split(':');if(k==='chave')return `<div class="montador" data-v="${x(v.chave)}" data-c="${x(v.campeao)}"></div>`;if(k==='campeao')return '';return `<label>${x(n)}`+(k==='batalha'?(LISTAS.batalha=(MINHAS||B.map(b=>b.n)).map(n=>[n,n]),''):'')+(LISTAS[k]?`<select data-k="${k}"><option value="">Escolha</option>${op(LISTAS[k],String(v[k]??''))}</select>`:k==='texto'?`<textarea data-k="${k}" rows="14" class="grande">${x(v[k])}</textarea>`:`<input data-k="${k}" type="${TIPO[k]||'text'}"${k==='edicao'?' inputmode="numeric"':''} value="${x(v[k])}">`)+'</label>'}).join('');
document.addEventListener('input',e=>{if(e.target.dataset.k==='edicao')e.target.value=e.target.value.replace(/\D/g,'').replace(/^0+/,'')});
const lidos=()=>Object.fromEntries([...document.querySelectorAll('#area [data-k]')].map(i=>[i.dataset.k,i.value.trim()]).filter(a=>a[1]));
async function carrega(){CONT=await q('/rest/v1/content?order=atualizado_em.desc&limit=2000')}
async function nova(){await carrega();
 let mods=[...new Set([EU.role,...(EU.cargos||[])].flatMap(r=>LIBERA[r]||(r==='contributor'?Object.keys(MOD):[])))];
 const tipos=[['inclusao','Inclusão'],['atualizacao','Atualização'],['correcao','Correção']];
 $('area').innerHTML=`<div class="form"><label>Tipo<select id="tp">${op(tipos)}</select></label><label>Módulo<select id="md2">${op(mods.map(m=>[m,MOD[m][0]]))}</select></label><label id="la">Registro<select id="al"></select></label></div><div class="form" id="cp"></div><label>Justificativa ou observação<textarea id="ju" rows="3"></textarea></label><p><button class="btn" id="env">Enviar para aprovação</button></p>`;
 if(!mods.length){$('area').textContent='Você não tem módulos liberados.';return}
 const muda=()=>{const m=$('md2').value,t=$('tp').value;$('la').hidden=t==='inclusao';$('al').innerHTML=op(CONT.filter(c=>c.modulo===m&&(!MINHAS||!['batalhas','edicoes'].includes(m)||MINHAS.includes(m==='batalhas'?c.dados.n:c.dados.batalha))).map(c=>[c.id,titulo(c.dados)]));$('cp').innerHTML=t==='exclusao'?'':campos(m)+(m==='mcs'||m==='batalhas'?blocoFoto(m==='batalhas'?'batalha':'mc'):'')};
 $('tp').onchange=$('md2').onchange=muda;muda();
 $('env').onclick=()=>tenta(async()=>{const t=$('tp').value,d=lidos();
  if(t!=='inclusao'&&!$('al').value)throw new Error('Não há registro publicado neste módulo.');
  if(t!=='exclusao'&&!Object.keys(d).length)throw new Error('Preencha ao menos um campo.');
  await mandaFoto($('md2').value,d.n);await rpc('criar_solicitacao',{p_tipo:t,p_modulo:$('md2').value,p_dados:d,p_justificativa:$('ju').value,p_alvo:t==='inclusao'?null:$('al').value});toast('Solicitação enviada');muda();$('ju').value=''})}
function atual(){return [...NOMES.map(n=>({modulo:'mcs',dados:{n,u:INSTA[n]||'',base:true}})),
 ...B.map(o=>({modulo:'batalhas',dados:{n:o.n,u:o.u,cidade:'Salvador',d:String(o.d[0]??''),...(/(\d+)h(\d*)/.test(o.q)?{h:o.q.match(/(\d+)h(\d*)/).slice(1).map((v,i)=>(v||'0').padStart(2,'0')).join(':')}:{}),q:o.q,l:o.l,t:o.t,img:o.img.replace(RAIZ,''),base:true}}))]}
async function conteudo(){await carrega();
 const vazio=!CONT.some(c=>c.modulo==='mcs'||c.modulo==='batalhas');
 $('area').innerHTML=(vazio&&dono()?'<p>Importe os MCs e batalhas do site para poder editar ou remover.</p><button class="btn" id="imp">Importar</button>':'')+`<label>Módulo<select id="fm">${op(Object.keys(MOD).map(m=>[m,MOD[m][0]]))}</select></label><p><button class="btn" id="add">Adicionar</button></p><input id="bl" type="search" placeholder="Buscar na lista"><div id="ed"></div><div id="ls"></div>`;
 if($('imp'))$('imp').onclick=()=>tenta(async()=>{$('imp').disabled=true;await q('/rest/v1/content',{metodo:'POST',corpo:atual()});toast('Importado');await conteudo()});
 const form=(m,c)=>{$('ed').innerHTML=`<div class="form">${campos(m,c?c.dados:{})}</div>${m==='mcs'||m==='batalhas'?blocoFoto(m==='batalhas'?'batalha':'mc'):''}<button class="btn" id="sv">Salvar</button>`;$('ed').scrollIntoView();
  $('sv').onclick=()=>tenta(async()=>{const d=c?Object.fromEntries([...$('ed').querySelectorAll('[data-k]')].map(i=>[i.dataset.k,i.value.trim()])):lidos();if(c&&c.dados.h!==undefined&&!d.h)delete c.dados.h;for(const k of ['h','edicao','data','tipo'])if(d[k]==='')delete d[k],c&&delete c.dados[k];if(!Object.keys(d).length)throw new Error('Preencha os campos.');
   await mandaFoto(m,d.n||c?.dados.n);
   if(c)await q('/rest/v1/content?id=eq.'+c.id,{metodo:'PATCH',corpo:{dados:{...c.dados,...d},atualizado_em:new Date().toISOString()}});
   else await q('/rest/v1/content',{metodo:'POST',corpo:{modulo:m,dados:d}});toast('Salvo');const v=$('fm').value;await conteudo();$('fm').value=v;$('fm').onchange()})};
 const lista=()=>{const m=$('fm').value;$('ed').innerHTML='';$('add').onclick=()=>form(m);$('ls').innerHTML=CONT.filter(c=>c.modulo===m).map(c=>`<div class="jogo">${x(titulo(c.dados))}<button class="btn" data-e="${c.id}">Editar</button><button class="btn" data-x="${c.id}">Remover</button></div>`).join('')||'<p>Nada cadastrado.</p>';
  $('ls').querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>form(m,CONT.find(o=>o.id===b.dataset.e)));
  $('ls').querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{if(confirm('Remover este item?'))tenta(async()=>{await q('/rest/v1/content?id=eq.'+b.dataset.x,{metodo:'DELETE'});toast('Removido');await conteudo()})})};
 $('fm').onchange=lista;$('bl').oninput=()=>[...$('ls').children].forEach(e=>e.hidden=!e.textContent.toLowerCase().includes($('bl').value.toLowerCase()));lista()}
async function usuarios(){await listaUsuarios();await pedidosCargo()}
async function listaUsuarios(){const [us,ps]=await Promise.all([q('/rest/v1/profiles?order=nome'),q('/rest/v1/permissions')]);
 $('area').innerHTML=`<h3>Criar conta</h3><div class="form"><label>Nome<input id="nn"></label><label>E-mail<input id="ne" type="email"></label><label>Senha inicial (8+)<input id="ns" type="password" autocomplete="new-password"></label><label>Nível<select id="nr">${op(['organizador','mc','jurado','admin'].map(r=>[r,PAPEL[r]]))}</select></label></div><button class="btn" id="cr">Criar</button><h3>Contas</h3>`+
 us.filter(u=>u.role!=='super_admin'&&!u.excluido).map(u=>`<article><b>${x(u.nome)}</b> · ${PAPEL[u.role]} · ${selo(u.ativo?'ativo':'aguardando')}<br><small>Vulgo: ${x(u.vulgo||'não informado')}</small><p><button class="btn" data-b="${u.id}">${u.ativo?'Bloquear':'Aprovar / desbloquear'}</button> <button class="btn" data-s="${u.id}">Redefinir senha</button></p><details><summary>Cargos</summary><p>${['admin','organizador','mc','jurado','apresentador','dj','beatmaker'].map(r=>`<label class="pm"><input type="checkbox" data-c="${u.id}" value="${r}"${u.role===r?' checked disabled':(u.cargos||[]).includes(r)?' checked':''}> ${PAPEL[r]}</label>`).join('')}</p></details>${[u.role,...(u.cargos||[])].includes('admin')?`<details><summary>Permissões</summary>${Object.keys(MOD).map(m=>`<p><b>${MOD[m][0]}</b><br>${ACOES.map(a=>`<label class="pm"><input type="checkbox" data-p="${u.id},${m},${a}"${ps.some(p=>p.user_id===u.id&&p.modulo===m&&p.acao===a)?' checked':''}> ${a}</label>`).join('')}</p>`).join('')}</details>`:''}</article>`).join('');
 $('cr').onclick=()=>tenta(async()=>{await q('/functions/v1/criar-usuario',{metodo:'POST',corpo:{nome:$('nn').value,email:$('ne').value,senha:$('ns').value,role:$('nr').value}});toast('Conta criada');await usuarios()});
 const muda=(u,extra)=>tenta(async()=>{await rpc('definir_usuario',{p_uid:u.id,p_nome:u.nome,p_role:u.role,p_ativo:u.ativo,...extra});toast('Conta atualizada');await usuarios()});
 $('area').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const u=us.find(o=>o.id===b.dataset.b);muda(u,{p_ativo:!u.ativo})});
 $('area').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const senha=prompt('Nova senha (8 ou mais caracteres)');if(senha)tenta(async()=>{await q('/functions/v1/criar-usuario',{metodo:'POST',corpo:{acao:'senha',id:b.dataset.s,senha}});toast('Senha redefinida')})});
 $('area').querySelectorAll('[data-c]').forEach(c=>c.onchange=()=>tenta(async()=>{const id=c.dataset.c,p_cargos=[...$('area').querySelectorAll(`[data-c="${id}"]:checked:not(:disabled)`)].map(i=>i.value);await rpc('definir_cargos',{p_uid:id,p_cargos});toast('Cargos atualizados');await usuarios()}));
 $('area').querySelectorAll('[data-p]').forEach(c=>c.onchange=()=>tenta(async()=>{const [p_uid,p_modulo,p_acao]=c.dataset.p.split(',');await rpc('definir_permissao',{p_uid,p_modulo,p_acao,p_liga:c.checked});toast('Permissão salva')}))}
async function auditoria(){const [l,us]=await Promise.all([q('/rest/v1/audit?order=id.desc&limit=200'),q('/rest/v1/profiles')]);
 $('area').innerHTML=l.map(a=>`<details><summary>${new Date(a.em).toLocaleString('pt-BR')} · ${x(us.find(u=>u.id===a.ator)?.nome||'sistema')} · ${x(a.acao)} em ${x(a.tabela)}</summary><p>Registro: ${x(a.registro)}</p><p><b>Antes:</b> ${x(JSON.stringify(a.antes))}</p><p><b>Depois:</b> ${x(JSON.stringify(a.depois))}</p></details>`).join('')||'<p>Sem registros.</p>'}
async function mandaFoto(m,nome){if(m!=='mcs'&&m!=='batalhas')return;const f=fotoEscolhida();if(!f)return;if(!nome)throw new Error('Informe o nome para enviar a imagem.');
 const c=document.querySelector('#area [data-k=categoria]')?.value||'MC';await enviaFoto(S,m==='batalhas'?'batalha':c.toLowerCase(),nome,f);toast('Imagem enviada para aprovação')}
async function fotos(){const l=await q('/rest/v1/fotos?enviado_por=eq.'+EU.id+'&order=id.desc');
 const tipos=[['mc','MC'],['cantor','Cantor'],['dj','DJ'],['beatmaker','Beatmaker'],['jurado','Jurado'],['apresentador','Apresentador'],['batalha','Batalha']];
 $('area').innerHTML=`<div class="form"><label>Para quem<select id="ft">${op(tipos)}</select></label><label>Nome exato no site<input id="fn" value="${x(EU.nome)}"></label></div><div id="fb">${blocoFoto('mc')}</div><button class="btn" id="fe">Enviar para aprovação</button><h3>Meus envios</h3>${l.map(f=>`<p>${x(f.nome)} · ${x(f.tipo)} · ${selo(f.status)}</p>`).join('')||'<p>Nenhum envio.</p>'}`;
 $('ft').onchange=()=>$('fb').innerHTML=blocoFoto($('ft').value);
 $('fe').onclick=()=>tenta(async()=>{const f=fotoEscolhida();if(!f||!$('fn').value.trim())throw new Error('Escolha o arquivo e informe o nome.');$('fe').disabled=true;try{await enviaFoto(S,$('ft').value,$('fn').value,f);toast('Enviada para aprovação');await fotos()}finally{if($('fe'))$('fe').disabled=false}})}
async function moderar(){const [l,c]=await Promise.all([q('/rest/v1/fotos?order=id.desc&limit=100'),q('/rest/v1/contestacoes?order=id.desc&limit=100')]);
 const ver=l.filter(f=>['pendente','aprovada'].includes(f.status)),urls=await Promise.all(ver.map(f=>urlFoto(f.caminho,S.access_token).catch(()=>'')));
 $('area').innerHTML='<h3>Fotos</h3>'+(ver.map((f,i)=>`<article><img class="prev" src="${urls[i]}" alt=""><p>${x(f.nome)} · ${x(f.tipo)} · ${selo(f.status)}<br>Termo ${x(f.termo)} aceito em ${new Date(f.aceito_em).toLocaleString('pt-BR')}</p>${f.status==='pendente'?`<button class="btn" data-f="${f.id},aprovada">Aprovar</button> <button class="btn" data-f="${f.id},rejeitada">Rejeitar</button>`:`<button class="btn" data-f="${f.id},suspensa">Suspender</button>`}</article>`).join('')||'<p>Nada para analisar.</p>')+
 '<h3>Contestações</h3>'+(c.map(o=>`<article><p><b>${x(l.find(f=>f.id===o.foto_id)?.nome)}</b> · ${x(o.solicitante)} (${x(o.contato)})<br>${x(o.motivo)}</p>${o.decisao?`<p>${selo(o.decisao)} ${x(o.justificativa)}</p>`:`<button class="btn" data-d="${o.id},mantida">Manter foto</button> <button class="btn" data-d="${o.id},removida">Retirar foto</button>`}</article>`).join('')||'<p>Nenhuma.</p>');
 $('area').querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>tenta(async()=>{const [id,s]=b.dataset.f.split(',');await rpc('analisar_foto',{p_id:+id,p_status:s});toast('Feito');await moderar()}));
 $('area').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const [id,d]=b.dataset.d.split(','),j=prompt('Justificativa');if(j)tenta(async()=>{await rpc('decidir_contestacao',{p_id:+id,p_decisao:d,p_just:j});await moderar()})})}
async function mural(){const l=await q('/rest/v1/content?modulo=eq.avisos&criado_por=eq.'+EU.id+'&order=atualizado_em.desc');
 $('area').innerHTML=`<div class="form">${campos('avisos')}</div><button class="btn" id="pub">Publicar no mural</button><h3>Meus avisos</h3>${l.map(c=>`<div class="jogo">${x(titulo(c.dados))}<button class="btn" data-x="${c.id}">Remover</button></div>`).join('')||'<p>Nenhum aviso.</p>'}`;
 $('pub').onclick=()=>tenta(async()=>{const d=lidos();if(!d.data||!d.texto)throw new Error('Informe a data e o aviso.');$('pub').disabled=true;try{await q('/rest/v1/content',{metodo:'POST',corpo:{modulo:'avisos',dados:d}});toast('Publicado no mural');await mural()}finally{if($('pub'))$('pub').disabled=false}});
 $('area').querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{if(confirm('Remover este aviso?'))tenta(async()=>{await q('/rest/v1/content?id=eq.'+b.dataset.x,{metodo:'DELETE'});await mural()})})}
// criar conta
$('nova-conta').onclick=()=>{$('cad').hidden=!$('cad').hidden;$('cfoto').innerHTML=blocoFoto('mc')};
$('criar').onclick=()=>tenta(async()=>{const f=fotoEscolhida(),prefixo=$('cp1').value.trim().toLowerCase().split('@')[0],senha=$('cs').value,nome=$('cn1').value.trim(),cargo=$('cc1').value;
 $('criar').disabled=true;try{await api('/functions/v1/cadastro',{metodo:'POST',corpo:{prefixo,senha,nome,cargo}});
 if(f){const s=await api('/auth/v1/token?grant_type=password',{metodo:'POST',corpo:{email:prefixo+'@bahiafreestyle.com.br',password:senha}});await enviaFoto(s,['mc','jurado','apresentador','dj','beatmaker'].includes(cargo)?cargo:'mc',nome,f)}
 $('cad').innerHTML=`<p><b>Conta criada:</b> ${x(prefixo)}@bahiafreestyle.com.br<br>${['organizador','jurado'].includes(cargo)?'Ela funciona depois da aprovação do administrador geral.':'Você já pode entrar.'}</p>`}finally{if($('criar'))$('criar').disabled=false}});
$('entrar').onclick=()=>tenta(async()=>{S=await api('/auth/v1/token?grant_type=password',{metodo:'POST',corpo:{email:$('em').value.includes('@')?$('em').value.trim():$('em').value.trim()+'@bahiafreestyle.com.br',password:$('pw').value}});sessionStorage.setItem('bf-sessao',JSON.stringify(S));if($('lembra').checked)localStorage.setItem('bf-lembrar',JSON.stringify({s:S}));else localStorage.removeItem('bf-lembrar');$('pw').value='';await entrar()});
$('sair').onclick=sair;
renovar().then(()=>{S=sessao();if(S)tenta(entrar)});

$('mostra').onchange=e=>$('pw').type=e.target.checked?'text':'password';
$('fl').onsubmit=e=>{e.preventDefault();$('entrar').click()};$('pw').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('entrar').click()}};