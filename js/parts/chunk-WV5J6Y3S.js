var a={yellow:"1 .76 .1",ivory:".94 .91 .86",red:".88 .19 .09",blue:".24 .42 .94",teal:".07 .65 .58",orange:"1 .42 .06",pink:".93 .37 .59",lime:".65 .85 .18",dark:".17 .18 .2",glow:".72 .95 1"},o=(e,s,r,t=1)=>`<geom type="${e}" ${r} rgba="${a[s]} ${t}" group="1" contype="0" conaffinity="0" mass="0"/>`,i=e=>e(1)+e(-1),n=(e,s,{actuator:r="",sensor:t="",option:m=""}={})=>`<mujoco model="${e}">
  <compiler angle="degree"/>
  <option timestep="0.002" integrator="implicitfast"${m}/>
  <default>
    <default class="body"><geom group="3"/></default>
  </default>
  <worldbody>
    <geom name="floor" type="plane" size="0 0 .05" friction="1.2 .02 .001"/>
${s}
  </worldbody>
${r&&`  <actuator>
${r}
  </actuator>
`}${t&&`  <sensor>
${t}
  </sensor>
`}</mujoco>
`,p=`    <gyro site="imu"/>
    <accelerometer site="imu"/>
    <framequat objtype="site" objname="imu"/>`,$=(e,s)=>`      <body name="wheel_${e}" pos="0 ${s} 0">
        <joint name="wheel_${e}_joint" type="hinge" axis="0 1 0" damping="0.0008" armature="0.0001"/>
        <geom class="body" type="cylinder" size=".05 .012" euler="90 0 0" mass=".051"/>
        ${o("cylinder","dark",'size=".05 .012" euler="90 0 0"')}
        ${o("cylinder","yellow",'size=".034 .0135" euler="90 0 0"')}
        ${[0,60,120].map(r=>o("box","ivory",`size=".031 .0142 .0045" euler="0 ${r} 0"`)).join(`
        `)}
        ${o("cylinder","red",'size=".011 .0155" euler="90 0 0"')}
      </body>`,b=n("wobble",`    <body name="body" pos="0 0 .05">
      <freejoint name="root"/>
      <geom name="chassis" class="body" type="box" size=".03 .06 .02" pos="0 0 .02" mass=".35"/>
      <geom name="mast" class="body" type="box" size=".018 .05 .075" pos="0 0 .115" mass=".451"/>
      <site name="imu" pos="0 0 .04"/>
      ${o("box","red",'size=".034 .064 .025" pos="0 0 .022"')}
      ${o("box","dark",'size=".036 .045 .004" pos="0 0 .052"')}
      ${o("box","yellow",'size=".027 .05 .034" pos="0 0 .09"')}
      ${o("box","ivory",'size=".003 .028 .016" pos=".026 0 .09"')}
      ${o("cylinder","dark",'size=".013 .01" pos="0 0 .132"')}
      ${o("box","ivory",'size=".034 .046 .029" pos=".002 0 .168"')}
      ${o("box","dark",'size=".004 .036 .018" pos=".034 0 .17"')}
      ${i(e=>o("sphere","glow",`size=".0085" pos=".0375 ${e*.017} .171"`))}
      ${i(e=>o("capsule","teal",`size=".003" fromto="0 ${e*.024} .196 -.004 ${e*.032} .222"`))}
      ${i(e=>o("sphere","teal",`size=".0075" pos="-.005 ${e*.0335} .227"`))}
      ${i(e=>o("sphere","dark",`size=".012" pos="0 ${e*.054} .108"`))}
      ${i(e=>o("capsule","blue",`size=".0085" fromto="0 ${e*.058} .106 .022 ${e*.066} .07"`))}
${$("left",.085)}
${$("right",-.085)}
    </body>`,{actuator:`    <motor name="left" joint="wheel_left_joint" ctrllimited="true" ctrlrange="-.5 .5"/>
    <motor name="right" joint="wheel_right_joint" ctrllimited="true" ctrlrange="-.5 .5"/>`,sensor:p}),d=[["front_left",.095,.066],["front_right",.095,-.066],["rear_left",-.095,.066],["rear_right",-.095,-.066]],y=(e,s,r)=>`      <body name="${e}_upper" pos="${s} ${r} 0">
        <joint name="${e}_hip" axis="0 1 0" range="-90 90" damping=".04" armature=".002"/>
        <geom class="body" type="capsule" fromto="0 0 0 0 0 -.09" size=".014" mass=".08"/>
        ${o("cylinder","dark",'size=".021 .011" euler="90 0 0"')}
        ${o("cylinder","yellow",'size=".01 .0125" euler="90 0 0"')}
        ${o("capsule","blue",'size=".0155" fromto="0 0 -.012 0 0 -.078"')}
        <body name="${e}_lower" pos="0 0 -.09">
          <joint name="${e}_knee" axis="0 1 0" range="0 140" damping=".03" armature=".002"/>
          <geom class="body" type="capsule" fromto="0 0 0 0 0 -.09" size=".011" mass=".04"/>
          <geom name="${e}_foot" class="body" type="sphere" pos="0 0 -.092" size=".017" mass=".02" friction="1.4 .02 .001"/>
          ${o("cylinder","dark",'size=".016 .0125" euler="90 0 0"')}
          ${o("capsule","ivory",'size=".0105" fromto="0 0 -.01 0 0 -.08"')}
          ${o("sphere","dark",'size=".017" pos="0 0 -.092"')}
        </body>
      </body>`,g=n("fourlegs",`    <body name="body" pos="0 0 .165">
      <freejoint name="root"/>
      <geom name="torso" class="body" type="box" size=".12 .05 .025" mass="1.1"/>
      <geom name="head" class="body" type="box" size=".028 .032 .024" pos=".14 0 .03" mass=".082"/>
      <site name="imu"/>
      ${o("box","yellow",'size=".118 .047 .028"')}
      ${o("box","ivory",'size=".074 .034 .008" pos="-.012 0 .031"')}
      ${o("box","dark",'size=".03 .02 .006" pos="-.03 0 .042"')}
      ${o("box","red",'size=".014 .049 .03" pos=".112 0 0"')}
      ${o("capsule","dark",'size=".014" fromto=".115 0 .02 .14 0 .045"')}
      ${o("box","ivory",'size=".034 .037 .028" pos=".163 0 .062"')}
      ${o("box","dark",'size=".004 .029 .017" pos=".196 0 .066"')}
      ${i(e=>o("sphere","glow",`size=".0078" pos=".199 ${e*.014} .068"`))}
      ${o("box","dark",'size=".012 .012 .006" pos=".199 0 .043"')}
      ${i(e=>o("capsule","teal",`size=".0075" fromto=".15 ${e*.031} .088 .14 ${e*.04} .118"`))}
      ${o("capsule","orange",'size=".006" fromto="-.118 0 .015 -.155 0 .06"')}
      ${o("sphere","orange",'size=".0105" pos="-.158 0 .064"')}
${d.map(e=>y(...e)).join(`
`)}
    </body>`,{actuator:d.flatMap(([e])=>["hip","knee"].map(s=>`    <position joint="${e}_${s}" kp="14" kv=".35" forcelimited="true" forcerange="-3.5 3.5"/>`)).join(`
`),sensor:p}),c=[["front_left",.09,.09,-1],["front_right",.09,-.09,1],["rear_left",-.09,.09,1],["rear_right",-.09,-.09,-1]],u=n("drone",`    <body name="body" pos="0 0 .045">
      <freejoint name="root"/>
      <geom name="hull" class="body" type="box" size=".055 .055 .02" mass=".34"/>
      <site name="imu"/>
      ${o("ellipsoid","ivory",'size=".07 .056 .03" pos="0 0 .006"')}
      ${o("ellipsoid","red",'size=".05 .058 .016" pos="-.012 0 .018"')}
      ${o("box","dark",'size=".006 .032 .014" pos=".06 0 .006"')}
      ${i(e=>o("sphere","glow",`size=".0075" pos=".066 ${e*.015} .008"`))}
${c.map(([e,s,r],t)=>`      <geom class="body" type="cylinder" size=".058 .008" pos="${s} ${r} .018" mass=".04"/>
      <site name="${e}" pos="${s} ${r} .022"/>
      ${o("capsule","yellow",`size=".0075" fromto="${s*.35} ${r*.35} .006 ${s} ${r} .01"`)}
      ${o("cylinder","dark",`size=".013 .012" pos="${s} ${r} .012"`)}
      ${o("cylinder",t<2?"teal":"orange",`size=".056 .0012" pos="${s} ${r} .027"`,.45)}
      ${o("sphere","dark",`size=".006" pos="${s} ${r} .029"`)}`).join(`
`)}
      ${i(e=>o("capsule","dark",`size=".0045" fromto="-.05 ${e*.05} -.032 .05 ${e*.05} -.032"`))}
      ${i(e=>o("capsule","dark",`size=".0035" fromto="0 ${e*.032} -.01 0 ${e*.05} -.032"`))}
      <geom class="body" type="box" size=".055 .055 .004" pos="0 0 -.033" mass=".02"/>
    </body>`,{actuator:c.map(([e,,,s])=>`    <motor name="${e}" site="${e}" gear="0 0 1 0 0 ${s*.04}" ctrllimited="true" ctrlrange="0 5"/>`).join(`
`),sensor:p}),f=["red","yellow","blue","teal","pink"];function z(){let e="",s=-.6;for(let r=0;r<40;r++){let t=.55+r*.007;e+=`    <body name="d${r}" pos="${(t*Math.cos(s)).toFixed(3)} ${(t*Math.sin(s)).toFixed(3)} .06" euler="0 0 ${(s*180/Math.PI).toFixed(1)}"><freejoint/><geom type="box" size=".03 .008 .06" mass=".05" rgba="${a[f[r%5]]} 1"/></body>
`,s+=.078/t}return e}var h=n("dominoes",`${z()}    <geom name="ramp" type="box" size=".13 .05 .006" pos=".341 -.4756 .06" xyaxes=".5117 .748 -.4226 -.8253 .5646 0" rgba="${a.ivory} 1"/>
    <body name="ball" pos=".301 -.534 .147"><freejoint/><geom type="sphere" size=".04" mass=".3" condim="6" friction="1 .003 .0004" rgba="${a.teal} 1"/></body>`),x=(e,s,r)=>{let t=e%2,m=a[["yellow","ivory","orange"][(e+s)%3]];return`    <body name="b${e}_${s}" pos="${t?0:r} ${t?r:0} ${(.0155+e*.0305).toFixed(4)}"><freejoint/><geom type="box" size="${t?".074 .024":".024 .074"} .015" mass=".06" rgba="${m} 1"/></body>
`},j=n("tower",`${Array.from({length:10},(e,s)=>[-.05,0,.05].map((r,t)=>x(s,t,r)).join("")).join("")}    <body name="ball" pos="-.7 .02 .05"><freejoint/><geom type="sphere" size=".05" mass=".6" condim="6" friction="1 .003 .0004" rgba="${a.red} 1"/></body>`),w={balance:{name:"Balancing robot",cmd:"/effort_controller/commands",unit:"Nm for the left and the right wheel",start:e=>{e.qpos[3]=Math.cos(.03),e.qpos[5]=Math.sin(.03)},xml:b},walker:{name:"Four legs",cmd:"/position_controller/commands",unit:"angles in rad: hip and knee of front left, front right, rear left, rear right",hold:[-.65,1.3,-.65,1.3,-.65,1.3,-.65,1.3],start:e=>{e.qpos[2]=.165;for(let s=0;s<4;s++)e.qpos[7+2*s]=-.65,e.qpos[8+2*s]=1.3},xml:g},drone:{name:"Drone",cmd:"/thrust_controller/commands",unit:"thrust in N: front left, front right, rear left, rear right",xml:u},dominoes:{name:"Dominoes",xml:h},tower:{name:"A tower to knock over",xml:j}},l=.0125,k=[[.22,-.13,"red"],[.255,-.045,"blue"],[.25,.035,"teal"],[.19,-.055,"pink"]],_=`<mujoco model="arm and cubes">
  <include file="so101.xml"/>
  <worldbody>
    <geom name="floor" type="plane" size="0 0 .05" friction="1 .005 .0001"/>
${k.map(([e,s,r],t)=>`    <body name="cube_${t}" pos="${e} ${s} ${l}" euler="0 0 ${Math.atan2(s,e).toFixed(4)}"><freejoint/><geom type="box" size="${l} ${l} ${l}" density="450" friction="1 .005 .0005" condim="4" rgba="${a[r]} 1"/></body>`).join(`
`)}
  </worldbody>
</mujoco>
`;export{w as a,l as b,k as c,_ as d};
