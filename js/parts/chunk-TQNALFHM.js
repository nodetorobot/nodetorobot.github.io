import{f as t,g,h as c}from"./chunk-2VT275N2.js";var u=s=>`

rclpy.init()
try:
    rclpy.spin(${s}())
except (KeyboardInterrupt, ExternalShutdownException):
    pass      # Ctrl+C ends it
`,w=`now = msg.header.stamp.sec + msg.header.stamp.nanosec * 1e-9
        if self.start is None or now < self.start:
            self.start = now`;function L(s,m){let{ph:n,legs:l}=s,{motors:a}=n,o=c(a),r=(e,h)=>`(${e.motors.map(h).join(", ")})`,i=l.map(e=>{let h=r(e,p=>JSON.stringify(a[p].joint.name)),E=r(e,p=>t(a[p].joint.first)),_=r(e,(p,x)=>e.sign[x]),b=e.front===e.left?"0.0":"pi";return`    (${h}, ${E}, ${_},
     ${e.left}, ${b}, ${e.knee}, (${t(e.foot[0])}, ${t(e.foot[1])})),`}),f=1.77*n.m.body_subtreemass[1]*9.81*s.high,[d,$]=l[0].long,y=a.map(e=>`    ${JSON.stringify(e.joint.name)}${o?`: ${t(e.hi)}`:""},`);return`${g("Lets a robot dog walk. Two diagonal feet push the floor back while the other two swing.",`from math import acos, atan2, cos, hypot, pi, sin

`)}from sensor_msgs.msg import JointState
from std_msgs.msg import Float64MultiArray

STRIDE = ${t(s.gait.stride)}    # length of a step in metres. Try -0.2: it walks backwards
TURN = 0.0      # try 0.5 to walk in a curve to the left, or -0.5 to the right
STEPS = ${t(s.gait.steps)}     # per second
LIFT = ${t(s.gait.lift)}    # how high a foot swings, in metres
${o?`STIFF = ${t(f)}    # how hard a joint pulls towards its goal, in Nm for each rad
BRAKE = 0.02    # makes that spring soft
`:""}UPPER, LOWER = ${t(d)}, ${t($)}    # the two parts of a leg

# ${o?"Every motor, and its largest force.":"Every motor."}
MOTORS = ${o?"{":"["}
${y.join(`
`)}
${o?"}":"]"}
# Every leg: hip, thigh and calf, their first angles, their directions,
# left (1) or right (-1), when it swings, its knee, and where its foot stands.
LEGS = [
${i.join(`
`)}
]


def bend(x, z, knee):
    """The angles of both parts of a leg when its foot is at (x, z): the law of cosines."""
    far = min(hypot(x, z), 0.995 * (UPPER + LOWER))
    upper = atan2(x, -z) + knee * acos((UPPER**2 + far**2 - LOWER**2) / (2 * UPPER * far))
    lower = atan2(x - UPPER * sin(upper), -(z + UPPER * cos(upper)))
    return upper, lower


class Walk(Node):
    def __init__(self):
        super().__init__('walk')
        self.out = self.create_publisher(Float64MultiArray, '${m}', 10)
        self.create_subscription(JointState, 'joint_states', self.on_joints, 10)
        self.start = None

    def goals(self, t):
        goal = {}
        grow = min(1.0, t / 2)      # begin with small steps
        for names, first, sign, left, phase, knee, (x, z) in LEGS:
            a = (2 * pi * STEPS * t + phase) % (2 * pi)
            if a < pi:      # in the air, from the back to the front
                along, up = -cos(a), LIFT * sin(a)
            else:           # on the floor, evenly back
                along, up = 1 - 2 * (a - pi) / pi, -0.01
            step = STRIDE / 2 * (1 - left * TURN)
            upper0, lower0 = bend(x, z, knee)
            upper, lower = bend(x + grow * step * along, z + grow * up, knee)
            turn = (0.0, upper0 - upper, upper - upper0 - lower + lower0)
            for i in range(3):
                goal[names[i]] = first[i] + sign[i] * turn[i]
        return goal

    def on_joints(self, msg):
        ${w}
        goal = self.goals(now - self.start)
${o?`        soon = self.goals(now - self.start + 0.01)
        angle = dict(zip(msg.name, msg.position))
        speed = dict(zip(msg.name, msg.velocity))
        data = []
        for name, most in MOTORS.items():
            wish = (soon[name] - goal[name]) / 0.01      # how fast the joint should be now
            pull = STIFF * (soon[name] - angle[name] + BRAKE * (wish - speed[name]))
            data.append(min(most, max(-most, pull)))
        self.out.publish(Float64MultiArray(data=data))`:"        self.out.publish(Float64MultiArray(data=[goal[name] for name in MOTORS]))"}
${u("Walk")}`}function R(s,m){let{motors:n}=s.ph,l=s.inverse.map(i=>`    (${i.map(f=>Number(f.toPrecision(4))).join(", ")}),`),[a,o]=[s.high,n.slice(0,4).map(i=>`(${t(i.lo)}, ${t(i.hi)})`)],r=n.length>4?` + [0.0] * ${n.length-4}`:"";return`${g("Lets a drone climb and sink, and keeps it level and above its place.",`from math import asin, atan2, cos, pi

`)}from nav_msgs.msg import Odometry
from std_msgs.msg import Float64MultiArray

LOW, HIGH = ${t(a)}, ${t(a+.5)}    # it flies between these heights, in metres
SECONDS = 6.0           # up and down again
LEVEL, BRAKE = 9.0, 5.0      # how it answers to a lean. Try a BRAKE of 1

# Which part every motor has in climbing, rolling, pitching and turning.
MIX = [
${l.join(`
`)}
]
LIMITS = [${o.join(", ")}]
G = 9.81


class Fly(Node):
    def __init__(self):
        super().__init__('fly')
        self.out = self.create_publisher(Float64MultiArray, '${m}', 10)
        self.create_subscription(Odometry, 'ground_truth', self.on_place, 10)
        self.start = None
        self.home = None

    def on_place(self, msg):
        ${w}
            self.home = msg.pose.pose.position
        p, q = msg.pose.pose.position, msg.pose.pose.orientation
        v, w = msg.twist.twist.linear, msg.twist.twist.angular
        roll = atan2(2 * (q.w * q.x + q.y * q.z), 1 - 2 * (q.x**2 + q.y**2))
        pitch = asin(max(-1.0, min(1.0, 2 * (q.w * q.y - q.z * q.x))))

        wave = (1 - cos(2 * pi * (now - self.start) / SECONDS)) / 2
        goal = LOW + (HIGH - LOW) * wave
        # Leaning forwards moves it ahead, and leaning to a side moves it there.
        ahead = max(-0.1, min(0.1, 0.05 * (self.home.x - p.x) - 0.1 * v.x))
        aside = max(-0.1, min(0.1, 0.05 * (self.home.y - p.y) - 0.1 * v.y))
        need = (
            G + 4 * (goal - p.z) - 4 * v.z,
            LEVEL * (-aside - roll) - BRAKE * w.x,
            LEVEL * (ahead - pitch) - BRAKE * w.y,
            -2 * w.z,
        )
        data = []
        for row, (least, most) in zip(MIX, LIMITS):
            push = sum(a * b for a, b in zip(row, need))
            data.append(min(most, max(least, push)))
        self.out.publish(Float64MultiArray(data=data${r}))
${u("Fly")}`}export{L as a,R as b};
