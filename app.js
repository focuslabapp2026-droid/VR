const $=s=>document.querySelector(s);
const IC={yt:'<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#f00"/><path d="M19 15l14 9-14 9z" fill="#fff"/></svg>',
 tt:'<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#000"/><path d="M28 10v18a5 5 0 1 1-5-5" stroke="#25f4ee" stroke-width="4" fill="none" transform="translate(-1.5 1)"/><path d="M28 10v18a5 5 0 1 1-5-5" stroke="#fe2c55" stroke-width="4" fill="none" transform="translate(1.5 -1)"/><path d="M28 10c.6 4 3 6.5 7 7" stroke="#fff" stroke-width="3.5" fill="none"/></svg>'};
const PRE={yt:['jfKfPfyJRdk','kJQP7kiw5Fk','9bZkp7q19f0','JGwWNGJdvx8'],tt:['6718335390845095173']};
let vr=false,wins=[],nid=1,sel=null,mode='none',hands=null,HS=[{},{}];
const eyes=[0,1].map(()=>{const e=document.createElement('div');e.className='eye';
 e.innerHTML=`<video playsinline muted autoplay></video><div class="layer"><div class="dock"><button class="ic" data-act="yt">${IC.yt}</button><button class="ic" data-act="tt">${IC.tt}</button><i class="sep"></i><button data-act="nx">⏭</button><button data-act="o-">◐−</button><button data-act="o+">◐+</button><button data-act="x">✕</button><button data-act="vr">⤢</button></div></div>`;
 $('#stage').appendChild(e);return e});
const layers=eyes.map(e=>e.querySelector('.layer')),vid=()=>eyes[0].querySelector('video');
const ew=()=>eyes[0].clientWidth,eh=()=>eyes[0].clientHeight,say=t=>{$('#st').textContent=t};
function src(type,id,eye){return type=='yt'?`https://www.youtube.com/embed/${id}?playsinline=1&autoplay=1&rel=0${eye?'&mute=1':''}`:`https://www.tiktok.com/embed/v2/${id}`}
function parse(u){let m;if(m=u.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/))return['yt',m[1]];if(m=u.match(/video\/(\d+)/))return['tt',m[1]];return null}
function open(type,id){
 const w={id:nid++,type,vid:id,i:0,x:.16+(wins.length*.05)%.2,y:.08+(wins.length*.05)%.15,w:type=='yt'?.68:.34,h:type=='yt'?.55:.8,o:1,els:[]};
 eyes.forEach((e,i)=>{const d=document.createElement('div');d.className='win';
  d.innerHTML=`<div class="grab"></div><iframe allow="autoplay; encrypted-media; fullscreen" allowfullscreen src="${src(type,id,i)}"></iframe><i class="rs"></i>`;
  layers[i].insertBefore(d,layers[i].querySelector('.dock'));w.els.push(d);if(i==0)wire(w,d)});
 wins.push(w);sel=w;render()}
function render(){const W=ew(),H=eh(),S=vr?W*.012:0;
 eyes.forEach((e,i)=>e.style.setProperty('--sx',(i?-S:S)+'px'));
 wins.forEach(w=>w.els.forEach((d,i)=>{const s=d.style;s.left=w.x*W+(i?-S:S)+'px';s.top=w.y*H+'px';s.width=w.w*W+'px';s.height=w.h*H+'px';s.opacity=w.o;s.zIndex=w===sel?3:1}))}
addEventListener('resize',()=>setTimeout(render,100));
function wire(w,d){
 const drag=(el,fn)=>el.addEventListener('pointerdown',ev=>{ev.preventDefault();sel=w;el.setPointerCapture(ev.pointerId);const W=ew(),H=eh(),sx=ev.clientX,sy=ev.clientY,o={...w};
  const mv=e=>{fn(o,(e.clientX-sx)/W,(e.clientY-sy)/H);render()};
  el.addEventListener('pointermove',mv);el.addEventListener('pointerup',()=>el.removeEventListener('pointermove',mv),{once:true})});
 drag(d.querySelector('.grab'),(o,dx,dy)=>{w.x=o.x+dx;w.y=o.y+dy});
 drag(d.querySelector('.rs'),(o,dx,dy)=>{w.w=Math.max(.15,o.w+dx);w.h=Math.max(.2,o.h+dy)});
 d.addEventListener('pointerdown',()=>{sel=w;render()},true)}
function act(a){
 if(a=='yt'||a=='tt'){const l=PRE[a];open(a,l[0])}
 else if(a=='nx'&&sel){const l=PRE[sel.type];sel.i=(sel.i+1)%l.length;sel.vid=l[sel.i];sel.els.forEach((d,i)=>d.querySelector('iframe').src=src(sel.type,sel.vid,i))}
 else if(a=='x'&&sel){sel.els.forEach(d=>d.remove());wins=wins.filter(x=>x!==sel);sel=wins[wins.length-1]||null}
 else if(a=='o+'&&sel){sel.o=Math.min(1,sel.o+.15);render()}
 else if(a=='o-'&&sel){sel.o=Math.max(.2,sel.o-.15);render()}
 else if(a=='vr')setVR(false)}
eyes.forEach(e=>e.querySelector('.dock').addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(b)act(b.dataset.act)}));
$('#go').onclick=()=>{const p=parse($('#url').value.trim());p?open(...p):say('الرابط مش يوتيوب ولا تيك توك')};
async function setVR(on){vr=on;document.body.classList.toggle('vr',on);setTimeout(render,150)}
async function full(){try{await document.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){}}
$('#vrb').onclick=()=>{full();setVR(true)};
/* الكاميرا */
let camOK=false;
async function cam(){
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){say('المتصفح ده مش بيدعم الكاميرا. جرب Chrome أو Safari.');return false}
 let err;
 for(const c of [{video:{facingMode:{exact:'environment'}}},{video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}},{video:true}]){
  try{const s=await navigator.mediaDevices.getUserMedia({...c,audio:false});
   eyes.forEach(e=>{const v=e.querySelector('video');v.srcObject=s;v.play().catch(()=>{})});camOK=true;say('');return true}catch(e){err=e}}
 say(err&&err.name=='NotAllowedError'?'الكاميرا متمنعة. اسمح لها من إعدادات المتصفح أو افتح الصفحة في نافذة كاملة، وبعدين اضغط 📷.':'الكاميرا مش بتفتح ('+(err&&err.name)+'). اضغط 📷 تاني.');return false}
$('#camb').onclick=async()=>{if(await cam()&&!hands&&mode=='none')initHands()};
async function begin(v){$('#start').remove();document.body.classList.add('run');full();if(v)setVR(true);if(await cam())initHands()}
$('#b1').onclick=()=>begin(false);$('#b2').onclick=()=>begin(true);
/* تتبع الإيد + إخفاء النوافذ وراها */
const loadScript=s=>new Promise((r,j)=>{const t=document.createElement('script');t.src=s;t.onload=r;t.onerror=j;document.head.appendChild(t)});
async function initHands(){
 try{say('بحمّل تتبع الإيد…');
  const B='https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/';
  await loadScript(B+'hands.js');
  hands=new Hands({locateFile:f=>B+f});
  hands.setOptions({maxNumHands:2,modelComplexity:0,minDetectionConfidence:.6,minTrackingConfidence:.5});
  hands.onResults(onHands);
  await Promise.race([hands.initialize(),new Promise((_,j)=>setTimeout(j,20000))]);
  mode='mp';layers.forEach(l=>l.style.webkitMaskImage=l.style.maskImage='none');
  say('اقرص بالإبهام والسبابة على النافذة');setTimeout(()=>say(''),4000);
  const v=vid(),loop=async()=>{try{if(v.readyState>=2)await hands.send({image:v})}catch(e){return skin()}requestAnimationFrame(loop)};loop()}
 catch(e){skin()}}
function skin(){if(mode=='skin')return;mode='skin';say('تتبع القرص مش متاح هنا. الإيد لسه هتظهر قدام التطبيقات، والتحكم باللمس.');skinLoop()}
const sc=document.createElement('canvas'),sx=sc.getContext('2d',{willReadFrequently:true});
function skinLoop(){if(mode!='skin')return;const v=vid();
 if(v.readyState>=2&&v.videoWidth){const W=ew(),H=eh(),cw=96,ch=Math.max(20,Math.round(96*H/W));sc.width=cw;sc.height=ch;
  const s=Math.max(W/v.videoWidth,H/v.videoHeight),sw=W/s,sh=H/s;
  sx.drawImage(v,(v.videoWidth-sw)/2,(v.videoHeight-sh)/2,sw,sh,0,0,cw,ch);
  const d=sx.getImageData(0,0,cw,ch),a=d.data;
  for(let i=0;i<a.length;i+=4){const r=a[i],g=a[i+1],b=a[i+2],cb=128-.1687*r-.3313*g+.5*b,cr=128+.5*r-.4187*g-.0813*b;
   a[i+3]=(cb>77&&cb<127&&cr>135&&cr<173&&r>95)?0:255}
  sx.putImageData(d,0,0);const u=`url(${sc.toDataURL()})`;layers.forEach(l=>l.style.webkitMaskImage=l.style.maskImage=u)}
 setTimeout(skinLoop,100)}
const D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function mp(p){const v=vid(),vw=v.videoWidth||16,vh=v.videoHeight||9,W=ew(),H=eh(),s=Math.max(W/vw,H/vh);return{x:p.x*vw*s+(W-vw*s)/2,y:p.y*vh*s+(H-vh*s)/2}}
function hull(P){P=P.slice().sort((a,b)=>a.x-b.x||a.y-b.y);const c=(o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x),h=[];
 for(const p of P){while(h.length>1&&c(h[h.length-2],h[h.length-1],p)<=0)h.pop();h.push(p)}
 const t=h.length+1;for(let i=P.length-2;i>=0;i--){const p=P[i];while(h.length>=t&&c(h[h.length-2],h[h.length-1],p)<=0)h.pop();h.push(p)}h.pop();return h}
const curs=[[],[]];
function onHands(r){
 const L=(r.multiHandLandmarks||[]).slice(0,2),W=ew(),H=eh(),S=vr?W*.012:0,er=eyes[0].getBoundingClientRect();let path='';
 curs.forEach(a=>a.forEach(c=>c.style.display='none'));
 L.forEach((lm,i)=>{const h=HS[i],q=lm.map(mp),ratio=D(lm[4],lm[8])/D(lm[0],lm[9]),p={x:(q[4].x+q[8].x)/2,y:(q[4].y+q[8].y)/2},was=h.pinch;
  h.pinch=was?ratio<.5:ratio<.32;h.p=p;
  let cx=0,cy=0;q.forEach(a=>{cx+=a.x;cy+=a.y});cx/=q.length;cy/=q.length;
  const hl=hull(q.map(a=>({x:cx+(a.x-cx)*1.22,y:cy+(a.y-cy)*1.22})));
  path+='M'+hl.map(a=>a.x.toFixed(0)+' '+a.y.toFixed(0)).join('L')+'Z';
  eyes.forEach((e,k)=>{let c=curs[k][i];if(!c){c=curs[k][i]=document.createElement('div');c.className='cur';e.appendChild(c)}
   c.style.display='block';c.className='cur'+(h.pinch?' p':'');c.style.left=p.x+(k?-S:S)+'px';c.style.top=p.y+'px'});
  if(h.pinch&&!was){const P={x:p.x+S,y:p.y};let hit=false;
   for(const b of eyes[0].querySelectorAll('[data-act]')){const r2=b.getBoundingClientRect(),x=r2.left-er.left,y=r2.top-er.top;
    if(P.x>x&&P.x<x+r2.width&&P.y>y&&P.y<y+r2.height){if(!h.cd||Date.now()-h.cd>600){h.cd=Date.now();act(b.dataset.act)}hit=true;break}}
   if(!hit)for(const w of [sel,...wins.slice().reverse()]){if(!w)continue;const r2=w.els[0].getBoundingClientRect(),x=r2.left-er.left,y=r2.top-er.top;
    if(P.x>x&&P.x<x+r2.width&&P.y>y&&P.y<y+r2.height){h.g=w;sel=w;h.dx=p.x-w.x*W;h.dy=p.y-w.y*H;render();break}}}
  if(!h.pinch)h.g=null});
 for(let i=L.length;i<2;i++){HS[i].pinch=false;HS[i].g=null}
 layers.forEach(l=>{const c=path?`path(evenodd,'M0 0H${W}V${H}H0Z ${path}')`:'none';l.style.clipPath=l.style.webkitClipPath=c});
 const a=HS[0],b=HS[1];
 if(L.length==2&&a.pinch&&b.pinch&&a.g&&a.g===b.g){const d=D(a.p,b.p);if(!a.d0){a.d0=d;a.s0={w:a.g.w,h:a.g.h}}
  const k=d/a.d0;a.g.w=Math.min(.95,Math.max(.15,a.s0.w*k));a.g.h=Math.min(.95,Math.max(.2,a.s0.h*k));render()}
 else{a.d0=0;[a,b].forEach(h=>{if(h.pinch&&h.g){h.g.x=(h.p.x-h.dx)/W;h.g.y=(h.p.y-h.dy)/H;render()}})}}
