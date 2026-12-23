const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cv=$('fx'),g=cv.getContext('2d');let W,H,tinta=[],pulso=0;
function tam(){const k=devicePixelRatio||1;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*k;cv.height=H*k;g.setTransform(k,0,0,k,0,0)}
let mic={x:-99,y:-99},ult=0;const TAGS=['YO!','FLOW','RIMA','BARRA','♫','♪','SALCITY','071'];
function spray(e){const b=cv.getBoundingClientRect();mic={x:e.clientX-b.left,y:e.clientY-b.top};if(e.timeStamp-ult<110&&e.type!='pointerdown')return;ult=e.timeStamp;
tinta.push({...mic,t:TAGS[Math.random()*TAGS.length|0],c:['#ffc800','#fff','#ff5a5f','#7fb0ff'][Math.random()*4|0],g:Math.random()-.5,a:1})}
cv.onpointermove=cv.onpointerdown=spray;cv.onpointerleave=()=>mic={x:-99,y:-99};
function bandeira(x,y,w,t){const s=w/60,onda=c=>Math.sin(t/250+c/9)*3*s*c/60;g.fillStyle='#ddd';g.fillRect(x-3,y-4,3,w*1.3);
for(let c=0;c<60;c+=3){const dy=y+onda(c);for(let f=0;f<4;f++){g.fillStyle=f%2?'#d81e26':'#fff';g.fillRect(x+c*s,dy+f*10*s,3*s+1,10*s+1)}if(c<21){g.fillStyle='#12348c';g.fillRect(x+c*s,dy,3*s+1,20*s);const m=Math.max(0,7-Math.abs(c+1.5-10))*12/7;if(m){g.fillStyle='#fff';g.fillRect(x+c*s,dy+(16-m)*s,3*s+1,m*s)}}}}
addEventListener('resize',()=>{tam();if(calmo)cena(0)});tam();
function cena(t){const ceu=g.createLinearGradient(0,0,0,H);ceu.addColorStop(0,'#070b2e');ceu.addColorStop(.6,'#3b1a6e');ceu.addColorStop(1,'#d8462a');g.fillStyle=ceu;g.fillRect(0,0,W,H);
g.fillStyle='#ffc800';g.beginPath();g.arc(W*.72,H*.62,46+pulso*14,0,7);g.fill();
for(let i=0;i<W/14;i++){const a=(Math.sin(t/300+i*.7)+Math.sin(t/170+i*1.9)+2)/4*(50+pulso*60)+8;g.fillStyle=i%2?'#d81e26aa':'#ffffff55';g.fillRect(i*14,H-70-a,9,a)}
g.fillStyle='#0b0820';for(let i=0;i<W/46;i++){const a=34+(i*37%53);g.fillRect(i*46,H-a,44,a);g.fillStyle='#ffc80099';for(let j=0;j<3;j++)if((i+j+(t/900|0))%3)g.fillRect(i*46+8+j*12,H-a+10,5,7);g.fillStyle='#0b0820'}
const x=W*.86;g.fillRect(x,H-170,26,170);g.fillRect(x-48,H-150,20,150);g.fillRect(x-48,H-150,80,16);
for(let i=0,q=Math.ceil(W/66),e=W/q;i<q;i++){g.save();g.translate(e*(i+.5),H-30);g.rotate(i%2?.25:-.25);bandeira(-23,-18,46,t+i*400);g.restore()}
g.textAlign='center';tinta=tinta.slice(-60);tinta.forEach(p=>{g.save();g.globalAlpha=p.a;g.translate(p.x,p.y);g.rotate(p.g);g.font="22px 'Permanent Marker',cursive";g.fillStyle=p.c;g.fillText(p.t,0,0);g.restore();p.y-=1.2;p.a-=.02});tinta=tinta.filter(p=>p.a>0);
if(mic.x>0){g.save();g.translate(mic.x-18,mic.y-18);g.scale(1.6,1.6);g.strokeStyle='#fff';g.lineWidth=2;g.lineCap='round';g.stroke(new Path2D('M9 6a3 3 0 016 0v5a3 3 0 01-6 0zM5 11a7 7 0 0014 0M12 18v3M8 21h8'));g.restore()}pulso*=.9;
if(!calmo)requestAnimationFrame(cena)}
cena(0);