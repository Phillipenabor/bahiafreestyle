// escolha de MCs do Elenco
const caixa=$('cnomes'),linhas=()=>caixa.value.split('\n').map(t=>t.trim()).filter(Boolean);
caixa.insertAdjacentHTML('beforebegin','<input id="acha" type="search" placeholder="Buscar MC no Elenco" aria-label="Buscar MC no Elenco"><div id="elenco-chave"></div>');
const sem=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function lista(){const tem=linhas().map(sem);$('elenco-chave').innerHTML=NOMES.filter(n=>sem(n).includes(sem($('acha').value))).map(n=>`<button type="button" class="pessoa" aria-pressed="${tem.includes(sem(n))}" data-n="${esc(n)}"><i>${esc(n[0])}</i>${esc(n)}</button>`).join('')||'<p>Nenhum MC com esse nome.</p>'}
$('elenco-chave').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=b.dataset.n,l=linhas(),i=l.findIndex(t=>sem(t)===sem(n));i<0?l.push(n):l.splice(i,1);caixa.value=l.join('\n');lista()};
$('acha').oninput=caixa.oninput=lista;lista();
// chave em árvore: cada jogo fica no meio dos dois que o alimentam
function arvore(){const c=$('chv');if(c.querySelector('.arvore')||!c.querySelector('h3'))return;const a=document.createElement('div');a.className='arvore';let lista,antes=[],depois=[];
[...c.children].forEach(el=>{if(el.tagName==='H3'){const f=document.createElement('div');f.className='fase';lista=document.createElement('div');lista.className='lista';const camp=el.textContent.includes('Campeão');
if(camp){f.innerHTML='<h3>Campeão</h3>';lista.innerHTML='<div class="no"><div class="jogo campeao"></div></div>';lista.querySelector('.campeao').textContent=el.textContent.split(':')[1];el.remove()}else f.append(el);f.append(lista);a.append(f)}
else if(el.classList.contains('jogo')){const no=document.createElement('div');no.className='no';if(el.querySelector('[data-r]'))el.classList.add('livre');no.append(el);lista.append(no)}else(lista?depois:antes).push(el)});
c.replaceChildren(...antes,a,...depois);ligar(a)}
// só desenha a ligação quando a fase seguinte vem mesmo destes dois jogos
function ligar(a){const F=[...a.querySelectorAll('.lista')].map(l=>[...l.children]);for(let i=0;i+1<F.length;i++){const de=F[i],para=F[i+1],nomes=n=>[...n.querySelectorAll('button')].map(b=>b.textContent),ven=n=>n.querySelector('.win')?.textContent,camp=para[0].querySelector('.campeao');
if(camp){if(de.length===1){de[0].classList.add('sai');para[0].classList.add('entra-no')}continue}
if(de.length!==para.length*2)continue;para.forEach((p,k)=>{const par=[de[2*k],de[2*k+1]];if(par.every(d=>nomes(p).includes(ven(d)))){par[0].classList.add('sai','desce');par[1].classList.add('sai','sobe');p.classList.add('entra-no')}})}}
new MutationObserver(arvore).observe($('chv'),{childList:true});arvore();

// desfazer o último toque na chave
let passos=[];$('chv').insertAdjacentHTML('beforebegin','<p><button type="button" class="btn" id="desf" disabled>Desfazer</button></p>');
const atualizaDesf=()=>$('desf').disabled=!passos.length;
$('chv').addEventListener('click',e=>{if(e.target.closest('button')&&R){passos.push(JSON.stringify(R));atualizaDesf()}},true);
['cgo','limpa'].forEach(i=>$(i).addEventListener('click',()=>{passos=[];atualizaDesf()}));
$('desf').onclick=()=>{if(!passos.length)return;R=JSON.parse(passos.pop());desenha();atualizaDesf()};