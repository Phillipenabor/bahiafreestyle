$('sort').onclick=()=>{const n=+$('sf').value,l=mix(M);
const time=(t,cls,nome)=>`<section class="canto ${cls}"><h3>${nome}</h3><div class="mc time n${n}">${t.map(card).join('')}</div></section>`;
$('vs').innerHTML=time(l.slice(0,n),'verm','Canto vermelho')+'<strong>VS</strong>'+time(l.slice(n,n*2),'azul','Canto azul')+'<button class="btn" id="luta">⚔️ BATALHA!</button><p id="res" aria-live="polite"></p>';
$('luta').onclick=()=>{const b=$('luta'),c=[...$('vs').querySelectorAll('.canto')],fim=14+(Math.random()*2|0);let k=0;b.disabled=true;$('res').textContent='Valendo...';c.forEach(x=>x.classList.remove('venceu','perdeu'));
(function gira(){c.forEach((x,i)=>x.classList.toggle('vez',i==k%2));if(k<fim){k++;return setTimeout(gira,80+k*12)}
const w=k%2;c.forEach((x,i)=>{x.classList.remove('vez');x.classList.add(i==w?'venceu':'perdeu')});const t='🏆 '+(w?'Canto azul':'Canto vermelho')+' venceu!';$('res').textContent=t;toast(t);b.disabled=false})()}};
$('sort').addEventListener('click',()=>toast('Confronto sorteado!'));