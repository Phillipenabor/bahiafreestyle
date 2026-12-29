// envia a chave pronta para aprovação, e gera a imagem do campeão
const texto=t=>{const d=document.createElement('textarea');d.innerHTML=t;return d.value.replace(/;/g,'').replace(/\s+x\s+/gi,' ').trim()};
const campeaoAtual=()=>{const u=typeof R!=='undefined'&&R&&R[R.length-1];return u&&u.jogos.length===1&&!u.livres.length&&u.jogos[0].w!=null?texto(u.jogos[0].p[u.jogos[0].w]):''};
$('chv').insertAdjacentHTML('afterend',`<div id="pub" class="dia" hidden><p><button class="btn" id="img">🏆 Compartilhar campeão</button></p><div id="pubf" hidden><h3>Publicar no histórico</h3><div class="form"><label>Batalha<select id="pbat"></select></label><label>Número da edição<input id="pnum" inputmode="numeric"></label><label>Tipo<select id="ptipo"><option>Regular</option><option>Clandestina</option><option>Aniversário</option></select></label><label>Data<input id="pdata" type="date"></label></div><button class="btn" id="penv">PUBLICAR CHAVEAMENTO</button></div></div>`);
const mostra=()=>$('pub').hidden=!campeaoAtual();new MutationObserver(mostra).observe($('chv'),{childList:true,subtree:true});mostra();
$('pnum').oninput=e=>e.target.value=e.target.value.replace(/\D/g,'').replace(/^0+/,'');
$('img').onclick=()=>imagemCampeao(campeaoAtual(),($('pbat').value||'Batalha de rima')+($('pnum').value?' · Edição '+$('pnum').value+'ª':''));
(async()=>{await renovar();const s=sessao();if(!s)return;try{const t=s.access_token,[p]=await api('/rest/v1/profiles?id=eq.'+s.user.id,{token:t}),cargos=[p.role,...(p.cargos||[])];
if(!p.ativo||!cargos.some(c=>['super_admin','admin','organizador'].includes(c)))return;
const minhas=cargos.some(c=>c==='admin'||c==='super_admin')?B.map(b=>b.n):(await api('/rest/v1/organizador_batalhas?user_id=eq.'+p.id,{token:t})).map(o=>o.batalha);
$('pbat').innerHTML=minhas.map(n=>`<option>${esc(n)}</option>`).join('');$('pubf').hidden=!minhas.length;
$('penv').onclick=async()=>{const campeao=campeaoAtual();if(!campeao||!$('pnum').value||!$('pdata').value)return toast('Informe a edição e a data',true);$('penv').disabled=true;
const chave=R.flatMap(F=>F.jogos.map(j=>j.p.map(texto).join(' x '))).join('; ');
try{await api('/rest/v1/rpc/criar_solicitacao',{metodo:'POST',token:t,corpo:{p_tipo:'inclusao',p_modulo:'edicoes',p_dados:{batalha:$('pbat').value,edicao:$('pnum').value,tipo:$('ptipo').value,data:$('pdata').value,chave,campeao},p_justificativa:'Publicado pelo chaveamento',p_alvo:null}});toast('Enviado para aprovação')}catch(e){$('penv').disabled=false;toast(e.message,true)}}}catch(e){}})();
