// sons gerados no navegador (originais); só tocam depois de um toque
let AC,fundo,mudo=false;try{mudo=localStorage.getItem('bf-mudo')==='1'}catch(e){}
function nota(f,ini,d,v,tipo='triangle'){const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+ini;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(DEST||AC.destination);o.start(t);o.stop(t+d)}
const AC7=[[220,261.6,329.6,392],[146.8,174.6,220,261.6],[196,246.9,293.7,349.2],[130.8,164.8,196,246.9]];
function ruido(d,v,hz){const b=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*(1-i/c.length)**3;const n=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();n.buffer=b;f.type='highpass';f.frequency.value=hz;g.gain.value=v;n.connect(f).connect(g).connect(DEST||AC.destination);n.start()}
let DEST,GM,musica=true,vol=.8;try{musica=localStorage.getItem('bf-musica')!=='0';vol=+(localStorage.getItem('bf-vol')??.8)}catch(e){}
function liga(){AC=AC||new AudioContext();AC.resume();if(!GM){GM=AC.createGain();GM.connect(AC.destination)}GM.gain.value=vol;
if(musica&&!fundo){let i=0;fundo=setInterval(()=>{if(document.hidden)return;DEST=GM;const p=i%16,ac=AC7[(i/16|0)%4];
if(p===0){ac.forEach((f,k)=>nota(f,k*.03,2.4,.035,'sine'));nota(ac[0]/2,0,.9,.1,'sine')}
if(p===10)nota(ac[0]/2,0,.5,.08,'sine');if(p===0||p===7||p===10)nota(60,0,.18,.22,'sine');if(p===4||p===12)ruido(.18,.09,1500);if(p%2===0)ruido(.04,.04,7000);
if([3,6,11,14].includes(p))nota(ac[[2,3,1,2][[3,6,11,14].indexOf(p)]]*2,0,.5,.03);i++;DEST=null},176)}return !mudo}
function para(){clearInterval(fundo);fundo=null}
const somVencedor=()=>{if(liga())[392,523,659].forEach((f,i)=>nota(f,i*.1,.25,.2))};
const somCampeao=()=>{if(liga()){[523,659,784,1047].forEach((f,i)=>nota(f,.5+i*.16,.4,.22));[523,659,784].forEach(f=>nota(f,1.2,1.2,.15))}};
function festa(nomes){const d=document.createElement('div');d.id='festa';d.innerHTML=`<div class="luz"></div>${Array.from({length:28},(_,i)=>`<i style="left:${Math.random()*100}%;animation-delay:${Math.random()*1.5}s;background:${['#ffc800','#d81e26','#fff','#3d7bff'][i%4]}"></i>`).join('')}<div class="taca">🏆</div><h2>CAMPEÃO</h2><p>${esc(nomes)}</p><button class="btn">Fechar</button>`;
document.body.append(d);d.querySelector('button').onclick=()=>{d.remove()};somCampeao()}
$('mudo').onclick=()=>{mudo=!mudo;$('mudo').textContent=mudo?'Efeitos desligados':'Efeitos ligados';try{localStorage.setItem('bf-mudo',mudo?'1':'0')}catch(e){}};
$('mudo').textContent=mudo?'Efeitos desligados':'Efeitos ligados';

const estado=()=>$('liberar').hidden=!musica||AC.state==='running';
$('mus').checked=musica;$('vol').value=vol;
$('mus').onchange=()=>{musica=$('mus').checked;try{localStorage.setItem('bf-musica',musica?'1':'0')}catch(e){}musica?liga():para();estado()};
$('vol').oninput=()=>{vol=+$('vol').value;if(GM)GM.gain.value=vol;try{localStorage.setItem('bf-vol',vol)}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
addEventListener('pagehide',para);
document.addEventListener('pointerdown',()=>{if(musica){liga();setTimeout(estado,200)}});
liga();setTimeout(estado,300);