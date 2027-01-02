import{b as f,d as m}from"./chunk-PWWWMXT3.js";import"./chunk-4Y7KUCLV.js";import"./chunk-7FSI77JY.js";import"./chunk-V66NOFMG.js";import{d as i,h as c}from"./chunk-LAMMVZZ4.js";import"./chunk-6XFBJHXF.js";import"./chunk-C5LYHTU6.js";import"./chunk-SQISCTO2.js";import"./chunk-4U4OM2VP.js";import"./chunk-5TN4WCOU.js";import"./chunk-UHTO5Y5U.js";import"./chunk-XXJSKS4R.js";import"./chunk-ULX7Y6JZ.js";import"./chunk-LZYKEDW7.js";import"./chunk-LHRNNBJK.js";import"./chunk-UER6A3TT.js";import"./chunk-VGFWKAGX.js";import"./chunk-CCK6TQUC.js";import"./chunk-PFR67E7G.js";var y=r=>`~/ros2_ws/src/kit_py/kit_py/${r}`,g=r=>`import rclpy
from control_msgs.action import FollowJointTrajectory
from rclpy.action import ActionClient
from rclpy.duration import Duration
from rclpy.node import Node
from trajectory_msgs.msg import JointTrajectoryPoint

JOINTS = ['shoulder_pan_joint', 'shoulder_lift_joint', 'elbow_joint']


class Arm(Node):
    def __init__(self):
        super().__init__('arm')
        self.client = ActionClient(self, FollowJointTrajectory, '/arm_controller/follow_joint_trajectory')
        self.client.wait_for_server()

    def move(self, positions, seconds):
${r}
        future = self.client.send_goal_async(goal)
        rclpy.spin_until_future_complete(self, future)
        result = future.result().get_result_async()
        rclpy.spin_until_future_complete(self, result)
        ok = result.result().result.error_code == 0
        self.get_logger().info(f'{positions}: {"done" if ok else "failed"}')
        return ok


def main():
    rclpy.init()
    arm = Arm()
    arm.move([1.2, 0.3, 0.6], 2.0)
    arm.move([-1.2, 0.3, 0.6], 2.0)
    arm.move([0.0, -0.9, 1.8], 2.0)
`,w=g(`        point = JointTrajectoryPoint()
        point.positions = positions
        point.time_from_start = Duration(seconds=seconds).to_msg()
        goal = FollowJointTrajectory.Goal()
        goal.trajectory.joint_names = JOINTS
        goal.trajectory.points = [point]
`),d=r=>r.node("/controller_manager")?.cm,a=(r,t)=>d(r)?.list.get(t)?.state,s=(r,t,o=.06)=>!!r.arm&&t.every((e,n)=>Math.abs(r.arm.pos[n]-e)<o),l={camera:{dist:1.25,pitch:.42,yaw:.75}},h=async r=>{r.sys.ttys[0].submit("ros2 launch kit_arm arm.launch.py"),await r.sys.sched.run(900),await r.background("ros2 run controller_manager spawner joint_state_broadcaster arm_controller",{wait:1500})},u=(r,t,o,e)=>new Promise(n=>{let p=r.node("/controller_manager"),_=p.actionClient(t,o);_.sendCb(r.sys.types.conform(`${o}_Goal`,e),{result:()=>{p.drop(_),n()}})}),j=["shoulder_pan_joint","shoulder_lift_joint","elbow_joint"],v={g1:{terms:2,views:["robot","graph"],stage:l,steps:[{check:r=>!!r.arm&&!!d(r)},{check:r=>r.ran(/ros2 control list_hardware_interfaces/)},{},{check:r=>a(r,"joint_state_broadcaster")==="active"&&r.ran(/topic echo \/?joint_states/)},{check:r=>a(r,"arm_controller")==="active"&&r.ran(/list_controllers/)},{check:r=>r.tried(/jog_controller/)&&r.saw(/Failed to activate controller|Error (activating|switching)/)},{check:r=>a(r,"jog_controller")==="active"&&a(r,"arm_controller")==="inactive"}]},g2:{terms:2,py:!0,keep:!0,views:["robot"],stage:l,setup(r){i(r,"kit_py",{files:{"arm.py":g(`        # Build the goal here
        goal = FollowJointTrajectory.Goal()
`)},entries:[["arm","arm"]],deps:["rclpy","control_msgs","trajectory_msgs"]}),c(r)},ready:h,steps:[{check:r=>s(r,[0,0,0])&&r.saw(/SUCCEEDED/)},{check:r=>r.saw(/ABORTED/)},{begin(r){r.mem.off=r.g.on("action",t=>{t.phase==="accepted"&&t.goal?.trajectory?.points.length>=3&&(r.s.wave=t.id),t.phase==="result"&&t.id===r.s.wave&&t.status===4&&(r.s.waved=!0)})},check:r=>!!r.s.waved},{views:["files","robot"],begin(){},check:r=>{let t=r.file(y("arm.py"))||"";return/joint_names\s*=/.test(t)&&/points\s*=\s*\[/.test(t)&&/time_from_start\s*=/.test(t)}},{check:r=>{let t=r.mem.p??=[!1,!1,!1];return s(r,[1.2,.3,.6])&&(t[0]=!0),t[0]&&s(r,[-1.2,.3,.6])&&(t[1]=!0),t[1]&&s(r,[0,-.9,1.8])&&(t[2]=!0),t[2]&&r.saw(/done/)}},{}]},g3:{terms:3,py:!0,keep:!0,boss:!0,views:["robot","log"],stage:l,async setup(r){i(r,"kit_py",{files:{"arm.py":w},entries:[["arm","arm"]],deps:["rclpy","control_msgs","trajectory_msgs"]}),c(r,{cd:!1}),r.write("~/controllers.yaml",m.replace("parallel_gripper_action_controller/GripperActionController","parallel_gripper_action_controller/GripperController")),await r.background("ros2 run robot_state_publisher robot_state_publisher /opt/ros/lyrical/share/kit_description/urdf/kit_arm.urdf")},async ready(r){r.sys.ttys[0].submit("ros2 run controller_manager ros2_control_node --ros-args --params-file ~/controllers.yaml"),await r.sys.sched.run(700),await r.background("ros2 run controller_manager spawner joint_state_broadcaster jog_controller",{wait:1500}),await r.background("ros2 run controller_manager spawner arm_controller --inactive",{wait:1200})},steps:[{patience:120,acts:{async pick(r){let t=async(e,n=2)=>u(r,"/arm_controller/follow_joint_trajectory","control_msgs/action/FollowJointTrajectory",{trajectory:{joint_names:j,points:[{positions:e,time_from_start:{sec:n,nanosec:0}}]}}),o=e=>u(r,"/gripper_controller/gripper_cmd","control_msgs/action/ParallelGripperCommand",{command:{name:["gripper_joint"],position:[e]}});(async()=>(await t([.6,.4,1]),await t([.6,.9,1]),await o(0),await t([.6,.4,1]),await t([-.8,.4,1]),await t([-.8,.9,1]),await o(.04)))()}},checks:[{ok:r=>a(r,"arm_controller")==="active"},{ok:r=>a(r,"gripper_controller")==="active"},{ok:r=>!!r.arm?.held},{ok:r=>!!r.arm?.placed&&r.arm.drops>0}]}]}};export{v as default,f as toolAt};
