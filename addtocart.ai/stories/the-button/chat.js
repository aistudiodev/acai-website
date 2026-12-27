/* The assistant behind the button: one panel for the whole page. On a phone a sheet of 78 % that grows out of the button and carries it up on its edge; on a desk a panel 392 wide above the button.
   assistant({chat,GOLD,golden,warm,track}, {at, frame?, ask?, turn?, keep?}) -> {open(ctx,o), grow(), close(), step(dt), prep(ctx), lay(), edge(), s, state, phone}
   at() = where the button stands: {x: its middle, y: the floor under it, r: its radius, ride: 1 if it can stand on the sheet's edge}
   ctx = {id, ids:[golden ids], first?: id asked already, hello?: words, four?: ids as large rows, name?, color?, own?: {href, text} for words of his own} */
const CSS=/*css*/`
.pan{--k:1;position:fixed;z-index:20;left:0;right:0;bottom:0;visibility:hidden;border-radius:24px 24px 0 0;overflow:hidden;background:#f5f3ef;color:#14161c;outline:0;box-shadow:0 0 0 1px rgba(30,24,20,.07),0 -10px 40px -6px rgba(30,24,20,.22)}
.pan.up{visibility:visible;will-change:transform}.pan>.g-chat{width:100%;height:100%;border-radius:0;box-shadow:none;zoom:var(--k)}
.pan .g-top{position:relative;padding:14px 58px 7px 18px;touch-action:none;cursor:default}.pan .g-top::before{content:'';position:absolute;left:50%;top:6px;width:38px;height:4px;margin-left:-19px;border-radius:4px;background:#d5d1c8}
.pan .g-name{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pan .g-top>div{min-width:0}
.pan-x{position:absolute;right:6px;top:50%;width:48px;height:48px;margin-top:-22px;border:0;background:none;border-radius:50%;padding:0;display:grid;place-items:center;cursor:pointer;color:#4b5563;-webkit-tap-highlight-color:transparent}.pan-x svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.900;stroke-linecap:round}.pan-x:hover{color:#14161c}.pan-x:active{transform:scale(.9)}
.pan>.g-chat .g-log{flex:1 1 auto;overflow:auto;overscroll-behavior:contain;-webkit-mask:linear-gradient(#000 calc(100% - 12px),#0000);mask:linear-gradient(#000 calc(100% - 12px),#0000);padding:10px 14px 8px;gap:8px}.pan .g-ans{gap:8px}.pan .g-chips{padding:2px 14px 8px}.pan .g-photo{width:84px}.pan .n2 .g-card>div:last-child{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:3px 8px}.pan .n2 h4{flex:1 0 100%}.pan .n2 .g-price{padding:0}.pan .n2 .g-add{margin:0;height:34px}.pan .g-real{padding-bottom:calc(10px + env(safe-area-inset-bottom))}.pan .g-chips button{min-height:calc(42px/var(--k))}
.pan .g-form button{width:calc(42px/var(--k));height:calc(42px/var(--k))}.pan .g-live{display:inline-flex;align-items:center;min-height:46px;padding:0 18px;border-radius:23px;background:var(--g);color:#fff;text-decoration:none}
.pan.hi .g-chips{display:none}.pan .hiya{font-size:21px;line-height:1.25;letter-spacing:-.012em;font-weight:600}
.pan .four{display:grid;gap:8px;margin:2px 0 6px}.pan .four button{display:flex;align-items:center;gap:12px;width:100%;min-height:62px;padding:8px 14px 8px 8px;border:1px solid #e9e5dd;border-radius:17px;background:#fff;color:inherit;font:inherit;line-height:1.28;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .16s,border-color .16s}.pan .four button:active{transform:scale(.975)}
.pan .four i{flex:none;width:46px;height:46px;border-radius:11px;background:#f7f6f3;display:grid;place-items:center}.pan .four img{max-width:36px;max-height:36px;mix-blend-mode:multiply}.pan .four .t{padding-left:16px}
.pan.up .hiya,.pan.up .four button{animation:g-up .3s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(.16s + var(--i,0)*.05s)}
.pan.new .g-me{animation-delay:.12s;animation-fill-mode:both}.pan.new .g-ans>*:nth-child(1){animation-delay:.3s}.pan.new .g-ans>*:nth-child(2){animation-delay:.4s}
.pan:not(.up) .g-chat *{animation:none!important}.pan.quiet>.g-chat .g-log{overflow:hidden}
.pan-back{position:fixed;z-index:19;inset:0;background:rgba(16,12,20,.2);opacity:0;visibility:hidden;touch-action:none;cursor:default}.pan-back.up{visibility:visible;will-change:opacity}
.pan-lock{overflow:hidden}.pan-gut{scrollbar-gutter:stable}
@media(hover:hover){.pan .four button:hover{border-color:#b9b3a6}}
@media(min-width:700px){.pan{left:auto;width:392px;border-radius:24px;box-shadow:0 0 0 1px rgba(30,24,20,.07),0 10px 20px -8px rgba(30,24,20,.16),0 34px 80px -22px rgba(30,24,20,.42)}.pan .g-top{padding-top:12px;padding-bottom:10px;touch-action:auto}.pan .g-top::before{display:none}.pan-x{margin-top:-24px}.pan-back{background:none}.pan>.g-chat .g-log{padding:14px 14px 10px;gap:12px}.pan .g-ans{gap:11px}}
@media(prefers-reduced-motion:reduce){.pan *{animation:none!important;transition:none!important}}
`/*end*/;
const X='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.500 4.500l11 11M15.500 4.500l-11 11"/></svg>';
export function assistant({chat,GOLD,golden,warm,track},o){
 const d=document,R=d.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wide=matchMedia('(min-width:700px)'),vv=window.visualViewport;
 const mk=(t,c)=>{const e=d.createElement(t);e.className=c;return e},css=mk('style','');css.textContent=CSS;d.head.append(css);
 const back=mk('div','pan-back'),pan=mk('section','pan');pan.tabIndex=-1;pan.setAttribute('role','dialog');pan.setAttribute('aria-label','The assistant');d.body.append(back,pan);
 pan.style.setProperty('--k',(Math.min(1.12,o.z||1)/(o.z||1)).toFixed(4));
 let s=0,v=0,g=0,dy=0,dG=0,dv=0,st='shut',cx=null,C=null,host=null,from=null,W=0,H=0,top=0,fl=0,run=0,last=0,box=[],watch=null,auto=0;
 const me={phone:!wide.matches,el:pan,get s(){return s},get state(){return st},get growing(){return !!g},edge:()=>me.phone?Math.min(fl,fl-(fl-top)*s+dy):fl};
 /* its place, measured from the button */
 me.lay=()=>{const a=o.at(),kb=vv?Math.max(0,innerHeight-vv.height-vv.offsetTop):0;me.phone=!wide.matches;W=innerWidth;H=innerHeight;fl=a.y;
  if(me.phone){const k=kb>90?kb:0,h=Math.round(k?Math.min(H*.78,vv.height-(a.ride?a.r*2+8:14)):H*.78);pan.style.cssText+=`;height:${h}px;bottom:${k}px;right:0`;top=H-k-h;pan.style.transformOrigin=`${a.x}px ${fl-top}px`}
  else{const b=a.dock?20:Math.round(H-(a.y-2*a.r)+12),h=Math.min(660,H-b-20),r=20;top=H-b-h;pan.style.cssText+=`;height:${h}px;bottom:${b}px;right:${r}px`;pan.style.transformOrigin=`${a.x-(d.documentElement.clientWidth-r-392)}px ${a.y-a.r-top}px`}};
 const put=()=>{pan.style.transform=s===1&&!dy?'none':`translate3d(0,${dy.toFixed(1)}px,0) scale(${Math.max(.02,s).toFixed(4)})`;pan.style.opacity=Math.max(0,Math.min(1,(s-.03)/.2)).toFixed(3);back.style.opacity=Math.max(0,Math.min(1,s-Math.min(1,dy/500))).toFixed(3)};
 /* one step of time. The page that has its own clock calls it from there (o.frame) */
 me.step=dt=>{if(!g&&s===0&&!dy)return false;let live=true;if(calm){s=g;v=0;dy=dG}else{const K=g?330:460,D=g?27:44;for(let n=0;n<4;n++){const h=dt/4;v+=(K*(g-s)-D*v)*h;s+=v*h;if(!drag){dv+=(420*(dG-dy)-41*dv)*h;dy+=dv*h}}if(!g&&s<.012){s=0;v=0;dy=dv=0}}
  if(Math.abs(g-s)<.0008&&Math.abs(v)<.01&&(drag||Math.abs(dy-dG)<.2)){s=g;v=0;if(!drag)dy=dG;live=false}
  put();if(!g&&s===0){pan.classList.remove('up','new','quiet');back.classList.remove('up');live=false;o.shut&&o.shut()}return live};
 const go=()=>{if(o.frame)return o.frame();if(run)return;run=1;last=performance.now();requestAnimationFrame(function t(n){const dt=Math.min(.04,(n-last)/1000||.016);last=n;if(me.step(dt))requestAnimationFrame(t);else run=0})};
 /* the talk itself: built before it is needed, kept while he stays in the same shop */
 const said=(id,G)=>{pan.classList.remove('hi');if(!auto){pan.classList.remove('new');track('assistant_asked',{kind:'golden',id})}o.ask&&o.ask(id,G,!!auto)};
 me.prep=c=>{if(cx===c.id)return;cx=c.id;host=mk('div','');pan.replaceChildren(host);C=chat(host,{ids:c.ids,...(c.name?{name:c.name}:{}),...(c.color?{color:c.color}:{}),...(c.live?{live:c.live}:{}),ask:c.ask,onAnswer:said,onOwn:()=>{track('assistant_asked',{kind:'own'});pan.classList.remove('hi','new');/* words that are about us, not about a shop */if(c.own){const a=host.querySelector('.g-ans');a.innerHTML=`<p class="g-say">${c.own.say}</p><a class="g-live" href="${c.own.href}" data-cta="chat-own">${c.own.text}</a>`}}});
  const x=mk('button','pan-x');x.type='button';x.setAttribute('aria-label','Close');x.innerHTML=X;x.onclick=()=>me.close();host.querySelector('.g-top').append(x);warm([c.first||c.ids[0]]);pan.classList.toggle('hi',!!c.hello);
  if(c.hello){c.title&&(host.querySelector('.g-name').textContent=c.title);c.tint&&C.color(c.tint);const l=host.querySelector('.g-log'),p=mk('p','hiya'),q=mk('div','four');p.innerHTML=c.hello;c.four.forEach((id,n)=>{const G=GOLD[id],b=mk('button',''),m=((G.cards||[])[0]||((G.list||{}).rows||[])[0]||{}).img,t=mk('span',m?'':'t');b.type='button';b.style.setProperty('--i',n+1);if(m){const w=mk('i',''),im=mk('img','');im.src=o.img+m+'.webp';im.alt='';w.append(im);b.append(w)}t.textContent=G.q;b.append(t);b.onclick=()=>{C.ask(id);focus()};q.append(b)});l.replaceChildren(p,q)}
  else if(c.first){auto=1;C.ask(c.first);auto=0}};
 const focus=()=>{const i=host.querySelector('input');(matchMedia('(pointer:fine)').matches?i:pan).focus({preventScroll:true})};
 /* everything else stands still, and is out of reach for the keyboard */
 const modal=()=>{st='open';pan.classList.remove('quiet');pan.setAttribute('aria-modal','true');back.classList.add('up');if(innerWidth>R.clientWidth)R.classList.add('pan-gut');R.classList.add('pan-lock');box=[...d.body.children].filter(e=>e!==pan&&e!==back&&!(o.keep||[]).includes(e)&&!/SCRIPT|STYLE|NOSCRIPT/.test(e.tagName)&&!e.inert);box.forEach(e=>e.inert=true);focus();if(window.CloseWatcher)try{watch=new CloseWatcher;watch.onclose=()=>{watch=null;me.close()}}catch{}track('chat_opened',{place:cx})};
 me.open=(c,q={})=>{me.prep(c);warm(c.ids);from=q.from||d.activeElement;me.lay();pan.classList.add('up','new');void pan.offsetWidth;put();dG=0;if(q.quiet){st='quiet';pan.classList.add('quiet');pan.removeAttribute('aria-modal')}else modal();const l=host.querySelector('.g-log');l.scrollTop=0;if(!q.hold){g=1;C.settle(1600)}o.turn&&o.turn(1);go()};
 me.grow=()=>{if(st!=='shut'&&!g){g=1;C.settle(1600);go()}};
 me.close=()=>{if(st==='shut')return;const was=st;st='shut';g=0;dG=0;R.classList.remove('pan-lock','pan-gut');box.forEach(e=>e.inert=false);box=[];if(watch){watch.destroy();watch=null}if(was==='open'){const f=from;f&&f.isConnected&&f.focus({preventScroll:true})}else if(pan.contains(d.activeElement))d.activeElement.blur();o.turn&&o.turn(0);go()};
 /* taps on a panel that opened by itself make it his */
 pan.addEventListener('click',()=>{if(st==='quiet')modal()},true);pan.addEventListener('focusin',()=>{if(st==='quiet')modal()});
 /* beside the panel: it closes, and a field or a link that he pressed there gets his click */
 back.addEventListener('click',e=>{me.close();back.style.pointerEvents='none';const u=d.elementFromPoint(e.clientX,e.clientY);back.style.pointerEvents='';const f=u&&u.closest('input,a[href]');f&&(f.tagName==='A'?f.click():f.focus({preventScroll:true}))});addEventListener('keydown',e=>{if(e.key==='Escape'&&st!=='shut'){e.preventDefault();me.close()}});
 /* a swipe down: on its head, or anywhere if nothing above is left to read */
 let t0=null,drag=false;pan.addEventListener('touchstart',e=>{if(!me.phone||st!=='open'||e.touches.length>1)return;const t=e.touches[0],l=host.querySelector('.g-log');t0={x:t.clientX,y:t.clientY,l:l.contains(e.target)?l:null,no:!!e.target.closest('.g-form,.g-chips'),v:0,ly:t.clientY,lt:e.timeStamp}},{passive:true});
 pan.addEventListener('touchmove',e=>{if(!t0)return;const t=e.touches[0],y=t.clientY-t0.y,x=t.clientX-t0.x;if(!drag){if(t0.no||Math.abs(x)>Math.abs(y)+3||y<-5||(t0.l&&t0.l.scrollTop>1)){t0=null;return}if(y<7)return;drag=true;t0.y=t.clientY}
  if(e.cancelable)e.preventDefault();const k=Math.max(1,e.timeStamp-t0.lt);t0.v=t0.v*.5+(t.clientY-t0.ly)/k*.5;t0.ly=t.clientY;t0.lt=e.timeStamp;dy=Math.max(0,t.clientY-t0.y);dv=0;go()},{passive:false});
 const up=()=>{if(!drag){t0=null;return}drag=false;const f=dy>110||t0.v>.55;t0=null;f?me.close():go()};pan.addEventListener('touchend',up);pan.addEventListener('touchcancel',up);
 const again=()=>{if(st==='shut'&&s===0)return;me.lay();put();go()};addEventListener('resize',again);vv&&vv.addEventListener('resize',again);vv&&vv.addEventListener('scroll',again);
 return me}
