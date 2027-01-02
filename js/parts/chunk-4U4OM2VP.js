import{b as oe}from"./chunk-5TN4WCOU.js";import{a as de,b as z,c as K,d as b,e as q,f as fe,g as he,h as D,i as X,j as me,k as v,l as E,m as w,n as L,o as R,p as ge,q as p,r as Z,s as F}from"./chunk-UHTO5Y5U.js";import{f as ae,i as le,j as ce,k as ue,o as V}from"./chunk-ULX7Y6JZ.js";import{b as ie,c as W}from"./chunk-LZYKEDW7.js";import{j as re}from"./chunk-LHRNNBJK.js";import{b as J,c as $e,d as pe}from"./chunk-UER6A3TT.js";var U=class{constructor(t=Date.now()){this.epoch=t,this.now=0,this.speed=1,this.paused=!1,this.heap=[],this.seq=0,this.woke=!1,this.barrier=null}at(t,s){let r={t:Math.max(t,this.now),seq:this.seq++,fn:s,dead:!1},n=this.heap,i=n.push(r)-1;for(;i>0;){let o=i-1>>1;if(Q(n[o],r))break;n[i]=n[o],i=o}return n[i]=r,r}after(t,s){return this.at(this.now+Math.max(0,t),s)}cancel(t){t&&(t.dead=!0)}every(t,s,r=t){let n=this.now+r,i={dead:!1,period:t,cancel(){i.dead=!0,i.e&&(i.e.dead=!0)}},o=()=>{i.dead||(n+=i.period,i.e=this.at(n,o),s())};return i.e=this.at(n,o),i}sleep(t){return new Promise(s=>this.after(t,()=>{this.woke=!0,s()}))}pop(){let t=this.heap,s=t[0],r=t.pop();if(t.length){let n=0;for(;;){let i=2*n+1;if(i>=t.length||(i+1<t.length&&Q(t[i+1],t[i])&&i++,Q(r,t[i])))break;t[n]=t[i],n=i}t[n]=r}return s}async run(t){let s=this.now+t;for(await be();this.heap.length&&this.heap[0].t<=s;){let r=this.pop();if(r.dead)continue;this.now=r.t,r.fn(),this.woke&&(this.woke=!1,await be());let n=this.barrier?.();n&&await n}this.now=s}get wallMs(){return this.epoch+this.now}stamp(t=this.wallMs){let s=Math.floor(t/1e3);return{sec:s,nanosec:Math.round((t-s*1e3)*1e6)}}},Q=(e,t)=>e.t<t.t||e.t===t.t&&e.seq<t.seq,C=[],ye=()=>{let e=C;C=[];for(let t of e)t()},Oe=typeof setImmediate=="function"?()=>setImmediate(ye):(()=>{let e=new MessageChannel;return e.port1.onmessage=ye,()=>e.port2.postMessage(0)})();function be(){return new Promise(e=>{C.push(e),C.length===1&&Oe()})}var ve=class{constructor(t=40){this.patience=t,this.asked=0,this.slow=!1,this.free=null}ask(){this.asked++}answer(t=1){this.asked=Math.max(0,this.asked-t),this.asked||(this.slow=!1,this.free?.())}clear(){this.answer(this.asked)}wait(){return!this.asked||this.slow?null:new Promise(t=>{let s=setTimeout(()=>{this.slow=!0,this.free()},this.patience);this.free=()=>{clearTimeout(s),this.free=null,t()}})}join(t){let s=t.barrier;t.barrier=()=>{let r=s?.(),n=this.wait();return r&&n?Promise.all([r,n]):r||n}}},He=e=>e.sec*1e3+e.nanosec/1e6;var k={laptop:"192.168.1.10",robot:"192.168.1.42"},j=(e,t)=>{let s=(t||"").replace(/^.*@/,""),r=Object.keys(k).find(n=>k[n]===s||`${n}.local`===s)||s;return r==="localhost"||r==="127.0.0.1"?e.host:e.sys.hosts[r]?r:null},H=(e,t)=>e.sys.linked(e.host,t)&&!e.sys.hosts[t]?.down,Y=e=>e.fs.user,S=e=>Y(e)==="root",P=e=>{let t=new Date(e),s=r=>String(r).padStart(2,"0");return`${s(t.getHours())}:${s(t.getMinutes())}:${s(t.getSeconds())}`},we=e=>{let t=new Date(e);return`${t.toLocaleString("en-US",{month:"short"})} ${String(t.getDate()).padStart(2,"0")} ${P(e)}`},Ie=[[1,"root","/sbin/init",0,.2],[412,"root","/usr/lib/systemd/systemd-journald",0,.3],[688,"root","/usr/sbin/NetworkManager --no-daemon",0,.3],[731,"root","/usr/sbin/sshd -D",0,.1],[1204,"kit","/usr/lib/systemd/systemd --user",0,.2]],ee=(e,t)=>{let s=e.sched.now,r=t.meter??={t:t.started,b:0,v:0};return s-r.t>=400&&(r.v=Math.min(100,(t.busy-r.b)/(s-r.t)*100),r.t=s,r.b=t.busy),r.v},Pe=e=>e.python?1.4:e.nodes.size?.7:.1,xe=e=>e.cmdline?e.cmdline:e.label&&!e.loop?[e.label,...e.argv.slice(e.argv[0]==="ros2"?4:1)].join(" "):e.argv.join(" ");function O(e,t){let{sys:s}=e,r=[],n=i=>{let o=s.ttys.indexOf(i);return o<0?"?":`pts/${o}`};if(t)for(let[i,o,a,u,l]of Ie)r.push({pid:i,user:o,cpu:u,mem:l,tty:"?",stat:"Ss",start:"08:00",time:"0:01",cmd:a,name:b(a.split(" ")[0])});for(let i of s.ttys)(t||i===e.tty)&&i.shell.host===e.host&&!i.quiet&&r.push({pid:3e3+i.id,user:i.shell.user,cpu:[...s.procs.values()].filter(o=>o.loop&&o.tty===i).reduce((o,a)=>o+ee(s,a),0),mem:.1,tty:n(i),stat:i.busy?"Ss":"Ss+",start:"08:01",time:"0:00",cmd:"bash",name:"bash"});for(let i of s.procs.values())!i.loop&&i.host===e.host&&(t||i.tty===e.tty)&&r.push({pid:i.pid,user:i.user,cpu:ee(s,i),mem:Pe(i),tty:n(i.tty),stat:i.held?"T":ee(s,i)>50?"R+":"S+",start:P(s.sched.epoch+i.started).slice(0,5),time:`${Math.floor(i.busy/6e4)}:${String(Math.floor(i.busy/1e3)%60).padStart(2,"0")}`,cmd:xe(i),name:i.name,q:i});return r.sort((i,o)=>i.pid-o.pid)}Object.assign(p,{async sleep(e){let t=e.argv.slice(1);if(!t.length)return w(e,"missing operand");let s=0;for(let r of t){let n=/^(\d*\.?\d+)([smhd]?)$/.exec(r);if(!n)return w(e,`invalid time interval '${r}'`);s+=Number(n[1])*{"":1,s:1,m:60,h:3600,d:86400}[n[2]]*1e3}return await e.sleep(s),0},async whoami(e){e.line(Y(e))},async id(e){e.line(S(e)?"uid=0(root) gid=0(root) groups=0(root)":`uid=1000(kit) gid=1000(kit) groups=1000(kit),27(sudo)${e.sys.groups?.has("dialout")?",20(dialout)":""}`)},async groups(e){e.line(S(e)?"root":`kit sudo${e.sys.groups?.has("dialout")?" dialout":""}`)},async usermod(e){return S(e)?(e.argv.includes("dialout")&&(e.sys.groups??=new Set).add("dialout"),0):(e.err(`usermod: Permission denied.
usermod: cannot lock /etc/passwd; try again later.
`),1)},async hostname(e){e.line(e.argv[1]==="-I"?k[e.host]||"127.0.0.1":e.host)},async uname(e){e.line(e.argv[1]==="-a"?`Linux ${e.host} 7.0.0-15-generic #15-Ubuntu SMP x86_64 GNU/Linux`:e.argv[1]==="-m"?"x86_64":e.argv[1]==="-r"?"7.0.0-15-generic":"Linux")},async lsb_release(e){e.out(`Distributor ID:	Ubuntu
Description:	Ubuntu 26.04 LTS
Release:	26.04
Codename:	resolute
`)},async env(e){let t=e.argv.slice(1),s={...e.env};for(;/^-./.test(t[0]||"");){let r=t.shift();if(r==="-i"||r==="--ignore-environment")s={};else if(r==="-u")delete s[t.shift()];else if(r.startsWith("--unset="))delete s[r.slice(8)];else{if(r==="--")break;return w(e,`invalid option -- '${r.replace(/^-+/,"")}'
Try 'env --help' for more information.`,125)}}for(;/^\w+=/.test(t[0]||"");){let r=t.shift();s[r.slice(0,r.indexOf("="))]=r.slice(r.indexOf("=")+1)}if(e.env=s,t.length){let r=e.shell.fork();return r.env={...s},r.vars={},R(e,t,{},r)}for(let[r,n]of Object.entries(s))e.line(`${r}=${n}`);return 0},async printenv(e){return e.argv[1]?e.argv[1]in e.env?(e.line(e.env[e.argv[1]]),0):1:(e.argv=["env"],p.env(e))},async uptime(e){let t=Math.floor(e.sys.sched.now/1e3)+7260,s=O(e,!0).reduce((r,n)=>r+n.cpu,0)/100;e.line(` ${P(e.sys.sched.wallMs)} up ${Math.floor(t/3600)}:${String(Math.floor(t/60)%60).padStart(2,"0")},  1 user,  load average: ${(s+.12).toFixed(2)}, ${(s*.6+.1).toFixed(2)}, ${(s*.3+.08).toFixed(2)}`)},async free(e){let[t]=v(e.argv),s=81e8,r=14e8+O(e,!0).reduce((i,o)=>i+o.mem,0)*8e7,n=i=>(t.h?`${ge(i)}i`:t.m?String(Math.round(i/1048576)):String(Math.round(i/1024))).padStart(12);e.line(`${" ".repeat(15)}total        used        free      shared  buff/cache   available
Mem:   ${n(s)}${n(r)}${n(s-r-21e8)}${n(52e6)}${n(21e8)}${n(s-r)}
Swap:  ${n(21e8)}${n(0)}${n(21e8)}`)},async ps(e){let t=e.argv.slice(1).join("").replace(/-/g,""),s=/[eaA]/.test(t),r=O(e,s);r.push({pid:e.pid,user:Y(e),cpu:0,mem:0,tty:`pts/${Math.max(0,e.sys.ttys.indexOf(e.tty))}`,stat:"R+",start:P(e.sys.sched.wallMs).slice(0,5),time:"0:00",cmd:e.argv.join(" "),name:"ps"});let i=[...new Map(r.map(o=>[o.pid,o])).values()];if(/u/.test(t)){e.line("USER         PID %CPU %MEM TTY      STAT START   TIME COMMAND");for(let o of i)e.line(`${o.user.padEnd(8)} ${String(o.pid).padStart(7)} ${o.cpu.toFixed(1).padStart(4)} ${o.mem.toFixed(1).padStart(4)} ${o.tty.padEnd(8)} ${o.stat.padEnd(4)} ${o.start.padStart(5)} ${o.time.padStart(6)} ${o.cmd}`);return 0}if(/f/.test(t)&&s){e.line("UID          PID    PPID  C STIME TTY          TIME CMD");for(let o of i)e.line(`${o.user.padEnd(8)} ${String(o.pid).padStart(7)} ${String(o.pid===1?0:1).padStart(7)} ${String(Math.round(o.cpu)).padStart(2)} ${o.start.padStart(5)} ${o.tty.padEnd(8)} ${`0${o.time}`.padStart(8,"0:")} ${o.cmd}`);return 0}e.line("    PID TTY          TIME CMD");for(let o of i)e.line(`${String(o.pid).padStart(7)} ${o.tty.padEnd(8)} ${`00:0${o.time}`} ${/x/.test(t)?o.cmd:o.name}`);return 0},async top(e){let t=e.argv.includes("-b")||e.piped||!e.tty,s=()=>{let a=O(e,!0).sort((c,f)=>f.cpu-c.cpu||f.mem-c.mem),u=a.reduce((c,f)=>c+f.cpu,0)/4;return[`top - ${P(e.sys.sched.wallMs)} up 2:01,  1 user,  load average: ${(u/25+.1).toFixed(2)}`,`Tasks: ${String(a.length).padStart(3)} total,   ${a.filter(c=>c.cpu>50).length||1} running, ${a.length-1} sleeping`,`%Cpu(s): ${u.toFixed(1).padStart(4)} us,  0.8 sy, ${Math.max(0,99.2-u).toFixed(1)} id`,"MiB Mem :   7724.0 total,   4310.5 free,   1391.2 used,   2022.3 buff/cache","","    PID USER      %CPU  %MEM     TIME+ COMMAND",...a.slice(0,Math.max(5,(e.tty?.rows||24)-9)).map(c=>`${String(c.pid).padStart(7)} ${c.user.padEnd(8)} ${c.cpu.toFixed(1).padStart(5)} ${c.mem.toFixed(1).padStart(5)} ${c.time.padStart(9)} ${c.name==="bash"?c.cmd.slice(0,40):c.name}`)]};if(O(e,!0),await e.sleep(450),t)return s().forEach(a=>e.line(a)),0;let r,n=new Promise(a=>{r=a});e.tty.raw("\x1B[?1049h"),e.defer(()=>{e.tty.raw("\x1B[?1049l"),e.tty.onKey=null});let i=e.tty.current?.progs?.findLast(a=>a.argv===e.argv),o=()=>{let a=s();e.tty.raw(`\x1B[H\x1B[2J${a.map((u,l)=>l===5?`\x1B[7m${u.padEnd(e.tty.cols-1)}\x1B[27m`:u).join(`\r
`)}\r
\r
\x1B[2mpress q to leave\x1B[0m`),i&&(i.out=a.join(`
`))};return e.tty.onKey=a=>{(a==="q"||a==="Q")&&(e.sys.sched.woke=!0,r())},o(),e.every(1e3,o),await e.wait(n),0},async pgrep(e){let[t,s]=v(e.argv);if(!s[0])return w(e,"no matching criteria specified",2);let r=new RegExp(s[0]),n=O(e,!0).filter(i=>i.pid!==e.pid&&i.name!=="pgrep"&&r.test(t.f?i.cmd:i.name));return n.forEach(i=>e.line(t.a||t.l?`${i.pid} ${t.a?i.cmd:i.name}`:String(i.pid))),n.length?0:1},async pkill(e){let[t,s]=v(e.argv.map(i=>i.replace(/^-(SIG)?(INT|KILL|TERM)$/,(o,a,u)=>({INT:"-2",KILL:"-9",TERM:"-15"})[u]))),r=0,n=0;if(!s[0])return w(e,"no matching criteria specified",2);for(let i of[...e.sys.procs.values()])if(i!==e&&i.host===e.host&&i!==e.parent&&(t.f?xe(i):`${i.label||""} ${i.name}`).includes(s[0])){if(i.user==="root"&&!S(e)){n++,e.err(`pkill: killing pid ${i.pid} failed: Operation not permitted
`);continue}i.signal({9:"SIGKILL",2:"SIGINT"}[t.n]||"SIGTERM"),r++}return r&&!n?0:1},async killall(e){let t=e.argv.slice(1).filter(s=>!s.startsWith("-"));return e.argv=["pkill",...e.argv.slice(1)],await p.pkill(e)?(e.err(`${t[0]}: no process found
`),1):0},async nohup(e){let t=e.argv.slice(1);if(!t.length)return w(e,"missing operand",125);e.err(`nohup: ignoring input and appending output to 'nohup.out'
`);let s=E(e,"nohup.out");e.fs.exists(s)||e.fs.write(s,"");let r=n=>e.fs.write(s,X(n),{append:!0});return R(e,t,{out:r,err:r})},async time(e){let t=e.sys.sched.now,s=e.busy,r=await R(e,e.argv.slice(1)),n=i=>`${Math.floor(i/6e4)}m${(i/1e3%60).toFixed(3)}s`;return e.err(`
real	${n(e.sys.sched.now-t)}
user	${n(e.busy-s+3)}
sys	${n(2)}
`),r},async timeout(e){let t=e.argv.slice(1),s="SIGTERM";for(;/^-/.test(t[0]||"");){let[l,c]=t.shift().split("=");l==="-s"||l==="--signal"?s=`SIG${(c||t.shift()||"").replace(/^SIG/,"")}`:/^-s./.test(l)?s=`SIG${l.slice(2).replace(/^SIG/,"")}`:(l==="-k"||l==="--kill-after")&&(c??t.shift())}let r=parseFloat(t[0])*({m:60,h:3600}[t[0]?.slice(-1)]||1);if(!t[1]||!(r>=0))return e.err(t[1]?`timeout: invalid time interval \u2018${t[0]}\u2019
`:`timeout: missing operand
Try 'timeout --help' for more information.
`),125;let n=!1,i=e.shell.fork(),o=R(e,t.slice(1),{},i);e.onSignal=l=>{for(let c of i.fg?.procs||[])c.signal(l);return!!i.fg?.procs.length};let a=e.sys.sched.after(r*1e3,()=>{n=!0;for(let l of i.fg?.procs||[])l.signal(s)}),u=await e.wait(o);return e.sys.sched.cancel(a),n?124:u},async watch(e){let t=e.argv.slice(1),s=2;if(t[0]==="-n"?(s=Number(t[1]),t.splice(0,2)):/^-n/.test(t[0]||"")&&(s=Number(t.shift().slice(2))),!t.length)return e.err(`Usage: watch [options] command
`),1;let r=t.join(" ");for(;;){let n="";await e.shell.fork().run(r,{out:i=>{n+=i}}),e.piped?e.out(n):(e.tty.raw("\x1B[H\x1B[2J"),e.out(`Every ${s.toFixed(1)}s: ${r}    ${e.host}: ${P(e.sys.sched.wallMs)}

${n.split(`
`).slice(0,(e.tty?.rows||24)-3).join(`
`)}`)),await e.sleep(s*1e3)}},async sudo(e){let t=e.argv.slice(1),s=!1,r=!1;for(;/^-/.test(t[0]||"");){let i=t.shift();i==="-E"?s=!0:i==="-i"||i==="-s"?r=!0:i==="-u"&&t.shift()}let n=new D(e.sys,{tty:e.tty,fs:e.fs.as("root"),host:e.host,user:"root",env:{...s?e.env:{},HOME:"/root",USER:"root",LOGNAME:"root",SHELL:"/bin/bash",TERM:"xterm-256color",SUDO_USER:"kit",PATH:"/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"}});if(n.cwd=e.cwd,n.aliases={},r||!t.length&&r)return n.cwd="/root",n.quietExit=!0,await e.tty.login(n),0;if(!t.length)return e.err(`usage: sudo -h | -K | -k | -V
usage: sudo [-u user] [command [arg ...]]
`),1;for(;/^\w+=/.test(t[0]||"");){let i=t.shift();n.env[i.slice(0,i.indexOf("="))]=i.slice(i.indexOf("=")+1)}return!t[0].includes("/")&&e.sys.builtins[t[0]]&&!["kill","test","[","echo","printf","true","false","pwd"].includes(t[0])?(e.err(`sudo: ${t[0]}: command not found
`),1):!e.sys.builtins[t[0]]&&!n.lookup(t[0],n.env)?(e.err(`sudo: ${t[0]}: command not found
`),1):(e.onSignal=i=>{for(let o of n.fg?.procs||[])o.signal(i);return!!n.fg?.procs.length},e.wait(R(e,t,{piped:e.piped},n)))},async su(e){return e.err(`su: Authentication failure
`),1},async apt(e){let[,t,...s]=e.argv,r=s.filter(d=>!d.startsWith("-")),{sys:n}=e,i=e.argv[0],o=d=>n.missing?.has(`${e.host}:${I(d)}`)||!!$[d]?.off?.(n,e.host);if(!t)return e.line(`apt 3.0.3 (amd64)
Usage: apt [options] command

Most used commands:
  list, search, show, install, remove, update, upgrade`),0;if(["update","install","remove","upgrade","purge","autoremove"].includes(t)&&!S(e))return e.err(t==="update"?`Reading package lists... Done
E: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
E: Unable to lock directory /var/lib/apt/lists/
`:`E: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)
E: Unable to acquire the dpkg frontend lock (/var/lib/dpkg/lock-frontend), are you root?
`),100;if(t==="update")return e.line(`Hit:1 http://archive.ubuntu.com/ubuntu resolute InRelease
Hit:2 http://packages.ros.org/ros2/ubuntu resolute InRelease`),await e.sleep(400),e.line(`Reading package lists... Done
Building dependency tree... Done
All packages are up to date.`),n.aptFresh=!0,0;if(t==="upgrade")return e.line(`Reading package lists... Done
Building dependency tree... Done
0 upgraded, 0 newly installed, 0 to remove and 0 not upgraded.`),0;if(t==="search"){let d=new RegExp(r[0]||".","i");for(let[h,m]of Object.entries($))(d.test(h)||d.test(m.d))&&e.line(`${h}/resolute ${m.v} amd64${o(h)?"":" [installed]"}
  ${m.d}
`);for(let h of n.pkgs.keys())r[0]&&`ros-lyrical-${h.replace(/_/g,"-")}`.includes(r[0])&&e.line(`ros-lyrical-${h.replace(/_/g,"-")}/resolute amd64 [installed]
  ${n.pkgs.get(h).desc||"ROS 2 package"}
`);return 0}if(t==="show"){let d=$[r[0]];return d?(e.line(`Package: ${r[0]}
Version: ${d.v}
Description: ${d.d}`),0):(e.err(`N: Unable to locate package ${r[0]}
E: No packages found
`),100)}if(t==="list"){e.line("Listing... Done");for(let[d,h]of Object.entries($))o(d)||e.line(`${d}/resolute,now ${h.v} amd64 [installed]`);return 0}if(!["install","remove","purge","autoremove"].includes(t))return e.err(`E: Invalid operation ${t}
`),100;e.line(`Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
Solving dependencies... Done`),await e.sleep(300);let a=[];for(let d of r){let h=/^ros-(lyrical|jazzy)-(.+)$/.exec(d);if(!$[d]&&(h?h[1]!=="lyrical"||!n.pkgs.get(h[2].replace(/-/g,"_")):!/^python3-/.test(d)))return e.err(`E: Unable to locate package ${d}
`),100;(t==="install"?o(d):!o(d)&&$[d])?a.push(d):e.line(t==="install"?`${d} is already the newest version (${$[d]?.v||"1.0.0-1resolute"}).`:`Package '${d}' is not installed, so not removed`)}if(t!=="install"){a.length&&e.line(`The following packages will be REMOVED:
  ${a.join(" ")}`);for(let d of a)(n.missing??=new Set).add(`${e.host}:${I(d)}`);return e.line(`0 upgraded, 0 newly installed, ${a.length} to remove and 0 not upgraded.`),0}if(!a.length)return e.line("0 upgraded, 0 newly installed, 0 to remove and 0 not upgraded."),0;let u=a.flatMap(d=>$[d].also||[]).filter(d=>!a.includes(d)&&o(d)),l=[...u,...a],c=l.map(d=>$[d].suggests).filter(Boolean),f=l.reduce((d,h)=>d+($[h].s||0),0),g=l.reduce((d,h)=>d+($[h].i||0),0);if(e.line(`${u.length?`The following additional packages will be installed:
  ${u.join(" ")}
`:""}${c.length?`Suggested packages:
  ${c.join(" ")}
`:""}The following NEW packages will be installed:
  ${[...l].sort().join(" ")}
0 upgraded, ${l.length} newly installed, 0 to remove and 0 not upgraded.${f?`
Need to get ${M(f)} of archives.
After this operation, ${M(g*1024)} of additional disk space will be used.`:""}`),!s.some(d=>/^-y|--yes/.test(d))&&e.tty&&!e.stdin){e.out("Continue? [Y/n] ");let d=await e.wait(e.tty.readLine());if(/^n/i.test(d||""))return e.line("Abort."),1}let x=0;for(let d of l){let h=$[d],m=d.startsWith("ros-")?"http://packages.ros.org/ros2/ubuntu resolute/main":`http://archive.ubuntu.com/ubuntu resolute/${h.main?"main":"universe"}`;e.line(`Get:${++x} ${m} amd64 ${d} ${h.all?"all":"amd64"} ${h.v}${h.s?` [${M(h.s)}]`:""}`),await e.sleep(250)}f&&e.line(`Fetched ${M(f)} in 1s (${M(f)}/s)`);for(let d of l){let h=$[d];e.line(`Selecting previously unselected package ${d}.
${d===l[0]?`(Reading database ... 120616 files and directories currently installed.)
`:""}Preparing to unpack .../${d}_${h.v.replace(/^\d+:/,"")}_${h.all?"all":"amd64"}.deb ...
Unpacking ${d} (${h.v}) ...`),await e.sleep(200)}for(let d of l)e.line(`Setting up ${d} (${$[d].v}) ...`),n.missing?.delete(`${e.host}:${I(d)}`),$[d].on?.(n,e.host),await e.sleep(200);return 0},async dpkg(e){if(e.argv[1]==="-l"){e.line(`Desired=Unknown/Install/Remove
||/ Name           Version        Description`);for(let[t,s]of Object.entries($))e.sys.missing?.has(`${e.host}:${I(t)}`)||e.line(`ii  ${t.padEnd(14)} ${s.v.padEnd(14)} ${s.d}`);return 0}return e.err(`dpkg: this lab supports: dpkg -l
`),2},async rosdep(e){let{rosdep:t}=await import("./rosdep-OBHTIETR.js");return t(e,{root:S(e),miss:s=>$[s]?!!e.sys.missing?.has(`${e.host}:${I(s)}`):null,run:s=>e.wait(R(e,s,{},e.shell.fork()))})},async pip(e){return e.argv[1]!=="install"?(e.line("Usage: pip install <package>"),1):e.argv.includes("--break-system-packages")||e.env.VIRTUAL_ENV?(e.line("This lab cannot download Python packages."),1):(e.err(`error: externally-managed-environment

\xD7 This environment is externally managed
\u2570\u2500> To install Python packages system-wide, try apt install
    python3-xyz, where xyz is the package you are trying to
    install.
`),1)},async cowsay(e){let t=e.argv.slice(1).join(" ")||(await L(e,[])).trim(),s=t.length;e.line(` ${"_".repeat(s+2)}
< ${t} >
 ${"-".repeat(s+2)}
        \\   ^__^
         \\  (oo)\\_______
            (__)\\       )\\/\\
                ||----w |
                ||     ||`)},async ip(e){let t=e.argv[1]||"a",s=k[e.host]||"192.168.1.99";return/^r/.test(t)?(e.line(`default via 192.168.1.1 dev wlan0 proto dhcp src ${s} metric 600
192.168.1.0/24 dev wlan0 proto kernel scope link src ${s} metric 600`),0):(e.line(`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 state UNKNOWN
    inet 127.0.0.1/8 scope host lo
2: wlan0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 state UP
    link/ether 9c:b6:d0:1e:4${e.host==="robot"?2:1}:a7 brd ff:ff:ff:ff:ff:ff
    inet ${s}/24 brd 192.168.1.255 scope global dynamic wlan0`),0)},async ping(e){let[t,s]=v(e.argv,"cWi");if(!s[0])return e.err(`ping: usage error: Destination address required
`),1;let r=j(e,s[0]),n=s[0]==="192.168.1.1";if(!r&&!n&&!/^192\.168\.1\.\d+$/.test(s[0]))return e.err(`ping: ${s[0]}: Name or service not known
`),2;let i=n?s[0]:k[r]||s[0],o=n||r&&H(e,r),a=0,u=0,l=()=>e.line(`
--- ${s[0]} ping statistics ---
${a} packets transmitted, ${u} received, ${a?Math.round((a-u)/a*100):0}% packet loss`);e.line(`PING ${s[0]} (${i}) 56(84) bytes of data.`),e.onSignal=()=>(l(),!1);for(let c=1;c<=Number(t.c||1e9);c++)await e.sleep(c===1?20:1e3),a++,o&&(n||H(e,r))?(u++,e.line(`64 bytes from ${i}: icmp_seq=${c} ttl=64 time=${(2+e.sys.graph.rand()*3).toFixed(1)} ms`)):e.line(`From ${k[e.host]} icmp_seq=${c} Destination Host Unreachable`);return l(),u?0:1},async ss(e){e.line(`Netid State  Local Address:Port  Peer Address:Port Process
tcp   LISTEN 0.0.0.0:22          0.0.0.0:*`);for(let t of e.sys.graph.nodes)if(t.net.host===e.host&&t.net.rmw==="dds"){e.line(`udp   UNCONN 0.0.0.0:${7400+250*t.net.domain}        0.0.0.0:*`);break}return 0},async curl(e){let[t,s]=v(e.argv,"oHXd"),r=(s[0]||"").replace(/^https?:\/\//,"");if(!r)return e.err(`curl: try 'curl --help' for more information
`),2;await e.sleep(200);let n=e.sys.web?.get(r)??e.sys.web?.get(r.replace(/\/$/,""));if(n===void 0)return e.err(`curl: (6) Could not resolve host: ${r.split("/")[0]}
`),6;if(t.O||t.o){let i=t.o||b(r);e.fs.write(E(e,i),n),t.s||e.err(`  % Total    % Received
100  ${n.length}  100  ${n.length}
`)}else e.out(n);return 0},async wget(e){let t=(e.argv.filter(r=>!r.startsWith("-"))[1]||"").replace(/^https?:\/\//,"");await e.sleep(200);let s=e.sys.web?.get(t);return s===void 0?(e.err(`wget: unable to resolve host address '${t.split("/")[0]}'
`),4):(e.fs.write(E(e,b(t)),s),e.err(`Saving to: '${b(t)}'

'${b(t)}' saved [${s.length}/${s.length}]
`),0)},async"ssh-keygen"(e){let t=`${e.env.HOME}/.ssh`;return e.fs.mkdir(t,{parents:!0}),e.tty&&!e.stdin&&!e.argv.includes("-N")&&(e.out(`Generating public/private ed25519 key pair.
Enter file in which to save the key (${t}/id_ed25519): `),await e.wait(e.tty.readLine())),e.fs.write(`${t}/id_ed25519`,`-----BEGIN OPENSSH PRIVATE KEY-----
(kept secret by this lab)
-----END OPENSSH PRIVATE KEY-----
`),e.fs.node(`${t}/id_ed25519`).m=384,e.fs.write(`${t}/id_ed25519.pub`,`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIK1tN0deT0R0b0tLabKeyOnlyF0rPract1ce ${Y(e)}@${e.host}
`),e.line(`Your identification has been saved in ${t}/id_ed25519
Your public key has been saved in ${t}/id_ed25519.pub`),0},async"ssh-copy-id"(e){let t=j(e,e.argv.at(-1));if(!t)return w(e,`ERROR: ssh: Could not resolve hostname ${e.argv.at(-1)}: Name or service not known`);let s=`${e.env.HOME}/.ssh/id_ed25519.pub`;return e.fs.isFile(s)?(e.sys.hosts[t].fs.put("/home/kit/.ssh/authorized_keys",e.fs.read(s)),e.line(`Number of key(s) added: 1

Now try logging into the machine, with: "ssh '${e.argv.at(-1)}'"`),0):w(e,"ERROR: No identities found")},async scp(e){let[t,s]=v(e.argv,"P");if(s.length<2)return e.err(`usage: scp [-r] source ... target
`),1;let r=o=>{let a=/^(?:[\w-]+@)?([\w.-]+):(.*)$/.exec(o);if(!a)return{fs:e.fs,path:E(e,o),shown:o};let u=j(e,a[1]);if(!u||!H(e,u))return e.err(`ssh: ${u?`connect to host ${a[1]} port 22: No route to host`:`Could not resolve hostname ${a[1]}: Name or service not known`}
`),null;let l=e.sys.hosts[u].fs;return{fs:l,path:l.abs(a[2]||"~",l.home),shown:a[2]||"."}},n=r(s.pop());if(!n)return 255;let i=0;for(let o of s){let a=r(o);if(!a)return 255;let u=a.fs.node(a.path);if(!u){e.err(`scp: ${a.shown}: No such file or directory
`),i=1;continue}if(u.c&&!t.r){e.err(`scp: ${a.shown}: not a regular file
`),i=1;continue}let l=n.fs.isDir(n.path)?`${n.path}/${b(a.path)}`:n.path;if(!n.fs.isDir(K(l))){e.err(`scp: dest open "${n.shown}": No such file or directory
`),i=1;continue}try{let c=(f,g)=>{let x=a.fs.node(f);if(x.c){n.fs.isDir(g)||n.fs.mkdir(g);for(let d of x.c.keys())c(`${f}/${d}`,`${g}/${d}`)}else n.fs.write(g,a.fs.read(f),{exec:x.x}),e.line(`${b(f).padEnd(40)} 100% ${String(x.size).padStart(6)}     1.2MB/s   00:00`)};c(a.path,l)}catch(c){if(!(c instanceof de))throw c;e.err(`scp: ${n.shown}: ${c.message}
`),i=1}await e.sleep(200)}return i},async rsync(e){let[t,s]=v(e.argv.map(r=>/^-\w*[az]/.test(r)?`-r${/v/.test(r)?"v":""}`:r),"e");return e.argv=["scp",...t.r?["-r"]:[],...s.map((r,n)=>n<s.length-1?r.replace(/\/$/,""):r)],p.scp(e)},async systemctl(e){let t=e.argv.slice(1).filter(l=>!/^--?(no-pager|user|now|l|q|quiet)$/.test(l)),s=e.argv.includes("--now"),r=se(e.sys,e.host),n=t.shift()||"list-units",i=(t[0]||"").replace(/\.service$/,""),o=()=>S(e)?!1:(e.err(`Failed to ${n} ${i?`${i}.service`:""}: Interactive authentication required.
See system logs and 'systemctl status ${i}.service' for details.
`),!0);if(n==="list-units"||n==="list-unit-files"){r.scan(),e.line(n==="list-units"?"  UNIT                    LOAD   ACTIVE   SUB     DESCRIPTION":"UNIT FILE               STATE");for(let l of r.map.values())(n!=="list-units"||l.state!=="inactive")&&e.line(n==="list-units"?`${l.state==="failed"?"\u25CF":" "} ${`${l.name}.service`.padEnd(23)} loaded ${l.state.padEnd(8)} ${l.state==="active"?"running":l.state} ${l.desc}`:`${`${l.name}.service`.padEnd(23)} ${l.enabled?"enabled":"disabled"}`);return 0}if(n==="daemon-reload")return o()?1:(r.scan(!0),0);if(n==="reboot"||n==="poweroff")return p.reboot(e);if(!i)return e.err(`Too few arguments.
`),1;let a=r.get(i);if(!a)return n==="status"||n==="cat"?e.err(`Unit ${i}.service could not be found.
`):e.err(`Failed to ${n} ${i}.service: Unit ${i}.service not found.
`),n==="status"?4:5;if(e.fs.isFile(a.path)&&e.sys.hosts[e.host].fs.node(a.path).data!==a.text&&["start","restart","status","stop"].includes(n)&&e.err(`Warning: The unit file, source configuration file or drop-ins of ${i}.service changed on disk. Run 'systemctl daemon-reload' to reload units.
`),n==="status"){let l=a.state==="active",c=l?"\x1B[32m\u25CF\x1B[0m":a.state==="failed"?"\x1B[31m\xD7\x1B[0m":"\u25CB";return e.line(`${c} ${i}.service - ${a.desc}
     Loaded: loaded (${a.path}; ${a.enabled?"enabled":"disabled"}; preset: enabled)
     Active: ${a.state==="active"?"\x1B[32mactive (running)\x1B[0m":a.state==="failed"?"\x1B[31mfailed\x1B[0m (Result: exit-code)":a.state==="activating"?"activating (auto-restart) (Result: exit-code)":"inactive (dead)"}${a.since?` since ${we(a.since)}; ${Math.round((e.sys.sched.wallMs-a.since)/1e3)}s ago`:""}${l?`
   Main PID: ${a.pid} (${b((a.exec||"").split(" ")[0])})`:a.code?`
    Process: ExecStart=${a.exec} (code=exited, status=${a.code}${a.why?`/${a.why}`:""})`:""}
`),a.log.slice(-8).forEach(f=>e.line(f)),l?0:3}return n==="cat"?(e.line(`# ${a.path}`),e.out(a.text),0):n==="is-active"?(e.line(a.state),a.state==="active"?0:3):n==="is-enabled"?(e.line(a.enabled?"enabled":"disabled"),a.enabled?0:1):o()?1:n==="enable"?/WantedBy=/.test(a.text)?(a.enabled||e.err(`Created symlink '/etc/systemd/system/multi-user.target.wants/${i}.service' \u2192 '${a.path}'.
`),a.enabled=!0,s&&await r.start(a),0):(e.err(`The unit files have no installation config (WantedBy=, RequiredBy=, UpheldBy=, Also=, or Alias= settings in the [Install] section). This means they are not meant to be enabled or disabled using systemctl.
`),1):n==="disable"?(a.enabled&&e.err(`Removed '/etc/systemd/system/multi-user.target.wants/${i}.service'.
`),a.enabled=!1,s&&r.stop(a),0):n==="stop"?(r.stop(a),await e.sleep(100),0):n==="start"||n==="restart"?(n==="restart"&&(r.stop(a),await e.sleep(150)),a.tries=[],await r.start(a),await e.sleep(200),0):(e.err(`Unknown command verb '${n}'.
`),1)},async journalctl(e){let[t,s]=v(e.argv,"un"),r=se(e.sys,e.host),n=String(t.u||t.unit||s[0]||"").replace(/\.service$/,""),i=()=>n?r.get(n)?.log||[]:[...r.map.values()].flatMap(u=>u.log),o=i(),a=t.n?Number(t.n):t.f?10:0;if(a&&(o=o.slice(-a)),o.length||e.line("-- No entries --"),o.length>(e.tty?.rows||24)&&!e.piped&&!t["no-pager"]&&!t.f)return Z(e,o.join(`
`),"journal");if(o.forEach(u=>e.line(u)),t.f){let u=i().length;for(;;){await e.sleep(200);let l=i();for(;u<l.length;u++)e.line(l[u])}}return 0},async reboot(e){if(!S(e))return e.err(`Call to Reboot failed: Interactive authentication required.
`),1;if(e.host==="laptop")return e.err(`This would restart your own computer and end the lesson. Try it on the robot.
`),1;let{sys:t,host:s}=e,r=t.hosts[s],n=se(t,s);r.down=!0,r.boots=(r.boots||0)+1,e.line(`
Broadcast message from root@robot:

The system will reboot now!
`);for(let i of n.map.values())n.stop(i,!0);return t.sched.after(300,()=>{for(let i of[...t.procs.values()])i.host===s&&i.signal("SIGKILL");for(let i of[...t.ttys])i.shell.host===s&&i.stack.length&&i.drop()}),t.sched.after(6e3,()=>{r.down=!1,r.up=t.sched.now,t.emit("boot",s),n.scan(!0);for(let i of n.map.values())i.enabled&&n.start(i)}),await e.sleep(400),0},async lsusb(e){e.line("Bus 001 Device 001: ID 1d6b:0002 Linux Foundation 2.0 root hub");for(let t of e.sys.usb||[])e.line(t)},async man(e){let t=e.argv.filter(s=>!/^(\d|-.*)$/.test(s))[1];return t?J[t]?Z(e,$e(t,e.tty?.cols||80),`Manual page ${t}(1)`):(e.err(e.sys.bin[t]?.ros?`No manual entry for ${t}. ROS programs explain themselves with: ${t} --help
`:`No manual entry for ${t}
`),16):(e.err(`What manual page do you want?
For example, try 'man ls'.
`),1)},async python3(e){let t=e.argv.slice(1);if(t[0]==="--version"||t[0]==="-V")return e.line("Python 3.14.2"),0;if(t[0]==="-m"&&t[1]==="pytest")return e.sys.runPython(e,null,t.slice(2),`import pytest
await pytest._main(${JSON.stringify(t.slice(2))})
`);if(t[0]==="-m"&&t[1])return e.err(`/usr/bin/python3: No module named ${t[1]}
`),1;if(t[0]==="-c")return e.sys.runPython(e,null,t.slice(2),t[1]);if(!t.length)return e.stdin?e.sys.runPython(e,null,[],await L(e,[])):Ne(e);let s=E(e,t[0]);return e.fs.isFile(s)?e.sys.runPython(e,s,t.slice(1)):(e.err(`python3: can't open file '${s}': [Errno 2] No such file or directory
`),2)},async pytest(e){return e.argv=["python3","-m","pytest",...e.argv.slice(1)],p.python3(e)}});var te=async e=>(await import("./client-TVCMCD7J.js")).gpp(e);Object.assign(p,{"g++":te,"clang++":te,"c++":te,"apt-get":p.apt,htop:p.top,ifconfig:p.ip,pip3:p.pip,python:{apt:"python-is-python3"},sl:{apt:"sl"}});async function Ne(e){return e.line(`Python 3.14.2 on linux
Type a line and press Enter. Leave with exit() or Ctrl+D.`),e.sys.runPython(e,null,[],`import n2r_rt
await n2r_rt.repl()
`)}p.bash=p.sh=async e=>{let t=e.argv.slice(1),s={};for(;/^-[a-z]+$/.test(t[0]||"")&&t[0]!=="-c";)for(let l of t.shift().slice(1))s[l]=!0;let r,n,i=new D(e.sys,{tty:e.tty,fs:e.fs,host:e.host,user:e.fs.user,env:{...e.env}});if(i.cwd=e.cwd,i.opts=s,i.history=e.shell?.history||[],t[0]==="-c")r=t[1]||"",n=[t[2]||"bash",...t.slice(3)];else if(t.length){let l=E(e,t[0]);if(!e.fs.exists(l))return e.err(`bash: ${t[0]}: No such file or directory
`),127;if(e.fs.isDir(l))return e.err(`bash: ${t[0]}: Is a directory
`),126;r=e.fs.read(l),n=t,e.script=t[0]}else if(e.stdin)r=await L(e,[]),n=["bash"];else return i.quietExit=!0,await e.tty.login(i),0;i.args=n,i.depth=1,i.shellProc=e,e.onSignal=l=>{let c=(i.fg?.procs||[]).filter(g=>g!==e),f=i.traps?.[l.slice(3)];if(l!=="SIGKILL"&&f!==void 0)return f&&i.fork().run(f,{out:g=>e.out(g),err:g=>e.err(g)}).then(()=>{/(^|\W)exit\b/.test(f)&&e.die(0)}),!0;for(let g of c)l==="SIGKILL"?g.signal("SIGKILL"):g.signal(l);return l==="SIGKILL"?!1:c.length>0},e.defer(()=>{for(let l of i.jobs)for(let c of l.procs)c.signal("SIGTERM")});let o=t[0]==="-c"?"bash":t[0],a=l=>e.err(l.replace(/^bash: /,`${o}: `)),u=await e.wait(i.run(r,{out:l=>e.out(l),err:a,stdin:e.stdin}));if(i.traps?.EXIT&&(i.stop=!1,await e.wait(i.run(i.traps.EXIT,{out:l=>e.out(l),err:a}))),u===130)throw new q(130);return u};var $={tree:{v:"2.3.1-1",d:"displays an indented directory tree, in color",s:53550,i:122},htop:{v:"3.4.1-5build2",d:"interactive processes viewer",s:176702,i:440,main:!0,suggests:"lm-sensors lsof strace"},git:{v:"1:2.53.0-1ubuntu1",d:"fast, scalable, distributed revision control system",s:4227374,i:25264,main:!0},nano:{v:"8.7.1-1",d:"small, friendly text editor inspired by Pico",s:296444,i:884,main:!0,suggests:"hunspell"},vim:{v:"2:9.1.2141-1ubuntu4",d:"Vi IMproved - enhanced vi editor",s:2066960,i:4566,main:!0,suggests:"ctags vim-doc vim-scripts"},curl:{v:"8.18.0-1ubuntu2",d:"command line tool for transferring data with URL syntax",s:271898,i:509,main:!0},cowsay:{v:"3.03+dfsg2-8build1",d:"configurable talking cow",s:18100,i:87,all:!0,suggests:"filters cowsay-off"},"build-essential":{v:"12.12ubuntu2",d:"Informational list of build-essential packages",bin:"g++",s:5256,i:18,main:!0},"python3-colcon-common-extensions":{v:"0.3.0-100",d:"colcon with its usual extensions",bin:"colcon",all:!0},"python3-rosdep":{v:"0.27.0-1",d:"installs the system packages a ROS package needs",bin:"rosdep",all:!0},"openssh-server":{v:"1:10.2p1-2ubuntu3",d:"secure shell (SSH) server, for secure access from remote machines",bin:"sshd",s:621858,i:2827,main:!0,suggests:"molly-guard monkeysphere ssh-askpass ufw"},usbutils:{v:"1:019-1",d:"Linux USB utilities",bin:"lsusb",s:83944,i:306,main:!0,suggests:"usbutils-py"},"python3-serial":{v:"3.5-2build1",d:"pyserial - module encapsulating access for the serial port",bin:"py:serial",s:78850,i:458,all:!0,main:!0,suggests:"python3-wxgtk3.0 | python3-wxgtk"},"python3-transforms3d":{v:"0.4.2+ds-1build1",d:"code to convert between various geometric transformations",bin:"py:transforms3d",s:1359264,i:1521,all:!0},"ros-lyrical-tf-transformations":{v:"1.1.1-3resolute.20261210.182521",d:"turns quaternions into angles and back, in Python",bin:"py:tf_transformations",s:25200,i:120,also:["python3-transforms3d"]}},I=e=>$[e]?.bin||e,M=e=>e>=1e6?`${(e/1e3).toFixed(0)} kB`:e>=1e3?`${(e/1e3).toPrecision(3)} kB`:`${e} B`,Se=e=>Object.keys($).find(t=>I(t)===e)||e;function se(e,t){let s=e.hosts[t];return s.units??=new ne(e,t)}var ne=class{constructor(t,s){this.sys=t,this.host=s,this.map=new Map,this.map.set("ssh",{name:"ssh",path:"/usr/lib/systemd/system/ssh.service",desc:"OpenBSD Secure Shell server",text:`[Unit]
Description=OpenBSD Secure Shell server
[Service]
ExecStart=/usr/sbin/sshd -D
[Install]
WantedBy=multi-user.target
`,state:"active",enabled:!0,pid:731,exec:"/usr/sbin/sshd -D",log:[],tries:[],stock:!0})}scan(t){let{fs:s}=this.sys.hosts[this.host],r="/etc/systemd/system";if(s.isDir(r))for(let n of s.ls(r)){let i=/^([\w@.-]+)\.service$/.exec(n);if(!i)continue;let o=s.node(`${r}/${n}`).data,a=this.map.get(i[1]);if(!a)this.map.set(i[1],a={name:i[1],path:`${r}/${n}`,state:"inactive",enabled:!1,log:[],tries:[]});else if(!t)continue;a.text=o,a.desc=this.key(a,"Description")||`${i[1]}.service`,a.exec=this.key(a,"ExecStart")||""}}get(t){return this.scan(),this.map.get(t)}key(t,s){return new RegExp(`^${s}=(.*)$`,"m").exec(t.text)?.[1].trim()}say(t,s,r="systemd[1]"){for(let n of X(s).replace(/\n$/,"").split(`
`))t.log.push(`${we(this.sys.sched.wallMs)} ${this.host} ${r}: ${n}`);t.log.length>600&&t.log.splice(0,200)}async start(t){if(t.state==="active"||t.stock)return;let{sys:s}=this,r=(m,N,_)=>{t.code=m,t.why=N,_&&this.say(t,_,`(${b(t.exec.split(" ")[0]||t.name)})[${4e3+t.log.length}]`),this.say(t,`${t.name}.service: Main process exited, code=exited, status=${m}${N?`/${N}`:""}`),this.ended(t,m)},{fs:n}=s.hosts[this.host],i=this.key(t,"User")||"root",[o,...a]=(t.exec||"").split(/\s+/);if(t.since=s.sched.wallMs,!o){this.say(t,`${t.name}.service: Service has no ExecStart=, ExecStop=, or SuccessAction=. Refusing.`),t.state="failed";return}if(!o.startsWith("/")){this.say(t,`${t.path}: Neither a valid executable name nor an absolute path: ${o}`),t.state="failed",t.code="bad-setting";return}this.say(t,`Started ${t.name}.service - ${t.desc}.`);let u=this.key(t,"WorkingDirectory")||"/",l=s.newTty({cols:120,host:this.host,fs:i==="root"?n.as("root"):n});l.quiet=!0,s.ttys=s.ttys.filter(m=>m!==l),l.boot=null;let c=l.shell;c.user=i,c.cwd=n.isDir(u)?u:"/",c.env={HOME:i==="root"?"/root":"/home/kit",USER:i,PATH:"/usr/local/bin:/usr/bin:/bin",LANG:"en_US.UTF-8"};for(let m of t.text.matchAll(/^Environment=(.*)$/gm))for(let N of m[1].match(/"[^"]*"|\S+/g)||[]){let _=N.replace(/^"|"$/g,"");c.env[_.slice(0,_.indexOf("="))]=_.slice(_.indexOf("=")+1)}let f=n.node(o),g=c.lookup(o,c.env);if(!f&&!g){r(203,"EXEC",`${t.name}.service: Failed to execute ${o}: No such file or directory`);return}if(!g){r(203,"EXEC",`${t.name}.service: Failed to execute ${o}: Permission denied`);return}if(f&&!f.data.startsWith("#!")&&!f.data.startsWith("\x7FELF")){r(203,"EXEC",`${t.name}.service: Failed to execute ${o}: Exec format error`);return}let x=()=>`${b(o)}[${t.pid}]`,d=m=>this.say(t,m,x()),h=new fe(s,{argv:[o,...a.map(m=>m.replace(/^["']|["']$/g,""))],env:c.env,cwd:c.cwd,tty:l,fs:c.fs,host:this.host,out:d,err:d});h.shell=c,h.user=i,h.piped=!0,t.proc=h,t.pid=h.pid,t.state="active",s.emit("unit",t),he(s,g,h).then(m=>{if(t.proc===h){if(t.proc=null,t.code=m,t.stopping){this.say(t,`${t.name}.service: Deactivated successfully.
Stopped ${t.name}.service - ${t.desc}.`),t.stopping=!1,t.state="inactive",t.since=s.sched.wallMs;return}this.say(t,`${t.name}.service: ${m?`Main process exited, code=exited, status=${m}`:"Deactivated successfully."}`),this.ended(t,m)}})}ended(t,s){let{sched:r}=this.sys;t.since=r.wallMs;let n=this.key(t,"Restart")||"no",i=n==="always"||n==="on-failure"&&s;if(t.state=s?"failed":"inactive",s&&this.say(t,`${t.name}.service: Failed with result 'exit-code'.`),!i)return;t.tries=t.tries.filter(u=>r.now-u<1e4),t.tries.push(r.now);let o=parseFloat(this.key(t,"RestartSec")||"0.1")*1e3;if(t.tries.length>5){this.say(t,`${t.name}.service: Start request repeated too quickly.
Failed to start ${t.name}.service - ${t.desc}.`),t.state="failed";return}t.state="activating";let a=t.count=(t.count||0)+1;r.after(o,()=>{t.state!=="activating"||t.count!==a||(this.say(t,`${t.name}.service: Scheduled restart job, restart counter is at ${a}.`),this.start(t))})}stop(t,s){if(!t.stock){if(t.count=(t.count||0)+1,t.proc){t.stopping=!0,s||this.say(t,`Stopping ${t.name}.service - ${t.desc}...`),t.proc.signal("SIGTERM");let{proc:r}=t;this.sys.sched.after(900,()=>{r.alive&&r.signal("SIGKILL")})}else t.state="inactive";t.since=this.sys.sched.wallMs}}};F.ssh=async(e,t)=>{let s=e.argv.slice(1);for(;/^-/.test(s[0]||"");){let l=s.shift();/^-[pilo]$/.test(l)&&s.shift()}let r=s.shift();if(!r)return e.err(`usage: ssh [user@]hostname [command]
`),255;let n=r.includes("@")?r.split("@")[0]:"kit",i=j(e,r),o=r.replace(/^.*@/,"");if(!i)return e.err(`ssh: Could not resolve hostname ${o}: Name or service not known
`),255;if(i!==t.host&&!H(e,i))return await e.sleep(1500),e.err(`ssh: connect to host ${o} port 22: No route to host
`),255;if(i===t.host)return e.err(`ssh: connect to host ${o} port 22: Connection refused
`),255;await e.sleep(250);let a=`${t.env.HOME}/.ssh/known_hosts`;if(e.sys.askHosts&&!(e.fs.isFile(a)&&e.fs.read(a).includes(i))){if(e.out(`The authenticity of host '${o} (${k[i]})' can't be established.
ED25519 key fingerprint is SHA256:q7Zt0kWn3mVx1bR0b0tK3yF1ng3rPr1nt5xU2dLs8Yc.
This key is not known by any other names.
Are you sure you want to continue connecting (yes/no/[fingerprint])? `),(await e.wait(e.tty.readLine())||"").trim()!=="yes")return e.err(`Host key verification failed.
`),255;e.fs.mkdir(K(a),{parents:!0}),e.fs.write(a,`${i},${k[i]} ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIB
`,{append:!0}),e.err(`Warning: Permanently added '${o}' (ED25519) to the list of known hosts.
`)}if(n!=="kit")return e.err(`${n}@${o}: Permission denied (publickey).
`),255;let u=new D(e.sys,{tty:e.tty,fs:e.sys.hosts[i].fs,host:i});return s.length?(u.fs.isFile("/home/kit/.bashrc")&&await u.run(u.fs.read("/home/kit/.bashrc")),e.onSignal=l=>{for(let c of u.fg?.procs||[])c.signal(l);return!!u.fg?.procs.length},e.wait(u.run(s.join(" "),{out:l=>e.out(l),err:l=>e.err(l)}))):(e.line(`Welcome to Ubuntu 26.04 LTS (GNU/Linux 7.0.0-15-generic ${i==="robot"?"aarch64":"x86_64"})

This is the computer on the robot.`),await e.tty.login(u),0)};for(let e of Object.keys(J)){let t=p[e];typeof t=="function"&&(p[e]=async s=>s.argv[1]==="--help"?(s.out(pe(e)),0):t(s))}var G=e=>e.replace(/_/g,"-"),Me=(e,t,s)=>{let r=t===null?G(e):`${G(e)}==${t}`;return`#!/usr/bin/python3
# EASY-INSTALL-ENTRY-SCRIPT: '${r}','console_scripts','${s}'
import re
import sys

# for compatibility with easy_install; see #2198
__requires__ = '${r}'

try:
    from importlib.metadata import distribution
except ImportError:
    try:
        from importlib_metadata import distribution
    except ImportError:
        from pkg_resources import load_entry_point


def importlib_load_entry_point(spec, group, name):
    dist_name, _, _ = spec.partition('==')
    matches = (
        entry_point
        for entry_point in distribution(dist_name).entry_points
        if entry_point.group == group and entry_point.name == name
    )
    return next(matches).load()


globals().setdefault('load_entry_point', importlib_load_entry_point)


if __name__ == '__main__':
    sys.argv[0] = re.sub(r'(-script\\.pyw?|\\.exe)?$', '', sys.argv[0])
    sys.exit(load_entry_point('${r}', 'console_scripts', '${s}')())
`};function Ae(e,t,s,r=!1){let n=r?`${e}.egg-info`:`${e}-${t}-${B.replace("python","py")}.egg-info`;return{[`${n}/PKG-INFO`]:`Metadata-Version: 2.4
Name: ${G(e)}
Version: ${t}
`,[`${n}/entry_points.txt`]:`[console_scripts]
${s.map(([i,o])=>`${i} = ${o}
`).join("")}`,[`${n}/top_level.txt`]:`${e}
`,[`${n}/zip-safe`]:`
`}}function Je({base:e,src:t,pkg:s,version:r,entries:n,packages:i,scripts:o,link:a,put:u}){let l=`${e}/install/${s}`,c=`${e}/build/${s}`;for(let f of i)a(`${t}/${f}`,`${c}/${f}`);for(let f of["setup.py","setup.cfg","package.xml","resource"])a(`${t}/${f}`,`${c}/${f}`);for(let[f,g]of Object.entries(Ae(s,r,n,!0)))u(`${c}/${f}`,g);u(`${l}/lib/${B}/site-packages/${G(s)}.egg-link`,`${c}
.`),u(`${l}/share/${s}/hook/pythonpath_develop.sh`,`# generated from colcon_core/shell/template/hook_prepend_value.sh.em

_colcon_prepend_unique_value PYTHONPATH "${c}"
`);for(let[f]of n)u(`${l}/${o}/${f}`,Me(s,null,f),!0)}function ke(e,t,s){let r=`${t}/share/${s}/hook/pythonpath_develop.sh`;return e.isFile(r)?/PYTHONPATH "([^"]+)"/.exec(e.read(r))?.[1]:null}var Qe=(e,t,s)=>{let r=`load_entry_point('${t}', 'console_scripts', '${s}')`,n="/usr/lib/python3.14/importlib/metadata/__init__.py";return`Traceback (most recent call last):
  File "${n}", line 407, in from_name
    return next(iter(cls.discover(name=name)))
StopIteration

During handling of the above exception, another exception occurred:

Traceback (most recent call last):
  File "${e}", line 33, in <module>
    sys.exit(${r}())
             ${"~".repeat(16)}${"^".repeat(r.length-16)}
  File "${e}", line 22, in importlib_load_entry_point
    for entry_point in distribution(dist_name).entry_points
                       ~~~~~~~~~~~~^^^^^^^^^^^
  File "${n}", line 960, in distribution
    return Distribution.from_name(distribution_name)
           ~~~~~~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^
  File "${n}", line 409, in from_name
    raise PackageNotFoundError(name)
importlib.metadata.PackageNotFoundError: No package metadata was found for ${t.split("==")[0]}
`};function et(e,t,s){let r=/^# EASY-INSTALL-ENTRY-SCRIPT: '([^']+)','console_scripts','([^']+)'$/m.exec(t);if(!r)return null;let n=r[1].split("==")[0].replace(/-/g,"_"),i=new RegExp(`^${n}(-[\\w.-]+)?\\.egg-info$`);for(let o of s)if(e.isDir(o))for(let a of e.ls(o)){let u=`${o}/${a}/entry_points.txt`;if(!(!i.test(a)||!e.isFile(u)))for(let l of e.read(u).split(`
`)){let c=/^([\w.-]+)\s*=\s*([\w.]+)\s*:\s*([\w.]+)/.exec(l);if(c?.[1]===r[2])return{spec:r[1],name:r[2],module:c[2],attr:c[3]}}}return{spec:r[1],name:r[2]}}var Ee="lyrical",y=`/opt/ros/${Ee}`,B="python3.14",_e=class extends re{constructor({epoch:t}={}){super(),this.sched=new U(t),this.types=new oe,this.graph=new ae(this),this.fs=new z(this.sched),this.hosts={laptop:{fs:this.fs}},this.procs=new Map,this.ttys=[],this.bin=Object.create(null),Object.assign(this.bin,p),this.builtins=F,this.pkgs=new Map,this.missing=new Set(["laptop","robot"].flatMap(s=>[`${s}:cowsay`,`${s}:py:serial`])),this.aptOf=Se,this.web=new Map,this.net={up:!0},this.turtles=new Set,this.robot=null,this.bags=new Map,this.windows=new Set,this.completers=[],this.py=null,this.cpp=null;for(let s of["pub","change","call","reply","action","log","param"])this.graph.on(s,r=>this.emit(s,r))}addHost(t){let s=new z(this.sched);this.hosts[t]={fs:s};for(let[,r]of this.pkgs)this.writeShare(s,r);for(let r of["setup.bash","local_setup.bash"])s.put(`${y}/${r}`,`# Adds this ROS 2 installation to the environment of the current shell.
`);return s.put("/home/kit/.bashrc",`source ${y}/setup.bash
`),s.defaultStartup=s.read(s.home+"/.bashrc"),s}linked(t,s){return t===s||this.net.up&&t in this.hosts&&s in this.hosts&&!this.hosts[t].down&&!this.hosts[s].down}systemProc(t,s){return s===1||s>300&&s<2e3}zenohReady(t,s){let r=n=>[...this.procs.values()].some(i=>i.host===n&&i.label?.endsWith("rmw_zenohd"));return r(t)&&(t===s||r(s))}addPackage(t){let s={version:"1.0.0",desc:"",execs:{},launch:{},share:{},comps:{},type:"ament_cmake",...this.pkgs.get(t.name),...t};this.pkgs.set(t.name,s);for(let r of Object.values(this.hosts))this.writeShare(r.fs,s)}writeShare(t,s){let r=`${y}/share/${s.name}`;t.put(`${r}/package.xml`,De(s)),t.put(`${y}/share/ament_index/resource_index/packages/${s.name}`,"");for(let n of Object.keys(s.execs))t.put(`${y}/lib/${s.name}/${n}`,"\x7FELF",{exec:!0});for(let[n,i]of Object.entries(s.launch))t.put(`${r}/launch/${n}`,i.text||`# See ros2 launch --show-args
`);for(let[n,i]of Object.entries(s.share))t.put(`${r}/${n}`,i)}prefixes(t){return(t.AMENT_PREFIX_PATH||"").split(":").filter(Boolean)}findPackage(t,s,r=this.fs){for(let n of this.prefixes(t))if(n===y){let i=this.pkgs.get(s);if(i)return{name:s,prefix:n,native:i,share:`${y}/share/${s}`}}else if(r.exists(`${n}/share/ament_index/resource_index/packages/${s}`))return{name:s,prefix:n,native:null,share:`${n}/share/${s}`};return null}listPackages(t,s=this.fs){let r=new Set;for(let n of this.prefixes(t)){if(n===y)for(let o of this.pkgs.keys())r.add(o);let i=`${n}/share/ament_index/resource_index/packages`;if(n!==y&&s.isDir(i))for(let o of s.ls(i))r.add(o)}return[...r].sort()}executables(t,s=this.fs){if(t.native)return Object.keys(t.native.execs).sort();let r=`${t.prefix}/lib/${t.name}`;return s.isDir(r)?s.ls(r):[]}executable(t,s,r=this.fs){if(t.native)return t.native.execs[s]?o=>(o.label=`${y}/lib/${t.name}/${s}`,o.name=s,t.native.execs[s](o).catch(a=>{throw Te(a)})):null;let n=`${t.prefix}/lib/${t.name}/${s}`;if(!r.isFile(n))return null;let i=this.native?.(r.node(n),n);return i?o=>(o.label=n,o.name=s,i(o)):o=>(o.label=n,o.name=s,this.runPython(o,n,o.argv.slice(1)))}setupFile(t,s,r){if(s===`${y}/setup.bash`||s===`${y}/local_setup.bash`)return this.sourceRos(t.env),0;let n=/^(.*)\/install\/(?:local_)?setup\.(bash|sh)$/.exec(s);if(!n){let o=/^(.*\/install\/[^/]+)\/share\/([^/]+)\/(?:local_setup|package)\.bash$/.exec(s);return o?(this.addPrefix(t.env,o[1],t.fs),0):/\.(zsh|ps1|fish)$/.test(s)?(r.err(`bash: ${s}: this is not a bash script
`),1):void 0}let i=`${n[1]}/install`;s.includes("local_")||this.sourceRos(t.env);for(let o of t.fs.ls(i))t.fs.exists(`${i}/${o}/share/ament_index`)&&this.addPrefix(t.env,`${i}/${o}`,t.fs);return this.emit("sourced",{path:i,sh:t}),0}sourceRos(t){this.addPrefix(t,y),Object.assign(t,{ROS_VERSION:"2",ROS_PYTHON_VERSION:"3",ROS_DISTRO:Ee,ROS_AUTOMATIC_DISCOVERY_RANGE:t.ROS_AUTOMATIC_DISCOVERY_RANGE||"SUBNET"}),t.PATH.includes(`${y}/bin`)||(t.PATH=`${y}/bin:${t.PATH}`)}addPrefix(t,s,r=null){let n=this.prefixes(t).filter(l=>l!==s);t.AMENT_PREFIX_PATH=(s===y?[...n,s]:[s,...n]).join(":");let i=`${s}/lib/${B}/site-packages`,o=r&&ke(r,s,s.split("/").pop()),a=o?[o,i]:[i],u=(t.PYTHONPATH||"").split(":").filter(l=>l&&!a.includes(l));t.PYTHONPATH=(s===y?[...u,i]:[...a,...u]).join(":")}netOf(t){let s=t.env,r=Number(s.ROS_DOMAIN_ID||0),n=s.ROS_LOCALHOST_ONLY==="1"?"LOCALHOST":(s.ROS_AUTOMATIC_DISCOVERY_RANGE||"SUBNET").toUpperCase();return{host:t.host,domain:Number.isInteger(r)?r:0,range:n==="SYSTEM_DEFAULT"?"SUBNET":n,rmw:s.RMW_IMPLEMENTATION==="rmw_zenoh_cpp"?"zenoh":"dds",secure:s.ROS_SECURITY_ENABLE==="true"?s.ROS_SECURITY_KEYSTORE||"none":null}}runPython(t,s,r,n){return this.py?this.py.run(t,s,r,n):(t.err(`Python is not available in this session.
`),Promise.resolve(1))}newTty(t){return new me(this,t)}complete(t,s){for(let r of this.completers){let n=r(this,t,s);if(n)return n}return null}tstamp(){let t=this.sched.stamp();return`${t.sec}.${String(t.nanosec).padStart(9,"0")}`}};function De(e){return`<?xml version="1.0"?>
<?xml-model href="http://download.ros.org/schema/package_format3.xsd" schematypens="http://www.w3.org/2001/XMLSchema"?>
<package format="3">
  <name>${e.name}</name>
  <version>${e.version}</version>
  <description>${e.desc}</description>
  <maintainer email="maintainer@example.com">ROS 2 maintainers</maintainer>
  <license>Apache-2.0</license>

  <buildtool_depend>${e.type}</buildtool_depend>

  <export>
    <build_type>${e.type}</build_type>
  </export>
</package>
`}function Le(e){let t={args:[],remaps:[],params:[],files:[],level:null,enclave:null},s=!1;for(let r=0;r<e.length;r++){let n=e[r];if(n==="--ros-args"){s=!0;continue}if(n==="--"){s=!1;continue}if(!s){t.args.push(n);continue}let i=()=>{let o=e[++r];if(o===void 0)throw A(`Couldn't parse trailing ${n} flag. ${n==="-p"||n==="--param"?"No parameter override rule found.":n==="-r"||n==="--remap"?"No remap rule found.":"No value found."}`,"./src/rcl/arguments.c:356");return o};if(n==="-r"||n==="--remap")t.remaps.push(Fe(i()));else if(n==="-p"||n==="--param")t.params.push(Ue(i()));else if(n==="--params-file")t.files.push(i());else if(n==="--log-level"){let o=i();t.level=o.includes(":=")?o.split(":=")[1].toLowerCase():o.toLowerCase()}else if(n==="-e"||n==="--enclave")t.enclave=i();else if(!n.startsWith("--"))throw T(`[ERROR] [rcl]: Failed to parse global arguments

unknown ROS argument: '${n}'`)}return t}var T=(e,t=1)=>Object.assign(new Error(e),{friendly:!0,code:t}),gt=e=>`[INFO] [${e.sys.tstamp()}] [rclcpp]: signal_handler(signum=2)
`,$t=e=>[...e.nodes].some(t=>t.lang!=="py"&&!t.name.startsWith("_ros2cli")),Re=()=>`${(Date.now()/1e3).toFixed(9)}`,A=(e,t)=>T(`[ERROR] [${Re()}] [rcl]: Failed to parse global arguments
terminate called after throwing an instance of 'rclcpp::exceptions::RCLInvalidROSArgsError'
  what():  failed to initialize rcl: ${e}, at ${t}
[ros2run]: Aborted`,250);function Fe(e){let t=e.indexOf(":=");if(t<0)throw T(`[ERROR] [rcl]: Failed to parse remap rule: '${e}'. Use from:=to`);let s=e.slice(0,t),r=null,n=s.indexOf(":");return n>0&&!s.startsWith("rostopic")&&(r=s.slice(0,n),s=s.slice(n+1)),{node:r,from:s,to:e.slice(t+2)}}function Ue(e){let t=e.indexOf(":=");if(t<0)throw T(`[ERROR] [rcl]: Failed to parse parameter override rule: '${e}'. Use name:=value`);let s=e.slice(0,t),r=null,n=s.indexOf(":");n>0&&(r=s.slice(0,n),s=s.slice(n+1));let i;try{i=W(e.slice(t+2),{typed:!0})}catch{i=e.slice(t+2)}return{node:r,name:s,value:V(i)}}function Ce(e,t="file"){let s;try{s=W(e,{typed:!0})}catch(a){throw A(`Couldn't parse params file: '--params-file ${t}'. Error: Error parsing a event near line ${/line (\d+)/.exec(a.message)?.[1]??1}: ${a.message}`,"./src/parse.c:1003, at ./src/rcl/arguments.c:415")}let r=[],n=a=>a&&typeof a=="object"&&!Array.isArray(a)&&!(a instanceof ie),i=(a,u,l)=>{for(let[c,f]of Object.entries(l))n(f)?i(a,`${u}${c}.`,f):r.push({node:a,name:u+c,value:V(f)})},o=(a,u)=>{if(n(u))for(let[l,c]of Object.entries(u))l==="ros__parameters"?c&&i(a.startsWith("/")?a:`/${a}`,"",c):o(a?`${a}/${l}`.replace(/\/+/g,"/"):l,c)};if(o("",s),!r.length&&s)throw A(`Couldn't parse params file: '--params-file ${t}'. Error: Cannot have a value before ros__parameters`,"./src/parse.c:795, at ./src/rcl/arguments.c:415");return r}function pt(e){let{sys:t}=e;Re=()=>t.tstamp();let s=Le(e.argv.slice(1));for(let{from:i,to:o}of s.remaps)if(/^__(node|name)$/.test(i)&&/[^A-Za-z0-9_]/.test(o))throw A(`Couldn't parse remap rule: '-r ${i}:=${o}'. Error: Expected lexeme type (1) not found, search ended at index ${i.length+2+o.search(/[^A-Za-z0-9_]/)}`,"./src/rcl/lexer_lookahead.c:238, at ./src/rcl/arguments.c:380");let r=[];for(let i of s.files){let o=e.fs.abs(i,e.cwd);if(!e.fs.isFile(o))throw A(`Couldn't parse params file: '--params-file ${i}'. Error: Error opening YAML file`,"./src/parser.c:271, at ./src/rcl/arguments.c:415");r.push(...Ce(e.fs.read(o),i))}r.push(...s.params);let n=t.netOf(e);return n.secure&&je(e,n,s),{p:e,sys:t,args:s.args,ra:s,overrides:r,net:n,node(i,o={}){try{let a=new le(t,{name:i,proc:e,remaps:s.remaps,overrides:r,net:n,logLevel:s.level||"info",...o});return e.nodes.add(a),a}catch(a){throw Te(a)}}}}function Te(e){return e instanceof ue?T(`terminate called after throwing an instance of 'rclcpp::exceptions::InvalidParameterTypeException'
  what():  ${e.message}
[ros2run]: Aborted`,250):e instanceof ce?T(`terminate called after throwing an instance of 'rclcpp::exceptions::RCLInvalidNodeNameError'
  what():  ${e.message}`,250):e}function je(e,t,s){let r=s.enclave||"/",n=`${t.secure}/enclaves${r==="/"?"":r}`;if(e.env.ROS_SECURITY_STRATEGY!=="Enforce"){e.fs.isFile(`${n}/key.pem`)||(t.secure=null);return}if(!e.fs.isFile(`${n}/key.pem`))throw T(`[ERROR] [rcl]: Error getting security directory: SECURITY ERROR: unable to find a folder matching the name '${r}' in '${t.secure}/enclaves'. (enclave override)`)}export{ve as a,He as b,Me as c,Ae as d,Je as e,Qe as f,et as g,se as h,Ee as i,y as j,B as k,_e as l,De as m,Le as n,T as o,gt as p,$t as q,Fe as r,Ue as s,Ce as t,pt as u,Te as v,je as w};
