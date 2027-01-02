import{f as y,g as _,j as O}from"./chunk-K2FXX4GN.js";var f={laser:["Lidar","Measures distances",null,"scan"],timer:["Timer","Always the same speed",null,"twist"],approach:["Stop in front","Drives up to a wall and stops","scan","twist"],goal:["Drive to the flag","Finds a way around things to a place","scan","twist"],avoid:["Go around","Turns to the side with more room when something is near","scan","twist"],limit:["Speed limit","Never faster than this","twist","twist"],steer:["Steer","Adds a turn","twist","twist"],base:["Wheels","Drives the robot","twist",null]},ie={scan:"sensor_msgs/msg/LaserScan",twist:"geometry_msgs/msg/Twist"},A={laser:[],timer:[["speed","Speed (m/s)",-.9,1.2,.45],["yaw","Turn (rad/s)",-2,2,.45]],approach:[["distance","Stop at (m)",.45,2,.8],["gain","How eager (1/s)",.1,3,1.2]],goal:[["ahead","Flag: metres ahead of the start",-9,9,2.5],["left","Flag: metres to the left of it",-6,6,0],["speed","Speed (m/s)",.1,1,.6],["width","Room to each side (m)",.2,.7,.4]],avoid:[["distance","Turn when nearer than (m)",.5,2,.7],["speed","Speed (m/s)",.1,1,.6],["yaw","Turn (rad/s)",.3,2,1.25]],limit:[["speed","Never faster than (m/s)",.1,1.2,.65]],steer:[["yaw","Add (rad/s)",-2,2,.35]],base:[]},j={laser:"lidar",timer:"pacemaker",approach:"stop_in_front",goal:"to_the_flag",avoid:"go_around",limit:"speed_limit",steer:"steering",base:"wheels"},H=8,q=(e,n,t,a)=>({type:e,id:n,x:t,y:a,name:`${j[e]}_${n}`,topic:{laser:"/scan",base:"/cmd_vel"}[e]||`/step_${n}`,...Object.fromEntries(A[e].map(([s,,,,i])=>[s,i]))}),P=(e,n)=>({x:e%2?58:8,y:n<=4?e<2?12:58:3+25*Math.floor(e/2)}),B={wall:["Stop at a wall",["laser","approach","limit","base"],"runway"],flag:["Drive to a flag, around the boxes",["laser","goal","limit","base"],"yard"],around:["Wander without a bump",["laser","avoid","limit","base"],"yard"],circle:["Drive a circle",["timer","steer","base"],"empty"]},E=e=>{let{start:n,flag:t}=_[e];return{ahead:y(t[0]-n[0]),left:y(t[1]-n[1])}};function de(e){let[,n,t]=B[e],a=n.map((s,i)=>q(s,i+1,P(i,n.length).x,P(i,n.length).y));a.at(-2).topic="/cmd_vel";for(let s of a)s.type==="goal"&&Object.assign(s,E(t));return{nodes:a,edges:a.slice(1).map(s=>[s.id-1,s.id]),floor:t}}var K=/^\/[a-zA-Z_]\w*(\/[a-zA-Z_]\w*)*$/;function le({nodes:e,edges:n}){let t=(r,p=null)=>({error:r,at:p});if(!e.length)return t("Put a Lidar or a Timer on the board first.");let a=e.filter(r=>!f[r.type][2]);if(!a.length)return t("Something has to begin: add a Lidar or a Timer.");if(a.length>1)return t("Only one block can begin. Remove a Lidar or a Timer.",a[1].id);let s=e.filter(r=>r.type==="base");if(!s.length)return t("Nothing moves the robot yet: add the Wheels.");if(s.length>1)return t("The robot has its wheels already. Remove one block.",s[1].id);for(let r of e){if(!/^[a-zA-Z_]\w*$/.test(r.name))return t("A name has only letters, digits and _.",r.id);if(e.some(p=>p!==r&&p.name===r.name))return t("Two blocks have the same name.",r.id);if(!K.test(r.topic))return t("A topic begins with /, as in /cmd_vel.",r.id);if(["/odom","/rosout","/parameter_events","/tf"].includes(r.topic))return t(`${r.topic} is used by ROS 2 itself. Take another name.`,r.id)}let i=[],o=a[0];for(;o;){if(i.includes(o))return t("The messages go round in a circle. Remove a line.",o.id);if(i.push(o),o.type==="base")break;let r=e.find(p=>p.id===n.find(m=>m[0]===o.id)?.[1]);if(!r)return t(`${f[o.type][0]} sends messages, and nobody gets them. Draw a line.`,o.id);if(f[o.type][3]!==f[r.type][2])return t('Distances are not a speed. Put "Drive to the flag", "Go around" or "Stop in front" between them.',r.id);if(r.type==="base"&&r.topic!==o.topic)return t(`The wheels listen to ${r.topic}, but the messages are on ${o.topic}.`,r.id);o=r}let d=e.find(r=>!i.includes(r));if(d)return t(`${f[d.type][0]} is not connected.`,d.id);let l=i.slice(0,-1).map(r=>r.topic),c=l.findIndex((r,p)=>l.indexOf(r)!==p);return c>=0?t(`Two blocks send on ${l[c]}. Each needs its own topic.`,i[c].id):{chain:i}}function ce(e){if(!Array.isArray(e?.nodes)||!Array.isArray(e.edges))return null;let n=new Set,t=e.nodes.slice(0,H).filter(o=>Object.hasOwn(f,o?.type)&&Number.isSafeInteger(o.id)&&o.id>0&&o.id<1e6).filter(o=>!n.has(o.id)&&n.add(o.id)).map(o=>{let d=(r,p,m,u)=>Number.isFinite(r)?Math.min(m,Math.max(p,r)):u,l=q(o.type,o.id,d(o.x,0,66,8),d(o.y,0,80,8)),c=o.type==="avoid"?{...o,yaw:Math.abs(o.yaw)}:o;for(let[r,,p,m,u]of A[o.type])l[r]=d(c[r],p,m,u);return typeof o.name=="string"&&(l.name=o.name.slice(0,48)),typeof o.topic=="string"&&(l.topic=o.topic.slice(0,80)),l}),[a,s]=[new Set,new Set],i=e.edges.filter(o=>Array.isArray(o)&&n.has(o[0])&&n.has(o[1])&&o[0]!==o[1]).filter(([o,d])=>!a.has(o)&&!s.has(d)&&a.add(o)&&s.add(d)).map(([o,d])=>[o,d]);return{nodes:t,edges:i,...Object.hasOwn(_,e.floor??"")&&{floor:e.floor}}}var z=.7,L=e=>e.some(n=>n.type==="avoid")?z:0;function Y(e,n=0){let t=Math.round(n*e.length/(2*Math.PI)),a=1/0;for(let s=-t;s<=t;s++)a=Math.min(a,e.at(s));return a}var $=72,I=2*Math.PI/$,v=e=>Math.atan2(Math.sin(e),Math.cos(e));function G(e){let n=new Array($).fill(1/0);return e.forEach((t,a)=>{let s=Math.round(a*$/e.length)%$;n[s]=Math.min(n[s],t)}),n}var N=(e,n)=>{let t=0;for(let a=1;a<=18;a++)t+=Math.min(3,e.at(n*a));return t/18};function Z(e,n,t,a,s){let i=null;for(let o=-1;o<$;o++){let d=o<0?n:o*I;if(e.some((r,p)=>{let m=p*I-d,u=r*Math.cos(m);return u>0&&u<t&&Math.abs(r*Math.sin(m))<s}))continue;let c=Math.abs(v(d-n))+.8*Math.abs(v(d-a));(!i||c<i.cost)&&(i={cost:c,a:v(d)})}return i&&i.a}function Q(e,n,t,a,s={}){switch(e.type){case"timer":return[e.speed,e.yaw];case"approach":return[Math.max(0,Math.min(1.2,(a.front-e.distance)*e.gain)),0];case"avoid":return a.front>e.distance?(s.side=0,[e.speed,0]):(s.side||=N(a.near,1)>=N(a.near,-1)?1:-1,[0,s.side*e.yaw]);case"goal":{let{x:i,y:o,yaw:d}=a.pose||{x:0,y:0,yaw:0},l=Math.hypot(e.ahead-i,e.left-o);if(s.there=l<.2,s.there)return[0,0];let c=Math.atan2(e.left-o,e.ahead-i)-d,r=s.last===void 0?c:s.last-d,p=Z(a.near,c,Math.min(1,l),r,e.width);return s.last=p===null?void 0:p+d,p===null?[0,.9]:[e.speed*Math.max(0,1-Math.abs(p)/.9),Math.max(-1.5,Math.min(1.5,2*p))]}case"limit":return[Math.max(-e.speed,Math.min(e.speed,n)),t];case"steer":return[n,Math.min(3.14,Math.max(-3.14,t+e.yaw))];default:return[n,t]}}function U(e,n,t=null,a=new Map){let s={front:Y(n,L(e)),near:n.length?G(n):[],pose:t},[i,o]=[0,0],d=e.slice(0,-1).map(l=>(a.has(l.id)||a.set(l.id,{}),[i,o]=Q(l,i,o,s,a.get(l.id)),l.type==="laser"?{front:s.front}:{v:i,w:o}));return{v:i,w:o,lines:d}}function me(e){let n=e.find(a=>a.type==="approach"),t=e.find(a=>a.type==="goal");return["runway","depot","yard"].map(a=>{let s=new O(_[a]),i=t?e.map(m=>m===t?{...m,...E(a)}:m):e,o=new Map,d=()=>!!t&&!!o.get(t.id)?.there,l=s.front,c=0;for(let m=0;m<(t?400:160)&&!d();m++){let{v:u,w:S}=U(i,s.scan,s.pose,o);s.command(u,S);for(let M=0;M<5;M++)s.tick();l=Math.min(l,s.front),c=Math.abs(u)<.025&&Math.abs(S)<.025&&!s.hit?c+1:0}let r=n?Math.abs(s.front-n.distance):0,p=s.hits?"It bumped into something":s.distance<.1?"It did not move":t?d()?`It reached the flag in ${Math.round(s.time)} seconds`:"It did not reach the flag":n?c>5&&r<.06?"It stopped at the right place":"It is not there yet":"No bump";return{id:a,says:p,good:!s.hits&&s.distance>=.1&&(!t||d())&&(!n||c>5&&r<.06),travel:y(s.distance),nearest:y(l),hits:s.hits,trace:s.trace,flag:t?_[a].flag:null}})}var w=e=>Number.isInteger(e)?e.toFixed(1):String(y(e,3)),h=(e,...n)=>e.some(t=>n.includes(t.type));function x(e,n){let t=i=>w(e[i]),a=()=>e.yaw<0?`(${t("yaw")})`:t("yaw"),s=(i,o)=>`${t(i)} - ${o}`;return(n?{timer:()=>[`v = ${t("speed")};`,`w = ${t("yaw")};`],approach:()=>[`v = std::max(0.0, std::min(1.2, (front - ${t("distance")}) * ${t("gain")}));`,"w = 0.0;"],avoid:()=>[`if (front > ${t("distance")}) {`,"  side_ = 0;",`  v = ${t("speed")};`,"} else {","  if (side_ == 0) {  // choose a side once, and keep to it","    side_ = room(near, 1) >= room(near, -1) ? 1 : -1;","  }",`  w = side_ * ${t("yaw")};`,"}"],goal:()=>[`const double away = std::hypot(${s("ahead","x_")}, ${s("left","y_")});`,`const double want = std::atan2(${s("left","y_")}, ${s("ahead","x_")}) - yaw_;`,"const double last = last_ ? *last_ - yaw_ : want;",`const auto a = free_way(near, want, std::min(1.0, away), last, ${t("width")});`,"last_ = a ? std::optional<double>(*a + yaw_) : std::nullopt;","if (away < 0.2) {",'  RCLCPP_INFO_ONCE(get_logger(), "I am at the flag");  // and v and w stay 0',"} else if (!a) {","  w = 0.9;  // no way is free: look around","} else {",`  v = ${t("speed")} * std::max(0.0, 1.0 - std::abs(*a) / 0.9);`,"  w = std::max(-1.5, std::min(1.5, 2.0 * *a));","}"],limit:()=>[`v = std::max(-${t("speed")}, std::min(${t("speed")}, v));`],steer:()=>[`w = std::max(-3.14, std::min(3.14, w + ${a()}));`]}:{timer:()=>[`v = ${t("speed")}`,`w = ${t("yaw")}`],approach:()=>[`v = max(0.0, min(1.2, (front - ${t("distance")}) * ${t("gain")}))`,"w = 0.0"],avoid:()=>[`if front > ${t("distance")}:`,"    self.side = 0",`    v, w = ${t("speed")}, 0.0`,"else:","    if self.side == 0:  # choose a side once, and keep to it","        self.side = 1 if room(near, 1) >= room(near, -1) else -1",`    v, w = 0.0, self.side * ${t("yaw")}`],goal:()=>["x, y, yaw = self.pose",`away = math.hypot(${s("ahead","x")}, ${s("left","y")})`,`want = math.atan2(${s("left","y")}, ${s("ahead","x")}) - yaw`,"last = want if self.last is None else self.last - yaw",`a = free_way(near, want, min(1.0, away), last, ${t("width")})`,"self.last = None if a is None else a + yaw","if away < 0.2:","    v, w = 0.0, 0.0","    self.get_logger().info('I am at the flag', once=True)","elif a is None:","    v, w = 0.0, 0.9  # no way is free: look around","else:",`    v = ${t("speed")} * max(0.0, 1.0 - abs(a) / 0.9)`,"    w = max(-1.5, min(1.5, 2.0 * a))"],limit:()=>[`v = max(-${t("speed")}, min(${t("speed")}, v))`],steer:()=>[`w = max(-3.14, min(3.14, w + ${a()}))`]})[e.type]()}var b={timer:()=>"Ten times a second, always the same speed.",approach:e=>`The further away the wall is, the faster it drives. At ${w(e.distance)} m the speed is 0. People call this a **P controller**.`,avoid:e=>`It looks ahead, and 40 degrees to both sides. The way is free: go straight on. Something is nearer than ${w(e.distance)} m: stop, and turn to the side with more room. It keeps that side until the way is free. Otherwise it would change its mind in every corner and never get out. It has no goal: it only wanders.`,goal:e=>`The flag is ${w(e.ahead)} m ahead of the start and ${w(Math.abs(e.left))} m to the ${e.left<0?"right":"left"}. It measures how far away the flag is, and in which direction. Then it asks for the free direction that is nearest to it. Driving straight is fast, and the more it has to turn, the slower it gets. It remembers its last direction, so it does not swing between left and right in front of a box.`,limit:e=>`Whatever comes in, no more than ${w(e.speed)} m/s goes out. Backwards, too.`,steer:()=>"The speed stays the same, and the turn gets something added."},X="A scan is a list of distances, all the way round. `angle_min` says where the list begins, and `angle_increment` how far it is to the next beam, so this works with every lidar. If no value makes sense, it says 0, and the robot stops.",J="Every lidar has another number of beams. This makes 72 directions out of them, 5 degrees apart, and keeps the nearest thing in each.",V="Which side has more room? It adds up the distances from straight ahead to the side.",ee="The heart of it. It tries the direction of the flag, and then all 72 others. A way is free when the whole width of the robot fits. Of all the free ways, it takes the one that is nearest to the flag and to its last direction. This sees one metre far. Out of a dead end it does not always find. For that, a robot needs a [map and a planner](#concepts/navigation).",k=e=>[h(e,"approach","avoid")&&{py:`def ahead(scan, side=0.0):
    """The nearest thing in front, up to this angle (in radians) to both sides."""
    step = scan.angle_increment
    middle = round(-scan.angle_min / step)
    wide = round(side / step)
    beams = [scan.ranges[(middle + i) % len(scan.ranges)] for i in range(-wide, wide + 1)]
    good = [d for d in beams if d >= scan.range_min]
    return min(good, default=0.0)  # no good value: better stop
`,cpp:`// The nearest thing in front, up to this angle (in radians) to both sides.
double ahead(const LaserScan & scan, double side = 0.0)
{
  const int n = static_cast<int>(scan.ranges.size());
  const int middle = static_cast<int>(std::lround(-scan.angle_min / scan.angle_increment));
  const int wide = static_cast<int>(std::lround(side / scan.angle_increment));
  double near = std::numeric_limits<double>::infinity();
  bool good = false;
  for (int i = middle - wide; i <= middle + wide; ++i) {
    const double d = scan.ranges[((i % n) + n) % n];
    if (d >= scan.range_min) {
      near = std::min(near, d);
      good = true;
    }
  }
  return good ? near : 0.0;  // no good value: better stop
}
`,note:X},h(e,"avoid","goal")&&{py:`def sectors(scan):
    """The nearest thing in each of 72 directions. The first one is straight ahead, then left."""
    near = [math.inf] * 72
    for i, d in enumerate(scan.ranges):
        if d >= scan.range_min:
            k = round(math.degrees(scan.angle_min + i * scan.angle_increment) / 5) % 72
            near[k] = min(near[k], d)
    return near
`,cpp:`// The nearest thing in each of 72 directions. The first one is straight ahead, then left.
std::array<double, 72> sectors(const LaserScan & scan)
{
  std::array<double, 72> near;
  near.fill(std::numeric_limits<double>::infinity());
  for (std::size_t i = 0; i < scan.ranges.size(); ++i) {
    const double d = scan.ranges[i];
    if (d >= scan.range_min) {
      const double angle = scan.angle_min + i * scan.angle_increment;
      const int k = (static_cast<int>(std::lround(angle / STEP)) % 72 + 72) % 72;
      near[k] = std::min(near[k], d);
    }
  }
  return near;
}
`,note:J},h(e,"avoid")&&{py:`def room(near, side):
    """How much room there is on one side (1: left, -1: right), counting 3 metres at most."""
    return sum(min(near[side * k % 72], 3.0) for k in range(1, 19))
`,cpp:`// How much room there is on one side (1: left, -1: right), counting 3 metres at most.
double room(const std::array<double, 72> & near, int side)
{
  double sum = 0.0;
  for (int k = 1; k <= 18; ++k) {
    sum += std::min(near[(side * k + 72) % 72], 3.0);
  }
  return sum;
}
`,note:V},h(e,"goal")&&{py:`def turn(a):
    """The same angle, between -pi and pi."""
    return math.atan2(math.sin(a), math.cos(a))


def free_way(near, want, far, last, width):
    """The free direction that is nearest to the wanted one, or None."""
    best = None
    for a in [want] + [math.radians(5 * i) for i in range(72)]:
        for k, d in enumerate(near):
            b = math.radians(5 * k) - a
            if 0.0 < d * math.cos(b) < far and abs(d * math.sin(b)) < width:
                break  # something stands in this way
        else:
            cost = abs(turn(a - want)) + 0.8 * abs(turn(a - last))
            if best is None or cost < best[0]:
                best = (cost, turn(a))
    return best and best[1]
`,cpp:`// The same angle, between -pi and pi.
double turn(double a) { return std::atan2(std::sin(a), std::cos(a)); }

// The free direction that is nearest to the wanted one, or nothing.
std::optional<double> free_way(
  const std::array<double, 72> & near, double want, double far, double last, double width)
{
  std::optional<double> best;
  double least = std::numeric_limits<double>::infinity();
  for (int i = -1; i < 72; ++i) {
    const double a = i < 0 ? want : i * STEP;
    bool free = true;
    for (int k = 0; k < 72 && free; ++k) {
      const double b = k * STEP - a;
      const double ahead = near[k] * std::cos(b);
      free = !(ahead > 0.0 && ahead < far && std::abs(near[k] * std::sin(b)) < width);
    }
    const double cost = std::abs(turn(a - want)) + 0.8 * std::abs(turn(a - last));
    if (free && cost < least) {
      least = cost;
      best = turn(a);
    }
  }
  return best;
}
`,note:ee}].filter(Boolean),D=e=>L(e)?`, ${z}`:"",g=(e,n)=>e.map(t=>t&&" ".repeat(n)+t).join(`
`),C=(e,n="")=>`${h(e,"avoid","goal")?`import math

`:""}import rclpy
${n}from rclpy.node import Node
${e[0].type==="laser"?`from rclpy.qos import qos_profile_sensor_data
`:""}from geometry_msgs.msg import Twist
${h(e,"goal")?`from nav_msgs.msg import Odometry
`:""}${e[0].type==="laser"?`from sensor_msgs.msg import LaserScan
`:""}
`,R=e=>[...h(e,"avoid")?["self.side = 0  # 1: turning left, -1: right, 0: not turning"]:[],...h(e,"goal")?["self.create_subscription(Odometry, '/odom', self.on_odom, 10)","self.pose = None  # where the robot is, seen from its start","self.last = None  # the direction it took last"]:[]],W=`
    def on_odom(self, msg):
        p, q = msg.pose.pose.position, msg.pose.pose.orientation
        yaw = math.atan2(2 * (q.w * q.z + q.x * q.y), 1 - 2 * (q.y * q.y + q.z * q.z))
        self.pose = p.x, p.y, yaw
`,T=" `/odom` tells how far the robot has come since its start. An angle comes as a quaternion there, and one line makes a normal angle of it.",F=(e,n)=>[...h(e,"goal")?["if self.pose is None:","    return  # wait for the first /odom"]:[],...h(e,"approach","avoid")?[`front = ahead(${n}${D(e)})`]:[],...h(e,"avoid","goal")?[`near = sectors(${n})`]:[]];function te(e,n,t){let[a]=e,s=a.type==="laser",i=a.topic,o=e.at(-1).topic,d=e.filter(c=>b[c.type]),l=h(e,"goal");return[{code:C(e),note:`What the program needs: \`rclpy\` is ROS 2 for Python, and \`Twist\` is the message for a speed.${s?" `LaserScan` is what a lidar sends.":""}${l?" `Odometry` says where the robot is.":""}`},...k(e).map(c=>({code:`${c.py}
`,note:c.note})),{code:`class Pilot(Node):
    def __init__(self):
        super().__init__('${t}')
        self.pub = self.create_publisher(Twist, '${o}', 10)
${g([...R(e),s?`self.create_subscription(LaserScan, '${i}', self.drive, qos_profile_sensor_data)`:"self.create_timer(0.1, self.drive)"],8)}
${l?W:""}
    def drive(self${s?", scan":""}):
${s?g(F(e,"scan"),8):'        """Called by the timer."""'}`,note:s?`The node sends on \`${o}\` and listens to \`${i}\`. \`qos_profile_sensor_data\` are the settings for sensors. Without them, nothing arrives from most lidars.${l?T:""}`:`The node sends on \`${o}\`. The timer calls \`drive\` ten times a second.`},...d.map(c=>({code:`        # ${f[c.type][0]}
${g(x(c,!1),8)}`,note:`**${f[c.type][0]}.** ${b[c.type](c)}`})),{code:`        msg = Twist()
        msg.linear.x = v
        msg.angular.z = w
        self.pub.publish(msg)

`,note:"Forward is `linear.x`, in metres per second. Turning is `angular.z`, in radians per second. Positive means left."},{code:`def main():
    rclpy.init()
    try:
        rclpy.spin(Pilot())
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()`,note:"`spin` waits for messages and calls the function above for each of them, until you press Ctrl+C."}]}function se(e){let n=e.filter(a=>b[a.type]),t=a=>a.name.replace(/(^|_)([a-z0-9])/g,(s,i,o)=>o.toUpperCase()).replace(/^\d/,"N$&");return[{code:C(e,`from rclpy.executors import SingleThreadedExecutor
`),note:"The same as for one node, and an *executor*, which takes care of several nodes at once."},...k(e).map(a=>({code:`${a.py}
`,note:a.note})),...n.map(a=>{let s=e[e.indexOf(a)-1],i=s?s.type==="laser"?"scan":"twist":"timer",o={timer:"self.create_timer(0.1, self.step)",scan:`self.create_subscription(LaserScan, '${s?.topic}', self.step, qos_profile_sensor_data)`,twist:`self.create_subscription(Twist, '${s?.topic}', self.step, 10)`}[i],d={timer:['"""Called by the timer."""'],scan:F([a],"msg"),twist:["v, w = msg.linear.x, msg.angular.z"]}[i];return{code:`class ${t(a)}(Node):
    def __init__(self):
        super().__init__('${a.name}')
        self.pub = self.create_publisher(Twist, '${a.topic}', 10)
${g([...R([a]),o],8)}
${a.type==="goal"?W:""}
    def step(self${i==="timer"?"":", msg"}):
${g([...d,...x(a,!1)],8)}
        out = Twist()
        out.linear.x = v
        out.angular.z = w
        self.pub.publish(out)

`,note:`**${f[a.type][0]}.** ${b[a.type](a)} ${s?`It listens to \`${s.topic}\` and`:"It"} sends on \`${a.topic}\`, so you can look at this step alone: \`ros2 topic echo ${a.topic}\`.${a.type==="goal"?T:""}`}}),{code:`def main():
    rclpy.init()
    executor = SingleThreadedExecutor()
    for node in (${n.map(a=>`${t(a)}()`).join(", ")}${n.length===1?",":""}):
        executor.add_node(node)
    try:
        executor.spin()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()`,note:"All nodes run in one program. On a real robot, they could also be programs of their own, or run on different computers. The topics would stay the same."}]}function ae(e,n,t){let[a]=e,s=a.type==="laser",i=e.at(-1).topic,o=e.filter(m=>b[m.type]),[d,l]=[h(e,"goal"),h(e,"avoid")],c=["algorithm",(d||l)&&"array","chrono","cmath","limits","memory",d&&"optional"].filter(Boolean),r=[...h(e,"approach","avoid")?[`const double front = ahead(scan${D(e)});`]:[],...d||l?["const auto near = sectors(scan);"]:[]],p=["rclcpp::Publisher<Twist>::SharedPtr pub_;",s?"rclcpp::Subscription<LaserScan>::SharedPtr sub_;":"rclcpp::TimerBase::SharedPtr timer_;",...l?["int side_ = 0;  // 1: turning left, -1: right, 0: not turning"]:[],...d?["rclcpp::Subscription<Odometry>::SharedPtr odom_;","bool known_ = false;  // has the first /odom come?","double x_ = 0.0, y_ = 0.0, yaw_ = 0.0;  // where the robot is, seen from its start","std::optional<double> last_;  // the direction it took last"]:[]];return[{code:`${c.map(m=>`#include <${m}>`).join(`
`)}

#include "geometry_msgs/msg/twist.hpp"
${d?`#include "nav_msgs/msg/odometry.hpp"
`:""}#include "rclcpp/rclcpp.hpp"
${s?`#include "sensor_msgs/msg/laser_scan.hpp"
`:""}
using geometry_msgs::msg::Twist;
${d?`using nav_msgs::msg::Odometry;
`:""}${s?`using sensor_msgs::msg::LaserScan;
`:""}${d||l?`
constexpr double STEP = 5.0 * M_PI / 180.0;  // from one direction to the next
`:""}`,note:"What the program needs. `using` makes the long names shorter."},...k(e).map(m=>({code:m.cpp,note:m.note})),{code:`class Pilot : public rclcpp::Node
{
public:
  Pilot()
  : Node("${t}")
  {
    pub_ = create_publisher<Twist>("${i}", 10);
${d?`    odom_ = create_subscription<Odometry>(
      "/odom", 10, [this](const Odometry::ConstSharedPtr msg) { where(*msg); });
`:""}    ${s?`sub_ = create_subscription<LaserScan>(
      "${a.topic}", rclcpp::SensorDataQoS(),
      [this](const LaserScan::ConstSharedPtr scan) { drive(*scan); });`:"timer_ = create_wall_timer(std::chrono::milliseconds(100), [this]() { drive(); });"}
  }

private:
${d?`  void where(const Odometry & msg)
  {
    const auto & p = msg.pose.pose.position;
    const auto & q = msg.pose.pose.orientation;
    x_ = p.x;
    y_ = p.y;
    yaw_ = std::atan2(2 * (q.w * q.z + q.x * q.y), 1 - 2 * (q.y * q.y + q.z * q.z));
    known_ = true;
  }

`:""}  void drive(${s?"const LaserScan & scan":""})
  {
${d?`    if (!known_) {
      return;  // wait for the first /odom
    }
`:""}    double v = 0.0;
    double w = 0.0;${r.length?`
${g(r,4)}`:""}`,note:s?`The node sends on \`${i}\` and listens to \`${a.topic}\`. \`SensorDataQoS\` are the settings for sensors. Without them, nothing arrives from most lidars.${d?T:""}`:`The node sends on \`${i}\`. The timer calls \`drive\` ten times a second.`},...o.map(m=>({code:`    // ${f[m.type][0]}
${g(x(m,!0),4)}`,note:`**${f[m.type][0]}.** ${b[m.type](m)}`})),{code:`    Twist msg;
    msg.linear.x = v;
    msg.angular.z = w;
    pub_->publish(msg);
  }

${g(p,2)}
};
`,note:"Forward is `linear.x`, in metres per second. Turning is `angular.z`, in radians per second. Positive means left."},{code:`int main(int argc, char ** argv)
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<Pilot>());
  rclcpp::shutdown();
  return 0;
}`,note:"`spin` waits for messages and calls the function above for each of them, until you press Ctrl+C."}]}var pe={py:"Python",cpp:"C++",nodes:"Python, a node for each block"},[oe,ne]=["my_blocks","pilot"],he=(e,n="py")=>({py:te,cpp:ae,nodes:se})[n](e,oe,ne),fe=e=>`${e.map(n=>n.code).join(`
`)}
`;export{f as a,ie as b,A as c,H as d,q as e,P as f,B as g,E as h,de as i,le as j,ce as k,Y as l,G as m,Z as n,Q as o,U as p,me as q,pe as r,oe as s,ne as t,he as u,fe as v};
