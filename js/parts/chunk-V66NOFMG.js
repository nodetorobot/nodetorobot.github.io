import{e as x}from"./chunk-6XFBJHXF.js";import{o as h,u as w}from"./chunk-4U4OM2VP.js";import{n as $,t as _,x as E}from"./chunk-LHRNNBJK.js";import{a as z,b as M,c as k,d as c}from"./chunk-VGFWKAGX.js";var b=(o,e=[0,0,0])=>o?o.trim().split(/\s+/).map(Number):e,j=o=>{let e=o&&c(o,"origin"),[a,i,l]=b(e?.attrs.xyz),[n,t,r]=b(e?.attrs.rpy);return{t:{x:a,y:i,z:l},q:$(n,t,r)}};function v(o){let e;try{e=M(o)}catch(t){throw t instanceof z?h(`Error parsing URDF: ${t.message}`):t}if(e.tag!=="robot")throw h("Error: Could not find the 'robot' element in the xml file");let a=new Map(k(e,"material").map(t=>[t.attrs.name,c(t,"color")?b(c(t,"color").attrs.rgba,[.7,.7,.7,1]):null])),i=new Map,l=[];for(let t of k(e,"link")){if(i.has(t.attrs.name))throw h(`Error: link '${t.attrs.name}' is not unique.`);let r=c(t,"inertial"),s=r&&c(r,"inertia")?.attrs,y=d=>k(t,d).map(f=>{let m=c(f,"geometry")?.children[0],g=c(f,"material"),u=g&&(c(g,"color")?b(c(g,"color").attrs.rgba):a.get(g.attrs.name));if(!m)throw h(`Error: ${d[0].toUpperCase()}${d.slice(1)} of link '${t.attrs.name}' has no geometry`);let p=m.attrs,R=m.tag==="box"?{type:"box",size:b(p.size)}:m.tag==="cylinder"?{type:"cylinder",r:Number(p.radius),h:Number(p.length)}:m.tag==="sphere"?{type:"sphere",r:Number(p.radius)}:m.tag==="capsule"?{type:"capsule",r:Number(p.radius),h:Number(p.length)}:{type:m.tag,file:p.filename,scale:b(p.scale,[1,1,1])};return{origin:j(f),shape:R,color:u||[.72,.72,.7,1]}});i.set(t.attrs.name,{name:t.attrs.name,visuals:y("visual"),collisions:y("collision"),inertial:r&&{origin:j(r),mass:Number(c(r,"mass")?.attrs.value),I:s&&Object.fromEntries(["ixx","ixy","ixz","iyy","iyz","izz"].map(d=>[d,Number(s[d]??0)]))}})}for(let t of k(e,"joint")){let r=t.attrs.name,s=t.attrs.type,y=c(t,"parent")?.attrs.link,d=c(t,"child")?.attrs.link;if(!["fixed","continuous","revolute","prismatic","floating","planar"].includes(s))throw h(`Error: Joint '${r}' has no known type '${s}'`);if(!i.has(y))throw h(`Error: parent link '${y}' of joint '${r}' not found. The model has the links: ${[...i.keys()].join(", ")}`);if(!i.has(d))throw h(`Error: child link '${d}' of joint '${r}' not found. The model has the links: ${[...i.keys()].join(", ")}`);let f=c(t,"limit")?.attrs;if((s==="revolute"||s==="prismatic")&&!f)throw h(`Error: Joint '${r}' is of type ${s.toUpperCase()} but it does not specify limits`);if(l.some(m=>m.child===d))throw h(`Error: link '${d}' has two parent joints. A URDF must be a tree.`);l.push({name:r,type:s,parent:y,child:d,origin:j(t),axis:b(c(t,"axis")?.attrs.xyz,[1,0,0]),lower:Number(f?.lower??-3.14),upper:Number(f?.upper??3.14),limit:f&&{...f},mimic:c(t,"mimic")?.attrs})}let n=[...i.keys()].filter(t=>!l.some(r=>r.child===t));if(!n.length)throw h("Error: No root link found. The robot xml is not a valid tree.");if(n.length>1)throw h(`Error: Failed to find root link: Two root links found: [${n[0]}] and [${n[1]}]`);return{name:e.attrs.name||"robot",links:i,joints:l,root:n[0]}}var N=o=>o.joints.filter(e=>e.type!=="fixed"&&!e.mimic);function T(o,e=0){if(o.type==="fixed"||!e)return o.origin;let[a,i,l]=o.axis,n=Math.hypot(a,i,l)||1;if(o.type==="prismatic")return _(o.origin,{t:{x:a/n*e,y:i/n*e,z:l/n*e},q:E.q});let t=Math.sin(e/2)/n;return _(o.origin,{t:{x:0,y:0,z:0},q:{x:a*t,y:i*t,z:l*t,w:Math.cos(e/2)}})}async function S(o){let{sys:e}=o,i=w(o).node("robot_state_publisher"),l=i.declare("robot_description",{t:"string",v:""});i.declare("publish_frequency",{t:"double",v:20}),i.declare("ignore_timestamp",{t:"bool",v:!1});let n=i.declare("frame_prefix",{t:"string",v:""});if(!l)throw h(`terminate called after throwing an instance of 'std::runtime_error'
  what():  robot_description parameter must not be empty
[ros2run]: Aborted`);let t=v(l);i.pub("robot_description","std_msgs/msg/String","latched").publish({data:l});let s=i.pub("/tf","tf2_msgs/msg/TFMessage","tf"),y=i.pub("/tf_static","tf2_msgs/msg/TFMessage",{durability:"transient_local",depth:1}),d=t.joints.filter(m=>m.type==="fixed");d.length&&y.publish({transforms:d.map(m=>x(e,n+m.parent,n+m.child,m.origin))}),i.log("info","Robot initialized"),i.model=t;let f=new Map;return i.sub("joint_states","sensor_msgs/msg/JointState",m=>{m.name.forEach((u,p)=>f.set(u,m.position[p]??0));let g=[];for(let u of t.joints)if(u.type!=="fixed"){let p=u.mimic?u.mimic.joint:u.name;f.has(p)&&g.push(x(e,n+u.parent,n+u.child,T(u,f.get(p)*Number(u.mimic?.multiplier??1)+Number(u.mimic?.offset??0)),m.header.stamp))}g.length&&s.publish({transforms:g})},10),o.forever()}var I=o=>async e=>{let a=w(e),i=a.node(o?"joint_state_publisher_gui":"joint_state_publisher",{lang:"py"}),l=i.pub("joint_states","sensor_msgs/msg/JointState",10),n=null;i.joints=new Map;let t=r=>{n=v(r);for(let s of N(n))i.joints.has(s.name)||i.joints.set(s.name,{pos:s.lower>0||s.upper<0?(s.lower+s.upper)/2:0,lower:s.type==="continuous"?-Math.PI:s.lower,upper:s.type==="continuous"?Math.PI:s.upper});e.sys.emit("joints",i)};return a.args[0]?t(e.fs.read(e.fs.abs(a.args[0],e.cwd))):(i.log("info","Waiting for robot_description to be published on the robot_description topic..."),i.sub("robot_description","std_msgs/msg/String",r=>t(r.data),"latched")),i.timer(100,()=>{n&&l.publish({header:{stamp:e.sys.sched.stamp(),frame_id:""},name:[...i.joints.keys()],position:[...i.joints.values()].map(r=>r.pos),velocity:[],effort:[]})}),o&&(e.sys.jointWindow=i,e.sys.windows.add("joints"),e.sys.emit("window",{kind:"joints",p:e,node:i}),e.defer(()=>{e.sys.jointWindow===i&&(e.sys.jointWindow=null),e.sys.windows.delete("joints"),e.sys.emit("windowclose",{kind:"joints"})})),e.forever()};async function C(o){let e=o.argv[1];if(!e)return o.err(`Expect URDF xml file to parse
`),1;if(!o.fs.isFile(o.fs.abs(e,o.cwd)))return o.err(`Error:   Error=XML_ERROR_EMPTY_DOCUMENT ErrorID=13 (0xd) Line number=0
         at line 103 in ./urdf_parser/src/model.cpp
ERROR: Model Parsing the xml failed
`),255;let a;try{a=v(o.fs.read(o.fs.abs(e,o.cwd)))}catch(n){let t=/^Error: (parent|child) link '(.*)' of joint '(.*)' not found/.exec(n.message);if(!t)throw n;return o.err(`Error:   Failed to build tree: ${t[1]} link [${t[2]}] of joint [${t[3]}] not found.  This is not valid according to the URDF spec. Every link you refer to from a joint needs to be explicitly defined in the robot description. To fix this problem you can either remove this joint [${t[3]}] from your urdf file, or add "<link name="${t[2]}" />" to your urdf file.
         at line 262 in ./urdf_parser/src/model.cpp
ERROR: Model Parsing the xml failed
`),255}o.line(`robot name is: ${a.name}
---------- Successfully Parsed XML ---------------`);let i=n=>a.joints.filter(t=>t.parent===n).map(t=>t.child);o.line(`root Link: ${a.root} has ${i(a.root).length} child(ren)`);let l=(n,t)=>i(n).forEach((r,s)=>{o.line(`${"    ".repeat(t)}child(${s+1}):  ${r}`),l(r,t+1)});return l(a.root,1),0}var O=`<?xml version="1.0"?>
<robot name="kit">
  <material name="yellow"><color rgba="1.0 0.76 0.10 1"/></material>
  <material name="ivory"><color rgba="0.95 0.93 0.88 1"/></material>
  <material name="dark"><color rgba="0.17 0.18 0.20 1"/></material>

  <link name="base_footprint"/>
  <joint name="base_joint" type="fixed">
    <parent link="base_footprint"/><child link="base_link"/><origin xyz="0 0 0.05"/>
  </joint>
  <link name="base_link">
    <visual><origin xyz="0 0 0.05"/><geometry><cylinder radius="0.17" length="0.09"/></geometry><material name="yellow"/></visual>
  </link>

  <joint name="wheel_left_joint" type="continuous">
    <parent link="base_link"/><child link="wheel_left_link"/><origin xyz="0 0.13 0" rpy="-1.5708 0 0"/><axis xyz="0 0 1"/>
  </joint>
  <link name="wheel_left_link">
    <visual><geometry><cylinder radius="0.05" length="0.03"/></geometry><material name="dark"/></visual>
  </link>
  <joint name="wheel_right_joint" type="continuous">
    <parent link="base_link"/><child link="wheel_right_link"/><origin xyz="0 -0.13 0" rpy="-1.5708 0 0"/><axis xyz="0 0 1"/>
  </joint>
  <link name="wheel_right_link">
    <visual><geometry><cylinder radius="0.05" length="0.03"/></geometry><material name="dark"/></visual>
  </link>

  <joint name="scan_joint" type="fixed">
    <parent link="base_link"/><child link="base_scan"/><origin xyz="0 0 0.13"/>
  </joint>
  <link name="base_scan">
    <visual><geometry><cylinder radius="0.045" length="0.05"/></geometry><material name="dark"/></visual>
  </link>
  <joint name="imu_joint" type="fixed">
    <parent link="base_link"/><child link="imu_link"/><origin xyz="0.04 0 0.02"/>
  </joint>
  <link name="imu_link"/>
  <joint name="camera_joint" type="fixed">
    <parent link="base_link"/><child link="camera_link"/><origin xyz="0.15 0 0.08"/>
  </joint>
  <link name="camera_link">
    <visual><geometry><box size="0.03 0.09 0.03"/></geometry><material name="ivory"/></visual>
  </link>
</robot>
`;export{v as a,N as b,T as c,S as d,I as e,C as f,O as g};
