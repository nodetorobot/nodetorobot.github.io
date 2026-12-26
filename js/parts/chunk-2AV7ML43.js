import{n as o}from"./chunk-5GCHFZAS.js";import{d as l,h as c}from"./chunk-ZRXTAZ7B.js";import{e as h}from"./chunk-URXVHDNQ.js";import{t as d,v as y,w as b}from"./chunk-LHRNNBJK.js";var w=async t=>{await t.background("ros2 run turtlesim turtlesim_node")},s=t=>`~/ros2_ws/src/kit_py/kit_py/${t}`,x=`import rclpy
from geometry_msgs.msg import TransformStamped
from rclpy.node import Node
from tf2_ros import TransformBroadcaster
from tf_transformations import quaternion_from_euler
from turtlesim_msgs.msg import Pose


class FramePub(Node):
    def __init__(self):
        super().__init__('frame_pub')
        self.br = TransformBroadcaster(self)
        self.create_subscription(Pose, '/turtle1/pose', self.on_pose, 10)

    def on_pose(self, msg):
        t = TransformStamped()
        # Fill in t, then send it


def main():
    rclpy.init()
    rclpy.spin(FramePub())


if __name__ == '__main__':
    main()
`,v=`import math

import rclpy
from geometry_msgs.msg import Twist
from rclpy.node import Node
from rclpy.time import Time
from tf2_ros import Buffer, TransformException, TransformListener


class Follower(Node):
    def __init__(self):
        super().__init__('follower')
        self.declare_parameter('target', 'turtle1')
        self.buffer = Buffer()
        self.listener = TransformListener(self.buffer, self)
        self.pub = self.create_publisher(Twist, '/turtle2/cmd_vel', 10)
        self.create_timer(0.1, self.step)

    def step(self):
        target = self.get_parameter('target').value
        try:
            t = None  # 1. Look up target, as seen from turtle2
        except TransformException as e:
            self.get_logger().warning(str(e), throttle_duration_sec=1.0)
            return
        cmd = Twist()
        # 2. Steer and drive towards it
        self.pub.publish(cmd)


def main():
    rclpy.init()
    rclpy.spin(Follower())


if __name__ == '__main__':
    main()
`,M=`<?xml version="1.0"?>
<robot name="mini">
  <material name="yellow"><color rgba="1.0 0.76 0.10 1"/></material>
  <material name="ivory"><color rgba="0.95 0.93 0.88 1"/></material>
  <material name="dark"><color rgba="0.17 0.18 0.20 1"/></material>

  <link name="base_link">
    <visual>
      <geometry><cylinder radius="0.15" length="0.04"/></geometry>
      <material name="dark"/>
    </visual>
  </link>

  <link name="body">
    <visual>
      <geometry><box size="0.2 0.16 0.12"/></geometry>
      <material name="yellow"/>
    </visual>
  </link>
  <joint name="body_joint" type="fixed">
    <parent link="base_link"/>
    <child link="body"/>
    <origin xyz="0 0 0.08"/>
  </joint>
</robot>
`,m=t=>t.node("/robot_state_publisher")?.model||null;function T(t){let r=t.robot,e=t.s.scan;if(!r||!e)return 1/0;let a=t.s.tf.try("base_footprint",e.header.frame_id);if(!a)return 1/0;let g=d(b(r.x,r.y,r.yaw),a.tf),f=0,n=0;return e.ranges.forEach((i,u)=>{if(!Number.isFinite(i)||u%4)return;let p=e.angle_min+u*e.angle_increment,_=y(g,{x:Math.cos(p)*i,y:Math.sin(p)*i,z:0});f+=Math.min(.5,...r.world.boxes.map(k=>h(k,_.x,_.y))),n++}),n?f/n:1/0}var j=t=>{t.g.tap("/scan",r=>{t.s.scan=r})},L={d1:{terms:2,views:["robot"],tabs:["robot","frames","graph","log"],stage:{layers:{tf:!0,scan:!0},camera:{pitch:.95,dist:3.4}},async setup(t){let{Robot:r}=await import("./robot-BVCI3LLJ.js");new r(t.sys,{world:"room"}),await t.background("ros2 run kit_bringup base_driver"),await t.background("ros2 run kit_bringup lidar_driver --ros-args -p frame_id:=laser"),await t.background("ros2 run tf2_ros static_transform_publisher --z 0.05 --frame-id base_footprint --child-frame-id base_link")},steps:[{},{check:t=>t.saw(/Invalid frame ID "laser"/)},{check:t=>{let r=t.static("laser");return r&&r.parent==="base_link"&&o(r.x,.05,.011)&&o(r.z,.13,.011)&&o(r.yaw,0,.05)}},{views:["robot","frames"],acts:{pick(t){t.s.picked="laser"}},check:t=>t.s.picked==="laser"||t.saw(/Translation: \[0\.050, 0\.000, 0\.130\]/)&&t.elapsed>6e3},{check:t=>o(Math.abs(t.static("laser")?.yaw??0),1.57,.12)},{check:t=>{let r=t.static("laser");return r&&o(r.x,.05,.011)&&o(r.yaw,0,.05)&&r.parent==="base_link"}}]},d2:{terms:2,py:!0,keep:!0,views:["files","frames"],open:s("frame_pub.py"),async setup(t){l(t,"kit_py",{files:{"frame_pub.py":x},entries:[["frame_pub","frame_pub"]],deps:["rclpy","geometry_msgs","tf2_ros","turtlesim"]}),c(t),await w(t)},steps:[{},{check:t=>{let r=t.file(s("frame_pub.py"))||"";return/sendTransform\(\s*t\s*\)/.test(r)&&/child_frame_id\s*=/.test(r)&&/rotation\.w\s*=|t\.transform\.rotation\s*=/.test(r)}},{check:t=>{let r=t.turtle(),e=t.look("world","turtle1");return!!t.python("/frame_pub")&&r&&e&&t.pubs("/tf").some(a=>a.node.lang==="py"&&a.count>5)&&o(e.x,r.x,.2)&&o(e.y,r.y,.2)}},{check:t=>{let r=t.turtle(),e=t.look("world","turtle1");return t.ran(/tf2_echo \/?world \/?turtle1/)&&r&&e&&Math.hypot(r.x-5.544,r.y-5.544)>.6&&o(e.yaw,r.theta,.3)}},{check:t=>{let r=t.static("carrot");return r&&r.parent==="turtle1"&&o(r.x,1,.01)&&!!t.look("world","carrot")}}]},d3:{terms:2,py:!0,keep:!0,views:["files","robot"],open:s("follower.py"),async setup(t){l(t,"kit_py",{files:{"follower.py":v},entries:[["follower","follower"]],deps:["rclpy","geometry_msgs","tf2_ros"]}),c(t),await w(t),await t.background(`ros2 service call /spawn turtlesim_msgs/srv/Spawn "{x: 2.0, y: 2.0, theta: 0.0, name: 'turtle2'}"`);for(let r of["turtle1","turtle2"])await t.background(`ros2 run turtle_tf2_py turtle_tf2_broadcaster --ros-args -p turtlename:=${r} -r __node:=frame_of_${r}`);await t.background("ros2 run tf2_ros static_transform_publisher --x -2.0 --frame-id turtle1 --child-frame-id carrot1")},steps:[{},{check:t=>{let r=t.file(s("follower.py"))||"";return/lookup_transform\(\s*['"]turtle2['"]\s*,/.test(r)&&/cmd\.linear\.x\s*=/.test(r)&&/cmd\.angular\.z\s*=/.test(r)}},{check:t=>{let r=t.turtle("turtle1"),e=t.turtle("turtle2");return!!t.python("/follower")&&r&&e&&Math.hypot(r.x-5.544,r.y-5.544)>.5&&Math.hypot(r.x-e.x,r.y-e.y)<.9}},{check:t=>t.saw(/extrapolation into the future/)},{check:t=>{let r=t.python("/follower");return!!r&&r.born>t.s.since&&t.pubs("/turtle2/cmd_vel").some(e=>e.node===r&&e.count>4)}},{check:t=>{let r=t.turtle("turtle2"),e=t.look("world","carrot1");return t.param("/follower","target")==="carrot1"&&r&&e&&Math.hypot(r.x-e.x,r.y-e.y)<.4}}]},d4:{terms:2,keep:!0,views:["files","robot"],open:"~/mini.urdf",stage:{layers:{tf:!0},camera:{dist:1.15,pitch:.42,yaw:.8}},setup(t){t.write("~/mini.urdf",M)},steps:[{},{check:t=>m(t)?.name==="mini"},{check:t=>{let r=m(t);return!!r&&r.joints.some(e=>e.child==="mast"&&e.parent==="body")&&!!t.static("mast")}},{check:t=>{let e=m(t)?.joints.find(a=>a.child==="head");return!!e&&e.type==="revolute"&&e.parent==="mast"}},{views:["robot"],acts:{slide(t){for(let r of t.g.nodes)r.joints?.has("head_joint")&&(r.joints.get("head_joint").pos=.8)}},check:t=>{let r=t.look("mast","head");return!!r&&Math.abs(r.yaw)>.5}}]},d5:{terms:3,boss:!0,views:["robot","frames"],stage:{layers:{tf:!1,scan:!0,map:!0},camera:{overview:!0,pitch:1.25}},async setup(t){let{Robot:r}=await import("./robot-BVCI3LLJ.js"),e=new r(t.sys,{world:"room"});e.mountYaw=!0,await t.background("ros2 run kit_bringup base_driver"),await t.background("ros2 run kit_bringup lidar_driver --ros-args -p mount_yaw:=1.5708"),await t.background('ros2 topic pub -r 10 -p 0 -n night_drive /cmd_vel geometry_msgs/msg/Twist "{angular: {z: 0.35}}"'),j(t)},async ready(t){t.sys.ttys[0].submit("ros2 run tf2_ros static_transform_publisher --z 0.18 --yaw 0.0 --frame-id base_footprint --child-frame-id base_scan"),await t.sys.sched.run(300),t.sys.ttys[1].submit("ros2 launch slam_toolbox online_async_launch.py use_sim_time:=false"),await t.sys.sched.run(2500)},steps:[{checks:[{ok:t=>{let r=t.static("base_scan"),e=r&&o(Math.atan2(Math.sin(r.yaw-1.5708),Math.cos(r.yaw-1.5708)),0,.09);return e&&(t.s.fixedAt??=t.now),e}},{ok:t=>!!t.s.fixedAt&&T(t)<.06},{ok:t=>{let r=t.node("/slam_toolbox");return!!t.s.fixedAt&&!!r&&r.born>t.s.fixedAt&&t.pubs("/map").some(e=>e.count>0)}}]}]}};export{T as a,L as b};
