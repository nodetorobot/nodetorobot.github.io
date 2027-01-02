import{d as t,h as n}from"./chunk-LAMMVZZ4.js";import"./chunk-4U4OM2VP.js";import"./chunk-5TN4WCOU.js";import"./chunk-UHTO5Y5U.js";import"./chunk-XXJSKS4R.js";import"./chunk-ULX7Y6JZ.js";import"./chunk-LZYKEDW7.js";import"./chunk-LHRNNBJK.js";import"./chunk-UER6A3TT.js";import"./chunk-VGFWKAGX.js";import"./chunk-CCK6TQUC.js";import"./chunk-PFR67E7G.js";var o=e=>`~/ros2_ws/src/kit_py/kit_py/${e}`,c=`import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan


class Nearest(Node):
    def __init__(self):
        super().__init__('nearest')
        self.create_subscription(LaserScan, '/scan', self.on_scan, 10)

    def on_scan(self, msg):
        self.get_logger().info(f'Nearest obstacle: {min(msg.ranges):.2f} m', throttle_duration_sec=1.0)


def main():
    rclpy.init()
    rclpy.spin(Nearest())


if __name__ == '__main__':
    main()
`,l=`import time

import rclpy
from example_interfaces.action import Fibonacci
from rclpy.action import ActionServer
from rclpy.node import Node


class FibServer(Node):
    def __init__(self):
        super().__init__('fib_server')
        self.server = ActionServer(self, Fibonacci, '/fibonacci', self.work)

    def work(self, goal):
        numbers = [0, 1]
        while len(numbers) <= goal.request.order:
            time.sleep(0.5)  # a real robot would work here
            numbers.append(numbers[-1] + numbers[-2])
            self.get_logger().info(f'The next number is {numbers[-1]}')
            goal.publish_feedback(Fibonacci.Feedback(sequence=numbers))
        goal.succeed()
        return Fibonacci.Result(sequence=numbers)


def main():
    rclpy.init()
    rclpy.spin(FibServer())


if __name__ == '__main__':
    main()
`,p=`import rclpy
from rclpy.node import Node
from std_msgs.msg import String


class Site(Node):
    def __init__(self):
        super().__init__('site')
        self.pub = self.create_publisher(String, '/site', 10)
        self.pub.publish(String(data='Depot 7, Hall B'))
        self.get_logger().info('Announced the site')


def main():
    rclpy.init()
    rclpy.spin(Site())


if __name__ == '__main__':
    main()
`,_=`import rclpy
from example_interfaces.srv import AddTwoInts
from rclpy.node import Node


class Router(Node):
    def __init__(self):
        super().__init__('router')
        self.cli = self.create_client(AddTwoInts, 'add_two_ints')
        self.create_timer(1.0, self.ask)
        self.n = 0

    def ask(self):
        self.n += 1
        self.get_logger().info(f'Asking for route {self.n}')
        answer = self.cli.call(AddTwoInts.Request(a=self.n, b=100))
        self.get_logger().info(f'Route {self.n} has {answer.sum} steps')


def main():
    rclpy.init()
    node = Router()
    rclpy.spin(node)


if __name__ == '__main__':
    main()
`,a=async e=>{let{Robot:r}=await import("./robot-FXMAAWWM.js");new r(e.sys,{world:"room"})},i=(e,r)=>e.node(r)?.state,d={e1:{terms:2,py:!0,keep:!0,views:["files","graph"],open:o("nearest.py"),async setup(e){t(e,"kit_py",{files:{"nearest.py":c},entries:[["nearest","nearest"]],deps:["rclpy","sensor_msgs"]}),n(e),await a(e),await e.background("ros2 run kit_bringup lidar_driver")},steps:[{check:e=>!!e.python("/nearest")&&e.saw(/incompatible QoS/)},{check:e=>e.ran(/ros2 topic info \/?scan.*(-v|--verbose)|ros2 topic info (-v|--verbose) \/?scan/)&&e.saw(/BEST_EFFORT/)},{},{check:e=>!!e.python("/nearest")&&e.flows("/scan","/nearest")&&e.saw(/Nearest obstacle/)},{}]},e2:{terms:2,py:!0,keep:!0,views:["files","graph"],open:o("site.py"),setup(e){t(e,"kit_py",{files:{"site.py":p},entries:[["site","site"]],deps:["rclpy","std_msgs"]}),n(e)},steps:[{check:e=>!!e.python("/site")&&e.subs("/site").some(r=>r.node.hidden&&r.count===0&&e.now-r.node.born>1800)},{},{check:e=>{let r=e.pubs("/site").find(s=>s.node.lang==="py"&&!s.node.hidden);return!!r&&r.qos.durability==="transient_local"&&r.count>0}},{check:e=>e.ran(/ros2 topic echo.*site/)&&e.saw(/^data: \S/m)},{},{}]},e3:{terms:2,py:!0,keep:!0,views:["files","graph"],open:o("router.py"),async setup(e){t(e,"kit_py",{files:{"router.py":_,"fib_server.py":l},entries:[["router","router"],["fib_server","fib_server"]],deps:["rclpy","example_interfaces"]}),n(e),await e.background("ros2 run demo_nodes_cpp add_two_ints_server --ros-args -r __node:=route_planner")},steps:[{check:e=>{let r=e.python("/router");return!!r&&e.now-r.born>3e3&&e.saw(/Asking for route 1/)&&!e.saw(/has \d+ steps/)}},{},{check:e=>!!e.python("/router")&&e.saw(/Route 3 has 103 steps/)},{},{},{check:e=>!!e.python("/fib_server")&&e.ran(/^ros2 action send_goal .*(-f|--feedback)\b/)&&e.saw(/Goal finished with status: SUCCEEDED/)},{check:e=>!!e.python("/fib_server")&&e.saw(/Goal canceled\./)&&/is_cancel_requested/.test(e.file(o("fib_server.py"))||"")}]},e4:{terms:3,views:["graph","log"],steps:[{check:e=>!!e.node("/lc_talker")&&!!e.node("/lc_listener")},{check:e=>e.ran(/ros2 lifecycle get/)&&e.saw(/unconfigured/)},{check:e=>i(e,"/lc_talker")==="inactive"&&e.ran(/ros2 lifecycle list/)},{check:e=>i(e,"/lc_talker")==="active"&&e.flows("/lifecycle_chatter","/lc_listener")},{},{begin(e){e.mem.seen=[]},check:e=>{let r=i(e,"/lc_talker");return e.mem.seen.at(-1)!==r&&e.mem.seen.push(r),/inactive.*,active/.test(e.mem.seen.join(","))||e.ran(/set.*deactivate/)&&e.ran(/set.* activate/)&&r==="active"}}]},e5:{terms:2,views:["graph","log"],steps:[{check:e=>!!e.node("/ComponentManager")?.comps},{check:e=>e.ran(/ros2 component types/)},{check:e=>!!e.node("/talker")&&!!e.node("/listener")&&e.node("/talker").proc===e.node("/listener").proc},{check:e=>e.ran(/ros2 component list/)&&e.ran(/ros2 node list/)},{},{check:e=>!!e.node("/talker")&&!e.node("/listener")&&!!e.node("/ComponentManager")}]},e6:{terms:3,boss:!0,views:["robot","graph"],async setup(e){await a(e),e.write("~/start_lidar.sh",`#!/bin/bash
# Starts the lidar driver
export ROS_DOMAIN_ID=7
ros2 run kit_bringup lidar_driver
`,{exec:!0}),await e.background("ros2 run tf2_ros static_transform_publisher --z 0.18 --frame-id base_footprint --child-frame-id base_scan")},async ready(e){e.sys.ttys[0].submit("bash ~/start_lidar.sh"),e.sys.ttys[1].submit("ros2 run kit_bringup obstacle_monitor"),await e.sys.sched.run(600)},steps:[{checks:[{ok:e=>{let r=e.node("/lidar_driver");return!!r&&e.sys.ttys.some(s=>!s.quiet&&e.g.sees(e.sys.netOf({env:s.shell.env,host:"laptop"}),r.net))}},{ok:e=>e.flows("/scan","/obstacle_monitor")},{ok:e=>e.pubs("/nearest").some(r=>r.count>3)&&e.rate("/nearest")>2}]}]}};export{d as default};
