import{a as yt}from"./chunk-NQHZCCAP.js";import{c as Ce,d as wt}from"./chunk-IUK7TQB3.js";import{a as we,b as bt,c as St,d as vt,e as be,f as Et}from"./chunk-RE73QBJF.js";import{e as ht}from"./chunk-2WEPKWJW.js";import{e as ot,g as lt,h as ct,i as mt,j as dt}from"./chunk-CKGIICJ4.js";import{c as rt,d as st,e as at}from"./chunk-PWWWMXT3.js";import{a as Ve,b as He,c as Ze,d as Ke,e as Xe,f as Je}from"./chunk-KE3YJTP7.js";import{a as it,d as nt}from"./chunk-7FSI77JY.js";import{d as Qe,e as je,f as et,g as tt}from"./chunk-V66NOFMG.js";import{b as ut,c as pt,d as ft,e as gt,f as _t}from"./chunk-7TJX67DZ.js";import{c as Le}from"./chunk-AJE5NRYT.js";import{b as Ee,c as $,d as Te,e as Ge,f as xe}from"./chunk-C5LYHTU6.js";import{j as ge,u as _e}from"./chunk-4U4OM2VP.js";import{a as Ye,c as fe}from"./chunk-LZYKEDW7.js";import{o as Be}from"./chunk-LHRNNBJK.js";var Ae=e=>e.includes("/")?e.slice(0,e.lastIndexOf("/"))||"/":".",ce=class extends Error{constructor(t,s){super(t),this.at=s}},Tt=e=>e.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi,(t,s,c,d)=>s?String.fromCodePoint(parseInt(s,16)):c?String.fromCodePoint(Number(c)):{lt:"<",gt:">",amp:"&",quot:'"',apos:"'"}[d]??t),Oe=(e,t={},s=[])=>({tag:e,attrs:t,kids:s}),Ie=class extends Error{};function xt(e){let t=0,s=(u=t)=>{let _=e.slice(0,u);return`line ${_.split(`
`).length}, column ${u-_.lastIndexOf(`
`)-1}`},c=(u,_)=>new Ie(`${u}: ${s(_)}`),d=Oe("#doc"),S=[d];for(;t<e.length;){let u=S.at(-1);if(e[t]!=="<"){let p=e.indexOf("<",t);p<0&&(p=e.length);let b=e.slice(t,p);if(S.length>1)u.kids.push({text:Tt(b)});else if(b.trim())throw c(d.kids.some(l=>l.tag)?"junk after document element":"syntax error",t+b.search(/\S/));t=p;continue}if(e.startsWith("<!--",t)){let p=e.indexOf("-->",t);if(p<0)throw c("unclosed token");(S.length>1||!d.kids.length)&&u.kids.push({comment:e.slice(t+4,p)}),t=p+3;continue}if(e.startsWith("<![CDATA[",t)){let p=e.indexOf("]]>",t);if(p<0)throw c("unclosed CDATA section");u.kids.push({text:e.slice(t+9,p)}),t=p+3;continue}if(e.startsWith("<?",t)){let p=e.indexOf("?>",t);if(p<0)throw c("unclosed token");t=p+2;continue}if(e.startsWith("<!",t)){t=e.indexOf(">",t)+1;continue}if(e[t+1]==="/"){let p=/^<\/([\w.:-]+)\s*>/.exec(e.slice(t,t+300));if(!p)throw c("not well-formed (invalid token)");if(S.length<2||u.tag!==p[1])throw c("mismatched tag",t+2);S.pop(),t+=p[0].length;continue}let _=t,y=/^<([A-Za-z_][\w.:-]*)/.exec(e.slice(t,t+300));if(!y)throw c("not well-formed (invalid token)",t+1);if(S.length===1&&d.kids.some(p=>p.tag))throw c("junk after document element");t+=y[0].length;let N=Oe(y[1]),v=y[1].includes(":")&&y[1].split(":")[0];for(;;){let p=/^\s*/.exec(e.slice(t))[0];if(t+=p.length,e.startsWith("/>",t)){t+=2,u.kids.push(N);break}if(e[t]===">"){t++,u.kids.push(N),S.push(N);break}if(t>=e.length)throw c("unclosed token",_);let b=/^([A-Za-z_][\w.:-]*)\s*=\s*("([^"<]*)"|'([^'<]*)')/.exec(e.slice(t));if(!b){let l=/^[A-Za-z_][\w.:-]*\s*=\s*(["'])/.exec(e.slice(t)),w=l&&e.indexOf("<",t),A=l&&e.indexOf(l[1],t+l[0].length);throw c("not well-formed (invalid token)",l&&w>0&&w<A?w:t)}if(b[1]in N.attrs)throw c("duplicate attribute");N.attrs[b[1]]=Tt(b[3]??b[4]).replace(/[\n\t\r]/g," "),t+=b[0].length}if(v&&v!=="xml"&&![N,...S].some(p=>`xmlns:${v}`in p.attrs))throw c("unbound prefix",_)}if(S.length>1||!d.kids.some(u=>u.tag))throw c("no element found");return d}var De=(e,t)=>{let s=e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return t&&(s=s.replace(/"/g,"&quot;").replace(/\r/g,"&#13;").replace(/\n/g,"&#10;").replace(/\t/g,"&#9;")),s};function kt(e,t=""){if(e.comment!==void 0)return`${t}<!--${e.comment}-->
`;if(e.text!==void 0)return e.text.trim()?`${t}${De(e.text)}
`:"";let s=`${t}<${e.tag}${Object.keys(e.attrs).sort().map(c=>` ${c}="${De(e.attrs[c],!0)}"`).join("")}`;return e.kids.length?e.kids.length===1&&e.kids[0].text!==void 0?`${s}>${De(e.kids[0].text)}</${e.tag}>
`:`${s}>
${e.kids.map(c=>kt(c,`${t}  `)).join("")}${t}</${e.tag}>
`:`${s}/>
`}var Ue=e=>e.tag===void 0?{...e}:Oe(e.tag,{...e.attrs},e.kids.map(Ue)),ke=e=>{if(typeof e!="string")return e;if(e.length>=2&&e[0]==="'"&&e.at(-1)==="'")return e.slice(1,-1);if(e.includes("_"))return e;let t=e.trim();return/^[-+]?\d+$/.test(t)?BigInt(t.replace(/^\+/,"")):/^[-+]?(\d+\.?\d*([eE][-+]?\d+)?|\.\d+([eE][-+]?\d+)?|inf|nan)$/i.test(t)?/inf/i.test(t)?t[0]==="-"?-1/0:1/0:/nan/i.test(t)?NaN:Number(t):e==="true"||e==="True"?!0:e==="false"||e==="False"?!1:e},H=class{constructor(t=null,s=!1){this.m=new Map,this.parent=t,this.lazy=new Set,this.busy=[],this.ns=s}find(t){for(let s=this;s;s=s.parent)if(s.m.has(t))return s;return null}has(t){return!!this.find(t)}top(){let t=this;for(;t.parent;)t=t.parent;return t}};function oi(e,{read:t,find:s=()=>null,env:c={},cwd:d="/",args:S={},warn:u=()=>{},list:_=()=>[]}){let y=(n,a)=>u(a?`${n}
${ae({}).where}`:n),N=[e],v=[],p=[],b={...S},l=(n,a)=>{let i=new ce(n);return Object.assign(i,a),i},w=n=>n.startsWith("/")?n:`${Ae(N.at(-1))}/${n}`,A=n=>{let a=t(n);if(a===null)throw l(`No such file or directory: ${n} [Errno 2] No such file or directory: '${n}'`,{io:!0});return a},P=n=>Array.isArray(n)?n.map(P):n&&typeof n=="object"?Object.fromEntries(Object.entries(n).map(([a,i])=>[a,P(i)])):n,B=n=>{let a={radians:1,degrees:Math.PI/180,meters:1,millimeters:.001,foot:.3048,inches:.0254},i=o=>Array.isArray(o)?o.map(i):o&&typeof o=="object"&&o.constructor===Object?Object.fromEntries(Object.entries(o).map(([m,G])=>[m,i(G)])):o&&typeof o=="object"&&"v"in o?Number(o.v):typeof o=="number"?Number.isInteger(o)?BigInt(o):o:typeof o=="string"&&/^!(\w+)\s+/.test(o)&&a[/^!(\w+)/.exec(o)[1]]?Number(xe(o.replace(/^!\w+\s+/,""),F))*a[/^!(\w+)/.exec(o)[1]]:o;return i(n)},M={...Ge,True:!0,False:!1},K={load_yaml:n=>{let a=w($(n));return P(B(fe(A(a),{typed:!0})))},abs_filename:n=>w($(n)),dotify:n=>n,arg:n=>{if(!(n in b))throw new Ee("KeyError",`'${n}'`);return b[n]},fatal:(...n)=>{throw l(n.map($).join(" "))},warning:(...n)=>(y(`warning: ${n.map($).join(" ")}`),""),message:(...n)=>(y(n.map($).join(" ")),""),error:(...n)=>(y(`error: ${n.map($).join(" ")}`),""),tokenize:(n,a=",; ")=>n.split(new RegExp(`[${a}]`)).filter(Boolean)},F={...Te,math:Te,python:M,xacro:K,load_yaml:K.load_yaml,dotify:K.dotify,...Object.fromEntries(["list","dict","len","str","float","int","bool","min","max","round","sorted","range","abs"].map(n=>[n,Ge[n]]))};delete F.abs;function L(n,a){let i=n.find(a);if(!i)return;if(i.lazy.has(a)){if(i.busy.includes(a))throw l(`circular variable definition: ${[...i.busy,a].join(" -> ")}
Consider disabling lazy evaluation via lazy_eval="false"`);i.busy.push(a),i.m.set(a,ke(r(i.m.get(a),i))),i.lazy.delete(a),i.busy.pop()}let o=i.m.get(a);return o instanceof H?X(o):o}let X=n=>new Proxy({},{get:(a,i)=>L(n,i),has:(a,i)=>n.has(i)});function V(n,a,i,o=!0){a in F&&y(`warning: redefining global symbol: ${a}`,!0);let m=typeof i=="object"?i:ke(i);n.m.set(a,m),o&&typeof m=="string"?n.lazy.add(a):n.lazy.delete(a)}let re=n=>a=>{let i=L(n,a);return i!==void 0?i:F[a]};function J(n,a){try{return xe(r(n,a),re(a),{builtins:!1})}catch(i){if(!(i instanceof Ee)&&!(i instanceof ce))throw i;let o=i instanceof Ee&&i.type==="SyntaxError"?`${i.message} (<expression>, line 1)`:i.message;throw l(`${o} 
when evaluating expression '${n}'`)}}function z(n){let[a,...i]=n.trim().split(/\s+/),o=m=>l(`Invalid substitution argument: ${m}`);if(a==="cwd")return d;if(a==="arg"){if(i.length!==1)throw o(`$(arg var) ${i.length?"may only specify one arg":"must specify a variable name"} [${n}]`);if(!(i[0]in b))throw l(`Undefined substitution argument ${i[0]}`);return b[i[0]]}if(a==="find"){if(i.length!==1)throw o(`$(find pkg) accepts exactly one argument [${n}]`);let m=s(i[0]);if(!m)throw l(`package '${i[0]}' not found, searching: ['/opt/ros/lyrical']`);return m}if(a==="env"){if(!(i[0]in c))throw o(`environment variable '${i[0]}' is not set`);return c[i[0]]}if(a==="optenv")return c[i[0]]??i.slice(1).join(" ");if(a==="dirname")return Ae(N.at(-1));if(a==="eval")return $(xe(n.trim().slice(4),m=>m==="arg"?G=>ke(b[G]):m in b?ke(b[m]):Te[m]));throw o(`Unknown substitution command [${n}]. Valid commands are ['find', 'env', 'optenv', 'dirname', 'arg']`)}function r(n,a){if(typeof n!="string"||!n.includes("$"))return n;let i=[],o=n;for(;o;){let m;if(m=/^\$\$+(\{|\()/.exec(o))i.push(m[0].slice(1));else if(m=/^\$\{[^}]*\}/.exec(o))i.push(J(m[0].slice(2,-1),a));else if(m=/^\$\([^)]*\)/.exec(o))i.push(z($(r(m[0].slice(2,-1),a))));else if(m=/^([^$]+|\$+[^{($]+|\$+$)/.exec(o))i.push(m[0]);else throw l(`invalid expression: ${o}`);o=o.slice(m[0].length)}return i.length===1?i[0]:i.map($).join("")}let E=(n,a)=>{if(typeof n=="string"){if(/^[Tt]rue$/.test(n))return!0;if(/^[Ff]alse$/.test(n))return!1;let i=Number(n);if(n.trim()&&!Number.isNaN(i))return i!==0;throw l(`Xacro conditional "${a}" evaluated to "${n}", which is not a boolean expression.`)}return!!n&&n!==0n&&!(Array.isArray(n)&&!n.length)},h=(n,a,i=[])=>{for(let m of a)if(!(m in n.attrs))throw l(`${n.tag}: missing attribute '${m}'`);let o=Object.keys(n.attrs).filter(m=>![...a,...i].includes(m)&&!m.startsWith("xmlns:"));return o.length&&y(`warning: ${n.tag}: unknown attribute(s): ${o.join(", ")}`,!0),[...a,...i].map(m=>n.attrs[m])},O=/^[A-Za-z_\u0080-\uffff][\w\u0080-\uffff]*$/,Q=new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ")),j=(n,a)=>{let i=a-1;for(;i>=0&&(n[i].text!==void 0&&!n[i].stop&&!n[i].text.trim()&&n[i].text.split(`
`).length<=2&&i--,i>=0&&n[i].comment!==void 0);)n.splice(i,1),a--,i--;return a+1<n.length&&!n[a+1].stop&&n.splice(a+1,0,{text:`

`,stop:!0}),a},se=(n,a)=>{for(let[i,o]of Object.entries(a))i.startsWith("xmlns:")&&(n.attrs[i]&&n.attrs[i]!==o?y(`warning: inconsistent namespace redefinitions for ${i}:
 old: ${n.attrs[i]}
 new: ${o} (${N.at(-1)})`):n.attrs[i]=o)};function ue(n){let a=[],i=n;for(;i&&i.trim();){let o=/^\s*([^\s:=]+?)\s*:?=\s*(\^\|?)?(\$\{.*?\}|\$\(.*?\)|(?:'.*?'|".*?"|[^\s'"]+)+|)(?:\s+|$)([^]*)$/.exec(i);if(o)a.push([o[1],{forward:o[2]?o[1]:null,def:o[3]||null}]),i=o[4];else{let m=/^\s*(\S+)\s*([^]*)$/.exec(i);a.push([m[1],null]),i=m[2]}}return a}function Pe(n,a,i,o,m,G){if(n.tag==="xacro:call"){if(!n.attrs.macro)throw l("xacro:call is missing the 'macro' attribute");n.tag=`xacro:${$(r(n.attrs.macro,G))}`,delete n.attrs.macro}let f=n.tag.slice(6),g=m.has(f)?m.find(f).m.get(f):null,x=m,R=G;if(!g&&f.includes(".")){let T=f.split("."),D=T.pop();for(let W of T)x=x?.find(W)?.m.get(W),R=R?.find(W)?.m.get(W);g=x?.find?.(D)?.m.get(D)}if(!g||g instanceof H)throw l(`unknown macro name: ${n.tag}`);v.push(g);let k=new H(R),q=new H(x),C=g.params.map(T=>T[0]),ve=new Map(g.params);for(let[T,D]of Object.entries(n.attrs))if(!T.startsWith("xmlns:")){if(!C.includes(T))throw l(`Invalid parameter "${T}"`,{macro:g});C=C.filter(W=>W!==T),V(k,T,r(D,G),!1),n.attrs[T]=""}ee(n,m,G);let oe=n.kids.filter(T=>T.tag);for(let T of[...C])if(T[0]==="*"){if(!oe.length)throw l("Not enough blocks",{macro:g});C=C.filter(D=>D!==T),k.m.set(T,oe.shift())}if(oe.length)throw l(`Unused block "${oe[0].tag}"`,{macro:g});for(let T of[...C]){let D=ve.get(T);if(!D||D.forward===null&&D.def===null)continue;let W;if(D.forward&&G.has(T))W=L(G,T);else if(D.def!==null)W=r(D.def,G);else throw l(`Undefined property to forward: ${T}`,{macro:g});V(k,T,W,!1),C=C.filter(pe=>pe!==T)}if(C.length)throw l(`Undefined parameters [${C.join(",")}]`,{macro:g});let le=Ue(g.body);return ee(le,q,k),i=j(a,i),se(o,le.attrs),a.splice(i,1,...le.kids),v.pop(),i+le.kids.length}function ee(n,a,i){for(let[f,g]of Object.entries(n.attrs))f.startsWith("xacro:")?delete n.attrs[f]:n.attrs[f]=$(r(g,i));delete n.attrs["xmlns:xacro"];let o=n.kids,m=0,G=!1;for(;m<o.length;){let f=o[m];if(f.text!==void 0){f.stop||(f.text=$(r(f.text,i))),f.text.trim()&&(G=!1),m++;continue}if(f.comment!==void 0){f.comment.includes("xacro:eval-comments")?(G=!f.comment.includes("xacro:eval-comments:off"),o.splice(m,1)):(G&&(f.comment=$(r(f.comment,i))),m++);continue}if(G=!1,f.tag==="xacro:insert_block"){let[g]=h(f,["name"]),x=L(i,`**${g}`),R=x===void 0?L(i,`*${g}`):void 0;if(x===void 0&&R===void 0)throw l(`Undefined block "${g}"`);let k=Ue(x??R);x&&delete k.attrs.name,ee(k,a,i);let q=x?k.kids:[k];o.splice(m,1,...q),m+=q.length}else if(f.tag==="xacro:include"){let[g,x,R]=h(f,["filename"],["ns","optional"]),k=a,q=i;if(x){let T=$(r(x,i));k=new H(null,!0),q=new H(i,!0),a.m.set(T,k),i.m.set(T,q)}f.kids.some(T=>T.tag)&&y("warning: Child elements of a <xacro:include> tag are ignored",!0);let C=w($(r(g,i))),ve=/[*?[]/.test(C)?_(C):[C];ve.length||y(`warning: Include tag's filename spec "${C}" matched no files.`);let oe=[];for(let T of ve){let D;try{D=A(T)}catch(pe){if(pe.io&&R!==void 0&&E(R))continue;throw pe}p.push(T),N.push(T);let W=xt(D).kids.find(pe=>pe.tag);ee(W,k,q),oe.push(W),se(n,W.attrs),N.pop()}m=j(o,m);let le=oe.flatMap(T=>T.kids);o.splice(m,1,...le),m+=le.length}else if(f.tag==="xacro:property")m=j(o,m),te(f,i),o.splice(m,1);else if(f.tag==="xacro:macro"){m=j(o,m);let[g]=h(f,["name"],["params"]);if(g==="call")throw l("Invalid use of macro name 'call'");if(g.includes("."))throw l(`macro names must not contain '.' (reserved for namespaces): ${g}`);g.startsWith("xacro:")&&(y(`warning: macro names must not contain prefix 'xacro:': ${g}`),g=g.slice(6));let x=ue(f.attrs.params||""),R=Oe(f.tag,Object.fromEntries(Object.entries(f.attrs).filter(([k])=>k.startsWith("xmlns:"))),f.kids);a.m.set(g,{name:g,body:R,params:x,file:N.at(-1)}),o.splice(m,1)}else if(f.tag==="xacro:arg"){let[g,x]=h(f,["name","default"]),R=$(r(g,i));R in b||(b[R]=$(r(x,i))),m=j(o,m),o.splice(m,1)}else if(f.tag==="xacro:element"){let g=$(r(f.attrs["xacro:name"]??(()=>{throw l("xacro:element: missing attribute 'xacro:name'")})(),i));if(!g)throw l("xacro:element: empty name");if(!/^[A-Za-z_:][\w.:-]*$/.test(g))throw l(`xacro:element: invalid element name: ${g}`);delete f.attrs["xacro:name"],f.tag=g}else if(f.tag==="xacro:attribute"){let[g,x]=h(f,["name","value"]).map(R=>$(r(R,i)));if(!g)throw l("xacro:attribute: empty name");if(!/^[A-Za-z_:][\w.:-]*$/.test(g))throw l(`xacro:attribute: invalid attribute name: ${g}`);n.attrs[g]=x,o.splice(m,1)}else if(f.tag==="xacro:if"||f.tag==="xacro:unless"){m=j(o,m);let[g]=h(f,["value"]),x=E(r(g,i),g);f.tag==="xacro:unless"&&(x=!x),x?(ee(f,a,i),o.splice(m,1,...f.kids),m+=f.kids.length):o.splice(m,1)}else f.tag.startsWith("xacro:")?m=Pe(f,o,m,n,a,i):(ee(f,a,i),m++)}}function te(n,a){let[i,o,m,G,f,g]=h(n,["name"],["value","default","remove","scope","lazy_eval"]);if(i=$(r(i,a)),!O.test(i)||Q.has(i))throw l(`Property names must be valid python identifiers: ${i}`);if(i.startsWith("__"))throw l(`Property names must not start with double underscore:${i}`);let x=G!==void 0&&E(r(G,a),G);if((o!==void 0)+(m!==void 0)+x>1)throw l(`Property attributes default, value, and remove are mutually exclusive: ${i}`);if(x&&a.has(i)){for(let q=a;q;q=q.parent)q.m.delete(i),q.lazy.delete(i);return}if(m!==void 0){if(f!==void 0&&y(`warning: ${i}: default property value can only be defined on local scope`),a.has(i))return;o=m}o===void 0&&(i=`**${i}`,o=n);let R=g===void 0||E(r(g,a),g),k=a;if(f==="global")k=a.top(),R=!1;else if(f==="parent"){if(!a.parent){y(`warning: ${i}: no parent scope at global scope `);return}for(k=a.parent,R=!1;k.ns&&k.parent;)k=k.parent}!R&&typeof o=="string"&&(o=r(o,a)),typeof o=="object"?k.m.set(i,o):V(k,i,o,R)}let ae=n=>{let a=[],i="when instantiating macro:";for(let o of[...v].reverse())a.push(`${i} ${o.name} (${o.file})`),i="instantiated from:";i=v.length?"in file:":"when processing file:";for(let o of[...N].reverse())a.push(`${i} ${o}`),i="included from:";return Object.assign(n,{where:a.join(`
`)})};try{let n=xt(A(e)),a=n.kids.find(m=>m.tag);ee(a,new H,new H);let i="=".repeat(83);return{xml:`<?xml version="1.0" ?>
${[` ${i} `,` |    This document was autogenerated by xacro from ${e.replace(/-+/g,"-").padEnd(30)} | `,` |    EDITING THIS FILE BY HAND IS NOT RECOMMENDED  ${"".padEnd(30)} | `,` ${i} `].map(m=>`<!--${m}-->
`).join("")}${n.kids.map(m=>kt(m)).join("")}`,included:p}}catch(n){throw n instanceof Ie?ae(new ce(`XML parsing error: ${n.message}`)):n instanceof ce?ae(n):n}}async function At(e){let t=e.argv.slice(1),s={},c=[],d=null,S=!1,u=!1;if(t.includes("-h")||t.includes("--help"))return e.line(`Usage: xacro [options] <input>

Options:
  -h, --help         show this help message and exit
  -o FILE            write output to FILE instead of stdout
  --deps             print file dependencies
  -q                 quiet operation, suppressing warnings
  -v                 increase verbosity

Values for <xacro:arg> are given as name:=value.`),0;for(let v=0;v<t.length;v++){let p=t[v];if(p.includes(":=")){let b=p.indexOf(":=");s[p.slice(0,b).trim()]=p.slice(b+2).trim()}else if(p==="-o")d=t[++v];else if(p==="--deps")S=!0;else if(p==="-q")u=!0;else{if(/^(-i|--inorder|-v+)$/.test(p))continue;if(p.startsWith("-"))return e.err(`Usage: xacro [options] <input>

xacro: error: no such option: ${p}
`),2;c.push(p)}}if(c.length!==1)return e.err(`Usage: xacro [options] <input>

xacro: error: expected exactly one input file as argument
`),2;let _=v=>{let p=e.fs.abs(v,e.cwd);return e.fs.isFile(p)?e.fs.read(p):null},y=v=>e.sys.findPackage(e.env,v,e.fs)?.share||null,N=v=>{let p=e.fs.abs(Ae(v),e.cwd),b=new RegExp(`^${v.split("/").at(-1).replace(/[.+^$()|{}\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")}$`);return e.fs.isDir(p)?e.fs.ls(p).filter(l=>b.test(l)).map(l=>`${Ae(v)}/${l}`):[]};try{let v=oi(c[0],{read:_,find:y,list:N,env:e.env,cwd:e.cwd,args:s,warn:b=>{u||e.err(`${b}
`)}}),p=S?v.included.filter((b,l,w)=>w.indexOf(b)===l).join(" "):v.xml;return d?e.fs.write(e.fs.abs(d,e.cwd),p):e.out(p),0}catch(v){if(!(v instanceof ce))throw v;return e.err(`\x1B[31m${/^XML parsing/.test(v.message)?"":"error: "}${v.message}\x1B[0m
${v.where}
${/XML parsing/.test(v.message)?`
Check that:
 - Your XML is well-formed
 - You have the xacro xmlns declaration: xmlns:xacro="http://www.ros.org/wiki/xacro"
`:""}`),2}}var Ot='xmlns:xacro="http://www.ros.org/wiki/xacro"',It=`<?xml version="1.0"?>
<!-- Building blocks for simple robot arms. -->
<robot ${Ot}>
  <material name="blue"><color rgba="0.27 0.69 0.93 1"/></material>
  <material name="dark"><color rgba="0.17 0.18 0.20 1"/></material>
  <material name="ivory"><color rgba="0.95 0.93 0.88 1"/></material>

  <!-- A link with one shape. The same shape is used to draw it and to check for collisions. -->
  <xacro:macro name="part" params="name color z mass *shape">
    <link name="\${name}">
      <visual>
        <origin xyz="0 0 \${z}"/>
        <geometry><xacro:insert_block name="shape"/></geometry>
        <material name="\${color}"/>
      </visual>
      <collision>
        <origin xyz="0 0 \${z}"/>
        <geometry><xacro:insert_block name="shape"/></geometry>
      </collision>
      <inertial>
        <origin xyz="0 0 \${z}"/>
        <mass value="\${mass}"/>
        <inertia ixx="\${mass*0.001}" ixy="0" ixz="0" iyy="\${mass*0.001}" iyz="0" izz="\${mass*0.001}"/>
      </inertial>
    </link>
  </xacro:macro>

  <!-- A joint that turns: about z like a turntable, or about y like an elbow. -->
  <xacro:macro name="hinge" params="name parent child z axis:='0 1 0' limit:=2.9">
    <joint name="\${name}" type="revolute">
      <parent link="\${parent}"/>
      <child link="\${child}"/>
      <origin xyz="0 0 \${z}"/>
      <axis xyz="\${axis}"/>
      <limit lower="\${-limit}" upper="\${limit}" effort="20" velocity="2.0"/>
    </joint>
  </xacro:macro>
</robot>
`,Nt=`<?xml version="1.0"?>
<!-- Reach: an arm with six joints and a gripper, 85 cm long. -->
<robot name="reach" ${Ot}>
  <xacro:include filename="parts.xacro"/>
  <xacro:arg name="gripper" default="true"/>
  <xacro:property name="upper" value="0.30"/>
  <xacro:property name="lower" value="0.25"/>

  <link name="world"/>
  <joint name="base_joint" type="fixed"><parent link="world"/><child link="base_link"/></joint>
  <xacro:part name="base_link" color="dark" z="0.04" mass="3"><cylinder radius="0.06" length="0.08"/></xacro:part>

  <xacro:hinge name="pan_joint" parent="base_link" child="shoulder_link" z="0.08" axis="0 0 1"/>
  <xacro:part name="shoulder_link" color="blue" z="0.045" mass="1"><cylinder radius="0.045" length="0.09"/></xacro:part>
  <xacro:hinge name="shoulder_joint" parent="shoulder_link" child="upper_arm_link" z="0.08" limit="1.9"/>
  <xacro:part name="upper_arm_link" color="blue" z="\${upper/2}" mass="1"><box size="0.055 0.05 \${upper + 0.05}"/></xacro:part>
  <xacro:hinge name="elbow_joint" parent="upper_arm_link" child="forearm_link" z="\${upper}" limit="2.5"/>
  <xacro:part name="forearm_link" color="ivory" z="0.075" mass="0.8"><box size="0.048 0.044 0.17"/></xacro:part>
  <xacro:hinge name="forearm_joint" parent="forearm_link" child="wrist_roll_link" z="0.16" axis="0 0 1"/>
  <xacro:part name="wrist_roll_link" color="dark" z="\${(lower - 0.16)/2}" mass="0.3"><cylinder radius="0.02" length="\${lower - 0.16}"/></xacro:part>
  <xacro:hinge name="wrist_joint" parent="wrist_roll_link" child="wrist_link" z="\${lower - 0.16}" limit="2.0"/>
  <xacro:part name="wrist_link" color="blue" z="0.025" mass="0.3"><box size="0.036 0.036 0.07"/></xacro:part>
  <xacro:hinge name="hand_joint" parent="wrist_link" child="hand_link" z="0.06" axis="0 0 1"/>

  <xacro:part name="hand_link" color="dark" z="0.013" mass="0.2"><box size="0.034 0.10 0.026"/></xacro:part>
  <joint name="tool_joint" type="fixed"><parent link="hand_link"/><child link="tool_link"/><origin xyz="0 0 0.08"/></joint>
  <link name="tool_link"/>

  <xacro:if value="$(arg gripper)">
    <xacro:macro name="finger" params="side sign">
      <joint name="\${side}_finger_joint" type="prismatic">
        <parent link="hand_link"/>
        <child link="\${side}_finger_link"/>
        <origin xyz="0 \${sign*0.008} 0.03"/>
        <axis xyz="0 \${sign} 0"/>
        <limit lower="0" upper="0.04" effort="10" velocity="0.1"/>
        <xacro:if value="\${side == 'right'}"><mimic joint="left_finger_joint"/></xacro:if>
      </joint>
      <xacro:part name="\${side}_finger_link" color="ivory" z="0.03" mass="0.05"><box size="0.02 0.014 0.06"/></xacro:part>
    </xacro:macro>
    <xacro:finger side="left" sign="1"/>
    <xacro:finger side="right" sign="-1"/>
  </xacro:if>

  <ros2_control name="reach" type="system">
    <hardware><plugin>kit_hardware/ReachHardware</plugin></hardware>
    <xacro:macro name="moving" params="joint">
      <joint name="\${joint}"><command_interface name="position"/><state_interface name="position"/><state_interface name="velocity"/></joint>
    </xacro:macro>
    <xacro:moving joint="pan_joint"/>
    <xacro:moving joint="shoulder_joint"/>
    <xacro:moving joint="elbow_joint"/>
    <xacro:moving joint="forearm_joint"/>
    <xacro:moving joint="wrist_joint"/>
    <xacro:moving joint="hand_joint"/>
    <xacro:if value="$(arg gripper)"><xacro:moving joint="left_finger_joint"/></xacro:if>
  </ros2_control>
</robot>
`,zt=e=>`<?xml version="1.0"?>
<!-- What the URDF does not say: groups, named poses, and pairs that never touch. -->
<robot name="reach">
  <group name="arm"><chain base_link="base_link" tip_link="tool_link"/></group>
  <group name="hand"><joint name="left_finger_joint"/></group>
${e}  <end_effector name="gripper" parent_link="hand_link" group="hand" parent_group="arm"/>
  <passive_joint name="right_finger_joint"/>
  <disable_collisions link1="base_link" link2="shoulder_link" reason="Adjacent"/>
  <disable_collisions link1="base_link" link2="upper_arm_link" reason="Never"/>
  <disable_collisions link1="shoulder_link" link2="upper_arm_link" reason="Adjacent"/>
  <disable_collisions link1="shoulder_link" link2="forearm_link" reason="Never"/>
  <disable_collisions link1="upper_arm_link" link2="forearm_link" reason="Adjacent"/>
  <disable_collisions link1="forearm_link" link2="wrist_roll_link" reason="Adjacent"/>
  <disable_collisions link1="forearm_link" link2="wrist_link" reason="Never"/>
  <disable_collisions link1="wrist_roll_link" link2="wrist_link" reason="Adjacent"/>
  <disable_collisions link1="wrist_link" link2="hand_link" reason="Adjacent"/>
  <disable_collisions link1="wrist_link" link2="left_finger_link" reason="Never"/>
  <disable_collisions link1="wrist_link" link2="right_finger_link" reason="Never"/>
  <disable_collisions link1="hand_link" link2="left_finger_link" reason="Adjacent"/>
  <disable_collisions link1="hand_link" link2="right_finger_link" reason="Adjacent"/>
  <disable_collisions link1="left_finger_link" link2="right_finger_link" reason="Default"/>
</robot>
`,Rt=(e,t)=>Object.entries(e).flatMap(([s,c])=>Object.entries(c).map(([d,S])=>`  <group_state name="${d}" group="${s}">
${S.map((u,_)=>`    <joint name="${t[s][_]}" value="${u}"/>
`).join("")}  </group_state>
`)).join(""),Me=["pan_joint","shoulder_joint","elbow_joint","forearm_joint","wrist_joint","hand_joint"],$t=`controller_manager:
  ros__parameters:
    update_rate: 100
    joint_state_broadcaster:
      type: joint_state_broadcaster/JointStateBroadcaster
    arm_controller:
      type: joint_trajectory_controller/JointTrajectoryController
    gripper_controller:
      type: parallel_gripper_action_controller/GripperActionController

arm_controller:
  ros__parameters:
    joints:
${Me.map(e=>`      - ${e}
`).join("")}    command_interfaces: [position]
    state_interfaces: [position, velocity]

gripper_controller:
  ros__parameters:
    joint: left_finger_joint
    allow_stalling: true
`,Pt=`# Which controller moves which joints.
moveit_controller_manager: moveit_simple_controller_manager/MoveItSimpleControllerManager

moveit_simple_controller_manager:
  controller_names:
    - arm_controller
    - gripper_controller

  arm_controller:
    type: FollowJointTrajectory
    action_ns: follow_joint_trajectory
    default: true
    joints:
${Me.map(e=>`      - ${e}
`).join("")}
  gripper_controller:
    type: ParallelGripperCommand
    action_ns: gripper_cmd
    default: true
    joints:
      - left_finger_joint

trajectory_execution:
  allowed_execution_duration_scaling: 1.2
  allowed_goal_duration_margin: 0.5
  allowed_start_tolerance: 0.01
`,Gt=`arm:
  kinematics_solver: kdl_kinematics_plugin/KDLKinematicsPlugin
  kinematics_solver_search_resolution: 0.005
  kinematics_solver_timeout: 0.05
`,jt=`# Slower than the motors allow. The scaling factors in a request are parts of these.
default_velocity_scaling_factor: 0.5
default_acceleration_scaling_factor: 0.5
joint_limits:
${Me.map(e=>`  ${e}:
    has_velocity_limits: true
    max_velocity: 2.0
    has_acceleration_limits: true
    max_acceleration: 4.0
`).join("")}`,Lt=`cartesian_limits:
  max_trans_vel: 0.5
  max_trans_acc: 1.0
  max_trans_dec: -1.0
  max_rot_vel: 1.5
`,Ct=`planning_scene_monitor_options:
  name: planning_scene_monitor
  robot_description: robot_description
  joint_state_topic: /joint_states
  attached_collision_object_topic: /moveit_cpp/planning_scene_monitor
  publish_planning_scene_topic: /moveit_cpp/publish_planning_scene
  monitored_planning_scene_topic: /moveit_cpp/monitored_planning_scene
  wait_for_initial_state_timeout: 10.0

planning_pipelines:
  pipeline_names: [ompl, pilz_industrial_motion_planner]

# Used by plan() without parameters.
plan_request_params:
  planning_attempts: 1
  planning_pipeline: ompl
  max_velocity_scaling_factor: 0.6
  max_acceleration_scaling_factor: 0.6

# Used with PlanRequestParameters(moveit, 'ompl_rrtc')
ompl_rrtc:
  plan_request_params:
    planning_attempts: 1
    planning_pipeline: ompl
    planner_id: RRTConnectkConfigDefault
    planning_time: 1.0
    max_velocity_scaling_factor: 0.6
    max_acceleration_scaling_factor: 0.6

# A straight line of the hand
pilz_lin:
  plan_request_params:
    planning_attempts: 1
    planning_pipeline: pilz_industrial_motion_planner
    planner_id: LIN
    planning_time: 1.0
    max_velocity_scaling_factor: 0.3
    max_acceleration_scaling_factor: 0.3

# All joints start and stop together
pilz_ptp:
  plan_request_params:
    planning_attempts: 1
    planning_pipeline: pilz_industrial_motion_planner
    planner_id: PTP
    planning_time: 1.0
    max_velocity_scaling_factor: 0.6
    max_acceleration_scaling_factor: 0.6
`;var Dt=`
== ros_gz_interfaces/msg/AirSpeed
# A message for AirSpeed readings.

# Optional header data.
std_msgs/Header header

# Differential pressure data, in hectopascals (hPa), matching gz.msgs.AirSpeed.
float64 diff_pressure

# Temperature data, in kelvin.
float64 temperature
== ros_gz_interfaces/msg/Altimeter
# A message for Altimeter readings.

# Optional header data.
std_msgs/Header header

# Vertical position data, in meters.
float64 vertical_position

# Vertical velocity data, in meters/second.
float64 vertical_velocity

# Vertical reference.
float64 vertical_reference
== ros_gz_interfaces/msg/Contact
ros_gz_interfaces/Entity collision1        # Contact collision1
ros_gz_interfaces/Entity collision2        # Contact collision2
geometry_msgs/Vector3[] positions           # List of contact position
geometry_msgs/Vector3[] normals             # List of contact normals
float64[] depths                            # List of penetration depths
ros_gz_interfaces/JointWrench[] wrenches   # List of joint wrenches including forces/torques
== ros_gz_interfaces/msg/Contacts
std_msgs/Header header                  # Time stamp
ros_gz_interfaces/Contact[] contacts   # List of contacts
== ros_gz_interfaces/msg/Dataframe
# Message containing some payload as well as sender and destination
# Intended for use with the comms system in Gazebo
std_msgs/Header header                  # Time stamp
string src_address                      # Address of the sender
string dst_address                      # Address of the destination
uint8[] data                            # Payload
float64 rssi                            # Received Signal Strength Indicator
== ros_gz_interfaces/msg/Entity
# Entity type: constant definition
uint8 NONE      = 0
uint8 LIGHT     = 1
uint8 MODEL     = 2
uint8 LINK      = 3
uint8 VISUAL    = 4
uint8 COLLISION = 5
uint8 SENSOR    = 6
uint8 JOINT     = 7

uint64 id      # Entity unique identifier across all types. Defaults to 0
string name    # Entity name, which is not guaranteed to be unique.
uint8 type     # Entity type.
== ros_gz_interfaces/msg/EntityFactory
string name                             # New name for the entity, overrides the name on the SDF
bool allow_renaming false               # Whether the server is allowed to rename the entity in case of
                                        # overlap with existing entities.

# Only one method is supported at a time (sdf,sdf_filename,clone_name)
string sdf                              # SDF description in string format
string sdf_filename                     # Full path to SDF file.
string clone_name                       # Name of entity to clone

geometry_msgs/Pose pose                 # Pose where the entity will be spawned in the world.
string relative_to "world"              # Pose is defined relative to the frame of this entity.
== ros_gz_interfaces/msg/EntityWrench
std_msgs/Header header            # Time stamp
ros_gz_interfaces/Entity entity   # Entity
geometry_msgs/Wrench wrench       # Wrench to be applied to entity
== ros_gz_interfaces/msg/Float32Array
float32[] data
== ros_gz_interfaces/msg/GuiCamera
# Message for a GUI Camera.

# Optional header data.
std_msgs/Header header

string name
string view_controller
geometry_msgs/Pose pose
TrackVisual track

# Type of projection: "perspective" or "orthographic".
string projection_type
== ros_gz_interfaces/msg/JointWrench
std_msgs/Header header                  # Time stamp
std_msgs/String body_1_name             # Body 1 name string
std_msgs/UInt32 body_1_id               # Body 1 id
std_msgs/String body_2_name             # Body 2 name string
std_msgs/UInt32 body_2_id               # Body 2 id

geometry_msgs/Wrench body_1_wrench      # Body 1 wrench
geometry_msgs/Wrench body_2_wrench      # Body 2 wrench
== ros_gz_interfaces/msg/Light
std_msgs/Header header            # Optional header data

string name                       # Light name

# Light type: constant definition
uint8 POINT       = 0
uint8 SPOT        = 1
uint8 DIRECTIONAL = 2

uint8 type                        # Light type (from constant definitions)

geometry_msgs/Pose pose           # Light pose
std_msgs/ColorRGBA diffuse        # Light diffuse emission
std_msgs/ColorRGBA specular       # Light specular emission
float32 attenuation_constant      # Constant variable in attenuation formula
float32 attenuation_linear        # Linear variable in attenuation formula
float32 attenuation_quadratic     # Quadratic variable in attenuation formula
geometry_msgs/Vector3 direction   # Light direction
float32 range                     # Light range
bool cast_shadows                 # Enable/disable shadow casting
float32 spot_inner_angle          # Spotlight inner cone angle
float32 spot_outer_angle          # Spotlight outer cone angle
float32 spot_falloff              # Falloff between inner and outer cone

uint32 id                         # Unique id of the light

uint32 parent_id                  # Unique id of the light's parent

float32 intensity                 # Light intensity
== ros_gz_interfaces/msg/LogPlaybackStatistics
 # optional header data
std_msgs/Header header

# log start time
builtin_interfaces/Time start_time

# log end time
builtin_interfaces/Time end_time
== ros_gz_interfaces/msg/LogicalCameraImage
# Optional header data.
std_msgs/Header header

# Logical camera pose
geometry_msgs/Pose pose

# Detected models
LogicalCameraImageModel[] model
== ros_gz_interfaces/msg/LogicalCameraImageModel
string name
geometry_msgs/Pose pose
== ros_gz_interfaces/msg/MaterialColor
# Entities that match to apply material color: constant definition
uint8 FIRST     = 0
uint8 ALL       = 1

std_msgs/Header header            # Optional header data
ros_gz_interfaces/Entity entity   # Entity to change material color
std_msgs/ColorRGBA ambient        # Ambient color
std_msgs/ColorRGBA diffuse        # Diffuse color
std_msgs/ColorRGBA specular       # Specular color
std_msgs/ColorRGBA emissive       # Emissive color
float64 shininess                 # Specular exponent
uint8 entity_match                # Entities that match to apply material color
== ros_gz_interfaces/msg/ParamVec
# A message for a vector of parameters data.

# Optional header data.
std_msgs/Header header

# A set of name, value pairs
rcl_interfaces/Parameter[] params
== ros_gz_interfaces/msg/SensorNoise
# A message for specifying sensor noise.

# Noise type
uint8 NONE               = 0
uint8 GAUSSIAN           = 2
uint8 GAUSSIAN_QUANTIZED = 3

# Optional header data.
std_msgs/Header header

# The type of noise
uint8 type

# Noise mean
# Used by GAUSSIAN and GAUSSIAN_QUANTIZED
float64 mean

# Noise standard deviation
# Used by GAUSSIAN and GAUSSIAN_QUANTIZED
float64 stddev

# Noise mean bias
# Used by GAUSSIAN and GAUSSIAN_QUANTIZED
float64 bias_mean

# Noise standard deviation bias
float64 bias_stddev

# Noise precision
# Used by GAUSSIAN_QUANTIZED
float64 precision

# For type "gaussian*", the standard deviation of the noise used to
# drive a process to model slow variations in a sensor bias.
float64 dynamic_bias_stddev

# For type "gaussian*", the correlation time in seconds of the
# noise used to drive a process to model slow variations in a sensor bias.
# A typical value, when used, would be on the order of
# 3600 seconds (1 hour).
float64 dynamic_bias_correlation_time
== ros_gz_interfaces/msg/StringVec
# A message for a vector of string data.

# Optional header data.
std_msgs/Header header

# The vector of strings.
string[] data
== ros_gz_interfaces/msg/TrackVisual
# Message for a tracking a rendering::Visual with a rendering::Camera.

# Optional header data.
std_msgs/Header header

# Name of the visual to track.
string name

# Id of the visual to track.
uint32 id

# True to have the tracking camera inherit the orientation of
# the tracked visual.
bool inherit_orientation

# Minimum follow distance.
float64 min_dist

# Maximum follow distance.
float64 max_dist

# If set to true, the position of the camera is fixed.
bool is_static

# If set to true, the position of the camera is relative to the.
# model reference frame.
bool use_model_frame

# Position of the camera.
geometry_msgs/Vector3 xyz

# If set to true, the camera inherits the yaw rotation of the model.
bool inherit_yaw
== ros_gz_interfaces/msg/VideoRecord
# A message that allows for control of video recording functions.

# Optional header data.
std_msgs/Header header

# True to start video recording.
bool start

# True to stop video recording.
bool stop

# Video encoding format, e.g. "mp4", "ogv".
string format

# filename of the recorded video.
string save_filename
== ros_gz_interfaces/msg/WorldControl
bool pause                                  # Paused state.
bool step                                   #
uint32 multi_step 0                         # Paused after stepping multi_step.
ros_gz_interfaces/WorldReset reset         #
uint32 seed                                 #
builtin_interfaces/Time run_to_sim_time     # A simulation time in the future to run to and
                                            # then pause.
== ros_gz_interfaces/msg/WorldReset
bool all false            # Reset time and model
bool time_only false      # Reset time only
bool model_only false     # Reset model only
== ros_gz_interfaces/msg/WorldStatistics
# optional header data
std_msgs/Header header

# Current simulation time
builtin_interfaces/Time sim_time

# Total time spent paused
builtin_interfaces/Time pause_time

# Current real time
builtin_interfaces/Time real_time

# Whether currently paused
bool paused

# Current iteration count
uint64 iterations

# Total number of models in the world
int32 model_count

# Statistics for log playback
LogPlaybackStatistics log_playback_statistics

# This factor expresses how much real time elapses with each step
# of simulation time.
float64 real_time_factor

# Iteration step size. It's zero when paused.
builtin_interfaces/Time step_size

# True if the simulator is stepping, as opposed to running. This
# field can be ignored if the paused field is true.
bool stepping
== ros_gz_interfaces/srv/ControlWorld
ros_gz_interfaces/WorldControl world_control  # Message to Control world in Gazebo Sim
---
bool success                                   # Return true if control is successful.
== ros_gz_interfaces/srv/DeleteEntity
ros_gz_interfaces/Entity entity  # Gazebo Sim entity to be deleted.
---
bool success                      # Return true if deletion is successful.
== ros_gz_interfaces/srv/SetEntityPose
ros_gz_interfaces/Entity entity    # Gazebo Sim entity.
geometry_msgs/Pose pose             # Pose of entity.
---
bool success                        # Return true if set successfully.
== ros_gz_interfaces/srv/SpawnEntity
ros_gz_interfaces/EntityFactory entity_factory  # Message to create a new entity
---
bool success                                     # Return true if spawned successfully.
== simulation_interfaces/srv/SpawnEntity
# Spawn an entity (a robot, other object) by name or URI
# This interface is deprecated in favour of SpawnEntities.srv
# Support for this interface is indicated through the SPAWNING value in GetSimulationFeatures.

string name                             # A name to give to the spawned entity.
                                        # If empty, the name field in the URI file or resource_string will be used,
                                        # if supported and not empty (e.g. "name" field in SDFormat, URDF).
                                        # If the name is still empty or not unique (as determined by the simulator),
                                        # the service returns a generated name in the entity_name response field if the
                                        # allow_renaming field is set to true. Otherwise, the service call fails and an
                                        # error is returned.
bool allow_renaming                     # Determines whether the spawning succeeds with a non-unique name.
                                        # If it is set to true, the user should always check entity_name response field
                                        # and use it for any further interactions.

Resource entity_resource                # Resource such as SDFormat, URDF, USD or MJCF file, a native prefab, etc.
                                        # Valid URIs can be determined by calling GetSpawnables first. 
                                        # Check simulator format support via the spawn_formats field in GetSimulatorFeatures.
                                        # Using resource_string is supported if GetSimulatorFeatures includes
                                        # the SPAWNING_RESOURCE_STRING feature.

string entity_namespace                 # Spawn the entity with all its interfaces under this namespace.
geometry_msgs/PoseStamped initial_pose  # Initial entity pose.
                                        # The header contains a reference frame, which defaults to global "world" frame.
                                        # This frame must be known to the simulator, e.g. of an object spawned earlier.
                                        # The timestamp field in the header is ignored.

---

# Additional result.result_code values for this service. Check result.error_message for further details.
uint8 NAME_NOT_UNIQUE       = 101       # Given name is already taken by entity and allow_renaming is false.
uint8 NAME_INVALID          = 102       # Given name is invalid in the simulator (e.g. does not meet naming
                                        # requirements such as allowed characters). This is also returned if name is
                                        # empty and allow_renaming is false.
uint8 UNSUPPORTED_FORMAT    = 103       # Format for uri or resource string is unsupported. Check supported formats
                                        # through GetSimulatorFeatures service, in spawn_formats field.
uint8 NO_RESOURCE           = 104       # Both uri and resource string are empty.
uint8 NAMESPACE_INVALID     = 105       # Namespace does not meet namespace naming standards.
uint8 RESOURCE_PARSE_ERROR  = 106       # Resource file or string failed to parse.
uint8 MISSING_ASSETS        = 107       # At least one of resource assets (such as meshes) was not found.
uint8 UNSUPPORTED_ASSETS    = 108       # At least one of resource assets (such as meshes) is not supported.
uint8 INVALID_POSE          = 109       # initial_pose is invalid, such as when the quaternion is invalid or position
                                        # exceeds simulator world bounds.

Result result
string entity_name                      # Spawned entity full name, guaranteed to be unique in the simulation.
                                        # If allow_renaming is true, it may differ from the request name field.
== simulation_interfaces/srv/DeleteEntity
# Remove an entity (a robot, other object) from the simulation.
# Support for this interface is indicated through the DELETING value in GetSimulationFeatures.

string entity                         # Entity identified by its unique name with a namespace,
                                      # as returned by SpawnEntity or GetEntities.

---

Result result
== simulation_interfaces/srv/GetEntities
# Get objects in the scene which can be interacted with, e.g. with using SetEntityState.
# You can get further information about entities through GetEntityInfo and GetEntityState services.
# There is also a GetEntitiesStates service if you would like to get state for each entity.

EntityFilters filters                               # Optional filters for the query, including name, category, tags,
                                                    # and overlap filters.

---

Result result
string[] entities                                   # Unique names of all entities matching the filters.
== simulation_interfaces/srv/GetEntitiesStates
# Get objects in the scene which can be interacted, e.g. with using SetEntityState.
# Use GetEntities service instead if EntityState information for all entities is not needed.
# Support for this interface is indicated through the ENTITY_STATE_GETTING value in GetSimulationFeatures.

EntityFilters filters                               # Optional filters for the query, including name, category, tags,
                                                    # and overlap filters.

---

Result result
string[] entities                                   # Unique names of all entities matching the filters.
EntityState[] states                                # States for these entities.
== simulation_interfaces/srv/GetEntityState
# Get state of an entity.
# Support for this interface is indicated through the ENTITY_STATE_GETTING value in GetSimulationFeatures.

string entity                         # Entity identified by its unique name as returned by GetEntities / SpawnEntity.

---

Result result
EntityState state                     # Entity ground truth state. Valid when result.result = OK.
== simulation_interfaces/srv/SetEntityState
# Set a state of an object, which will result in an instant change in its pose and/or twist.
# Support for this interface is indicated through the ENTITY_STATE_SETTING value in GetSimulationFeatures.

string entity                           # Entity identified by its unique name as returned by GetEntities / SpawnEntity.
EntityState state                       # New state to set immediately. The timestamp in header is ignored.
                                        # If non-zero twist or acceleration is requested for static object, the service call
                                        # fails and RESULT_OPERATION_FAILED is returned.
                                        # Note that the acceleration field may be ignored by simulators.
bool set_pose                           # Flags to choose whether pose, twist or acceleration should be set or ignored.
bool set_twist                          # These can be used to choose which EntityState properties to set.
bool set_acceleration

---

# Additional result.result_code values for this service. Check result.error_message for further details.
uint8 INVALID_POSE          = 101       # initial_pose is invalid, such as when the quaternion is invalid or position
                                        # exceeds simulator world bounds.

Result result
== simulation_interfaces/srv/GetEntityInfo
# Get type and other information about an entity.
# Support for this interface is indicated through the ENTITY_INFO_GETTING value in GetSimulationFeatures.

string entity                         # Entity identified by its unique name as returned by GetEntities.

---

Result result
EntityInfo info                       # Only valid if result.result_code is OK.
== simulation_interfaces/srv/GetSimulationState
# Gets the simulation state (paused, playing, stopped)
# Support for this interface is indicated through the SIMULATION_STATE_GETTING value in GetSimulationFeatures.

---

SimulationState state                      # Current state of the simulation.

Result result
== simulation_interfaces/srv/SetSimulationState
# Change the simulation state
# Support for this interface is indicated through the SIMULATION_STATE_SETTING value in GetSimulationFeatures.
# Support for setting STATE_PAUSED is determined by SIMULATION_STATE_PAUSE feature.

SimulationState state                      # Target state to set for the simulation.

---

uint8 ALREADY_IN_TARGET_STATE   = 101      # Additional result type for this call, which means simulation was already in
                                           # the target state (e.g. was already stopped when STATE_STOPPED was requested).
uint8 STATE_TRANSITION_ERROR    = 102      # The simulator failed to transition to the target state. This might happen
                                           # especially with the transition to STATE_PLAYING from STATE_STOPPED.
                                           # See result.error_message for details.
uint8 INCORRECT_TRANSITION      = 103      # Incorrect transition (pausing when in stopped state).

Result result
== simulation_interfaces/srv/ResetSimulation
# Reset the simulation to the start, including the entire scene and the simulation time.
# Objects that were dynamically spawned are de-spawned.
# Support for this interface is indicated through the SIMULATION_RESET value in GetSimulationFeatures,
# and supported scopes are further detailed by SIMULATION_RESET_TIME, SIMULATION_RESET_STATE, and SIMULATION_RESET_SPAWNED.

uint8 SCOPE_DEFAULT       = 0             # same as SCOPE_ALL.
uint8 SCOPE_TIME          = 1             # Reset simulation time to start.
uint8 SCOPE_STATE         = 2             # Reset state such as poses and velocities. This may include state randomization
                                          # if such feature is available and turned on.
uint8 SCOPE_SPAWNED       = 4             # De-spawns all spawned entities.
uint8 SCOPE_ALL           = 255           # Fully resets simulation to the start, as if it was closed and launched again.

uint8 scope                               # Scope of the reset. Note that simulators might only support some scopes.
                                          # This is a bit field which may be checked for each scope e.g. scope & SCOPE_TIME.

---

Result result
== simulation_interfaces/srv/StepSimulation
# Assuming the simulation is paused, simulate a finite number of steps and return to paused state.
# The service only returns once stepping is complete, which might take considerable time.
# There is an alternative in SimulateSteps action, which is worth considering for a multi-step interface.
# Support for this interface is indicated through the STEP_SIMULATION_SINGLE and STEP_SIMULATION_MULTIPLE values
# in GetSimulationFeatures, for steps = 1 and steps > 1 correspondingly.

uint64 steps 1                      # Step through the simulation loop this many times.

---

Result result                       # Calling with simulation not paused will return RESULT_OPERATION_FAILED and error message.
== simulation_interfaces/srv/GetSimulatorFeatures
# Get a list of features supported by the simulator.
# Simulators adhering to the standard need to implement at least this interface.

---

SimulatorFeatures features
== simulation_interfaces/msg/Resource
# This message is used to specify a resource, either by a URI or by its string content.

string uri              # If uri field is empty, resource_string must not be empty.

string resource_string  # An entity definition file passed as a string, only used if uri is empty.
                        # If uri field is not empty, resource_string field will be ignored.
                        # Simulators may support spawning from a file generated on the fly (e.g. XACRO).
== simulation_interfaces/msg/Result
# Result code and message for service calls.
# Note that additional results for specific services can defined within them using values above 100.

uint8 RESULT_FEATURE_UNSUPPORTED   = 0    # Feature is not supported by the simulator, check GetSimulatorFeatures.
                                          # While feature support can sometimes be deduced from presence of corresponding
                                          # service / action interface, in other cases it is about supporting certain
                                          # call parameters, formats and options within interface call.
uint8 RESULT_OK                    = 1
uint8 RESULT_NOT_FOUND             = 2    # No match for input (such as when entity name does not exist).
uint8 RESULT_INCORRECT_STATE       = 3    # Simulator is in an incorrect state for this interface call, e.g. a service
                                          # requires paused state but the simulator is not paused.
uint8 RESULT_OPERATION_FAILED      = 4    # Request could not be completed successfully even though feature is supported
                                          # and the input is correct; check error_message for details.
                                          # Implementation rule: check extended codes for called service
                                          #  (e.g. SpawnEntity) to provide a return code which is more specific.

uint8 result                              # Result to be checked on return from service interface call
string error_message                      # Additional error description when useful.
== simulation_interfaces/msg/EntityState
# Entity current pose, twist and acceleration

std_msgs/Header header                  # Reference frame and timestamp for pose and twist. Empty frame defaults to world.
geometry_msgs/Pose pose                 # Pose in reference frame, ground truth.
geometry_msgs/Twist twist               # Ground truth linear and angular velocities
                                        # observed in the frame specified by header.frame_id
                                        # See https://github.com/ros2/common_interfaces/pull/240 for conventions.
geometry_msgs/Accel acceleration        # Linear and angular acceleration ground truth, following the same convention.
== simulation_interfaces/msg/EntityFilters
# A set of filters to apply to entity queries. See GetEntities, GetEntitiesStates.

string filter                                       # Optional, defaults to empty. Return entities with matching names.
                                                    # Entity names are matched with the filter regular expression.
                                                    # An empty filter will result in all entities being returned.
                                                    # The regular expression syntax is POSIX Extended,
                                                    # see https://pubs.opengroup.org/onlinepubs/9799919799/ definitions.
                                                    # Applies together with other filters (categories, tags).
EntityCategory[] categories                         # Optional, defaults to empty, which means no category filter.
                                                    # Entities matching any of the categories will be returned.
                                                    # To get entity category, use GetEntityInfo.
                                                    # Applies together with other filters (filter, tags).
                                                    # Check ENTITY_CATEGORIES in GetSimulatorFeatures to determine if
                                                    # your simulator supports entity categories.
TagsFilter tags                                     # Tags filter to apply. To get entity tags, use GetEntityInfo.
                                                    # Applies together with other filters (filter, categories).
                                                    # Check support for this feature (ENTITY_TAGS) in GetSimulationFeatures.
Bounds bounds                                       # if bounds are not empty, the overlap filter is applied
                                                    # and entities overlapping with bounds will be returned.
                                                    # Note that not all bound types might be supported by the simulator,
                                                    # though at least TYPE_SPHERE needs to be supported.
                                                    # Check ENTITY_BOUNDS_BOX and ENTITY_BOUNDS_CONVEX in GetSimulationFeatures
                                                    # to determine whether your simulator supports other bound types.
                                                    # If service is called with filter bounds set to an unsupported type,
                                                    # a FEATURE_UNSUPPORTED result will be returned.
== simulation_interfaces/msg/EntityCategory
# Entity major category, which often warrants a specific way to handle such entity, e.g. when handling humans
# or mapping persistence for dynamic vs static objects.

uint8 CATEGORY_OBJECT         = 0    # Generic or unspecified type.
uint8 CATEGORY_ROBOT          = 1    # A broad category for mobile robots, arms, drones etc.,
                                     # usually with ROS 2 interfaces.
uint8 CATEGORY_HUMAN          = 2    # Simulated humans, e.g. pedestrians, warehouse workers.
                                     # Compared to CATEGORY_DYNAMIC_OBJECT, humans are often expected to be treated
                                     # exceptionally in regards to safety constraints.
uint8 CATEGORY_DYNAMIC_OBJECT = 4    # Vehicles, animals, mobile obstacles, typically to present a detection and
                                     # tracking challenge, such as when simulation is used to test robot perception
                                     # or navigation stack.
uint8 CATEGORY_STATIC_OBJECT  = 5    # Any object which is static, e.g. not supposed to change its pose
                                     # unless by means of SetEntityState.

uint8 category
== simulation_interfaces/msg/EntityInfo
# Entity type and additional information

EntityCategory category     # Major category for the entity. Extra entity type distinction can be made through tags.
string description          # optional: verbose, human-readable description of the entity.
string[] tags               # optional: tags which are useful for filtering and categorizing entities further.
== simulation_interfaces/msg/Bounds
# Bounds which are useful in several contexts, e.g. to avoid spawning with other object overlap,
# or parking in a spot that is too small.
# Certain goals or points might be valid for a small object, but not suitable for a large one,
# or a differently shaped one.
# Bounds can be also checked to ensure certain scenario conditions are met.
# For entities, these limits are relative to entity's canonical link transform, following ROS rep-103 convention.

# As bounds are optional in most interfaces, TYPE_EMPTY signifies empty bounds, to be understood as "unbounded".
# Otherwise, the fields are expected to define a valid volume.
# For spawning with a named pose, you should check whether the entity simulation model fits within the bounds
# before calling SpawnEntity, to avoid overlaps and unstable behavior.

# bounds type
uint8 TYPE_EMPTY         = 0      # No bounds. The points vector will be empty.
uint8 TYPE_BOX           = 1      # Axis-aligned bounding box, points field should have two values,
                                  # which are upper right and lower left corners of the box.
uint8 TYPE_CONVEX_HULL   = 2      # Points define a convex hull (at least 3 non-collinear points).
uint8 TYPE_SPHERE        = 3      # A sphere with center and radius. First element of points vector is the center.
                                  # The x field of the second point of the vector is the radius (y and z are ignored).


uint8 type
geometry_msgs/Vector3[] points           # Points defining the bounded area. Check type field to determine semantics.
                                         # Valid sizes are zero (no bounds), 2 (sphere or box, depending on type field),
                                         # and 3 or more (convex hull).
== simulation_interfaces/msg/TagsFilter
# An utility message type for specification of tag-based filtering

string[] tags                           # Optional, defaults to empty, which means no tags filter.
                                        # Results matching any or all of tags will be returned, depending
                                        # on tags_filter_mode.

uint8 FILTER_MODE_ANY    = 0            # Filter with OR mode (any tag can match).
uint8 FILTER_MODE_ALL    = 1            # Filter with AND mode (all tags need to match).

uint8 filter_mode                       # Set to control filter application for tags.
== simulation_interfaces/msg/SimulationState
# Simulation states used in SetSimulationState and returned in GetSimulationState

uint8 STATE_STOPPED          = 0           # Simulation is stopped, which is equivalent to pausing and resetting with ALL_PAUSED.
                                           # This is typically the default state when simulator is launched.
                                           # Stopped simulation can be played. It can also be paused, which means
                                           # starting simulation in a paused state immediately,
                                           # without any time steps for physics or simulated clock ticks.

uint8 STATE_PLAYING          = 1           # Simulation is playing, can be either paused or stopped.

uint8 STATE_PAUSED           = 2           # Simulation is paused, can be either stopped (which will reset it) or played.

uint8 STATE_QUITTING         = 3           # Closing the simulator application. Switching from STATE_PLAYING or STATE_PAUSED
                                           # states is expected to stop the simulation first, and then exit.
                                           # Simulation interfaces will become unavailable after quitting.
                                           # Running simulation application is outside of the simulation interfaces as
                                           # there is no service to handle the call when the simulator is not up.

uint8 STATE_NO_WORLD         = 4           # Simulation world is currently unloaded.
                                           # The simulation is inactive and cannot be started, stopped, or paused.

uint8 STATE_LOADING_WORLD    = 5           # Simulation world is currently loading.
                                           # The simulation is inactive while world is loading and cannot be started, stopped, or paused.
uint8 state
== simulation_interfaces/msg/SimulatorFeatures
# Features supported by the simulator.

uint8 SPAWNING                  = 0       # Supports spawn interface (SpawnEntity).
uint8 DELETING                  = 1       # Supports deleting entities (DeleteEntity).
uint8 NAMED_POSES               = 2       # Supports predefined named poses (GetNamedPoses).
uint8 POSE_BOUNDS               = 3       # Supports pose bounds (GetNamedPoseBounds).
uint8 ENTITY_TAGS               = 4       # Supports entity tags in interfaces using EntityFilters, such as GetEntities.
uint8 ENTITY_BOUNDS             = 5       # Supports entity bounds (GetEntityBounds).
uint8 ENTITY_BOUNDS_BOX         = 6       # Supports entity filtering with bounds with TYPE_BOX.
uint8 ENTITY_BOUNDS_CONVEX      = 7       # Supports entity filtering with Bounds TYPE_CONVEX_HULL.
uint8 ENTITY_CATEGORIES         = 8       # Supports entity categories, such as in use with EntityFilters or SetEntityInfo.
uint8 SPAWNING_RESOURCE_STRING  = 9       # Supports SpawnEntity resource_string field.

uint8 ENTITY_STATE_GETTING      = 10      # Supports GetEntityState interface.
uint8 ENTITY_STATE_SETTING      = 11      # Supports SetEntityState interface.
uint8 ENTITY_INFO_GETTING       = 12      # Supports GetEntityInfo interface.
uint8 ENTITY_INFO_SETTING       = 13      # Supports SetEntityInfo interface.
uint8 SPAWNABLES                = 14      # Supports GetSpawnables interface.

uint8 SIMULATION_RESET          = 20      # Supports one or more ways to reset the simulation through ResetSimulation.
uint8 SIMULATION_RESET_TIME     = 21      # Supports SCOPE_TIME flag for resetting.
uint8 SIMULATION_RESET_STATE    = 22      # Supports SCOPE_STATE flag for resetting.
uint8 SIMULATION_RESET_SPAWNED  = 23      # Supports SCOPE_SPAWNED flag for resetting.
uint8 SIMULATION_STATE_GETTING  = 24      # Supports GetSimulationState interface.
uint8 SIMULATION_STATE_SETTING  = 25      # Supports SetSimulationState interface. Check SIMULATION_STATE_PAUSE feature
                                          # for setting STATE_PAUSED.
uint8 SIMULATION_STATE_PAUSE    = 26      # Supports the STATE_PAUSED SimulationState in SetSimulationState interface.

uint8 STEP_SIMULATION_SINGLE    = 31      # Supports single stepping through simulation with StepSimulation interface.
uint8 STEP_SIMULATION_MULTIPLE  = 32      # Supports multi-stepping through simulation, either through StepSimulation.
                                          # service or through SimulateSteps action.
uint8 STEP_SIMULATION_ACTION    = 33      # Supports SimulateSteps action interface.

uint8 WORLD_LOADING             = 40      # Supports LoadWorld interface
uint8 WORLD_RESOURCE_STRING     = 41      # Supports LoadWorld resource_string field
uint8 WORLD_TAGS                = 42      # Supports world tags and tag filtering
uint8 WORLD_UNLOADING           = 43      # Supports UnloadWorld interface
uint8 WORLD_INFO_GETTING        = 44      # Supports GetCurrentWorld interface
uint8 AVAILABLE_WORLDS          = 45      # Supports GetAvailableWorlds interface

uint8 SPAWNING_ENTITIES         = 50      # Support spawn multiple entities

uint16[] features                         # A list of simulation features as specified by the list above.

# A list of additional supported formats for spawning, which might be empty. Values may include
#  * sdf (SDFormat)
#  * urdf (Unified Robot Description Format)
#  * usd (Universal Scene Description)
#  * mjcf (MuJoCo's XML format)
# or whatever simulator-native formats that are supported. 
string[] spawn_formats
string custom_info                       # Optional: extra information for the caller, which could point to
                                         # documentation, version compatibility and other useful meta information.
`;var Y=e=>({x:e?.x||0,y:e?.y||0,z:e?.z||0}),me=e=>({x:e?.x||0,y:e?.y||0,z:e?.z||0,w:e?e.w??0:1}),Z=e=>({position:Y(e?.position),orientation:me(e?.orientation)}),he=e=>({linear:Y(e?.linear),angular:Y(e?.angular)}),Fe=(e,t)=>(e?.data?.find(s=>s.key===t)?.value?.[0]||"").replace(/::/g,"/"),Ft=e=>({sec:Number(e?.sec||0),nanosec:Number(e?.nsec||0)}),qe=e=>({sec:e?.sec||0,nsec:e?.nanosec||0}),ne=(e,t)=>({stamp:Ft(e?.stamp),frame_id:t??Fe(e,"frame_id")}),ie=(e,t={})=>({stamp:qe(e?.stamp),data:Object.entries({frame_id:e?.frame_id||"",...t}).map(([s,c])=>({key:s,value:[c]}))}),li=e=>({header:ne(e.header),child_frame_id:Fe(e.header,"child_frame_id")||(e.name||"").replace(/::/g,"/"),transform:{translation:Y(e.position),rotation:me(e.orientation)}}),ci=[e=>({data:e.data??!1}),e=>({data:e.data})],Ne=e=>[t=>({data:t.data??e}),t=>({data:t.data})],qt=[["rosgraph_msgs/msg/Clock","Clock",e=>({clock:Ft(e.sim)}),e=>({sim:qe(e.clock)})],["geometry_msgs/msg/Twist","Twist",he,he],["geometry_msgs/msg/TwistStamped","Twist",e=>({header:ne(e.header),twist:he(e)}),e=>({header:ie(e.header),...he(e.twist)})],["nav_msgs/msg/Odometry","Odometry",e=>({header:ne(e.header),child_frame_id:Fe(e.header,"child_frame_id"),pose:{pose:Z(e.pose),covariance:new Array(36).fill(0)},twist:{twist:he(e.twist),covariance:new Array(36).fill(0)}}),e=>({header:ie(e.header,{child_frame_id:e.child_frame_id}),pose:Z(e.pose.pose),twist:he(e.twist.twist)})],["tf2_msgs/msg/TFMessage","Pose_V",e=>({transforms:(e.pose||[]).map(li)}),e=>({pose:e.transforms.map(t=>({header:ie(t.header,{child_frame_id:t.child_frame_id}),name:t.child_frame_id,position:Y(t.transform.translation),orientation:me(t.transform.rotation)}))})],["sensor_msgs/msg/JointState","Model",e=>({header:ne(e.header),name:(e.joint||[]).map(t=>t.name),position:(e.joint||[]).map(t=>t.axis1?.position||0),velocity:(e.joint||[]).map(t=>t.axis1?.velocity||0),effort:(e.joint||[]).map(t=>t.axis1?.force||0)}),e=>({header:ie(e.header),joint:e.name.map((t,s)=>({name:t,axis1:{position:e.position[s]||0,velocity:e.velocity[s]||0}}))})],["sensor_msgs/msg/LaserScan","LaserScan",e=>({header:ne(e.header,(e.frame||"").replace(/::/g,"/")),angle_min:Math.fround(e.angle_min||0),angle_max:Math.fround(e.angle_max||0),angle_increment:Math.fround(e.angle_step||0),time_increment:0,scan_time:0,range_min:Math.fround(e.range_min||0),range_max:Math.fround(e.range_max||0),ranges:(e.ranges||[]).map(Math.fround),intensities:(e.intensities||[]).map(Math.fround)}),e=>({header:ie(e.header),frame:e.header.frame_id,angle_min:e.angle_min,angle_max:e.angle_max,angle_step:e.angle_increment,range_min:e.range_min,range_max:e.range_max,count:e.ranges.length,vertical_count:1,ranges:[...e.ranges],intensities:[...e.intensities]})],["sensor_msgs/msg/Imu","IMU",e=>({header:ne(e.header),orientation:me(e.orientation),orientation_covariance:new Array(9).fill(0),angular_velocity:Y(e.angular_velocity),angular_velocity_covariance:new Array(9).fill(0),linear_acceleration:Y(e.linear_acceleration),linear_acceleration_covariance:new Array(9).fill(0)}),e=>({header:ie(e.header),orientation:me(e.orientation),angular_velocity:Y(e.angular_velocity),linear_acceleration:Y(e.linear_acceleration)})],["sensor_msgs/msg/Image","Image",e=>({header:ne(e.header),height:e.height||0,width:e.width||0,encoding:"rgb8",is_bigendian:0,step:e.step||0,data:e.data||new Uint8Array(0)}),e=>({header:ie(e.header),width:e.width,height:e.height,step:e.step,data:Uint8Array.from(e.data),pixel_format_type:3})],["geometry_msgs/msg/PoseArray","Pose_V",e=>({header:ne(e.header),poses:(e.pose||[]).map(Z)}),e=>({header:ie(e.header),pose:e.poses.map(Z)})],["geometry_msgs/msg/PoseStamped","Pose",e=>({header:ne(e.header),pose:Z(e)}),e=>({header:ie(e.header),...Z(e.pose)})],["geometry_msgs/msg/Pose","Pose",Z,Z],["geometry_msgs/msg/Vector3","Vector3d",Y,Y],["geometry_msgs/msg/Point","Vector3d",Y,Y],["geometry_msgs/msg/Quaternion","Quaternion",me,me],["std_msgs/msg/String","StringMsg",...Ne("")],["std_msgs/msg/Bool","Boolean",...ci],["std_msgs/msg/Float64","Double",...Ne(0)],["std_msgs/msg/Float32","Float",...Ne(0)],["std_msgs/msg/Int32","Int32",...Ne(0)],["std_msgs/msg/Empty","Empty",()=>({}),()=>({})]],mi="actuator_msgs/msg/Actuators builtin_interfaces/msg/Time geometry_msgs/msg/PoseWithCovariance geometry_msgs/msg/PoseWithCovarianceStamped geometry_msgs/msg/Transform geometry_msgs/msg/TransformStamped geometry_msgs/msg/TwistWithCovariance geometry_msgs/msg/TwistWithCovarianceStamped geometry_msgs/msg/Wrench geometry_msgs/msg/WrenchStamped gps_msgs/msg/GPSFix rcl_interfaces/msg/ParameterValue sensor_msgs/msg/BatteryState sensor_msgs/msg/CameraInfo sensor_msgs/msg/FluidPressure sensor_msgs/msg/Joy sensor_msgs/msg/MagneticField sensor_msgs/msg/NavSatFix sensor_msgs/msg/PointCloud2 sensor_msgs/msg/Range std_msgs/msg/ColorRGBA std_msgs/msg/Header std_msgs/msg/UInt32 trajectory_msgs/msg/JointTrajectory".split(" "),di={"ros_gz_interfaces/srv/ControlWorld":["WorldControl",e=>({...e.world_control,reset:e.world_control.reset,run_to_sim_time:qe(e.world_control.run_to_sim_time)})],"ros_gz_interfaces/srv/SpawnEntity":["EntityFactory",e=>({...e.entity_factory,pose:Z(e.entity_factory.pose)})],"ros_gz_interfaces/srv/DeleteEntity":["Entity",e=>({...e.entity})],"ros_gz_interfaces/srv/SetEntityPose":["Pose",e=>({name:e.entity.name,id:e.entity.id,...Z(e.pose)})]},Ut=`Bridge a collection of ROS2 and Gazebo Transport topics and services.

  parameter_bridge [<topic@ROS2_type@Ign_type> ..]  [<service@ROS2_srv_type[@Ign_req_type@Ign_rep_type]> ..]

Topics: The first @ symbol delimits the topic name from the message types.
Following the first @ symbol is the ROS message type.
The ROS message type is followed by an @, [, or ] symbol where
    @  == a bidirectional bridge, 
    [  == a bridge from Gazebo to ROS,
    ]  == a bridge from ROS to Gazebo.
Following the direction symbol is the Gazebo Transport message type.

Services: The first @ symbol delimits the service name from the types.
Following the first @ symbol is the ROS service type.
Optionally, you can include the Gazebo request and response type
separated by the @ symbol.
It is only supported to expose Gazebo services as ROS services, i.e.
the ROS service will forward request to the Gazebo service and then forward
the response back to the ROS client.

A bidirectional bridge example:
    parameter_bridge /chatter@std_msgs/String@gz.msgs.StringMsg

A bridge from Gazebo to ROS example:
    parameter_bridge /chatter@std_msgs/String[gz.msgs.StringMsg

A bridge from ROS to Gazebo example:
    parameter_bridge /chatter@std_msgs/String]gz.msgs.StringMsg
A service bridge:
    parameter_bridge /world/default/control@ros_gz_interfaces/srv/ControlWorld
Or equivalently:
    parameter_bridge /world/default/control@ros_gz_interfaces/srv/ControlWorld@gz.msgs.WorldControl@gz.msgs.Boolean
`,Wt={"@":"BIDIRECTIONAL","[":"GZ_TO_ROS","]":"ROS_TO_GZ"};function ui(e){let t=e.indexOf("@");if(t<=0)return null;let s=e.slice(0,t),c=e.slice(t+1),d=null;for(let _ of["@","[","]"])if(t=c.indexOf(_),t>0){d=_;break}let S=d?c.slice(0,t):c,u=d?c.slice(t+1):"";if(S.includes("/srv/")){if(d&&d!=="@")return null;let[_,y]=u.split("@");return d&&(!_||!y)?null:{service:s,ros_type:S,req:_||"",rep:y||""}}return!u||u.includes("@")?null:{ros:s,gz:s,ros_type:S,gz_type:u,way:Wt[d]}}var Mt={CLOCK:{reliability:"best_effort",depth:1},SENSOR_DATA:"sensor",PARAMETERS:"params",SERVICES:10,SYSTEM_DEFAULT:10,BEST_AVAILABLE:10},Bt=e=>Vt(e,!0),Yt=e=>Vt(e,!1);async function Vt(e,t){let s=_e(e),{sys:c}=e,{args:d}=s;if(e.argv.length<2&&t)return e.line(Ut),255;let S=d.map(ui);if(S.includes(null))return e.line(Ut),255;let u=s.node("ros_gz_bridge"),_=u.declare("subscription_heartbeat",{t:"integer",v:1e3}),y=u.declare("config_file",{t:"string",v:""}),N=u.declare("lazy",{t:"bool",v:!1}),v=u.declare("expand_gz_topic_names",{t:"bool",v:!1}),p=u.declare("override_timestamps_with_wall_time",{t:"bool",v:!1}),b=u.declare("override_frame_id",{t:"string",v:""}),l=u.declare("bridge_names",{t:"string_array",v:[]})||[],w=we(e),A=new Set,P=(r,E)=>{A.has(r+E)||(A.add(r+E),u.log("info",`Passing message from ${r} to ${E} (showing msg only once per type)`))},B=(r,E)=>{e.err(`[ERROR] [${c.tstamp()}] [${r}]: ${E}
`)},M=0,K=r=>{let E=qt.find(([se,ue])=>se===r.ros_type&&`gz.msgs.${ue}`===r.gz_type),h=v?u.resolve(r.gz):r.gz.startsWith("/")?r.gz:`/${r.gz}`,O=r.lazy??N,Q={GZ_TO_ROS:`Creating GZ->ROS Bridge: [${r.gz} (${r.gz_type}) -> ${r.ros} (${r.ros_type})] (Lazy ${Number(O)})`,ROS_TO_GZ:`Creating ROS->GZ Bridge: [${r.ros} (${r.ros_type}) -> ${r.gz} (${r.gz_type})] (Lazy ${Number(O)})`},j=r.way==="BIDIRECTIONAL"?["GZ_TO_ROS","ROS_TO_GZ"]:[r.way];for(let se of j){if(u.log("info",Q[se]),!E){let te=mi.includes(r.ros_type)&&/^gz\.msgs\.\w+$/.test(r.gz_type);u.log("warn",`Failed to create a bridge for topic [${r.ros}] with ROS2 type [${r.ros_type}] to topic [${r.gz}] with Gazebo Transport type [${r.gz_type}]: ${te?"The bridge of this page does not know this pair. The real one may.":"No template specialization for the pair"}`);return}M++;let[,ue,Pe,ee]=E;if(se==="GZ_TO_ROS"){let te=u.pub(r.ros,r.ros_type,r.qos??10);e.defer(w.subscribe(h,ue,ae=>{if(!e.alive||e.held||O&&!te.matched.size)return;let n=Pe(ae);n.header&&((r.frame||b)&&(n.header.frame_id=r.frame||b),p&&(n.header.stamp=c.sched.stamp())),te.publish(n)},u))}else{let te=w.advertise(h,ue,u);e.defer(()=>te.stop()),u.sub(r.ros,r.ros_type,(ae,n)=>{n?.pub?.node!==u&&(P(`ROS ${r.ros_type}`,`Gazebo ${r.gz_type}`),te.publish(ee(ae)))},r.qos??10)}}},F=r=>{u.log("info",`Creating ROS->GZ service bridge [${r.service} (${r.ros_type} -> ${r.req}/${r.rep})]`);let E=di[r.ros_type];if(!E||r.req&&r.req!==`gz.msgs.${E[0]}`){u.log("warn",`Failed to create a bridge for service [${r.service}] with ROS2 type [${r.ros_type}]  and Gazebo types [${r.req}/${r.rep}]: No template specialization for the specified service type`);return}M++,u.serve(r.service,r.ros_type,(h,O)=>{let Q=w.services.get(r.service);Q&&Q.run(E[1](h),j=>O({success:!!j.data}))})},L=[],X=r=>{let E=j=>B("BridgeConfig",`Could not parse entry: ${j}`);if(!r||typeof r!="object"||Array.isArray(r))return E("entry must be a YAML map");let h=j=>r[j]===void 0||r[j]===null?"":String(r[j]);for(let j of["ros_topic_name","gz_topic_name"])if(h("topic_name")&&h(j))return E(`topic_name and ${j} are mutually exclusive`);if(h("service_name"))return!h("gz_req_type_name")||!h("gz_rep_type_name")?E("both gz_req_type_name and gz_rep_type_name must be set"):L.push({service:h("service_name"),ros_type:h("ros_type_name"),req:h("gz_req_type_name"),rep:h("gz_rep_type_name")});if(!h("ros_type_name")||!h("gz_type_name"))return E("both ros_type_name and gz_type_name must be set");let O=h("direction")||"BIDIRECTIONAL";if(!Object.values(Wt).includes(O))return E(`invalid direction [${O}]`);if(h("qos_profile")&&!(h("qos_profile")in Mt))return E(`Invalid QoS profile '${h("qos_profile")}'`);let Q=h("topic_name")||h("ros_topic_name")||h("gz_topic_name");return L.push({ros:h("ros_topic_name")||Q,gz:h("gz_topic_name")||Q,ros_type:h("ros_type_name"),gz_type:h("gz_type_name"),way:O,frame:h("frame_id"),lazy:r.lazy===void 0?void 0:!!r.lazy,qos:h("qos_profile")?Mt[h("qos_profile")]:Number(r.publisher_queue)||void 0})},V=()=>{L.length=0;let r=e.fs.abs(y,e.cwd),E=e.fs.isFile(r)?e.fs.read(r):null;if(E===null)B("readFromYamlFile",`Could not parse config: failed to open file [${y}]`);else if(!E)B("readFromYamlFile",`Could not parse config: file empty [${y}]`);else{let h;try{h=fe(E)}catch(O){if(!(O instanceof Ye))throw O;return e.err(`terminate called after throwing an instance of 'YAML::ParserException'
  what():  yaml-cpp: error at ${/line \d+(, column \d+)?/.exec(O.message)?.[0]||"line 1"}: ${O.message}
[ros2run]: Aborted
`),250}Array.isArray(h)?h.forEach(X):B("readFromYaml","Could not parse config: top level must be a YAML sequence")}return 0};for(let r of l){let E=O=>u.declare(`bridges.${r}.${O}`,{t:"string",v:""}),h=Object.fromEntries(["ros_topic_name","gz_topic_name","ros_type_name","gz_type_name","direction","qos_profile","frame_id","service_name","gz_req_type_name","gz_rep_type_name"].map(O=>[O,E(O)]));X(Object.fromEntries(Object.entries(h).filter(([,O])=>O!=="")))}let re=L.splice(0);for(let r of S)(r.service?F:K)(r);let J=null,z=()=>{if(!(M||J!==null)){if(y){let r=V();if(r){J=r,e.die(r);return}}for(let r of[...L,...re])(r.service?F:K)(r)}};return e.every(_,z),e.forever()}var Li=qt.map(([e,t])=>[e,`gz.msgs.${t}`]);async function Ht(e,t,s){for(;;){t.log("info","Requesting list of world names.");for(let c=0;c<25;c++){await e.sleep(200);let d=s.services.get("/gazebo/worlds");if(d)return new Promise(S=>d.run({},u=>(e.sys.sched.woke=!0,S(u.data[0]))))}}}async function Zt(e,t,s,c,d){for(;;){let S=s.services.get(c);if(S)return e.wait(new Promise(u=>S.run(d,_=>(e.sys.sched.woke=!0,u(_)))));await e.sleep(5e3),t.log("warn",`Waiting for service [${c}] to become available ...`)}}var pi="world file param string topic name allow_renaming x y z R P Y".split(" ");function fi(e){let t={};for(let s=0;s<e.length;s++){let c=/^--?([A-Za-z_]+)(?:=(.*))?$/s.exec(e[s]);if(c){if(!pi.includes(c[1]))return{unknown:c[1]};c[1]==="allow_renaming"?t[c[1]]=c[2]===void 0||c[2]==="true":t[c[1]]=c[2]??e[++s]??""}}return t}async function Kt(e){let t=_e(e),s=t.node("ros_gz_sim"),c=we(e),d=fi(t.args);if(d.unknown)return e.err(`ERROR: unknown command line flag '${d.unknown}'
`),1;let S=z=>String(s.declare(z,{t:"string",v:""})||""),u=z=>s.declare(z,{t:"double",v:0})||Number(d[z])||0,_=Object.fromEntries(["world","file","string","topic","name"].map(z=>[z,S(z)])),y=s.declare("allow_renaming",{t:"bool",v:!1})||!!d.allow_renaming,[N,v,p,b,l,w]=["x","y","z","R","P","Y"].map(u),A=_.world||d.world||await Ht(e,s,c),P={allow_renaming:y,name:_.name||d.name||""};e.onSignal=()=>(s.log("info","Entity creation was interrupted."),!1);let B=_.file||_.string||_.topic,M=z=>B?_[z]:d[z];if(M("file"))P.sdf_filename=M("file");else if(!B&&d.param){if(s.declare(d.param,{t:"string",v:""}),P.sdf=s.get(d.param),!P.sdf)return s.log("error",`Failed to get XML from param [${d.param}].`),255}else if(M("string"))P.sdf=M("string");else if(M("topic")){let z=M("topic"),r=null;s.sub(z,"std_msgs/msg/String",E=>r??=E.data,{reliability:"reliable",durability:"transient_local",depth:1}),e.onSignal=()=>(s.log("error",`Failed to get XML from topic [${z}].`),!1);for(let E=0;r===null;E++)E%10===0&&s.log("info",`Waiting messages on topic [${z}].`),await e.sleep(100);e.onSignal=null,P.sdf=r}else return s.log("error",t.args.length?"Must specify either -file, -param, -string or -topic":"Must specify either file, string or topic as ROS 2 parameters"),255;let K=[b,l,w].map(z=>[Math.cos(z/2),Math.sin(z/2)]),[[F,L],[X,V],[re,J]]=K;return P.pose={position:{x:N,y:v,z:p},orientation:{w:F*X*re+L*V*J,x:L*X*re-F*V*J,y:F*V*re+L*X*J,z:F*X*J-L*V*re}},await Zt(e,s,c,`/world/${A}/create`,P),s.log("info","Entity creation successful."),0}async function Xt(e){let t=_e(e).node("ros_gz_sim_remove_entity"),s=we(e),c=t.declare("world",{t:"string",v:""}),d=t.declare("entity_name",{t:"string",v:""}),S=c||await Ht(e,t,s);return d?(await Zt(e,t,s,`/world/${S}/remove`,{name:d,type:2}),t.log("info","Entity removal successful."),0):(t.log("info","Entity to remove name is not provided, entity will not be removed."),255)}var de={result:1,error_message:""},We=(e,t)=>({result:e,error_message:t});async function Jt(e){let t=_e(e).node("gzserver"),s=t.declare("world_sdf_file",{t:"string",v:""}),c=t.declare("world_sdf_string",{t:"string",v:""}),d=t.declare("verbosity_level",{t:"integer",v:4}),S="simulation_interfaces/srv/",u=_=>{let y=(l,w,A)=>t.serve(`~/${l}`,S+w,(P,B)=>B(A(P)||{result:de})),N=()=>({sec:Math.floor(_.now/1e3),nanosec:Math.round(_.now%1e3*1e6)}),v=l=>{let w;try{w=new RegExp(`^(?:${l||".*"})$`)}catch{w=/^$/}return[..._.bodies.keys()].filter(A=>w.test(A))},p=l=>({header:{stamp:N(),frame_id:"world"},pose:{position:l.pose.t,orientation:l.q},twist:{linear:{...l.v},angular:{x:0,y:0,z:l.turn}},acceleration:{}}),b=l=>({result:We(2,`Requested entity: ${l} not found`)});y("get_simulation_state","GetSimulationState",()=>({state:{state:_.paused?2:1},result:de})),y("set_simulation_state","SetSimulationState",l=>{let w=l.state.state;w===0?be(_,{reset:{all:!0},pause:!0}):w===1||w===2?be(_,{pause:w===2}):w===3&&e.sys.sched.after(50,()=>e.signal("SIGTERM"))}),y("reset_simulation","ResetSimulation",()=>be(_,{reset:{all:!0},pause:_.paused})),y("step_simulation","StepSimulation",l=>_.paused?be(_,{multi_step:l.steps||1}):{result:We(3,"Simulation has to be paused before stepping")}),y("get_entities","GetEntities",l=>({result:de,entities:v(l.filters.filter)})),y("get_entities_states","GetEntitiesStates",l=>{let w=v(l.filters.filter);return{result:de,entities:w,states:w.map(A=>p(_.bodies.get(A)))}}),y("get_entity_state","GetEntityState",l=>{let w=_.bodies.get(l.entity);return w?{result:de,state:p(w)}:b(l.entity)}),y("get_entity_info","GetEntityInfo",l=>_.bodies.has(l.entity)?{result:de}:b(l.entity)),y("set_entity_state","SetEntityState",l=>{let w=_.bodies.get(l.entity);if(!w)return b(l.entity);let{position:A,orientation:P}=l.state.pose;return w.moveTo(A.x,A.y,A.z,Be(P)[2]),_.changed()}),y("get_simulator_features","GetSimulatorFeatures",()=>({features:{features:[0,1,10,11,13,20,30,31,40,41],spawn_formats:["sdf","urdf"]}})),y("spawn_entity","SpawnEntity",l=>{let w=[],A=l.initial_pose.pose,P=Et(e,_,{name:l.name,allow_renaming:l.allow_renaming,sdf:l.entity_resource.resource_string,sdf_filename:l.entity_resource.uri.replace(/^file:\/\//,""),pose:{position:A.position,orientation:A.orientation}},(M,K,F)=>w.push(F)),B=w.some(M=>/already exists/.test(M));return{result:P?de:We(B?101:106,w.join(" ")),entity_name:P?l.name:""}}),y("delete_entity","DeleteEntity",l=>_.remove(l.entity)?null:b(l.entity))};return vt(e,{file:s||(c?null:"empty.sdf"),text:c||null,running:!0,gui:!1,level:Math.min(3,d),ready:u})}var U=e=>({s:"config",name:e}),ze=(e,...t)=>({s:"path",parts:[{s:"share",pkg:e},...t]}),I=(e,t,s)=>({type:"arg",name:e,default:t,desc:s}),ye=e=>({s:"value",v:e,t:"str"}),Qt=e=>({type:"exec",cmd:["gz sim",U("gz_args"),"--force-version",U("gz_version")],shell:!0,name:"gazebo",output:"screen",shutdown:e,cond:e?{s:"not",x:{s:"eq",a:U("on_exit_shutdown"),b:"false"}}:{s:"eq",a:U("on_exit_shutdown"),b:"false"}}),gi=[I("gz_args","","Arguments to be passed to Gazebo Sim"),I("gz_version","10","Gazebo Sim's major version"),I("ign_args","","Deprecated: Arguments to be passed to Gazebo Sim"),I("ign_version","","Deprecated: Gazebo Sim's major version"),I("debugger","false","Run in Debugger"),I("debug_env","false","Debug environment variables"),I("on_exit_shutdown","false","Shutdown on gz-sim exit"),Qt(!1),Qt(!0)],_i=[I("world_sdf_file","","Path to the SDF world file"),I("world_sdf_string","","SDF world string"),I("verbosity_level","4","The verbosity level of the Gazebo server (0=FATAL, 4=DEBUG)"),{type:"node",pkg:"ros_gz_sim",exec:"gzserver",output:"screen",params:[{world_sdf_file:ye(U("world_sdf_file")),world_sdf_string:ye(U("world_sdf_string")),verbosity_level:U("verbosity_level")}]}],hi=[I("world","","World name"),I("file","","SDF filename"),I("model_string","","XML(SDF) string"),I("topic","","Get XML from this topic"),I("entity_name","","Name of the entity"),I("allow_renaming","False","Whether the entity allows renaming or not"),...["x","y","z","R","P","Y"].map(e=>I(e,"0.0",`${e} of the start pose`)),{type:"node",pkg:"ros_gz_sim",exec:"create",output:"screen",params:[{...Object.fromEntries(Object.entries({world:"world",file:"file",string:"model_string",topic:"topic",name:"entity_name"}).map(([e,t])=>[e,ye(U(t))])),allow_renaming:U("allow_renaming"),...Object.fromEntries(["x","y","z","R","P","Y"].map(e=>[e,U(e)]))}]}],yi=[I("bridge_name",null,"Name of ros_gz_bridge node"),I("config_file",null,"YAML config file"),{type:"node",pkg:"ros_gz_bridge",exec:"bridge_node",name:U("bridge_name"),output:"screen",params:[{config_file:ye(U("config_file"))}]}],wi=[I("world","arena","World to load: arena, maze, room, depot, yard ..."),I("options","-r","More words for gz sim. -r starts at once"),I("x","0.0","Start x"),I("y","0.0","Start y"),{type:"include",file:ze("ros_gz_sim","launch","gz_sim.launch.py"),args:{gz_args:[ze("kit_gazebo","worlds",U("world")),".sdf ",U("options")]}},{type:"node",pkg:"robot_state_publisher",exec:"robot_state_publisher",output:"screen",params:[{robot_description:ye({s:"command",cmd:["xacro ",ze("kit_gazebo","urdf","kit.urdf.xacro")]}),use_sim_time:!0}]},{type:"node",pkg:"ros_gz_sim",exec:"create",output:"screen",args:["-name","kit","-topic","robot_description","-z","0.01","-x",U("x"),"-y",U("y")]},{type:"node",pkg:"ros_gz_bridge",exec:"parameter_bridge",output:"screen",params:[{config_file:ye(ze("kit_gazebo","config","bridge.yaml"))}]}];function ei(e){let t=null,s=[],c=()=>{t&&(e.types.register(t,s.join(`
`)),e.types.builtin.add(t))};for(let d of Dt.split(`
`).slice(1))d.startsWith("== ")?(c(),t=d.slice(3).trim(),s=[]):s.push(d);c(),e.addPackage({name:"ros_gz",version:"4.0.0",desc:"Meta-package containing interfaces for using ROS 2 with Gazebo simulation."}),e.addPackage({name:"ros_gz_interfaces",version:"4.0.0",desc:"Message and service data structures for interacting with Gazebo from ROS2."}),e.addPackage({name:"simulation_interfaces",version:"2.0.0",desc:"A package with simulation interfaces including messages, services and actions"}),e.addPackage({name:"ros_gz_sim",version:"4.0.0",desc:"Tools for using Gazebo Sim simulation with ROS.",execs:{create:Kt,gzserver:Jt,remove:Xt},launch:{"gz_sim.launch.py":{ir:gi},"gz_server.launch.py":{ir:_i},"gz_spawn_model.launch.py":{ir:hi}}}),e.addPackage({name:"ros_gz_bridge",version:"4.0.0",desc:"Bridge communication between ROS and Gazebo Transport",execs:{bridge_node:Yt,parameter_bridge:Bt},launch:{"ros_gz_bridge.launch.py":{ir:yi}}}),e.addPackage({name:"kit_gazebo",desc:"Kit in Gazebo: worlds, the model with motors and sensors, and the bridge.",share:{"urdf/kit.urdf.xacro":ft,"config/bridge.yaml":gt,...Object.fromEntries(Object.entries(pt).map(([d,S])=>[`worlds/${d}`,S]))},launch:{"sim.launch.py":{ir:wi,text:_t}}});for(let d of Object.values(e.hosts))for(let[S,u]of Object.entries(ut))d.fs.put(`${bt}/worlds/${S}`,u);e.bin.gz={ros:!0,run:St}}var ti=`def turn(a):
    """The same angle, between -pi and pi."""
    return math.atan2(math.sin(a), math.cos(a))


def sectors(scan):
    """The nearest thing in each of 72 directions. The first one is straight ahead, then left."""
    near = [math.inf] * 72
    for i, d in enumerate(scan.ranges):
        if d >= scan.range_min:
            k = round(math.degrees(scan.angle_min + i * scan.angle_increment) / 5) % 72
            near[k] = min(near[k], d)
    return near
`,ii=`"""Drives from A, where the robot stands now, to B. It goes around things, and needs no map.

python3 go_to_point.py --ros-args -p x:=6.8 -p y:=2.8
x: metres ahead of the start, y: metres to the left of it
"""
import math

import rclpy
from rclpy.node import Node
from rclpy.qos import qos_profile_sensor_data
from rclpy.signals import SignalHandlerOptions
from geometry_msgs.msg import Twist
from nav_msgs.msg import Odometry
from sensor_msgs.msg import LaserScan

SPEED = 0.5   # metres per second
WIDTH = 0.28  # room that the robot needs to each side, in metres
LOOK = 1.0    # so far ahead the way has to be free


${ti}

def free_way(near, want, far, last):
    """The free direction that is nearest to the wanted one, or None."""
    best = None
    for a in [want] + [math.radians(5 * i) for i in range(72)]:
        for k, d in enumerate(near):
            b = math.radians(5 * k) - a
            if 0.0 < d * math.cos(b) < far and abs(d * math.sin(b)) < WIDTH:
                break  # something stands in this way
        else:
            cost = abs(turn(a - want)) + 0.8 * abs(turn(a - last))
            if best is None or cost < best[0]:
                best = (cost, turn(a))
    return best and best[1]


class GoToPoint(Node):
    def __init__(self):
        super().__init__('go_to_point')
        self.x = self.declare_parameter('x', 2.5).value
        self.y = self.declare_parameter('y', 0.0).value
        self.pose = None  # where the robot is, seen from its start
        self.last = None  # the direction it took last
        self.there = False
        self.pub = self.create_publisher(Twist, 'cmd_vel', 10)
        self.create_subscription(Odometry, 'odom', self.on_odom, 10)
        self.create_subscription(LaserScan, 'scan', self.on_scan, qos_profile_sensor_data)
        self.get_logger().info(f'Going to ({self.x}, {self.y})')

    def on_odom(self, msg):
        p, q = msg.pose.pose.position, msg.pose.pose.orientation
        yaw = math.atan2(2 * (q.w * q.z + q.x * q.y), 1 - 2 * (q.y * q.y + q.z * q.z))
        self.pose = p.x, p.y, yaw

    def on_scan(self, scan):
        if self.pose is None or self.there:
            return
        x, y, yaw = self.pose
        away = math.hypot(self.x - x, self.y - y)
        if away < 0.15:
            self.there = True
            self.drive(0.0, 0.0)
            self.get_logger().info(f'Arrived at ({x:.2f}, {y:.2f})')
            return
        self.get_logger().info(f'{away:.1f} m to go', throttle_duration_sec=2.0)
        want = math.atan2(self.y - y, self.x - x) - yaw
        last = want if self.last is None else self.last - yaw
        a = free_way(sectors(scan), want, min(LOOK, away), last)
        self.last = None if a is None else a + yaw
        if a is None:
            self.drive(0.0, 0.8)  # no way is free: look around
        else:
            # Straight on is fast. The more it has to turn, the slower it gets.
            self.drive(SPEED * max(0.0, 1.0 - abs(a) / 0.9), max(-1.5, min(1.5, 2.0 * a)))

    def drive(self, v, w):
        msg = Twist()
        msg.linear.x = v
        msg.angular.z = w
        self.pub.publish(msg)


# Without this option, Ctrl+C would end ROS 2 before the robot has heard that it has to stop.
rclpy.init(signal_handler_options=SignalHandlerOptions.NO)
node = GoToPoint()
try:
    while not node.there:
        rclpy.spin_once(node)
except KeyboardInterrupt:
    node.drive(0.0, 0.0)
`,ni=`"""Drives around by itself while SLAM draws the map, until the map does not grow any more.

ros2 launch slam_toolbox online_async_launch.py      (in another terminal)
python3 draw_map.py
"""
import math

import rclpy
from rclpy.node import Node
from rclpy.qos import DurabilityPolicy, QoSProfile, qos_profile_sensor_data
from rclpy.signals import SignalHandlerOptions
from geometry_msgs.msg import Twist
from nav_msgs.msg import OccupancyGrid
from sensor_msgs.msg import LaserScan

SPEED = 0.4
NEAR = 0.55   # turn when something is nearer than this, in metres
ROUNDS = 12   # so many maps without news, and it is ready


${ti}

class DrawMap(Node):
    def __init__(self):
        super().__init__('draw_map')
        self.side = 0    # 1: turning left, -1: right, 0: driving
        self.known = 0   # cells of the map that are not unknown
        self.quiet = 0   # maps without anything new
        self.ready = False
        self.pub = self.create_publisher(Twist, 'cmd_vel', 10)
        self.create_subscription(LaserScan, 'scan', self.on_scan, qos_profile_sensor_data)
        kept = QoSProfile(depth=1, durability=DurabilityPolicy.TRANSIENT_LOCAL)
        self.create_subscription(OccupancyGrid, 'map', self.on_map, kept)

    def on_map(self, msg):
        known = sum(1 for cell in msg.data if cell >= 0)
        new = known - self.known
        self.known = max(known, self.known)
        self.quiet = 0 if new > 0.01 * known else self.quiet + 1
        area = known * msg.info.resolution ** 2
        self.get_logger().info(f'{area:.0f} square metres are on the map')
        if self.quiet >= ROUNDS:
            self.ready = True

    def on_scan(self, scan):
        near = sectors(scan)
        front = min(near[k] for k in range(-8, 9))  # 40 degrees to both sides
        if front > NEAR:
            self.side = 0
            self.drive(SPEED, 0.0)
            return
        if self.side == 0:  # choose the side with more room once, and keep to it
            left = sum(min(d, 3.0) for d in near[1:19])
            right = sum(min(d, 3.0) for d in near[54:72])
            self.side = 1 if left >= right else -1
        self.drive(0.0, self.side * 1.0)

    def drive(self, v, w):
        msg = Twist()
        msg.linear.x = v
        msg.angular.z = w
        self.pub.publish(msg)


rclpy.init(signal_handler_options=SignalHandlerOptions.NO)
node = DrawMap()
try:
    while not node.ready:
        rclpy.spin_once(node)
    print('The map is ready. Save it with: ros2 run nav2_map_server map_saver_cli -f ~/my_map')
except KeyboardInterrupt:
    pass
node.drive(0.0, 0.0)
`,ri=`"""From A to B and back with Nav2: it knows the map, plans the way, and steers around what is new.

ros2 launch kit_navigation navigation.launch.py      (in another terminal)
python3 nav2_a_to_b.py --ros-args -p use_sim_time:=true -p x:=6.8 -p y:=2.8
x, y: the place B on the map, in metres. A is where the robot stands now: (0, 0)
"""
import rclpy
from geometry_msgs.msg import PoseStamped
from nav2_simple_commander.robot_navigator import BasicNavigator, TaskResult


def place(nav, x, y):
    """A place on the map, looking along the x axis."""
    pose = PoseStamped()
    pose.header.frame_id = 'map'
    pose.header.stamp = nav.get_clock().now().to_msg()
    pose.pose.position.x = x
    pose.pose.position.y = y
    pose.pose.orientation.w = 1.0
    return pose


rclpy.init()
nav = BasicNavigator()
x = nav.declare_parameter('x', 6.8).value
y = nav.declare_parameter('y', 2.8).value

nav.setInitialPose(place(nav, 0.0, 0.0))  # tell AMCL where the robot is
nav.waitUntilNav2Active()

for name, goal in (('B', (x, y)), ('A', (0.0, 0.0))):
    nav.goToPose(place(nav, *goal))
    shown = None
    while not nav.isTaskComplete():
        feedback = nav.getFeedback()
        if feedback and round(feedback.distance_remaining) != shown:
            shown = round(feedback.distance_remaining)
            print(f'{feedback.distance_remaining:.1f} m to {name}')
    if nav.getResult() == TaskResult.SUCCEEDED:
        print(f'Arrived at {name}')
    else:
        print(f'Did not reach {name}')
        break
`;var $e=e=>({s:"config",name:e}),Se=(e,...t)=>({s:"path",parts:[{s:"share",pkg:e},...t]}),Re=(e,t={})=>({type:"node",pkg:"robot_state_publisher",exec:"robot_state_publisher",output:"screen",params:[{robot_description:{s:"value",v:{s:"command",cmd:["cat ",Se("kit_description","urdf",e)]},t:"str"},...t}]}),bi=(...e)=>({s:"value",v:{s:"command",cmd:["xacro ",Se("kit_reach","urdf","reach.urdf.xacro"),...e]},t:"str"}),Si={s:"value",v:{s:"command",cmd:["cat ",Se("kit_reach_moveit","config","reach.srdf")]},t:"str"},vi=(...e)=>({type:"node",pkg:"controller_manager",exec:"spawner",args:e,output:"screen"}),si={"kinematics.yaml":Gt,"joint_limits.yaml":jt,"moveit_controllers.yaml":Pt,"pilz_cartesian_limits.yaml":Lt,"moveit_cpp.yaml":Ct},Ei=`from launch import LaunchDescription
from launch_ros.actions import Node
from launch.substitutions import Command, PathJoinSubstitution
from launch_ros.parameter_descriptions import ParameterValue
from launch_ros.substitutions import FindPackageShare
from moveit_configs_utils import MoveItConfigsBuilder


def generate_launch_description():
    config = MoveItConfigsBuilder('reach', package_name='kit_reach_moveit').to_moveit_configs()
    controllers = PathJoinSubstitution([FindPackageShare('kit_reach_moveit'), 'config', 'ros2_controllers.yaml'])
    model = PathJoinSubstitution([FindPackageShare('kit_reach'), 'urdf', 'reach.urdf.xacro'])
    return LaunchDescription([
        # the model of the arm, for everybody
        Node(package='robot_state_publisher', executable='robot_state_publisher',
             parameters=[{'robot_description': ParameterValue(Command(['xacro ', model]), value_type=str)}]),
        # the motors, and the controllers that move them
        Node(package='controller_manager', executable='ros2_control_node', parameters=[controllers]),
        Node(package='controller_manager', executable='spawner',
             arguments=['joint_state_broadcaster', 'arm_controller', 'gripper_controller']),
        # MoveIt itself
        Node(package='moveit_ros_move_group', executable='move_group', parameters=[config.to_dict()], output='screen'),
        Node(package='rviz2', executable='rviz2'),
    ])
`,ai=[{type:"node",pkg:"robot_state_publisher",exec:"robot_state_publisher",params:[{robot_description:bi()}]},{type:"node",pkg:"controller_manager",exec:"ros2_control_node",params:[Se("kit_reach_moveit","config","ros2_controllers.yaml")]},vi("joint_state_broadcaster","arm_controller","gripper_controller")];function Ti(e){for(let s of wt)e.addPackage(s);e.answers={...e.answers,moveit:(s,c,d)=>s.call==="open"?Ce.open(s,c,d):Ce[s.call](s,c.moveit.get(s.m),e)},e.addPackage({name:"kit_reach",desc:"The arm Reach: six joints and a gripper.",share:{"urdf/parts.xacro":It,"urdf/reach.urdf.xacro":Nt},launch:{"view.launch.py":{ir:[{type:"arg",name:"model",default:"/opt/ros/lyrical/share/kit_reach/urdf/reach.urdf.xacro",desc:"Xacro file of the robot to show"},{type:"node",pkg:"robot_state_publisher",exec:"robot_state_publisher",output:"screen",params:[{robot_description:{s:"value",v:{s:"command",cmd:["xacro ",$e("model")]},t:"str"}}]},{type:"node",pkg:"joint_state_publisher_gui",exec:"joint_state_publisher_gui"},{type:"node",pkg:"rviz2",exec:"rviz2"}]}}});let t=Object.fromEntries(Object.entries(si).map(([s,c])=>[`${ge}/share/kit_reach_moveit/config/${s}`,fe(c)]));e.addPackage({name:"kit_reach_moveit",desc:"MoveIt 2 configuration for the arm Reach.",settings:t,share:{"config/reach.srdf":zt(Rt(nt,{arm:it,hand:["left_finger_joint"]})),"config/ros2_controllers.yaml":$t,...Object.fromEntries(Object.entries(si).map(([s,c])=>[`config/${s}`,c]))},launch:{"demo.launch.py":{text:Ei,ir:[...ai,{type:"node",pkg:"moveit_ros_move_group",exec:"move_group",output:"screen",params:[{robot_description_semantic:Si}]},{type:"node",pkg:"rviz2",exec:"rviz2"}]},"arm.launch.py":{ir:ai}}})}function xi(e){for(let s of[...Ze,...Xe,...at])e.addPackage(s);Ti(e),e.addPackage({name:"robot_state_publisher",desc:"Package for publishing the state of a robot to tf2.",execs:{robot_state_publisher:Qe}}),e.addPackage({name:"joint_state_publisher",type:"ament_python",desc:"A node for publishing joint angles, either through a gui, or with default values.",execs:{joint_state_publisher:je(!1)}}),e.addPackage({name:"joint_state_publisher_gui",type:"ament_python",desc:"A GUI for the joint_state_publisher.",execs:{joint_state_publisher_gui:je(!0)}}),e.addPackage({name:"kit_description",desc:"Robot model of Kit.",share:{"urdf/kit.urdf":tt,"urdf/kit_arm.urdf":rt},launch:{"display.launch.py":{ir:[Re("kit.urdf"),{type:"node",pkg:"joint_state_publisher",exec:"joint_state_publisher"}]}}}),e.addPackage({name:"kit_sim",desc:"Simulated worlds for Kit.",execs:{kit_sim:ot},launch:{"world.launch.py":{ir:[{type:"arg",name:"world",default:"depot",desc:`World to load: ${Object.keys(Le).join(", ")}`},{type:"arg",name:"x",default:"0.0",desc:"Start x"},{type:"arg",name:"y",default:"0.0",desc:"Start y"},{type:"node",pkg:"kit_sim",exec:"kit_sim",output:"screen",params:[{world:{s:"value",v:$e("world"),t:"str"},x:$e("x"),y:$e("y")}]},Re("kit.urdf",{use_sim_time:!0})]}}}),e.addPackage({name:"kit_bringup",desc:"Drivers for the real Kit.",execs:{base_driver:lt,lidar_driver:ct,speed_limiter:mt,obstacle_monitor:dt},launch:{"robot.launch.py":{ir:[{type:"node",pkg:"kit_bringup",exec:"base_driver",output:"screen"},{type:"node",pkg:"kit_bringup",exec:"lidar_driver",output:"screen"},Re("kit.urdf")]}}}),e.addPackage({name:"kit_navigation",desc:"Maps and Nav2 settings for Kit.",share:{"params/nav2_params.yaml":Ke,"examples/go_to_point.py":ii,"examples/draw_map.py":ni,"examples/nav2_a_to_b.py":ri},launch:{"navigation.launch.py":{ir:Je}}}),e.addPackage({name:"kit_arm",desc:"ros2_control setup for Kit's arm.",share:{"config/controllers.yaml":st},launch:{"arm.launch.py":{ir:[Re("kit_arm.urdf"),{type:"node",pkg:"controller_manager",exec:"ros2_control_node",output:"screen",params:[Se("kit_arm","config","controllers.yaml")]}]}}});let t=(s,c)=>({ir:[{type:"node",pkg:"kit_physics",exec:"simulate",output:"screen",params:[{model:s}]}],text:c});e.addPackage({name:"kit_physics",desc:"Robots in MuJoCo, a real physics engine.",execs:{simulate:ht},launch:{"balance.launch.py":t("balance"),"walker.launch.py":t("walker")}});for(let s of Object.values(e.hosts)){s.fs.mkdir(`${ge}/share/kit_navigation/maps`,{parents:!0,sys:!0});for(let c of Object.values(Le))He(s.fs,`${ge}/share/kit_navigation/maps/${c.name}`,Ve(c),{sys:!0})}ei(e),e.bin.xacro={ros:!0,run:At},e.bin.check_urdf={run:et}}yt.push(xi);export{oi as a};
