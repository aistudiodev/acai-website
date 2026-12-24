import{j as c}from"./jsx-runtime.BjG_zV1W.js";import{r as l}from"./index.BcVDQ18_.js";/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),u=(...t)=>t.filter((s,n,r)=>!!s&&s.trim()!==""&&r.indexOf(s)===n).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var x={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=l.forwardRef(({color:t="currentColor",size:s=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:o="",children:a,iconNode:i,...e},d)=>l.createElement("svg",{ref:d,...x,width:s,height:s,stroke:t,strokeWidth:r?Number(n)*24/Number(s):n,className:u("lucide",o),...e},[...i.map(([p,g])=>l.createElement(p,g)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=(t,s)=>{const n=l.forwardRef(({className:r,...o},a)=>l.createElement(h,{ref:a,iconNode:s,className:u(`lucide-${f(t)}`,r),...o}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=b("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);function y(t){return t.split(`

`).filter(r=>r.trim()).map(r=>{if(r=r.trim(),!r)return"";if(/^\d+\. /.test(r))return`<ol class="list-decimal ml-6 space-y-2 mb-6">${r.split(`
`).map(e=>e.replace(/^\d+\. /,"").trim()).filter(e=>e).map(e=>(e=e.replace(/\*\*(.*?)\*\*/g,'<strong class="font-semibold text-gray-900">$1</strong>'),e=e.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" class="text-green-600 hover:text-green-700 underline font-medium transition-colors" target="_blank" rel="noopener noreferrer">$1</a>'),e)).map(e=>`<li class="text-gray-600 leading-relaxed">${e}</li>`).join("")}</ol>`;if(/^\* /.test(r))return`<ul class="list-disc ml-6 space-y-2 mb-6">${r.split(`
`).map(e=>e.replace(/^\* /,"").trim()).filter(e=>e).map(e=>(e=e.replace(/\*\*(.*?)\*\*/g,'<strong class="font-semibold text-gray-900">$1</strong>'),e=e.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" class="text-green-600 hover:text-green-700 underline font-medium transition-colors" target="_blank" rel="noopener noreferrer">$1</a>'),e)).map(e=>`<li class="text-gray-600 leading-relaxed">${e}</li>`).join("")}</ul>`;let o=r;return o=o.replace(/\*\*(.*?)\*\*/g,'<strong class="font-semibold text-gray-900">$1</strong>'),o=o.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" class="text-green-600 hover:text-green-700 underline font-medium transition-colors" target="_blank" rel="noopener noreferrer">$1</a>'),o=o.replace(/\n/g,"<br>"),`<p class="text-gray-600 leading-relaxed mb-4">${o}</p>`}).join("")}function k({question:t,answer:s}){const[n,r]=l.useState(!1),[o,a]=l.useState("0px"),i=l.useRef(null),e=`faq-button-${t.replace(/\s+/g,"-").toLowerCase()}`,d=`faq-content-${t.replace(/\s+/g,"-").toLowerCase()}`;l.useEffect(()=>{i.current&&a(n?`${i.current.scrollHeight}px`:"0px")},[n]);const p=()=>{r(!n)},g=m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),p())};return c.jsxs("div",{className:"bg-white rounded-xl mb-4 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-black/5 border border-gray-100",children:[c.jsxs("button",{id:e,onClick:p,onKeyDown:g,"aria-expanded":n,"aria-controls":d,className:"w-full px-8 py-6 bg-transparent border-none flex items-center justify-between gap-4 cursor-pointer text-left text-lg font-semibold text-gray-900 transition-colors duration-300 rounded-t-xl hover:text-green-600 focus:text-green-600",children:[c.jsx("span",{children:t}),c.jsx(w,{className:`w-6 h-6 text-green-600 transition-transform duration-300 flex-shrink-0 ${n?"rotate-180":""}`,"aria-hidden":"true"})]}),c.jsx("div",{id:d,ref:i,role:"region","aria-labelledby":e,style:{maxHeight:o},className:"overflow-hidden transition-all duration-300 ease-in-out",children:c.jsx("div",{className:"px-8 pb-6",dangerouslySetInnerHTML:{__html:y(s)}})})]})}export{k as Q,b as c};
