import{g as _,h as P,i as w,j as I,k as $,l as g}from"./chunk-2QGRG2J6.js";import{o as v}from"./chunk-LGTB4WO6.js";import{d as O}from"./chunk-5FM2EHXY.js";import{g as R,i as S,o as T}from"./chunk-ULX7Y6JZ.js";import{c as M}from"./chunk-LZYKEDW7.js";import{f as N}from"./chunk-LHRNNBJK.js";var h=e=>String(e).padStart(2,"0"),z=e=>{let t=new Date(e);return`${t.getFullYear()}_${h(t.getMonth()+1)}_${h(t.getDate())}-${h(t.getHours())}_${h(t.getMinutes())}_${h(t.getSeconds())}`},C=e=>{let t=new Date(e),n=(e/1e3).toFixed(9);return`${t.toLocaleString("en-US",{month:"short"})} ${String(t.getDate()).padStart(2)} ${t.getFullYear()} ${h(t.getHours())}:${h(t.getMinutes())}:${h(t.getSeconds())}.${n.split(".")[1]} (${n})`},H=e=>e>=1048576?`${(e/1048576).toFixed(1)} MiB`:e>=1024?`${(e/1024).toFixed(1)} KiB`:`${e} B`;function B(e,t,n,s){let a=N(12,e.graph.rand),o=s.msgs[0]?.t??e.sched.wallMs,i=s.msgs.at(-1)?.t??o,c=`0_${O(n).replace(/_?\d{4}_\d\d_\d\d-\d\d_\d\d_\d\d$/,"")||"rosbag2"}_${z(s.at??o)}.mcap`,p={...s,start:o,end:i,file:c,bytes:s.bytes??s.msgs.reduce((r,l)=>r+(l.size||40)+31,1100)};e.bags.set(a,p),t.mkdir(n,{parents:!0,sys:!0}),t.write(`${n}/${c}`,`\x89MCAP0\r
${a}
`,{sys:!0});let d=new Map;for(let r of s.msgs)d.set(r.topic,(d.get(r.topic)||0)+1);return t.write(`${n}/metadata.yaml`,`rosbag2_bagfile_information:
  version: 9
  storage_identifier: mcap
  duration:
    nanoseconds: ${Math.round((i-o)*1e6)}
  starting_time:
    nanoseconds_since_epoch: ${Math.round(o*1e6)}
  message_count: ${s.msgs.length}
  topics_with_message_count:
${[...s.topics].map(([r,l])=>`    - topic_metadata:
        name: ${r}
        type: ${l.type}
        serialization_format: cdr
      message_count: ${d.get(r)||0}
`).join("")}  relative_file_paths:
    - ${c}
`,{sys:!0}),p}var K={info:"usage: ros2 bag info [-h] [-s {mcap,sqlite3}] [-t] [-v] [--sort {count,type,name}] bag_path",play:`usage: ros2 bag play [-h] [-i uri [storage_id ...]] [--read-ahead-queue-size READ_AHEAD_QUEUE_SIZE]
                     [-r RATE] [--topics topic [topic ...]] [--services service [service ...]]
                     [--actions action [action ...]] [-e REGEX] [-x EXCLUDE_REGEX]
                     [--exclude-topics topic [topic ...]] [--exclude-services service [service ...]]
                     [--exclude-actions action [action ...]]
                     [--qos-profile-overrides-path QOS_PROFILE_OVERRIDES_PATH] [-l]
                     [--remap REMAP [REMAP ...]] [--storage-config-file STORAGE_CONFIG_FILE] [--clock [Hz] |
                     --clock-topics CLOCK_TOPICS [CLOCK_TOPICS ...] | --clock-topics-all] [-d DELAY]
                     [--playback-duration PLAYBACK_DURATION] [--playback-until-sec PLAYBACK_UNTIL_SEC |
                     --playback-until-nsec PLAYBACK_UNTIL_NSEC] [--disable-keyboard-controls] [-p]
                     [--start-offset START_OFFSET] [--wait-for-all-acked TIMEOUT] [--disable-loan-message]
                     [--publish-service-requests] [--send-actions-as-client]
                     [--service-requests-source {service_introspection,client_introspection}]
                     [--message-order {received,sent}] [--log-level {debug,info,warn,error,fatal}]
                     [--progress-bar-update-rate Hz] [--progress-bar-separation-lines NUM_SEPARATION_LINES]
                     [bag_path]`};function ee(e,t){let n={};for(let s of["/home","/tmp"].flatMap(a=>e.isDir(a)?e.files(a):[])){if(!s.endsWith(".mcap"))continue;let a=t.bags.get(e.read(s).split(`
`)[1]?.trim());if(!a)continue;let o=new Map;for(let i of a.msgs)o.set(i.topic,(o.get(i.topic)||0)+1);n[s.slice(0,s.lastIndexOf("/"))]={file:O(s),bytes:a.bytes,topics:[...a.topics].map(([i,c])=>[i,c.type,o.get(i)||0]),rows:a.msgs.map(i=>[i.topic,i.ns??`${Math.round(i.t*1e3)}000`,i.msg])}}return n}function te(e,{p:t}){let{sys:n,fs:s}=t,a=n.pyBags??=new Map;if(e.call==="make"){a.set(e.uri,n.sched.wallMs),s.mkdir(e.uri,{parents:!0});return}let o={reliability:"reliable",durability:"volatile"},i={at:a.get(e.uri),topics:new Map(e.topics.map(([c,p])=>[c,{type:p,qos:o}])),msgs:e.rows.map(([c,p,d,r])=>({topic:c,ns:p,t:Number(p)/1e6,msg:d,size:r})).sort((c,p)=>c.t-p.t)};B(n,s,e.uri,i),n.emit("bag",{dir:e.uri,bag:i})}function L(e,t,n="info"){let s=e.fs.abs(t,e.cwd);if(e.fs.isDir(s)){let o=e.fs.ls(s).find(i=>i.endsWith(".mcap"));if(!o)throw v(`[ERROR] [ros2bag]: '${t}' is not a bag: no metadata.yaml or .mcap file in it`);s+=`/${o}`}if(!e.fs.isFile(s))throw v(`${K[n]}
ros2 bag ${n}: error: argument bag_path: Bag path '${t}' does not exist!`,2);let a=e.sys.bags.get(e.fs.read(s).split(`
`)[1]?.trim());if(!a)throw v(`[ERROR] [rosbag2_storage]: Could not open '${t}'. The file is not a readable bag.`);return a}g.bag={about:"Various rosbag related sub-commands",verbs:{record:{about:"Record ROS data to a bag",spec:{opt:{"-a|--all":!0,"--all-topics":!0,"-o|--output":"DIR","--topics":"+","-e|--regex":"REGEX","-x|--exclude-regex":"REGEX","-d|--max-bag-duration":"S","-b|--max-bag-size":"BYTES","-s|--storage":"ID","--use-sim-time":!0,"--qos-profile-overrides-path":"FILE"}},async run(e,t){let{sys:n}=e,s=t.a||t["all-topics"];if(t.topics??=[],!s&&!t.topics.length&&!t.e)return e.err(`[ERROR] [ros2bag]: Need to specify at least one option out of --all, --all-topics, --all-services, --services, --topics, --topic-types,--static-topics-path or --regex
`),1;let a=e.fs.abs(t.o||`rosbag2_${z(n.sched.wallMs)}`,e.cwd);if(e.fs.exists(a))return e.err(`[ERROR] [ros2bag]: Output folder '${t.o}' already exists.
`),1;let o=new S(n,{name:"rosbag2_recorder",proc:e,net:w(e)});e.nodes.add(o),o.log("info","Press SPACE for pausing/resuming"),o.log("info","Event publisher thread: Started"),o.log("info",`Starting recording to '${t.o||a.split("/").pop()}'`),o.log("warn","No input serialization format specified, using default rmw serialization format: 'cdr'."),o.log("info","Listening for topics..."),o.log("info","Recording..."),o.log("info","Topics discovery started.");let i={topics:new Map,msgs:[],at:n.sched.wallMs},c=!1,p=r=>(s||t.e&&new RegExp(t.e).test(r)||t.topics.map(_).includes(r))&&!(t.x&&new RegExp(t.x).test(r))&&!r.startsWith("/events/"),d=()=>{for(let r of n.graph.visibleTopics(o.net)){if(!p(r.name)||i.topics.has(r.name))continue;let{pubs:l}=n.graph.endpoints(r.name,o.net);if(!l.length&&s&&r.name!=="/rosout"&&r.name!=="/parameter_events"&&!t.topics.length)continue;let u=l.length&&l.some(f=>f.qos.reliability==="best_effort"),b=l.length&&l.every(f=>f.qos.durability==="transient_local");i.topics.set(r.name,{type:r.types[0],qos:{reliability:u?"best_effort":"reliable",durability:b?"transient_local":"volatile"}}),o.sub(r.name,r.types[0],f=>{c||i.msgs.push({topic:r.name,t:n.sched.wallMs,msg:f,size:n.types.size(r.types[0],f)})},{reliability:u?"best_effort":"reliable",durability:b?"transient_local":"volatile",depth:100}),o.log("info",`Subscribed to topic '${r.name}'`)}};return await e.sleep(100),d(),!s&&!t.e&&t.topics.every(r=>i.topics.has(_(r)))?(o.log("info","All requested topics are subscribed. Stopping discovery..."),o.log("info","Topics discovery stopped.")):o.timer(100,d),e.tty&&(e.tty.onKey=r=>{r===" "&&(c=!c,o.log("info",c?"Pausing recording.":"Resuming recording."))}),e.defer(()=>{e.tty&&(e.tty.onKey=null),B(n,e.fs,a,i),n.emit("bag",{dir:a,bag:i})}),e.onSignal=r=>(r==="SIGKILL"||(e.line(`[INFO] [${n.tstamp()}] [rosbag2_cpp]: Writing remaining messages from cache to the bag. It may take a while`),o.log("info","Recording stopped"),o.log("info","Event publisher thread: Exited")),!1),e.forever()}},info:{about:"Print information about a bag to the screen",spec:{pos:["bag_path"],opt:{"-t|--topic-name":!0,"-v|--verbose":!0}},async run(e,t){let n=L(e,t.bag_path);if(await e.sleep(80),t.t)return[...n.topics.keys()].sort(R).forEach(o=>e.line(o)),0;let s=new Map;for(let o of n.msgs)s.set(o.topic,(s.get(o.topic)||0)+1);let a=[...n.topics].sort((o,i)=>R(o[0],i[0])).map(([o,i])=>`Topic: ${o} | Type: ${i.type} | Count: ${s.get(o)||0} | Serialization Format: cdr`);return e.line(`
Files:             ${n.file}
Bag size:          ${H(n.bytes)}
Storage id:        mcap
ROS Distro:        lyrical
Duration:          ${((n.end-n.start)/1e3).toFixed(9)}s
Start:             ${C(n.start)}
End:               ${C(n.end)}
Messages:          ${n.msgs.length}
Topic information: ${a.join(`
                   `)}
Services:          0
Service information: 
Actions:           0
Action information: 
`),0}},play:{about:"Play back ROS data from a bag",spec:{pos:["bag_path"],opt:{"-r|--rate":"RATE","-l|--loop":!0,"--topics":"TOPICS","--remap|-m":"RULE","--clock":"HZ","-d|--delay":"S","--start-offset":"S","-p|--start-paused":!0,"--disable-keyboard-controls":!0,"--exclude-topics":"TOPICS"}},async run(e,t){let{sys:n}=e,s=L(e,t.bag_path,"play"),a=Number(t.r||1),o=new S(n,{name:"rosbag2_player",proc:e,net:w(e)});e.nodes.add(o);let i=Object.fromEntries((t.remap?[t.remap]:[]).map(l=>l.split(":=").map(_))),c=new Map;for(let[l,u]of s.topics)(!t.topics||t.topics.split(/[ ,]/).map(_).includes(l))&&c.set(l,o.pub(i[l]||l,u.type,{...u.qos,depth:10}));o.log("info",`Set rate to ${a}`),o.log("info","Adding keyboard callbacks."),o.log("info","Press SPACE for Pause/Resume"),o.log("info","Press CURSOR_RIGHT for Play Next Message"),o.log("info","Press CURSOR_UP for Increase Rate 10%"),o.log("info","Press CURSOR_DOWN for Decrease Rate 10%"),e.line("Progress bar enabled at 3 Hz."),e.line("Progress bar [?]: [R]unning, [P]aused, [B]urst, [D]elayed, [S]topped"),t["start-offset"],o.log("info","Playback until timestamp: -1");let p=!!t.p,d=t.clock?o.pub("/clock","rosgraph_msgs/msg/Clock",1):null,r=s.start;d&&o.timer(1e3/(Number(t.clock)||40),()=>d.publish({clock:n.sched.stamp(r)})),e.tty&&(e.tty.onKey=l=>{l===" "&&(p=!p,o.log("info",p?"Pausing play.":"Resuming play.")),l==="\x1B[A"&&(a*=1.1,o.log("info",`Set rate to ${a.toFixed(2)}`)),l==="\x1B[B"&&(a*=.9,o.log("info",`Set rate to ${a.toFixed(2)}`))}),e.defer(()=>{e.tty&&(e.tty.onKey=null)}),await e.sleep(100+Number(t.d||0)*1e3);do{let l=s.start+Number(t["start-offset"]||0)*1e3;for(let u of s.msgs){if(u.t<l)continue;for(;p;)await e.sleep(50);let b=(u.t-l)/a;b>.05&&await e.sleep(b),l=u.t,r=u.t,c.get(u.topic)?.publish(u.msg)}}while(t.l);return await e.sleep(50),0}}}};var x=e=>e.sys.graph.visibleNodes(w(e)).filter(t=>t.transition),k=(e,t)=>{let n=I(e,t);if(!n)throw v("Node not found");if(!n.transition)throw v("Node not found");return n},U={unconfigured:1,inactive:2,active:3,finalized:4};g.lifecycle={about:"Various lifecycle related sub-commands",verbs:{nodes:{about:"Output a list of nodes with lifecycle",spec:{opt:{"-a|--all":!0,"-c|--count-nodes":!0}},async run(e,t){await e.sleep(60);let n=x(e);t.c?e.line(String(n.length)):n.forEach(s=>e.line(s.fq))}},get:{about:"Get lifecycle state for one or more nodes",spec:{pos:["node_name?"],opt:$},async run(e,t){if(await e.sleep(80),t.node_name){let n=k(e,t.node_name);e.line(`${n.state} [${U[n.state]}]`)}else x(e).forEach(n=>e.line(`${n.fq}: ${n.state} [${U[n.state]}]`))}},set:{about:"Trigger lifecycle state transition",spec:{pos:["node_name","transition"],opt:$},async run(e,t){await e.sleep(80);let n=k(e,t.node_name),s=n.available();if(!s.some(i=>i.name===t.transition||String(i.id)===t.transition))return e.err(`Unknown transition requested, available ones are:
${s.map(i=>`- ${i.name} [${i.id}]`).join(`
`)}
`),1;let a=s.find(i=>i.name===t.transition||String(i.id)===t.transition).name,o=await e.wait(new Promise(i=>n.transition(a,c=>{e.sys.sched.woke=!0,i(c)})));return e.line(o?"Transitioning successful":"Transitioning failed"),o?0:1}},list:{about:"Output a list of available transitions",spec:{pos:["node_name"],opt:{"-a|--all":!0,...$}},async run(e,t){await e.sleep(80),k(e,t.node_name).available().forEach(n=>e.line(`- ${n.name} [${n.id}]
	Start: ${n.from}
	Goal: ${n.name==="shutdown"?"shuttingdown":{configure:"configuring",activate:"activating",deactivate:"deactivating",cleanup:"cleaningup"}[n.name]}`))}}}};var A=e=>e.sys.graph.visibleNodes(w(e)).filter(t=>t.comps),F=(e,t)=>e.loadComp({pkg:t.package_name,plugin:t.plugin_name,name:t.n,ns:t["node-namespace"],intra:/use_intra_process_comms:=true/i.test(t.e||""),remaps:t.r?[{node:null,from:t.r.split(":=")[0],to:t.r.split(":=")[1]}]:[],params:t.p?[{node:null,name:t.p.split(":=")[0],value:T(M(t.p.split(":=")[1],{typed:!0}))}]:[]}),q=(e,t)=>{let n=A(e).find(s=>s.fq===_(t));if(!n)throw v(`Unable to find container node '${t}'`);return n};g.component={about:"Various component related sub-commands",verbs:{types:{about:"Output a list of components registered in the ament index",spec:{pos:["package_name?"]},async run(e,t){for(let[n,s]of e.sys.pkgs){let a=Object.keys(s.comps);!a.length||t.package_name&&t.package_name!==n||(e.line(n),a.forEach(o=>e.line(`  ${o}`)))}}},list:{about:"Output a list of running containers and components",spec:{pos:["container_node_name?"],opt:{"--containers-only":!0,...$}},async run(e,t){await e.sleep(80);for(let n of A(e))if(!(t.container_node_name&&_(t.container_node_name)!==n.fq)&&(e.line(n.fq),!t["containers-only"]))for(let[s,a]of n.comps)e.line(`  ${s}  ${a.fq}`)}},load:{about:"Load a component into a container node",spec:{pos:["container_node_name","package_name","plugin_name"],opt:{"-n|--node-name":"NAME","--node-namespace":"NS","-p|--parameter":"NAME:=VALUE","-r|--remap-rule":"FROM:=TO","-e|--extra-argument":"NAME:=VALUE","--log-level":"LEVEL","-q|--quiet":!0,...$}},async run(e,t){await e.sleep(120);let n=q(e,t.container_node_name),s=F(n,t);return s.error?(e.err(`Failed to load component: ${s.error}
`),1):(e.line(t.q?String(s.id):`Loaded component ${s.id} into '${n.fq}' container node as '${s.node.fq}'`),0)}},standalone:{about:"Run a component into its own standalone container node",spec:{pos:["package_name","plugin_name"],opt:{"-c|--container-node-name":"NAME","-n|--node-name":"NAME","--node-namespace":"NS","-p|--parameter":"NAME:=VALUE","-r|--remap-rule":"FROM:=TO","-e|--extra-argument":"NAME:=VALUE","--log-level":"LEVEL"}},async run(e,t){let n=t.c||`standalone_container_${e.pid.toString(16).padStart(12,"0")}`,s=e.sys.pkgs.get("rclcpp_components").execs.component_container;e.argv=["component_container","--ros-args","-r",`__node:=${n}`];let a=s(e);a.catch(()=>{}),await e.sleep(150);let o=A(e).find(c=>c.name===n),i=o?F(o,t):{error:"the container did not start"};return i.error?(e.err(`Failed to load component: ${i.error}, interrupting container node
`),1):a}},unload:{about:"Unload a component from a container node",spec:{pos:["container_node_name","component_uid*"],opt:{"-q|--quiet":!0,...$}},async run(e,t){await e.sleep(80);let n=q(e,t.container_node_name),s=0;for(let a of t.component_uid){let o=n.comps.get(Number(a));if(!o){e.err(`Failed to unload component ${a} from '${n.fq}' container node
    No node found with unique_id: ${a}
`),s=1;continue}o.destroy(),n.comps.delete(Number(a)),t.q||e.line(`Unloaded component ${a} from '${n.fq}' container node`)}return s}}}};var D=e=>`-----BEGIN ${e}-----
This lab does not use real cryptography.
-----END ${e}-----
`;g.security={about:"Various security related sub-commands",verbs:{create_keystore:{about:"Create keystore",spec:{pos:["ROOT"]},async run(e,t){let n=e.fs.abs(t.ROOT,e.cwd);await e.sleep(500),e.line(`creating keystore: ${t.ROOT}`);for(let s of["enclaves/governance.p7s","enclaves/governance.xml","private/ca.key.pem","private/identity_ca.key.pem","private/permissions_ca.key.pem","public/ca.cert.pem","public/identity_ca.cert.pem","public/permissions_ca.cert.pem"])e.fs.put(`${n}/${s}`,D(s.includes("key")?"PRIVATE KEY":"CERTIFICATE"),{sys:!1});return 0}},create_enclave:{about:"Create enclave",spec:{pos:["ROOT","NAME"]},async run(e,t){let n=e.fs.abs(t.ROOT,e.cwd);if(!e.fs.isDir(`${n}/enclaves`))return e.err(`'${t.ROOT}' is not a valid keystore
`),1;if(!t.NAME.startsWith("/"))return e.err(`Invalid enclave name '${t.NAME}': must start with '/'
`),1;await e.sleep(400),e.line(`creating key for enclave: '${t.NAME}'`);for(let s of["cert.pem","governance.p7s","identity_ca.cert.pem","key.pem","permissions.p7s","permissions.xml","permissions_ca.cert.pem"])e.fs.put(`${n}/enclaves${t.NAME}/${s}`,D(s==="key.pem"?"PRIVATE KEY":"CERTIFICATE"),{sys:!1});return 0}},list_enclaves:{about:"List enclaves in keystore",spec:{pos:["ROOT"]},async run(e,t){let n=`${e.fs.abs(t.ROOT,e.cwd)}/enclaves`;return e.fs.isDir(n)?(e.fs.files(n).filter(s=>s.endsWith("/key.pem")).forEach(s=>e.line(s.slice(n.length,-8)||"/")),0):(e.err(`Unable to list enclaves: '${t.ROOT}' is not a valid keystore
`),1)}},generate_policy:{about:"Generate XML policy file from ROS graph data",spec:{pos:["POLICY_FILE_PATH"]},async run(e,t){await e.sleep(200);let n=e.sys.graph.visibleNodes(w(e));return e.fs.write(e.fs.abs(t.POLICY_FILE_PATH,e.cwd),`<?xml version="1.0" encoding="UTF-8"?>
<policy version="0.2.0">
  <enclaves>
    <enclave path="/">
      <profiles>
${n.map(s=>`        <profile ns="${s.ns}" node="${s.name}">
${s.pubs.size?`          <topics publish="ALLOW">
${[...s.pubs].map(a=>`            <topic>${a.topic.slice(1)}</topic>`).join(`
`)}
          </topics>
`:""}${s.subs.size?`          <topics subscribe="ALLOW">
${[...s.subs].map(a=>`            <topic>${a.topic.slice(1)}</topic>`).join(`
`)}
          </topics>
`:""}        </profile>`).join(`
`)}
      </profiles>
    </enclave>
  </enclaves>
</policy>
`),0}}}};g.multicast={about:"Various multicast related sub-commands",verbs:{receive:{about:"Receive a single UDP multicast packet",spec:{},async run(e){return e.line("Waiting for UDP multicast datagram..."),e.sys.mcast??=new Set,await e.wait(new Promise(t=>{let n={host:e.host,r:t};e.sys.mcast.add(n),e.defer(()=>e.sys.mcast.delete(n))})),e.line("Received from 192.168.1.42:43751: 'Hello World!'"),0}},send:{about:"Send a single UDP multicast packet",spec:{opt:{"--ttl":"N"}},async run(e){e.line("Sending one UDP multicast datagram..."),await e.sleep(50);for(let t of e.sys.mcast||[])e.sys.linked(e.host,t.host)&&!e.sys.net.noMulticast&&(e.sys.sched.woke=!0,t.r());return 0}}}};g.doctor.verbs={hello:{about:"Check network connectivity between multiple hosts",spec:{opt:{"-t|--topic":"TOPIC","-ep|--emit-period":"N","-pp|--print-period":"N","--ttl":"N","-1|--once":!0}},async run(e,t){let n=_(t.t||"/canyouhearme"),s=P(e),a={},o={},i=0,c=0,p=e.host,{sys:d}=e;d.hello??=new Set;let r={host:p,hear:m=>{!d.net.noMulticast&&d.linked(m,p)&&(o[m]=(o[m]||0)+1)}};d.hello.add(r),e.defer(()=>d.hello.delete(r));let l=s.pub(n,"std_msgs/msg/String",10);s.sub(n,"std_msgs/msg/String",m=>{let y=m.data.split(" ").at(-1);y!==p&&(a[y]=(a[y]||0)+1)},10);let u=Number(t.pp||1),b=()=>{let m=y=>Object.entries(y).map(([E,G])=>`    ${`${E}:`.padEnd(16)} ${G}`).join(`
`)||"    (nobody else)";e.line(`MULTIMACHINE COMMUNICATION SUMMARY
Topic: ${n}, Published Msg Count: ${i}
Subscribed from Host: Msg Count within ${u} seconds
${m(a)}
Multicast Group/Port: 225.0.0.1/49150, Sent Msg Count: ${c}
Received from Host: Msg Count within ${u} seconds
${m(o)}
${"-".repeat(60)}`);for(let y of[a,o])for(let E of Object.keys(y))delete y[E];i=0,c=0},f=d.sched.now;for(;;){d.sched.now-f>=u*1e3&&(b(),f=d.sched.now),l.publish({data:`hello, it's me ${p}`}),i++,c++;for(let m of d.hello)m!==r&&m.host!==p&&m.hear(p);if(await e.sleep(Number(t.ep||.1)*1e3),t[1])return b(),0}}}};g.wtf.verbs=g.doctor.verbs;export{B as a,ee as b,te as c,L as d};
