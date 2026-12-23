const HOJE=Math.floor((Date.now()-108e5)/864e5),[tec,prov,obj,exp,sug]=DESAFIOS[HOJE%DESAFIOS.length];
$('tec').textContent=tec.toUpperCase();$('prov').textContent='“'+prov+'”';$('obj').textContent=obj;$('exp').textContent=exp;$('sug').textContent=sug;
const K='bf-resposta-'+HOJE;
try{$('resp').value=localStorage.getItem(K)||''}catch(e){}
$('resp').oninput=()=>{try{localStorage.setItem(K,$('resp').value)}catch(e){}};
$('rev').onclick=()=>{const a=$('sug').hidden;$('sug').hidden=!a;$('rev').textContent=a?'Esconder sugestão':'Revelar sugestão';$('rev').setAttribute('aria-expanded',a)};
