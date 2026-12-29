const igualN=(a,b)=>String(a||'').trim().toLowerCase()===String(b||'').trim().toLowerCase();
const NACIONAIS={2014:'Larício',2025:'Japa'};
const ESTADUAIS={2012:'Mirapotira',2013:'Big',2014:'Larício',2015:'Treck',2016:'Black',2017:'Bert',2018:'Chagas',2019:'Jaya',2020:'Japa',2022:'Japa',2023:'Japa',2024:'Japa',2025:'Japa',2026:'Manel'};
const jogosDe=c=>String(c||'').split(';').map(j=>j.split(/\s+x\s+/i).map(t=>t.trim())).filter(j=>j.length===2);
function resumo(nome){const eds=[],r={p:0,c:0,f:0,s:0};publicados('edicoes').forEach(e=>{const J=jogosDe(e.chave),tem=t=>igualN(t,nome),campeao=tem(e.campeao);
if(!campeao&&!J.flat().some(tem))return;r.p++;const fim=J[J.length-1]||[];let pos='Participou';
if(campeao){r.c++;pos='Campeão'}else if(fim.some(tem)){r.f++;pos='Finalista'}else if(J.length>=3&&J.slice(-3,-1).flat().some(tem)){r.s++;pos='Semifinal'}eds.push({...e,pos})});
r.eds=eds.sort((a,b)=>String(b.data).localeCompare(String(a.data)));
r.nac=Object.keys(NACIONAIS).filter(a=>igualN(NACIONAIS[a],nome));r.est=Object.keys(ESTADUAIS).filter(a=>igualN(ESTADUAIS[a],nome));return r}
// imagem 1080x1350 para postar
async function imagemCampeao(nome,linha){const c=document.createElement('canvas');c.width=1080;c.height=1350;const g=c.getContext('2d');await document.fonts.ready;
g.fillStyle='#17131f';g.fillRect(0,0,1080,1350);for(let i=0;i<4;i++){g.fillStyle=i%2?'#d81e26':'#fff';g.fillRect(0,1110+i*60,1080,60)}g.fillStyle='#12348c';g.fillRect(0,1110,360,120);
g.textAlign='center';const txt=(t,y,s,cor,f)=>{g.fillStyle=cor;do{g.font=`${s}px ${f}`;s-=4}while(g.measureText(t).width>980&&s>24);g.fillText(t,540,y)};
txt('BAHIA FREESTYLE',160,80,'#fff','Anton,Impact,sans-serif');txt('🏆',470,240,'#fff','serif');txt('CAMPEÃO',660,110,'#ffc800','Anton,Impact,sans-serif');
txt(nome,850,170,'#fff',"'Permanent Marker',cursive");txt(linha,980,52,'#ffc800',"'Work Sans',sans-serif");
const b=await new Promise(r=>c.toBlob(r,'image/png')),f=new File([b],'campeao.png',{type:'image/png'});
try{if(navigator.canShare&&navigator.canShare({files:[f]}))return await navigator.share({files:[f]})}catch(e){if(e.name==='AbortError')return}
const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='campeao.png';a.click()}
