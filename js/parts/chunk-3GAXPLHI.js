import{a as tt,b as nt,c as ot,d as it,e as rt,f as at}from"./chunk-YDR5PGC3.js";import{c as pt,d as dt,e as ft}from"./chunk-6O2OCMBG.js";import{a as U,b as ge,c as ie,d as ee,e as re,f as be,g as ke,h as st,i as xe,j as lt,k as ct,l as Se,m as mt}from"./chunk-FYI4AAYK.js";import{d as Ye,e as Me,f as Qe,g as et}from"./chunk-7RRK3AHK.js";import{a as Ve}from"./chunk-YIIJ35RS.js";import{e as Be,g as Je,h as Xe,i as Ze,j as He}from"./chunk-7K2WVMNW.js";import{a as We,b as Ke}from"./chunk-URXVHDNQ.js";import{e as ut}from"./chunk-YIRV7TK7.js";import{b as fe,c as M,d as ue,e as Te,f as _e}from"./chunk-2QGRG2J6.js";import{j as he,u as Fe}from"./chunk-LGTB4WO6.js";import{i as Ge}from"./chunk-ULX7Y6JZ.js";import{c as de}from"./chunk-LZYKEDW7.js";import{e as Ue,t as K,u as pe}from"./chunk-LHRNNBJK.js";var ve=t=>t.includes("/")?t.slice(0,t.lastIndexOf("/"))||"/":".",Z=class extends Error{constructor(e,n){super(e),this.at=n}},_t=t=>t.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi,(e,n,i,s)=>n?String.fromCodePoint(parseInt(n,16)):i?String.fromCodePoint(Number(i)):{lt:"<",gt:">",amp:"&",quot:'"',apos:"'"}[s]??e),ye=(t,e={},n=[])=>({tag:t,attrs:e,kids:n}),je=class extends Error{};function ht(t){let e=0,n=(h=e)=>{let _=t.slice(0,h);return`line ${_.split(`
`).length}, column ${h-_.lastIndexOf(`
`)-1}`},i=(h,_)=>new je(`${h}: ${n(_)}`),s=ye("#doc"),l=[s];for(;e<t.length;){let h=l.at(-1);if(t[e]!=="<"){let a=t.indexOf("<",e);a<0&&(a=t.length);let c=t.slice(e,a);if(l.length>1)h.kids.push({text:_t(c)});else if(c.trim())throw i(s.kids.some(p=>p.tag)?"junk after document element":"syntax error",e+c.search(/\S/));e=a;continue}if(t.startsWith("<!--",e)){let a=t.indexOf("-->",e);if(a<0)throw i("unclosed token");(l.length>1||!s.kids.length)&&h.kids.push({comment:t.slice(e+4,a)}),e=a+3;continue}if(t.startsWith("<![CDATA[",e)){let a=t.indexOf("]]>",e);if(a<0)throw i("unclosed CDATA section");h.kids.push({text:t.slice(e+9,a)}),e=a+3;continue}if(t.startsWith("<?",e)){let a=t.indexOf("?>",e);if(a<0)throw i("unclosed token");e=a+2;continue}if(t.startsWith("<!",e)){e=t.indexOf(">",e)+1;continue}if(t[e+1]==="/"){let a=/^<\/([\w.:-]+)\s*>/.exec(t.slice(e,e+300));if(!a)throw i("not well-formed (invalid token)");if(l.length<2||h.tag!==a[1])throw i("mismatched tag",e+2);l.pop(),e+=a[0].length;continue}let _=e,x=/^<([A-Za-z_][\w.:-]*)/.exec(t.slice(e,e+300));if(!x)throw i("not well-formed (invalid token)",e+1);if(l.length===1&&s.kids.some(a=>a.tag))throw i("junk after document element");e+=x[0].length;let g=ye(x[1]),f=x[1].includes(":")&&x[1].split(":")[0];for(;;){let a=/^\s*/.exec(t.slice(e))[0];if(e+=a.length,t.startsWith("/>",e)){e+=2,h.kids.push(g);break}if(t[e]===">"){e++,h.kids.push(g),l.push(g);break}if(e>=t.length)throw i("unclosed token",_);let c=/^([A-Za-z_][\w.:-]*)\s*=\s*("([^"<]*)"|'([^'<]*)')/.exec(t.slice(e));if(!c){let p=/^[A-Za-z_][\w.:-]*\s*=\s*(["'])/.exec(t.slice(e)),y=p&&t.indexOf("<",e),j=p&&t.indexOf(p[1],e+p[0].length);throw i("not well-formed (invalid token)",p&&y>0&&y<j?y:e)}if(c[1]in g.attrs)throw i("duplicate attribute");g.attrs[c[1]]=_t(c[3]??c[4]).replace(/[\n\t\r]/g," "),e+=c[0].length}if(f&&f!=="xml"&&![g,...l].some(a=>`xmlns:${f}`in a.attrs))throw i("unbound prefix",_)}if(l.length>1||!s.kids.some(h=>h.tag))throw i("no element found");return s}var Ee=(t,e)=>{let n=t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return e&&(n=n.replace(/"/g,"&quot;").replace(/\r/g,"&#13;").replace(/\n/g,"&#10;").replace(/\t/g,"&#9;")),n};function gt(t,e=""){if(t.comment!==void 0)return`${e}<!--${t.comment}-->
`;if(t.text!==void 0)return t.text.trim()?`${e}${Ee(t.text)}
`:"";let n=`${e}<${t.tag}${Object.keys(t.attrs).sort().map(i=>` ${i}="${Ee(t.attrs[i],!0)}"`).join("")}`;return t.kids.length?t.kids.length===1&&t.kids[0].text!==void 0?`${n}>${Ee(t.kids[0].text)}</${t.tag}>
`:`${n}>
${t.kids.map(i=>gt(i,`${e}  `)).join("")}${e}</${t.tag}>
`:`${n}/>
`}var Pe=t=>t.tag===void 0?{...t}:ye(t.tag,{...t.attrs},t.kids.map(Pe)),we=t=>{if(typeof t!="string")return t;if(t.length>=2&&t[0]==="'"&&t.at(-1)==="'")return t.slice(1,-1);if(t.includes("_"))return t;let e=t.trim();return/^[-+]?\d+$/.test(e)?BigInt(e.replace(/^\+/,"")):/^[-+]?(\d+\.?\d*([eE][-+]?\d+)?|\.\d+([eE][-+]?\d+)?|inf|nan)$/i.test(e)?/inf/i.test(e)?e[0]==="-"?-1/0:1/0:/nan/i.test(e)?NaN:Number(e):t==="true"||t==="True"?!0:t==="false"||t==="False"?!1:t},W=class{constructor(e=null,n=!1){this.m=new Map,this.parent=e,this.lazy=new Set,this.busy=[],this.ns=n}find(e){for(let n=this;n;n=n.parent)if(n.m.has(e))return n;return null}has(e){return!!this.find(e)}top(){let e=this;for(;e.parent;)e=e.parent;return e}};function Dt(t,{read:e,find:n=()=>null,env:i={},cwd:s="/",args:l={},warn:h=()=>{},list:_=()=>[]}){let x=(r,m)=>h(m?`${r}
${Le({}).where}`:r),g=[t],f=[],a=[],c={...l},p=(r,m)=>{let o=new Z(r);return Object.assign(o,m),o},y=r=>r.startsWith("/")?r:`${ve(g.at(-1))}/${r}`,j=r=>{let m=e(r);if(m===null)throw p(`No such file or directory: ${r} [Errno 2] No such file or directory: '${r}'`,{io:!0});return m},v=r=>Array.isArray(r)?r.map(v):r&&typeof r=="object"?Object.fromEntries(Object.entries(r).map(([m,o])=>[m,v(o)])):r,E=r=>{let m={radians:1,degrees:Math.PI/180,meters:1,millimeters:.001,foot:.3048,inches:.0254},o=d=>Array.isArray(d)?d.map(o):d&&typeof d=="object"&&d.constructor===Object?Object.fromEntries(Object.entries(d).map(([u,S])=>[u,o(S)])):d&&typeof d=="object"&&"v"in d?Number(d.v):typeof d=="number"?Number.isInteger(d)?BigInt(d):d:typeof d=="string"&&/^!(\w+)\s+/.test(d)&&m[/^!(\w+)/.exec(d)[1]]?Number(_e(d.replace(/^!\w+\s+/,""),k))*m[/^!(\w+)/.exec(d)[1]]:d;return o(r)},G={...Te,True:!0,False:!1},F={load_yaml:r=>{let m=y(M(r));return v(E(de(j(m),{typed:!0})))},abs_filename:r=>y(M(r)),dotify:r=>r,arg:r=>{if(!(r in c))throw new fe("KeyError",`'${r}'`);return c[r]},fatal:(...r)=>{throw p(r.map(M).join(" "))},warning:(...r)=>(x(`warning: ${r.map(M).join(" ")}`),""),message:(...r)=>(x(r.map(M).join(" ")),""),error:(...r)=>(x(`error: ${r.map(M).join(" ")}`),""),tokenize:(r,m=",; ")=>r.split(new RegExp(`[${m}]`)).filter(Boolean)},k={...ue,math:ue,python:G,xacro:F,load_yaml:F.load_yaml,dotify:F.dotify,...Object.fromEntries(["list","dict","len","str","float","int","bool","min","max","round","sorted","range","abs"].map(r=>[r,Te[r]]))};delete k.abs;function I(r,m){let o=r.find(m);if(!o)return;if(o.lazy.has(m)){if(o.busy.includes(m))throw p(`circular variable definition: ${[...o.busy,m].join(" -> ")}
Consider disabling lazy evaluation via lazy_eval="false"`);o.busy.push(m),o.m.set(m,we(A(o.m.get(m),o))),o.lazy.delete(m),o.busy.pop()}let d=o.m.get(m);return d instanceof W?V(d):d}let V=r=>new Proxy({},{get:(m,o)=>I(r,o),has:(m,o)=>r.has(o)});function te(r,m,o,d=!0){m in k&&x(`warning: redefining global symbol: ${m}`,!0);let u=typeof o=="object"?o:we(o);r.m.set(m,u),d&&typeof u=="string"?r.lazy.add(m):r.lazy.delete(m)}let H=r=>m=>{let o=I(r,m);return o!==void 0?o:k[m]};function ne(r,m){try{return _e(A(r,m),H(m),{builtins:!1})}catch(o){if(!(o instanceof fe)&&!(o instanceof Z))throw o;let d=o instanceof fe&&o.type==="SyntaxError"?`${o.message} (<expression>, line 1)`:o.message;throw p(`${d} 
when evaluating expression '${r}'`)}}function oe(r){let[m,...o]=r.trim().split(/\s+/),d=u=>p(`Invalid substitution argument: ${u}`);if(m==="cwd")return s;if(m==="arg"){if(o.length!==1)throw d(`$(arg var) ${o.length?"may only specify one arg":"must specify a variable name"} [${r}]`);if(!(o[0]in c))throw p(`Undefined substitution argument ${o[0]}`);return c[o[0]]}if(m==="find"){if(o.length!==1)throw d(`$(find pkg) accepts exactly one argument [${r}]`);let u=n(o[0]);if(!u)throw p(`package '${o[0]}' not found, searching: ['/opt/ros/lyrical']`);return u}if(m==="env"){if(!(o[0]in i))throw d(`environment variable '${o[0]}' is not set`);return i[o[0]]}if(m==="optenv")return i[o[0]]??o.slice(1).join(" ");if(m==="dirname")return ve(g.at(-1));if(m==="eval")return M(_e(r.trim().slice(4),u=>u==="arg"?S=>we(c[S]):u in c?we(c[u]):ue[u]));throw d(`Unknown substitution command [${r}]. Valid commands are ['find', 'env', 'optenv', 'dirname', 'arg']`)}function A(r,m){if(typeof r!="string"||!r.includes("$"))return r;let o=[],d=r;for(;d;){let u;if(u=/^\$\$+(\{|\()/.exec(d))o.push(u[0].slice(1));else if(u=/^\$\{[^}]*\}/.exec(d))o.push(ne(u[0].slice(2,-1),m));else if(u=/^\$\([^)]*\)/.exec(d))o.push(oe(M(A(u[0].slice(2,-1),m))));else if(u=/^([^$]+|\$+[^{($]+|\$+$)/.exec(d))o.push(u[0]);else throw p(`invalid expression: ${d}`);d=d.slice(u[0].length)}return o.length===1?o[0]:o.map(M).join("")}let R=(r,m)=>{if(typeof r=="string"){if(/^[Tt]rue$/.test(r))return!0;if(/^[Ff]alse$/.test(r))return!1;let o=Number(r);if(r.trim()&&!Number.isNaN(o))return o!==0;throw p(`Xacro conditional "${m}" evaluated to "${r}", which is not a boolean expression.`)}return!!r&&r!==0n&&!(Array.isArray(r)&&!r.length)},C=(r,m,o=[])=>{for(let u of m)if(!(u in r.attrs))throw p(`${r.tag}: missing attribute '${u}'`);let d=Object.keys(r.attrs).filter(u=>![...m,...o].includes(u)&&!u.startsWith("xmlns:"));return d.length&&x(`warning: ${r.tag}: unknown attribute(s): ${d.join(", ")}`,!0),[...m,...o].map(u=>r.attrs[u])},ce=/^[A-Za-z_\u0080-\uffff][\w\u0080-\uffff]*$/,zt=new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ")),Y=(r,m)=>{let o=m-1;for(;o>=0&&(r[o].text!==void 0&&!r[o].stop&&!r[o].text.trim()&&r[o].text.split(`
`).length<=2&&o--,o>=0&&r[o].comment!==void 0);)r.splice(o,1),m--,o--;return m+1<r.length&&!r[m+1].stop&&r.splice(m+1,0,{text:`

`,stop:!0}),m},De=(r,m)=>{for(let[o,d]of Object.entries(m))o.startsWith("xmlns:")&&(r.attrs[o]&&r.attrs[o]!==d?x(`warning: inconsistent namespace redefinitions for ${o}:
 old: ${r.attrs[o]}
 new: ${d} (${g.at(-1)})`):r.attrs[o]=d)};function Rt(r){let m=[],o=r;for(;o&&o.trim();){let d=/^\s*([^\s:=]+?)\s*:?=\s*(\^\|?)?(\$\{.*?\}|\$\(.*?\)|(?:'.*?'|".*?"|[^\s'"]+)+|)(?:\s+|$)([^]*)$/.exec(o);if(d)m.push([d[1],{forward:d[2]?d[1]:null,def:d[3]||null}]),o=d[4];else{let u=/^\s*(\S+)\s*([^]*)$/.exec(o);m.push([u[1],null]),o=u[2]}}return m}function Ct(r,m,o,d,u,S){if(r.tag==="xacro:call"){if(!r.attrs.macro)throw p("xacro:call is missing the 'macro' attribute");r.tag=`xacro:${M(A(r.attrs.macro,S))}`,delete r.attrs.macro}let b=r.tag.slice(6),w=u.has(b)?u.find(b).m.get(b):null,O=u,T=S;if(!w&&b.includes(".")){let $=b.split("."),z=$.pop();for(let D of $)O=O?.find(D)?.m.get(D),T=T?.find(D)?.m.get(D);w=O?.find?.(z)?.m.get(z)}if(!w||w instanceof W)throw p(`unknown macro name: ${r.tag}`);f.push(w);let L=new W(T),q=new W(O),P=w.params.map($=>$[0]),me=new Map(w.params);for(let[$,z]of Object.entries(r.attrs))if(!$.startsWith("xmlns:")){if(!P.includes($))throw p(`Invalid parameter "${$}"`,{macro:w});P=P.filter(D=>D!==$),te(L,$,A(z,S),!1),r.attrs[$]=""}B(r,u,S);let J=r.kids.filter($=>$.tag);for(let $ of[...P])if($[0]==="*"){if(!J.length)throw p("Not enough blocks",{macro:w});P=P.filter(z=>z!==$),L.m.set($,J.shift())}if(J.length)throw p(`Unused block "${J[0].tag}"`,{macro:w});for(let $ of[...P]){let z=me.get($);if(!z||z.forward===null&&z.def===null)continue;let D;if(z.forward&&S.has($))D=I(S,$);else if(z.def!==null)D=A(z.def,S);else throw p(`Undefined property to forward: ${$}`,{macro:w});te(L,$,D,!1),P=P.filter(Q=>Q!==$)}if(P.length)throw p(`Undefined parameters [${P.join(",")}]`,{macro:w});let X=Pe(w.body);return B(X,q,L),o=Y(m,o),De(d,X.attrs),m.splice(o,1,...X.kids),f.pop(),o+X.kids.length}function B(r,m,o){for(let[b,w]of Object.entries(r.attrs))b.startsWith("xacro:")?delete r.attrs[b]:r.attrs[b]=M(A(w,o));delete r.attrs["xmlns:xacro"];let d=r.kids,u=0,S=!1;for(;u<d.length;){let b=d[u];if(b.text!==void 0){b.stop||(b.text=M(A(b.text,o))),b.text.trim()&&(S=!1),u++;continue}if(b.comment!==void 0){b.comment.includes("xacro:eval-comments")?(S=!b.comment.includes("xacro:eval-comments:off"),d.splice(u,1)):(S&&(b.comment=M(A(b.comment,o))),u++);continue}if(S=!1,b.tag==="xacro:insert_block"){let[w]=C(b,["name"]),O=I(o,`**${w}`),T=O===void 0?I(o,`*${w}`):void 0;if(O===void 0&&T===void 0)throw p(`Undefined block "${w}"`);let L=Pe(O??T);O&&delete L.attrs.name,B(L,m,o);let q=O?L.kids:[L];d.splice(u,1,...q),u+=q.length}else if(b.tag==="xacro:include"){let[w,O,T]=C(b,["filename"],["ns","optional"]),L=m,q=o;if(O){let $=M(A(O,o));L=new W(null,!0),q=new W(o,!0),m.m.set($,L),o.m.set($,q)}b.kids.some($=>$.tag)&&x("warning: Child elements of a <xacro:include> tag are ignored",!0);let P=y(M(A(w,o))),me=/[*?[]/.test(P)?_(P):[P];me.length||x(`warning: Include tag's filename spec "${P}" matched no files.`);let J=[];for(let $ of me){let z;try{z=j($)}catch(Q){if(Q.io&&T!==void 0&&R(T))continue;throw Q}a.push($),g.push($);let D=ht(z).kids.find(Q=>Q.tag);B(D,L,q),J.push(D),De(r,D.attrs),g.pop()}u=Y(d,u);let X=J.flatMap($=>$.kids);d.splice(u,1,...X),u+=X.length}else if(b.tag==="xacro:property")u=Y(d,u),qt(b,o),d.splice(u,1);else if(b.tag==="xacro:macro"){u=Y(d,u);let[w]=C(b,["name"],["params"]);if(w==="call")throw p("Invalid use of macro name 'call'");if(w.includes("."))throw p(`macro names must not contain '.' (reserved for namespaces): ${w}`);w.startsWith("xacro:")&&(x(`warning: macro names must not contain prefix 'xacro:': ${w}`),w=w.slice(6));let O=Rt(b.attrs.params||""),T=ye(b.tag,Object.fromEntries(Object.entries(b.attrs).filter(([L])=>L.startsWith("xmlns:"))),b.kids);m.m.set(w,{name:w,body:T,params:O,file:g.at(-1)}),d.splice(u,1)}else if(b.tag==="xacro:arg"){let[w,O]=C(b,["name","default"]),T=M(A(w,o));T in c||(c[T]=M(A(O,o))),u=Y(d,u),d.splice(u,1)}else if(b.tag==="xacro:element"){let w=M(A(b.attrs["xacro:name"]??(()=>{throw p("xacro:element: missing attribute 'xacro:name'")})(),o));if(!w)throw p("xacro:element: empty name");if(!/^[A-Za-z_:][\w.:-]*$/.test(w))throw p(`xacro:element: invalid element name: ${w}`);delete b.attrs["xacro:name"],b.tag=w}else if(b.tag==="xacro:attribute"){let[w,O]=C(b,["name","value"]).map(T=>M(A(T,o)));if(!w)throw p("xacro:attribute: empty name");if(!/^[A-Za-z_:][\w.:-]*$/.test(w))throw p(`xacro:attribute: invalid attribute name: ${w}`);r.attrs[w]=O,d.splice(u,1)}else if(b.tag==="xacro:if"||b.tag==="xacro:unless"){u=Y(d,u);let[w]=C(b,["value"]),O=R(A(w,o),w);b.tag==="xacro:unless"&&(O=!O),O?(B(b,m,o),d.splice(u,1,...b.kids),u+=b.kids.length):d.splice(u,1)}else b.tag.startsWith("xacro:")?u=Ct(b,d,u,r,m,o):(B(b,m,o),u++)}}function qt(r,m){let[o,d,u,S,b,w]=C(r,["name"],["value","default","remove","scope","lazy_eval"]);if(o=M(A(o,m)),!ce.test(o)||zt.has(o))throw p(`Property names must be valid python identifiers: ${o}`);if(o.startsWith("__"))throw p(`Property names must not start with double underscore:${o}`);let O=S!==void 0&&R(A(S,m),S);if((d!==void 0)+(u!==void 0)+O>1)throw p(`Property attributes default, value, and remove are mutually exclusive: ${o}`);if(O&&m.has(o)){for(let q=m;q;q=q.parent)q.m.delete(o),q.lazy.delete(o);return}if(u!==void 0){if(b!==void 0&&x(`warning: ${o}: default property value can only be defined on local scope`),m.has(o))return;d=u}d===void 0&&(o=`**${o}`,d=r);let T=w===void 0||R(A(w,m),w),L=m;if(b==="global")L=m.top(),T=!1;else if(b==="parent"){if(!m.parent){x(`warning: ${o}: no parent scope at global scope `);return}for(L=m.parent,T=!1;L.ns&&L.parent;)L=L.parent}!T&&typeof d=="string"&&(d=A(d,m)),typeof d=="object"?L.m.set(o,d):te(L,o,d,T)}let Le=r=>{let m=[],o="when instantiating macro:";for(let d of[...f].reverse())m.push(`${o} ${d.name} (${d.file})`),o="instantiated from:";o=f.length?"in file:":"when processing file:";for(let d of[...g].reverse())m.push(`${o} ${d}`),o="included from:";return Object.assign(r,{where:m.join(`
`)})};try{let r=ht(j(t)),m=r.kids.find(u=>u.tag);B(m,new W,new W);let o="=".repeat(83);return{xml:`<?xml version="1.0" ?>
${[` ${o} `,` |    This document was autogenerated by xacro from ${t.replace(/-+/g,"-").padEnd(30)} | `,` |    EDITING THIS FILE BY HAND IS NOT RECOMMENDED  ${"".padEnd(30)} | `,` ${o} `].map(u=>`<!--${u}-->
`).join("")}${r.kids.map(u=>gt(u)).join("")}`,included:a}}catch(r){throw r instanceof je?Le(new Z(`XML parsing error: ${r.message}`)):r instanceof Z?Le(r):r}}async function bt(t){let e=t.argv.slice(1),n={},i=[],s=null,l=!1,h=!1;if(e.includes("-h")||e.includes("--help"))return t.line(`Usage: xacro [options] <input>

Options:
  -h, --help         show this help message and exit
  -o FILE            write output to FILE instead of stdout
  --deps             print file dependencies
  -q                 quiet operation, suppressing warnings
  -v                 increase verbosity

Values for <xacro:arg> are given as name:=value.`),0;for(let f=0;f<e.length;f++){let a=e[f];if(a.includes(":=")){let c=a.indexOf(":=");n[a.slice(0,c).trim()]=a.slice(c+2).trim()}else if(a==="-o")s=e[++f];else if(a==="--deps")l=!0;else if(a==="-q")h=!0;else{if(/^(-i|--inorder|-v+)$/.test(a))continue;if(a.startsWith("-"))return t.err(`Usage: xacro [options] <input>

xacro: error: no such option: ${a}
`),2;i.push(a)}}if(i.length!==1)return t.err(`Usage: xacro [options] <input>

xacro: error: expected exactly one input file as argument
`),2;let _=f=>{let a=t.fs.abs(f,t.cwd);return t.fs.isFile(a)?t.fs.read(a):null},x=f=>t.sys.findPackage(t.env,f,t.fs)?.share||null,g=f=>{let a=t.fs.abs(ve(f),t.cwd),c=new RegExp(`^${f.split("/").at(-1).replace(/[.+^$()|{}\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")}$`);return t.fs.isDir(a)?t.fs.ls(a).filter(p=>c.test(p)).map(p=>`${ve(f)}/${p}`):[]};try{let f=Dt(i[0],{read:_,find:x,list:g,env:t.env,cwd:t.cwd,args:n,warn:c=>{h||t.err(`${c}
`)}}),a=l?f.included.filter((c,p,y)=>y.indexOf(c)===p).join(" "):f.xml;return s?t.fs.write(t.fs.abs(s,t.cwd),a):t.out(a),0}catch(f){if(!(f instanceof Z))throw f;return t.err(`\x1B[31m${/^XML parsing/.test(f.message)?"":"error: "}${f.message}\x1B[0m
${f.where}
${/XML parsing/.test(f.message)?`
Check that:
 - Your XML is well-formed
 - You have the xacro xmlns declaration: xmlns:xacro="http://www.ros.org/wiki/xacro"
`:""}`),2}}var kt='xmlns:xacro="http://www.ros.org/wiki/xacro"',xt=`<?xml version="1.0"?>
<!-- Building blocks for simple robot arms. -->
<robot ${kt}>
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
`,wt=`<?xml version="1.0"?>
<!-- Reach: an arm with six joints and a gripper, 85 cm long. -->
<robot name="reach" ${kt}>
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
`,vt=t=>`<?xml version="1.0"?>
<!-- What the URDF does not say: groups, named poses, and pairs that never touch. -->
<robot name="reach">
  <group name="arm"><chain base_link="base_link" tip_link="tool_link"/></group>
  <group name="hand"><joint name="left_finger_joint"/></group>
${t}  <end_effector name="gripper" parent_link="hand_link" group="hand" parent_group="arm"/>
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
`,yt=(t,e)=>Object.entries(t).flatMap(([n,i])=>Object.entries(i).map(([s,l])=>`  <group_state name="${s}" group="${n}">
${l.map((h,_)=>`    <joint name="${e[n][_]}" value="${h}"/>
`).join("")}  </group_state>
`)).join(""),ze=["pan_joint","shoulder_joint","elbow_joint","forearm_joint","wrist_joint","hand_joint"],jt=`controller_manager:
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
${ze.map(t=>`      - ${t}
`).join("")}    command_interfaces: [position]
    state_interfaces: [position, velocity]

gripper_controller:
  ros__parameters:
    joint: left_finger_joint
    allow_stalling: true
`,$t=`# Which controller moves which joints.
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
${ze.map(t=>`      - ${t}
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
`,It=`arm:
  kinematics_solver: kdl_kinematics_plugin/KDLKinematicsPlugin
  kinematics_solver_search_resolution: 0.005
  kinematics_solver_timeout: 0.05
`,Ot=`# Slower than the motors allow. The scaling factors in a request are parts of these.
default_velocity_scaling_factor: 0.5
default_acceleration_scaling_factor: 0.5
joint_limits:
${ze.map(t=>`  ${t}:
    has_velocity_limits: true
    max_velocity: 2.0
    has_acceleration_limits: true
    max_acceleration: 4.0
`).join("")}`,Nt=`cartesian_limits:
  max_trans_vel: 0.5
  max_trans_acc: 1.0
  max_trans_dec: -1.0
  max_rot_vel: 1.5
`,At=`planning_scene_monitor_options:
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
`;var N={SUCCESS:1,FAILURE:99999,PLANNING_FAILED:-1,INVALID_MOTION_PLAN:-2,CONTROL_FAILED:-4,TIMED_OUT:-6,PREEMPTED:-7,START_STATE_IN_COLLISION:-10,GOAL_IN_COLLISION:-12,INVALID_GROUP_NAME:-15,INVALID_GOAL_CONSTRAINTS:-16,INVALID_LINK_NAME:-18,ROBOT_STATE_STALE:-23,NO_IK_SOLUTION:-31},Lt=t=>Object.keys(N).find(e=>N[e]===t)||"UNDEFINED",Tt={1:"box",2:"sphere",3:"cylinder"},Ut={box:1,sphere:2,cylinder:3},ae=t=>{let e=t?.orientation||{x:0,y:0,z:0,w:1},n=Math.hypot(e.x,e.y,e.z,e.w);return{t:{x:t?.position?.x||0,y:t?.position?.y||0,z:t?.position?.z||0},q:n<1e-9?{x:0,y:0,z:0,w:1}:{x:e.x/n,y:e.y/n,z:e.z/n,w:e.w/n}}},Re=t=>({position:{...t.t},orientation:{...t.q}});var Ce=class{constructor(){this.world=new Map,this.held=new Map,this.acm=new Map}frame(e,n){return!e||e==="world"||e==="base_link"?{t:{x:0,y:0,z:0},q:{x:0,y:0,z:0,w:1}}:ee(n)[e]||null}bodiesOf(e,n){let i=K(n,ae(e.pose));return e.primitives.map((s,l)=>({id:e.id,kind:Tt[s.type],d:[...s.dimensions],tf:K(i,ae(e.primitive_poses[l]))}))}apply(e,n){if(e.operation===1){if(!e.id)this.world.clear();else if(!this.world.delete(e.id))return`Tried to remove world object '${e.id}', but it does not exist in this scene.`;return null}if(!e.id)return"Object name cannot be empty";if(e.id==="<octomap>")return"The ID '<octomap>' cannot be used for collision objects (name reserved)";let i=this.frame(e.header?.frame_id,n);if(!i)return`Unknown frame: ${e.header.frame_id}`;if(e.operation===3){let _=this.world.get(e.id);return _?(_.bodies=this.bodiesOf({..._.msg,pose:e.pose,primitive_poses:e.primitive_poses?.length?e.primitive_poses:_.msg.primitive_poses},i),null):`World object '${e.id}' does not exist. Cannot move.`}if(!e.primitives?.length&&!e.meshes?.length)return"There are no shapes specified in the collision object message";if(e.primitives.length>e.primitive_poses.length&&!(e.primitives.length===1&&!e.primitive_poses.length))return"Number of primitive shapes does not match number of poses in collision object message";let s=e.primitives.find(_=>_.dimensions.length<{1:3,2:1,3:2}[_.type]);if(s)return`Insufficient dimensions for primitive of type ${Tt[s.type]||s.type}`;let l=this.bodiesOf(e,i).filter(_=>_.kind),h=e.operation===2&&this.world.get(e.id)?.bodies;return this.world.set(e.id,{msg:e,bodies:h?[...h,...l]:l}),null}attach(e,n){let i=e.object,s=e.link_name||"hand_link",l=ee(n);if(i.operation===1){let g=i.id?[i.id]:[...this.held.keys()];for(let f of g){let a=this.held.get(f);if(!a)return`No object named '${f}' is attached to the robot`;let c=l.tool_link;this.world.set(f,{msg:a.msg,bodies:a.bodies.map(p=>({...p,tf:K(c,p.tf),inv:null,pts:null}))}),this.held.delete(f)}return null}if(!l[s])return`Robot model has no link with name '${s}'`;let h=pe(l.tool_link),_,x=this.world.get(i.id);if(x&&!i.primitives?.length)_=x.bodies;else{let g=i.header?.frame_id?this.frame(i.header.frame_id,n):l[s];if(!g)return`Unknown frame: ${i.header.frame_id}`;if(!i.primitives?.length)return`Attempting to attach object '${i.id}' to link '${s}' but no geometry specified and such an object does not exist in the collision world`;_=this.bodiesOf(i,g)}return this.world.delete(i.id),this.held.set(i.id,{msg:x?.msg||i,link:s,touch:new Set([s,...e.touch_links||[]]),bodies:_.map(g=>({...g,tf:K(h,g.tf),inv:null,pts:null}))}),null}allow(e,n,i){for(let[s,l]of[[e,n],[n,e]])this.acm.has(s)||this.acm.set(s,new Map),this.acm.get(s).set(l,i)}may(e,n){let i=this.acm.get(e)?.get(n);if(i!==void 0)return i;for(let[s,l]of[[e,n],[n,e]])if(this.held.get(s)?.touch.has(l))return!0;return!1}bodies(){return[...this.world.values()].flatMap(e=>e.bodies)}touching(e,n=null,i=0){return ct(e,this.bodies(),{held:[...this.held.values()].flatMap(s=>s.bodies),ok:(s,l)=>this.may(s,l),all:n,slack:i})}message(e,n){let i=(s,l,h)=>({header:{stamp:e.sched.stamp(),frame_id:h?"tool_link":"world"},pose:Re({t:{x:0,y:0,z:0},q:{x:0,y:0,z:0,w:1}}),id:s,primitives:l.bodies.map(_=>({type:Ut[_.kind],dimensions:_.d})),primitive_poses:l.bodies.map(_=>Re(_.tf)),operation:0});return{name:"(noname)",robot_model_name:"reach",robot_state:{joint_state:{header:{stamp:e.sched.stamp(),frame_id:"world"},name:[...U,"left_finger_joint"],position:n||[]},attached_collision_objects:[...this.held].map(([s,l])=>({link_name:l.link,touch_links:[...l.touch],object:i(s,l,!0)})),is_diff:!1},world:{collision_objects:[...this.world].map(([s,l])=>i(s,l))},is_diff:!1}}},Gt=6,se=(t,e)=>{let n=0;for(let i=0;i<Gt;i++)n=Math.max(n,Math.abs(t[i]-e[i]));return n},Oe=(t,e,n)=>t.map((i,s)=>i+(e[s]-i)*n),$e=(t,e,n,i=.045)=>{let s=Math.max(1,Math.ceil(se(t,e)/i));for(let l=1;l<=s;l++)if(!n(Oe(t,e,l/s)))return!1;return!0};function Ft(t,e,n,i,s=5e3){for(let f of e)if($e(t,f,n))return[t,f];let l=[{q:t,p:-1}],h=e.map(f=>({q:f,p:-1})),[_,x]=[l,h],g=(f,a,c=.35)=>{let p=0,y=1/0;for(let v=0;v<f.length;v++){let E=se(f[v].q,a);E<y&&(y=E,p=v)}let j=y<=c?a:Oe(f[p].q,a,c/y);return $e(f[p].q,j,n)?(f.push({q:j,p}),y<=c?"there":"closer"):null};for(let f=0;f<s&&l.length+h.length<s;f++){let a=U.map(c=>ge[c][0]+i()*(ge[c][1]-ge[c][0]));if(g(_,a)){let c=_.at(-1).q,p;do p=g(x,c);while(p==="closer");if(p==="there"){let y=E=>{let G=[];for(let F=E.length-1;F>=0;F=E[F].p)G.push(E[F].q);return G},j=y(l),v=y(h);return[...j.reverse(),...v.slice(1)]}}[_,x]=[x,_]}return null}function Vt(t,e,n,i=160){let s=t;for(let l=0;l<i&&s.length>2;l++){let h=s.slice(1).map((j,v)=>se(s[v],j)),_=h.reduce((j,v)=>j+v,0),x=j=>{let v=0,E=j;for(;v<h.length-1&&E>h[v];)E-=h[v++];return[v,Oe(s[v],s[v+1],h[v]?Math.min(1,E/h[v]):0)]},[g,f]=[n()*_,n()*_];g>f&&([g,f]=[f,g]);let[a,c]=x(g),[p,y]=x(f);a===p||!$e(c,y,e)||(s=[...s.slice(0,a+1),c,y,...s.slice(p+1)].filter((j,v,E)=>!v||se(j,E[v-1])>1e-6))}return s}var Ie=class{constructor(e,n,{prefix:i="/monitored_planning_scene",log:s}={}){this.sys=e,this.node=n,this.scene=new Ce,this.q=null,this.at=-1,this.log=s||((l,h)=>n.log(l,h)),this.rand=Ue(1234+(e.moveits=(e.moveits||0)+1)),this.pub=n.pub(i,"moveit_msgs/msg/PlanningScene",{reliability:"reliable",depth:100}),this.show=n.pub("/display_planned_path","moveit_msgs/msg/DisplayTrajectory",10),n.sub("/joint_states","sensor_msgs/msg/JointState",l=>{let h=[...this.q||[0,0,0,0,0,0,.04]];l.name.forEach((_,x)=>{let g=[...U,"left_finger_joint"].indexOf(_);g>=0&&(h[g]=l.position[x])}),this.q=h,this.at=e.sched.now,this.onState?.(h)},10),n.timer(500,()=>{this.q&&this.pub.matched?.size&&this.tell()}),this.arm=n.actionClient("/arm_controller/follow_joint_trajectory","control_msgs/action/FollowJointTrajectory"),this.hand=n.actionClient("/gripper_controller/gripper_cmd","control_msgs/action/ParallelGripperCommand")}tell(){this.sys.emit("scene",this),this.pub.matched?.size&&this.pub.publish(this.sys.types.conform("moveit_msgs/msg/PlanningScene",this.scene.message(this.sys,this.q)))}get now(){return this.q&&this.sys.sched.now-this.at<1e3?this.q:null}change(e){return e&&this.log("error",e),this.tell(),!e}plan(e){let{scene:n}=this,i=(k,I,V="error")=>(I&&this.log(V,I),{code:k,ok:!1,time:.02}),s=e.start||this.now,l=e.group||"arm";if(!s)return this.log("error",`Didn't receive robot state (joint angles) with recent timestamp within 1.000000 seconds.
Check clock synchronization if your are running ROS across multiple machines!`),i(N.ROBOT_STATE_STALE,"Failed to fetch current robot state");if(l==="hand"){let k=e.goal.name?ie.hand[e.goal.name]?.[0]:e.goal.joints?.[0];if(k===void 0)return i(N.INVALID_GOAL_CONSTRAINTS,"No goal constraints set for planning request");let I=[...s.slice(0,6),k],V=n.touching(I);return V?(this.clash(V,"Goal"),i(N.GOAL_IN_COLLISION,"arm/arm: Unable to sample any valid states for goal tree".replace(/arm\/arm/,"hand/hand"))):{ok:!0,code:1,time:.01,group:l,path:[s,I],end:k,points:[{t:0,q:[s[6]],v:[0]},{t:Math.max(.3,Math.abs(k-s[6])/.08),q:[k],v:[0]}],names:["left_finger_joint"]}}let h=s[6],_=k=>be(k)&&!n.touching([...k,h]),x=k=>be(k)&&!n.touching([...k,h],null,-.008),g=s.slice(0,6),f=n.touching(s);if(f)return this.clash(f,"Start"),i(N.START_STATE_IN_COLLISION,"Skipping invalid start state (invalid state)","warn");let a=[],c=e.goal,p=null;if(c.name!==void 0){let k=ie.arm[c.name];if(!k)return i(N.INVALID_GOAL_CONSTRAINTS,`No predefined joint state found for target name '${c.name}'`);a=[k]}else if(c.joints){if(!be(c.joints))return i(N.INVALID_GOAL_CONSTRAINTS,"arm/arm: Unable to sample any valid states for goal tree");a=[c.joints]}else{let k=ee(g)[c.link];if(!k)return i(N.INVALID_LINK_NAME,`Unable to construct goal representation: link '${c.link}' does not exist`);let I=K(pe(k),re(g));if(p=K(ae(c.pose),I),a=ke(p),!a.length)return i(e.pipeline?.startsWith("pilz")?N.NO_IK_SOLUTION:N.PLANNING_FAILED,e.pipeline?.startsWith("pilz")?`Failed to compute inverse kinematics solution for goal: no joint angles bring '${c.link}' to this pose`:"arm/arm: Unable to sample any valid states for goal tree")}let y=/LIN/i.test(e.planner||""),j=!y&&e.pipeline?.startsWith("pilz"),v,E=performance.now();if(!y&&!j?this.log("info","Calling Planner 'OMPL'"):this.log("info","Calling Planner 'Pilz Industrial Motion Planner'"),y){let k=re(g),I=p||re(a[0]),V=Math.hypot(I.t.x-k.t.x,I.t.y-k.t.y,I.t.z-k.t.z),te=2*Math.acos(Math.min(1,Math.abs(k.q.x*I.q.x+k.q.y*I.q.y+k.q.z*I.q.z+k.q.w*I.q.w))),H=Math.max(2,Math.ceil(Math.max(V/.008,te/.04)));v=[g];for(let R=1;R<=H;R++){let C=xe(ke(mt(k,I,R/H)),v.at(-1));if(!C)return i(N.NO_IK_SOLUTION,`Failed to compute inverse kinematics solution for sampled pose: the straight line leaves the reach of the arm after ${((R-1)/H*V*100).toFixed(0)} cm`);if(st(C,v.at(-1))>.45)return i(N.PLANNING_FAILED,"Joint velocity limit violated: the straight line needs a jump of the joints");let ce=n.touching([...C,h]);if(ce)return this.clash(ce,"Path"),i(N.INVALID_MOTION_PLAN,`Computed path is not valid. Invalid states at index locations: [ ${R} ] out of ${H+1}`);v.push(C)}let ne=Se(v,{v:Math.min(e.v??.3,1),a:Math.min(e.a??.3,1),dt:.08}),oe=V/.5,A=ne.at(-1).t;if(A<oe)for(let R of ne)R.t*=oe/A,R.v=R.v.map(C=>C*A/oe);return this.done({path:v,pts:ne,t0:E,pose:I,lin:!0})}let G=a.filter(_);if(!G.length){let k=n.touching([...xe(a,g),h]);return k&&this.clash(k,"Goal"),i(N.GOAL_IN_COLLISION,"arm/arm: Unable to sample any valid states for goal tree")}let F=k=>se(k,g)*.4+Math.abs(k[3])*.6+Math.abs(k[5])*.3+(k[2]<0?2:0)+(p&&Math.cos(k[0]-Math.atan2(p.t.y,p.t.x))<0?2:0);if(p&&G.sort((k,I)=>F(k)-F(I)),j){if(v=[g,G[0]],!$e(g,G[0],_)){for(let k=1;k<60;k++){let I=n.touching([...Oe(g,G[0],k/60),h]);if(I){this.clash(I,"Path");break}}return i(N.INVALID_MOTION_PLAN,"Computed path is not valid.")}}else{for(let k of x(g)?[x,_]:[_]){for(let I of G.filter(k))if(v=Ft(g,[I],k,this.rand,Math.ceil(5e3/G.length)),v){v=Vt(v,k,this.rand);break}if(v)break}if(!v)return i(N.TIMED_OUT,"arm/arm: Unable to solve the planning problem: no way found in the time allowed")}return this.done({path:v,pts:Se(v,{v:e.v,a:e.a,dt:.08}),t0:E,pose:p||re(v.at(-1))})}done({path:e,pts:n,t0:i,pose:s,lin:l}){return this.log("info","Calling PlanningResponseAdapter 'ValidateSolution'"),{ok:!0,code:1,group:"arm",names:U,points:n,path:e,pose:s,lin:l,time:Math.max(.004,(performance.now()-i)/1e3)}}clash([e,n],i){this.log("info",`Found a contact between '${e}' (type 'Robot link') and '${n}' (type '${lt.includes(n)?"Robot link":n==="table"?"Table":"Object"}'), which constitutes a collision. Contact information is not stored.`)}message(e){return{joint_trajectory:{header:{stamp:{sec:0,nanosec:0},frame_id:"world"},joint_names:e.names,points:e.points.map(n=>({positions:n.q,velocities:n.v,accelerations:[],effort:[],time_from_start:{sec:Math.floor(n.t),nanosec:Math.round(n.t%1*1e9)}}))}}}display(e){this.sys.emit("planned",e),this.show.matched?.size&&this.show.publish(this.sys.types.conform("moveit_msgs/msg/DisplayTrajectory",{model_id:"reach",trajectory:[this.message(e)],trajectory_start:{}}))}execute(e){let n=(i,s)=>this.log(i,s);return new Promise(i=>{let s=(f,a)=>{n(f===1?"info":"error",`Completed trajectory execution with status ${a} ...`),this.sys.sched.woke=!0,i(f)};if(!e?.points?.length){n("error","Robot trajectory is undefined"),i(N.INVALID_MOTION_PLAN);return}let l=e.group==="hand",h=l?this.hand:this.arm,_=l?"gripper_controller":"arm_controller",x=this.now;if(!l&&x){let f=U.findIndex((a,c)=>Math.abs(e.points[0].q[c]-x[c])>.01);if(f>=0){n("error",`Invalid Trajectory: start point deviates from current robot state more than 0.01 at joint '${U[f]}'.
Enable DEBUG for detailed state info.`),s(N.CONTROL_FAILED,"ABORTED");return}}if(!h.ready()){n("error",`Action client not connected to action server: ${_}/${l?"gripper_cmd":"follow_joint_trajectory"}`),n("error",`Failed to send trajectory part 1 of 1 to controller ${_}`),s(N.CONTROL_FAILED,"ABORTED");return}n("info",`sending trajectory to ${_}`);let g=l?{command:{header:{stamp:{sec:0,nanosec:0},frame_id:""},name:["left_finger_joint"],position:[e.points.at(-1).q[0]],velocity:[],effort:[]}}:{trajectory:this.message(e).joint_trajectory,path_tolerance:[],goal_tolerance:[],goal_time_tolerance:{sec:0,nanosec:0}};h.sendCb(this.sys.types.conform(`${h.type}_Goal`,g),{accepted:f=>{f?(n("info",`${_} started execution`),this.running=f):(n("error","Goal was rejected by server"),s(N.CONTROL_FAILED,"ABORTED"))},feedback:()=>{},result:f=>{this.running=null,f===4?(n("info",`Controller '${_}' successfully finished`),this.sys.sched.after(60,()=>s(1,"SUCCEEDED"))):(n("warn",`Controller '${_}' failed with error ${f===5?"CANCELED":"PATH_TOLERANCE_VIOLATED"}`),s(N.CONTROL_FAILED,f===5?"PREEMPTED":"ABORTED"))}})})}};function Wt(t){if(t?.joint_constraints?.length){let i=Object.fromEntries(t.joint_constraints.map(s=>[s.joint_name,s.position]));return"left_finger_joint"in i&&!("pan_joint"in i)?{joints:[i.left_finger_joint]}:U.every(s=>s in i)?{joints:U.map(s=>i[s])}:null}let e=t?.position_constraints?.[0],n=t?.orientation_constraints?.[0];return e?{link:e.link_name,pose:{position:e.constraint_region.primitive_poses[0]?.position,orientation:n?.orientation||{x:0,y:0,z:0,w:1}}}:null}async function Kt(t){let{sys:e}=t,n=Fe(t).node("move_group"),i="\x1B[32m",s="\x1B[0m";n.log("info","Starting planning scene monitor"),n.log("info","Listening to '/joint_states' for joint states"),n.log("info","Using planning interface 'OMPL'"),n.log("info","Using planning interface 'Pilz Industrial Motion Planner'"),n.log("info","Trajectory execution is managing controllers");let l=new Ie(e,n);e.moveGroup=l,t.defer(()=>{e.moveGroup===l&&(e.moveGroup=null),e.emit("scene",null)}),n.pub("/robot_description_semantic","std_msgs/msg/String",{durability:"transient_local",depth:1}).publish({data:n.params.get("robot_description_semantic")?.v||""});let h=a=>({joint_state:{name:[...U,"left_finger_joint"],position:a||[]}}),_=a=>a?.joint_state?.name?.length?(()=>{let c=[...l.now||[0,0,0,0,0,0,.04]];return a.joint_state.name.forEach((p,y)=>{let j=[...U,"left_finger_joint"].indexOf(p);j>=0&&(c[j]=a.joint_state.position[y])}),c})():null,x=a=>{n.log("info","Planning request received for MoveGroup action. Forwarding to planning pipeline.");let c=Wt(a.goal_constraints[0]);return["arm","hand"].includes(a.group_name)?c?l.plan({group:a.group_name,start:_(a.start_state),goal:c,pipeline:a.pipeline_id,planner:a.planner_id,v:a.max_velocity_scaling_factor||.5,a:a.max_acceleration_scaling_factor||.5}):{code:N.INVALID_GOAL_CONSTRAINTS}:(n.log("error",`Group '${a.group_name}' was not found.`),{code:N.INVALID_GROUP_NAME})},g=a=>({val:a,message:Lt(a),source:"move_group"});n.actionServer("/move_action","moveit_msgs/action/MoveGroup",{goal:()=>(n.log("info","Received request"),!0),cancel:()=>(l.running?.cancel?.(),!0),async execute(a){a.feedback({state:"PLANNING"}),await e.sched.sleep(80);let c=x(a.goal.request);if(c.code!==1){n.log("info",`${Lt(c.code)}`),a.abort({error_code:g(c.code)});return}l.display(c);let p={error_code:g(1),trajectory_start:h(l.q),planned_trajectory:l.message(c),planning_time:c.time};if(a.goal.planning_options.plan_only){n.log("info","Motion plan was computed successfully."),a.succeed(p);return}a.feedback({state:"MONITOR"});let y=await l.execute(c);y===1?(n.log("info","Solution was found and executed."),a.succeed(p)):a.abort({...p,error_code:g(y)})}}),n.actionServer("/execute_trajectory","moveit_msgs/action/ExecuteTrajectory",{goal:()=>(n.log("info","Received goal request"),!0),async execute(a){n.log("info","Execution request received");let c=a.goal.trajectory.joint_trajectory,p=c.joint_names.length===1,y=await l.execute({group:p?"hand":"arm",names:c.joint_names,points:c.points.map(j=>({t:j.time_from_start.sec+j.time_from_start.nanosec/1e9,q:j.positions,v:j.velocities}))});y===1?a.succeed({error_code:g(1)}):a.abort({error_code:g(y)})}}),n.serve("/plan_kinematic_path","moveit_msgs/srv/GetMotionPlan",(a,c)=>{let p=x(a.motion_plan_request);c({motion_plan_response:{group_name:a.motion_plan_request.group_name,trajectory:p.ok?l.message(p):{},planning_time:p.time||0,error_code:g(p.code)}})}),n.serve("/compute_fk","moveit_msgs/srv/GetPositionFK",(a,c)=>{let p=ee(_(a.robot_state)||l.q||[0,0,0,0,0,0,.04]),y=a.fk_link_names,j=y.find(v=>!p[v]);c(j?{error_code:g(N.INVALID_LINK_NAME)}:{pose_stamped:y.map(v=>({header:{stamp:e.sched.stamp(),frame_id:a.header.frame_id||"world"},pose:Re(p[v])})),fk_link_names:y,error_code:g(1)})}),n.serve("/compute_ik","moveit_msgs/srv/GetPositionIK",(a,c)=>{let p=a.ik_request,y=_(p.robot_state)||l.q||[0,0,0,0,0,0,.04],j=Mt(l,ae(p.pose_stamped.pose),p.ik_link_name||"tool_link",y,p.avoid_collisions);c(j?{solution:h([...j,y[6]]),error_code:g(1)}:{error_code:g(N.NO_IK_SOLUTION)})}),n.serve("/check_state_validity","moveit_msgs/srv/GetStateValidity",(a,c)=>{let p=[];l.scene.touching(_(a.robot_state)||l.q,p),c({valid:!p.length,contacts:p.map(([y,j])=>({contact_body_1:y,contact_body_2:j}))})}),n.serve("/get_planning_scene","moveit_msgs/srv/GetPlanningScene",(a,c)=>c({scene:l.scene.message(e,l.q)}));let f=a=>{let c=!0;a.is_diff||l.scene.world.clear();for(let p of a.world?.collision_objects||[])c=l.change(l.scene.apply(p,l.q))&&c;for(let p of a.robot_state?.attached_collision_objects||[])c=l.change(l.scene.attach(p,l.q))&&c;return c};return n.serve("/apply_planning_scene","moveit_msgs/srv/ApplyPlanningScene",(a,c)=>c({success:f(a.scene)})),n.sub("/planning_scene","moveit_msgs/msg/PlanningScene",f,10),n.sub("/collision_object","moveit_msgs/msg/CollisionObject",a=>l.change(l.scene.apply(a,l.q)),10),n.sub("/attached_collision_object","moveit_msgs/msg/AttachedCollisionObject",a=>l.change(l.scene.attach(a,l.q)),10),await t.sleep(700),n.log("info",`

********************************************************
* MoveGroup using: 
*     - apply_planning_scene_service
*     - clear_octomap_service
*     - execute_trajectory_action
*     - get_group_urdf
*     - get_planning_scene_service
*     - kinematics_service
*     - move_action
*     - motion_plan_service
*     - query_planners_service
*     - state_validation_service
********************************************************
`),n.log("info","MoveGroup context initialization complete"),t.err(`
${i}You can start planning now!${s}

`),e.emit("scene",l),t.forever()}function Mt(t,e,n,i,s=!0){let l=ee(i),h=K(pe(l[n]||l.tool_link),l.tool_link),_=ke(K(e,h));return s&&(_=_.filter(x=>!t.scene.touching([...x,i[6]]))),xe(_,i)}var qe={open(t,e,n){let{p:i}=e,{sys:s}=i,l=new Ge(s,{name:t.name,ns:t.ns||"/",proc:i,net:e.net,lang:"py"});i.nodes.add(l);let h=f=>`${l.logger||l.name}.moveit`,_={warn:"\x1B[33m",error:"\x1B[31m"},x=new Ie(s,l,{prefix:"/moveit_cpp/monitored_planning_scene",log:(f,a)=>{s.graph.emit("log",{node:l,level:f,text:a});let c=`[${f.toUpperCase()}] [${s.tstamp()}] [${h()}]: ${a}`;i.err(_[f]?`${_[f]}${c}\x1B[0m
`:`${c}
`)}});(e.moveit??=new Map).set(t.m,x);let g=-1;return x.onState=f=>{s.sched.now-g<45||(g=s.sched.now,n({t:"state",e:t.m,q:f}))},x.log("info","Listening to '/joint_states' for joint states"),new Promise(f=>{let a=s.sched.now,c=()=>{x.q?(s.sched.woke=!0,n({t:"state",e:t.m,q:x.q}),x.tell(),f(!0)):s.sched.now-a>1e4?(x.log("error","Did not receive robot state"),s.sched.woke=!0,f(!1)):s.sched.after(20,c)};s.sched.after(150,c)})},async plan(t,e,n){await n.sched.sleep(60);let i=e.plan({group:t.group,start:t.start,goal:t.goal,pipeline:t.pipeline,planner:t.planner,v:t.v,a:t.a});return n.sched.woke=!0,i.ok&&e.display(i),(e.plans??=new Map).set(t.id,i),{ok:i.ok,code:i.code,time:i.time,points:i.ok?i.points.map(s=>[s.t,s.q,s.v]):[],names:i.names||[]}},async execute(t,e,n){let i=await e.execute({group:t.group,names:t.names,points:t.points.map(([s,l,h])=>({t:s,q:l,v:h}))});return n.sched.woke=!0,{code:i,name:i===1?"SUCCEEDED":"ABORTED"}},async apply(t,e){return e.change(e.scene.apply(t.object,e.q))},async attach(t,e){return e.change(e.scene.attach(t.object,e.q))},async clear(t,e){return e.scene.world.clear(),e.change(null)},async allow(t,e){return e.scene.allow(t.a,t.b,t.v),!0},async touching(t,e){let n=[];return e.scene.touching(t.q,n),n},async ik(t,e){return Mt(e,ae(t.pose),t.link,t.seed,!1)},async objects(t,e){return{world:[...e.scene.world.keys()],held:[...e.scene.held.keys()]}}},St=[{name:"moveit_ros_move_group",version:"2.15.2",desc:"The move_group node for MoveIt",execs:{move_group:Kt}},...[["moveit_py","Python binding for MoveIt 2"],["moveit_configs_utils","Python library for loading moveit config parameters in launch files"],["moveit_kinematics","Package for all inverse kinematics solvers in MoveIt"],["moveit_planners_ompl","MoveIt interface to OMPL"],["pilz_industrial_motion_planner","MoveIt plugin to generate industrial trajectories PTP, LIN, CIRC and sequences thereof."],["moveit_simple_controller_manager","A generic, simple controller manager plugin for MoveIt."]].map(([t,e])=>({name:t,version:"2.15.2",desc:e}))];var Ae=t=>({s:"config",name:t}),le=(t,...e)=>({s:"path",parts:[{s:"share",pkg:t},...e]}),Ne=(t,e={})=>({type:"node",pkg:"robot_state_publisher",exec:"robot_state_publisher",output:"screen",params:[{robot_description:{s:"value",v:{s:"command",cmd:["cat ",le("kit_description","urdf",t)]},t:"str"},...e}]}),Bt=(...t)=>({s:"value",v:{s:"command",cmd:["xacro ",le("kit_reach","urdf","reach.urdf.xacro"),...t]},t:"str"}),Jt={s:"value",v:{s:"command",cmd:["cat ",le("kit_reach_moveit","config","reach.srdf")]},t:"str"},Xt=(...t)=>({type:"node",pkg:"controller_manager",exec:"spawner",args:t,output:"screen"}),Et={"kinematics.yaml":It,"joint_limits.yaml":Ot,"moveit_controllers.yaml":$t,"pilz_cartesian_limits.yaml":Nt,"moveit_cpp.yaml":At},Zt=`from launch import LaunchDescription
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
`,Pt=[{type:"node",pkg:"robot_state_publisher",exec:"robot_state_publisher",params:[{robot_description:Bt()}]},{type:"node",pkg:"controller_manager",exec:"ros2_control_node",params:[le("kit_reach_moveit","config","ros2_controllers.yaml")]},Xt("joint_state_broadcaster","arm_controller","gripper_controller")];function Ht(t){for(let n of St)t.addPackage(n);t.answers={...t.answers,moveit:(n,i,s)=>n.call==="open"?qe.open(n,i,s):qe[n.call](n,i.moveit.get(n.m),t)},t.addPackage({name:"kit_reach",desc:"The arm Reach: six joints and a gripper.",share:{"urdf/parts.xacro":xt,"urdf/reach.urdf.xacro":wt},launch:{"view.launch.py":{ir:[{type:"arg",name:"model",default:"/opt/ros/lyrical/share/kit_reach/urdf/reach.urdf.xacro",desc:"Xacro file of the robot to show"},{type:"node",pkg:"robot_state_publisher",exec:"robot_state_publisher",output:"screen",params:[{robot_description:{s:"value",v:{s:"command",cmd:["xacro ",Ae("model")]},t:"str"}}]},{type:"node",pkg:"joint_state_publisher_gui",exec:"joint_state_publisher_gui"},{type:"node",pkg:"rviz2",exec:"rviz2"}]}}});let e=Object.fromEntries(Object.entries(Et).map(([n,i])=>[`${he}/share/kit_reach_moveit/config/${n}`,de(i)]));t.addPackage({name:"kit_reach_moveit",desc:"MoveIt 2 configuration for the arm Reach.",settings:e,share:{"config/reach.srdf":vt(yt(ie,{arm:U,hand:["left_finger_joint"]})),"config/ros2_controllers.yaml":jt,...Object.fromEntries(Object.entries(Et).map(([n,i])=>[`config/${n}`,i]))},launch:{"demo.launch.py":{text:Zt,ir:[...Pt,{type:"node",pkg:"moveit_ros_move_group",exec:"move_group",output:"screen",params:[{robot_description_semantic:Jt}]},{type:"node",pkg:"rviz2",exec:"rviz2"}]},"arm.launch.py":{ir:Pt}}})}function Yt(t){for(let n of[...ot,...rt,...ft])t.addPackage(n);Ht(t),t.addPackage({name:"robot_state_publisher",desc:"Package for publishing the state of a robot to tf2.",execs:{robot_state_publisher:Ye}}),t.addPackage({name:"joint_state_publisher",type:"ament_python",desc:"A node for publishing joint angles, either through a gui, or with default values.",execs:{joint_state_publisher:Me(!1)}}),t.addPackage({name:"joint_state_publisher_gui",type:"ament_python",desc:"A GUI for the joint_state_publisher.",execs:{joint_state_publisher_gui:Me(!0)}}),t.addPackage({name:"kit_description",desc:"Robot model of Kit.",share:{"urdf/kit.urdf":et,"urdf/kit_arm.urdf":pt},launch:{"display.launch.py":{ir:[Ne("kit.urdf"),{type:"node",pkg:"joint_state_publisher",exec:"joint_state_publisher"}]}}}),t.addPackage({name:"kit_sim",desc:"Simulated worlds for Kit.",execs:{kit_sim:Be},launch:{"world.launch.py":{ir:[{type:"arg",name:"world",default:"depot",desc:"World to load: 'depot' or 'room'"},{type:"arg",name:"x",default:"0.0",desc:"Start x"},{type:"arg",name:"y",default:"0.0",desc:"Start y"},{type:"node",pkg:"kit_sim",exec:"kit_sim",output:"screen",params:[{world:{s:"value",v:Ae("world"),t:"str"},x:Ae("x"),y:Ae("y")}]},Ne("kit.urdf",{use_sim_time:!0})]}}}),t.addPackage({name:"kit_bringup",desc:"Drivers for the real Kit.",execs:{base_driver:Je,lidar_driver:Xe,speed_limiter:Ze,obstacle_monitor:He},launch:{"robot.launch.py":{ir:[{type:"node",pkg:"kit_bringup",exec:"base_driver",output:"screen"},{type:"node",pkg:"kit_bringup",exec:"lidar_driver",output:"screen"},Ne("kit.urdf")]}}}),t.addPackage({name:"kit_navigation",desc:"Maps and Nav2 settings for Kit.",share:{"params/nav2_params.yaml":it},launch:{"navigation.launch.py":{ir:at}}}),t.addPackage({name:"kit_arm",desc:"ros2_control setup for Kit's arm.",share:{"config/controllers.yaml":dt},launch:{"arm.launch.py":{ir:[Ne("kit_arm.urdf"),{type:"node",pkg:"controller_manager",exec:"ros2_control_node",output:"screen",params:[le("kit_arm","config","controllers.yaml")]}]}}});let e=(n,i)=>({ir:[{type:"node",pkg:"kit_physics",exec:"simulate",output:"screen",params:[{model:n}]}],text:i});t.addPackage({name:"kit_physics",desc:"Robots in MuJoCo, a real physics engine.",execs:{simulate:ut},launch:{"balance.launch.py":e("balance"),"walker.launch.py":e("walker")}});for(let n of Object.values(t.hosts)){n.fs.mkdir(`${he}/share/kit_navigation/maps`,{parents:!0,sys:!0});for(let i of[We,Ke])nt(n.fs,`${he}/share/kit_navigation/maps/${i.name}`,tt(i),{sys:!0})}t.bin.xacro={ros:!0,run:bt},t.bin.check_urdf={run:Qe}}Ve.push(Yt);export{Dt as a,Lt as b,Mt as c};
