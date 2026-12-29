// avisos da semana: {data:'26/12',texto:'...'}
const br=d=>/^\d{4}-/.test(d||'')?d.split('-').reverse().join('/'):d||'';
const AVISOS=publicados('avisos').sort((a,b)=>(b.importante==='sim')-(a.importante==='sim')||String(b.data).localeCompare(String(a.data))).slice(0,8);
$('avisos').innerHTML=AVISOS.map(a=>`<article class="aviso${a.importante==='sim'?' imp':''}"><time>${br(a.data)}</time><h3>${a.importante==='sim'?'Importante: ':''}${a.titulo||'Aviso'}</h3><p>${a.texto||''}</p></article>`).join('')||'<p>Nenhum aviso nesta semana.</p>';
function semana(){
$('week').innerHTML=[1,2,3,4,5,6,0].map(d=>`<div class="day ${d==T?'on':''}"><b>${N[d]}${d==T?' (hoje)':''}</b>${B.filter(x=>x.d.includes(d)).map(x=>`<span>${x.n}<br>${parada(x.n)?'<b class="rec">'+parada(x.n)+'</b>':x.q.split(', ').pop()}</span>`).join('')}</div>`).join('');
const h=B.filter(x=>x.d.includes(T)&&!parada(x.n)).map(x=>x.n);$('hoje').textContent=h.length?'Na agenda de hoje: '+h.join(' e ')+'.':'';
}
semana();document.addEventListener('recesso',semana);