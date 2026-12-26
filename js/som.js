// sons gerados no navegador (originais); só tocam depois de um toque
let AC,fundo,mudo=false;try{mudo=localStorage.getItem('bf-mudo')==='1'}catch(e){}
function nota(f,ini,d,v,tipo='triangle'){const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+ini;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}
function liga(){if(mudo)return false;AC=AC||new AudioContext();AC.resume();if(!fundo){let i=0;fundo=setInterval(()=>{nota([55,55,65,49][(i/4|0)%4],0,.3,.12,'sine');if(i%2)nota(3000,0,.03,.015,'square');i++},330)}return true}
function para(){clearInterval(fundo);fundo=null}
const somVencedor=()=>{if(liga())[392,523,659].forEach((f,i)=>nota(f,i*.1,.25,.2))};
const somCampeao=()=>{if(liga()){[523,659,784,1047].forEach((f,i)=>nota(f,.5+i*.16,.4,.22));[523,659,784].forEach(f=>nota(f,1.2,1.2,.15))}};
function festa(nomes){const d=document.createElement('div');d.id='festa';d.innerHTML=`<div class="luz"></div>${Array.from({length:28},(_,i)=>`<i style="left:${Math.random()*100}%;animation-delay:${Math.random()*1.5}s;background:${['#ffc800','#d81e26','#fff','#3d7bff'][i%4]}"></i>`).join('')}<div class="taca">🏆</div><h2>CAMPEÃO</h2><p>${esc(nomes)}</p><button class="btn">Fechar</button>`;
document.body.append(d);d.querySelector('button').onclick=()=>{d.remove();para()};somCampeao()}
$('mudo').onclick=()=>{mudo=!mudo;if(mudo)para();$('mudo').textContent=mudo?'Sons desligados':'Sons ligados';try{localStorage.setItem('bf-mudo',mudo?'1':'0')}catch(e){}};
$('mudo').textContent=mudo?'Sons desligados':'Sons ligados';
