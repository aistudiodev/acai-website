/* The golden path: real answers of our live shops (Dec 26, 2026), kept in the page, so that a tap is answered at once.
   Anything else a visitor types goes to the real assistant (here: to the live shop, with his line typed).
   GOLD[id] = { shop, at (address), color, q, photo?, cards?:[{img,name,price,note?,sizes?,on?}], list?:{title,rows:[{img,name,price,note}],total}, say }   img = file in kit/img */
const M='https://demo.addtocart.ai/merrifold',H='https://demo.addtocart.ai/hardware',X='https://demo.addtocart.ai/portside',F='https://wp-demo-en.addtocart.ai/';
export const GOLD={
 boots:{shop:'Merrifold',at:M,color:'#1f5bbd',q:'boots my daughter won’t grow out of by March',cards:[{img:'boots',name:'Kids Fleece-Lined Winter Boots',price:'$52.00',note:'Chestnut',sizes:['12','13','1','2','3']}],say:'These run up to <b>US 3</b>, so they’re the safest bet for lasting past March.'},
 tees:{shop:'Merrifold',at:M,color:'#1f5bbd',q:'2 white tees in L and 1 navy in L',list:{title:'Your list',rows:[{img:'tee-white',name:'Heavyweight Crew Tee × 2',note:'White, L',price:'$48.00'},{img:'tee-navy',name:'Heavyweight Crew Tee',note:'Navy, L',price:'$24.00'}],total:'$72.00'},say:'Both are on your list: <b>2 × White, L</b> and <b>1 × Navy, L</b>.'},
 wedding:{shop:'Merrifold',at:M,color:'#1f5bbd',q:'What do I wear to a summer wedding?',cards:[{img:'dress',name:'Satin Slip Dress',price:'$92.00',note:'Champagne'}],say:'The <b>dress</b> is the easiest wedding pick.'},
 jacket:{shop:'Merrifold',at:M,color:'#1f5bbd',q:'do you have this in L?',photo:'jacket',cards:[{img:'jacket-card',name:'Waxed-Look Cotton Field Jacket',price:'$128.00',sizes:['S','M','L','XL','2XL'],on:'L'}],say:'Yes, <b>olive, size L</b> is available.'},
 washer:{shop:'Field & Faucet',at:H,color:'#c2410c',q:'the little rubber thing inside the tap, ours drips',cards:[{img:'washers',name:'Flat Faucet Washers, 5 Sizes (20-Pack)',price:'$4.98'}],say:'A <b>faucet washer</b>. That’s usually the little rubber part that stops a drip.'},
 toilet:{shop:'Field & Faucet',at:H,color:'#c2410c',q:'my toilet won’t stop running',cards:[{img:'flapper',name:'Toilet Flapper, 2 in',price:'$5.98'}],say:'The likely fix is a <b>2 in toilet flapper</b>.'},
 fit:{shop:'Field & Faucet',at:H,color:'#c2410c',q:'will a 35 mm cartridge fit a 40 mm faucet?',cards:[{img:'cartridge',name:'Faucet Cartridge, 40 mm',price:'$15.98'}],say:'Usually no: 35 mm and 40 mm are two different sizes. <b>This is the one for 40 mm.</b>'},
 valve:{shop:'Field & Faucet',at:H,color:'#c2410c',q:'do you have this?',photo:'valve',cards:[{img:'valve-m',name:'Angle Stop Valve, 1/2 in x 3/8 in',price:'$7.48'}],say:'It’s an <b>angle stop valve</b>. Check the old one for 1/2 in at the wall and 3/8 in to the faucet.'},
 sister:{shop:'Portside',at:X,color:'#d3182a',q:'I need a gift for my sister, she is into gaming',cards:[{img:'phones-white',name:'Wireless Headphones',price:'$59.99'},{img:'console',name:'Game Console',price:'$349.00'}],say:'The <b>headphones</b> are the easy pick for casual gaming; the console is the bigger surprise.'},
 office:{shop:'Portside',at:X,color:'#d3182a',q:'headphones for a noisy office',cards:[{img:'phones-black',name:'Noise Cancelling Headphones',price:'$39.99'}],say:'Noise cancelling, <b>good for blocking office chatter</b>.'},
 cable:{shop:'Portside',at:X,color:'#d3182a',q:'what cable do I need to connect my laptop to my TV?',cards:[{img:'hdmi',name:'8K HDMI 2.1 Cable (6 ft)',price:'$12.99'}],say:'You need an <b>HDMI cable</b>.'},
 console:{shop:'Portside',at:X,color:'#d3182a',q:'will the headphones work with my game console?',cards:[{img:'phones-white',name:'Wireless Headphones',price:'$59.99'}],say:'The shop <b>doesn’t say</b> whether these work with a game console.'},
 pasta:{shop:'Sol Market',at:F,color:'#12853a',q:'I’m making pasta for 4',list:{title:'Pasta · for 4',rows:[{img:'penne',name:'Penne Pasta 500 g',note:'Covers your 400 g',price:'$2.07'},{img:'sauce',name:'Tomato Sauce × 2',note:'Covers your 17 fl oz',price:'$2.58'},{img:'onion',name:'White Pearl Onion',price:'$3.27'},{img:'garlic',name:'Garlic, 1 Head',price:'$0.34'},{img:'parmesan',name:'Parmigiano Reggiano, lb',price:'$13.45'}],total:'$21.71'},say:'Here is your list for 4. Olive oil is <b>probably at home</b>.'},
 rice:{shop:'Sol Market',at:F,color:'#12853a',q:'What can I make with chicken and rice?',cards:[{img:'dish',name:'Chicken with rice',price:'45 min',note:'And three more ideas'}],say:'Tap one to see what is missing. <b>What you have at home is not added.</b>'},
 // about us, for a page that answers for itself
 price:{shop:'Add To Cart AI',color:'#111',q:'What does it cost?',say:'<b>$49 a month</b> for 1,000 questions, $149 for 5,000, $499 for 25,000. First <b>14 days free</b>, 250 questions, no card.'},
 start:{shop:'Add To Cart AI',color:'#111',q:'How do I put it in my shop?',say:'Type your shop’s address and see it with your own products. Then a <b>plugin</b> for WooCommerce, or <b>one line</b> for Shopify and most others. ChatGPT or Claude can do it with our steps.'},
 unsure:{shop:'Add To Cart AI',color:'#111',q:'What if it doesn’t know?',say:'It says so. It answers only from <b>your products and pages</b>, and never makes one up.'},
 speaks:{shop:'Add To Cart AI',color:'#111',q:'¿Habla español?',say:'Sí. Contesta en el idioma del cliente: habla <b>nueve</b>.'},
};
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
/** A typed line that is one of ours (small differences are fine) → its id. */
export function golden(line,ids=Object.keys(GOLD)){const a=fold(line);if(a.length<4)return null;return ids.find(i=>{const b=fold(GOLD[i].q);return a===b||(a.length>11&&(b.startsWith(a)||a.startsWith(b)))})||null}
/** "casa-lumbre.com/shop" → "Casa Lumbre" */
export function shopName(t){let s=t.trim().toLowerCase().replace(/^https?:\/\//,'').replace(/^www\./,'').split(/[\/?#]/)[0];const p=s.split('.');if(p.length>1)s=p[0]==='shop'||p[0]==='store'?p[1]:p[0];return s.replace(/[-_]+/g,' ').replace(/[^\p{L}\p{N} &']/gu,'').trim().replace(/(^|\s)\p{L}/gu,m=>m.toUpperCase()).slice(0,26)}
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const STAR='<svg class="g-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4.5c.9 5 2.500 6.600 7.500 7.500-5 .9-6.600 2.500-7.500 7.500-.9-5-2.500-6.600-7.500-7.500 5-.9 6.600-2.500 7.500-7.500zM19 2.500c.35 1.900.95 2.500 2.800 2.800-1.850.35-2.450.95-2.800 2.800-.35-1.850-.95-2.450-2.800-2.800 1.850-.3 2.450-.9 2.800-2.800z"/></svg>';
const CAM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/></svg>';
let IMG=new URL('img/',import.meta.url).href;export const imgAt=p=>IMG=p;
const pic=(n,c='')=>`<img class="${c}" src="${IMG}${n}.webp" alt="" decoding="async">`;
/** The answer as HTML (the same parts as our real chat). */
export function answerHTML(g){let h='';
 if(g.cards)h+=`<div class="g-cards n${g.cards.length}">`+g.cards.map(c=>`<div class="g-card"><button type="button" class="g-pic" data-real="any" aria-label="${c.name}">${pic(c.img)}</button><div><h4>${c.name}</h4><p class="g-price">${c.price}</p>${c.note?`<p class="g-note">${c.note}</p>`:''}${c.sizes?`<p class="g-sizes">${c.sizes.map(s=>`<button type="button" data-real="size" aria-label="Size ${s}"${s===c.on?' class="on"':''}>${s}</button>`).join('')}</p>`:''}${g.cards.length<3&&/\$/.test(c.price)?'<button type="button" class="g-add" data-real="cart">Add to cart</button>':''}</div></div>`).join('')+'</div>';
 if(g.list)h+=`<div class="g-list"><p class="g-head"><b>${g.list.title}</b><small>${g.list.rows.length} matches</small></p>${g.list.rows.map(r=>`<p class="g-row">${pic(r.img)}<span>${r.name}${r.note?`<small>${r.note}</small>`:''}</span><b>${r.price}</b></p>`).join('')}<p class="g-total"><small>Est. total</small><b>${g.list.total}</b></p><button type="button" class="g-add" data-real="cart">Add all to cart</button></div>`;
 return h+`<p class="g-say">${g.say}</p>`}
/** A chat in `host`. o: { ids:[...], name?, color?, first?:id, hello?, ask?:"I’m looking for…", onAnswer?(id,g), onOwn?() (he typed something of his own)  }. Its last line, "A small sample. Try it for real", opens the window of full.js. Returns { ask(id|line), name(s), color(c), el }. */
export function chat(host,o){const ids=o.ids;let cur=GOLD[ids[0]];
 host.classList.add('g-chat');host.innerHTML=`<div class="g-top">${STAR}<div><b class="g-name">${esc(o.name||cur.shop)}</b><small>Powered by addtocart.ai</small></div></div><div class="g-log" aria-live="polite">${o.hello?`<p class="g-say">${o.hello}</p>`:''}</div><div class="g-chips" role="group" aria-label="Ask one of these"></div><form class="g-form"><input aria-label="Ask it something" placeholder="${o.ask||'I’m looking for…'}" enterkeyhint="send" autocomplete="off"><button aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button></form><button type="button" class="g-real" data-real="any">A small sample. <b>Try it for real</b></button>`;
 const log=host.querySelector('.g-log'),chips=host.querySelector('.g-chips'),nm=host.querySelector('.g-name'),inp=host.querySelector('input');let fixed=!!o.name,asked=new Set;
 const color=c=>host.style.setProperty('--g',c);color(o.color||cur.color);
 const draw=()=>{let left=ids.filter(i=>!asked.has(i));if(!left.length){asked=new Set(ids.filter(i=>GOLD[i]===cur));left=ids.filter(i=>!asked.has(i))}chips.innerHTML=left.slice(0,3).map(i=>`<button type="button" data-i="${i}">${GOLD[i].photo?CAM:''}${GOLD[i].q}</button>`).join('');};
 const add=(cls,html)=>{const d=document.createElement('div');d.className=cls;d.innerHTML=html;log.append(d);return d};
 const down=()=>{log.scrollTop=0},live=(at,q)=>`<a class="g-live" data-cta="live-shop" target="_blank" rel="noopener" href="${at}?acai_ask=${encodeURIComponent(q.replace(/’/g,"'"))}">Ask it in the live shop ↗</a>`;
 function ask(x){const id=GOLD[x]?x:golden(x,ids)||golden(x);log.replaceChildren();
  if(!id){add('g-me',esc(x));host.dataset.q=x;add('g-ans',`<p class="g-say">That one goes to the real assistant.</p><p class="g-two">${live(o.live||cur.at||X,x)}<button type="button" data-real="ask">In my shop</button></p>`);o.onOwn&&o.onOwn();return null}
  const g=cur=GOLD[id];asked.add(id);if(!fixed)nm.textContent=g.shop;if(!o.color)color(g.color);if(g.photo||!g.at)delete host.dataset.q;else host.dataset.q=g.q;if(g.at)host.dataset.at=g.at;else delete host.dataset.at;
  add('g-me',(g.photo?pic(g.photo,'g-photo'):'')+`<span>${g.q}</span>`);add('g-ans',answerHTML(g));draw();down();o.onAnswer&&o.onAnswer(id,g);return id}
 chips.onclick=e=>{const b=e.target.closest('button');b&&ask(b.dataset.i)};
 host.querySelector('form').onsubmit=e=>{e.preventDefault();const v=inp.value.trim();if(v){ask(v);inp.value=''}};
 draw();if(o.first)ask(o.first);
 return{ask,el:host,name:s=>{fixed=!!s;nm.textContent=s||cur.shop},color}}
/** Pictures of these answers, decoded before anybody taps. */
export const warm=ids=>ids.forEach(i=>{const g=GOLD[i];[...(g.cards||[]),...(g.list?g.list.rows:[])].map(c=>c.img).concat(g.photo||[]).forEach(n=>{const m=new Image;(globalThis.__warm=globalThis.__warm||[]).push(m);m.src=IMG+n+'.webp';m.decode&&m.decode().catch(()=>{})})});
