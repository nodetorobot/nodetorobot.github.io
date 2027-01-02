import{a as E,b as y,c as k,d as m}from"./chunk-4Y7KUCLV.js";import{d as g}from"./chunk-7FSI77JY.js";import{a as N}from"./chunk-V66NOFMG.js";import{h as C}from"./chunk-LAMMVZZ4.js";import{r as O}from"./chunk-LHRNNBJK.js";var X=e=>`'${e.replace(/'/g,"'\\''")}'`,U=e=>e.trim().split(`
`).at(-1)?.slice(0,160)||"nothing",s=(e,t)=>e.file(`~/${t}`)||"",h=(e,t,o)=>{let n=s(e,t);for(let[r,a]of o){if(!n.includes(r))throw new Error(`'${r}' is not in ${t}`);n=n.replace(r,()=>a)}e.write(`~/${t}`,n)},l=(e,t)=>e.progs().some(o=>/^python3?$/.test(o.argv[0])&&o.argv.some(n=>n.endsWith(t))),I=(e,t)=>e.progs().some(o=>/pytest/.test(o.line)&&o.line.includes(t)&&o.code===0&&/\d+ passed/.test(o.out)&&!/failed/.test(o.out)),M=(e,t,o,n,r)=>{let a=e.probe(`${t}${s(e,`${o}/${t}`)}${n}`,`cd ~/${o}; python3 -c ${X(n)}`);return a===null?!1:r(a)?!0:(e.tell(`The visible test passes, but we also tried ${t} with other values, and there it went wrong: \`${U(a)}\`.`),!1)},Z=`<?xml version="1.0"?>
<robot name="arm" xmlns:xacro="http://www.ros.org/wiki/xacro">
  <material name="blue"><color rgba="0.27 0.69 0.93 1"/></material>
  <material name="ivory"><color rgba="0.95 0.93 0.88 1"/></material>

  <link name="base_link">
    <visual>
      <origin xyz="0 0 0.04"/>
      <geometry><cylinder radius="0.06" length="0.08"/></geometry>
      <material name="ivory"/>
    </visual>
  </link>

  <joint name="upper_joint" type="revolute">
    <parent link="base_link"/>
    <child link="upper_link"/>
    <origin xyz="0 0 0.08"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.9" upper="1.9" effort="20" velocity="2"/>
  </joint>
  <link name="upper_link">
    <visual>
      <origin xyz="0 0 0.15"/>
      <geometry><box size="0.05 0.05 0.30"/></geometry>
      <material name="blue"/>
    </visual>
  </link>

  <joint name="lower_joint" type="revolute">
    <parent link="upper_link"/>
    <child link="lower_link"/>
    <origin xyz="0 0 0.30"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.9" upper="1.9" effort="20" velocity="2"/>
  </joint>
  <link name="lower_link">
    <visual>
      <origin xyz="0 0 0.125"/>
      <geometry><box size="0.05 0.05 0.25"/></geometry>
      <material name="ivory"/>
    </visual>
  </link>
</robot>
`,V=`  <xacro:macro name="segment" params="name parent at length color">
    <joint name="\${name}_joint" type="revolute">
      <parent link="\${parent}_link"/>
      <child link="\${name}_link"/>
      <origin xyz="0 0 \${at}"/>
      <axis xyz="0 1 0"/>
      <limit lower="-1.9" upper="1.9" effort="20" velocity="2"/>
    </joint>
    <link name="\${name}_link">
      <visual>
        <origin xyz="0 0 \${length/2}"/>
        <geometry><box size="0.05 0.05 \${length}"/></geometry>
        <material name="\${color}"/>
      </visual>
    </link>
  </xacro:macro>

  <xacro:segment name="upper" parent="base" at="0.08" length="0.20" color="blue"/>
  <xacro:segment name="lower" parent="upper" at="0.20" length="0.25" color="ivory"/>
`,c="arm/arm.urdf.xacro",f=(e,t,o="")=>{let n=e.probe(`x${o}${t}`,`source /opt/ros/lyrical/setup.bash; mkdir -p /tmp/x; printf '%s' ${X(t)} > /tmp/x/a.xacro; xacro /tmp/x/a.xacro ${o}`);if(n===null)return null;let r=n.replace(/\x1b\[[\d;]*m/g,"");if(!r.includes("</robot>")){let a=/error: (.*)/.exec(r)||/XML parsing error: (.*)/.exec(r);return a&&e.tell(`xacro says: \`${a[1].trim()}\``),null}try{return N(r)}catch(a){return e.tell(a.message),null}},u=(e,t)=>Math.abs(e-t)<1e-6,v=(e,t)=>e?.joints.find(o=>o.name===t),L=(e,t)=>{let o=e?.links.get(t)?.visuals[0];return o&&{len:o.shape.size?.[2],z:o.origin.t.z}},_=(e,t,o,n)=>u(L(e,`${t}_link`)?.len,o)&&u(L(e,`${t}_link`)?.z,o/2)&&u(v(e,`${t}_joint`)?.origin.t.z,n),w=e=>(e.s.js||(e.s.js=new Map,e.g.tap("/joint_states",t=>t.name.forEach((o,n)=>{let r=e.s.js.get(o)||e.s.js.set(o,[]).get(o);r.push([e.now,t.position[n]]),r.length>400&&r.shift()}))),t=>{let o=(e.s.js.get(t)||[]).filter(n=>n[0]>=e.s.since).map(n=>n[1]);return o.length?Math.max(...o)-Math.min(...o):0}),K=`from math import acos, atan2, cos, sin

L1 = 0.30  # shoulder to elbow, in metres
L2 = 0.39  # elbow to the tip of the hand


def forward(q1, q2):
    """Where is the tip, seen from the shoulder? Returns (x, z)."""


def inverse(x, z):
    """Which angles bring the tip to (x, z)? Returns (q1, q2), or None."""
`,Q=`    d2 = x**2 + z**2
    c = (d2 - L1**2 - L2**2) / (2 * L1 * L2)
    if abs(c) > 1:
        return None      # too far away, or too close
    q2 = acos(c)
    q1 = atan2(x, z) - atan2(L2 * sin(q2), L1 + L2 * cos(q2))
    return q1, q2
`,ee=`from math import pi

import pytest
from planar import forward


def test_straight_up():
    assert forward(0.0, 0.0) == pytest.approx((0.0, 0.69))


def test_all_to_the_front():
    assert forward(pi / 2, 0.0) == pytest.approx((0.69, 0.0), abs=1e-9)


def test_bent_elbow():
    assert forward(0.0, pi / 2) == pytest.approx((0.39, 0.30))
`,te=`import pytest
from planar import forward, inverse


@pytest.mark.parametrize('point', [(0.45, 0.26), (0.3, -0.1), (0.1, 0.5)])
def test_there_and_back(point):
    assert forward(*inverse(*point)) == pytest.approx(point)


def test_too_far():
    assert inverse(1.0, 0.5) is None


def test_too_close():
    assert inverse(0.01, 0.01) is None
`,oe="['pan_joint', 'shoulder_joint', 'elbow_joint', 'forearm_joint', 'wrist_joint', 'hand_joint']",ne=`"""Moves the arm so that its tip touches the ball."""
import rclpy
from builtin_interfaces.msg import Duration
from control_msgs.action import FollowJointTrajectory
from planar import inverse
from rclpy.action import ActionClient
from trajectory_msgs.msg import JointTrajectoryPoint

BALL_X, BALL_Z = 0.45, 0.42  # above the table
SHOULDER = 0.16              # height of the shoulder above the table
JOINTS = ${oe}

q1, q2 = 0.0, 0.0  # Use inverse() here.
print(f'shoulder {q1:.2f}, elbow {q2:.2f}')

rclpy.init()
node = rclpy.create_node('touch')
client = ActionClient(node, FollowJointTrajectory, '/arm_controller/follow_joint_trajectory')
client.wait_for_server()
goal = FollowJointTrajectory.Goal()
goal.trajectory.joint_names = JOINTS
goal.trajectory.points = [JointTrajectoryPoint(
    positions=[0.0, q1, q2, 0.0, 0.0, 0.0], time_from_start=Duration(sec=2))]
sent = client.send_goal_async(goal)
rclpy.spin_until_future_complete(node, sent)
rclpy.spin_until_future_complete(node, sent.result().get_result_async())
print('arrived')
`,B={x:.45,y:0,z:.42},S=(e="")=>`import rclpy
from geometry_msgs.msg import PoseStamped
from moveit.planning import MoveItPy
from moveit_configs_utils import MoveItConfigsBuilder
${e}`,T=e=>`    rclpy.init()
    # The settings of this arm: its model, limits, planners and controllers.
    config = MoveItConfigsBuilder('reach', package_name='kit_reach_moveit').moveit_cpp().to_moveit_configs()
    moveit = MoveItPy(node_name='${e}', config_dict=config.to_dict())
    arm = moveit.get_planning_component('arm')
`,re=`"""Moves the arm Reach with MoveIt 2."""
${S()}

def main():
${T("reach_py")}
    # Start state, goal state, plan, execute.


if __name__ == '__main__':
    main()
`,ae=`    arm.set_start_state_to_current_state()
    arm.set_goal_state(configuration_name='up')
    plan = arm.plan()
    if plan:
        moveit.execute(plan.trajectory, controllers=[])
`,ie=`    goal = PoseStamped()
    goal.header.frame_id = 'world'
    goal.pose.position.x = 0.40
    goal.pose.position.y = 0.25
    goal.pose.position.z = 0.40
    goal.pose.orientation.y = 0.7071  # the hand points forward
    goal.pose.orientation.w = 0.7071
    arm.set_goal_state(pose_stamped_msg=goal, pose_link='tool_link')
`,p=e=>{let t=String(+e.toFixed(4));return t.includes(".")?t:`${t}.0`},F=(e,t="")=>`"""The shelf in front of the arm: name, center and size of each board, in metres."""
BOARDS = [
${e.map(o=>`    ('${o.id}', (${[o.tf.t.x,o.tf.t.y,o.tf.t.z].map(p).join(", ")}), (${o.d.map(p).join(", ")})),`).join(`
`)}
]
${t}`,se=`"""Puts the hand on the lower floor of the shelf."""
${S(`from geometry_msgs.msg import Pose
from moveit_msgs.msg import CollisionObject
from shape_msgs.msg import SolidPrimitive
from shelf import BOARDS
`)}

def add_box(moveit, name, center, size):
    """Tells MoveIt about one box."""
    # Write this one.


def go(moveit, arm, x, y, z):
    """Plans a way to a point, with the hand pointing forward, and moves there."""
    goal = PoseStamped()
    goal.header.frame_id = 'world'
    goal.pose.position.x, goal.pose.position.y, goal.pose.position.z = x, y, z
    goal.pose.orientation.y = goal.pose.orientation.w = 0.7071
    arm.set_start_state_to_current_state()
    arm.set_goal_state(pose_stamped_msg=goal, pose_link='tool_link')
    plan = arm.plan()
    return bool(plan) and bool(moveit.execute(plan.trajectory, controllers=[]))


def main():
${T("reach_in")}
    for name, center, size in BOARDS:
        add_box(moveit, name, center, size)

    print('above the shelf:', go(moveit, arm, 0.48, 0.0, 0.56))
    print('on the lower floor:', go(moveit, arm, 0.50, 0.0, 0.30))


if __name__ == '__main__':
    main()
`,ce=`    o = CollisionObject()
    o.header.frame_id = 'world'
    o.id = name
    o.primitives.append(SolidPrimitive(type=SolidPrimitive.BOX, dimensions=size))
    pose = Pose()
    pose.position.x, pose.position.y, pose.position.z = center
    pose.orientation.w = 1.0
    o.primitive_poses.append(pose)
    o.operation = CollisionObject.ADD
    with moveit.get_planning_scene_monitor().read_write() as scene:
        scene.apply_collision_object(o)
`,le=`"""Would the arm touch something? Asks before moving."""
${S(`from geometry_msgs.msg import Pose
from moveit_msgs.msg import CollisionObject
from shape_msgs.msg import SolidPrimitive
from shelf import BOARDS
`).replace(`from geometry_msgs.msg import PoseStamped
`,"")}
POINTS = {'middle': (0.50, 0.05, 0.30), 'corner': (0.50, 0.24, 0.30)}


def main():
${T("ask").replace(`    arm = moveit.get_planning_component('arm')
`,"")}    monitor = moveit.get_planning_scene_monitor()
    with monitor.read_write() as scene:
        for name, center, size in BOARDS:
            o = CollisionObject(id=name)
            o.header.frame_id = 'world'
            o.primitives.append(SolidPrimitive(type=SolidPrimitive.BOX, dimensions=size))
            at = Pose()
            at.position.x, at.position.y, at.position.z = center
            at.orientation.w = 1.0
            o.primitive_poses.append(at)
            scene.apply_collision_object(o)

    for name, (x, y, z) in POINTS.items():
        pose = Pose()
        pose.position.x, pose.position.y, pose.position.z = x, y, z
        pose.orientation.y = pose.orientation.w = 0.7071
        with monitor.read_only() as scene:
            state = scene.current_state
            if state.set_from_ik('arm', pose, 'tool_link'):
                print(name, scene.is_state_colliding(state, 'arm', True))


if __name__ == '__main__':
    main()
`,$=`"""Short names for what you wrote in the last two levels."""
import rclpy
from geometry_msgs.msg import Pose, PoseStamped
from moveit.planning import MoveItPy, PlanRequestParameters
from moveit_configs_utils import MoveItConfigsBuilder
from moveit_msgs.msg import AttachedCollisionObject, CollisionObject
from shape_msgs.msg import SolidPrimitive

# Directions of the hand as quaternions: x, y, z, w
HANDS = {
    'forward': (0.0, 0.7071, 0.0, 0.7071),
    'left': (-0.5, 0.5, 0.5, 0.5),
    'right': (0.5, 0.5, -0.5, 0.5),
    'down': (0.0, 1.0, 0.0, 0.0),
}
FINGERS = ['left_finger_link', 'right_finger_link', 'hand_link']


def make_pose(center, turn=(0.0, 0.0, 0.0, 1.0)):
    pose = Pose()
    pose.position.x, pose.position.y, pose.position.z = center
    pose.orientation.x, pose.orientation.y, pose.orientation.z, pose.orientation.w = turn
    return pose


class Reach:
    """The arm. Every movement returns True when it has worked."""

    def __init__(self):
        rclpy.init()
        config = MoveItConfigsBuilder('reach', package_name='kit_reach_moveit').moveit_cpp().to_moveit_configs()
        self.moveit = MoveItPy(node_name='arm_tools', config_dict=config.to_dict())
        self.arm = self.moveit.get_planning_component('arm')
        self.hand = self.moveit.get_planning_component('hand')
        self.scene = self.moveit.get_planning_scene_monitor()
        self.line = PlanRequestParameters(self.moveit, 'pilz_lin')

    def move(self, group, parameters=None):
        """Plans to the goal that has been set, and goes there."""
        group.set_start_state_to_current_state()
        if parameters:
            plan = group.plan(single_plan_parameters=parameters)
        else:
            plan = group.plan()
        return bool(plan) and bool(self.moveit.execute(plan.trajectory, controllers=[]))

    def named(self, name):
        """Goes to home, ready, up or down."""
        self.arm.set_goal_state(configuration_name=name)
        return self.move(self.arm)

    def goal(self, x, y, z, hand='forward'):
        """A pose for the point between the fingers."""
        goal = PoseStamped()
        goal.header.frame_id = 'world'
        goal.pose = make_pose((x, y, z), HANDS[hand])
        return goal

    def go(self, x, y, z, hand='forward', straight=False):
        """Brings the point between the fingers to (x, y, z)."""
        self.arm.set_goal_state(pose_stamped_msg=self.goal(x, y, z, hand), pose_link='tool_link')
        return self.move(self.arm, self.line if straight else None)

    def gripper(self, name):
        """open or closed"""
        self.hand.set_goal_state(configuration_name=name)
        return self.move(self.hand)

    def add(self, name, center, shape):
        """Tells MoveIt about a thing in the world."""
        o = CollisionObject(id=name)
        o.header.frame_id = 'world'
        o.primitives.append(shape)
        o.primitive_poses.append(make_pose(center))
        with self.scene.read_write() as scene:
            scene.apply_collision_object(o)

    def add_box(self, name, center, size, extra=0.01):
        """A box, a little bigger than it really is."""
        self.add(name, center, SolidPrimitive(type=SolidPrimitive.BOX, dimensions=[s + extra for s in size]))

    def add_can(self, name, center, height=0.09, radius=0.03):
        """A can. A little shorter, so that it does not touch the floor below it."""
        self.add(name, center, SolidPrimitive(type=SolidPrimitive.CYLINDER, dimensions=[height, radius]))

    def attach(self, name):
        """From now on, this thing belongs to the hand."""
        a = AttachedCollisionObject(link_name='hand_link', touch_links=FINGERS)
        a.object.id = name
        a.object.operation = CollisionObject.ADD
        with self.scene.read_write() as scene:
            scene.process_attached_collision_object(a)

    def detach(self, name):
        """The thing stays where it is, and belongs to the world again."""
        a = AttachedCollisionObject(link_name='hand_link')
        a.object.id = name
        a.object.operation = CollisionObject.REMOVE
        with self.scene.read_write() as scene:
            scene.process_attached_collision_object(a)
`,pe=`"""Takes the can from its stand and puts it on the yellow ring."""
from arm_tools import Reach

X, Y, Z = 0.45, 0.15, 0.17  # the middle of the can

reach = Reach()
reach.add_box('stand', (X, Y, 0.06), (0.10, 0.10, 0.12), extra=0.0)
reach.add_can('can', (X, Y, Z))

# 1. Open the gripper and go to 12 cm in front of the can.
`,me=`print('open', reach.gripper('open'))
print('in front of it', reach.go(X - 0.12, Y, Z))
`,he=`
# 2. Straight to the can.
print('at the can', reach.go(X, Y, Z, straight=True))
`,fe=`
# 3. Take it and lift it.
reach.attach('can')
print('closed', reach.gripper('closed'))
print('lifted', reach.go(X, Y, Z + 0.12, straight=True))
`,de=`
# 4. Put it down on the ring.
RX, RY = 0.10, -0.45
print('above the ring', reach.go(RX, RY, 0.17, hand='right'))
print('down', reach.go(RX, RY, 0.05, hand='right', straight=True))
print('open', reach.gripper('open'))
reach.detach('can')
print('back', reach.go(RX, RY + 0.12, 0.05, hand='right', straight=True))
`,Y=[["red_can",.5,.14,"#e5484d"],["green_can",.5,0,"#30a46c"],["blue_can",.5,-.14,"#3e63dd"]],R=[[-.15,.46],[0,.46],[.15,.46]],G=.218,W=e=>F(e,`
# The middle of each can. They are 10 cm high and 6 cm wide.
CANS = [
${Y.map(([t,o,n])=>`    ('${t}', (${p(o)}, ${p(n)}, ${p(G+.05)})),`).join(`
`)}
]

# The yellow rings on the table: x and y.
RINGS = [${R.map(([t,o])=>`(${p(t)}, ${p(o)})`).join(", ")}]
`),H=(e,t)=>new m(e,{solids:t,things:Y.map(([o,n,r,a])=>y(o,[n,r,G],a)),marks:R.map(([o,n])=>({x:o,y:n,r:.05})),look:[.22,.2,-.14]}),J=e=>new Set(R.map(([t,o])=>e.things.find(n=>!n.held&&!n.to&&!n.down&&Math.hypot(n.tf.t.x-t,n.tf.t.y-o)<.03&&Math.abs(n.tf.t.z-.05)<.004)).filter(Boolean)).size,ze={TOOLS:$,cansPy:W,cansOn:H,onRings:J},ge=`"""Brings three cans from the shelf to the three rings."""
from arm_tools import Reach
from shelf import BOARDS, CANS, RINGS

reach = Reach()

# 1. Tell MoveIt about the boards and the cans.

# 2. For each can: pick it, and place it on a ring.
`,_e=`"""Brings three cans from the shelf to the three rings."""
from arm_tools import Reach
from shelf import BOARDS, CANS, RINGS

reach = Reach()
for name, center, size in BOARDS:
    reach.add_box(name, center, size)
for name, center in CANS:
    reach.add_can(name, center)


def must(ok, what):
    if not ok:
        raise SystemExit(f'stuck: {what}')


def pick(name, x, y, z):
    must(reach.gripper('open'), 'open')
    must(reach.go(x - 0.14, y, z), f'in front of {name}')
    must(reach.go(x, y, z, straight=True), f'at {name}')
    reach.attach(name)
    must(reach.gripper('closed'), 'close')
    must(reach.go(x, y, z + 0.02, straight=True), 'lift')
    must(reach.go(x - 0.16, y, z + 0.02, straight=True), 'out')


def place(name, x, y):
    must(reach.go(x, y, 0.17, hand='left'), f'above the ring for {name}')
    must(reach.go(x, y, 0.05, hand='left', straight=True), 'down')
    must(reach.gripper('open'), 'let go')
    reach.detach(name)
    must(reach.go(x, y - 0.12, 0.05, hand='left', straight=True), 'back')


for (name, (x, y, z)), ring in zip(CANS, RINGS):
    pick(name, x, y, z)
    place(name, *ring)
    print(name, 'is on its ring')
reach.named('home')
`,ue={layers:{},camera:{yaw:-.62,pitch:.5,dist:1.85}},i=e=>e.sys.arm,x=(e,t,o=.03)=>!!i(e)?.reach&&t.every((n,r)=>Math.abs(i(e).pos[r]-n)<o),D=e=>O(i(e).tool().q,{x:0,y:0,z:1}),b=async(e,t=2200)=>{await e.background("ros2 launch kit_reach_moveit arm.launch.py",{wait:t})},ye=e=>C(e,{overlay:!1,cd:!1}),z=e=>{e.sys.on("bump",()=>{e.s.hit=e.now,i(e)?.rescue(),e.tell("The arm has hit something and stopped. We take it out by hand and put it back to `home`.")}),e.sys.on("scene",t=>{if(e.s.scene=t,t)for(let o of t.scene.world.keys())(e.s.known??=new Set).add(o)})},j=(e,t=0)=>{let o=e.s.scene;if(!o)return!1;let n=o.scene.bodies();return e.sys.bench.solids.every(r=>n.some(a=>a.kind==="box"&&Math.hypot(a.tf.t.x-r.tf.t.x,a.tf.t.y-r.tf.t.y,a.tf.t.z-r.tf.t.z)<.012&&a.d.every((P,A)=>P>=r.d[A]+t-1e-6&&P<r.d[A]+.07)))},d={py:!0,keep:!0,stage:ue},q={x:.5,y:0,z:.3},je={m1:{...d,py:!1,terms:2,tabs:["files","robot","frames"],views:["files","robot"],stage:{layers:{},camera:{yaw:-.6,pitch:.4,dist:1.9}},open:"~/arm/arm.urdf.xacro",setup(e){e.write(`~/${c}`,Z),e.write("~/.bashrc",`source /opt/ros/lyrical/setup.bash
cd ~/arm
`),w(e)},steps:[{acts:{sliders:e=>{let t=e.nodes(/joint_state_publisher_gui/)[0].joints,o=0;for(let n of t.values())e.sys.sched.after(300+200*o++,()=>{n.pos=.6})}},check:e=>w(e)("upper_joint")>.15&&w(e)("lower_joint")>.15},{acts:{property:e=>h(e,c,[['  <link name="base_link">',`  <xacro:property name="upper" value="0.20"/>

  <link name="base_link">`],['<origin xyz="0 0 0.15"/>','<origin xyz="0 0 ${upper/2}"/>'],['<box size="0.05 0.05 0.30"/>','<box size="0.05 0.05 ${upper}"/>'],['<origin xyz="0 0 0.30"/>','<origin xyz="0 0 ${upper}"/>']])},check:e=>{let t=s(e,c),o=/(<xacro:property\s+name="upper"\s+value=")([\d.]+)(")/;if(!o.test(t))return!1;let n=f(e,t);if(!n||!_(n,"upper",.2,.08)||!u(v(n,"lower_joint")?.origin.t.z,.2))return!1;let r=f(e,t.replace(o,"$10.42$3"));return r?_(r,"upper",.42,.08)&&u(v(r,"lower_joint")?.origin.t.z,.42)?!0:(e.tell("Right for 0.20. But when we change the property to 0.42, not everything follows. Is there still a fixed number somewhere?"),!1):!1}},{check:e=>e.progs().some(t=>t.argv[0]==="xacro"&&/arm\.urdf\.xacro/.test(t.line)&&t.code===0&&/0\.05 0\.05 0\.2/.test(t.out))},{acts:{macro:e=>{let t=s(e,c),o=t.indexOf('  <joint name="upper_joint"');e.write(`~/${c}`,`${t.slice(0,o)}${V}</robot>
`)}},check:e=>{let t=s(e,c).replace(/<!--[\s\S]*?-->/g,"");if(!/<xacro:macro\s/.test(t)||(t.match(/<box\b/g)||[]).length>1)return!1;let o=f(e,t);return!!o&&_(o,"upper",.2,.08)&&_(o,"lower",.25,.2)&&o.joints.length===2}},{acts:{wrist:e=>h(e,c,[["</robot>",`  <xacro:segment name="wrist" parent="lower" at="0.25" length="0.10" color="blue"/>
</robot>`]]),sliders:e=>{let t=e.nodes(/joint_state_publisher_gui/).at(-1)?.joints;e.sys.sched.after(300,()=>{t?.get("wrist_joint")&&(t.get("wrist_joint").pos=.7)})}},check:e=>{let t=f(e,s(e,c));return!!t&&_(t,"wrist",.1,.25)&&v(t,"wrist_joint").parent==="lower_link"&&w(e)("wrist_joint")>.15}},{acts:{gripper:e=>h(e,c,[["</robot>",`
  <xacro:arg name="gripper" default="false"/>
  <xacro:if value="$(arg gripper)">
    <xacro:segment name="gripper" parent="wrist" at="0.10" length="0.04" color="ivory"/>
  </xacro:if>
</robot>`]])},check:e=>{let t=s(e,c),o=f(e,t),n=o&&f(e,t,"gripper:=true");return!!n&&!o.links.has("gripper_link")&&n.links.has("gripper_link")&&e.progs().some(r=>/xacro .*gripper:=true/.test(r.line)||r.argv[0]==="xacro"&&r.argv.includes("gripper:=true"))}}]},m2:{...d,terms:2,tabs:["files","robot","frames"],views:["files","robot"],open:"~/arm/planar.py",async setup(e){for(let[o,n]of Object.entries({"planar.py":K,"test_forward.py":ee,"test_inverse.py":te,"touch.py":ne}))e.write(`~/arm/${o}`,n);e.write("~/.bashrc",`source /opt/ros/lyrical/setup.bash
cd ~/arm
`),new m(e.sys,{marks:[{...B,r:.03,ball:!0}]}),await b(e);let t=i(e);t.pos=[0,.3,1.2,0,0,0,.04],t.cmd=[...t.pos]},steps:[{check:e=>I(e,"test_forward")&&M(e,"planar.py","arm",`from planar import forward
x, z = forward(0.7, -1.1)
print(f"{x:.4f} {z:.4f}")`,t=>/^0\.0414 0\.5887$/m.test(t))},{check:e=>e.progs().some(t=>/tf2_echo/.test(t.line)&&/world/.test(t.line)&&/tool_link/.test(t.line)&&/Translation: \[0\.4\d/.test(t.out))},{},{acts:{inverse:e=>{let t=s(e,"arm/planar.py");e.write("~/arm/planar.py",`${t.trimEnd()}
${Q}`)}},check:e=>I(e,"test_inverse")&&M(e,"planar.py","arm",`from planar import forward, inverse
x, z = forward(*inverse(0.21, 0.33))
print(f"{x:.4f} {z:.4f} {inverse(0.7, 0.2)} {inverse(0.0, 0.05)}")`,t=>/^0\.2100 0\.3300 None None$/m.test(t))},{check:e=>l(e,"touch.py")&&!!i(e)?.near(B,.025)&&/inverse\s*\(/.test(s(e,"arm/touch.py").replace(/^from.*$/gm,"").replace(/#.*$/gm,""))},{}]},m3:{...d,terms:2,views:["robot","files"],tabs:["files","robot","graph","log"],open:"~/reach/reach.py",setup(e){ye(e),e.write("~/reach/reach.py",re),e.write("~/.bashrc",`source /opt/ros/lyrical/setup.bash
cd ~/reach
`),new m(e.sys),e.sys.on("panelrun",t=>{e.s.panel={t:e.now,...t}})},steps:[{check:e=>!!e.sys.moveGroup&&!!i(e)?.reach&&e.sys.windows.has("rviz")&&e.progs().some(t=>/You can start planning now!/.test(t.out))},{views:["robot"],acts:{async panel(e){let t=e.sys.moveGroup,o=t.plan({goal:{name:"ready"}});t.display(o),t.execute(o).then(n=>e.sys.emit("panelrun",{...o,code:n}))}},check:e=>e.s.panel?.t>=e.s.since&&e.s.panel.code===1&&x(e,g.arm.ready)},{},{views:["files","robot"],acts:{up:e=>h(e,"reach/reach.py",[[`    # Start state, goal state, plan, execute.
`,`    # Start state, goal state, plan, execute.
${ae}`]])},check:e=>l(e,"reach.py")&&x(e,g.arm.up)},{acts:{pose:e=>h(e,"reach/reach.py",[[`    arm.set_goal_state(configuration_name='up')
`,ie]])},check:e=>!l(e,"reach.py")||!i(e)?.near({x:.4,y:.25,z:.4},.02)?!1:D(e).x>.95?!0:(e.tell("The hand is at the right point, but it does not point forward. Look at the orientation: y and w are 0.7071."),!1)},{check:e=>l(e,"reach.py")&&e.saw(/Unable to sample any valid states for goal tree/)},{}]},m4:{...d,terms:2,views:["files","robot"],tabs:["files","robot","log"],open:"~/reach/reach_in.py",async setup(e){let t=k();for(let[o,n]of Object.entries({"reach_in.py":se,"shelf.py":F(t),"ask.py":le}))e.write(`~/reach/${o}`,n);e.write("~/.bashrc",`source /opt/ros/lyrical/setup.bash
cd ~/reach
`),new m(e.sys,{solids:t}),z(e),await b(e)},steps:[{views:["files","robot"],check:e=>l(e,"reach_in.py")&&e.s.hit>=e.s.since&&x(e,g.arm.home)&&e.now-e.s.hit>1500},{},{acts:{box:e=>h(e,"reach/reach_in.py",[[`    # Write this one.
`,ce]])},begin(e){e.mem.bumps=e.sys.bench.bumps},check:e=>!l(e,"reach_in.py")||!j(e)?!1:e.sys.bench.bumps>e.mem.bumps?(e.mem.bumps=e.sys.bench.bumps,!1):i(e).near(q,.02)&&e.saw(/on the lower floor: True/)},{},{acts:{padding:e=>{let t=s(e,"reach/reach_in.py");e.write("~/reach/reach_in.py",t.replace("dimensions=size","dimensions=[s + 0.02 for s in size]"))}},check:e=>l(e,"reach_in.py")&&j(e,.0195)&&i(e).near(q,.02)&&e.saw(/on the lower floor: True/)},{check:e=>l(e,"ask.py")&&e.saw(/middle False[\s\S]*'left_side'[\s\S]*corner True/)}]},m5:{...d,terms:2,views:["files","robot"],tabs:["files","robot","log"],open:"~/reach/pick.py",async setup(e){e.write("~/reach/arm_tools.py",$),e.write("~/reach/pick.py",pe),e.write("~/.bashrc",`source /opt/ros/lyrical/setup.bash
cd ~/reach
`),new m(e.sys,{solids:[E("stand",[.45,.15,.06],[.1,.1,.12],"#ece7dc")],things:[y("can",[.45,.15,.12],"#e5484d")],marks:[{x:.1,y:-.45,r:.05}],look:[.2,.18,.12]}),z(e),await b(e),e.s.fresh=()=>{let t=e.sys.bench,o=t.things[0];t.held&&(t.held=null,o.held=!1,i(e).stall=void 0),Object.assign(o,y("can",[.45,.15,.12],"#e5484d"),{held:!1,down:!1,to:null,inv:null,pts:null});let n=i(e);n.pos=[...g.arm.home,.04],n.cmd=[...n.pos],n.blocked=null},e.sys.on("spawn",t=>{/^python3?$/.test(t.argv[0])&&t.argv.some(o=>o.endsWith("pick.py"))&&(e.s.fresh(),e.s.run=e.now,e.s.path=[])}),e.sys.sched.every(100,()=>{let t=i(e)?.tool().t;t&&e.s.path&&e.s.path.push([e.now,t.x,t.y,t.z])})},steps:[{acts:{before:e=>e.write("~/reach/pick.py",`${s(e,"reach/pick.py")}${me}`)},check:e=>e.s.run>=e.s.since&&i(e).near({x:.33,y:.15,z:.17},.015)&&i(e).pos[6]>.036&&D(e).x>.95},{acts:{line:e=>e.write("~/reach/pick.py",`${s(e,"reach/pick.py")}${he}`)},check:e=>{let t=e.sys.bench.things[0];return!(e.s.run>=e.s.since)||!i(e).near({x:.45,y:.15,z:.17},.015)?!1:t.down?(e.tell("The can fell over. Did the hand come in a straight line? `straight=True`"),!1):!0}},{acts:{take:e=>e.write("~/reach/pick.py",`${s(e,"reach/pick.py")}${fe}`)},check:e=>{let t=e.sys.bench.things[0];return e.s.run>=e.s.since&&t.held&&t.tf.t.z>.27&&e.s.scene?.scene.held.has("can")}},{},{acts:{place:e=>e.write("~/reach/pick.py",`${s(e,"reach/pick.py")}${de}`)},check:e=>{let t=e.sys.bench.things[0];return!(e.s.run>=e.s.since)||t.held||t.to||Math.hypot(t.tf.t.x-.1,t.tf.t.y+.45)>.025?!1:t.down?(e.tell("The can is in the right place, but it lies on its side. Lower it straight, and move straight back after opening."),!1):e.s.scene?.scene.held.size?(e.tell("The can stands on the ring, but MoveIt still thinks it is in the hand. Something like `reach.detach('can')` is missing."),!1):Math.abs(t.tf.t.z-.05)<.004&&i(e).tool().t.y>-.36}}]},m6:{...d,boss:!0,terms:2,views:["files","robot"],tabs:["files","robot","log"],stage:{layers:{},camera:{yaw:-.5,pitch:.62,dist:2.35}},open:"~/reach/clear.py",async setup(e){let t=k();e.write("~/reach/arm_tools.py",$),e.write("~/reach/clear.py",ge),e.write("~/reach/shelf.py",W(t)),e.write("~/.bashrc",`source /opt/ros/lyrical/setup.bash
cd ~/reach
`),H(e.sys,t),z(e),await b(e)},steps:[{patience:160,acts:{clear:e=>e.write("~/reach/clear.py",_e)},checks:[{ok:e=>J(e.sys.bench)===3},{ok:e=>e.s.passed?.has(0)&&!e.sys.bench.knocked.length&&e.sys.bench.drops===0},{ok:e=>e.s.passed?.has(0)&&e.sys.bench.bumps===0},{ok:e=>j(e,0)}]}]}};export{ze as a,je as b};
