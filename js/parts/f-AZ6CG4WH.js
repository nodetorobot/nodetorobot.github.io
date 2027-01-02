import{d as p}from"./chunk-KE3YJTP7.js";import{d,h as u}from"./chunk-LAMMVZZ4.js";import{n as y}from"./chunk-5GCHFZAS.js";import"./chunk-24X2VY24.js";import"./chunk-6XFBJHXF.js";import"./chunk-4U4OM2VP.js";import"./chunk-5TN4WCOU.js";import"./chunk-UHTO5Y5U.js";import"./chunk-XXJSKS4R.js";import"./chunk-ULX7Y6JZ.js";import"./chunk-LZYKEDW7.js";import"./chunk-LHRNNBJK.js";import"./chunk-UER6A3TT.js";import"./chunk-VGFWKAGX.js";import"./chunk-CCK6TQUC.js";import"./chunk-PFR67E7G.js";var _=e=>`~/ros2_ws/src/kit_py/kit_py/${e}`,g=`import math

import rclpy
from geometry_msgs.msg import Twist
from rclpy.node import Node
from rclpy.qos import qos_profile_sensor_data
from sensor_msgs.msg import LaserScan


class Avoid(Node):
    def __init__(self):
        super().__init__('avoid')
        self.pub = self.create_publisher(Twist, '/cmd_vel', 10)
        self.create_subscription(LaserScan, '/scan', self.on_scan, qos_profile_sensor_data)
        self.turn = 0.0

    def closest(self, msg, center, half):
        """The smallest distance within half radians around center."""
        best = math.inf
        for i, r in enumerate(msg.ranges):
            a = msg.angle_min + i * msg.angle_increment - center
            a = math.atan2(math.sin(a), math.cos(a))
            if abs(a) <= half and msg.range_min < r < best:
                best = r
        return best

    def on_scan(self, msg):
        cmd = Twist()
        # Decide what to do, then publish
        self.pub.publish(cmd)


def main():
    rclpy.init()
    rclpy.spin(Avoid())


if __name__ == '__main__':
    main()
`,v=(e,t="depot")=>e.background(`ros2 launch kit_sim world.launch.py world:=${t}`,{wait:1200}),i=async e=>{e.sys.ttys[0].submit("ros2 launch kit_sim world.launch.py"),await e.sys.sched.run(1200)},n=(e,t,a,s=.5)=>!!e.robot&&Math.hypot(e.robot.x-t,e.robot.y-a)<s,k=e=>e.node("/bt_navigator")?.state==="active"&&e.node("/amcl")?.state==="active",h=(e,t)=>{let a=e.robot,s=0,r=e.sys.sched.every(50,()=>{if(s>=t.length){r.cancel(),a.drive(0,0);return}let[o,c]=t[s];if(Math.hypot(o-a.x,c-a.y)<.25){s++;return}let l=Math.atan2(Math.sin(Math.atan2(c-a.y,o-a.x)-a.yaw),Math.cos(Math.atan2(c-a.y,o-a.x)-a.yaw));a.drive(Math.abs(l)>.5?0:.5,2*l)})},w=e=>{let a=e.pubs("/map")[0]?.kept.at(-1)?.msg;if(!a)return 0;if(e.s.kn?.[0]===a)return e.s.kn[1];let s=0;for(let o of a.data)o>=0&&s++;let r=s/(a.info.width*a.info.height*.93);return e.s.kn=[a,r],r},f=e=>{let t=p;if(e.scan&&(t=t.replace("scan_topic: scan","scan_topic: laser")),e.radius){let a=t.indexOf(`global_costmap:
`);t=t.slice(0,a)+t.slice(a).replace("robot_radius: 0.18",`robot_radius: ${e.radius}`)}return t},b=e=>{let t="~/nav2.yaml";e.write(t,e.file(t).replace(/robot_radius: 0\.5\d*/,"robot_radius: 0.18").replace("scan_topic: laser","scan_topic: scan"))},x=e=>Number(/global_costmap:[\s\S]*?robot_radius:\s*([\d.]+)/.exec((e.file("~/nav2.yaml")||"").replace(/^local_costmap:[\s\S]*?(?=^\w)/m,""))?.[1]),m={layers:{map:!0,scan:!0,path:!0},camera:{overview:!0,pitch:1.25}},E={f1:{terms:3,views:["robot"],steps:[{check:e=>!!e.robot&&!!e.node("/kit_sim")},{check:e=>e.ran(/ros2 topic list/)},{},{acts:{drive(e){h(e,[[1.6,.6],[1.8,1.8]])}},check:e=>(e.robot?.dist||0)>=2},{},{check:e=>e.ran(/ros2 param get.*use_sim_time/)}]},f2:{terms:2,py:!0,keep:!0,views:["files","robot"],open:_("avoid.py"),async setup(e){d(e,"kit_py",{files:{"avoid.py":g},entries:[["avoid","avoid"]],deps:["rclpy","geometry_msgs","sensor_msgs"]}),u(e),await v(e)},steps:[{},{check:e=>{let t=e.file(_("avoid.py"))||"";return/self\.closest\(msg/.test(t)&&/cmd\.linear\.x\s*=/.test(t)&&/cmd\.angular\.z\s*=/.test(t)}},{check:e=>{let t=e.python("/avoid"),a=e.robot;return!t||!a?(e.mem.pid=null,!1):((e.mem.pid!==t.proc.pid||a.bumps!==e.mem.bumps)&&(e.mem.pid=t.proc.pid,e.mem.bumps=a.bumps,e.mem.d=a.dist),a.dist-e.mem.d>=5)}},{}]},f3:{terms:4,views:["robot"],stage:{layers:{map:!1,scan:!0},camera:{overview:!0,pitch:1.25}},ready:i,steps:[{check:e=>!!e.node("/slam_toolbox")&&e.pubs("/map").some(t=>t.count>0)},{},{acts:{tour(e){h(e,[[1.9,1.2],[3.2,2.45],[4.8,2.45],[4.8,1],[6.5,.9],[8.5,.9],[8.5,2.8],[8.5,4.9],[6,5]])}},check:e=>w(e)>=.67&&(e.robot?.x??0)>4.3},{check:e=>!!e.file("~/depot.yaml")&&e.fs.isFile("/home/kit/depot.pgm")},{check:e=>e.ran(/^(cat|less|nano|code|head) .*depot\.yaml/,{any:!0})}]},f4:{terms:3,views:["robot"],stage:m,ready:i,steps:[{check:k},{check:e=>!!e.node("/amcl")?.localized},{check:e=>!!e.robot&&e.robot.x>4.6&&e.robot.v<.03&&e.pubs("/plan").some(t=>t.count>3)},{check:e=>e.saw(/SUCCEEDED/)&&n(e,0,0)&&e.ran(/action send_goal \/?navigate_to_pose/)},{}]},f5:{terms:3,views:["robot","log"],stage:{...m,camera:{overview:!0,pitch:1.25}},async setup(e){e.write("~/nav2.yaml",f({radius:"0.5"}))},async ready(e){await i(e),e.sys.ttys[1].submit("ros2 launch kit_navigation navigation.launch.py params_file:=$HOME/nav2.yaml"),await e.sys.sched.run(3200),await e.background('ros2 topic pub --once /initialpose geometry_msgs/msg/PoseWithCovarianceStamped "{header: {frame_id: map}, pose: {pose: {orientation: {w: 1.0}}}}"',{wait:1500})},steps:[{check:e=>e.saw(/ABORTED/)||e.ran(/send_goal/)&&e.saw(/failed to create plan/,{all:!0})},{begin(){}},{check:e=>e.ran(/ros2 param get .*global_costmap.* robot_radius/)},{check:e=>{let t=e.param("/global_costmap/global_costmap","robot_radius");return t>=.15&&t<=.3&&(e.robot?.x??0)>5.5}},{acts:{fixfile:b},check:e=>{let t=x(e);return t>=.15&&t<=.3}},{}]},f6:{terms:4,boss:!0,views:["robot","log"],stage:m,setup(e){e.write("~/nav2.yaml",f({scan:!0,radius:"0.5"}))},ready:i,steps:[{patience:260,acts:{fixfile:b},checks:[{ok:e=>!!e.node("/amcl")?.localized},...[[6.8,.9],[6.8,2.8],[6.8,4.9]].map(([e,t])=>({ok:a=>n(a,e,t)&&Math.abs(a.robot.v)<.12})),{ok:e=>(e.s.passed?.size||0)>=4&&n(e,0,0)&&Math.abs(e.robot.v)<.1}]}]}};export{E as default,y as near};
