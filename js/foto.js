const TERMO_FOTO=`DECLARAÇÃO DE AUTORIZAÇÃO PARA UTILIZAÇÃO DE FOTOGRAFIA

Declaro que sou titular dos direitos autorais patrimoniais da fotografia enviada ou que possuo autorização expressa do fotógrafo ou do legítimo titular dos direitos para utilizá-la e permitir sua publicação no Bahia Freestyle.

Declaro, ainda, que a utilização da imagem da pessoa retratada foi autorizada quando necessária, e que possuo legitimidade para realizar este envio e conceder as permissões aqui declaradas.

Autorizo o Bahia Freestyle, de forma gratuita e não exclusiva, a armazenar, reproduzir, exibir e disponibilizar esta fotografia exclusivamente para fins de identificação, divulgação e registro histórico e institucional relacionados à cultura Hip Hop e às atividades do Bahia Freestyle.

Essa autorização inclui a publicação no perfil correspondente do Elenco Baiano e em outras áreas institucionais do site, bem como os ajustes técnicos necessários à sua exibição, como redimensionamento, recorte e compressão, sem alteração que distorça o conteúdo original.

Declaro que as informações prestadas são verdadeiras, que a utilização autorizada não viola direitos de terceiros e que me comprometo a comunicar ao Bahia Freestyle qualquer contestação ou irregularidade de que venha a ter conhecimento.

Estou ciente de que a aceitação desta declaração não transfere ao Bahia Freestyle a titularidade dos direitos autorais da fotografia, nem substitui autorizações que sejam legalmente necessárias.

Reconheço que o Bahia Freestyle poderá suspender ou remover o arquivo caso seja identificada uma possível violação de direitos, recebida uma contestação fundamentada ou constatada a ausência das autorizações necessárias.

A autorização não impede que o titular legítimo dos direitos solicite a revisão ou retirada da fotografia, mediante análise da solicitação.`;
const TERMO_LOGO='Declaro que possuo autorização para enviar e permitir a publicação desta logo no Bahia Freestyle, seja por ser seu titular ou por possuir autorização de quem detém os respectivos direitos.';
const blocoFoto=tipo=>`<div class="envio"><label>${tipo==='batalha'?'Logo':'Foto'} (JPG, PNG ou WebP, opcional)<input type="file" id="arq" accept="image/jpeg,image/png,image/webp"></label><div class="termo" tabindex="0">${tipo==='batalha'?TERMO_LOGO:TERMO_FOTO}</div><label class="ver"><input type="checkbox" id="aceito"> Li e aceito a declaração</label></div>`;
// reduz no aparelho antes de enviar; um arquivo que não é imagem falha aqui
async function reduz(f){if(!['image/jpeg','image/png','image/webp'].includes(f.type))throw new Error('Use JPG, PNG ou WebP.');if(f.size>8e6)throw new Error('Imagem acima de 8 MB.');
const i=await createImageBitmap(f),k=Math.min(1,800/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/webp',.85))}
function fotoEscolhida(){const f=$('arq')&&$('arq').files[0];if(f&&!$('aceito').checked)throw new Error('Aceite a declaração para enviar a imagem.');return f}
async function enviaFoto(s,tipo,nome,f){const b=await reduz(f),caminho=s.user.id+'/'+crypto.randomUUID()+(b.type==='image/webp'?'.webp':'.png');
const r=await fetch(SB+'/storage/v1/object/fotos/'+caminho,{method:'POST',headers:{apikey:CHAVE_SB,Authorization:'Bearer '+s.access_token,'Content-Type':b.type},body:b});if(!r.ok)throw new Error('Não consegui enviar o arquivo.');
await api('/rest/v1/rpc/enviar_foto',{metodo:'POST',token:s.access_token,corpo:{p_tipo:tipo,p_nome:nome,p_caminho:caminho,p_aceite:true}})}
async function urlFoto(caminho,token){const r=await api('/storage/v1/object/sign/fotos/'+caminho,{metodo:'POST',token,corpo:{expiresIn:3600}});return SB+'/storage/v1'+r.signedURL}
