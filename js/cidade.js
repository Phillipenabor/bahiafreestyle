const cid=b=>b.cidade||'Salvador';
$('list').insertAdjacentHTML('beforebegin',`<label class="cid">Cidade<select id="cidade"><option value="">Todas</option>${[...new Set(B.map(cid))].sort().map(c=>`<option>${c}</option>`).join('')}</select></label>`);
function filtra(){const c=$('cidade').value;[...$('list').querySelectorAll('article')].forEach(a=>{const b=B.find(x=>x.n===a.querySelector('h3').textContent);a.hidden=!!(c&&b&&cid(b)!==c)})}
$('cidade').onchange=filtra;new MutationObserver(filtra).observe($('list'),{childList:true});