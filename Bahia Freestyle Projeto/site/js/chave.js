$('cel').onclick=()=>$('cnomes').value=M.map(m=>m.n).join('\n');
let R,cfg;
$('cgo').onclick=()=>{cfg={f:+$('cf').value,n:+$('cn').value,d:+$('cd').value,r:+$('cr').value,o:+$('co').value,t:$('ct').value};
const l=mix($('cnomes').value.split('\n').map(x=>x.trim()).filter(Boolean)),q=cfg.f*cfg.n;
if(l.length<q){toast('Faltam nomes para essa chave',true);$('chv').innerHTML=`<p>Faltam nomes: essa chave precisa de ${q} e há ${l.length}.</p>`;return}
toast('Chave sorteada!');R=[];fase(Array.from({length:cfg.n},(_,i)=>esc(l.slice(i*cfg.f,(i+1)*cfg.f).join(' + '))),true,l.slice(q))};
function fase(times,sorteia,fora){const F={fora,livres:[],jogos:[]};R.push(F);
if(sorteia&&cfg.d)F.livres=mix(times);else{const t=sorteia?mix(times):times;for(let i=0;i<t.length;i+=2)F.jogos.push({p:[t[i],t[i+1]]});if(cfg.o)F.jogos=mix(F.jogos)}desenha()}
function desenha(){const nomes={16:'16 avos',8:'Oitavas',4:'Quartas',2:'Semifinal',1:'Final'};let o=`<p><b>${cfg.t}</b></p>`+(R[0].fora?.length?`<p class="m">Ficaram de fora: ${esc(R[0].fora.join(', '))}</p>`:'');
R.forEach((F,a)=>{const total=F.jogos.length+F.livres.length/2;o+=`<h3>${total==16?'Primeira fase':nomes[total]}</h3>`;
F.jogos.forEach((j,i)=>o+=`<div class="jogo">${i+1}. ${j.p.map((t,k)=>`<button class="btn ${j.w===k?'win':''}" data-a="${a}" data-i="${i}" data-k="${k}">${t}</button>`).join(' x ')}</div>`);
if(F.livres.length)o+=`<div class="jogo"><b>${F.livres[0]}</b> foi sorteado. Escolha o rival: ${F.livres.slice(1).map((t,i)=>`<button class="btn" data-r="${i+1}">${t}</button>`).join('')}</div>`});
const u=R[R.length-1];if(u.jogos.length==1&&!u.livres.length&&u.jogos[0].w!=null)o+=`<h3>🏆 Campeão: ${u.jogos[0].p[u.jogos[0].w]}</h3>`;else o+='<p class="m">Toque em quem venceu para avançar.</p>';$('chv').innerHTML=o}
$('chv').onclick=e=>{const b=e.target.closest('button');if(!b)return;const F=R[R.length-1];
if(b.dataset.r){const [a]=F.livres.splice(0,1),[c]=F.livres.splice(b.dataset.r-1,1);F.jogos.push({p:[a,c]});if(F.livres.length==2)F.jogos.push({p:F.livres.splice(0)});if(!F.livres.length&&cfg.o)F.jogos=mix(F.jogos);return desenha()}
const a=+b.dataset.a;R.length=a+1;const J=R[a].jogos;J[b.dataset.i].w=+b.dataset.k;
if(J.length>1&&!R[a].livres.length&&J.every(j=>j.w!=null))fase(J.map(j=>j.p[j.w]),cfg.r);else desenha()};

const CHAVE='bf-chave',desenhaBase=desenha;
desenha=()=>{desenhaBase();try{localStorage.setItem(CHAVE,JSON.stringify({R,cfg}))}catch(e){}};
try{const v=JSON.parse(localStorage.getItem(CHAVE));if(v&&v.R){R=v.R;cfg=v.cfg;desenhaBase()}}catch(e){}
$('limpa').onclick=()=>{R=null;$('chv').innerHTML='';try{localStorage.removeItem(CHAVE)}catch(e){}toast('Chave apagada')};
$('comp').onclick=async()=>{if(!R)return toast('Sorteie uma chave primeiro',true);
const limpo=t=>t.replace(/&#(\d+);/g,(m,c)=>String.fromCharCode(c));
const text=limpo('Bahia Freestyle - '+cfg.t+'\n'+R.map((F,a)=>'\nFase '+(a+1)+'\n'+F.jogos.map(j=>j.p.join(' x ')+(j.w!=null?' → '+j.p[j.w]:'')).join('\n')).join('\n'));
try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);toast('Chave copiada')}}catch(e){if(e.name!='AbortError')toast('Não consegui compartilhar aqui',true)}};