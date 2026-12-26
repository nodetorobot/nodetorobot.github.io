import"./chunk-PFR67E7G.js";var $=(e,n,t=.002)=>Math.abs(e-n)<=t,p=(e,n)=>{for(let[t,s]of Object.entries(n))e.write(`~/code/${t}`,s);e.write("~/.bashrc",`cd ~/code
`)},d=(e,n)=>e.file(`~/code/${n}`)||"",a=(e,n,t,s=0)=>e.progs().some(r=>/^python3?$/.test(r.argv[0])&&r.argv[1]?.endsWith(n)&&r.code===s&&t.test(r.out)),c=(e,n,t)=>e.progs().some(s=>/pytest/.test(s.line)&&s.code===0&&new RegExp(`(^|\\D)${t} passed`).test(s.out)&&(!/\w+\.py/.test(s.line)||s.line.includes(n))),h=e=>`'${e.replace(/'/g,"'\\''")}'`,_=e=>e.trim().split(`
`).at(-1)?.slice(0,160)||"nothing",o=(e,n,t,s)=>{let r=d(e,n);if(!r)return!1;let f=r,g=[];for(let[m,b]of t){if(!m.test(f))return e.tell(`We also run ${n} with other values, and could not find the line to change. Keep the first lines of the file as they were.`),!1;f=f.replace(m,b),g.push(b)}let y=e.probe(`${n}${f}`,`cd ~/code; python3 -c ${h(f)}`);return y===null?!1:s(y)?!0:(e.tell(`Right for these values. But we also ran ${n} with ${g.map(m=>`\`${m}\``).join(" and ")}, and it printed \`${_(y)}\`. Let the program work it out from the variables.`),!1)},i=(e,n,t,s)=>{let r=e.probe(`${n}${d(e,n)}${t}`,`cd ~/code; python3 -c ${h(t)}`);return r===null?!1:s(r)?!0:(e.tell(`The visible tests pass, but we also tried ${n} with other values, and there it failed: \`${_(r)}\`. Look at the task again: does your code do that for every value?`),!1)},x=`from tools import clamp


def test_inside():
    assert clamp(0.3, 0.0, 0.5) == 0.3


def test_too_low():
    assert clamp(-1.0, 0.0, 0.5) == 0.0


def test_too_high():
    assert clamp(2.0, 0.0, 0.5) == 0.5
`,T=`import pytest
from tools import wheel_speeds


def test_straight():
    assert wheel_speeds(0.3, 0.0) == pytest.approx((0.3, 0.3))


def test_turn_left():
    left, right = wheel_speeds(0.0, 1.0)
    assert left == pytest.approx(-0.08)
    assert right == pytest.approx(0.08)


def test_wider_robot():
    left, right = wheel_speeds(0.2, 1.0, base=0.4)
    assert left == pytest.approx(0.0)
    assert right == pytest.approx(0.4)
`,F=`def clamp(value, low, high):
    """Keeps value between low and high."""
    # Write this one now.


def wheel_speeds(v, w, base=0.16):
    """Turns forward speed v and turning speed w into (left, right)."""
    # Write this one in the third step.
`,u=Array.from({length:360},(e,n)=>{let t=n*Math.PI/180,r=Math.min(2.4/Math.max(1e-6,Math.abs(Math.cos(t))),1.9/Math.max(1e-6,Math.abs(Math.sin(t))));return n>=53&&n<=61&&(r=.31+Math.abs(n-57)*.012),(n>=350||n<=3)&&(r=.82+(n+10)%360%7*.013),[12,13,140,141,233].includes(n)?"0.0":[100,101,300].includes(n)?"float('inf')":r.toFixed(2)}),R=`# One scan of a lidar: 360 distances in metres, one for each degree.
# Entry 0 looks straight ahead, and the index grows to the left.
ranges = [
${Array.from({length:36},(e,n)=>`    ${u.slice(n*10,n*10+10).join(", ")},`).join(`
`)}
]
`,K=e=>e.startsWith("f")?1/0:Number(e),D=e=>e.map(K).filter(n=>n>.1&&n<10),M=Math.min(...D([...u.slice(-20),...u.slice(0,21)])),B=`inf = float("inf")
ranges = [2.0] * 360
ranges[5] = 0.0
ranges[200] = inf
ranges[90] = 0.77
ranges[350] = 1.25
`,w=(e,n,t)=>{let s=d(e,n),r=e.probe(`odd ${n}${s}`,`mkdir -p /tmp/odd; cd /tmp/odd; echo ${h(B)} > scan.py; python3 -c ${h(s)}`);return r===null?!1:t(r)?!0:(e.tell(`Right for this scan. With a different scan, ${n} printed \`${_(r)}\`, and that is not what we expected. Work it out from the list.`),!1)},N=`"""A tiny message system for practice."""
listeners = {}


def subscribe(topic, callback):
    listeners.setdefault(topic, []).append(callback)


def publish(topic, message):
    for callback in listeners.get(topic, []):
        callback(message)


def play():
    """Sends the positions of a short drive: forward, and a little back."""
    for x in [0.0, 0.5, 1.0, 1.5, 1.25]:
        publish('pose', x)
`,k=`"""Calms a jumpy distance sensor: the middle one of the last few readings."""


class DistanceFilter:
    history = []

    def __init__(self, size=5, max_range=10.0):
        self.size = size
        self.max_range = max_range
        self.ignored = 0

    def good(self, value):
        return value > 0 and value <= self.max_range

    def add(self, value):
        """Takes a new reading and returns the filtered distance."""
        if self.good(value):
            self.history.append(value)
        else:
            self.ignored += 1
        if len(self.history) > self.size + 1:
            self.history.pop()
        return self.value()

    def value(self):
        """The middle of the last readings, or None if there are none."""
        middle = len(self.history) // 2
        return self.history.sort()[middle]

    def reset(self):
        history = []
`,v=`from filter import DistanceFilter


def test_one_reading():
    assert DistanceFilter().add(2.0) == 2.0


def test_the_middle_one_wins():
    f = DistanceFilter()
    f.add(1.0)
    f.add(9.0)  # a jump
    assert f.add(2.0) == 2.0


def test_only_the_last_readings_count():
    f = DistanceFilter(size=3)
    for d in [1.0, 1.0, 1.0, 5.0, 5.0]:
        result = f.add(d)
    assert result == 5.0


def test_two_filters_do_not_share():
    left = DistanceFilter()
    right = DistanceFilter()
    left.add(1.0)
    assert right.add(4.0) == 4.0


def test_nonsense_is_ignored():
    f = DistanceFilter()
    f.add(2.0)
    for bad in [None, float('nan'), float('inf'), 0.0, -1.0]:
        assert f.add(bad) == 2.0
    assert f.ignored == 5


def test_no_reading_yet():
    assert DistanceFilter().value() is None


def test_reset():
    f = DistanceFilter()
    f.add(3.0)
    f.reset()
    assert f.value() is None
    assert f.add(1.0) == 1.0
`,l={terms:1,py:!0,sourced:!1,keep:!0,views:["files"]},W={p1:{...l,open:"~/code/wheel.py",setup(e){p(e,{"wheel.py":`radius = 0.036  # of the wheel, in metres
turns = 12      # how often it turned

# Work out how far the robot drove. Call it distance and print it.
`,"sum.py":`reading = '41'  # the sensor sends text
limit = 5

print(reading + limit)
`})},steps:[{check:e=>e.progs().some(n=>/^python3?$/.test(n.argv[0])&&n.argv.length===1&&/0\.226/.test(n.out)&&n.code===0)},{check:e=>a(e,"wheel.py",/2\.71/)&&o(e,"wheel.py",[[/^radius *= *[\d.]+/m,"radius = 0.05"],[/^turns *= *\d+/m,"turns = 10"]],n=>$(parseFloat(/3\.1\d*/.exec(n)?.[0]??0),3.1416,.01))},{check:e=>a(e,"wheel.py",/^Kit drove 2\.71 m$/m)&&o(e,"wheel.py",[[/^radius *= *[\d.]+/m,"radius = 0.05"],[/^turns *= *\d+/m,"turns = 10"]],n=>/^Kit drove 3\.14 m$/m.test(n))},{check:e=>a(e,"sum.py",/^46$/m)&&o(e,"sum.py",[[/^reading *= *'41'/m,"reading = '7'"]],n=>/^12$/m.test(n))},{}]},p2:{...l,open:"~/code/battery.py",setup(e){p(e,{"battery.py":`level = 18  # percent

# Print "charge now" below 20, "ok" from 50 upwards, and "soon" in between.
`,"drain.py":`level = 100
minutes = 0

# Take 7 off level and add 10 to minutes, as long as level is above 20.

print(minutes)
`,"corners.py":`for i in range(4):
    print('corner', i)
`,"close.py":`distances = [1.20, 0.48, 0.95, 0.31, 2.40, 0.44, 0.50]
count = 0

# Count the distances that are smaller than 0.5.

print(count)
`,"broken.py":`for i in range(3):
print('forward')
    print('stop')
`,"forever.py":`import time

while True:
    print('looking around')
    time.sleep(0.5)
`})},steps:[{check:e=>a(e,"battery.py",/charge now|soon|ok/)&&[[18,"charge now"],[19,"charge now"],[20,"soon"],[49,"soon"],[50,"ok"],[90,"ok"]].map(([n,t])=>o(e,"battery.py",[[/^level *= *\d+/m,`level = ${n}`]],s=>s.trim()===t)).every(Boolean)},{views:["files"],check:e=>a(e,"drain.py",/^120$/m)&&o(e,"drain.py",[[/^level *= *\d+/m,"level = 60"]],n=>/^60$/m.test(n))},{check:e=>a(e,"corners.py",/corner 3/)},{},{check:e=>a(e,"close.py",/^3$/m)&&o(e,"close.py",[[/^distances *= *\[[^\]]*\]/m,"distances = [0.1, 0.2, 9.0, 0.49, 0.5, 0.3, 0.0]"]],n=>/^5$/m.test(n))},{check:e=>a(e,"broken.py",/^forward\nforward\nforward\nstop\n*$/)},{check:e=>a(e,"forever.py",/looking around/,130)||e.progs().some(n=>/forever\.py/.test(n.line)&&n.code!==null&&/looking around[\s\S]*KeyboardInterrupt/.test(n.out))}]},p3:{...l,open:"~/code/tools.py",setup(e){p(e,{"tools.py":F,"test_clamp.py":x,"test_wheels.py":T,"drive.py":`from tools import clamp

speed = 0.9
clamp(speed, 0.0, 0.4)
print('driving at', speed)
`})},steps:[{check:e=>c(e,"test_clamp.py",3)&&i(e,"tools.py",`from tools import clamp
print(clamp(7, -3, 5), clamp(-9, -3, 5), clamp(1.5, -3, 5), clamp(5, -3, 5))`,n=>/^5 -3 1\.5 5$/m.test(n))},{},{check:e=>c(e,"test_wheels.py",3)&&i(e,"tools.py",`from tools import wheel_speeds
a, b = wheel_speeds(0.5, -2.0, 0.3)
print(f'{a:.3f} {b:.3f}')`,n=>/^0\.800 0\.200$/m.test(n))},{check:e=>a(e,"drive.py",/^driving at 0\.4$/m)&&o(e,"drive.py",[[/^speed *= *0\.9/m,"speed = 0.25"]],n=>/^driving at 0\.25$/m.test(n))},{}]},p4:{...l,open:"~/code/look.py",setup(e){p(e,{"scan.py":R,"look.py":`from scan import ranges

print(len(ranges))   # how many entries
print(ranges[0])     # straight ahead
`,"nearest.py":`# Print the smallest distance and its index, like: 0.31 at 57
`,"front.py":`from scan import ranges

# Print the smallest good distance within 20 degrees of straight ahead.
`,"settings.py":`settings = {'name': 'Kit', 'max_speed': 0.4, 'wheels': 2}

# Set max_speed to 0.3 and add lidar with the value True.
# Then print each setting on its own line, like: name: Kit
`})},steps:[{check:e=>a(e,"look.py",/^360$/m)},{},{check:e=>a(e,"nearest.py",/0\.0 at 12\b/)},{check:e=>a(e,"nearest.py",/0\.31 at 57\b/)&&w(e,"nearest.py",n=>/0\.77 at 90\b/.test(n))},{check:e=>a(e,"front.py",new RegExp(`^${M}`,"m"))&&w(e,"front.py",n=>/1\.25/.test(n)&&!/0\.77/.test(n))},{check:e=>a(e,"settings.py",/^name: Kit\nmax_speed: 0\.3\nwheels: 2\nlidar: True$/m)&&o(e,"settings.py",[[/'wheels': 2/,"'wheels': 4, 'camera': 1"]],n=>/^wheels: 4\ncamera: 1\nlidar: True$/m.test(n))},{}]},p5:{...l,open:"~/code/battery.py",setup(e){p(e,{"battery.py":`class Battery:
    def __init__(self, capacity):
        self.capacity = capacity
        self.charge = capacity

    def use(self, amount):
        pass  # Take amount off self.charge, but never go below 0.

    def percent(self):
        pass  # Return the charge in percent of the capacity.
`,"test_battery.py":`from battery import Battery


def test_full():
    assert Battery(50).percent() == 100


def test_half():
    b = Battery(50)
    b.use(25)
    assert b.percent() == 50


def test_never_below_zero():
    b = Battery(10)
    b.use(99)
    assert b.charge == 0


def test_two_batteries():
    a = Battery(10)
    b = Battery(10)
    a.use(5)
    assert b.percent() == 100
`,"arm.py":`class Gripper:
    def open():
        print('open')


gripper = Gripper()
gripper.open()
`,"robot.py":`class Robot:
    def __init__(self, name):
        self.name = name
        self.x = 0.0

    def drive(self, metres):
        self.x += metres
`,"kit.py":`from robot import Robot


class Kit(Robot):
    # Write __init__ and wave here.
    pass
`,"test_kit.py":`from kit import Kit
from robot import Robot


def test_has_a_name():
    assert Kit().name == 'kit'


def test_drives_like_a_robot():
    k = Kit()
    k.drive(2.0)
    assert k.x == 2.0
    assert isinstance(k, Robot)


def test_waves():
    k = Kit()
    assert k.arm == 'folded'
    k.wave()
    assert k.arm == 'up'
`})},steps:[{},{check:e=>c(e,"test_battery.py",4)&&i(e,"battery.py",`from battery import Battery
b = Battery(80)
b.use(20)
b.use(40)
print(b.percent(), b.charge)
b.use(21)
print(b.percent())`,n=>/^25(\.0)? 20\n0(\.0)?$/m.test(n))},{check:e=>a(e,"arm.py",/^open$/m)},{check:e=>c(e,"test_kit.py",3)&&i(e,"kit.py",`import robot
robot.Robot.battery = 7
old = robot.Robot.__init__
def init(self, name):
    old(self, name)
    self.seen = name.upper()
robot.Robot.__init__ = init
from kit import Kit
k = Kit()
print(k.battery, k.seen, k.arm)`,n=>/^7 KIT folded$/m.test(n))},{}]},p6:{...l,open:"~/code/listen.py",setup(e){p(e,{"bus.py":N,"listen.py":`import bus

# Write on_pose(x) here, and subscribe it to 'pose'.

bus.play()  # sends the messages of a short test drive
`,"trip.py":`import bus


class Trip:
    def __init__(self):
        self.last = None
        self.distance = 0.0
        bus.subscribe('pose', self.on_pose)

    def on_pose(self, x):
        pass  # Add the way since the last position to self.distance.


if __name__ == '__main__':
    trip = Trip()
    bus.play()
    print(f'{trip.distance:.2f} m')
`,"test_trip.py":`import bus
import pytest
from trip import Trip


def test_nothing_yet():
    assert Trip().distance == 0.0


def test_first_message_is_no_way():
    t = Trip()
    t.on_pose(3.0)
    assert t.distance == 0.0


def test_there_and_back():
    t = Trip()
    for x in [0.0, 2.0, 1.0]:
        bus.publish('pose', x)
    assert t.distance == pytest.approx(3.0)
`,"readings.txt":`1.50
1.52
n/a
1.48

1.49
error 7
1.51
`,"average.py":`total = 0.0
count = 0

for line in open('readings.txt'):
    value = float(line)
    total += value
    count += 1

print(f'{total / count:.2f}')
`,"crash.py":`def speed(metres, seconds):
    return metres / seconds


def report(trips):
    for metres, seconds in trips:
        print(f'{speed(metres, seconds):.2f} m/s')


report([(1.0, 2.0), (0.5, 1.0), (0.3, 0.0)])
`,"lamp.py":`def switch(on):
    return 'lamp is on' if on else 'lamp is off'


print('testing the lamp')
`,"use.py":`from lamp import switch

print(switch(True))
`})},steps:[{check:e=>a(e,"listen.py",/at 0\.0\nat 0\.5\nat 1\.0\nat 1\.5\nat 1\.25/)&&i(e,"listen.py",`import bus
old = bus.play
bus.play = lambda: [bus.publish('pose', v) for v in (7.5, 8.5)]
exec(open('listen.py').read())`,n=>/at 7\.5\nat 8\.5/.test(n))},{},{views:["files"],check:e=>c(e,"test_trip.py",3)&&i(e,"trip.py",`import bus
from trip import Trip
t = Trip()
for x in (1.0, 4.0, -1.0):
    bus.publish('pose', x)
print(t.distance)`,n=>/^8\.0$/m.test(n))},{check:e=>a(e,"average.py",/^1\.50$/m)&&e.probe(`avg${d(e,"average.py")}`,`mkdir -p /tmp/a; cd /tmp/a; printf '4\\nx\\n2\\n\\n6\\n' > readings.txt; python3 -c ${h(d(e,"average.py"))}`)?.match(/^4\.00$/m)!=null},{check:e=>e.progs().some(n=>/crash\.py/.test(n.line)&&/ZeroDivisionError/.test(n.out))},{},{check:e=>a(e,"use.py",/^lamp is on\n*$/)&&i(e,"lamp.py",`import runpy
runpy.run_path('lamp.py', run_name='__main__')`,n=>/testing the lamp/.test(n))}]},p7:{...l,boss:!0,open:"~/code/filter.py",setup(e){p(e,{"filter.py":k,"test_filter.py":v})},steps:[{checks:[{ok:e=>c(e,"test_filter.py",7)&&d(e,"test_filter.py")===v},{ok:e=>d(e,"filter.py")!==k&&e.progs({all:!0}).some(n=>/pytest/.test(n.line))&&i(e,"filter.py",`from filter import DistanceFilter as F
f = F(size=4, max_range=3.0)
r = [f.add(x) for x in (2.0, 2.2, 3.5, 2.1, None, 3.0, 0.4, 0.5, 0.6)]
g = F()
g.add(1.0)
g.reset()
h = F(size=1)
h.add(5.0)
print(f.ignored, sorted(f.history), r[3], r[4], g.value(), h.add(6.0), len(h.history))`,n=>/^2 \[0\.4, 0\.5, 0\.6, 3\.0\] 2\.1 2\.1 None 6\.0 1$/m.test(n))}]}]}};export{W as default};
