// chave publicável: pode ficar no código; a proteção é feita no banco (RLS)
const SB='https://ddrbepoknzccaurzgknr.supabase.co',CHAVE_SB='sb_publishable_E01HImhItpEmnCizXr4tcg_Qdb_S9TT';
async function api(caminho,{metodo='GET',corpo,token}={}){
 const h={apikey:CHAVE_SB,'Content-Type':'application/json'};if(token)h.Authorization='Bearer '+token;
 const r=await fetch(SB+caminho,{method:metodo,headers:h,body:corpo&&JSON.stringify(corpo)}),t=await r.text(),j=t?JSON.parse(t):null;
 if(!r.ok)throw new Error(j&&(j.message||j.msg||j.error_description)||'Erro '+r.status);return j}
// conteúdo vindo do banco é limpo antes de ir para a tela
const limpo=v=>typeof v==='string'?v.replace(/</g,'‹').replace(/>/g,'›').replace(/["`]/g,'”'):Array.isArray(v)?v.map(limpo):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,limpo(x)])):v;
const CUR=['ass','tit','exp','ctx','chaves','uso','barra'],DES=['tec','prov','obj','exp','sug'];
(function(){
 let linhas=[];try{linhas=limpo(JSON.parse(localStorage.getItem('bf-nuvem'))||[])}catch(e){}
 function junta(lista,modulo,conv,chave){const d=linhas.filter(l=>l.modulo===modulo).map(l=>l.dados);if(!d.length)return;
  if(d.some(x=>x.base))lista.splice(0,lista.length);
  d.forEach(x=>{const n=conv(x),i=lista.findIndex(o=>chave(o)===chave(n));i<0?lista.push(n):lista[i]=n})}
 const foto=x=>!x.img?RAIZ+'icones/192.png':/^https:\/\//.test(x.img)?x.img:RAIZ+x.img;
 const semArroba=u=>String(u||'').replace('@','');
 junta(M,'mcs',x=>({n:x.n||'',u:semArroba(x.u),img:foto(x)}),o=>o.u);
 junta(B,'batalhas',x=>({n:x.n||'',u:semArroba(x.u),s:+x.s||0,d:String(x.d??'').split(',').filter(v=>v!=='').map(Number),q:x.q||'',l:x.l||'',t:x.t||'',img:foto(x)}),o=>o.u);
 if(typeof CURIOSIDADES!=='undefined'){
  junta(CURIOSIDADES,'curiosidades',x=>CUR.map(k=>x[k]||''),o=>o[1]);
  junta(DESAFIOS,'treinos',x=>DES.map(k=>x[k]||''),o=>o[1]);
  const P=PALAVRAS.split('\n').map(l=>l.split(': '));
  junta(P,'improviso',x=>[x.palavra||'',String(x.assoc||'')],o=>o[0]);PALAVRAS=P.map(p=>p.join(': ')).join('\n')}
 api('/rest/v1/content?select=modulo,dados&order=atualizado_em&limit=2000').then(l=>localStorage.setItem('bf-nuvem',JSON.stringify(l))).catch(()=>{});
})();
