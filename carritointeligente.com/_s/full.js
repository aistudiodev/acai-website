// "Try it for real": one window that opens from every sample on our pages, from every tap that a sample cannot answer, and from the small button that stays within reach.
// It says what the whole assistant does, takes the address of his shop, and leads into our four live shops. Loaded by site.js?v=556d99a0 when it is wanted.
// (Not imported from site.js: that one loads this file, and two that name each other never agree on their version, so both would run twice.)
const track=(...a)=>globalThis.acaiTrack?.(...a);
const R=document.documentElement,ES=/^es/.test(R.lang),I=n=>`/_s/img/${n}.webp`;
const PICS={boots:'/_s/img/boots.webp?v=a5d76730',washers:'/_s/img/washers.webp?v=5ec62b87',phones:'/_s/img/phones-white.webp?v=45834346',penne:'/_s/img/penne.webp?v=94d585f6'};
const D='https://demo.addtocart.ai/',M=D+'merrifold',H=D+'hardware',X=D+'portside',F=ES?'https://wp-demo-es.addtocart.ai/':'https://wp-demo-en.addtocart.ai/';
const W=ES?{
 pill:'Pruébalo de verdad',close:'Cerrar',
 t:{any:'Esto era una muestra.',cart:'En una tienda real, ya está en el carrito.',size:'En una tienda real, esa talla va al carrito.',photo:'El de verdad mira tu foto.',ask:'Esa pregunta es para el de verdad.'},
 p:'El asistente completo conoce cada producto de una tienda.',own:'Pruébalo con la tuya',field:'La dirección de tu tienda',ph:'tutienda.com',go:'Ver mi tienda',note:'Responde con tus productos. Sin cuenta y sin tarjeta.',
 or:'O háblale en una de las nuestras',orq:'O pregúntalo en una de las nuestras',
 shops:[['Comida',F,PICS.penne,'Voy a hacer pasta para 4'],['Ropa',M,PICS.boots,'¿Qué me pongo para una boda en verano?'],['Ferretería',H,PICS.washers,'mi inodoro no para de correr'],['Electrónica',X,PICS.phones,'audífonos para una oficina ruidosa']],
 does:['Llena el carrito','Entiende fotos','Arma listas enteras','Nueve idiomas','Tu nombre, tu color','De día y de noche'],start:'Empezar gratis',free:'14 días, sin tarjeta',new:'(se abre en otra pestaña)'
}:{
 pill:'Try it for real',close:'Close',
 t:{any:'That was a small sample.',cart:'In a real shop, it’s in the cart now.',size:'In a real shop, that size goes in the cart.',photo:'The real one looks at your photo.',ask:'That question is for the real one.'},
 p:'The whole assistant knows every product of a shop.',own:'Try it with yours',field:'Your shop’s address',ph:'yourshop.com',go:'See my shop',note:'It answers with your products. No account, no card.',
 or:'Or talk to it in one of ours',orq:'Or ask it in one of ours',
 shops:[['Clothes',M,PICS.boots,'What do I wear to a summer wedding?'],['Hardware',H,PICS.washers,'my toilet won’t stop running'],['Electronics',X,PICS.phones,'headphones for a noisy office'],['Food',F,PICS.penne,'I’m making pasta for 4']],
 does:['Fills the cart','Reads photos','Writes whole lists','Nine languages','Your name, your color','Day and night'],start:'Start free',free:'14 days, no card',new:'(opens in a new tab)'
};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/** The page's own button gives its color: the window belongs to the story it opens in. */
const go=()=>document.querySelector('form[data-see]:not([data-see="real"]) button');
function dress(e){const b=go();if(!b)return;const s=getComputedStyle(b);if(!/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor)){e.style.setProperty('--go',s.backgroundColor);e.style.setProperty('--on',s.color)}}
/** His telephone may enlarge every text (Android, up to 1.3 and more): it follows up to 1.12, so that the whole window is seen at once. */
function size(e){const p=document.createElement('p');p.className='tryreal-z';p.textContent='0';document.body.append(p);const z=p.offsetHeight/100||1;p.remove();e.style.setProperty('--f',(Math.min(z,1.12)/z).toFixed(4))}
const ask=(at,q)=>`${at}?acai_ask=${encodeURIComponent(q.replace(/’/g,"'"))}`;
let box=null;
/** o: { why:'any'|'cart'|'size'|'photo'|'ask'|'pill', q?: a question to take along, at?: the live shop it belongs to, own?: true when he wrote it himself } */
export function open(o={}){
 const why=W.t[o.why]?o.why:'any',own=o.why==='ask'&&o.q;
 let shops=W.shops.map(s=>[...s]);if(o.at){const i=shops.findIndex(s=>s[1]===o.at);if(i>0)shops=[shops[i],...shops.filter((_,k)=>k!==i)];if(i>=0&&o.q)shops[0][3]=o.q}
 if(own)shops.forEach(s=>{s[3]=o.q});
 box?.remove();box=document.createElement('dialog');box.className='tryreal';box.setAttribute('aria-labelledby','tryreal-h');box.dataset.private='';dress(box);size(box);
 box.innerHTML=`<div class="tryreal-in"><button type="button" class="tryreal-x" aria-label="${W.close}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg></button>
<h2 id="tryreal-h" tabindex="-1">${W.t[why]}</h2>${own?`<p class="tryreal-q">${esc(o.q)}</p>`:`<p class="tryreal-p">${W.p}</p>`}
<form data-see="real" action="${ES?'/probar/':'/try/'}"><b>${W.own}</b><span><input name="shop" aria-label="${W.field}" aria-describedby="tryreal-n" placeholder="${W.ph}" inputmode="url" autocapitalize="none" autocorrect="off" autocomplete="url" spellcheck="false" enterkeyhint="go"><button>${W.go}</button></span><small id="tryreal-n" role="status" data-hint>${W.note}</small></form>
<h3>${own?W.orq:W.or}</h3><ul class="tryreal-s">${shops.map(([n,at,img,q],i)=>`<li${!i&&o.q&&!own?' class="it"':''}><a href="${esc(ask(at,q))}" target="_blank" rel="noopener" data-cta="real-shop" title="${esc(q)}"><i><img src="${img}" alt="" width="72" height="72" decoding="async"></i><span>${n}</span><em class="tryreal-v">${W.new}</em></a></li>`).join('')}</ul>
<ul class="tryreal-d">${W.does.map(d=>`<li>${d}</li>`).join('')}</ul>
<p class="tryreal-f"><a href="https://app.addtocart.ai/signup" data-cta="real-start">${W.start}</a><span>${W.free}</span></p></div>`;
 document.body.append(box);const b=box,shut=()=>{if(!b.open)return;b.classList.add('off');const end=()=>{b.close();b.remove();if(box===b)box=null;look()};matchMedia('(prefers-reduced-motion:reduce)').matches?end():setTimeout(end,190)};
 b.querySelector('.tryreal-x').onclick=shut;b.addEventListener('click',e=>{if(e.target===b)shut()});b.addEventListener('cancel',e=>{e.preventDefault();shut()});
 b.showModal();b.querySelector('h2').focus({preventScroll:true});
 track('real_opened',{why:o.why||'any'});look()}

// ——— the small button within reach ——— it is there while nothing else on the screen says the same: no address field, no price, no sample, no shelf; and it never lies on something he can press
let pill=null,t=[],last=0,again=0;
const SAME='form[data-see] input,[data-plan],.g-chat,[data-strip],.more,.links,[data-quiet],[data-cta="live-shop"],[data-cta^="live-"],[data-cta^="demo-"]';
/** Seen by him: on the screen, not faded out, and not behind another scene of a stage that stands still. */
const seen=e=>{const r=e.getBoundingClientRect();if(r.width<4||r.height<4||r.bottom<24||r.top>innerHeight-8||r.right<8||r.left>innerWidth-8)return false;let o=1;for(let p=e;p&&p.nodeType===1;p=p.parentElement){const s=getComputedStyle(p);if(s.visibility==='hidden'||s.display==='none')return false;o*=+s.opacity;if(o<.25)return false}
 const x=(Math.max(0,r.left)+Math.min(innerWidth,r.right))/2,y=(Math.max(0,r.top)+Math.min(innerHeight,r.bottom))/2,t=document.elementFromPoint(x,y);return!t||pill?.contains(t)||e.contains(t)||t.contains(e)};
/** A headline is not to be covered: the button waits until that has gone by. */
const head=(e,l,t,w,h)=>{const c=getComputedStyle(e),b=e.getBoundingClientRect();/* nor a speech bubble */if(b.height<96&&b.width<innerWidth*.92&&b.width>60&&parseFloat(c.borderTopLeftRadius)>5&&!/, 0\)$|transparent/.test(c.backgroundColor)&&e.textContent.trim()&&seen(e))return true;if(parseFloat(c.fontSize)<25)return false;for(const n of e.childNodes)if(n.nodeType===3&&n.data.trim()){const r=document.createRange();r.selectNodeContents(n);for(const q of r.getClientRects())if(q.right>l&&q.left<l+w&&q.bottom>t-4&&q.top<t+h+4&&seen(e))return true}return false};
/** What lies where it would stand (while it is away it waits below the screen). */
const under=()=>{const w=pill.offsetWidth,h=pill.offsetHeight,wide=innerWidth>899,l=wide?innerWidth-28-w:(innerWidth-w)/2,t=innerHeight-(wide?28:14)-h;for(const x of[-.02,.17,.34,.5,.66,.83,1.02])for(const y of[-.08,.25,.5,.75,1.05])for(const e of document.elementsFromPoint(l+w*x,Math.min(innerHeight-1,t+h*y))){if(e===pill||pill.contains(e))continue;if(head(e,l,t,w,h))return true;const c=e.closest('a,button,input,summary,label,[role=button],[data-real]');if(c&&seen(c))return true}return false};
function look(){if(!pill)return;last=Date.now();const on=!box?.open&&!document.querySelector('dialog[open]')&&scrollY>innerHeight*.45&&![...document.querySelectorAll(SAME)].some(seen)&&!under();pill.classList.toggle('on',on);pill.tabIndex=on?0:-1;pill.setAttribute('aria-hidden',!on);/* a scene may bring its own button a moment later */clearTimeout(again);if(on)again=setTimeout(look,280)}
export function near(){if(pill)return;pill=document.createElement('button');pill.type='button';pill.className='tryreal-pill';dress(pill);size(pill);pill.innerHTML=`<svg viewBox="5 5 34 34" aria-hidden="true"><path fill="currentColor" d="M20.329 9.311C20.561 8.206 20.901 7.137 21.062 6.958C21.526 6.441 22.653 6.495 23.010 7.047C23.171 7.279 23.528 8.616 23.832 10.024C24.512 13.233 25.316 15.692 25.977 16.601C27.175 18.241 29.159 19.115 34.129 20.166C36.971 20.772 37.400 21.004 37.400 21.949C37.400 22.929 36.989 23.143 34.093 23.713C31.018 24.320 28.695 24.997 27.640 25.603C25.727 26.708 24.833 28.580 23.886 33.392C23.225 36.779 23.064 37.153 22.188 37.367C21.848 37.456 21.598 37.367 21.258 37.064C20.847 36.708 20.704 36.244 20.132 33.535C19.363 29.792 18.970 28.562 18.219 27.421C17.075 25.710 14.966 24.765 9.961 23.731C7.029 23.125 6.600 22.894 6.600 21.949C6.600 21.040 7.065 20.772 9.532 20.256C12.374 19.685 14.698 19.008 15.806 18.455C18.201 17.243 18.952 15.728 20.329 9.311Z"/></svg>${W.pill}`;
 pill.onclick=()=>open({why:'pill'});document.body.append(pill);/* what is written behind it goes soft */const edge=document.createElement('div');edge.className='tryreal-edge';edge.setAttribute('aria-hidden','true');pill.after(edge);
 const go=()=>{t.forEach(clearTimeout);if(Date.now()-last>170)look();t=[180,420,800,1300].map(ms=>setTimeout(look,ms))};addEventListener('scroll',go,{passive:true});addEventListener('resize',go,{passive:true});look()}
