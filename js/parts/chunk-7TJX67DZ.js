import{c as y}from"./chunk-AJE5NRYT.js";var o=e=>String(Math.round(e*1e3)/1e3),O=`    <plugin filename="gz-sim-physics-system" name="gz::sim::systems::Physics"/>
    <plugin filename="gz-sim-user-commands-system" name="gz::sim::systems::UserCommands"/>
    <plugin filename="gz-sim-scene-broadcaster-system" name="gz::sim::systems::SceneBroadcaster"/>
`,L=`    <plugin filename="gz-sim-sensors-system" name="gz::sim::systems::Sensors">
      <render_engine>ogre2</render_engine>
    </plugin>
    <plugin filename="gz-sim-imu-system" name="gz::sim::systems::Imu"/>
`,R=`    <light type="directional" name="sun">
      <pose>0 0 10 0 0 0</pose>
      <direction>-0.5 0.1 -0.9</direction>
      <cast_shadows>true</cast_shadows>
    </light>
`,f="<geometry><plane><normal>0 0 1</normal><size>100 100</size></plane></geometry>",P=`    <model name="ground_plane">
      <static>true</static>
      <link name="link">
        <collision name="collision">${f}</collision>
        <visual name="visual">${f}</visual>
      </link>
    </model>
`,u=(e,i="",{sensors:n=!0,plugins:a=O}={})=>`<?xml version="1.0"?>
<sdf version="1.10">
  <world name="${e}">
    <physics name="1ms" type="ignored">
      <max_step_size>0.001</max_step_size>
      <real_time_factor>1.0</real_time_factor>
    </physics>
${a}${n?L:""}${R}${P}${i}  </world>
</sdf>
`,$=(e,i,n)=>`${n}<collision name="collision"><geometry>${e}</geometry></collision>
${n}<visual name="visual">
${n}  <geometry>${e}</geometry>
${n}  <material><ambient>${i}</ambient><diffuse>${i}</diffuse></material>
${n}</visual>
`,x=e=>`<box><size>${e.map(o).join(" ")}</size></box>`,D=(e,i)=>`<cylinder><radius>${o(e)}</radius><length>${o(i)}</length></cylinder>`,G=e=>`<sphere><radius>${o(e)}</radius></sphere>`;function r(e,i,n,a,{fixed:s=!1,color:_="0.85 0.55 0.2 1",mass:l=1,yaw:g=0}={}){let p=i==="box"?x(a):i==="cylinder"?D(...a):G(a[0]),k=i==="box"?a[2]/2:i==="cylinder"?a[1]/2:a[0],[t,m,d]=a,[w,v,S]=(i==="box"?[(m*m+d*d)/12,(t*t+d*d)/12,(t*t+m*m)/12]:i==="cylinder"?[t*t/4+m*m/12,t*t/4+m*m/12,t*t/2]:[.4*t*t,.4*t*t,.4*t*t]).map(j=>String(Number((j*l).toPrecision(3))));return`    <model name="${e}">
${s?`      <static>true</static>
`:""}      <pose>${o(n[0])} ${o(n[1])} ${o(n[2]??k)} 0 0 ${o(g)}</pose>
      <link name="link">
${s?"":`        <inertial>
          <mass>${o(l)}</mass>
          <inertia><ixx>${w}</ixx><iyy>${v}</iyy><izz>${S}</izz></inertia>
        </inertial>
`}${$(p,_,"        ")}      </link>
    </model>
`}var h=(e,i,n="0.9 0.88 0.82 1")=>`    <model name="${e}">
      <static>true</static>
${i.map(([a,s,_,l,g],p)=>`      <link name="wall_${p+1}">
        <pose>${o((a+_)/2)} ${o((s+l)/2)} ${o(g/2)} 0 0 0</pose>
${$(x([_-a,l-s,g]),n,"        ")}      </link>
`).join("")}    </model>
`,T=(e,i,n=.5,a=.1)=>[[-e-a,-i-a,e+a,-i,n],[-e-a,i,e+a,i+a,n],[-e-a,-i,-e,i,n],[e,-i,e+a,i,n]],C=u("arena",h("walls",T(3,3))+r("crate_1","box",[1.6,0],[.5,.5,.5])+r("crate_2","box",[-1.5,1.5],[.6,.4,.4],{yaw:.6})+r("barrel","cylinder",[.2,1.9],[.25,.6],{color:"0.15 0.45 0.75 1"})+r("post_1","cylinder",[-1.2,-1.4],[.08,.8],{fixed:!0,color:"0.7 0.7 0.7 1"})+r("post_2","cylinder",[1.2,-1.8],[.08,.8],{fixed:!0,color:"0.7 0.7 0.7 1"})+r("ball","sphere",[.6,-1.2],[.2],{color:"0.85 0.2 0.25 1"})),A=u("maze",h("maze",[[-3.1,-3.1,3.1,-3,.5],[-3.1,3,3.1,3.1,.5],[-3.1,-3,-3,3,.5],[3,-3,3.1,1.8,.5],[-1.05,-1.05,-.95,1.8,.5],[-.95,-1.05,1.05,-.95,.5],[.95,-.95,1.05,.6,.5],[-.95,1.7,2.05,1.8,.5],[1.95,-2.1,2.05,1.7,.5],[-2.05,-2.1,1.95,-2,.5],[-2.05,-2,-1.95,2.1,.5]])),I=u("shapes",r("box","box",[0,0],[1,1,1],{color:"1 0 0 1"})+r("cylinder","cylinder",[0,-1.5],[.5,1],{color:"0 1 0 1"})+r("sphere","sphere",[0,1.5],[.5],{color:"0 0 1 1"}),{sensors:!1}),N={wall:"0.9 0.88 0.82 1",bench:"0.79 0.6 0.39 1",crate:"0.85 0.64 0.29 1",post:"0.79 0.77 0.71 1",shelf:"0.55 0.6 0.65 1",cone:"0.93 0.42 0.17 1"},Z=e=>u(e.name,h("walls",e.boxes.filter(i=>i[5]==="wall"))+e.boxes.filter(i=>i[5]!=="wall").map(([i,n,a,s,_,l],g)=>r(`${l}_${g+1}`,"box",[(i+a)/2,(n+s)/2],[a-i,s-n,_],{fixed:!0,color:N[l]})).join("")),J={"empty.sdf":u("empty","",{sensors:!1}),"shapes.sdf":I},M={"arena.sdf":C,"maze.sdf":A,...Object.fromEntries(Object.entries(y).map(([e,i])=>[`${e}.sdf`,Z(i)]))},b=(e,i)=>`  <link name="wheel_${e}_link">
    <inertial><mass value="0.1"/><inertia ixx="0.00007" ixy="0" ixz="0" iyy="0.00007" iyz="0" izz="0.000125"/></inertial>
    <visual><geometry><cylinder radius="\${wheel_radius}" length="0.03"/></geometry><material name="dark"/></visual>
    <collision><geometry><cylinder radius="\${wheel_radius}" length="0.03"/></geometry></collision>
  </link>
  <joint name="wheel_${e}_joint" type="continuous">
    <parent link="base_link"/><child link="wheel_${e}_link"/>
    <origin xyz="0 ${i} 0" rpy="-1.5708 0 0"/><axis xyz="0 0 1"/>
  </joint>
`,z=(e,i)=>`    <collision name="caster_${e}"><origin xyz="${i} 0 -0.025"/><geometry><sphere radius="0.025"/></geometry></collision>
`,U=`<?xml version="1.0"?>
<robot name="kit" xmlns:xacro="http://www.ros.org/wiki/xacro">
  <xacro:property name="wheel_radius" value="0.05"/>
  <xacro:property name="wheel_separation" value="0.26"/>

  <material name="yellow"><color rgba="1.0 0.76 0.10 1"/></material>
  <material name="ivory"><color rgba="0.95 0.93 0.88 1"/></material>
  <material name="dark"><color rgba="0.17 0.18 0.20 1"/></material>

  <!-- the robot itself: every part that moves or bumps has a mass and a collision shape -->
  <link name="base_footprint"/>
  <joint name="base_joint" type="fixed">
    <parent link="base_footprint"/><child link="base_link"/><origin xyz="0 0 \${wheel_radius}"/>
  </joint>
  <link name="base_link">
    <inertial><origin xyz="0 0 0.03"/><mass value="1.6"/><inertia ixx="0.0127" ixy="0" ixz="0" iyy="0.0127" iyz="0" izz="0.0231"/></inertial>
    <visual><origin xyz="0 0 0.05"/><geometry><cylinder radius="0.17" length="0.09"/></geometry><material name="yellow"/></visual>
    <collision><origin xyz="0 0 0.05"/><geometry><cylinder radius="0.17" length="0.09"/></geometry></collision>
${z("front","0.13")}${z("back","-0.13")}  </link>

${b("left","${wheel_separation / 2}")}
${b("right","${-wheel_separation / 2}")}
  <link name="base_scan">
    <inertial><mass value="0.1"/><inertia ixx="0.0001" ixy="0" ixz="0" iyy="0.0001" iyz="0" izz="0.0001"/></inertial>
    <visual><geometry><cylinder radius="0.045" length="0.05"/></geometry><material name="dark"/></visual>
  </link>
  <joint name="scan_joint" type="fixed">
    <parent link="base_link"/><child link="base_scan"/><origin xyz="0 0 0.13"/>
  </joint>
  <link name="imu_link"/>
  <joint name="imu_joint" type="fixed">
    <parent link="base_link"/><child link="imu_link"/><origin xyz="0.04 0 0.02"/>
  </joint>
  <link name="camera_link">
    <visual><geometry><box size="0.03 0.09 0.03"/></geometry><material name="ivory"/></visual>
  </link>
  <joint name="camera_joint" type="fixed">
    <parent link="base_link"/><child link="camera_link"/><origin xyz="0.15 0 0.08"/>
  </joint>

  <!-- what only the simulator needs: the motors -->
  <gazebo>
    <plugin filename="gz-sim-diff-drive-system" name="gz::sim::systems::DiffDrive">
      <left_joint>wheel_left_joint</left_joint>
      <right_joint>wheel_right_joint</right_joint>
      <wheel_separation>\${wheel_separation}</wheel_separation>
      <wheel_radius>\${wheel_radius}</wheel_radius>
      <topic>cmd_vel</topic>
      <odom_topic>odom</odom_topic>
      <tf_topic>tf</tf_topic>
      <frame_id>odom</frame_id>
      <child_frame_id>base_footprint</child_frame_id>
      <odom_publish_frequency>30</odom_publish_frequency>
      <max_linear_velocity>0.6</max_linear_velocity>
      <max_angular_velocity>2.5</max_angular_velocity>
    </plugin>
    <plugin filename="gz-sim-joint-state-publisher-system" name="gz::sim::systems::JointStatePublisher">
      <topic>joint_states</topic>
      <joint_name>wheel_left_joint</joint_name>
      <joint_name>wheel_right_joint</joint_name>
    </plugin>
  </gazebo>

  <!-- and the sensors -->
  <gazebo reference="base_scan">
    <sensor name="lidar" type="gpu_lidar">
      <topic>scan</topic>
      <gz_frame_id>base_scan</gz_frame_id>
      <update_rate>10</update_rate>
      <visualize>true</visualize>
      <lidar>
        <scan>
          <horizontal>
            <samples>360</samples>
            <min_angle>0</min_angle>
            <max_angle>6.2657</max_angle>
          </horizontal>
        </scan>
        <range><min>0.12</min><max>8.0</max></range>
        <noise><type>gaussian</type><mean>0.0</mean><stddev>0.01</stddev></noise>
      </lidar>
    </sensor>
  </gazebo>
  <gazebo reference="imu_link">
    <sensor name="imu" type="imu">
      <topic>imu</topic>
      <gz_frame_id>imu_link</gz_frame_id>
      <update_rate>50</update_rate>
    </sensor>
  </gazebo>
  <gazebo reference="camera_link">
    <sensor name="camera" type="camera">
      <topic>camera/image_raw</topic>
      <gz_frame_id>camera_link</gz_frame_id>
      <update_rate>10</update_rate>
      <camera>
        <horizontal_fov>1.2</horizontal_fov>
        <image><width>320</width><height>240</height></image>
        <clip><near>0.05</near><far>20</far></clip>
      </camera>
    </sensor>
  </gazebo>
</robot>
`,c=(e,i,n,a,s)=>`- ros_topic_name: ${e}
  gz_topic_name: ${i}
  ros_type_name: ${n}
  gz_type_name: ${a}
  direction: ${s}
`,W=`# What crosses between Gazebo and ROS 2, and in which direction
${c("/clock","/clock","rosgraph_msgs/msg/Clock","gz.msgs.Clock","GZ_TO_ROS")}${c("/cmd_vel","/cmd_vel","geometry_msgs/msg/Twist","gz.msgs.Twist","ROS_TO_GZ")}${c("/odom","/odom","nav_msgs/msg/Odometry","gz.msgs.Odometry","GZ_TO_ROS")}${c("/tf","/tf","tf2_msgs/msg/TFMessage","gz.msgs.Pose_V","GZ_TO_ROS")}${c("/joint_states","/joint_states","sensor_msgs/msg/JointState","gz.msgs.Model","GZ_TO_ROS")}${c("/scan","/scan","sensor_msgs/msg/LaserScan","gz.msgs.LaserScan","GZ_TO_ROS")}${c("/imu","/imu","sensor_msgs/msg/Imu","gz.msgs.IMU","GZ_TO_ROS")}${c("/camera/image_raw","/camera/image_raw","sensor_msgs/msg/Image","gz.msgs.Image","GZ_TO_ROS")}`,F=`from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument, IncludeLaunchDescription
from launch.substitutions import Command, LaunchConfiguration, PathJoinSubstitution
from launch_ros.actions import Node
from launch_ros.parameter_descriptions import ParameterValue
from launch_ros.substitutions import FindPackageShare


def generate_launch_description():
    here = FindPackageShare('kit_gazebo')
    model = PathJoinSubstitution([here, 'urdf', 'kit.urdf.xacro'])
    return LaunchDescription([
        DeclareLaunchArgument('world', default_value='arena', description='World to load: arena, maze, room, depot, yard ...'),
        DeclareLaunchArgument('options', default_value='-r', description='More words for gz sim. -r starts at once'),
        DeclareLaunchArgument('x', default_value='0.0', description='Start x'),
        DeclareLaunchArgument('y', default_value='0.0', description='Start y'),

        # 1. Gazebo with the world
        IncludeLaunchDescription(
            PathJoinSubstitution([FindPackageShare('ros_gz_sim'), 'launch', 'gz_sim.launch.py']),
            launch_arguments={'gz_args': [
                PathJoinSubstitution([here, 'worlds', LaunchConfiguration('world')]), '.sdf ',
                LaunchConfiguration('options')]}.items()),

        # 2. the model of the robot, for everybody
        Node(package='robot_state_publisher', executable='robot_state_publisher', output='screen',
             parameters=[{'robot_description': ParameterValue(Command(['xacro ', model]), value_type=str),
                          'use_sim_time': True}]),

        # 3. the robot itself, placed in the world
        Node(package='ros_gz_sim', executable='create', output='screen',
             arguments=['-name', 'kit', '-topic', 'robot_description', '-z', '0.01',
                        '-x', LaunchConfiguration('x'), '-y', LaunchConfiguration('y')]),

        # 4. the bridge between Gazebo and ROS 2
        Node(package='ros_gz_bridge', executable='parameter_bridge', output='screen',
             parameters=[{'config_file': PathJoinSubstitution([here, 'config', 'bridge.yaml'])}]),
    ])
`;export{r as a,J as b,M as c,U as d,W as e,F as f};
