const limpa=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function busca(){const l=NOMES.filter(n=>limpa(n).includes(limpa($('busca').value)));$('mm').innerHTML=etiquetas(l);$('qt').textContent=l.length?l.length+' MCs':'Nenhum MC com esse nome.'}
$('busca').oninput=busca;busca();