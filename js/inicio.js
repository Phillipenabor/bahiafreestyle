$('hm').innerHTML=M.map(card).join('');
function proxima(){const agora=Date.now()-108e5,d=new Date(agora),P=[];
B.forEach(x=>{const h=x.q.match(/(\d+)h(\d*)/);if(!h)return;x.d.forEach(dia=>{for(let i=0;i<22;i++){const t=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()+i,+h[1],+h[2]||0);
if(new Date(t).getUTCDay()==dia&&t>agora&&!(['batalhadauneb','batalha.da.almaa'].includes(x.u)&&t<Date.UTC(2027,0,1))){P.push([t,x]);break}}})});
P.sort((a,b)=>a[0]-b[0]);const [t,x]=P[0],m=Math.floor((t-agora)/6e4);
$('nx').removeAttribute('aria-live');$('nx').innerHTML=`Próxima na agenda<b>${x.n}</b>${x.q}, ${x.l}<br>Faltam ${m/1440|0}d ${(m%1440)/60|0}h ${m%60}min ${Math.floor((t-agora)/1e3)%60}s. Confirme no Instagram antes de sair.`}
proxima();setInterval(proxima,1000);
[[B.length,'batalhas'],[M.length,'MCs'],[B.reduce((a,x)=>a+x.s,0),'seguidores somados']].forEach(([v,t])=>{const e=document.createElement('div');e.innerHTML='<b></b>'+t;$('num').append(e);const ini=performance.now();
(function f(n){const p=calmo?1:Math.min(1,(n-ini)/1400);e.firstChild.textContent=Math.round(v*p).toLocaleString('pt-BR');if(p<1)requestAnimationFrame(f)})(ini)});
$('hb').innerHTML=B.map(x=>`<a href="../batalhas/index.html"><img loading="lazy" src="${x.img}" alt=""><b>${x.n}</b><small>${x.q}</small></a>`).join('');
const anda=d=>{const c=$('hb'),fim=c.scrollLeft+c.clientWidth>=c.scrollWidth-5;c.scrollTo({left:d>0&&fim?0:c.scrollLeft+d*165,behavior:'smooth'})};$('ant').onclick=()=>anda(-1);$('prox').onclick=()=>anda(1);if(!calmo)setInterval(()=>{if(!$('hb').matches(':hover')&&!$('md').open)anda(1)},3500);