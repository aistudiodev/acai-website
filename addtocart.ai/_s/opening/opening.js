// The opening on / : our spark leaves its place in the name, goes along the shelf, is not sure for a blink, takes one story out, and that cover becomes the page.
// Loaded by the script in head.html, only when the shelf is shown. Pictures and the list of covers: covers.mjs. How the page arrives: arrive.html. Owner: C.
const D=document,R=D.documentElement,O=window.op,box=D.getElementById('opening'),$=s=>box.querySelector(s),still=R.classList.contains('opening-still');
const covers=[...box.querySelectorAll('.op-shelf a')],shelf=$('.op-shelf'),take=$('.op-take'),pic=$('.op-take img'),spark=$('.op-spark'),home=$('.op-home'),open=$('.op-open'),name=a=>a.dataset.to||'short',way=a=>a.getAttribute('href')+location.search; // the marks of a letter or an advert (?utm_…) go along
let W=innerWidth,H=innerHeight;const T0=performance.now(),net=navigator.connection||{},save=net.saveData||matchMedia('(prefers-reduced-data:reduce)').matches;
const store=(s,k,v)=>{try{return v===undefined?window[s].getItem('acai.'+k):window[s].setItem('acai.'+k,v)}catch{}},wait=ms=>new Promise(f=>setTimeout(f,ms)),once=(t,e)=>new Promise(f=>t.addEventListener(e,f,{once:true}));
const site=D.querySelector('script[src*="/_s/site.js"]'),track=(n,to)=>site&&import(site.src).then(m=>m.track(n,{seconds:+((performance.now()-T0)/1000).toFixed(1),...to})).catch(()=>{}),to=a=>({to:a.dataset.to||'the-short-version'});
O.on=1;let chosen,left,over,held,keys,rules,moving,P;   // P: where the spark is

// ——— which one: by the weights of stories.json, none he has seen until he has seen all, the heavy one only where it loads at once ———
const seen=()=>(store('localStorage','seen')||'').split(',').filter(Boolean),remember=a=>store('localStorage','seen',[...seen().filter(x=>x!==name(a)),name(a)].join());
function draw(){
 const can=covers.filter(a=>!a.dataset.heavy||!save&&(W>=1000||net.effectiveType==='4g'&&net.downlink>=5&&navigator.deviceMemory>=4)),old=seen();
 let from=can.filter(a=>!old.includes(name(a)));if(!from.length){from=can.filter(a=>name(a)!==old.at(-1));store('localStorage','seen',old.at(-1))}
 let n=Math.random()*from.reduce((s,a)=>s+ +a.dataset.w,0);return covers.find(a=>name(a)===O.q)||from.find(a=>(n-=a.dataset.w)<0)||from[0]}
// ——— its page is fetched while the spark is still on its way ———
async function ahead(a,how){
 const k=O.land?W>=1680?'w':'l':W/H<.51?'t':O.z>1.15?'z':'p';pic.style.visibility='hidden';pic.src=`/_s/covers/${name(a)}-${k}.webp?${O.sheet.split('?')[1]||''}`;pic.decode().then(()=>pic.style.visibility='').catch(()=>{});
 if(save||!a.dataset.to)return;
 if(HTMLScriptElement.supports?.('speculationrules')){
  // the page that waits behind sees the session as it is now: first let site.js of this page read how he came here, then say how he comes there
  await Promise.race([site&&import(site.src),wait(400)]).catch(()=>{});if(left||chosen&&chosen!==a)return;store('sessionStorage','how',how);
  rules?.remove();rules=D.createElement('script');rules.type='speculationrules';rules.textContent=JSON.stringify({prerender:[{urls:[way(a)],eagerness:'immediate'}]});D.head.append(rules);return}
 try{const h=new DOMParser().parseFromString(await(await fetch(a.href)).text(),'text/html');for(const l of h.querySelectorAll('link[rel=preload]')){const c=D.importNode(l);c.href=new URL(l.getAttribute('href'),a.href);D.head.append(c)}}catch{}}

// ——— movement: worked out beforehand and handed over whole, so that a busy page underneath cannot make it stumble ———
const play=(e,k,o)=>e.animate(k,{fill:'both',...o}),mix=(a,b,t)=>a+(b-a)*t,sin=u=>Math.sin(u*Math.PI),bez=(a,b,c,d,t)=>(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d;
const at=e=>{const b=e.getBoundingClientRect();return{x:b.left+b.width/2,y:b.top,w:b.width,h:b.height,l:b.left}};
const put=p=>`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) rotate(${p.r.toFixed(1)}deg) scale(${p.s.toFixed(3)})`;
function start(){const h=at(home);P={x:h.x,y:h.y+h.h/2,s:h.w/at(spark).w,r:0};spark.style.visibility='visible';home.style.opacity=0;play(spark.firstElementChild,[{fill:'#fff',strokeWidth:0},{fill:'#16803C',strokeWidth:'5.5px'}],{duration:240})}
// from the name down to the shelf, along it, too far, "hm", back to this one
function look(a){
 const top=a.offsetParent.offsetTop,row=covers.filter(b=>b.offsetParent.offsetTop===top),c=row.indexOf(a),far=c<row.length-1?Math.min(row.length-1,c<2?c+2:c+1):c-1,B=row.map(at),me=B[c],F=B[far],p0=P,y=me.y+me.h*.03,dir=Math.sign(far-c);
 const A=650,Q=160,C=190,all=A+Q+C,n=42,S=[];
 for(let k=0;k<=n;k++){const t=k/n*all;let u,p;
  if(t<A){u=t/A;u=u<.4?u*u*1.75:1-(1-u)**2.4*2.454*.985;u=Math.min(1,Math.max(0,u));p={x:bez(p0.x,p0.x-6,B[0].x,F.x,u),y:bez(p0.y,mix(p0.y,y,.8),y,y,Math.min(1,u*1.25)),s:mix(p0.s,1,Math.min(1,u*2.5)),r:180*u}}
  else if(t<A+Q){u=sin((t-A)/Q);p={x:F.x+u*dir*3,y:y-u*3,s:1,r:180+u*18}}
  else{u=(t-A-Q)/C;const e=u*u*(3-2*u);p={x:mix(F.x,me.x,e),y:y-sin(u)*me.h*.06,s:1,r:180-90*dir*e}}
  S.push(p)}
 // the covers feel it pass, like books under a finger
 const lift=Math.min(13,me.h*.09);row.forEach((b,j)=>play(b,S.map(p=>{const d=(p.x-B[j].x)/B[j].w/1.2,g=Math.max(0,1-d*d)**2*Math.max(0,1-Math.abs(p.y-y)/(me.h*.5));return{transform:`translateY(${(-lift*g).toFixed(2)}px) rotate(${(-2.6*d*g).toFixed(2)}deg)`}}),{duration:all}));
 P=S[n];return play(spark,S.map(p=>({transform:put(p)})),{duration:all})}
// "This one, I think."
function say(){const o={duration:180,easing:'ease-out'};shelf.style.pointerEvents=chosen?'none':'';if(say.d)return;say.d=1;$('.op-b').style.visibility='visible';play($('.op-a'),[{opacity:1},{opacity:0,transform:'translateY(-.3em)'}],o);play($('.op-b'),[{opacity:0,transform:'translateY(.3em)'},{opacity:1,transform:'none'}],{...o,delay:60})}
// out of the shelf and towards him
function out(a){
 const b=at(a),t=$('.op-say').getBoundingClientRect().bottom+H*.028,free=O.here?H*.05:96,s=Math.min(.6,(H-t-free)/H),y=t+(H-t-free-s*H)*.4,x=(W-s*W)/2,z=a.offsetWidth/W,i=take.firstElementChild.style,cut=H-a.offsetHeight/z,o={duration:440};
 i.setProperty('--c',a.style.getPropertyValue('--c'));i.setProperty('--r',a.style.getPropertyValue('--r'));take.href=a.href;a.style.visibility='hidden';take.style.visibility='visible';held={x,y,s};
 play(pic,[{opacity:0},{opacity:0,offset:.3},{opacity:1,offset:.6},{opacity:1}],o);play(shelf,[{opacity:1,transform:'none'},{opacity:.25,transform:'translateY(8px) scale(.985)'}],{duration:340,easing:'ease-out',delay:80});
 if(cut>6)play(take,[{clipPath:`inset(0 0 ${cut}px round 7vw)`},{clipPath:`inset(-60px -60px -140px round 7vw)`}],{...o,easing:'cubic-bezier(.5,0,.1,1)'});
 const end={x:x+s*W-(O.land?10:5),y:y+(O.land?8:4),s:1.2,r:360};
 play(spark,[{transform:put(P),easing:'cubic-bezier(.3,0,.6,1)'},{transform:put({x:b.l+b.w*.94,y:b.y-b.h*.13,s:1.05,r:mix(P.r,360,.3)}),offset:.27,easing:'cubic-bezier(.3,0,.1,1)'},{transform:put(end)}],o);P=end;
 return moving=play(take,[{transform:`translate(${b.l}px,${b.y}px) scale(${z})`,easing:'cubic-bezier(.3,0,.6,1)'},{transform:`translate(${b.l-b.w*.04}px,${b.y-b.h*.17}px) rotate(-2.4deg) scale(${z*1.07})`,offset:.27,easing:'cubic-bezier(.3,0,.1,1)'},{transform:`translate(${x}px,${y}px) scale(${s})`}],o)}

// ——— and the cover becomes the page: with a view transition where the browser knows one across pages, by growing alone where not ———
function grow(){const h=at(home),o={duration:420,easing:'cubic-bezier(.45,0,.1,1)'};play(spark,[{transform:put(P)},{transform:put({x:h.x,y:h.y+h.h/2,s:.6,r:360})}],o);return play(take,[{transform:`translate(${held.x}px,${held.y}px) scale(${held.s})`},{transform:'none',borderRadius:0}],o).finished}
const names=()=>{take.style.viewTransitionName='story';spark.style.viewTransitionName='spark'};
// (it may set out while the cover is still coming: the last hundredths of its way are so slow that nobody sees the seam)
async function go(a,how){
 if(left)return;left=true;O.go=null;O.how=how;open.style.visibility='hidden';track('story_opened',{...to(a),place:'opening'});
 if(a.dataset.to){remember(a);store('sessionStorage','how',how);
  if(held){if('CSSViewTransitionRule'in window){names();play(spark,[{transform:put(P)},{transform:put({...P,s:1.45,r:405})},{transform:put({...P,r:450})}],{duration:1100,delay:350,iterations:Infinity,easing:'ease-in-out',fill:'none'})}else{await moving.finished;await grow()}}
  location.href=way(a);return}
 if(held&&D.startViewTransition){names();const m=D.querySelector('main .mark'),n=v=>m&&(m.style.viewTransitionName=v);
  return D.startViewTransition(()=>{end();R.classList.add('came');n('spark')}).finished.finally(()=>{R.classList.remove('came');n('')})}
 if(held){await moving.finished;await grow()}end(still?0:180)}
// the shelf goes up; the page is there
function end(ms,up){if(over)return;over=left=true;O.go=null;if(!chosen?.dataset.to){remember(covers[0]);try{sessionStorage.removeItem('acai.how')}catch{}}for(const e of D.body.children)e.inert=false;box.classList.add('going');O.end();
 if(!ms)return box.remove();play(box,up?[{transform:'none'},{transform:'translateY(-101%)'}]:[{opacity:1},{opacity:0}],{duration:ms,easing:up?'cubic-bezier(.6,0,.2,1)':'ease'}).finished.finally(()=>box.remove())}
const lift=(h='waited')=>{if(!left){chosen=null;O.how=h;still?end():end(520,true)}},skip=()=>{if(!left){track('opening_skipped');lift('skipped')}};
async function pick(a){ // a tap: this one, now
 if(left||held)return;chosen=a;O.here=1;if(still)return go(a,'picked');ahead(a,'picked');say();
 if(P){const m=new DOMMatrix(getComputedStyle(spark).transform);P={x:m.e,y:m.f,s:1,r:0}}else start();
 const b=at(a),p={x:b.x,y:b.y,s:1,r:90};await play(spark,[{transform:put(P)},{transform:put(p)}],{duration:170,easing:'cubic-bezier(.4,0,.2,1)'}).finished;P=p;out(a);await wait(400);go(a,'picked')}

async function show(){
 store('sessionStorage','opening',1);
 const quiet=()=>{for(const e of D.body.children)if(e!==box&&!/^(SCRIPT|STYLE)$/.test(e.tagName))e.inert=!over};quiet();D.addEventListener('DOMContentLoaded',quiet);
 $('.op-skip').onclick=skip;$('header a').onclick=e=>{e.preventDefault();skip()};$('.op-short').onclick=()=>pick(covers[0]);open.onclick=take.onclick=e=>{e.preventDefault();go(chosen,'picked')};
 for(const a of covers)a.onclick=e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();pick(a)}};
 // who wants to go on reading simply goes on; who goes through the covers with the keyboard chooses himself
 let y0,w=0;box.addEventListener('touchstart',e=>y0=e.touches[0].clientY,{passive:true});box.addEventListener('touchmove',e=>{if(y0-e.touches[0].clientY>70)skip()},{passive:true});box.addEventListener('wheel',e=>{if((w+=e.deltaY)>140)skip()},{passive:true});
 addEventListener('keydown',e=>{if(e.key==='Escape')skip()});box.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))keys=1});addEventListener('pagehide',()=>{if(left)end()});
 if(still){await wait(12000);if(!O.here)lift();return}
 const a=draw(),sheet=new Image,no=()=>chosen||left||keys;ahead(a,'drawn');sheet.src=O.sheet;await Promise.race([sheet.decode().catch(()=>{}),wait(900)]);await wait(Math.max(40,220-(performance.now()-T0)));if(no())return;
 if(innerHeight!==H||innerWidth!==W){W=innerWidth;H=innerHeight;R.style.setProperty('--op-h',H+'px')}
 start();const l=look(a).finished;await wait(780);if(no())return;say();await l;if(no())return;
 chosen=a;say();track('story_drawn',to(a));out(a);await wait(400);if(left)return;if(O.here)return go(a,'drawn');
 // nobody has moved yet: it does not leave by itself. The first sign, and it goes on; none, and the short version is there
 O.go=()=>go(a,'drawn');open.style.visibility='visible';play(open,[{opacity:0},{opacity:1}],{duration:200});await wait(4000);lift()}
(async()=>{try{if(D.prerendering)await once(D,'prerenderingchange');while(D.hidden)await once(D,'visibilitychange');await show()}catch(e){console.warn(e);end()}})();
