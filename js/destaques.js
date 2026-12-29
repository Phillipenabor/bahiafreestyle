// campeões dos últimos 7 dias e topo do ranking do ano
(function(){const ed=publicados('edicoes').filter(e=>e.campeao),hoje=Date.now(),link=n=>`<a class="tag" href="mc/index.html?n=${encodeURIComponent(n)}">${n}</a>`;
const semana=ed.filter(e=>hoje-Date.parse(e.data)<7*864e5&&Date.parse(e.data)<=hoje),ano=String(new Date().getFullYear()),cont={};
ed.filter(e=>String(e.data).startsWith(ano)).forEach(e=>cont[e.campeao]=(cont[e.campeao]||0)+1);const top=Object.entries(cont).sort((a,b)=>b[1]-a[1]).slice(0,3);
if(!top.length&&!semana.length)return;
$('num').insertAdjacentHTML('afterend',`<div class="dia"><h3>Campeões da semana</h3>${semana.map(e=>`<p>${link(e.campeao)} ${e.batalha||''} · ${e.edicao||''}ª</p>`).join('')||'<p>Nenhum nos últimos 7 dias.</p>'}<h3>Topo do ranking ${ano}</h3>${top.map(([n,q],i)=>`<p>${i+1}º ${link(n)} ${q} título(s)</p>`).join('')}</div>`)})();
