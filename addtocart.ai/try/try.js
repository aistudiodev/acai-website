// /try/: his own things on the shelf, and the assistant that knows them.
// Everything that comes from a shop or from the assistant is set as text or as an https picture, never as HTML.
// It starts by itself only when he pressed "See my shop" on a page of ours in the last two minutes; a link (?shop=) only fills the field: anybody can write such a link.
import { track, session } from '/_s/site.js?v=0664836d';

const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const API = 'https://api.addtocart.ai/public/shop-preview', SIGNUP = 'https://app.addtocart.ai/signup';
const LOOK_MS = 20000, ASK_MS = 75000, SHELF = 12, FRESH_MS = 120000;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, touch = matchMedia('(pointer:coarse)').matches;
// {s} the shop's name, {a} its address, {n} a number, {t} a time
const W = {
  h: { idle: 'Type your shop’s address.', reading: 'Reading your shop.', ready: 'Meet your assistant.' },
  p: { idle: 'Meet the assistant that knows your products. No account, no card.', reading: 'We read what every visitor of your shop can see.' },
  steps: ['Opening {a}', 'Reading what every visitor can see', 'Then it is your turn to ask'], some: '{n} products so far', still: 'Still reading. Some shops take ten seconds.',
  leftOut: 'Medicine, adult goods and weapons are not shown here.',
  hello: 'I read {n} of your products in {t}. Ask me like a customer would.', shown: 'I read {n} of your products in {t}. A customer might ask:', second: 'a second', seconds: '{n} seconds',
  only: 'For now I answer these here:', noLines: 'I read {n} of your products in {t}. In your shop I answer whatever your customers write.', shownAfter: 'In your shop it answers whatever they write.',
  thinking: 'Looking for it in {s}…', stillThinking: 'Still looking…', add: 'Add to cart', addRow: 'Add', added: 'In the cart', addedNote: 'In your shop it goes into the customer’s cart.', from: 'From {p}',
  all: 'This answer comes from your whole shop: {n} products.', part: 'This answer comes from {n} of your products. In your shop the assistant knows them all.', partSearch: 'This answer comes from {n} of your products and your shop’s own search. In your shop the assistant knows them all.',
  notFound: 'Not among the {n} products we could see from outside. In your shop the assistant knows them all.', notFoundAll: 'Not among the {n} products of your shop.',
  left: ['That was your last question for today.', 'One more question today.', '{n} more questions today.'], whose: 'We delete what we read, and your questions, {t}.', today: 'today at {t}', tomorrow: 'tomorrow at {t}',
  put: 'Put it in my shop', own: 'Start 14 days free', fix: 'Correct the address', again: 'Try again', demo: 'Or talk to it in our {k} shop',
  outside: ['From outside I saw {n} of your products. These fit:', 'From outside I only saw {n} of your products, and this is not among them. In your shop I know them all.'], askThere: 'Ask it in our {k} shop', whole: ['A first look from outside.', 'Try the whole assistant'],
  limit: {
    visitor: ['Your free questions for today are used up.', 'An assistant of your own keeps answering, you and your customers.'],
    shop: ['This shop has had its ten questions for today.', 'An assistant of your own keeps answering, you and your customers.'],
    everybody: ['Today’s free answers are used up.', 'There are new ones tomorrow. An assistant of your own starts now.'],
    shops: ['You have tried several shops.', 'You can try the next one in {n} min. Or start with your own now.'],
  },
  busy: ['We could not answer just now.', 'That is on us, not on your shop.'],
  ends: {
    off: ['We can’t show it here right now.', 'Putting it in your shop is quick: 14 days free, no card.'],
    blocked: ['We could not read this shop from outside.', 'With an account your products come in by plugin, file or API.'],
    asks_to_wait: ['This shop asks us to read slowly.', 'We respect that, so there is no answer here. In your shop it has all the time it needs.'],
    drawn_by_script: ['We could not see this shop’s products from outside.', 'With an account they come in by plugin, file or API.'],
    needs_plugin: ['From outside, this shop shows us too little.', 'It runs on WooCommerce: our plugin reads your products from inside.'],
    password: ['This shop is behind a password.', 'Here we only read what every visitor can see. With an account, your products can come in from a file.'],
    not_a_shop: ['We found nothing for sale there.', 'Type the address of the shop itself. Pages on Amazon or Instagram don’t work here.'],
    not_reached: ['Nobody answered at this address.', 'Is there a letter too many, or one missing?'],
    too_slow: ['This shop took too long to answer.', 'Here we stop after a few seconds. In your shop it has all the time it needs.'],
    pages: ['From outside we see only a few of its products.', 'That is too little for an honest answer. In your shop it reads them all.'],
  },
};
const DEMOS = {
  hardware: ['hardware', 'https://demo.addtocart.ai/hardware', /hardware|tool|plumb|faucet|build|paint|screw|ferreter|drill|garden|garten|herramient|valve|electric(al|ian)|lumber|bolt/i],
  clothes: ['clothes', 'https://demo.addtocart.ai/merrifold', /cloth|fashion|wear|apparel|boutique|dress|shirt|shoe|boot|sneaker|jacket|jean|moda|ropa|vestid|zapat|calzado|jewel|joy|kids|baby|sock|hat|bag/i],
  groceries: ['grocery', 'https://wp-demo-en.addtocart.ai/', /food|grocer|market|mart|super|organic|coffee|cafe|tea|wine|bak|deli|farm|spice|snack|colmado|comida|cocina|chocolat|cheese|fruit|vino/i],
  electronics: ['electronics', 'https://demo.addtocart.ai/portside', /./],
};

const el = (tag, cls, text, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; e.append(...kids.filter(Boolean)); return e; };
const fill = (text, v) => text.replace(/\{(\w)\}/g, (all, k) => v[k] ?? all);
const https = (url) => { try { const u = new URL(url); return u.protocol === 'https:' ? u.href : null; } catch { return null; } };
const button = (cls, text, press) => { const b = el('button', cls, text); b.type = 'button'; b.onclick = press; return b; };
/** The shop's color, darkened until white can be read on it, as our chat does. */
function readable(color) {
  if (!/^#[0-9a-f]{6}$/i.test(color || '')) return null;
  let rgb = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  const light = (c) => { const [r, g, b] = c.map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  if (light(rgb) > 0.85) return null;
  while (1.05 / (light(rgb) + 0.05) < 5.2) rgb = rgb.map((v) => Math.floor(v * 0.94));
  return `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

const box = $('.try'), form = $('.try .field'), address = $('input', form), hint = $('[data-hint]', form), h1 = $('h1'), sub = $('.lead p'), sign = $('.view b'), ways = $('.ways');
const page = $('.page'), shelf = $('.sheet'), far = $('.far'), shop = $('.shop'), chat = $('.chat'), log = $('.cb'), next = $('.cf'), field = $('input', next), send = $('button', next), whole = $('[data-whole]'), told = $('#told');
/** What runs now; an older run that still answers is told nothing. */
let run = null;
const it = { address: '', preview: null, chat: null, looked: null, goneAt: null, left: null, isToldWhose: false, asked: new Set() };

const host = () => (it.preview?.address || it.address).toLowerCase();
const name = () => it.preview?.shop?.name || nameOf(host()) || host();
const tell = (t) => { told.textContent = t; };
function state(s, title, line) { box.dataset.state = s; h1.textContent = title ?? W.h[s]; sub.textContent = line ?? W.p[s] ?? ''; }
/** Every way into sign-up carries his address; the prices below too. */
function links() {
  $$('a[data-signup]').forEach((a) => (a.href = `${SIGNUP}?website=${encodeURIComponent(host())}`));
  $$('.cost a').forEach((a) => { const u = new URL(a.href); u.searchParams.set('website', host()); a.href = u.href; });
}
const signup = (text, cls = 'go') => { const a = el('a', cls, text); a.href = `${SIGNUP}?website=${encodeURIComponent(host())}`; a.dataset.cta = 'try-signup'; return a; };
/** The demo shop that is nearest to his: by its address, its name and what it sells. */
function demo(q) {
  const said = [it.address.replace(/\.[a-z.]+$/, ''), it.preview?.shop?.name, ...(it.preview?.products || []).flatMap((p) => [p.title, p.group])].join(' ');
  const key = Object.keys(DEMOS).find((k) => DEMOS[k][2].test(said)), [kind, to] = DEMOS[key], a = el('a', '', fill(q ? W.askThere : W.demo, { k: kind }));
  a.href = q ? `${to}?acai_ask=${encodeURIComponent(q)}` : to; a.dataset.cta = `demo-${key}`; if (q) { a.target = '_blank'; a.rel = 'noopener'; a.className = 'go two'; }
  return a;
}

const money = (amount, currency) => {
  if (amount == null || !isFinite(amount)) return '';
  const region = { DOP: 'DO', MXN: 'MX', COP: 'CO', ARS: 'AR', CLP: 'CL', PEN: 'PE', EUR: 'IE', GBP: 'GB', CAD: 'CA', AUD: 'AU' }[currency] || 'US', lang = /^(DO|MX|CO|AR|CL|PE)$/.test(region) ? 'es' : 'en';
  try { return new Intl.NumberFormat(`${lang}-${region}`, { style: 'currency', currency, minimumFractionDigits: amount % 1 ? 2 : 0 }).format(amount); } catch { return amount.toLocaleString('en'); }
};
const priceOf = (p) => { const m = money(p.price, p.currency); return m && p.priceFrom ? fill(W.from, { p: m }) : m; };
const picture = (url, title) => {
  const f = el('div', 'ph'), src = https(url), none = () => f.replaceChildren(el('span', 'no1', (title.trim()[0] || '').toUpperCase()));
  if (!src) { none(); return f; }
  const i = el('img'); i.alt = ''; i.referrerPolicy = 'no-referrer'; i.decoding = 'async'; i.onerror = none; i.onload = () => shape(i); i.src = src; f.append(i);
  return f;
};
/** The shelf takes the shape of his photographs: the middle one of the first that arrive. Those of another shape stand whole in the middle. */
let ratios = [];
function shape(img) {
  const li = img.closest('.tile'); if (!li) return;
  li.ar = img.naturalWidth / img.naturalHeight; ratios.push(li.ar);
  if (ratios.length === 3 || (ratios.length < 3 && !shelf.style.getPropertyValue('--ar'))) shelf.style.setProperty('--ar', Math.min(1.15, Math.max(0.75, [...ratios].sort((a, b) => a - b)[ratios.length >> 1])).toFixed(3));
  const ar = innerWidth < 900 ? 1 : +shelf.style.getPropertyValue('--ar');
  $$('.tile', shelf).forEach((t) => t.ar && t.classList.toggle('cv', Math.abs(t.ar / ar - 1) < 0.14 && Math.abs(t.ar - 1) > 0.02));
}

// ——— the window: his name, his shelf, somebody who answers ———
const named = () => { const n = name(); $$('[data-name]').forEach((e) => (e.textContent = n)); const c = readable(it.preview?.shop?.color) || '#0F6B38'; shop.style.setProperty('--c', c); };
function open() {
  state('reading');
  delete box.dataset.talk; pinned = null; ways.replaceChildren(); next.hidden = whole.hidden = true; far.textContent = ''; ratios = []; shelf.style.removeProperty('--ar');
  shelf.replaceChildren(...Array.from({ length: SHELF }, (_, i) => { const li = el('li', 'tile wait', null, el('div', 'ph'), el('p', '', null, el('i'), el('i'))); li.style.setProperty('--i', i % 6); return li; }));
  shelf.scrollLeft = 0; page.scrollTop = 0;
  Object.assign(it, { preview: null, chat: null, looked: null, goneAt: null, left: null, isToldWhose: false, asked: new Set() });
  named(); links();
}
function stock(isDone) {
  it.preview.products.slice(0, SHELF).forEach((p, i) => {
    const li = shelf.children[i];
    if (!li?.classList.contains('wait')) return;
    li.className = 'tile new'; li.style.setProperty('--i', i % 6); li.title = p.title;
    li.replaceChildren(picture(p.image, p.title), el('p', '', null, el('span', '', p.title), el('b', '', priceOf(p))));
  });
  if (isDone) $$('.wait', shelf).forEach((li) => li.remove());
}
/** What is happening, and nothing else: a step is done when our server says so. */
function steps() {
  const o = el('ol', 'steps'), li = W.steps.map((t, i) => { const s = el('span', '', fill(t, { a: it.address })), l = el('li', i ? '' : 'now', null, el('i'), s); o.append(l); return l; }), count = el('small');
  li[1].lastChild.append(count);
  o.go = (p) => { const n = p.products.length; if (p.shop || n) { li[0].className = 'done'; li[1].className = 'now'; } if (n) { count.textContent = far.textContent = fill(W.some, { n }); } };
  o.still = () => { if (!count.textContent) count.textContent = W.still; };
  return o;
}

// ——— the chat ———
/** One turn: the question stands on top, whatever came before is above it. */
function turn(...kids) {
  const t = el('div', 'turn', null, ...kids.filter(Boolean));
  $$('.turn', log).forEach((x) => (x.style.minHeight = '')); $$('.pills, .ask1', log).forEach((x) => x.remove());
  log.append(t);
  if (log.children.length > 1) { box.dataset.talk = ''; pinned = t; t.style.minHeight = `${log.clientHeight}px`; log.scrollTo({ top: topOf(t), behavior: calm ? 'auto' : 'smooth' }); }
  return t;
}
// the shelf above gets lower when he starts to ask, and a keyboard comes and goes: the question stays on top
let pinned = null; const topOf = (t) => t.getBoundingClientRect().top - log.getBoundingClientRect().top + log.scrollTop;
new ResizeObserver(() => { if (pinned?.isConnected) { pinned.style.minHeight = `${log.clientHeight}px`; log.scrollTop = topOf(pinned); } }).observe(log);
for (const n of ['wheel', 'touchmove']) log.addEventListener(n, () => { pinned = null; }, { passive: true });
/** **bold**, and lines that begin with "- ": the only two marks that the assistant uses. */
function spoken(text) {
  const w = el('div', 'it'), bold = (e, line) => { line.split(/\*\*(.+?)\*\*/g).map((part) => part.replace(/\\([\\`*_{}[\]()#+.!|<>~-])/g, '$1')).forEach((part, i) => part && e.append(i % 2 ? el('b', '', part) : part)); return e; };
  let ul = null;
  for (const line of text.split('\n').map((l) => l.trim()).filter(Boolean)) {
    const item = /^[-•*]\s+(.*)/.exec(line);
    if (item) { if (!ul) w.append((ul = el('ul'))); ul.append(bold(el('li'), item[1])); } else { ul = null; w.append(bold(el('p'), line)); }
  }
  return w;
}
function cards(list) {
  const add = (note, p, isRow) => { const b = button('bt', isRow ? W.addRow : W.add, () => { b.disabled = true; b.textContent = isRow ? '✓' : `${W.added} ✓`; note.textContent = W.addedNote; tell(`${W.added}. ${W.addedNote}`); }); b.setAttribute('aria-label', `${W.add}: ${p.title}`); return b; };
  const why = (p) => (p.gap ? el('span', 'gap', p.gap) : p.why ? el('span', 'small', p.why) : null), was = (p) => (p.compareAtPrice > p.price ? el('s', '', money(p.compareAtPrice, p.currency)) : null);
  if (list.length === 1) { const p = list[0], note = el('span', 'small'); return el('div', 'card one', null, picture(p.image, p.title), el('div', '', null, el('b', '', p.title), el('b', '', priceOf(p), was(p))), why(p), add(note, p), note); }
  return el('div', 'card', null, ...list.map((p) => { const note = el('span', 'small'); return el('div', 'ro', null, picture(p.image, p.title), el('div', '', null, el('b', '', p.title), el('span', '', priceOf(p), was(p)), why(p), note), add(note, p, true)); }));
}
const lines = () => (it.preview?.lines || []).filter((l) => !it.asked.has(l.line));
const pills = () => { const left = lines(); if (!left.length) return null; const g = el('div', 'pills', null, ...left.map((l) => button('', l.line, () => run || press(l)))); g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Questions your customers might ask'); return g; };
/** Three lines that fit his things: our server's, and where it has fewer, lines that its own numbers answer. */
function threeLines(p) {
  const out = (p.examples || []).filter((e) => e.line && e.products?.length).slice(0, 3), es = /^es/i.test(p.shop?.language || ''), all = p.products.map((x, i) => ({ ...x, i }));
  const priced = all.filter((x) => x.price > 0).sort((a, b) => a.price - b.price);
  if (out.length < 3 && priced.length > 2) {
    const nice = [5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200, 300, 500, 750, 1000, 1500, 2000, 3000, 5000, 10000, 20000, 50000, 100000], top = nice.find((n) => n > priced[1].price), hit = priced.filter((x) => x.price < top);
    if (top && hit.length < priced.length) out.push({ line: `${es ? 'algo por menos de' : 'something under'} ${money(top, priced[0].currency)}`, products: hit.slice(-3).map((x) => x.i) });
  }
  const groups = new Map(); all.forEach((x) => x.group && groups.set(x.group, [...(groups.get(x.group) || []), x.i]));
  for (const [g, ids] of [...groups].sort((a, b) => b[1].length - a[1].length)) if (out.length < 3 && ids.length > 1 && ids.length < all.length && g.length < 28) out.push({ line: `${es ? '¿qué tienen en' : 'what do you have in'} ${g}?`, products: ids.slice(0, 3) });
  return out.map((l, i) => ({ ...l, id: i + 1 }));
}
function hello(seconds) {
  const p = it.preview, n = p.products.length; p.lines = threeLines(p);
  state('ready'); far.textContent = fill('{n} products', { n });
  log.replaceChildren(); log.scrollTop = 0;
  const text = fill(p.canAsk ? W.hello : p.lines.length ? W.shown : W.noLines, { n, t: seconds < 2 ? W.second : fill(W.seconds, { n: seconds }) });
  turn(el('p', 'it', text), pills(), p.canAsk || p.lines.length ? null : signup(W.put), p.leftOut ? el('p', 'small', W.leftOut) : null);
  // the box is always there: a shop that we may not ask still hears what we saw of it, and where the whole assistant is
  next.hidden = whole.hidden = false; whole.href = demo().href; whole.replaceChildren(`${W.whole[0]} `, el('b', '', W.whole[1]));
  tell(`${name()}. ${text}`);
  if (!touch) field.focus({ preventScroll: true });
}
/** One of the three lines. When asking is off, its products are the answer: found by our server, without words of the assistant. */
function press(l, isCounted) {
  it.asked.add(l.line);
  if (it.preview.canAsk) return ask(l.line, l);
  if (!isCounted) track('assistant_asked', { kind: 'golden', id: l.id });
  const found = l.products.map((n) => it.preview.products[n]).filter(Boolean).slice(0, 3), left = lines().length;
  turn(el('p', 'me', l.line), cards(found), el('p', 'small', W.shownAfter), pills(), left ? null : signup(W.put));
  tell(found.map((p) => `${p.title}, ${priceOf(p)}`).join('; '));
}
function standsOn(s) {
  const { products: n = 0, isAll, asksShop } = it.looked || {}, out = [];
  if (n) out.push(fill(s === 'not_found' ? (isAll ? W.notFoundAll : W.notFound) : isAll ? W.all : asksShop ? W.partSearch : W.part, { n: n.toLocaleString('en') }));
  if (it.left != null && it.left <= 2) out.push(fill(W.left[it.left], { n: it.left }));
  if (it.goneAt && !it.isToldWhose) {
    const at = new Date(it.goneAt), time = new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(at).replace(/\s/g, '\u00a0'); it.isToldWhose = true;
    out.push(fill(W.whose, { t: fill(at.toDateString() === new Date().toDateString() ? W.today : W.tomorrow, { t: time }) }));
  }
  return out.join(' ');
}

// ——— it ends here: what it is, in one line, and two ways on ———
function ending([title, line], ...on) { state('stop', title, line); sign.textContent = host().slice(0, 40); ways.replaceChildren(...on, demo()); links(); tell(`${title} ${line}`); fit(); }
function closed(s) {
  const isWrong = s === 'not_reached' || s === 'not_a_shop';
  ending(W.ends[s] || W.ends.blocked, isWrong ? button('go', W.fix, () => { address.focus(); address.select(); }) : signup(W.put));
}
const minutes = (last) => Math.max(1, Math.ceil((last.retryAfterSeconds || 60) / 60));

// ——— asking our server ———
/** Each line is the whole answer so far. Always ends, whatever happens to the line. */
async function hear(url, init, ms, mine, news) {
  const late = setTimeout(() => mine.stop.abort(), ms);
  let last = null;
  try {
    const r = await fetch(url, { ...init, headers: { ...init.headers, Accept: 'application/x-ndjson' }, credentials: 'omit', signal: mine.stop.signal });
    if (r.status === 404) return { state: 'off', done: true }; // the switch on our server is off
    if (!r.ok) { const b = await r.json().catch(() => null); return { state: r.status === 429 ? 'limit' : 'busy', limit: 'shops', retryAfterSeconds: b?.retryAfterSeconds || 60, done: true }; }
    const reader = r.body.getReader(), decoder = new TextDecoder();
    for (let rest = ''; ;) {
      const { done, value } = await reader.read();
      rest += value ? decoder.decode(value, { stream: true }) : '';
      const all = rest.split('\n'); rest = done ? '' : all.pop();
      for (const line of all) if (line.trim()) { last = JSON.parse(line); if (run !== mine || last.done) return last; news(last); }
      if (done) break;
    }
  } catch { /* the line broke, or it took too long */ } finally { clearTimeout(late); }
  return { ...last, state: 'busy', done: true };
}
const seen = (p, isDone) => { const known = it.preview?.shop?.name, had = it.preview; it.preview = { ...p, lines: had?.lines }; if (p.shop && p.shop.name !== known) { named(); links(); } stock(isDone); };
const start = () => { run?.stop.abort(); return (run = { stop: new AbortController() }); };

async function look() {
  const mine = start(), began = Date.now();
  open();
  const s = steps(); log.replaceChildren(); turn(s); tell(fill(W.steps[0], { a: it.address }));
  const slow = setTimeout(s.still, 6000);
  const last = await hear(`${API}?address=${encodeURIComponent(it.address)}`, {}, LOOK_MS, mine, (p) => { seen(p); s.go(p); });
  clearTimeout(slow);
  if (run !== mine) return;
  run = null;
  const seconds = Math.max(1, Math.round((Date.now() - began) / 1000));
  if (last.products) seen(last, true);
  track('shop_preview_shown', { state: last.state, platform: last.shop?.platform || null, products: last.products?.length || 0, seconds });
  if (last.state === 'limit') return ending(W.limit[last.limit in W.limit ? last.limit : 'shops'].map((t) => fill(t, { n: minutes(last) })), signup(W.own));
  if (last.state === 'busy' && (last.products?.length || 0) > 3) { it.preview.canAsk = undefined; return hello(seconds); } // the line broke when his shelf was filled already
  if (last.state === 'busy') return ending(W.busy, button('go', W.again, look));
  if (last.canAsk || last.state === 'found' || (last.state === 'found_few' && last.examples?.length)) return hello(seconds);
  closed(/^found/.test(last.state) ? 'pages' : last.state);
}

const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
/** His question about a shop whose own search we cannot ask, or after the last free answer: from the things on the shelf, or where it is answered. */
function fromShelf(q, why) {
  track('assistant_asked', { kind: 'shelf' });
  const all = it.preview.products, words = plain(q).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 3).map((w) => w.replace(/(es|s)$/, ''));
  const found = why ? [] : all.map((p) => [words.filter((w) => plain(`${p.title} ${p.group || ''}`).includes(w)).length, p]).filter(([n]) => n).sort((a, b) => b[0] - a[0]).slice(0, 3).map(([, p]) => p);
  const text = why || fill(W.outside[found.length ? 0 : 1], { n: all.length });
  turn(el('p', 'me', q), found.length ? el('p', 'it', text) : null, found.length ? cards(found) : el('p', 'it', text), el('p', 'on2', null, signup(why ? W.own : W.put), demo(q)));
  tell(`${text} ${found.map((p) => `${p.title}, ${priceOf(p)}`).join('; ')}`);
}
/** Why he gets no more free answers today. */
let spent = null;

/** His question, answered by the chat that he would get. */
async function ask(q, golden) {
  const mine = start();
  track('assistant_asked', golden ? { kind: 'golden', id: golden.id } : { kind: 'own' });
  const w = el('p', 'waits', null, el('i'), el('span', '', fill(W.thinking, { s: name() }))), t = turn(el('p', 'me', q), w);
  tell(w.textContent);
  const slow = setTimeout(() => { w.lastChild.textContent = W.stillThinking; }, 14000);
  let shownCards = null, words = null, shown = '';
  const draw = (a) => {
    if (a.looked) it.looked = a.looked;
    if (a.left != null) it.left = a.left;
    if (a.goneAt) it.goneAt = a.goneAt;
    if (a.products?.length && JSON.stringify(a.products) !== shown) { const o = cards(a.products); shown = JSON.stringify(a.products); w.remove(); if (shownCards) shownCards.replaceWith(o); else if (words) words.before(o); else t.append(o); shownCards = o; }
    if (a.text) { const s = spoken(a.text); w.remove(); if (words) { s.style.animation = 'none'; words.replaceWith(s); } else t.append(s); words = s; }
  };
  const last = await hear(`${API}/ask`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ address: it.address, question: q, chat: it.chat }) }, ASK_MS, mine, draw);
  clearTimeout(slow);
  if (run !== mine) return;
  run = null; w.remove();
  if (last.state === 'off') { // asking is switched off on our server: the three lines still answer
    it.preview.canAsk = undefined; t.remove();
    return golden ? press(golden, true) : fromShelf(q);
  }
  const trouble = last.state === 'limit' ? W.limit[last.limit in W.limit ? last.limit : 'visitor'].map((x) => fill(x, { n: minutes(last) })) : last.state === 'answer' || last.state === 'not_found' ? null : W.busy;
  if (trouble) {
    if (golden) it.asked.delete(q);
    t.append(el('p', 'it', trouble.join(' ')), last.state === 'limit' ? signup(W.own) : button('go ask1', W.again, () => { t.remove(); ask(q, golden); }));
    if (last.state === 'limit') spent = trouble.join(' ');
    return tell(trouble.join(' '));
  }
  draw(last); it.chat = last.chat;
  const stands = standsOn(last.state), more = it.left === 0 ? null : pills();
  if (stands) t.append(el('p', 'small', stands));
  if (more) t.append(more); else if (it.left === 0) t.append(signup(W.own));
  if (it.left === 0) spent = W.limit.visitor.join(' ');
  tell(`${(last.text || '').replace(/\*\*/g, '')} ${(last.products || []).map((p) => `${p.title}, ${priceOf(p)}`).join('; ')}. ${stands}`);
}

// ——— the address ———
const bare = (v) => v.trim().replace(/^https?:\/\//i, '').replace(/[/?#].*$/, '').toLowerCase();
/** Our own demo shops: he is sent there, the assistant stands in them already. */
const ours = (v) => { const h = bare(v); return /^(demo|wp-demo[\w-]*)\.addtocart\.ai$/.test(h) ? `https://${h}${(/\/(hardware|merrifold|portside)\b/.exec(v) || ['/'])[0]}` : null; };
const fit = () => sign.parentElement.style.setProperty('--ns', sign.textContent.length > 16 ? (16 / sign.textContent.length).toFixed(3) : 1);
function begin(v) {
  const own = ours(v);
  if (own) { track('link_clicked', { link: 'own-demo' }); session('see', null); location.replace(own); return; }
  it.address = bare(v); address.blur(); look();
  if (scrollY > 40) scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
}
form.addEventListener('see', (e) => { e.preventDefault(); const shop = e.detail.shop; track('shop_address_typed', { place: 'try' }); session('see', JSON.stringify({ shop, from: 'try', t: Date.now() })); begin(shop); });
address.addEventListener('input', () => { sign.textContent = bare(address.value).slice(0, 40) || 'yourshop.com'; fit(); if (hint.textContent) { hint.textContent = ''; address.removeAttribute('aria-invalid'); } });
// the shop he has just seen stands in the field: who comes back to it types the next one
address.addEventListener('focus', () => { const was = address.value; if (was) setTimeout(() => { if (address.value === was && document.activeElement === address) address.select(); }, 0); });
field.addEventListener('input', () => { send.disabled = !field.value.trim(); });
next.addEventListener('submit', (e) => { e.preventDefault(); const q = field.value.trim().replace(/\s+/g, ' '); if (!q || run) return; field.value = ''; send.disabled = true; if (touch) field.blur(); if (spent) fromShelf(q, spent); else if (it.preview.canAsk) ask(q); else fromShelf(q); });

fit();
let came = null; try { came = JSON.parse(session('see')); } catch { /* nothing kept */ }
if (came?.shop && box.dataset.state === 'reading' && Date.now() - came.t < FRESH_MS + 5000) begin(came.shop);
else if (!touch && box.dataset.state === 'idle') address.focus({ preventScroll: true });
