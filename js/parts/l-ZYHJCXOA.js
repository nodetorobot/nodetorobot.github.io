import{t as x}from"./chunk-UHTO5Y5U.js";import"./chunk-XXJSKS4R.js";import"./chunk-ULX7Y6JZ.js";import"./chunk-LZYKEDW7.js";import"./chunk-LHRNNBJK.js";import"./chunk-VGFWKAGX.js";import"./chunk-CCK6TQUC.js";import"./chunk-PFR67E7G.js";var a="/home/kit",k=`max_speed: 0.5
wheel_radius: 0.036
lidar_port: /dev/ttyUSB0
`,m=(e,t,o,s=!0)=>e.write(`~/${t}`,`#!/bin/bash
${o}`,{exec:s}),h=(e,t)=>e.fs.isDir(t.replace("~",a)),u=(e,t,o)=>h(e,t)?e.fs.ls(t.replace("~",a)).filter(s=>o.test(s)):[],g=(e,t,o,s)=>e.progs({any:!0}).some(r=>r.argv[0]===t&&(!o||o.test(r.out))&&(s===void 0||r.code===s)),w=(e,t,o,s)=>e.cmds().some(r=>t.test(r.line)&&(r.progs||[]).some(l=>o.test(l.argv[0])&&s.test(l.out)));function A(){let e=7,t=()=>(e=(e*1103515245+12345)%2147483648,e/2147483648),o=n=>n[Math.floor(t()*n.length)],s=[],r=22*3600,l=()=>{let n=r%86400,b=O=>String(O).padStart(2,"0");return`${b(Math.floor(n/3600))}:${b(Math.floor(n/60)%60)}:${b(n%60)}`},f=["nav2 following path","nav2 goal reached","drive speed 0.4","lidar 360 points","camera 30 frames","battery 78 percent","slam map saved","drive speed 0.0"],$=[...Array(19).fill("camera frame dropped"),...Array(11).fill("nav2 path blocked, waiting"),...Array(5).fill("battery cell 3 is warm")],d=new Map;for(;d.size<$.length;){let n=20+Math.floor(t()*1120);d.has(n)||d.set(n,$[d.size])}for(let n=0;n<1188;n++)r+=8+Math.floor(t()*11),s.push(`${l()} ${d.has(n)?`WARN ${d.get(n)}`:`INFO ${o(f)}`}`);for(let n of["INFO drive crossing the door sill","WARN lidar USB voltage 4.4 V","WARN lidar read timeout","ERROR lidar lost /dev/ttyUSB0","ERROR safety no scan for 1.0 s","ERROR drive emergency stop","INFO nav2 goal cancelled","INFO drive speed 0.0","INFO battery 61 percent","INFO camera 30 frames","INFO battery 61 percent","INFO camera 30 frames"])r+=1,s.push(`${l()} ${n}`);return`${s.join(`
`)}
`}var v=A(),E=v.split(`
`).filter(e=>e.includes(" WARN ")).length,S=v.split(`
`).filter(e=>/ WARN camera/.test(e)).length,_="https://git.example/kit/patrol.git",i=e=>x.find(e.fs,`${a}/patrol`),p=(e,t,o)=>{let s=i(e),r=s?.resolve(t),l=r&&s.tree(r)[o];return l?s.text(l[0]):null},y=(e,t)=>e.progs({any:!0}).some(o=>o.argv[0]===`./${t}`&&o.code===0),R=e=>[...e.sys.procs.values()].find(t=>t.host==="robot"&&/patrol\.sh/.test(t.argv.join(" "))&&t.name!=="nohup"&&t.name!=="chmod"),c=e=>e.sys.hosts.robot.fs,M={l1:{terms:1,views:["tree"],sourced:!1,setup(e){e.write("~/welcome.txt",`Welcome! This folder is your home. You can do what you like in it.
Nothing here can break your real computer.
`),e.write("~/robot/config/nav2.yaml",`robot_radius: 0.18
`),e.write("~/robot/config/limits.yaml",k),e.write("~/robot/logs/monday.log",`all good
`),e.write("~/robot/logs/tuesday.log",`all good
`),e.write("~/robot/start.sh",`#!/bin/bash
echo starting
`),e.write("~/.robot_settings",`colour: yellow
`),e.write("~/a_very_long_folder_name_that_nobody_wants_to_type/well_done.txt",`Tab did the work.
`)},steps:[{check:e=>e.ran(/^pwd\b/)},{check:e=>e.ran(/^ls\b/)},{check:e=>e.ran(/^ls (.* )?-\w*l/)},{},{check:e=>e.progs().some(t=>t.argv[0]==="ls"&&(t.cwd===`${a}/robot`||t.argv.slice(1).some(o=>e.fs.abs(o,t.cwd)===`${a}/robot`)))&&e.was("~/robot")},{begin(e){e.mem.logs=!1},check:e=>(e.was("~/robot/logs")&&(e.mem.logs=!0),e.mem.logs&&e.cwds.includes(a))},{check:e=>e.progs().some(t=>t.argv[0]==="cd"&&t.code===0&&e.fs.abs(t.argv[1]||"~",t.cwd)===`${a}/robot/config`&&t.cwd!==`${a}/robot`)},{check:e=>e.progs().some(t=>t.argv[0]==="ls"&&/\.robot_settings/.test(t.out))},{check:e=>e.cwds.some(t=>t.startsWith(`${a}/a_very_long`))}]},l2:{terms:1,views:["tree"],sourced:!1,setup(e){e.write("~/nav2.yaml",`robot_radius: 0.18
inflation_radius: 0.30
`),e.write("~/note1.txt",`The robot turns left when the corridor is empty.
`);for(let t of[1,2,3,4])e.write(`~/run${t}.mcap`,"recording");e.write("~/junk_a.tmp","x"),e.write("~/junk_b.tmp","x"),e.write("~/old/copy/file.txt","x"),e.write("~/old/list.txt","x")},steps:[{check:e=>h(e,"~/bags")},{check:e=>h(e,"~/trip/photos/raw")},{check:e=>/battery: ?82/.test(e.file("~/status.txt")||"")&&e.ran(/^(cat|less|head|tail|more) .*status\.txt/,{any:!0})},{check:e=>/battery: ?82[\s\S]*wheels: ?ok/.test(e.file("~/status.txt")||"")},{},{check:e=>e.file("~/nav2.yaml")!==null&&e.file("~/nav2.yaml")===e.file("~/nav2.yaml.bak")},{check:e=>e.file("~/trip/findings.txt")!==null&&e.file("~/note1.txt")===null&&e.file("~/findings.txt")===null},{check:e=>u(e,"~/bags",/\.mcap$/).length===4&&!u(e,"~",/\.mcap$/).length},{check:e=>!u(e,"~",/^junk/).length&&!h(e,"~/old")&&e.file("~/status.txt")!==null&&h(e,"~/bags")}]},l3:{terms:1,views:["tree"],sourced:!1,setup(e){e.write("~/robot.log",v),e.write("~/config/drive.yaml",`wheel_radius: 0.036
ticks: 1440
`),e.write("~/config/limits/safety.yaml",`stop_distance: 0.25
max_speed: 0.4
`),e.write("~/config/camera.yaml",`width: 640
height: 480
`),e.write("~/models/kit/kit.urdf",`<robot name="kit"/>
`),e.write("~/models/arm/arm.urdf",`<robot name="arm"/>
`),e.write("~/models/readme.txt",`Robot models live here.
`)},steps:[{check:e=>e.progs({any:!0}).some(t=>/^(less|more)$/.test(t.argv[0])&&/robot\.log/.test(t.line)&&t.code===0)},{check:e=>e.progs({any:!0}).some(t=>t.argv[0]==="tail"&&t.out.trim().split(`
`).length>=5&&/61 percent/.test(t.out))},{check:e=>w(e,/robot\.log/,/^grep$/,/^\d+:.*ERROR lidar lost/m)},{},{check:e=>w(e,/robot\.log/,/^grep$/,/^[^\n]*door sill[\s\S]{0,400}timeout[\s\S]{0,200}lost[\s\S]{0,600}$/)},{check:e=>e.progs({any:!0}).some(t=>/^(wc|grep)$/.test(t.argv[0])&&t.out.trim()===String(E))},{check:e=>e.progs({any:!0}).some(t=>/^(sort|uniq)$/.test(t.argv[0])&&new RegExp(`^\\s*${S} camera$`,"m").test(t.out))},{check:e=>g(e,"find",/kit\.urdf[\s\S]*|arm\.urdf[\s\S]*kit\.urdf/)&&g(e,"find",/arm\.urdf/)},{check:e=>w(e,/max_speed/,/^grep$/,/safety\.yaml/)}]},l4:{terms:1,views:["tree","files"],sourced:!1,setup(e){e.write("~/config.yaml",k),e.write("~/start.sh",`#!/bin/bash
echo "Kit is awake"
grep max_speed config.yaml
`),e.write("/etc/robot/wifi.conf",`ssid=robots
password=never-tell-a-turtle
`),e.fs.node("/etc/robot/wifi.conf").m=384,e.sys.missing.add("laptop:tree"),e.write("~/ws/src/readme.txt",`my packages
`),e.write("~/ws/build/log.txt",`built with sudo
`),e.fs.walk(`${a}/ws`,(t,o)=>{o.o="root"})},steps:[{views:["files"],check:e=>/max_speed: *0\.8\b/.test(e.file("~/config.yaml")||"")},{views:["tree"],check:e=>g(e,"./start.sh",null,126)},{},{check:e=>!!e.fs.node(`${a}/start.sh`)?.x&&e.progs({any:!0}).some(t=>t.argv[0]==="./start.sh"&&t.code===0&&/awake/.test(t.out))},{check:e=>g(e,"sudo",/never-tell-a-turtle/)},{check:e=>!e.sys.missing.has("laptop:tree")&&e.progs().some(t=>t.argv[0]==="tree"&&t.code===0)},{check:e=>{let t=h(e,"~/ws/src");return e.fs.walk(`${a}/ws`,(o,s)=>{s.o!=="kit"&&(t=!1)}),t}},{}]},l5:{terms:1,views:["procs"],tabs:["procs","tree"],sourced:!1,async setup(e){m(e,"blink.sh",`while true; do
  echo "lamp on"
  sleep 1
  echo "lamp off"
  sleep 1
done
`),m(e,"patrol.sh",`n=0
while true; do
  n=$((n + 1))
  echo "round $n"
  sleep 2
done
`),m(e,"indexer.sh",`# Looks for new pictures, without ever taking a break
while true; do
  :
done
`),m(e,"stuck.sh",`trap '' TERM INT
while true; do
  sleep 5
done
`),await e.background("./indexer.sh",{wait:100}),await e.background("./stuck.sh",{wait:100})},steps:[{check:e=>e.progs().some(t=>/blink\.sh/.test(t.line)&&t.code===130&&/lamp on/.test(t.out))},{check:e=>{let t=e.proc(/blink\.sh/);return!!t&&!t.held&&e.file("~/blink.log")!==null&&e.now-t.started>400&&e.s.ttys.some(o=>!o.busy)}},{check:e=>{let t=e.proc(/patrol\.sh/);return t?.held&&(e.mem.held=!0),!!e.mem.held&&!!t&&!t.held&&e.s.ttys.some(o=>!o.busy)}},{check:e=>e.progs().some(t=>/^(top|htop)$/.test(t.argv[0])&&t.code===0)},{},{acts:{killindexer:e=>{e.s.ttys[0].submit(`kill ${e.proc(/indexer\.sh/).pid}`)}},check:e=>!e.proc(/indexer\.sh/)&&e.progs().some(t=>/^(kill|pkill|killall)$/.test(t.argv[0])&&t.code===0)},{check:e=>e.progs().some(o=>/^(kill|pkill|killall)$/.test(o.argv[0])&&!/-(9|KILL|SIGKILL)/.test(o.line))&&!e.proc(/stuck\.sh/)},{}]},l6:{terms:1,views:["tree","files"],sourced:!1,keep:!0,setup(e){e.write("~/config.yaml",k),e.write("~/nav2.yaml",`robot_radius: 0.18
`),e.write("~/camera.yaml",`width: 640
`)},steps:[{check:e=>e.s.ttys.some(t=>t.shell.vars.robot==="Kit"||t.shell.env.robot==="Kit")&&e.cmds().some(t=>/\$\{?robot/.test(t.line)&&/Hello Kit/.test(t.out))},{check:e=>e.s.ttys.some(t=>t.shell.env.ROS_DOMAIN_ID==="7")&&e.progs().some(t=>/^(printenv|env)$/.test(t.argv[0])&&/\b7\b/.test(t.out))},{check:e=>e.cmds().some(t=>/\$\{?PATH|printenv PATH/.test(t.line)&&/\/usr\/bin/.test(t.out))},{},{check:e=>/^export ROBOT_NAME=/m.test(e.file("~/.bashrc")||"")&&e.s.ttys.some(t=>t.shell.env.ROBOT_NAME&&t.log.some(o=>/ROBOT_NAME/.test(o.line)&&!/bashrc/.test(o.line)&&o.out.includes(t.shell.env.ROBOT_NAME)))},{check:e=>y(e,"check.sh")&&e.progs({any:!0}).some(t=>t.argv[0]==="./check.sh"&&/laptop/.test(t.out)&&/nvme0n1p2/.test(t.out))},{check:e=>{let t=e.file("~/has.sh");if(!t||!y(e,"has.sh")||!e.progs({any:!0}).some(s=>s.argv[0]==="./has.sh"&&/is there/.test(s.out))||!e.progs({any:!0}).some(s=>s.argv[0]==="./has.sh"&&/is missing/.test(s.out)))return!1;let o=e.probe(`has${t}`,"touch /tmp/odd.txt; bash ~/has.sh /tmp/odd.txt; bash ~/has.sh /tmp/none.txt");return!!o&&/odd\.txt is there/.test(o)&&/none\.txt is missing/.test(o)}},{check:e=>{let t=e.file("~/backup.sh");if(!t||!y(e,"backup.sh")||!u(e,"~",/\.yaml$/).every(s=>e.file(`~/${s}.bak`)===e.file(`~/${s}`)))return!1;let o=e.probe(`bak${t}`,"mkdir -p /tmp/try; cd /tmp/try; rm -f *; echo 1 > odd.yaml; bash ~/backup.sh; cat odd.yaml.bak");return!!o&&/^1$/m.test(o)}}]},l7:{terms:1,views:["git"],tabs:["git","files","tree"],sourced:!1,setup(e){e.write("~/patrol/patrol.yaml",`speed: 0.2
rounds: 3
`),e.write("~/patrol/patrol.py",`print('driving')
`),e.write("~/patrol/README.md",`# Patrol
Drives a round every night.
`),(e.sys.remotes??=new Map).set(_,{objs:{},heads:{}})},steps:[{check:e=>/name = \S/.test(e.file("~/.gitconfig")||"")&&/email = \S/.test(e.file("~/.gitconfig")||"")},{check:e=>!!i(e)&&e.ran(/^git status/)},{check:e=>!!i(e)?.head&&Object.keys(i(e).tree(i(e).head)).length>=3},{views:["git","files"],check:e=>/speed: *0\.4\b/.test(p(e,"HEAD","patrol.yaml")||"")&&e.ran(/^git diff/)},{check:e=>e.progs({any:!0}).some(t=>/oops/.test(t.line))&&e.ran(/^git (restore|checkout)/)&&e.file("~/patrol/patrol.yaml")===p(e,"HEAD","patrol.yaml")},{check:e=>/speed: *0\.9\b/.test(p(e,"fast","patrol.yaml")||"")&&i(e).branch==="main"&&/speed: *0\.4\b/.test(e.file("~/patrol/patrol.yaml")||"")},{check:e=>/speed: *0\.9\b/.test(p(e,"main","patrol.yaml")||"")},{begin(e){e.write("~/patrol/build/patrol.bin","compiled"),e.write("~/patrol/build/deps/list.txt","x")},check:e=>{let t=i(e).tree(i(e).resolve("HEAD"));return/^\/?build\b/m.test(p(e,"HEAD",".gitignore")||"")&&!Object.keys(t).some(o=>o.startsWith("build/"))}},{check:e=>{let t=e.sys.remotes.get(_);return!!t.heads.main&&t.heads.main===i(e).resolve("main")}}]},l8:{terms:2,boss:!0,robot:!0,views:["procs","tree"],tabs:["procs","tree"],sourced:!1,async setup(e){let t=c(e),o=(r,l,f)=>t.put(`${a}/${r}`,l,f);t.disk={size:62e9,base:21e9,full:!0};let s=(r,l)=>{o(r,"\x89MCAP"),t.node(`${a}/${r}`).big=l};o("patrol.sh",`#!/bin/bash
# Drives the night patrol. The settings are in ~/patrol.conf
source ~/patrol.conf
if [ -z "$SPEED" ]; then
  echo "patrol: SPEED is not set in ~/patrol.conf. A good value is SPEED=0.3"
  exit 1
fi
if ! echo "$(date +%T) patrol started, speed $SPEED" >> ~/patrol.log; then
  echo "patrol: cannot write ~/patrol.log, giving up"
  exit 1
fi
while true; do
  sleep 2
  echo "$(date +%T) round done" >> ~/patrol.log || exit 1
done
`),o("patrol.conf",`# Settings of the night patrol
ROUTE=basement
`),o("patrol.log",`02:10:04 round done
02:14:09 round done
`),o("indexer.sh",`#!/bin/bash
# Looks for new pictures, without ever taking a break
while true; do
  :
done
`,{exec:!0}),s("bags/basement_map.mcap",38e8);for(let r=1;r<=10;r++)s(`bags/test_${String(r).padStart(2,"0")}.mcap`,41e8);await e.background("./indexer.sh",{host:"robot",wait:100})},steps:[{patience:120,checks:[{ok:e=>c(e).used<c(e).disk.size*.97},{ok:e=>c(e).used<c(e).disk.size*.97&&c(e).node(`${a}/bags/basement_map.mcap`)?.big>1e9},{ok:e=>![...e.sys.procs.values()].some(t=>t.host==="robot"&&/indexer/.test(t.argv.join(" "))&&!/^(pkill|kill|pgrep|grep)$/.test(t.argv[0]))&&e.elapsed>500},{ok:e=>{let t=R(e);return!!t&&e.now-t.started>2500&&/round done\n?$/.test(c(e).read(`${a}/patrol.log`))}},{ok:e=>{let t=R(e);return!t||e.now-t.started<2500||e.s.ttys.some(o=>o.shell.host==="robot")?(e.mem.gone=null,!1):(e.mem.gone??=e.now,e.now-e.mem.gone>2200)}}]}]}};export{S as CAM,E as WARN,M as default};
