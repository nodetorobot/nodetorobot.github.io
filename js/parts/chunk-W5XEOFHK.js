import{a as k,b as E,c as C,e as N,f as S,g as P,j as L,k as A,n as D}from"./chunk-ZRXTAZ7B.js";var q="/home/kit",O=s=>s.replace("~",q),y=[{pkg:"kit_lights",exe:"beacon",topic:"light",what:"light",words:["red","blue","green","white"]},{pkg:"kit_horn",exe:"horn",topic:"horn",what:"horn",words:["beep","honk","toot","tweet"]},{pkg:"kit_doors",exe:"doorbell",topic:"bell",what:"doorbell",words:["ding","dong","ring","chime"]},{pkg:"kit_display",exe:"greeter",topic:"display",what:"display",words:["hello","welcome","ready","bye"]},{pkg:"kit_flag",exe:"waver",topic:"flag",what:"flag",words:["left","right","up","down"]}],v=s=>s[0].toUpperCase()+s.slice(1),h=({exe:s,topic:e,what:t},o)=>`import rclpy
from rclpy.node import Node
from std_msgs.msg import String

WORD = '${o}'


class ${v(s)}(Node):
    def __init__(self):
        super().__init__('${s}')
        self.pub = self.create_publisher(String, '${e}', 10)
        self.create_timer(0.5, self.tick)
        self.get_logger().info(f'The ${t} says: {WORD}')

    def tick(self):
        self.pub.publish(String(data=WORD))


def main():
    rclpy.init()
    rclpy.spin(${v(s)}())


if __name__ == '__main__':
    main()
`,H=`source /opt/ros/lyrical/setup.bash
`,d=(...s)=>`# ~/.bashrc runs every time a new terminal opens.
${H}${s.map(e=>`${e}
`).join("")}cd ~/ros2_ws
`,$="source ~/ros2_ws/install/setup.bash",w=["rclpy","std_msgs"];function B(s,e){let t=new Map;for(let o of e)if(o.build){for(let n of o.of){let a=t.get(n);a.msgs?A(s,n,a.defs):S(s,n,{...a,base:O(o.build)})}if(o.bare){let n=`${O(o.build)}/install/${o.bare}/share`;s.write(`${n}/ament_index/resource_index/packages/${o.bare}`,""),s.write(`${n}/${o.bare}/package.xml`,s.file(`~/ros2_ws/src/${o.bare}/package.xml`))}P(s,O(o.build))}else U(s,o),t.set(o.py||o.msgs,o)}function U(s,e){if(e.py)N(s,e.py,e);else if(e.msgs)L(s,e.msgs,e.defs,e);else if(e.cpp)D(s,e.cpp,e);else if(e.cut){let t=s.file(e.cut);if(!t.includes(e.text))throw new Error(`${e.cut} does not contain ${e.text}`);s.write(e.cut,t.replace(e.text,""))}else e.move?(s.write(e.to,s.file(e.move)),s.fs.rm(O(e.move))):e.text===null?s.fs.rm(O(e.write)):s.write(e.write,e.text)}var G=(s,e)=>{s.s.heard={},s.g.tap("/cmd_vel",t=>{s.s.speed=t.linear?.x});for(let t of e)s.g.tap(`/${t}`,(o,n)=>{s.s.heard[t]={data:o.data,by:n.node.proc?.label||"",at:s.now}})},u=(s,e,t,o,n=k)=>{let a=s.s.heard?.[e];return!!a&&s.now-a.at<1500&&a.by.startsWith(`${n}/install/${t}/`)&&(o===void 0||a.data===o)},M=(s,e)=>s.probe(`${e} ${s.file("~/.bashrc")} ${s.s.asked||""}`,e)||"",j=(s,e)=>s.fs.exists(`${k}/install/${e}/share/${e}/hook/pythonpath_develop.sh`),W=(s,e,t)=>s.pubs("/cmd_vel").some(o=>o.count>0&&(o.node.proc?.label||"").startsWith(`${k}/install/${e}/`)&&Math.abs((s.s.speed??0)-t)<1e-6),R=(s,e)=>new RegExp(`<(depend|exec_depend|build_depend|run_depend)>\\s*${e}\\s*</`).test((s||"").replace(/<!--[^]*?-->/g,"")),x=(s,e)=>e[s.no%e.length],I=(s,e)=>{let t=s.pick(e);return[t,s.pick(e.filter(o=>o!==t))]},_=(s,e)=>[`ament_index/resource_index/packages/${e}`,`${e}/package.xml`].every(t=>s.fs.exists(`${k}/install/${e}/share/${t}`)),Y=s=>({family:"workspace",views:["files"],tabs:["files","graph","log"],py:!0,...s,setup(e){for(let t of s.lacks||[])e.sys.missing.add(`laptop:py:${t}`);G(e,s.heard||[]),B(e,s.past)},async ready(e){e.sys.ttys[0].submit(s.begin),await e.sys.sched.run(900)}}),T=(s,e)=>({c:`ros2 topic echo --once /${s} std_msgs/msg/String`,say:`data: ${e}`}),F={source:{area:"Not found",title:"Built, and nowhere to be found",line:"`colcon build` ends without an error, and `ros2 run` says: package not found.",make(s){let e=s.pick(y),t=s.pick(e.words),o=x(s,[!0,!1]),n=s.pick(["~/ros_ws","~/ros2ws","~/dev_ws"]);return{report:`**ROS 2 does not know the new package.** Yesterday \`colcon build\` ended without an error. Today I opened a new terminal, and it says that there is no \`${e.pkg}\`.`,goals:["The program runs","Every new terminal finds the package, too"],past:[{py:e.pkg,files:{[`${e.exe}.py`]:h(e,t)},entries:[[e.exe,e.exe]],deps:w},{build:"~/ros2_ws",of:[e.pkg]},{write:"~/.bashrc",text:o?d(`source ${n}/install/setup.bash`):d()}],open:`~/ros2_ws/src/${e.pkg}/${e.pkg}/${e.exe}.py`,proof:[T(e.topic,t),{c:`ros2 pkg prefix ${e.pkg}`,say:`/ros2_ws/install/${e.pkg}`}],begin:`ros2 run ${e.pkg} ${e.exe}`,heard:[e.topic],checks:[{ok:a=>u(a,e.topic,e.pkg,t)},{ok:a=>M(a,`ros2 pkg prefix ${e.pkg}`).includes(`${k}/install/${e.pkg}`)}],hints:["Is it really built? `ls ~/ros2_ws/install` shows it. And does this terminal know that folder? `echo $AMENT_PREFIX_PATH`",o?`The last line but one of \`~/.bashrc\` names a folder that does not exist: \`${n}\`.`:"`source ~/ros2_ws/install/setup.bash` tells this terminal. The same line in `~/.bashrc` tells every new one."],seq:[o?{t:1,c:`sed -i 's#${n}/#~/ros2_ws/#' ~/.bashrc`}:{t:1,c:`echo '${$}' >> ~/.bashrc`},{t:1,c:"source ~/.bashrc"},{t:1,c:`ros2 run ${e.pkg} ${e.exe}`}],debrief:`\`colcon build\` puts the result into \`install/\`, and tells nobody. A terminal knows only the folders in \`AMENT_PREFIX_PATH\`, and \`source install/setup.bash\` adds this one. ${o?`The line in \`~/.bashrc\` named \`${n}\`, and the only trace was one message at the start of the terminal.`:"The line was missing in `~/.bashrc`, so each new terminal had forgotten it."}`}}},script:{area:"Not found",title:"No executable found",line:"The file is in the package, the build is fine, and `ros2 run` cannot start it.",make(s){let e=s.pick(y),[t,o]=I(s,e.words),n=x(s,["none","module","function"]),a={...e,exe:"tester",topic:`${e.topic}_test`},i=(g,f)=>`            '${e.exe} = ${e.pkg}.${g}:${f}',
`,r=i(e.exe,"main"),c=`            'tester = ${e.pkg}.tester:main',
`,l={none:null,module:[e.exe,`${e.exe}_node`],function:[e.exe,e.exe,"start"]}[n];return{report:n==="none"?`**There is no such program.** \`${e.exe}.py\` is in the package, beside \`tester.py\`. \`colcon build\` had nothing to complain about. \`tester\` starts, and \`${e.exe}\` does not.`:`**It breaks before the first line.** \`colcon build\` had nothing to complain about, and \`ros2 pkg executables\` lists \`${e.exe}\`. But when I start it, I get a page full of text.`,goals:[`\`ros2 run ${e.pkg} ${e.exe}\` starts the program`],past:[{py:e.pkg,files:{[`${e.exe}.py`]:h(e,t),"tester.py":h(a,o)},entries:[["tester","tester"],...l?[l]:[]],deps:w},{build:"~/ros2_ws",of:[e.pkg]},{write:"~/.bashrc",text:d($)}],open:`~/ros2_ws/src/${e.pkg}/${e.pkg}/${e.exe}.py`,proof:[T(e.topic,t)],begin:`ros2 run ${e.pkg} ${e.exe}`,heard:[e.topic],checks:[{ok:g=>u(g,e.topic,e.pkg,t)}],hints:["Python programs become commands in `setup.py`, in the list `console_scripts`. Compare the line of `tester` with the other one.",n==="none"?`The list needs a second line: \`${r.trim()}\` Then build again.`:n==="module"?`The file is called \`${e.exe}.py\`. The line in \`setup.py\` says \`${e.exe}_node\`.`:`The function in \`${e.exe}.py\` is called \`main\`. The line in \`setup.py\` says \`start\`.`],seq:[{edit:`~/ros2_ws/src/${e.pkg}/setup.py`,from:l?i(l[1],l[2]||"main"):c,to:l?r:`${c}${r}`},{t:1,c:"colcon build"},{t:1,c:`ros2 run ${e.pkg} ${e.exe}`}],debrief:`\`ros2 run\` starts what is in \`install/${e.pkg}/lib/${e.pkg}\`. For Python, \`colcon\` writes a small script there for each line in \`console_scripts\`: *command = package.file:function*. ${n==="none"?"Without a line there is no script, and nobody warns you.":"Nobody checks while building whether the file and the function exist. You find out when the script runs."}`}}},launch:{area:"Not found",title:"The launch file is gone",line:"The launch file is in the package, and `ros2 launch` says that it is not.",make(s){let e=s.pick(y),t=s.pick(e.words),o=x(s,[!0,!1]),n=o?"kit_startup":e.pkg,a=`${e.topic}.launch.py`,i=h(e,"nothing").replace(`WORD = 'nothing'


`,`
`).replace("        self.pub = ",`        self.word = self.declare_parameter('word', 'nothing').value
        self.pub = `).replace("{WORD}","{self.word}").replace("data=WORD","data=self.word"),r=`import os

from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch_ros.actions import Node


def generate_launch_description():
    share = get_package_share_directory('${n}')
    return LaunchDescription([
        Node(
            package='${e.pkg}',
            executable='${e.exe}',
            output='screen',
            parameters=[os.path.join(share, 'config', '${e.topic}.yaml')],
        ),
    ])
`,c=`${e.exe}:
  ros__parameters:
    word: ${t}
`,l={py:e.pkg,files:{[`${e.exe}.py`]:i},entries:[[e.exe,e.exe]],deps:w},g=C(n,["ros2launch",e.pkg]).replace(`  <license>Apache-2.0</license>

`,`  <license>Apache-2.0</license>

  <buildtool_depend>ament_cmake</buildtool_depend>

`).replace("ament_python","ament_cmake"),f=`cmake_minimum_required(VERSION 3.20)
project(${n})

find_package(ament_cmake REQUIRED)

ament_package()
`,p=`~/ros2_ws/src/${n}`;return{report:`**The launch file does not exist, says ROS 2.** I can see it: \`${p}/launch/${a}\`. I built again, to be sure. It should start the ${e.what} with the word \u201C${t}\u201D, which is set in \`config/${e.topic}.yaml\`.`,goals:["The launch file starts the program",`The ${e.what} says \u201C${t}\u201D, as its settings want`],past:[o?l:{...l,launch:{[a]:r},config:{[`${e.topic}.yaml`]:c}},...o?[{write:`${p}/package.xml`,text:g},{write:`${p}/CMakeLists.txt`,text:f},{write:`${p}/launch/${a}`,text:r},{write:`${p}/config/${e.topic}.yaml`,text:c}]:[],{build:"~/ros2_ws",of:[e.pkg],bare:o?n:null},{write:"~/.bashrc",text:d($)}],open:`${p}/launch/${a}`,proof:[T(e.topic,t)],begin:`ros2 launch ${n} ${a}`,heard:[e.topic],checks:[{ok:m=>u(m,e.topic,e.pkg)&&m.nodes(/./).some(b=>b.proc?.fromLaunch)},{ok:m=>u(m,e.topic,e.pkg,t)&&m.nodes(/./).some(b=>b.proc?.fromLaunch)}],hints:[`ROS 2 does not look in \`src\`, only in \`install\`. What did the build put there? \`ls ~/ros2_ws/install/${n}/share/${n}\``,o?"`CMakeLists.txt` has to say what is installed, above `ament_package()`: `install(DIRECTORY launch config DESTINATION share/${PROJECT_NAME})`":"`setup.py` has to list them in `data_files`, one line for `launch` and one for `config`: `('share/' + package_name + '/launch', glob('launch/*')),`"],seq:[o?{edit:`${p}/CMakeLists.txt`,from:`ament_package()
`,to:`install(DIRECTORY launch config
  DESTINATION share/\${PROJECT_NAME})

ament_package()
`}:{edit:`${p}/setup.py`,from:`        ('share/' + package_name, ['package.xml']),
`,to:`        ('share/' + package_name, ['package.xml']),
        ('share/' + package_name + '/launch', glob('launch/*')),
        ('share/' + package_name + '/config', glob('config/*')),
`},{t:1,c:"colcon build"},{t:1,c:`ros2 launch ${n} ${a}`}],debrief:`\`ros2 launch\` looks in \`install/${n}/share/${n}\`. Programs get into \`install\` by themselves, all other files only if the package says so: ${o?"`install(DIRECTORY \u2026)` in `CMakeLists.txt`":"`data_files` in `setup.py`"}. The settings file was the second trap: without it, the program still starts, but with its own default values.`}}},message:{area:"Not found",title:"Nobody knows the new message",line:"There is a new `.msg` file, and ROS 2 has never heard of it.",make(s){let e=s.pick(["kit_msgs","robot_interfaces","depot_msgs"]),[t,o,n,a]=s.pick([["Battery",`uint8 percent
bool charging
`,"{percent: 80, charging: true}","battery"],["Shelf",`string label
int32 boxes
`,"{label: 'A7', boxes: 12}","shelf"],["Doorway",`float32 width
bool open
`,"{width: 0.9, open: true}","doorway"],["Wheel",`float32 speed
float32 current
`,"{speed: 4.5, current: 0.8}","wheel"]]),i=x(s,["list","group","style"]),r=t.toLowerCase(),c={"msg/Hello.msg":`string text
`},l=`~/ros2_ws/src/${e}`,g=i==="style"?r:t,f=m=>`cmake_minimum_required(VERSION 3.20)
project(${e})

find_package(ament_cmake REQUIRED)
find_package(rosidl_default_generators REQUIRED)

rosidl_generate_interfaces(\${PROJECT_NAME}
${m.map(b=>`  "msg/${b}.msg"
`).join("")})

ament_package()
`,p=`  <member_of_group>rosidl_interface_packages</member_of_group>
`;return{report:{list:`**ROS 2 says that the message does not exist.** I wrote \`msg/${t}.msg\`, right beside \`Hello.msg\`, and built the workspace. \`Hello\` works, \`${t}\` does not.`,group:`**The package with my first message cannot be built.** \`msg/${t}.msg\` is fine, and \`CMakeLists.txt\` lists it. The error mentions something in \`package.xml\`.`,style:`**The package with my first message cannot be built.** The file \`msg/${r}.msg\` is there, and \`CMakeLists.txt\` lists it.`}[i],goals:[`ROS 2 knows \`${e}/msg/${t}\``,`Such a message arrives on \`/${a}\``],terms:2,past:[{msgs:e,defs:c},...i==="list"?[{build:"~/ros2_ws",of:[e]},{write:`${l}/msg/${t}.msg`,text:o}]:[{write:`${l}/msg/Hello.msg`,text:null},{write:`${l}/msg/${g}.msg`,text:o},{write:`${l}/CMakeLists.txt`,text:f([g])},...i==="group"?[{cut:`${l}/package.xml`,text:p}]:[]],{write:"~/.bashrc",text:i==="list"?d($):d()}],open:`${l}/msg/${g}.msg`,proof:[{c:`source ~/ros2_ws/install/setup.bash && ros2 topic echo --once /${a}`,say:`${o.split(`
`)[0].split(" ")[1]}: `}],begin:i==="list"?`colcon build && ros2 interface show ${e}/msg/${t}`:"colcon build",checks:[{ok:m=>m.sys.types.has(`${e}/msg/${t}`)&&m.fs.exists(`${k}/install/${e}/share/${e}/msg/${t}.msg`)},{ok:m=>m.pubs(`/${a}`).some(b=>b.type===`${e}/msg/${t}`&&b.count>0)}],hints:[i==="list"?`A \`.msg\` file is only text. \`CMakeLists.txt\` lists the files from which code is made. Is \`${t}.msg\` among them?`:"Read the first lines of the error. They say what is missing, or which name is not allowed.",{list:`Add \`"msg/${t}.msg"\` to \`rosidl_generate_interfaces\`, build, and source \`install/setup.bash\` again.`,group:`\`package.xml\` needs this line: \`${p.trim()}\``,style:`The names of messages begin with a capital letter: \`${t}.msg\`. Rename the file, and change the line in \`CMakeLists.txt\`.`}[i]],seq:[...{list:[{edit:`${l}/CMakeLists.txt`,from:`  "msg/Hello.msg"
`,to:`  "msg/Hello.msg"
  "msg/${t}.msg"
`}],group:[{edit:`${l}/package.xml`,from:`  <exec_depend>rosidl_default_runtime</exec_depend>
`,to:`  <exec_depend>rosidl_default_runtime</exec_depend>
${p}`}],style:[{t:1,c:`mv src/${e}/msg/${r}.msg src/${e}/msg/${t}.msg`},{edit:`${l}/CMakeLists.txt`,from:`msg/${r}.msg`,to:`msg/${t}.msg`}]}[i],{t:1,c:"colcon build"},{t:1,c:"source install/setup.bash"},{t:1,c:`ros2 interface show ${e}/msg/${t}`},{t:1,c:`ros2 topic pub -r 2 /${a} ${e}/msg/${t} "${n}"`}],debrief:`From every \`.msg\` file, \`rosidl\` makes code for C, C++ and Python. It takes the files that \`CMakeLists.txt\` lists, it wants names like \`${t}\`, and \`package.xml\` has to say that the package belongs to the group \`rosidl_interface_packages\`. If you add one, you build again, and you source again.`}}},ignored:{area:"Not found",title:"One package is left out",line:"There are two packages in the workspace, and `colcon` does not build one of them.",make(s){let[e,t]=I(s,y),o=s.pick(e.words),n=x(s,["mark","inside","name"]),a="~/ros2_ws/src",i=n==="inside"?`${a}/${t.pkg}/${e.pkg}`:`${a}/${e.pkg}`;return{report:n==="name"?`**\`colcon\` complains about a file that is there.** \`${e.pkg}\` came from a colleague who works on Windows, and there it was built every day. Here, the build says \`can't copy 'package.xml'\`, and stops. I can see the file in the folder!`:`**The workspace has two packages, and \`colcon\` builds one.** \`${t.pkg}\` is ready every time. \`${e.pkg}\` is not even mentioned: no error, no warning.${n==="mark"?" It was finished in summer, and nobody touched it for a while.":" I made it yesterday with `ros2 pkg create`."}`,goals:["Both packages are built",`The program \`${e.exe}\` runs`],past:[{py:t.pkg,files:{[`${t.exe}.py`]:h(t,t.words[0])},entries:[[t.exe,t.exe]],deps:w},{py:e.pkg,files:{[`${e.exe}.py`]:h(e,o)},entries:[[e.exe,e.exe]],deps:w,...n==="inside"?{dir:`${k}/src/${t.pkg}`}:{}},...{mark:[{write:`${i}/COLCON_IGNORE`,text:""}],inside:[],name:[{move:`${i}/package.xml`,to:`${i}/Package.xml`}]}[n],{build:"~/ros2_ws",of:[t.pkg]},{write:"~/.bashrc",text:d($)}],open:`${i}/${e.pkg}/${e.exe}.py`,proof:[T(e.topic,o),{c:"colcon list",say:`${e.pkg}\\s`}],begin:"colcon build",heard:[e.topic],checks:[{ok:r=>_(r,e.pkg)&&_(r,t.pkg)},{ok:r=>u(r,e.topic,e.pkg,o)}],hints:[n==="name"?"`colcon list` shows what it takes each folder for. One of the two is only `(python)`, and not a ROS package. Compare both folders with `ls`, letter by letter.":"`colcon list` shows which packages it finds. How does it recognise one? Look in both folders with `ls -A`.",{mark:"A file with the name `COLCON_IGNORE` tells `colcon` to leave the folder out. Somebody forgot it there.",inside:`\`${e.pkg}\` is inside \`${t.pkg}\`. When \`colcon\` has found a package, it does not look inside it for another one.`,name:"The program looks for `package.xml`. On Linux, `Package.xml` is another name."}[n]],seq:[{t:1,c:{mark:`rm src/${e.pkg}/COLCON_IGNORE`,inside:`mv src/${t.pkg}/${e.pkg} src/`,name:`mv src/${e.pkg}/Package.xml src/${e.pkg}/package.xml`}[n]},{t:1,c:"colcon build"},{t:1,c:"source install/setup.bash"},{t:1,c:`ros2 run ${e.pkg} ${e.exe}`}],debrief:`\`colcon\` walks through the folders and takes every one with a \`package.xml\`. It does not look inside a package, and it skips a folder with the file \`COLCON_IGNORE\`. ${{mark:"People put it there to save time, and forget it.",inside:"So a package inside another one is invisible. That happens when you run `ros2 pkg create` in the wrong folder.",name:"Windows and macOS do not mind capital letters in names, Linux does. Without a `package.xml`, the folder was only an ordinary Python project for `colcon`, and `setup.py` then asked for the file."}[n]} Get used to \`colcon list\` before you search for the mistake in the code.`}}},stale:{area:"Out of date",title:"The old program runs on",line:"The file was changed, and the robot does what it did before.",make(s){let e=s.pick(y),[t,o]=I(s,e.words),n=`~/ros2_ws/src/${e.pkg}/${e.pkg}/${e.exe}.py`;return{report:`**The ${e.what} should say \u201C${o}\u201D, and it says \u201C${t}\u201D.** The word was changed yesterday in \`${e.exe}.py\`. I looked twice: the file is right. I started the program again, and the whole computer, too.`,goals:[`The ${e.what} says \u201C${o}\u201D`,"The next change in the file arrives without a build"],past:[{py:e.pkg,files:{[`${e.exe}.py`]:h(e,t)},entries:[[e.exe,e.exe]],deps:w},{build:"~/ros2_ws",of:[e.pkg]},{write:n,text:h(e,o)},{write:"~/.bashrc",text:d($)}],open:n,proof:[T(e.topic,o),{c:`sed -i "s/^WORD = .*/WORD = 'new'/" ${n} && timeout -s INT 5 ros2 run ${e.pkg} ${e.exe}`,say:`The ${e.what} says: new`}],begin:`ros2 run ${e.pkg} ${e.exe}`,heard:[e.topic],checks:[{ok:a=>u(a,e.topic,e.pkg,o)},{ok:a=>u(a,e.topic,e.pkg,o)&&j(a,e.pkg)}],hints:[`Which file runs? \`ros2 pkg prefix ${e.pkg}\` shows the folder. There is a copy in it, and \`colcon build\` makes a new one.`,"With `colcon build --symlink-install`, there is a link instead of a copy. Then a changed Python file takes effect at once. After the first build with links, source `install/setup.bash` again."],seq:[{stop:1},{t:1,c:"colcon build --symlink-install"},{t:1,c:"source install/setup.bash"},{t:1,c:`ros2 run ${e.pkg} ${e.exe}`}],debrief:"You write in `src/`, and `ros2 run` starts what is in `install/`. In between, `colcon build` makes the copy. With `--symlink-install` it makes links for Python files, so you save the build after every small change. The links lie in another folder, and that is why every open terminal has to source the workspace again after the first build with links. C++ has to be compiled in any case, and so do new files, messages and lines in `setup.py`."}}},inside:{area:"Out of date",title:"There are two of everything",line:"I change the file, I build, `colcon` says finished, and nothing changes.",make(s){let e=s.pick(y),[t,o]=I(s,e.words),n={py:e.pkg,files:{[`${e.exe}.py`]:h(e,o)},entries:[[e.exe,e.exe]],deps:w};return{report:`**I change the file, I build, \`colcon\` says \u201Cfinished\u201D, and the ${e.what} still says \u201C${t}\u201D.** It should say \u201C${o}\u201D. I have done it three times now.`,goals:[`The ${e.what} says \u201C${o}\u201D`,"There is one `install` folder, and it is beside `src`"],past:[{...n,files:{[`${e.exe}.py`]:h(e,t)}},{build:"~/ros2_ws",of:[e.pkg]},n,{build:"~/ros2_ws/src",of:[e.pkg]},{write:"~/.bashrc",text:d($)}],open:`~/ros2_ws/src/${e.pkg}/${e.pkg}/${e.exe}.py`,proof:[T(e.topic,o),{c:"ls ~/ros2_ws/src",say:`^${e.pkg}\\s*$`}],begin:`ros2 run ${e.pkg} ${e.exe}`,heard:[e.topic],checks:[{ok:a=>u(a,e.topic,e.pkg,o)},{ok:a=>_(a,e.pkg)&&!["build","install","log"].some(i=>a.fs.exists(`${k}/src/${i}`))}],hints:["Look at the folders: `ls ~/ros2_ws` and `ls ~/ros2_ws/src`. What does not belong in the second one?","Somebody ran `colcon build` in `src`. Remove `build`, `install` and `log` there, go one folder up, and build again."],seq:[{stop:1},{t:1,c:"ls ~/ros2_ws/src"},{t:1,c:"cd ~/ros2_ws/src && rm -r build install log"},{t:1,c:"cd ~/ros2_ws && colcon build"},{t:1,c:`ros2 run ${e.pkg} ${e.exe}`}],debrief:"`colcon` puts `build`, `install` and `log` into the folder in which you start it. In `src`, that makes a second workspace, and the terminal still knows the first one. Every build was fine, only in the wrong place. Go to the root of the workspace first: `cd ~/ros2_ws`."}}},overlay:{area:"Out of date",title:"An old copy is in the way",line:"The build is new and in the right place, and still the old program answers.",make(s){let e=s.pick(y),[t,o]=I(s,e.words),n=s.pick(["~/old_ws","~/course_ws","~/test_ws"]),a=x(s,[!0,!1]),i={py:e.pkg,files:{[`${e.exe}.py`]:h(e,o)},entries:[[e.exe,e.exe]],deps:w},r=`source ${n}/install/setup.bash`;return{report:`**The ${e.what} says \u201C${t}\u201D, and nobody wrote that.** In \`~/ros2_ws\` it says \u201C${o}\u201D, and I built it a minute ago, in the right folder.`,goals:[`The ${e.what} says \u201C${o}\u201D`,"Every new terminal takes the new program, too"],past:[{...i,files:{[`${e.exe}.py`]:h(e,t)},dir:`${O(n)}/src`},{build:n,of:[e.pkg]},i,{build:"~/ros2_ws",of:[e.pkg]},{write:"~/.bashrc",text:a?d($,r):d(r)}],open:`~/ros2_ws/src/${e.pkg}/${e.pkg}/${e.exe}.py`,proof:[T(e.topic,o),{c:`ros2 pkg prefix ${e.pkg}`,say:`/ros2_ws/install/${e.pkg}`}],begin:`ros2 run ${e.pkg} ${e.exe}`,heard:[e.topic],checks:[{ok:c=>u(c,e.topic,e.pkg,o)},{ok:c=>M(c,`ros2 pkg prefix ${e.pkg}`).includes(`${k}/install/${e.pkg}`)}],hints:[`Where does the program come from? \`ros2 pkg prefix ${e.pkg}\` tells you.`,`\`~/.bashrc\` sources \`${n}\`${a?" after `~/ros2_ws`, and the last one wins":", and not `~/ros2_ws`"}. Correct the file, then open a new terminal.`],seq:[{stop:1},{t:1,c:`ros2 pkg prefix ${e.pkg}`},{t:1,c:a?`sed -i '/${n.slice(2)}/d' ~/.bashrc`:`sed -i 's#${n}#~/ros2_ws#' ~/.bashrc`},{open:2},{t:2,c:`ros2 run ${e.pkg} ${e.exe}`}],debrief:"Workspaces lie on top of each other, like sheets of paper. ROS 2 takes the first package with the right name, and it begins with the workspace that was sourced last. That is useful: you can try a changed copy of an installed package. It is a trap if you forget it. `ros2 pkg prefix` always tells you which sheet lies on top. And sourcing adds, it never takes away: an old terminal keeps what it knew."}}},copy:{area:"Does not build",title:"Two packages, one name",line:"I only copied a package to make a second one. Now nothing can be built.",make(s){let e=s.pick(y),[t,o]=I(s,e.words),n=`${e.pkg}${s.pick(["_back","_two","_left"])}`,a=h(e,o).replace(`'${e.topic}', 10`,`'${e.topic}_two', 10`),i="~/ros2_ws/src";return{report:`**I only wanted a second ${e.what}.** So I copied the folder \`${e.pkg}\`, called the copy \`${n}\`, and changed the word and the topic in it. Now \`colcon\` builds nothing at all.`,goals:["Both packages are built",`The new one says \u201C${o}\u201D on \`/${e.topic}_two\``],past:[{py:e.pkg,files:{[`${e.exe}.py`]:h(e,t)},entries:[[e.exe,e.exe]],deps:w},{build:"~/ros2_ws",of:[e.pkg]},...[["package.xml",C(e.pkg,w)],["setup.py",E(e.pkg,[[e.exe,e.exe]])],["setup.cfg",`[develop]
script_dir=$base/lib/${e.pkg}
[install]
install_scripts=$base/lib/${e.pkg}
`],[`resource/${e.pkg}`,""],[`${e.pkg}/__init__.py`,""],[`${e.pkg}/${e.exe}.py`,a]].map(([r,c])=>({write:`${i}/${n}/${r}`,text:c})),{write:"~/.bashrc",text:d($)}],open:`${i}/${n}/package.xml`,proof:[T(`${e.topic}_two`,o),{c:"colcon list",say:`^${n}\\s`}],begin:"colcon build",heard:[e.topic,`${e.topic}_two`],checks:[{ok:r=>_(r,e.pkg)&&_(r,n)},{ok:r=>u(r,`${e.topic}_two`,n,o)}],hints:[`The name of a package is not the name of its folder. It is written in \`package.xml\`, and in four more places. \`grep -r ${e.pkg} ~/ros2_ws/src/${n}\` finds most of them.`,`\`package.xml\`, \`setup.py\` and \`setup.cfg\` contain the name. The inner folder and the file in \`resource\` are called after it, too: \`mv ${e.pkg} ${n}\``],seq:[{t:1,c:`cd ~/ros2_ws/src/${n}`},{t:1,c:`sed -i 's/${e.pkg}/${n}/g' package.xml setup.py setup.cfg`},{t:1,c:`mv ${e.pkg} ${n}`},{t:1,c:`mv resource/${e.pkg} resource/${n}`},{t:1,c:"cd ~/ros2_ws && colcon build"},{t:1,c:"source install/setup.bash"},{t:1,c:`ros2 run ${n} ${e.exe}`}],debrief:"A Python package carries its name in five places: `package.xml`, `setup.py`, `setup.cfg`, the inner folder and the file in `resource`. `colcon` compares the names in `package.xml`, and two equal ones stop everything, before the first package is built. It is quicker to make a new package with `ros2 pkg create` and to copy only the program into it."}}},header:{area:"Does not build",title:"The compiler does not find it",line:"The C++ program is right, and the compiler says: no such file or directory.",make(s){let[e,t]=s.pick([["kit_motion","nudge"],["kit_drive","creep"],["kit_base","inch"]]),o=s.pick(["0.1","0.2","0.3"]),n=x(s,["link","install"]),a=`~/ros2_ws/src/${e}`,i=`#include <chrono>
#include <memory>

#include "geometry_msgs/msg/twist.hpp"
#include "rclcpp/rclcpp.hpp"

class ${v(t)} : public rclcpp::Node
{
public:
  ${v(t)}() : Node("${t}")
  {
    pub_ = create_publisher<geometry_msgs::msg::Twist>("cmd_vel", 10);
    timer_ = create_wall_timer(std::chrono::milliseconds(200), [this]() {
      geometry_msgs::msg::Twist msg;
      msg.linear.x = ${o};
      pub_->publish(msg);
    });
    RCLCPP_INFO(get_logger(), "Driving with ${o} m/s");
  }

private:
  rclcpp::Publisher<geometry_msgs::msg::Twist>::SharedPtr pub_;
  rclcpp::TimerBase::SharedPtr timer_;
};

int main(int argc, char ** argv)
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<${v(t)}>());
  rclcpp::shutdown();
  return 0;
}
`,r=n==="link"?["rclcpp"]:["rclcpp","geometry_msgs"],c=`
install(TARGETS ${t} DESTINATION lib/\${PROJECT_NAME})
`;return{cpp:!0,report:n==="link"?"**The compiler does not know `Twist`.** The program is copied from the documentation, letter by letter. `geometry_msgs` is installed, `ros2 interface show geometry_msgs/msg/Twist` proves it.":"**It compiles, and then it is gone.** `colcon build` ends without an error, and `ros2 run` says that there is no such program.",goals:n==="link"?["The program is built, and drives with the right speed","`package.xml` names what the program needs"]:["`ros2 run` finds the program",`It sends ${o} m/s on \`/cmd_vel\``],past:[{cpp:e,files:{[`src/${t}.cpp`]:i},deps:r,execs:{[t]:`src/${t}.cpp`}},...n==="install"?[{cut:`${a}/CMakeLists.txt`,text:c}]:[],{write:"~/.bashrc",text:d()}],open:`${a}/src/${t}.cpp`,proof:[{c:"ros2 topic echo --once /cmd_vel geometry_msgs/msg/Twist",say:`x: ${o}\\b`}],begin:n==="link"?"colcon build":`colcon build && source install/setup.bash && ros2 run ${e} ${t}`,patience:200,checks:n==="link"?[{ok:l=>W(l,e,Number(o))},{ok:l=>R(l.file(`${a}/package.xml`),"geometry_msgs")&&_(l,e)}]:[{ok:l=>l.fs.exists(`${k}/install/${e}/lib/${e}/${t}`)},{ok:l=>W(l,e,Number(o))}],hints:n==="link"?["That a package is installed is not enough. `CMakeLists.txt` has to say that this program uses it. How does it do that for `rclcpp`?","Two lines in `CMakeLists.txt`: `find_package(geometry_msgs REQUIRED)`, and `geometry_msgs::geometry_msgs` in `target_link_libraries`. And one in `package.xml`: `<depend>geometry_msgs</depend>`"]:[`The program is there, in \`~/ros2_ws/build/${e}\`. \`ros2 run\` looks in \`install/${e}/lib/${e}\`.`,`\`CMakeLists.txt\` has to say where it goes, above \`ament_package()\`: \`${c.trim()}\``],seq:n==="link"?[{edit:`${a}/CMakeLists.txt`,from:`find_package(rclcpp REQUIRED)
`,to:`find_package(rclcpp REQUIRED)
find_package(geometry_msgs REQUIRED)
`},{edit:`${a}/CMakeLists.txt`,from:"PUBLIC rclcpp::rclcpp)",to:"PUBLIC rclcpp::rclcpp geometry_msgs::geometry_msgs)"},{edit:`${a}/package.xml`,from:`  <depend>rclcpp</depend>
`,to:`  <depend>rclcpp</depend>
  <depend>geometry_msgs</depend>
`},{t:1,c:"colcon build"},{t:1,c:"source install/setup.bash"},{t:1,c:`ros2 run ${e} ${t}`}]:[{edit:`${a}/CMakeLists.txt`,from:`
ament_package()
`,to:`${c}
ament_package()
`},{t:1,c:"colcon build"},{t:1,c:`ros2 run ${e} ${t}`}],debrief:n==="link"?"A C++ program needs three things for each package it uses: `find_package` finds it, `target_link_libraries` tells the compiler where its headers are, and `<depend>` in `package.xml` tells `colcon` and `rosdep`. If one is missing, the error names a file that does exist, just not where the compiler looks.":"`add_executable` makes the program in `build/`. It gets into `install/` only with `install(TARGETS \u2026 DESTINATION lib/${PROJECT_NAME})`, and `ros2 run` looks nowhere else. The build cannot know that you wanted it, so there is no warning."}}},order:{area:"Dependencies",title:"It builds on my friend's computer",line:"The same workspace builds on one computer and fails on another.",make(s){let e=s.pick(["kit_msgs","robot_msgs","shared_msgs"]),t=s.pick(["arm_msgs","door_msgs","dock_msgs","cart_msgs"]),[o,n]=s.pick([["Battery",`uint8 percent
bool charging
`],["Place",`float64 x
float64 y
`],["Label",`string text
int32 number
`]]),a=`${v(t.split("_")[0])}State`,i=`  <depend>${e}</depend>
`;return{report:`**On my friend's computer it builds. Here it fails.** The files are the same, from the same Git repository. The package \`${e}\` lies right beside \`${t}\`, and still it cannot be found.`,goals:["Both packages are built",`\`${t}\` says in \`package.xml\` what it needs`],past:[{msgs:e,defs:{[`msg/${o}.msg`]:n}},{msgs:t,defs:{[`msg/${a}.msg`]:`${e}/${o} ${o.toLowerCase()}
string state
`},deps:[e]},{cut:`~/ros2_ws/src/${t}/package.xml`,text:i},{write:"~/.bashrc",text:d()}],open:`~/ros2_ws/src/${t}/msg/${a}.msg`,proof:[{c:"rm -r build install log && colcon build",say:"2 packages finished",secs:150}],begin:"colcon build",checks:[{ok:r=>_(r,e)&&_(r,t)&&r.sys.types.has(`${t}/msg/${a}`)},{ok:r=>_(r,t)&&R(r.file(`~/ros2_ws/src/${t}/package.xml`),e)}],hints:[`In which order does \`colcon\` build? It starts \`${t}\` although \`${e}\` is not ready yet. Where could it read that one needs the other?`,`\`CMakeLists.txt\` tells CMake, \`package.xml\` tells \`colcon\`. This line is missing there: \`${i.trim()}\``],seq:[{t:1,c:"colcon graph"},{edit:`~/ros2_ws/src/${t}/package.xml`,from:`  <buildtool_depend>rosidl_default_generators</buildtool_depend>
`,to:`${i}  <buildtool_depend>rosidl_default_generators</buildtool_depend>
`},{t:1,c:"colcon build"}],debrief:`\`colcon\` reads only \`package.xml\` to find the order. Without the line it began with both at once, and \`${t}\` looked for \`${e}\` before that was built. On your friend's computer \`${e}\` had been built and sourced at some point before, so nobody noticed. The test for a workspace is a build from nothing: \`rm -r build install log\`, then \`colcon build\` in a new terminal.`}}},needs:{area:"Dependencies",title:"It runs everywhere but here",line:"The program works on the old laptop. On the new one, Python does not find a module.",make(s){let[e,t]=x(s,[["none","tf_transformations"],["wrong","python3-serial"],["none","python3-serial"],["wrong","tf_transformations"]]),o=t==="python3-serial",n=o?s.pick(["pyserial","serial"]):s.pick(["transformations","tf-transformations"]),a=s.pick(o?["kit_motors","kit_board","kit_wheels"]:["kit_heading","kit_compass","kit_nav"]),i=o?"ports":"heading",r=o?"board":"heading",c=o?`import rclpy
from rclpy.node import Node
from serial.tools import list_ports
from std_msgs.msg import String


class Ports(Node):
    """Says which USB port the motor board is on."""

    def __init__(self):
        super().__init__('ports')
        self.pub = self.create_publisher(String, 'board', 10)
        self.create_timer(0.5, self.tick)
        self.get_logger().info('Looking for the board of the motors')

    def tick(self):
        found = [p.device for p in list_ports.comports() if 'USB' in p.device]
        self.pub.publish(String(data=', '.join(found) or 'no board'))


def main():
    rclpy.init()
    rclpy.spin(Ports())


if __name__ == '__main__':
    main()
`:`import math

import rclpy
from rclpy.node import Node
from std_msgs.msg import Float64
from tf_transformations import euler_from_quaternion, quaternion_from_euler


class Heading(Node):
    """Says which way the robot faces, in degrees."""

    def __init__(self):
        super().__init__('heading')
        self.pub = self.create_publisher(Float64, 'heading', 10)
        self.create_timer(0.5, self.tick)
        self.turn = 0.0
        self.get_logger().info('Turning slowly')

    def tick(self):
        self.turn += 0.1
        q = quaternion_from_euler(0.0, 0.0, self.turn)
        self.pub.publish(Float64(data=math.degrees(euler_from_quaternion(q)[2])))


def main():
    rclpy.init()
    rclpy.spin(Heading())


if __name__ == '__main__':
    main()
`,l=`~/ros2_ws/src/${a}`,g=`  <exec_depend>${t}</exec_depend>
`;return{report:`**It ran for a year on the old laptop. On the new one it does not even start.** The code is the same, copied with Git, and \`colcon build\` is happy.${e==="none"?" I tried `rosdep install`, as the documentation says. It answers that everything is there.":" I tried `rosdep install`, as the documentation says. It complains about a name."}`,goals:["The program runs here","With `rosdep`, it will run on the next computer, too"],past:[{py:a,files:{[`${i}.py`]:c},entries:[[i,i]],deps:["rclpy","std_msgs",...e==="wrong"?[n]:[]]},{build:"~/ros2_ws",of:[a]},{write:"~/.bashrc",text:d($)}],lacks:o?["serial"]:["tf_transformations","transforms3d"],open:`${l}/${a}/${i}.py`,proof:[{c:`ros2 topic echo --once /${r}`,say:"data: "},{c:"rosdep check --from-paths src --ignore-src",say:"All system dependencies have been satisfied"}],begin:`ros2 run ${a} ${i}`,heard:[r],checks:[{ok:f=>u(f,r,a)},{ok:f=>{let p=f.file(`${l}/package.xml`);return R(p,t)&&!R(p,n)&&u(f,r,a)}}],hints:[`The last line of the error names the module. \`rosdep\` does not read your code, only \`package.xml\`. ${e==="none"?"Is it named there?":`It says \`${n}\`, and \`rosdep\` does not know this name.`}`,`The name for \`rosdep\` is \`${t}\`. Write \`${g.trim()}\` into \`package.xml\`, then: \`rosdep install --from-paths src --ignore-src -r -y\``],seq:[{t:1,c:"rosdep check --from-paths src --ignore-src"},e==="none"?{edit:`${l}/package.xml`,from:`  <depend>std_msgs</depend>
`,to:`  <depend>std_msgs</depend>
${g}`}:{edit:`${l}/package.xml`,from:`  <depend>${n}</depend>
`,to:g},{t:1,c:"rosdep install --from-paths src --ignore-src -r -y"},{t:1,c:`ros2 run ${a} ${i}`}],debrief:`\`rosdep\` goes through every \`package.xml\` below \`src\`, translates the names into packages of the system, and installs what is missing. It cannot know what your code imports: that is your promise in \`package.xml\`. The names come from [a public list](https://github.com/ros/rosdistro/tree/master/rosdep), and they are not always the names that Python uses. ${o?"The module is called `serial`, on PyPI it is `pyserial`, and for `rosdep` it is `python3-serial`.":"ROS packages keep their own name: `tf_transformations` becomes `ros-lyrical-tf-transformations`."}`}}}},J=Object.keys(F);export{B as a,U as b,Y as c,F as d,J as e};
