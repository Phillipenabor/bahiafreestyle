const HOJE=Math.floor((Date.now()-108e5)/864e5);
const [ass,tit,exp,ctx,chaves,uso,barra]=CURIOSIDADES[HOJE%CURIOSIDADES.length];
[['cass',ass],['ctit',tit],['cexp',exp],['cctx',ctx],['cuso',uso],['cbar',barra]].forEach(([i,v])=>$(i).textContent=v);
$('ckey').innerHTML=chaves.split(', ').map(c=>`<span class="tag">${c}</span>`).join('');
