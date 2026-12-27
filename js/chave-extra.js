// escolha de MCs do Elenco
const caixa=$('cnomes'),linhas=()=>caixa.value.split('\n').map(t=>t.trim()).filter(Boolean);
caixa.insertAdjacentHTML('beforebegin','<input id="acha" type="search" placeholder="Buscar MC no Elenco" aria-label="Buscar MC no Elenco"><div id="elenco-chave"></div>');
const sem=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function lista(){const tem=linhas().map(sem);$('elenco-chave').innerHTML=NOMES.filter(n=>sem(n).includes(sem($('acha').value))).map(n=>`<button type="button" class="pessoa" aria-pressed="${tem.includes(sem(n))}" data-n="${esc(n)}"><i>${esc(n[0])}</i>${esc(n)}</button>`).join('')||'<p>Nenhum MC com esse nome.</p>'}
$('elenco-chave').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;const n=b.dataset.n,l=linhas(),i=l.findIndex(t=>sem(t)===sem(n));i<0?l.push(n):l.splice(i,1);caixa.value=l.join('\n');lista()};
$('acha').oninput=caixa.oninput=lista;lista();
// chave em árvore: agrupa cada fase em uma coluna, sem mudar a lógica do sorteio
function arvore(){const c=$('chv');if(c.querySelector('.arvore')||!c.querySelector('h3'))return;const a=document.createElement('div');a.className='arvore viva';let col,antes=[],depois=[];
[...c.children].forEach(el=>{if(el.tagName==='H3'){col=document.createElement('div');col.className='fase';col.append(el);a.append(col)}else if(el.classList.contains('jogo'))col.append(el);else(col?depois:antes).push(el)});
c.replaceChildren(...antes,a,...depois);a.scrollLeft=a.scrollWidth}
new MutationObserver(arvore).observe($('chv'),{childList:true});arvore();
