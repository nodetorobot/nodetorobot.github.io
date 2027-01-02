import{d as a}from"./chunk-KE3YJTP7.js";import{a as _}from"./chunk-4QCMEV5V.js";import"./chunk-V66NOFMG.js";import{d,h as c}from"./chunk-LAMMVZZ4.js";import"./chunk-5GCHFZAS.js";import"./chunk-AJE5NRYT.js";import"./chunk-K2FXX4GN.js";import"./chunk-24X2VY24.js";import"./chunk-6XFBJHXF.js";import{h as p}from"./chunk-4U4OM2VP.js";import"./chunk-5TN4WCOU.js";import"./chunk-UHTO5Y5U.js";import"./chunk-XXJSKS4R.js";import"./chunk-ULX7Y6JZ.js";import"./chunk-LZYKEDW7.js";import"./chunk-LHRNNBJK.js";import"./chunk-UER6A3TT.js";import"./chunk-VGFWKAGX.js";import"./chunk-CCK6TQUC.js";import"./chunk-PFR67E7G.js";var h=`def limit_speed(speed, max_speed):
    """Keep a speed between -max_speed and +max_speed."""
    return min(speed, max_speed)
`,f=`import rclpy
from geometry_msgs.msg import Twist
from rclpy.node import Node

from kit_py.limits import limit_speed


class Limiter(Node):
    def __init__(self):
        super().__init__('limiter')
        self.declare_parameter('max_speed', 0.4)
        self.pub = self.create_publisher(Twist, 'cmd_vel', 10)
        self.create_subscription(Twist, 'cmd_vel_raw', self.on_cmd, 10)

    def on_cmd(self, msg):
        msg.linear.x = limit_speed(msg.linear.x, self.get_parameter('max_speed').value)
        self.pub.publish(msg)


def main():
    rclpy.init()
    rclpy.spin(Limiter())
`,y=`from kit_py.limits import limit_speed


def test_slow_speed_is_unchanged():
    assert limit_speed(0.2, 0.4) == 0.2


def test_fast_speed_is_limited():
    assert limit_speed(2.0, 0.4) == 0.4
`,k=`import pytest
import rclpy
from geometry_msgs.msg import Twist

from kit_py.limiter import Limiter


@pytest.fixture
def limiter():
    rclpy.init()
    node = Limiter()
    yield node
    node.destroy_node()
    rclpy.shutdown()


def test_fast_command_comes_out_limited(limiter):
    received = []
    limiter.create_subscription(Twist, 'cmd_vel', received.append, 10)
    sender = limiter.create_publisher(Twist, 'cmd_vel_raw', 10)

    command = Twist()
    command.linear.x = 2.0
    sender.publish(command)

    for _ in range(20):
        rclpy.spin_once(limiter, timeout_sec=0.1)
        if received:
            break
    assert received, 'the limiter did not answer'
    assert received[0].linear.x == pytest.approx(0.4)
`,g=`#!/bin/bash
# Starts everything that Kit needs.
`,v=`[Unit]
Description=Everything that Kit needs
After=network-online.target
Wants=network-online.target

[Service]
User=kit
RestartSec=2

[Install]
WantedBy=multi-user.target
`,w=`<launch>
  <!-- Tells everybody that Kit is awake. -->
  <node pkg="kit_status" exec="status" output="screen"/>
</launch>
`,x=async e=>{let{rosContext:t}=await import("./machine-UWUO6FHJ.js"),s=t(e).node("status"),o=s.pub("/kit_status","std_msgs/msg/String",10),r=e.sys.sched.now;return s.log("info","Kit is awake"),s.timer(1e3,()=>{let n=Math.round((e.sys.sched.now-r)/1e3);o.publish({data:`awake for ${n} s, battery ${96-Math.floor(n/30)} %`}),n%2===0&&s.log("info",`awake for ${n} s`)}),e.forever()},i=e=>e.sys.hosts.robot,T=(e,t)=>{let s=i(e).fs.node(t);return s?s.data:null},m=e=>p(e.sys,"robot").map.get("robot"),S=e=>/^\s*(source|\.)\s+\/opt\/ros\/lyrical\/setup\.bash/m.test(e||"")&&/^\s*(exec\s+)?ros2 launch \S*robot\.launch\.xml/m.test(e||""),R=`<launch>
  <!-- Drivers -->
  <node pkg="kit_bringup" exec="base_driver">
    <remap from="cmd_vel" to="cmd_vel_save"/>
  </node>
  <node pkg="kit_bringup" exec="lidar_driver"/>

  <!-- Every command passes the limiter first -->
  <node pkg="kit_bringup" exec="speed_limiter">
    <param from="$(env HOME)/robot/limits.yaml"/>
    <remap from="cmd_vel_raw" to="cmd_vel"/>
    <remap from="cmd_vel" to="cmd_vel_safe"/>
  </node>

  <node pkg="kit_bringup" exec="obstacle_monitor">
    <param name="reliability" value="reliable"/>
  </node>

  <!-- Where things are mounted -->
  <node pkg="tf2_ros" exec="static_transform_publisher" args="--z 0.05 --frame-id base_footprint --child-frame-id base_link"/>
  <node pkg="tf2_ros" exec="static_transform_publisher" args="--z 0.18 --yaw 3.1416 --frame-id base_footprint --child-frame-id base_scan"/>
</launch>
`,l=e=>e.sys.testResults?.kit_py||[],u=e=>l(e).filter(t=>t.outcome==="failed"||t.outcome==="error"),$=()=>{let e=a.indexOf(`global_costmap:
`);return a.slice(0,e)+a.slice(e).replace("robot_radius: 0.18","robot_radius: 0.5")},b=(e,t,s,o=.5)=>!!e.robot&&Math.hypot(e.robot.x-t,e.robot.y-s)<o&&Math.abs(e.robot.v)<.1,A={h1:{terms:1,py:!0,keep:!0,views:["files"],open:"~/ros2_ws/src/kit_py/test/test_limits.py",setup(e){d(e,"kit_py",{files:{"limits.py":h,"limiter.py":f},entries:[["limiter","limiter"]],deps:["rclpy","geometry_msgs"],tests:{"test_limits.py":y,"test_node.py":k}}),c(e)},steps:[{check:e=>l(e).length>=3&&e.ran(/colcon test-result/)},{},{check:e=>u(e).length>0&&/limit_speed\(\s*-/.test(e.file("~/ros2_ws/src/kit_py/test/test_limits.py")||"")},{check:e=>l(e).length>=4&&!u(e).length&&/limit_speed\(\s*-/.test(e.file("~/ros2_ws/src/kit_py/test/test_limits.py")||"")&&e.ran(/colcon test\b/)},{check:e=>e.ran(/pytest.*test_node/)&&e.saw(/1 passed/)},{}]},h2:{terms:3,robot:!0,views:["graph","log"],async setup(e){await e.background("ros2 run demo_nodes_cpp talker --ros-args -r __node:=neighbour_robot",{host:"robot"})},steps:[{check:e=>{let t=e.node("/talker");return!!t&&t.net.host==="robot"&&e.nodes(/listener/).some(s=>s.net.host==="laptop"&&[...s.subs].some(o=>[...o.matched].some(r=>r.node===t)&&o.count>1))}},{},{check:e=>!!e.nodes(/^\/talker$/).find(s=>s.net.host==="robot"&&s.net.domain===42)&&e.nodes(/listener/).some(s=>s.net.domain===42&&s.net.host==="laptop"&&[...s.subs].some(o=>/chatter/.test(o.topic)&&o.matched.size===1&&o.count>1))},{check:e=>e.nodes(/listener/).some(t=>t.net.range==="LOCALHOST"&&t.net.host==="laptop"&&e.now-t.born>1500&&[...t.subs].every(s=>!/chatter/.test(s.topic)||s.count===0))},{},{check:e=>e.fs.isFile("/home/kit/keys/enclaves/talker/key.pem")&&e.fs.isFile("/home/kit/keys/enclaves/listener/key.pem")},{check:e=>e.nodes(/^\/talker$/).some(t=>!!t.net.secure)}]},h3:{terms:2,robot:!0,keep:!0,tabs:["files","procs","graph","log"],views:["files","procs"],open:"~/robot/start.sh",setup(e){e.write("~/robot/start.sh",g),e.write("~/robot/robot.service",v),e.write("~/robot/robot.launch.xml",w),e.sys.addPackage({name:"kit_status",desc:"Says how Kit is doing.",execs:{status:x}}),c(e,{overlay:!1,cd:!1})},steps:[{},{check:e=>{let t=i(e).fs.node("/home/kit/robot/start.sh");return!!t&&S(t.data)&&t.x&&i(e).fs.isFile("/home/kit/robot/robot.launch.xml")}},{check:e=>{let t=e.mem;return e.progs().some(s=>s.host==="robot"&&/start\.sh$/.test(s.argv[0]))&&(t.ran=!0),t.ran&&e.progs().some(s=>s.host==="laptop"&&/topic echo/.test(s.line)&&/awake for/.test(s.out))&&(t.heard=!0),!!t.heard&&!e.node("/status")}},{begin(e){e.sys.emit("edit",{fs:e.fs,path:"/home/kit/robot/robot.service"})},check:e=>{let t=T(e,"/home/kit/robot/robot.service")||"";return/^ExecStart=\/home\/kit\/robot\/start\.sh\s*$/m.test(t)&&/^Restart=(on-failure|always)\s*$/m.test(t)}},{views:["procs","graph"],check:e=>{let t=m(e);return!!t&&t.state==="active"&&!!e.node("/status")&&e.node("/status").net.host==="robot"&&e.progs().some(s=>s.host==="robot"&&/systemctl .*status/.test(s.line))}},{check:e=>e.progs().some(t=>t.host==="robot"&&/journalctl/.test(t.line)&&/robot/.test(t.line)&&/awake for/.test(t.out)&&t.code!==null)},{begin(e){e.s.boots=i(e).boots||0},check:e=>(i(e).boots||0)>(e.s.boots||0)&&!i(e).down&&!!m(e)?.enabled&&m(e).state==="active"&&e.pubs("/kit_status").some(t=>t.node.net.host==="robot"&&t.count>1)},{}]},h4:{terms:4,boss:!0,views:["robot","log"],stage:{layers:{map:!0,scan:!0,path:!0},camera:{overview:!0,pitch:1.25}},async setup(e){let{Robot:t}=await import("./robot-FXMAAWWM.js");new t(e.sys,{world:"depot"}),e.write("~/robot/robot.launch.xml",R),e.write("~/robot/limits.yaml",`speed_limiter:
  ros__parameters:
    max_speed: 0.04
    max_turn: 1.5
`),e.write("~/robot/nav2.yaml",$()),e.g.tap("/scan",s=>{e.s.scan=s})},async ready(e){e.sys.ttys[0].submit("ros2 launch ~/robot/robot.launch.xml"),await e.sys.sched.run(900)},steps:[{patience:260,acts:{fixall(e){let t=(s,o,r)=>e.write(s,e.file(s).replace(o,r));t("~/robot/robot.launch.xml","cmd_vel_save","cmd_vel_safe"),t("~/robot/robot.launch.xml","--yaw 3.1416","--yaw 0.0"),t("~/robot/robot.launch.xml",'value="reliable"','value="best_effort"'),t("~/robot/limits.yaml","0.04","0.4"),t("~/robot/nav2.yaml","robot_radius: 0.5","robot_radius: 0.18")}},checks:[{ok:e=>{let t=e.node("/speed_limiter"),s=e.node("/base_driver");return!!t&&!!s&&[...t.pubs].some(o=>/\/Twist(Stamped)?$/.test(o.type)&&[...o.matched].some(r=>r.node===s))&&[...t.subs].some(o=>o.topic==="/cmd_vel")}},{ok:e=>{let t=e.param("/speed_limiter","max_speed");return t>=.3&&t<=.4&&/max_speed:\s*0\.[34]\d*\b/.test(e.file("~/robot/limits.yaml")||"")}},{ok:e=>_(e)<.06},{ok:e=>e.rate("/nearest")>2},{ok:e=>b(e,6.8,2.8)},{ok:e=>e.s.passed?.has(4)&&b(e,0,0)&&e.robot.bumps===0}]}]}};export{A as default};
