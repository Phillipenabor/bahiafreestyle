let tt;function toast(t,erro){const e=$('toast');e.textContent=(erro?'⚠️ ':'✅ ')+t;e.className='on'+(erro?' erro':'');clearTimeout(tt);tt=setTimeout(()=>e.className='',2600)}
function menu(o){$('nav').classList.toggle('open',o);$('mb').setAttribute('aria-expanded',o);$('mb').textContent=o?'✖ Fechar':'☰ Menu'}
$('mb').onclick=()=>menu(!$('nav').classList.contains('open'));
function modal(x){$('md').innerHTML=`<img loading="lazy" src="${x.img}" alt=""><h3>${x.n}</h3>${x.q?`<p>📅 ${x.q}<br>📍 ${x.l}</p>`:''}<p><a href="https://instagram.com/${x.u}" target="_blank" rel="noopener">📸 @${x.u}</a></p><form method="dialog"><button class="btn">Fechar</button></form>`;$('md').showModal()}
document.addEventListener('click',e=>{const a=e.target.closest('.mc a, article img, article h3');if(!a)return;const t=a.closest('article')||a;
const x=t.dataset.u?B.find(b=>b.u==t.dataset.u):M.find(m=>t.href&&t.href.endsWith('/'+m.u))||B.find(b=>t.textContent.includes(b.n));if(x){e.preventDefault();modal(x)}});
addEventListener('scroll',()=>{$('fx').style.transform=`translateY(${scrollY*.35}px)`;$('topo').hidden=scrollY<400},{passive:true});$('topo').onclick=()=>scrollTo({top:0,behavior:'smooth'});