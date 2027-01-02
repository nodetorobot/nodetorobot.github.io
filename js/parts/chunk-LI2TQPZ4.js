var _={lyrical:{name:"Lyrical",ubuntu:"26.04",std:20,until:"May 2031"},jazzy:{name:"Jazzy",ubuntu:"24.04",std:17,until:"May 2029"}},b=o=>/^[a-z][a-z0-9]*(_[a-z0-9]+)*$/.test(o)&&o.length<40;function f({name:o,distro:e="lyrical",pc:c="linux",launch:a=null,docker:r=!0,ci:l=!0,about:m=""}){let i=_[e],t=c==="mac",n=[],s=(d,h,g)=>n.push({name:`${o}/${d}`,data:h.replace(/^\n/,""),exec:g});return s(".gitignore",`build/
install/
log/
__pycache__/
*.pyc
.pytest_cache/
`),s("README.md",`# ${o}

${m||"A robot with ROS 2."}

Made for ROS 2 ${i.name} on Ubuntu ${i.ubuntu}.

## Start it

### With VS Code and a container (nothing else to install)

1. Install [Docker](https://docs.docker.com/engine/install/) and [VS Code](https://code.visualstudio.com/) with the extension "Dev Containers".${t?"":"\n   On Windows: work inside WSL. Keep this folder in your Ubuntu home and open it with `code .` from there."}
2. Open this folder in VS Code. Choose "Reopen in Container". The first time takes some minutes.
3. Open a terminal in VS Code:

   \`\`\`sh
   colcon build --symlink-install
   source install/setup.bash
   ${a||"ros2 pkg list"}
   \`\`\`
${t?`
4. Windows, such as the one of turtlesim or RViz, appear in your browser: <http://localhost:6080/vnc_auto.html>
`:""}
### Directly on Ubuntu ${i.ubuntu}

Install [ROS 2 ${i.name}](https://docs.ros.org/en/${e}/Installation.html), then in this folder:

\`\`\`sh
rosdep install --from-paths src --ignore-src -y
colcon build --symlink-install
source install/setup.bash
${a||"ros2 pkg list"}
\`\`\`
${r&&a?`
### On the robot, as a container

\`\`\`sh
docker compose -f docker/compose.yaml up --build -d     # start, also after every boot
docker compose -f docker/compose.yaml logs -f           # what does it say?
docker compose -f docker/compose.yaml down              # stop
\`\`\`
`:""}
## Tests

\`\`\`sh
colcon test && colcon test-result --verbose
\`\`\`

(Made with the project starter of NodeToRobot. The files are yours, do what you like with them.)
`),r&&(s(".devcontainer/Dockerfile",`# The computer in which you work. VS Code builds and starts it for you.
# This image exists for Intel, AMD and ARM processors, also for Apple chips.
FROM ros:${e}

RUN apt-get update && apt-get install -y --no-install-recommends \\
      ros-${e}-desktop sudo git bash-completion python3-pytest \\
${t?`      xvfb fluxbox x11vnc novnc websockify procps \\
`:""} && rm -rf /var/lib/apt/lists/*

# A normal user with the number 1000, so that new files belong to you.
RUN if id -un 1000 > /dev/null 2>&1; then userdel "$(id -un 1000)" || true; fi \\
 && useradd --uid 1000 --create-home --shell /bin/bash ros \\
 && echo "ros ALL=(root) NOPASSWD:ALL" > /etc/sudoers.d/ros \\
 && chmod 0440 /etc/sudoers.d/ros \\
 && echo "source /opt/ros/${e}/setup.bash" >> /home/ros/.bashrc \\
 && echo "[ -f /ws/install/setup.bash ] && source /ws/install/setup.bash" >> /home/ros/.bashrc

USER ros
WORKDIR /ws
`),t&&s(".devcontainer/desktop.sh",`#!/bin/bash
# A small desktop for turtlesim and RViz. Open http://localhost:6080/vnc_auto.html
pgrep -x Xvfb > /dev/null && exit 0
rm -f /tmp/.X1-lock
nohup Xvfb :1 -screen 0 1440x900x24 +extension GLX > /tmp/xvfb.log 2>&1 &
sleep 2
DISPLAY=:1 nohup fluxbox > /tmp/fluxbox.log 2>&1 &
nohup x11vnc -display :1 -forever -shared -nopw -localhost > /tmp/x11vnc.log 2>&1 &
nohup websockify --web /usr/share/novnc 6080 127.0.0.1:5900 > /tmp/novnc.log 2>&1 &
sleep 1
`,!0),s(".devcontainer/devcontainer.json",`${JSON.stringify({name:`${o} (ROS 2 ${i.name})`,build:{dockerfile:"Dockerfile"},remoteUser:"ros",workspaceFolder:"/ws",workspaceMount:"source=${localWorkspaceFolder},target=/ws,type=bind",...t?{forwardPorts:[6080,8765]}:{runArgs:["--network=host","--ipc=host"],mounts:["source=/tmp/.X11-unix,target=/tmp/.X11-unix,type=bind"]},containerEnv:{...t?{DISPLAY:":1",LIBGL_ALWAYS_SOFTWARE:"1"}:{DISPLAY:"${localEnv:DISPLAY}"},ROS_AUTOMATIC_DISCOVERY_RANGE:"LOCALHOST",ROS_PYTHON_CHECK_FIELDS:"1"},postCreateCommand:"sudo apt-get update && rosdep update && rosdep install --from-paths src --ignore-src -y",...t?{postStartCommand:"bash .devcontainer/desktop.sh"}:{},customizations:{vscode:{extensions:["ms-python.python","ms-vscode.cpptools","ms-vscode.cmake-tools","redhat.vscode-xml","redhat.vscode-yaml","ranch-hand-robotics.rde-pack"]}}},null,2)}
`),a&&(s("docker/Dockerfile",`# The image for the robot: it builds your packages and starts them.
FROM ros:${e}

WORKDIR /ws
COPY src src
RUN apt-get update && rosdep update \\
 && rosdep install --from-paths src --ignore-src -y \\
 && rm -rf /var/lib/apt/lists/*
RUN . /opt/ros/${e}/setup.sh && colcon build --cmake-args -DCMAKE_BUILD_TYPE=Release

COPY docker/entrypoint.sh /entrypoint.sh
ENTRYPOINT ["/entrypoint.sh"]
CMD ${JSON.stringify(a.split(" "))}
`),s("docker/entrypoint.sh",`#!/bin/bash
# Prepares the environment, then starts whatever was asked for.
set -e
source /ws/install/setup.bash
exec "$@"
`,!0),s("docker/compose.yaml",`services:
  robot:
    build:
      context: ..
      dockerfile: docker/Dockerfile
    network_mode: host
    ipc: host                  # needed by Fast DDS between containers
    restart: unless-stopped    # comes back after a crash and after a reboot
    environment:
      ROS_DOMAIN_ID: "0"       # the same number on your laptop
    # devices:
    #   - /dev/ttyUSB0:/dev/ttyUSB0
`),s(".dockerignore",`build
install
log
.git
`))),l&&s(".github/workflows/ci.yml",`# GitHub builds and tests the project after every push.
name: CI
on: [push, pull_request]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    container: ros:${e}
    defaults:
      run:
        shell: bash
    steps:
      - uses: actions/checkout@v4
      - name: Install what the packages need
        run: |
          apt-get update
          rosdep update
          rosdep install --from-paths src --ignore-src -y
      - name: Build
        run: |
          source /opt/ros/${e}/setup.bash
          colcon build
      - name: Test
        run: |
          source install/setup.bash
          colcon test
          colcon test-result --verbose
`),s(".vscode/tasks.json",`${JSON.stringify({version:"2.0.0",tasks:[{label:"Build",type:"shell",command:`source /opt/ros/${e}/setup.bash && colcon build --symlink-install --cmake-args -DCMAKE_EXPORT_COMPILE_COMMANDS=ON`,options:{shell:{executable:"/bin/bash",args:["-c"]}},group:{kind:"build",isDefault:!0},problemMatcher:"$gcc"},{label:"Test",type:"shell",command:"source install/setup.bash && colcon test && colcon test-result --verbose",options:{shell:{executable:"/bin/bash",args:["-c"]}},group:"test",problemMatcher:[]}]},null,2)}
`),n}var p=({name:o,desc:e,who:c,mail:a,type:r,deps:l=[],exec:m=[],test:i=[],tool:t=""})=>`<?xml version="1.0"?>
<?xml-model href="http://download.ros.org/schema/package_format3.xsd" schematypens="http://www.w3.org/2001/XMLSchema"?>
<package format="3">
  <name>${o}</name>
  <version>0.1.0</version>
  <description>${e}</description>
  <maintainer email="${a}">${c}</maintainer>
  <license>Apache-2.0</license>

${t?`  <buildtool_depend>${t}</buildtool_depend>

`:""}${l.map(n=>`  <depend>${n}</depend>
`).join("")}${m.map(n=>`  <exec_depend>${n}</exec_depend>
`).join("")}${i.map(n=>`  <test_depend>${n}</test_depend>
`).join("")}
  <export>
    <build_type>${r}</build_type>
  </export>
</package>
`,u=(o,e)=>`cmake_minimum_required(VERSION 3.20)
project(${o})

find_package(ament_cmake REQUIRED)

install(DIRECTORY ${e.join(" ")} DESTINATION share/\${PROJECT_NAME})

ament_package()
`;function y(o){let{name:e,distro:c="lyrical",lang:a="py",who:r="Your Name",mail:l="you@example.com"}=o,m=_[c],i=[],t=(d,h)=>i.push({name:`${e}/src/${d}`,data:h.replace(/^\n/,"")}),n=`ros2 launch ${e}_bringup robot.launch.py`,s=a==="cpp"?`${e}_base`:e;if(a==="py")t(`${e}/package.xml`,p({name:e,desc:"The base driver: takes /cmd_vel and tells where the robot is.",who:r,mail:l,type:"ament_python",exec:["rclpy","geometry_msgs","nav_msgs","sensor_msgs","tf2_ros"],test:["python3-pytest"]})),t(`${e}/setup.py`,`from setuptools import find_packages, setup

package_name = '${e}'

setup(
    name=package_name,
    version='0.1.0',
    packages=find_packages(exclude=['test']),
    data_files=[
        ('share/ament_index/resource_index/packages', ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='${r}',
    maintainer_email='${l}',
    description='The base driver',
    license='Apache-2.0',
    extras_require={
        'test': [
            'pytest',
        ],
    },
    entry_points={
        'console_scripts': [
            'base = ${e}.base:main',
        ],
    },
)
`),t(`${e}/setup.cfg`,`[develop]
script_dir=$base/lib/${e}
[install]
install_scripts=$base/lib/${e}
`),t(`${e}/resource/${e}`,""),t(`${e}/${e}/__init__.py`,""),t(`${e}/${e}/wheels.py`,`
"""The arithmetic of two driven wheels. No ROS in here, so it is easy to test."""
from math import cos, sin


def to_wheels(v, w, track):
    """Speed (m/s) and turn rate (rad/s) of the robot -> speed of both wheels."""
    return v - w * track / 2, v + w * track / 2


def to_robot(left, right, track):
    """Speed of both wheels -> speed and turn rate of the robot."""
    return (left + right) / 2, (right - left) / track


def limit(left, right, top):
    """Slows both wheels by the same factor, so that the curve stays the same."""
    fastest = max(abs(left), abs(right))
    if fastest <= top:
        return left, right
    return left * top / fastest, right * top / fastest


def move(x, y, a, v, w, dt):
    """Where is the robot after dt seconds?"""
    middle = a + w * dt / 2
    return x + v * cos(middle) * dt, y + v * sin(middle) * dt, a + w * dt
`),t(`${e}/${e}/base.py`,`
"""Base driver. Without hardware it pretends that the wheels do what they are told."""
from math import cos, sin

import rclpy
from geometry_msgs.msg import TransformStamped, Twist
from nav_msgs.msg import Odometry
from rclpy.node import Node
from sensor_msgs.msg import JointState
from tf2_ros import TransformBroadcaster

from ${e}.wheels import limit, move, to_robot, to_wheels


class Base(Node):
    def __init__(self):
        super().__init__('base')
        self.track = self.declare_parameter('track', 0.30).value          # distance of the wheels, m
        self.radius = self.declare_parameter('wheel_radius', 0.05).value  # m
        self.top = self.declare_parameter('max_wheel_speed', 0.6).value   # m/s
        self.timeout = self.declare_parameter('timeout', 0.5).value       # s without a command

        self.wish = (0.0, 0.0)
        self.heard = self.get_clock().now()
        self.x = self.y = self.a = 0.0
        self.angles = [0.0, 0.0]
        self.last = self.get_clock().now()

        self.create_subscription(Twist, 'cmd_vel', self.on_cmd, 1)
        self.odom = self.create_publisher(Odometry, 'odom', 10)
        self.joints = self.create_publisher(JointState, 'joint_states', 10)
        self.tf = TransformBroadcaster(self)
        self.create_timer(0.02, self.step)
        self.get_logger().info('base is ready, send me /cmd_vel')

    def on_cmd(self, msg):
        self.wish = (msg.linear.x, msg.angular.z)
        self.heard = self.get_clock().now()

    def drive_wheels(self, left, right):
        """Send the speeds to your motors here, and return what the encoders measure."""
        return left, right

    def step(self):
        now = self.get_clock().now()
        dt = (now - self.last).nanoseconds / 1e9
        self.last = now
        v, w = self.wish
        if (now - self.heard).nanoseconds / 1e9 > self.timeout:
            v, w = 0.0, 0.0     # nobody is there: stop
        left, right = limit(*to_wheels(v, w, self.track), self.top)
        left, right = self.drive_wheels(left, right)

        v, w = to_robot(left, right, self.track)
        self.x, self.y, self.a = move(self.x, self.y, self.a, v, w, dt)
        self.angles[0] += left / self.radius * dt
        self.angles[1] += right / self.radius * dt
        self.publish(now.to_msg(), v, w)

    def publish(self, stamp, v, w):
        z, qw = sin(self.a / 2), cos(self.a / 2)

        odom = Odometry()
        odom.header.stamp = stamp
        odom.header.frame_id = 'odom'
        odom.child_frame_id = 'base_link'
        odom.pose.pose.position.x = self.x
        odom.pose.pose.position.y = self.y
        odom.pose.pose.orientation.z = z
        odom.pose.pose.orientation.w = qw
        odom.twist.twist.linear.x = v
        odom.twist.twist.angular.z = w
        self.odom.publish(odom)

        t = TransformStamped()
        t.header = odom.header
        t.child_frame_id = 'base_link'
        t.transform.translation.x = self.x
        t.transform.translation.y = self.y
        t.transform.rotation.z = z
        t.transform.rotation.w = qw
        self.tf.sendTransform(t)

        joints = JointState()
        joints.header.stamp = stamp
        joints.name = ['wheel_left_joint', 'wheel_right_joint']
        joints.position = list(self.angles)
        self.joints.publish(joints)


def main():
    rclpy.init()
    try:
        rclpy.spin(Base())
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
`),t(`${e}/test/test_wheels.py`,`
from math import pi

import pytest

from ${e}.wheels import limit, move, to_robot, to_wheels


def test_straight():
    assert to_wheels(0.4, 0.0, 0.3) == (0.4, 0.4)


def test_there_and_back():
    left, right = to_wheels(0.3, 0.8, 0.3)
    assert to_robot(left, right, 0.3) == pytest.approx((0.3, 0.8))


def test_limit_keeps_the_curve():
    left, right = limit(0.5, 1.0, 0.6)
    assert right == pytest.approx(0.6)
    assert left / right == pytest.approx(0.5)


def test_full_circle_comes_back():
    x = y = a = 0.0
    for _ in range(1000):
        x, y, a = move(x, y, a, 0.5, 2 * pi / 10, 0.01)
    assert (x, y) == pytest.approx((0.0, 0.0), abs=1e-3)
`);else{let d=`cmake_minimum_required(VERSION 3.20)
project(${s})

set(CMAKE_CXX_STANDARD ${m.std})
set(CMAKE_CXX_STANDARD_REQUIRED ON)
add_compile_options(-Wall -Wextra -Wpedantic)

find_package(ament_cmake REQUIRED)
find_package(rclcpp REQUIRED)
find_package(geometry_msgs REQUIRED)
find_package(nav_msgs REQUIRED)
find_package(sensor_msgs REQUIRED)
find_package(tf2_ros REQUIRED)

add_executable(base src/base.cpp)
target_include_directories(base PRIVATE include)
target_link_libraries(base PUBLIC
  rclcpp::rclcpp
  tf2_ros::tf2_ros
  \${geometry_msgs_TARGETS}
  \${nav_msgs_TARGETS}
  \${sensor_msgs_TARGETS})
install(TARGETS base DESTINATION lib/\${PROJECT_NAME})

if(BUILD_TESTING)
  find_package(ament_cmake_gtest REQUIRED)
  ament_add_gtest(test_wheels test/test_wheels.cpp)
  target_include_directories(test_wheels PRIVATE include)
endif()

ament_package()
`;t(`${s}/package.xml`,p({name:s,desc:"The base driver: takes /cmd_vel and tells where the robot is.",who:r,mail:l,type:"ament_cmake",tool:"ament_cmake",deps:["rclcpp","geometry_msgs","nav_msgs","sensor_msgs","tf2_ros"],test:["ament_cmake_gtest"]})),t(`${s}/CMakeLists.txt`,d),t(`${s}/include/${s}/wheels.hpp`,`
// The arithmetic of two driven wheels. No ROS in here, so it is easy to test.
#pragma once

#include <algorithm>
#include <cmath>

namespace ${e}
{
struct Wheels { double left, right; };         // m/s
struct Motion { double v, w; };                // m/s, rad/s
struct Pose { double x = 0, y = 0, a = 0; };   // m, m, rad

inline Wheels to_wheels(Motion m, double track)
{
  return {m.v - m.w * track / 2, m.v + m.w * track / 2};
}

inline Motion to_robot(Wheels s, double track)
{
  return {(s.left + s.right) / 2, (s.right - s.left) / track};
}

// Slows both wheels by the same factor, so that the curve stays the same.
inline Wheels limit(Wheels s, double top)
{
  const double fastest = std::max(std::abs(s.left), std::abs(s.right));
  if (fastest <= top) return s;
  return {s.left * top / fastest, s.right * top / fastest};
}

inline Pose move(Pose p, Motion m, double dt)
{
  const double middle = p.a + m.w * dt / 2;
  return {p.x + m.v * std::cos(middle) * dt, p.y + m.v * std::sin(middle) * dt, p.a + m.w * dt};
}
}  // namespace ${e}
`),t(`${s}/src/base.cpp`,`
// Base driver. Without hardware it pretends that the wheels do what they are told.
#include <chrono>
#include <cmath>
#include <memory>

#include "${s}/wheels.hpp"
#include "geometry_msgs/msg/transform_stamped.hpp"
#include "geometry_msgs/msg/twist.hpp"
#include "nav_msgs/msg/odometry.hpp"
#include "rclcpp/rclcpp.hpp"
#include "sensor_msgs/msg/joint_state.hpp"
#include "tf2_ros/transform_broadcaster.hpp"

using namespace ${e};
using std::chrono_literals::operator""ms;

class Base : public rclcpp::Node
{
public:
  Base() : Node("base"), tf_(*this)
  {
    track_ = declare_parameter("track", 0.30);          // distance of the wheels, m
    radius_ = declare_parameter("wheel_radius", 0.05);  // m
    top_ = declare_parameter("max_wheel_speed", 0.6);   // m/s
    timeout_ = declare_parameter("timeout", 0.5);       // s without a command
    heard_ = last_ = now();

    cmd_ = create_subscription<geometry_msgs::msg::Twist>(
      "cmd_vel", 1, [this](const geometry_msgs::msg::Twist & msg) {
        wish_ = {msg.linear.x, msg.angular.z};
        heard_ = now();
      });
    odom_ = create_publisher<nav_msgs::msg::Odometry>("odom", 10);
    joints_ = create_publisher<sensor_msgs::msg::JointState>("joint_states", 10);
    timer_ = create_timer(20ms, [this]() { step(); });
    RCLCPP_INFO(get_logger(), "base is ready, send me /cmd_vel");
  }

private:
  // Send the speeds to your motors here, and return what the encoders measure.
  Wheels drive_wheels(Wheels wish) { return wish; }

  void step()
  {
    const auto t = now();
    const double dt = (t - last_).seconds();
    last_ = t;
    const bool alone = (t - heard_).seconds() > timeout_;  // nobody is there: stop
    const Wheels wish = limit(to_wheels(alone ? Motion{0, 0} : wish_, track_), top_);
    const Wheels real = drive_wheels(wish);
    const Motion m = to_robot(real, track_);
    pose_ = move(pose_, m, dt);
    left_ += real.left / radius_ * dt;
    right_ += real.right / radius_ * dt;
    publish(t, m);
  }

  void publish(const rclcpp::Time & t, Motion m)
  {
    nav_msgs::msg::Odometry odom;
    odom.header.stamp = t;
    odom.header.frame_id = "odom";
    odom.child_frame_id = "base_link";
    odom.pose.pose.position.x = pose_.x;
    odom.pose.pose.position.y = pose_.y;
    odom.pose.pose.orientation.z = std::sin(pose_.a / 2);
    odom.pose.pose.orientation.w = std::cos(pose_.a / 2);
    odom.twist.twist.linear.x = m.v;
    odom.twist.twist.angular.z = m.w;
    odom_->publish(odom);

    geometry_msgs::msg::TransformStamped tf;
    tf.header = odom.header;
    tf.child_frame_id = "base_link";
    tf.transform.translation.x = pose_.x;
    tf.transform.translation.y = pose_.y;
    tf.transform.rotation = odom.pose.pose.orientation;
    tf_.sendTransform(tf);

    sensor_msgs::msg::JointState joints;
    joints.header.stamp = t;
    joints.name = {"wheel_left_joint", "wheel_right_joint"};
    joints.position = {left_, right_};
    joints_->publish(joints);
  }

  double track_, radius_, top_, timeout_;
  double left_ = 0, right_ = 0;
  Motion wish_{0, 0};
  Pose pose_;
  rclcpp::Time heard_, last_;
  rclcpp::Subscription<geometry_msgs::msg::Twist>::SharedPtr cmd_;
  rclcpp::Publisher<nav_msgs::msg::Odometry>::SharedPtr odom_;
  rclcpp::Publisher<sensor_msgs::msg::JointState>::SharedPtr joints_;
  rclcpp::TimerBase::SharedPtr timer_;
  tf2_ros::TransformBroadcaster tf_;
};

int main(int argc, char ** argv)
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<Base>());
  rclcpp::shutdown();
}
`),t(`${s}/test/test_wheels.cpp`,`
#include <gtest/gtest.h>

#include "${s}/wheels.hpp"

using namespace ${e};

TEST(Wheels, Straight)
{
  const auto s = to_wheels({0.4, 0.0}, 0.3);
  EXPECT_DOUBLE_EQ(s.left, 0.4);
  EXPECT_DOUBLE_EQ(s.right, 0.4);
}

TEST(Wheels, ThereAndBack)
{
  const auto m = to_robot(to_wheels({0.3, 0.8}, 0.3), 0.3);
  EXPECT_NEAR(m.v, 0.3, 1e-9);
  EXPECT_NEAR(m.w, 0.8, 1e-9);
}

TEST(Wheels, LimitKeepsTheCurve)
{
  const auto s = limit({0.5, 1.0}, 0.6);
  EXPECT_NEAR(s.right, 0.6, 1e-9);
  EXPECT_NEAR(s.left / s.right, 0.5, 1e-9);
}
`)}return t(`${e}_description/package.xml`,p({name:`${e}_description`,desc:"The model of the robot.",who:r,mail:l,type:"ament_cmake",tool:"ament_cmake",exec:["robot_state_publisher","xacro"]})),t(`${e}_description/CMakeLists.txt`,u(`${e}_description`,["urdf"])),t(`${e}_description/urdf/${e}.urdf.xacro`,`
<?xml version="1.0"?>
<robot name="${e}" xmlns:xacro="http://www.ros.org/wiki/xacro">
  <!-- Measure your robot and change these numbers. All in metres. -->
  <xacro:property name="length" value="0.32"/>
  <xacro:property name="width" value="0.24"/>
  <xacro:property name="height" value="0.08"/>
  <xacro:property name="wheel_radius" value="0.05"/>
  <xacro:property name="wheel_width" value="0.03"/>
  <xacro:property name="track" value="0.30"/>

  <material name="yellow"><color rgba="1.0 0.76 0.10 1"/></material>
  <material name="dark"><color rgba="0.20 0.21 0.23 1"/></material>
  <material name="blue"><color rgba="0.27 0.69 0.93 1"/></material>

  <!-- base_link lies on the floor, between the wheels. -->
  <link name="base_link"/>

  <link name="body">
    <visual>
      <geometry><box size="\${length} \${width} \${height}"/></geometry>
      <material name="yellow"/>
    </visual>
    <collision><geometry><box size="\${length} \${width} \${height}"/></geometry></collision>
    <inertial>
      <mass value="2.0"/>
      <inertia ixx="\${2.0/12*(width**2+height**2)}" ixy="0" ixz="0" iyy="\${2.0/12*(length**2+height**2)}" iyz="0" izz="\${2.0/12*(length**2+width**2)}"/>
    </inertial>
  </link>
  <joint name="body_joint" type="fixed">
    <parent link="base_link"/><child link="body"/>
    <origin xyz="-0.05 0 \${wheel_radius + height/2}"/>
  </joint>

  <xacro:macro name="wheel" params="side y">
    <link name="wheel_\${side}">
      <visual>
        <origin rpy="\${pi/2} 0 0"/>
        <geometry><cylinder radius="\${wheel_radius}" length="\${wheel_width}"/></geometry>
        <material name="dark"/>
      </visual>
      <collision>
        <origin rpy="\${pi/2} 0 0"/>
        <geometry><cylinder radius="\${wheel_radius}" length="\${wheel_width}"/></geometry>
      </collision>
      <inertial>
        <mass value="0.15"/>
        <inertia ixx="\${0.15/12*(3*wheel_radius**2+wheel_width**2)}" ixy="0" ixz="0" iyy="\${0.15/2*wheel_radius**2}" iyz="0" izz="\${0.15/12*(3*wheel_radius**2+wheel_width**2)}"/>
      </inertial>
    </link>
    <joint name="wheel_\${side}_joint" type="continuous">
      <parent link="base_link"/><child link="wheel_\${side}"/>
      <origin xyz="0 \${y} \${wheel_radius}"/>
      <axis xyz="0 1 0"/>
    </joint>
  </xacro:macro>
  <xacro:wheel side="left" y="\${track/2}"/>
  <xacro:wheel side="right" y="\${-track/2}"/>

  <link name="laser">
    <visual>
      <geometry><cylinder radius="0.035" length="0.04"/></geometry>
      <material name="blue"/>
    </visual>
    <collision><geometry><cylinder radius="0.035" length="0.04"/></geometry></collision>
    <inertial>
      <mass value="0.12"/>
      <inertia ixx="5.3e-5" ixy="0" ixz="0" iyy="5.3e-5" iyz="0" izz="7.4e-5"/>
    </inertial>
  </link>
  <joint name="laser_joint" type="fixed">
    <parent link="body"/><child link="laser"/>
    <origin xyz="0.08 0 \${height/2 + 0.02}"/>
  </joint>
</robot>
`.replace(/^\n/,"")),t(`${e}_bringup/package.xml`,p({name:`${e}_bringup`,desc:"Starts the whole robot.",who:r,mail:l,type:"ament_cmake",tool:"ament_cmake",exec:[s,`${e}_description`,"launch","launch_ros","rviz2","teleop_twist_keyboard"]})),t(`${e}_bringup/CMakeLists.txt`,u(`${e}_bringup`,["launch","config"])),t(`${e}_bringup/config/robot.yaml`,`# All numbers of the robot in one place.
base:
  ros__parameters:
    track: 0.30             # distance of the wheels, m
    wheel_radius: 0.05      # m
    max_wheel_speed: 0.6    # m/s
    timeout: 0.5            # stop after this many seconds without a command
`),t(`${e}_bringup/config/robot.rviz`,`Panels:
  - Class: rviz_common/Displays
    Name: Displays
Visualization Manager:
  Class: ""
  Displays:
    - {Class: rviz_default_plugins/Grid, Name: Grid, Enabled: true}
    - {Class: rviz_default_plugins/TF, Name: TF, Enabled: true, Marker Scale: 0.4}
    - Class: rviz_default_plugins/RobotModel
      Name: RobotModel
      Enabled: true
      Description Topic: {Value: /robot_description, Durability Policy: Transient Local, Reliability Policy: Reliable, History Policy: Keep Last, Depth: 1}
    - Class: rviz_default_plugins/Odometry
      Name: Odometry
      Enabled: true
      Keep: 50
      Topic: {Value: /odom, Durability Policy: Volatile, Reliability Policy: Reliable, History Policy: Keep Last, Depth: 5}
  Global Options: {Fixed Frame: odom, Frame Rate: 30}
  Tools:
    - {Class: rviz_default_plugins/MoveCamera}
  Views:
    Current: {Class: rviz_default_plugins/Orbit, Name: Orbit, Distance: 2.5, Pitch: 0.6, Yaw: 0.8}
`),t(`${e}_bringup/launch/robot.launch.py`,`
"""Starts the robot: the base driver, its model, and RViz if you want."""
import os

from ament_index_python.packages import get_package_share_directory
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument
from launch.conditions import IfCondition
from launch.substitutions import Command, LaunchConfiguration
from launch_ros.actions import Node
from launch_ros.parameter_descriptions import ParameterValue


def generate_launch_description():
    here = get_package_share_directory('${e}_bringup')
    model = os.path.join(get_package_share_directory('${e}_description'), 'urdf', '${e}.urdf.xacro')

    return LaunchDescription([
        DeclareLaunchArgument('rviz', default_value='true', description='Open RViz as well'),
        Node(
            package='${s}', executable='base', output='screen',
            parameters=[os.path.join(here, 'config', 'robot.yaml')],
        ),
        Node(
            package='robot_state_publisher', executable='robot_state_publisher',
            parameters=[{'robot_description': ParameterValue(Command(['xacro ', model]), value_type=str)}],
        ),
        Node(
            package='rviz2', executable='rviz2',
            arguments=['-d', os.path.join(here, 'config', 'robot.rviz')],
            condition=IfCondition(LaunchConfiguration('rviz')),
        ),
    ])
`),[...f({name:e,distro:c,pc:o.pc,launch:n,docker:o.docker!==!1,ci:o.ci!==!1,about:`A robot with two driven wheels. It works from the first minute, also without hardware: the base driver pretends that the wheels turn.

Drive it from a second terminal:

\`\`\`sh
ros2 run teleop_twist_keyboard teleop_twist_keyboard
\`\`\`

| Folder | What is in it |
|---|---|
| \`src/${s}\` | the base driver. Your motors go into \`drive_wheels\` |
| \`src/${e}_description\` | the model of the robot. Put your measurements in |
| \`src/${e}_bringup\` | the launch file and all settings |`}),...i]}function w(o,{name:e="my_ros2_ws",distro:c="lyrical",pc:a="linux"}={}){let r=[],l=/\/(build|install|log|\.git|__pycache__)\//,m=o.files(o.home).filter(n=>!l.test(`${n}/`)),i=new Set(m.map(n=>/^(.*?\/src)\/.*\/package\.xml$/.exec(n)?.[1]).filter(Boolean));for(let n of i)for(let s of m)s.startsWith(`${n}/`)&&r.push({name:`${e}/src/${s.slice(n.length+1)}`,data:String(o.read(s)),exec:o.node(s).x});if(!r.length)return null;let t=[...new Set(r.map(n=>/\/src\/([^/]+)\/package\.xml$/.exec(n.name)?.[1]).filter(Boolean))];return[...f({name:e,distro:c,pc:a,launch:null,about:`The packages you wrote on NodeToRobot${t.length?`: ${t.join(", ")}`:""}.`}),...r]}export{b as a,f as b,y as c,w as d};
