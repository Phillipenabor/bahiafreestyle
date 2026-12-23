const limpa=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function busca(){const q=limpa($('busca').value),l=M.filter(m=>limpa(m.n+m.u).includes(q));$('mm').innerHTML=l.map(card).join('');$('qt').textContent=l.length?l.length+' MCs':'Nenhum MC com esse nome.'}
$('busca').oninput=busca;busca();