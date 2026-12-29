const SB='https://ddrbepoknzccaurzgknr.supabase.co',CHAVE_SB='sb_publishable_E01HImhItpEmnCizXr4tcg_Qdb_S9TT';
async function api(caminho,{metodo='GET',corpo,token}={}){const h={apikey:CHAVE_SB,'Content-Type':'application/json'};if(token)h.Authorization='Bearer '+token;
const r=await fetch(SB+caminho,{method:metodo,headers:h,body:corpo&&JSON.stringify(corpo)}),t=await r.text(),j=t?JSON.parse(t):null;
if(!r.ok)throw new Error(j&&(j.message||j.msg||j.error_description)||'Erro '+r.status);return j}
const limpo=v=>typeof v==='string'?v.replace(/</g,'‹').replace(/>/g,'›').replace(/["`]/g,'”'):Array.isArray(v)?v.map(limpo):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,limpo(x)])):v;
try{const l=JSON.parse(localStorage.getItem('bf-lembrar'));if(l&&!sessionStorage.getItem('bf-sessao')){sessionStorage.setItem('bf-sessao',JSON.stringify(l.s));sessionStorage.setItem('bf-cargo',l.cargo||'')}}catch(e){}
function guarda(s){sessionStorage.setItem('bf-sessao',JSON.stringify(s));try{if(localStorage.getItem('bf-lembrar'))localStorage.setItem('bf-lembrar',JSON.stringify({s,cargo:sessionStorage.getItem('bf-cargo')}))}catch(e){}}
function esquece(){sessionStorage.removeItem('bf-sessao');sessionStorage.removeItem('bf-cargo');try{localStorage.removeItem('bf-lembrar')}catch(e){}}
async function renovar(){const s=sessao();if(!s||!s.refresh_token||(s.expires_at||0)*1000>Date.now()+120000)return;
try{guarda(await api('/auth/v1/token?grant_type=refresh_token',{metodo:'POST',corpo:{refresh_token:s.refresh_token}}))}catch(e){if(navigator.onLine!==false&&!/fetch/i.test(e.message))esquece()}}
const sessao=()=>{try{return JSON.parse(sessionStorage.getItem('bf-sessao'))}catch(e){return null}};
// dados publicados: visitantes só leem. Usa a última cópia e busca a nova em seguida.
let NUVEM=[];try{NUVEM=limpo(JSON.parse(localStorage.getItem('bf-nuvem'))||[])}catch(e){}
let ARQ=[];try{ARQ=JSON.parse(localStorage.getItem('bf-arq'))||[]}catch(e){}
const arquivado=(c,n)=>ARQ.some(a=>a.categoria===c&&a.nome.toLowerCase()===String(n).toLowerCase());
const publicados=m=>NUVEM.filter(l=>l.modulo===m).map(l=>l.dados).filter(d=>m!=='mcs'||!arquivado(d.categoria||'MC',d.n));
(function(){const u=s=>String(s||'').replace('@','');
const junta=(m,por)=>{const d=publicados(m);if(!d.length)return;const base=d.some(x=>x.base);por(d,base)};
junta('mcs',(d,base)=>{if(base){NOMES.length=0}d.forEach(x=>{if(!x.n||(x.categoria&&x.categoria!=='MC'))return;if(!NOMES.includes(x.n))NOMES.push(x.n);INSTA[x.n]=u(x.u)})});
junta('batalhas',(d,base)=>{if(base)B.length=0;d.forEach(x=>{const n={n:x.n||'',u:u(x.u),s:0,d:String(x.d??'').split(',').filter(v=>v!=='').map(Number),q:x.h&&x.d!==undefined&&x.d!==''?['domingo','segunda','terça','quarta','quinta','sexta','sábado'][+x.d].replace(/^./,c=>c.toUpperCase())+', '+x.h.replace(':','h').replace(/h00$/,'h'):x.q||'',l:[x.l,x.cidade].filter(Boolean).join(' · '),t:x.t||'',cidade:x.cidade||'',img:x.img?RAIZ+x.img:RAIZ+'icones/192.png'},i=B.findIndex(o=>o.n===n.n);i<0?B.push(n):B[i]=n})});for(let i=NOMES.length-1;i>=0;i--)if(arquivado('MC',NOMES[i]))NOMES.splice(i,1)})();
const atualiza=()=>api('/rest/v1/arquivados?select=categoria,nome&arquivado=is.true').then(a=>{localStorage.setItem('bf-arq',JSON.stringify(a));ARQ=a}).then(()=>api('/rest/v1/content?select=modulo,dados&order=atualizado_em&limit=2000').then(l=>{const novo=JSON.stringify(l),velho=localStorage.getItem('bf-nuvem')||'[]';localStorage.setItem('bf-nuvem',novo);
if(novo!==velho&&!document.querySelector('#painel,#rounds')&&!sessionStorage.getItem('bf-recarregou')){sessionStorage.setItem('bf-recarregou','1');location.reload()}else sessionStorage.removeItem('bf-recarregou')})).catch(()=>{});
atualiza();

let REC=[];try{REC=JSON.parse(localStorage.getItem('bf-rec'))||[]}catch(e){}
function parada(nome,quando=Date.now()){const r=REC.find(o=>o.batalha===nome);if(!r||r.situacao==='ativa')return '';if(r.ate&&quando>Date.parse(r.ate+'T23:59:59-03:00'))return '';
return (r.situacao==='cancelada'?'Cancelada':'Em recesso')+(r.ate?' até '+r.ate.split('-').reverse().join('/'):'')}
api('/rest/v1/recessos?select=batalha,situacao,ate').then(r=>{localStorage.setItem('bf-rec',JSON.stringify(r));REC=r;document.dispatchEvent(new Event('recesso'))}).catch(()=>{});
