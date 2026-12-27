// Shared by every page of addtocart.ai: the address field, links to a plan, the shelf of stories, and counting.
// Every page loads it once: <script type="module" src=/_s/site.js></script>. The page's name stands in <html data-story="the-button">.
const root=document.documentElement,story=root.dataset.story||'page',LIVE=/(^|\.)carritointeligente\.com$/.test(location.hostname);
const box=(s,k,v)=>{try{return v===undefined?s.getItem(k):v===null?s.removeItem(k):s.setItem(k,v)}catch{return null}};
export const session=(k,v)=>box(sessionStorage,'acai.'+k,v),local=(k,v)=>box(localStorage,'acai.'+k,v);

// ——— counting: small events, never what somebody wrote, no address of a shop, no e-mail ———
const Q=[];let ph=null;
// a page that waits behind another one (prerender) counts nothing before he sees it; what was not sent when he leaves goes along to the next page
const live=f=>document.prerendering?document.addEventListener('prerenderingchange',f,{once:true}):f();
live(()=>{try{for(const[n,p,t]of JSON.parse(session('late')||'[]'))Q.push([n,p,new Date(t)])}catch{}session('late',null)});
addEventListener('pagehide',()=>{if(LIVE&&!ph&&!shelf&&Q.length&&!navigator.webdriver)session('late',JSON.stringify(Q.splice(0)))});
// while the shelf of the opening is shown nothing is sent: what happens there goes along to the story that he gets, and / counts as a visit only when he stays on it
const opening=()=>root.classList.contains('opening'),shelf=opening()||!!window.op;
export function track(name,props={}){const p={story,...props};if(ph)window.posthog.capture(name,p);else{Q.push([name,p,new Date]);if(LIVE&&shelf&&!navigator.webdriver)session('late',JSON.stringify(Q))}if(!LIVE&&/[?&]debug/.test(location.search))console.log('track',name,JSON.stringify(p))}
globalThis.acaiTrack=track; // for full.js?v=cb333206
const EUROPE=/^(Europe\/|Arctic\/|Africa\/Ceuta|Asia\/(Nicosia|Famagusta)|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe|Jan_Mayen))/.test((()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{return''}})());
function count(){
 if(!LIVE||ph||navigator.webdriver)return;
 !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister opt_out_capturing opt_in_capturing identify setPersonProperties group reset get_distinct_id getFeatureFlag onFeatureFlags startSessionRecording stopSessionRecording".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
 posthog.init('phc_uwNM8w34LRZyC9MMIciBv4h6njhTnt7ci3V5NMJyW5N',{api_host:'https://us.i.posthog.com',ui_host:'https://us.posthog.com',person_profiles:'identified_only',respect_dnt:true,capture_pageview:false,capture_pageleave:true,autocapture:false,
  persistence:EUROPE?'memory':'localStorage+cookie',cross_subdomain_cookie:true,disable_session_recording:EUROPE,session_recording:{maskAllInputs:true,maskTextSelector:'.g-log,.g-name,[data-name],[data-private],textPath,.nm'}});
 /* always window.posthog: the first one is only a list that waits, and is replaced when the program arrives */
 ph=1;const w=window.posthog;w.register({story});w.register_once({first_story:story});
 session('late',null);w.capture('$pageview',{story,how:window.op?.how||how(),language:root.lang});for(const[n,p,t]of Q.splice(0))w.capture(n,p,{timestamp:t})}
// how he came to this page: drawn = the opening chose it, picked = he chose it, direct = a link or the address
let came;const how=()=>came||(came=session('how')||'direct',session('how',null),came);how();
const idle=f=>'requestIdleCallback'in window?requestIdleCallback(f,{timeout:4000}):setTimeout(f,1200);
const ready=()=>document.readyState==='complete'?idle(count):addEventListener('load',()=>idle(count));
live(()=>opening()?document.addEventListener('opened',ready,{once:true}):ready());

// ——— the address of a shop: <form data-see><input name="shop"></form> on any page leads to /try/, which starts because he pressed ———
// The page may listen to 'see' on the form (detail.shop) and call preventDefault() to play its own exit first, then call see(shop).
export const clean=v=>v.trim().replace(/^https?:\/\//i,'').replace(/^www\./i,'').replace(/[/?#].*$/,'').toLowerCase();
export const valid=v=>/^[^\s@.]+(\.[^\s@.]+)*\.[a-z\u00a1-\uffff]{2,}$/i.test(clean(v));
export function see(shop,place='page'){track('shop_address_typed',{place});session('see',JSON.stringify({shop:clean(shop),from:story,t:Date.now()}));go('/probar/')}
export function go(url,h){if(h)session('how',h);location.href=url}
document.addEventListener('submit',e=>{const f=e.target;if(!f.matches||!f.matches('form[data-see]'))return;e.preventDefault();
 const i=f.querySelector('input'),n=f.querySelector('[data-hint]')||document.getElementById(i.getAttribute('aria-describedby')||'');
 if(!valid(i.value)){i.setAttribute('aria-invalid','true');if(n){n.dataset.was??=n.textContent;n.textContent='La dirección de tu tienda, como tutienda.com'}i.focus();return}
 i.removeAttribute('aria-invalid');if(n&&n.dataset.was)n.textContent=n.dataset.was;
 if(f.dispatchEvent(new CustomEvent('see',{bubbles:true,cancelable:true,detail:{shop:i.value}})))see(i.value,f.dataset.see||'page')});

// ——— links ———  data-plan="starter|growth|professional" on a price; data-cta="…" on any other link worth counting
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a,button');if(!a)return;
 if(a.dataset.plan)track('plan_clicked',{plan:a.dataset.plan});else if(a.dataset.cta)track('link_clicked',{link:a.dataset.cta});
 if(a.dataset.story!==undefined&&a.tagName==='A'){track('story_opened',{to:a.dataset.story||'the-short-version',place:a.dataset.place||'shelf'});session('how','picked')}});

// ——— try it for real ———  data-real="cart|size|photo|any" on whatever a sample cannot do; data-q and data-at (the question, the live shop) on it or around it
export const real=o=>import('/_s/full.js?v=cb333206').then(m=>m.open(o));
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-real]');if(!t)return;e.preventDefault();real({why:t.dataset.real,q:t.closest('[data-q]')?.dataset.q,at:t.closest('[data-at]')?.dataset.at})});
// a line that he writes into a sample's own box goes along to the real one
document.addEventListener('submit',e=>{const f=e.target;if(!f.matches||!f.matches('form[data-ask-real]'))return;e.preventDefault();const i=f.querySelector('input'),q=i.value.trim().replace(/\s+/g,' ').slice(0,200);if(!q)return i.focus();track('assistant_asked',{kind:'own'});i.value='';i.blur();real({why:'ask',q,at:f.closest('[data-at]')?.dataset.at})});
if(!/^(page|stories|try|probar|the-button)$/.test(story))addEventListener('scroll',()=>import('/_s/full.js?v=cb333206').then(m=>m.near()),{once:true,passive:true});

// ——— how far he reads ———
const far=new Set;addEventListener('scroll',()=>{const p=(scrollY+innerHeight)/document.documentElement.scrollHeight*100;for(const s of[25,50,75,95])if(p>=s&&!far.has(s)){far.add(s);track('read_to',{percent:s})}},{passive:true});
