import{a as i,d as l,h as c}from"./chunk-LAMMVZZ4.js";import{n as f}from"./chunk-5GCHFZAS.js";import"./chunk-4U4OM2VP.js";import"./chunk-5TN4WCOU.js";import"./chunk-UHTO5Y5U.js";import"./chunk-XXJSKS4R.js";import"./chunk-ULX7Y6JZ.js";import"./chunk-LZYKEDW7.js";import"./chunk-LHRNNBJK.js";import"./chunk-UER6A3TT.js";import"./chunk-VGFWKAGX.js";import"./chunk-CCK6TQUC.js";import"./chunk-PFR67E7G.js";var _=`def main():
    print('Hi from kit_py.')


if __name__ == '__main__':
    main()
`,u=async e=>{await e.background("ros2 run turtlesim turtlesim_node")},n=e=>`~/ros2_ws/src/kit_py/kit_py/${e}`,a=(e,t,s,r=.35)=>{let o=e.turtle();return!!o&&f(o.x,t,r)&&f(o.y,s,r)},y=(e,t,s=700)=>{let r=e.mem;return t?(r.since??=e.now,e.now-r.since>=s):(r.since=null,!1)},k=`import sys

import rclpy
from kit_interfaces.srv import DriveTo


def main():
    rclpy.init()
    node = rclpy.create_node('send_turtle')
    # 1. Create the client, and wait for the service

    # 2. Make the request. Its x and y are in sys.argv

    # 3. Send it, and let ROS work until the answer is there

    # 4. Log the message of the answer


if __name__ == '__main__':
    main()
`,b=`import rclpy
from rclpy.node import Node
from std_msgs.msg import String


class Beacon(Node):
    def __init__(self):
        super().__init__('beacon')
        # 1. Create the publisher here
        self.timer = self.create_timer(0.5, self.tick)
        self.count = 0

    def tick(self):
        msg = String()
        msg.data = f'Kit is here {self.count}'
        # 2. Publish the message here
        self.get_logger().info(msg.data)
        self.count += 1


def main():
    rclpy.init()
    node = Beacon()
    rclpy.spin(node)


if __name__ == '__main__':
    main()
`,w=`import rclpy
from rclpy.node import Node
from std_msgs.msg import Bool
from turtlesim_msgs.msg import Pose

SIZE = 11.09


class Guard(Node):
    def __init__(self):
        super().__init__('guard')
        self.pub = self.create_publisher(Bool, '/near_wall', 10)
        # 1. Subscribe to /turtle1/pose here
        self.was_near = False

    def on_pose(self, msg):
        near = False  # 2. True when the turtle is less than 1.0 from a wall
        # 3. Publish near here
        if near and not self.was_near:
            self.get_logger().warning(f'Close to a wall at {msg.x:.1f}, {msg.y:.1f}')
        self.was_near = near


def main():
    rclpy.init()
    rclpy.spin(Guard())


if __name__ == '__main__':
    main()
`,g=e=>`import math

import rclpy
from geometry_msgs.msg import Twist
from rclpy.node import Node
from turtlesim_msgs.msg import Pose


class GoTo(Node):
    def __init__(self):
        super().__init__('go_to')
        self.declare_parameter('goal_x', 9.0)
        self.declare_parameter('goal_y', 9.0)
        self.declare_parameter('kp', 1.0)
        self.pose = None
        self.create_subscription(Pose, '/turtle1/pose', self.on_pose, 10)
        self.pub = self.create_publisher(Twist, '/turtle1/cmd_vel', 10)
        self.create_timer(0.1, self.step)

    def on_pose(self, msg):
        self.pose = msg

    def step(self):
        if self.pose is None:
            return
        gx = self.get_parameter('goal_x').value
        gy = self.get_parameter('goal_y').value
        kp = self.get_parameter('kp').value
        dx = gx - self.pose.x
        dy = gy - self.pose.y

${e}
        self.pub.publish(cmd)


def main():
    rclpy.init()
    rclpy.spin(GoTo())


if __name__ == '__main__':
    main()
`,h=g(`        distance = math.hypot(dx, dy)
        e = math.atan2(dy, dx) - self.pose.theta
        error = math.atan2(math.sin(e), math.cos(e))

        cmd = Twist()
        if distance > 0.1:
            cmd.linear.x = min(3.0, kp * distance) * max(0.0, math.cos(error))
            cmd.angular.z = 4.0 * error`),v=`import math

import rclpy
from geometry_msgs.msg import Twist
from rclpy.node import Node
from turtlesim_msgs.msg import Pose

# 1. Import your service here


class Driver(Node):
    def __init__(self):
        super().__init__('driver')
        self.pose = None
        self.goal = None
        self.create_subscription(Pose, '/turtle1/pose', self.on_pose, 10)
        self.pub = self.create_publisher(Twist, '/turtle1/cmd_vel', 10)
        # 2. Offer the service here
        self.create_timer(0.1, self.step)

    # 3. Write on_drive_to(self, request, response) here

    def on_pose(self, msg):
        self.pose = msg

    def step(self):
        if self.pose is None or self.goal is None:
            return
        dx, dy = self.goal[0] - self.pose.x, self.goal[1] - self.pose.y
        distance = math.hypot(dx, dy)
        e = math.atan2(dy, dx) - self.pose.theta
        error = math.atan2(math.sin(e), math.cos(e))
        cmd = Twist()
        if distance > 0.1:
            cmd.linear.x = min(3.0, 1.5 * distance) * max(0.0, math.cos(error))
            cmd.angular.z = 4.0 * error
        else:
            self.goal = None
        self.pub.publish(cmd)


def main():
    rclpy.init()
    rclpy.spin(Driver())


if __name__ == '__main__':
    main()
`,x=`from launch import LaunchDescription
from launch_ros.actions import Node


def generate_launch_description():
    return LaunchDescription([
        Node(package='turtlesim', executable='turtlesim_node'),
        # Add your node here
    ])
`,D={c1:{terms:1,sourced:!1,py:!0,keep:!0,views:["files"],steps:[{check:e=>e.sys.ttys.some(t=>t.shell.env.ROS_DISTRO)&&e.ran(/^ros2 /)},{check:e=>/^\s*(source|\.) \/opt\/ros\/lyrical\/setup\.bash/m.test(e.file("~/.bashrc")||"")&&e.sys.ttys.length>1&&e.sys.ttys.slice(1).some(t=>t.log.some(s=>/^ros2/.test(s.line)&&s.code===0))},{check:e=>e.fs.isDir(`${i}/src`)&&e.sys.ttys.some(t=>t.shell.cwd===`${i}/src`)},{check:e=>/ament_python/.test(e.file("~/ros2_ws/src/kit_py/package.xml")||"")&&!!e.file(n("hello.py"))},{},{check:e=>e.fs.isFile(`${i}/install/kit_py/lib/kit_py/hello`)},{check:e=>e.ran(/ros2 run kit_py hello/)&&e.saw(/Hi from kit_py/)}]},c2:{terms:2,py:!0,keep:!0,views:["files","graph"],open:n("beacon.py"),setup(e){l(e,"kit_py",{linked:!1,files:{"hello.py":_,"beacon.py":b},entries:[["hello","hello"]],deps:["rclpy","std_msgs"]}),c(e)},steps:[{},{check:e=>{let t=e.file(n("beacon.py"))||"";return/^\s+self\.\w+\s*=\s*self\.create_publisher\(\s*String\s*,\s*['"]\/?beacon['"]\s*,/m.test(t)&&/^\s+self\.\w+\.publish\(\s*msg\s*\)/m.test(t)}},{check:e=>/^\s*['"]beacon\s*=\s*kit_py\.beacon:main['"]/m.test(e.file("~/ros2_ws/src/kit_py/setup.py")||"")},{check:e=>!!e.python("/beacon")&&e.pubs("/beacon").some(t=>t.node.lang==="py"&&t.count>=2)},{check:e=>e.ran(/ros2 topic hz \/?beacon/)&&e.saw(/average rate: [12]\.\d+/)},{check:e=>e.rate("/beacon")>4.4&&e.rate("/beacon")<5.6&&!!e.python("/beacon")},{check:e=>/^\s+except\b.*KeyboardInterrupt/m.test(e.file(n("beacon.py"))||"")&&e.progs().some(t=>/\bbeacon(\.py)?$/.test(t.line)&&t.code!==null&&t.out&&!/Traceback/.test(t.out))}]},c3:{terms:2,py:!0,keep:!0,views:["files","robot"],open:n("guard.py"),async setup(e){l(e,"kit_py",{files:{"hello.py":_,"guard.py":w},entries:[["hello","hello"],["guard","guard"]],deps:["rclpy","std_msgs","turtlesim"]}),c(e),await u(e)},steps:[{},{check:e=>{let t=e.file(n("guard.py"))||"";return/^\s+(self\.\w+\s*=\s*)?self\.create_subscription\(\s*Pose\s*,/m.test(t)&&/^\s+self\.pub\.publish\(/m.test(t)&&!/near = False\s+#/.test(t)}},{check:e=>!!e.python("/guard")&&e.flows("/turtle1/pose","/guard")&&e.pubs("/near_wall").some(s=>s.count>5)},{begin(e){e.mem.off?.(),e.mem.off=e.g.tap("/near_wall",t=>{let s=e.turtle();if(!s)return;let r=Math.min(s.x,s.y)<1||Math.max(s.x,s.y)>10.09;t.data===r&&(r?e.mem.on=!0:e.mem.on&&(e.mem.back=!0))})},check:e=>e.mem.on&&e.mem.back},{}]},c4:{terms:2,py:!0,keep:!0,views:["files","robot"],open:n("go_to.py"),async setup(e){l(e,"kit_py",{files:{"hello.py":_,"go_to.py":g(`        cmd = Twist()
        # Finish the controller here`)},entries:[["hello","hello"],["go_to","go_to"]],deps:["rclpy","geometry_msgs","turtlesim"]}),c(e),await u(e)},steps:[{},{check:e=>{let t=e.file(n("go_to.py"))||"";return/cmd\.linear\.x\s*=/.test(t)&&/cmd\.angular\.z\s*=/.test(t)}},{check:e=>!!e.python("/go_to")&&y(e,a(e,9,9))},{check:e=>!!e.python("/go_to")&&y(e,a(e,2,8))},{check:e=>(e.param("/go_to","kp")||0)>=3&&y(e,a(e,9,2))},{}]},c5:{terms:2,py:!0,keep:!0,views:["files","robot"],open:n("driver.py"),async setup(e){l(e,"kit_py",{files:{"hello.py":_,"driver.py":v,"send_turtle.py":k},entries:[["hello","hello"],["driver","driver"]],deps:["rclpy","geometry_msgs","turtlesim_msgs","kit_interfaces"]}),e.write("~/ros2_ws/src/kit_interfaces/package.xml",`<?xml version="1.0"?>
<package format="3">
  <name>kit_interfaces</name>
  <version>0.0.0</version>
  <description>Interfaces for Kit</description>
  <maintainer email="kit@todo.todo">kit</maintainer>
  <license>Apache-2.0</license>

  <buildtool_depend>ament_cmake</buildtool_depend>

  <buildtool_depend>rosidl_default_generators</buildtool_depend>
  <exec_depend>rosidl_default_runtime</exec_depend>
  <member_of_group>rosidl_interface_packages</member_of_group>

  <export>
    <build_type>ament_cmake</build_type>
  </export>
</package>
`),e.write("~/ros2_ws/src/kit_interfaces/CMakeLists.txt",`cmake_minimum_required(VERSION 3.20)
project(kit_interfaces)

find_package(ament_cmake REQUIRED)

ament_package()
`),c(e),await u(e)},steps:[{check:e=>{let t=(e.file("~/ros2_ws/src/kit_interfaces/srv/DriveTo.srv")||"").replace(/#.*/g,"");return/float64\s+x[\s\S]*float64\s+y[\s\S]*---[\s\S]*bool\s+accepted[\s\S]*string\s+message/.test(t)}},{check:e=>e.sys.types.has("kit_interfaces/srv/DriveTo")&&e.fs.isDir(`${i}/install/kit_interfaces`)},{check:e=>e.ran(/ros2 interface show kit_interfaces\/(srv\/)?DriveTo/)&&e.saw(/bool accepted/)},{check:e=>{let t=e.file(n("driver.py"))||"";return/import DriveTo/.test(t)&&/create_service\(/.test(t)&&/return response/.test(t)}},{check:e=>!!e.python("/driver")&&e.saw(/accepted=True/)&&a(e,2,2,.4)},{check:e=>e.saw(/accepted=False/)},{check:e=>{let t=(e.file(n("send_turtle.py"))||"").replace(/#.*/g,"");return[/create_client\(/,/call_async\(/,/\bspin_\w+\(/,/sys\.argv/,/\.result\(\)/].every(s=>s.test(t))}},{check:e=>e.ran(/\bsend_turtle(\.py)? +8(\.0*)? +3(\.0*)?$/)&&!!e.python("/driver")&&a(e,8,3,.4)}]},c6:{terms:2,py:!0,keep:!0,views:["files","robot"],open:"~/ros2_ws/src/kit_py/launch/patrol.launch.py",setup(e){l(e,"kit_py",{files:{"hello.py":_,"go_to.py":h},entries:[["hello","hello"],["go_to","go_to"]],launch:{"patrol.launch.py":x},deps:["rclpy","geometry_msgs","turtlesim"]}),c(e)},steps:[{check:e=>/Node\([^#]*executable=['"]go_to['"]/.test(e.file("~/ros2_ws/src/kit_py/launch/patrol.launch.py")||"")},{check:e=>e.fs.isFile(`${i}/install/kit_py/share/kit_py/launch/patrol.launch.py`)},{check:e=>!!e.python("/go_to")&&!!e.node("/turtlesim")&&e.ran(/ros2 launch/)},{check:e=>!e.node("/go_to")&&!e.node("/turtlesim")},{check:e=>!!e.python("/go_to")&&e.param("/turtlesim","background_r")===120&&a(e,3,3)},{check:e=>!!e.python("/go_to")&&e.cmds(!0).some(t=>/goal_x:=8/.test(t.line))&&f(e.turtle()?.x??0,8,.4)},{check:e=>!!e.python("/go_to")&&e.fs.isFile(`${i}/install/kit_py/share/kit_py/config/patrol.yaml`)&&/get_package_share_directory/.test(e.file("~/ros2_ws/src/kit_py/launch/patrol.launch.py")||"")&&e.param("/go_to","goal_y")===9&&a(e,5,9)}]},c7:{terms:3,py:!0,keep:!0,boss:!0,views:["files","robot"],open:n("go_to.py"),setup(e){l(e,"kit_py",{files:{"hello.py":_,"go_to.py":h},entries:[["hello","hello"],["go_to","go_to"]],deps:["rclpy","geometry_msgs","turtlesim"]}),c(e),e.s.laps=0,e.g.tap("/laps",(t,s)=>{s.node.lang==="py"&&!s.node.hidden&&(t.data===(e.s.laps||0)+1||t.data===1)&&(e.s.laps=t.data)})},steps:[{patience:120,checks:[{ok:e=>!!e.node("/turtlesim")&&e.nodes(/./).some(t=>t.lang==="py"&&t.proc?.pkg==="patrol"&&t.proc.fromLaunch)},{ok:e=>{let t=e.s.seen??=[],r=[[2,2],[9,2],[9,9],[2,9]].findIndex(([o,p])=>a(e,o,p,.55));return r>=0&&t.at(-1)!==r&&t.push(r),/0123/.test(t.join(""))}},{ok:e=>e.s.laps>=1&&e.g.topics.get("/laps")&&[...e.g.topics.get("/laps").pubs].some(t=>t.type==="std_msgs/msg/Int32")},{ok:e=>{let t=e.nodes(/./).find(m=>m.lang==="py"&&m.params.has("speed")),s=e.turtle();if(!t||!s)return!1;let r=t.get("speed"),o=e.s.pace??={by:{}};o.pid!==t.proc.pid&&(o.pid=t.proc.pid,o.by={}),o.by[r]=Math.max(o.by[r]||0,s.lin);let p=Object.entries(o.by).map(([m,d])=>[Number(m),d]).sort((m,d)=>m[0]-d[0]);return p.length>=2&&p.at(-1)[1]>p[0][1]*1.25&&p[0][1]>.2}}]}]}};export{h as GOTO_DONE,D as default};
