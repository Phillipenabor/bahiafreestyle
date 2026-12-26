// avisos da semana: {data:'26/12',texto:'...'}
const AVISOS=publicados('avisos').reverse().slice(0,8);
$('avisos').innerHTML=AVISOS.map(a=>`<p><b>${a.data}</b> · ${a.texto}</p>`).join('')||'<p>Nenhum aviso nesta semana.</p>';
$('week').innerHTML=[1,2,3,4,5,6,0].map(d=>`<div class="day ${d==T?'on':''}"><b>${N[d]}${d==T?' (hoje)':''}</b>${B.filter(x=>x.d.includes(d)).map(x=>`<span>${x.n}<br>${x.q.split(', ').pop()}</span>`).join('')}</div>`).join('');
const h=B.filter(x=>x.d.includes(T)).map(x=>x.n);$('hoje').textContent=h.length?'Na agenda de hoje: '+h.join(' e ')+'.':'';