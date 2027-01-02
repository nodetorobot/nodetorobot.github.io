import{a,g as l,h as p,n as m}from"./chunk-LAMMVZZ4.js";import"./chunk-4U4OM2VP.js";import"./chunk-5TN4WCOU.js";import"./chunk-UHTO5Y5U.js";import"./chunk-XXJSKS4R.js";import"./chunk-ULX7Y6JZ.js";import"./chunk-LZYKEDW7.js";import"./chunk-LHRNNBJK.js";import"./chunk-UER6A3TT.js";import"./chunk-VGFWKAGX.js";import"./chunk-CCK6TQUC.js";import"./chunk-PFR67E7G.js";var I=e=>`'${e.replace(/'/g,"'\\''")}'`,B=e=>e.trim().split(`
`).at(-1)?.slice(0,160)||"nothing",x=(e,t,r,s=0)=>e.progs().some(o=>o.argv[0]===t&&(o.code===s||s===null)&&r.test(o.out)),D=(e,t)=>e.progs().some(r=>/^(g\+\+|clang\+\+)$/.test(r.argv[0])&&r.argv.some(s=>s.endsWith(t))&&r.code===0),R=(e,t,r,s)=>{let o=e.file(`~/cpp/${t}`);if(!o)return!1;let c=o,w=[];for(let[k,L,O]of r){if(!k.test(c))return e.tell(`We also run ${t} with other values, and could not find the line to change. Keep the lines that were there as they were.`),!1;c=c.replace(k,L),w.push(O||L)}let y=e.probe(`${t}${c}`,`mkdir -p /tmp/t; printf '%s' ${I(c)} > /tmp/t/a.cpp; g++ /tmp/t/a.cpp -o /tmp/t/a > /tmp/t/log 2>&1 && /tmp/t/a`);return y===null?!1:s(y)?!0:(e.tell(`Right for these values. But we also tried ${w.map(k=>`\`${k}\``).join(" and ")}, and then it printed \`${B(y)}\`. Let the program work it out.`),!1)},S=(e,t)=>e.sys.emit("edit",{fs:e.fs,path:t}),i=(e,t)=>[...e.g.nodes].find(r=>r.fq===t&&r.proc?.cpp&&r.alive!==!1)||null,M=e=>(e.s.heard||(e.s.heard=[],e.g.on("log",t=>{t.node.proc?.cpp&&e.s.heard.push({t:e.now,text:`[${t.node.name}]: ${t.text}
`})})),e.s.heard),f=(e,t)=>M(e).filter(r=>r.t>=e.s.since).flatMap(r=>[...r.text.matchAll(t)]),n=(e,t)=>e.file(`~/ros2_ws/src/${t}`)||"",v=e=>e.replace(/\/\/.*$/gm,"").replace(/\/\*[\s\S]*?\*\//g,""),u=(e,t,r)=>{let s=n(e,t);for(let[o,c]of r){if(!s.includes(o))throw new Error(`'${o}' is not in ${t}`);s=s.replace(o,()=>c)}e.write(`~/ros2_ws/src/${t}`,s)},z={"hello.cpp":`#include <iostream>
#include <string>

int main()
{
  std::string name = "Kit";
  std::cout << "Hello, " << name << std::endl;
  return 0;
}
`,"wheel.cpp":`#include <cmath>
#include <iostream>

// How far a wheel rolls: radius in metres, turns as a whole number.
double distance(double radius, int turns)
{
  // Return 2 * M_PI * radius * turns.
}

int main()
{
  std::cout << distance(0.036, 12) << " m" << std::endl;
  return 0;
}
`,"broken.cpp":`#include <iostream>

int main()
{
  int battery = "87";
  std::cout << "battery " << battery << " percent" << std::endl
  return 0;
}
`,"nearest.cpp":`#include <iostream>
#include <vector>

int main()
{
  // Distances of a lidar in metres. 0.0 means that nothing came back.
  std::vector<double> ranges = {1.25, 0.0, 0.84, 0.31, 2.4, 0.05, 0.97};
  double nearest = 100.0;

  // Go through ranges and keep the smallest good one in nearest.

  std::cout << "nearest: " << nearest << std::endl;
  return 0;
}
`},F=`#include <chrono>
#include <memory>
#include <string>

#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/string.hpp"

using namespace std::chrono_literals;

class Beacon : public rclcpp::Node
{
public:
  Beacon() : Node("beacon")
  {
    // 1. Create the publisher and the timer.
  }

private:
  void send()
  {
    // 2. Make a message, fill in data, and publish it.
  }

  rclcpp::Publisher<std_msgs::msg::String>::SharedPtr pub_;
  rclcpp::TimerBase::SharedPtr timer_;
  int count_ = 0;
};

int main(int argc, char ** argv)
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<Beacon>());
  rclcpp::shutdown();
  return 0;
}
`,U=(e,t,r="")=>{let s=n(e,t),o=e.probe(`c${t}${s}`,`source /opt/ros/lyrical/setup.bash; mkdir -p /tmp/t; printf '%s' ${I(s)} > /tmp/t/b.cpp; g++ ${r} -c /tmp/t/b.cpp -o /tmp/t/b.o && echo compiles`);if(o===null)return!1;if(/^compiles$/m.test(o))return!0;let c=/b\.cpp:(\d+):\d+: error: (.*)/.exec(o);return e.tell(`It does not compile yet. ${c?`Line ${c[1]}: \`${c[2]}\``:"Look for a missing semicolon or bracket."}`),!1},W=`#include <chrono>
#include <memory>

#include "rclcpp/rclcpp.hpp"
#include "sensor_msgs/msg/image.hpp"

// How bright is the picture? Looks at every 1000th byte.
double brightness(sensor_msgs::msg::Image image)
{
  double sum = 0;
  size_t n = 0;
  for (size_t i = 0; i < image.data.size(); i += 1000) {
    sum += image.data[i];
    n++;
  }
  return n > 0 ? sum / n : 0;
}

class Watcher : public rclcpp::Node
{
public:
  Watcher() : Node("watcher")
  {
    // Subscribe to "image" here. Each picture goes to on_image().
  }

private:
  void on_image(sensor_msgs::msg::Image::ConstSharedPtr msg)
  {
    auto start = std::chrono::steady_clock::now();
    double b = brightness(*msg);
    std::chrono::duration<double, std::milli> took = std::chrono::steady_clock::now() - start;
    RCLCPP_INFO(get_logger(), "%u x %u, brightness %.0f, took %.3f ms", msg->width, msg->height, b, took.count());
  }

  rclcpp::Subscription<sensor_msgs::msg::Image>::SharedPtr sub_;
};

int main(int argc, char ** argv)
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<Watcher>());
  rclcpp::shutdown();
  return 0;
}
`,G=`#include <chrono>
#include <memory>
#include <utility>

#include "rclcpp/rclcpp.hpp"
#include "sensor_msgs/msg/image.hpp"

using namespace std::chrono_literals;
using sensor_msgs::msg::Image;

// Sends a picture twice per second.
class Camera : public rclcpp::Node
{
public:
  explicit Camera(const rclcpp::NodeOptions & options) : Node("camera", options)
  {
    pub_ = create_publisher<Image>("picture", 10);
    timer_ = create_wall_timer(500ms, [this]() { send(); });
  }

private:
  void send()
  {
    auto image = std::make_unique<Image>();
    image->width = 1280;
    image->height = 720;
    image->encoding = "rgb8";
    image->step = 3 * image->width;
    image->data.resize(image->step * image->height);
    RCLCPP_INFO(get_logger(), "sent     the picture at %p", static_cast<void *>(image.get()));
    pub_->publish(*image);
  }

  rclcpp::Publisher<Image>::SharedPtr pub_;
  rclcpp::TimerBase::SharedPtr timer_;
};

// Only says where the picture lies that it was given.
class Viewer : public rclcpp::Node
{
public:
  explicit Viewer(const rclcpp::NodeOptions & options) : Node("viewer", options)
  {
    sub_ = create_subscription<Image>("picture", 10, [this](Image::ConstSharedPtr msg) {
      RCLCPP_INFO(get_logger(), "received the picture at %p", static_cast<const void *>(msg.get()));
    });
  }

private:
  rclcpp::Subscription<Image>::SharedPtr sub_;
};

int main(int argc, char ** argv)
{
  rclcpp::init(argc, argv);
  auto options = rclcpp::NodeOptions().use_intra_process_comms(false);
  auto camera = std::make_shared<Camera>(options);
  auto viewer = std::make_shared<Viewer>(options);
  rclcpp::executors::SingleThreadedExecutor executor;
  executor.add_node(camera);
  executor.add_node(viewer);
  executor.spin();
  rclcpp::shutdown();
  return 0;
}
`,H=async e=>{let{rosContext:t}=await import("./machine-UWUO6FHJ.js"),r=t(e).node("front_camera",{lang:"cpp"}),s=r.pub("image","sensor_msgs/msg/Image",{reliability:"reliable",depth:2}),o=0;return r.timer(250,()=>{let c=new Uint8Array(2764800).fill(110+Math.round(20*Math.sin(o++/5)));s.publish({header:{stamp:e.sys.sched.stamp(),frame_id:"camera"},height:720,width:1280,encoding:"rgb8",is_bigendian:0,step:3840,data:c})}),e.forever()},P=e=>f(e,/took ([\d.]+) ms/g).map(t=>Number(t[1])),T=e=>{let t=f(e,/\[(camera|viewer)\]: (?:sent|received)\s+the picture at (0x[0-9a-f]+)/g).map(s=>[s[1],s[2]]),r=[];for(let s=1;s<t.length;s++)t[s-1][0]==="camera"&&t[s][0]==="viewer"&&r.push(t[s-1][1]===t[s][1]);return r},q=`#pragma once

#include <memory>
#include <vector>

#include "geometry_msgs/msg/twist.hpp"
#include "rclcpp/rclcpp.hpp"
#include "std_srvs/srv/set_bool.hpp"

// Passes speed commands on, but never faster than max_speed.
class Limiter : public rclcpp::Node
{
public:
  Limiter();

private:
  void on_cmd(const geometry_msgs::msg::Twist & msg);
  rcl_interfaces::msg::SetParametersResult on_params(const std::vector<rclcpp::Parameter> & params);
  void on_enable(
    const std::shared_ptr<std_srvs::srv::SetBool::Request> request,
    std::shared_ptr<std_srvs::srv::SetBool::Response> response);

  double max_speed_ = 1.0;
  bool enabled_ = true;
  rclcpp::Subscription<geometry_msgs::msg::Twist>::SharedPtr sub_;
  rclcpp::Publisher<geometry_msgs::msg::Twist>::SharedPtr pub_;
  rclcpp::Service<std_srvs::srv::SetBool>::SharedPtr service_;
  OnSetParametersCallbackHandle::SharedPtr on_set_;
};
`,K=`#include "kit_drive/limiter.hpp"

#include "kit_drive/limit.hpp"

using std::placeholders::_1;
using std::placeholders::_2;

Limiter::Limiter() : Node("limiter")
{
  // 1. Declare the parameter max_speed here.
  pub_ = create_publisher<geometry_msgs::msg::Twist>("/turtle1/cmd_vel", 10);
  sub_ = create_subscription<geometry_msgs::msg::Twist>(
    "cmd_vel_in", 10, std::bind(&Limiter::on_cmd, this, _1));
  service_ = create_service<std_srvs::srv::SetBool>(
    "~/enable", std::bind(&Limiter::on_enable, this, _1, _2));
  on_set_ = add_on_set_parameters_callback(std::bind(&Limiter::on_params, this, _1));
  RCLCPP_INFO(get_logger(), "ready, at most %.2f m/s", max_speed_);
}

void Limiter::on_cmd(const geometry_msgs::msg::Twist & msg)
{
  geometry_msgs::msg::Twist out;
  if (enabled_) {
    out.linear.x = limit(msg.linear.x, max_speed_);
    out.angular.z = msg.angular.z;
  }
  pub_->publish(out);
}

rcl_interfaces::msg::SetParametersResult Limiter::on_params(
  const std::vector<rclcpp::Parameter> & params)
{
  // 2. Check the new value and store it.
  (void)params;
  rcl_interfaces::msg::SetParametersResult result;
  result.successful = true;
  return result;
}

void Limiter::on_enable(
  const std::shared_ptr<std_srvs::srv::SetBool::Request> request,
  std::shared_ptr<std_srvs::srv::SetBool::Response> response)
{
  // 3. Store request->data in enabled_, and set response->success.
  response->message = request->data ? "driving allowed" : "stopped";
}
`,Q=[`  // 2. Check the new value and store it.
  (void)params;
  rcl_interfaces::msg::SetParametersResult result;
  result.successful = true;
  return result;
`,`  rcl_interfaces::msg::SetParametersResult result;
  result.successful = true;
  for (const auto & p : params) {
    if (p.get_name() == "max_speed") {
      if (p.as_double() < 0) {
        result.successful = false;
        result.reason = "max_speed must not be negative";
      } else {
        max_speed_ = p.as_double();
      }
    }
  }
  return result;
`],X=`#pragma once

#include <algorithm>

// Keeps a speed within the limit, in both directions.
inline double limit(double value, double max)
{
  return std::min(value, max);
}
`,V=`#include <gtest/gtest.h>

#include "kit_drive/limit.hpp"

TEST(Limit, KeepsSlowSpeeds) { EXPECT_DOUBLE_EQ(limit(0.3, 1.0), 0.3); }

TEST(Limit, StopsAtTheLimit) { EXPECT_DOUBLE_EQ(limit(5.0, 1.0), 1.0); }

TEST(Limit, WorksBackwardsToo) { EXPECT_DOUBLE_EQ(limit(-5.0, 1.0), -1.0); }
`,j=`cmake_minimum_required(VERSION 3.20)
project(kit_drive)

if(CMAKE_COMPILER_IS_GNUCXX OR CMAKE_CXX_COMPILER_ID MATCHES "Clang")
  add_compile_options(-Wall -Wextra -Wpedantic)
endif()

find_package(ament_cmake REQUIRED)
find_package(rclcpp REQUIRED)
find_package(geometry_msgs REQUIRED)
find_package(std_srvs REQUIRED)

# One program, made from two files.
add_executable(limiter src/main.cpp src/limiter.cpp)
target_include_directories(limiter PUBLIC include)
target_link_libraries(limiter PUBLIC
  rclcpp::rclcpp geometry_msgs::geometry_msgs std_srvs::std_srvs)

install(TARGETS limiter DESTINATION lib/\${PROJECT_NAME})

if(BUILD_TESTING)
  find_package(ament_cmake_gtest REQUIRED)
  ament_add_gtest(test_limit test/test_limit.cpp)
  target_include_directories(test_limit PRIVATE include)
endif()

ament_package()
`,J=(e,t)=>`#include "${t}"

int main(int argc, char ** argv)
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<${e}>());
  rclcpp::shutdown();
  return 0;
}
`,$=e=>(e.s.outs||(e.s.outs=[],e.g.tap("/turtle1/cmd_vel",(t,r)=>{e.s.outs.push({x:t.linear.x,z:t.angular.z,t:e.now,cpp:!!(r?.node||r?.pub?.node)?.proc?.cpp})}),e.s.ins=[],e.g.tap("/cmd_vel_in",t=>{e.s.ins.push({x:t.linear.x,z:t.angular.z,t:e.now})})),e.s.outs),C=e=>{$(e);let t=e.s.ins.findLast(s=>s.t>=e.s.since),r=t&&e.s.outs.find(s=>s.t>=t.t);return r?[t,r]:null},Y=`#include <atomic>
#include <chrono>
#include <memory>
#include <mutex>
#include <thread>

#include "kit_odom/slow.hpp"
#include "rclcpp/rclcpp.hpp"

using namespace std::chrono_literals;

class Odometer : public rclcpp::Node
{
public:
  Odometer() : Node("odometer")
  {
    group_ = create_callback_group(rclcpp::CallbackGroupType::MutuallyExclusive);
    left_timer_ = create_wall_timer(2ms, [this]() { on_left(); }, group_);
    right_timer_ = create_wall_timer(2ms, [this]() { on_right(); }, group_);
    display_timer_ = create_wall_timer(1s, [this]() { on_display(); }, group_);
  }

private:
  // Each wheel reports one tick every 2 ms.
  void on_left()
  {
    left_++;
    total_ = plus_one(total_);
    clock_.tick();
  }

  void on_right()
  {
    right_++;
    total_ = plus_one(total_);
  }

  void on_display()
  {
    report();
    std::this_thread::sleep_for(300ms);  // drawing takes a while
  }

  void report()
  {
    RCLCPP_INFO(
      get_logger(), "left %d, right %d, total %d, latest tick was %.0f ms late",
      left_.load(), right_.load(), total_, clock_.worst_ms());
  }

  int total_ = 0;
  std::atomic<int> left_ = 0;
  std::atomic<int> right_ = 0;
  Lateness clock_;
  rclcpp::CallbackGroup::SharedPtr group_;
  rclcpp::TimerBase::SharedPtr left_timer_, right_timer_, display_timer_;
};

int main(int argc, char ** argv)
{
  rclcpp::init(argc, argv);
  auto node = std::make_shared<Odometer>();
  rclcpp::executors::SingleThreadedExecutor executor;
  executor.add_node(node);
  executor.spin();
  rclcpp::shutdown();
  return 0;
}
`,Z=`#pragma once

#include <atomic>
#include <chrono>
#include <thread>

// Adds one, slowly. On a real robot this takes a few nanoseconds, and a data
// race may need weeks to show itself. Here you do not have to wait that long.
inline int plus_one(int x)
{
  std::this_thread::sleep_for(std::chrono::microseconds(50));
  return x + 1;
}

// Measures how late the ticks of one wheel are handled.
class Lateness
{
public:
  void tick()
  {
    using namespace std::chrono;
    int64_t now = duration_cast<microseconds>(steady_clock::now().time_since_epoch()).count();
    int64_t before = last_.exchange(now);
    if (before != 0 && now - before - 2000 > worst_) {
      worst_ = now - before - 2000;
    }
  }
  // The worst since the last call.
  double worst_ms() { return worst_.exchange(0) / 1000.0; }

private:
  std::atomic<int64_t> last_ = 0;
  std::atomic<int64_t> worst_ = 0;
};
`,g=e=>f(e,/left (\d+), right (\d+), total (\d+), latest tick was (\d+) ms late/g).map(t=>({l:+t[1],r:+t[2],t:+t[3],late:+t[4]})),ee=`#include <algorithm>
#include <atomic>
#include <chrono>
#include <memory>
#include <mutex>
#include <vector>

#include "kit_rt/helpers.hpp"
#include "rclcpp/rclcpp.hpp"

using namespace std::chrono_literals;

class Control : public rclcpp::Node
{
public:
  Control() : Node("control")
  {
    control_group_ = create_callback_group(rclcpp::CallbackGroupType::MutuallyExclusive);
    gyro_group_ = create_callback_group(rclcpp::CallbackGroupType::MutuallyExclusive);
    map_group_ = create_callback_group(rclcpp::CallbackGroupType::MutuallyExclusive);

    control_timer_ = create_wall_timer(5ms, [this]() { on_control(); }, control_group_);
    gyro_timer_ = create_wall_timer(5ms, [this]() { rate_ = gyro_.read(); }, gyro_group_);
    map_timer_ = create_wall_timer(1s, [this]() { on_map(); }, map_group_);
    report_timer_ = create_wall_timer(1s, [this]() {
      RCLCPP_INFO(get_logger(), "%s", watch_.report().c_str());
    }, map_group_);
  }

private:
  // The control loop: 200 times per second, and never late.
  void on_control()
  {
    watch_.begin();
    double limit = 0;
    {
      std::lock_guard<std::mutex> lock(mutex_);
      limit = limit_;
    }
    double rate = gyro_.read();
    std::vector<double> room(400000);
    command_ = std::clamp(smooth(room, rate), -limit, limit);
    watch_.end();
  }

  // Works out how fast Kit may drive. The map tells where it is narrow.
  void on_map()
  {
    std::lock_guard<std::mutex> lock(mutex_);
    double limit = slowest_speed_in_new_map();
    limit_ = limit;
  }

  std::mutex mutex_;
  double limit_ = 1.0;
  double command_ = 0.0;
  std::atomic<double> rate_ = 0.0;
  Gyro gyro_;
  Punctuality watch_{5ms};
  rclcpp::CallbackGroup::SharedPtr control_group_, gyro_group_, map_group_;
  rclcpp::TimerBase::SharedPtr control_timer_, gyro_timer_, map_timer_, report_timer_;
};

int main(int argc, char ** argv)
{
  rclcpp::init(argc, argv);
  auto node = std::make_shared<Control>();
  rclcpp::executors::MultiThreadedExecutor executor;
  executor.add_node(node);
  executor.spin();
  rclcpp::shutdown();
  return 0;
}
`,N=`#pragma once

#include <atomic>
#include <chrono>
#include <cmath>
#include <cstdio>
#include <string>
#include <thread>
#include <vector>

// Stands for a gyroscope at the end of a serial cable. read() asks, and waits
// for the answer. That takes 1 to 4 ms.
class Gyro
{
public:
  double read()
  {
    int n = n_++;
    std::this_thread::sleep_for(std::chrono::microseconds(1000 + (n * 37 % 100) * 30));
    return 0.2 * std::sin(n * 0.01);
  }

private:
  std::atomic<int> n_ = 0;
};

// Takes 40 ms: goes through the whole map.
inline double slowest_speed_in_new_map()
{
  std::this_thread::sleep_for(std::chrono::milliseconds(40));
  return 0.8;
}

// Calms the readings of the gyroscope. It needs room for its numbers.
inline double smooth(std::vector<double> & room, double rate)
{
  size_t n = room.size();
  room[0] = rate;
  double sum = 0;
  for (size_t i = 0; i < 8; i++) {
    sum += room[i * (n / 8)];
  }
  return -2.0 * (rate + sum / 8);
}

// Compares the end of each cycle with its plan.
class Punctuality
{
public:
  explicit Punctuality(std::chrono::nanoseconds period) : period_(period) {}
  void begin()
  {
    auto now = std::chrono::steady_clock::now();
    if (cycles_ == 0 && first_ == std::chrono::steady_clock::time_point()) {
      first_ = now;
    }
    // A cycle belongs to the plan it is nearest to.
    plan_ = first_ + (now - first_ + std::chrono::microseconds(500)) / period_ * period_;
  }
  void end()
  {
    std::chrono::duration<double, std::milli> after = std::chrono::steady_clock::now() - plan_;
    cycles_++;
    if (after.count() > 1.0) {
      late_++;
    }
    if (after.count() > worst_) {
      worst_ = after.count();
    }
  }
  std::string report()
  {
    char text[80];
    std::snprintf(text, sizeof text, "%d cycles, %d late, worst %.2f ms", cycles_.exchange(0), late_.exchange(0), worst_.exchange(0.0));
    return text;
  }

private:
  std::chrono::nanoseconds period_;
  std::chrono::steady_clock::time_point first_, plan_;
  std::atomic<int> cycles_ = 0, late_ = 0;
  std::atomic<double> worst_ = 0.0;
};
`,h=e=>f(e,/(\d+) cycles, (\d+) late, worst ([\d.]+) ms/g).map(t=>({n:+t[1],late:+t[2],ms:+t[3]})).slice(1),te=`#include <chrono>
#include <memory>
#include <string>

#include "geometry_msgs/msg/twist.hpp"
#include "rclcpp/rclcpp.hpp"
#include "std_msgs/msg/float64_multi_array.hpp"

using namespace std::chrono_literals;
using geometry_msgs::msg::Twist;
using std_msgs::msg::Float64MultiArray;

constexpr int RADIUS_MM = 36;      // radius of the wheels
constexpr double BASE = 0.16;      // distance between them in metres

class Driver : public rclcpp::Node
{
public:
  Driver() : Node("driver")
  {
    cmd_sub_ = create_subscription<Twist>(
      "/cmd_vel", 10, [this](Twist::ConstSharedPtr msg) { on_cmd(msg); });
    trim_sub_ = create_subscription<Float64MultiArray>(
      "/trim", 10, [this](const Float64MultiArray & msg) { on_trim(msg); });
    speeds_pub_ = create_publisher<Float64MultiArray>("/wheel_speeds", 10);
    timer_ = create_wall_timer(50ms, [this]() { on_timer(); });
    status_timer_ = create_wall_timer(1s, [this]() { on_status(); });
    RCLCPP_INFO(get_logger(), "motor driver ready");
  }

private:
  void on_cmd(Twist::ConstSharedPtr msg)
  {
    cmd_ = msg;
    std::string text = "forward " + std::to_string(msg->linear.x) + " m/s, turning " +
      std::to_string(msg->angular.z) + " rad/s";
    last_text_ = text.c_str();
  }

  // Small corrections for the left and the right wheel.
  void on_trim(const Float64MultiArray & msg)
  {
    trim_left_ = msg.data[0];
    trim_right_ = msg.data[1];
  }

  void on_timer()
  {
    double v = cmd_->linear.x;
    double w = cmd_->angular.z;
    Float64MultiArray out;
    out.data.push_back(to_rad(v - w * BASE / 2) * trim_left_);
    out.data.push_back(to_rad(v + w * BASE / 2) * trim_right_);
    speeds_pub_->publish(out);
  }

  void on_status() { RCLCPP_INFO(get_logger(), "last command: %s", last_text_); }

  // Speed of the rim in m/s to speed of the wheel in rad/s.
  double to_rad(double speed) const { return speed / radius_; }

  const double radius_ = RADIUS_MM / 1000;
  double trim_left_ = 1.0;
  double trim_right_ = 1.0;
  Twist::ConstSharedPtr cmd_;
  const char * last_text_ = "none yet";
  rclcpp::Subscription<Twist>::SharedPtr cmd_sub_;
  rclcpp::Subscription<Float64MultiArray>::SharedPtr trim_sub_;
  rclcpp::Publisher<Float64MultiArray>::SharedPtr speeds_pub_;
  rclcpp::TimerBase::SharedPtr timer_, status_timer_;
};

int main(int argc, char ** argv)
{
  rclcpp::init(argc, argv);
  rclcpp::spin(std::make_shared<Driver>());
  rclcpp::shutdown();
  return 0;
}
`,b=e=>{if(e.s.boss)return e.s.boss;let t=e.s.boss={cmds:0,first:null,empty:null,short:0,speeds:null},r=()=>i(e,"/driver");return e.g.tap("/cmd_vel",s=>{t.first??=e.now,r()&&t.cmds++,t.cmd={v:s.linear.x,w:s.angular.z,t:e.now}}),e.g.tap("/trim",s=>{let o=r();o&&s.data.length===0&&(t.empty={t:e.now,pid:o.proc.pid}),s.data.length>=2&&(t.trim=[...s.data])}),e.g.tap("/wheel_speeds",s=>{t.speeds={d:[...s.data],t:e.now}}),t},d=e=>({cpp:!0,keep:!0,views:["files"],...e,async setup(t){M(t),await e.setup(t)}}),_=e=>`~/ros2_ws/src/${e}`,ie={x1:d({sourced:!1,tabs:["files"],open:"~/cpp/hello.cpp",setup(e){for(let[t,r]of Object.entries(z))e.write(`~/cpp/${t}`,r);e.write("~/.bashrc",`cd ~/cpp
`)},steps:[{check:e=>D(e,"hello.cpp")&&e.progs().some(t=>/hello$/.test(t.argv[0])&&t.code===0&&/^Hello, /m.test(t.out))},{},{check:e=>x(e,"./wheel",/^2\.7143\d* m$/m)&&R(e,"wheel.cpp",[[/distance\(0\.036, 12\)/,"distance(0.05, 10)"]],t=>/^3\.14159\d* m$/m.test(t))},{check:e=>x(e,"./broken",/^battery 87 percent$/m)},{},{check:e=>x(e,"./nearest",/^nearest: 0\.31$/m)&&R(e,"nearest.cpp",[[/\{1\.25,[^}]*\}/,"{0.1, 3.5, 0.02, 0.77, 0.9}","other distances"]],t=>/^nearest: 0\.77$/m.test(t))}]}),x2:d({terms:2,views:["files","graph"],setup(e){l(e),e.write(`${a}/src/.keep`,""),p(e)},steps:[{check:e=>e.fs.isFile(`${a}/src/kit_cpp/CMakeLists.txt`)&&/ament_cmake/.test(n(e,"kit_cpp/package.xml"))},{},{begin(e){n(e,"kit_cpp/src/beacon.cpp")||e.write(_("kit_cpp/src/beacon.cpp"),F),S(e,`${a}/src/kit_cpp/src/beacon.cpp`)},check:e=>{let t=v(n(e,"kit_cpp/src/beacon.cpp"));return/create_publisher\s*</.test(t)&&/create_(wall_)?timer\s*\(/.test(t)&&/publish\s*\(/.test(t)&&U(e,"kit_cpp/src/beacon.cpp")}},{begin(e){S(e,`${a}/src/kit_cpp/CMakeLists.txt`)},check:e=>{let t=n(e,"kit_cpp/CMakeLists.txt").replace(/#.*$/gm,"");return/add_executable\s*\(\s*beacon\s+src\/beacon\.cpp/.test(t)&&/target_link_libraries\s*\(\s*beacon[^)]*rclcpp/.test(t)&&/target_link_libraries\s*\(\s*beacon[^)]*std_msgs/.test(t)&&/install\s*\(\s*TARGETS\s+beacon/.test(t)}},{check:e=>{let t=i(e,"/beacon");return!!t&&e.pubs("/beacon").some(r=>r.node===t&&r.count>0)}},{check:e=>e.flows("/beacon")&&e.saw(/data: .*Kit|data: \S/)},{check:e=>!!i(e,"/beacon")&&e.now-i(e,"/beacon").born>1500&&e.rate("/beacon")>4.4&&e.rate("/beacon")<6},{}]}),x3:d({terms:2,views:["files","graph"],open:_("kit_cam/src/watcher.cpp"),async setup(e){m(e,"kit_cam",{deps:["rclcpp","sensor_msgs"],execs:{watcher:"src/watcher.cpp",pipeline:"src/pipeline.cpp"},files:{"src/watcher.cpp":W,"src/pipeline.cpp":G}}),l(e),p(e),e.sys.addPackage({name:"kit_camera",desc:"A camera for this lesson.",execs:{camera:H}}),await e.background("ros2 run kit_camera camera")},steps:[{check:e=>!!i(e,"/watcher")&&P(e).length>1},{},{check:e=>!!i(e,"/watcher")&&P(e).length>2&&P(e).slice(-2).every(t=>t<.1)&&!/brightness\s*\(\s*(const\s+)?sensor_msgs::msg::Image\s+\w+\s*\)/.test(v(n(e,"kit_cam/src/watcher.cpp")))},{begin(e){S(e,`${a}/src/kit_cam/src/pipeline.cpp`)},check:e=>!!i(e,"/viewer")&&T(e).length>1},{check:e=>!!i(e,"/viewer")&&T(e).length>1&&T(e).slice(-2).every(Boolean)},{}]}),x4:d({terms:2,tabs:["files","robot","graph","log"],views:["files","robot"],open:_("kit_drive/src/limiter.cpp"),async setup(e){m(e,"kit_drive",{deps:["rclcpp","geometry_msgs","std_srvs"],files:{"src/limiter.cpp":K,"src/main.cpp":J("Limiter","kit_drive/limiter.hpp"),"include/kit_drive/limiter.hpp":q,"include/kit_drive/limit.hpp":X,"test/test_limit.cpp":V,"CMakeLists.txt":j}}),l(e),p(e),await e.background("ros2 run turtlesim turtlesim_node"),$(e)},steps:[{check:e=>{let t=i(e,"/limiter");return!!t&&t.params.get("max_speed")?.v===.5&&t.params.get("max_speed")?.t==="double"}},{check:e=>{let t=C(e),r=i(e,"/limiter");return!!t&&!!r&&t[0].x>1&&Math.abs(t[1].x-r.params.get("max_speed")?.v)<1e-9}},{acts:{params:e=>u(e,"kit_drive/src/limiter.cpp",[Q])},check:e=>{let t=i(e,"/limiter");if(!t||!e.saw(/Setting parameter failed: ?.*\S/)||t.params.get("max_speed")?.v!==2)return!1;let s=e.mem.b??={};if(!s.sent)return s.sent=e.now,e.background("ros2 topic pub --once /cmd_vel_in geometry_msgs/msg/Twist '{linear: {x: 7.0}}'",{wait:0}),!1;let o=C(e);return!o||e.now-s.sent<800?!1:Math.abs(o[1].x-2)<1e-9?!0:(e.tell("The new value is accepted, but the limiter still uses the old one. Store it: `max_speed_ = p.as_double();`"),!1)}},{check:e=>{if(!i(e,"/limiter")||!e.saw(/success=True/i))return!1;let r=e.mem.b??={};if(!r.sent)return r.sent=e.now,e.background("ros2 topic pub --once /cmd_vel_in geometry_msgs/msg/Twist '{linear: {x: 1.5}}'",{wait:0}),!1;let s=C(e);return!!s&&s[0].x===1.5&&s[1].x===0}},{},{check:e=>A(e)&&se(e)}]}),x5:d({terms:2,views:["files"],open:_("kit_odom/src/odometer.cpp"),setup(e){m(e,"kit_odom",{deps:["rclcpp"],execs:{odometer:"src/odometer.cpp"},more:`target_include_directories(odometer PUBLIC include)
`,files:{"src/odometer.cpp":Y,"include/kit_odom/slow.hpp":Z}}),l(e),p(e)},steps:[{check:e=>!!i(e,"/odometer")&&g(e).length>2&&g(e).at(-1).late>200},{check:e=>!!i(e,"/odometer")&&g(e).length>2&&g(e).slice(-2).every(t=>t.late<50)},{},{check:e=>e.saw(/ThreadSanitizer: data race[\s\S]*odometer\.cpp:\d+/)},{acts:{lock:e=>{u(e,"kit_odom/src/odometer.cpp",[[`    left_++;
`,`    std::lock_guard<std::mutex> lock(mutex_);
    left_++;
`],[`    right_++;
`,`    std::lock_guard<std::mutex> lock(mutex_);
    right_++;
`],[`  void report()
  {
`,`  void report()
  {
    std::lock_guard<std::mutex> lock(mutex_);
`],[`  int total_ = 0;
`,`  int total_ = 0;
  std::mutex mutex_;
`]])}},check:e=>{let t=g(e).slice(-3);return!i(e,"/odometer")||t.length<3||i(e,"/odometer").proc.sanitize?!1:t.every(r=>Math.abs(r.l+r.r-r.t)<=2&&r.late<50&&r.l>400)?!!/lock_guard|scoped_lock|unique_lock|\.lock\s*\(|atomic\s*<\s*int\s*>\s+total_/.test(v(n(e,"kit_odom/src/odometer.cpp"))):(t.every(r=>r.late>=200)&&e.tell("The total is right, but the ticks are late again. Is the lock held while the display is drawn? Take it in `report()`, not in `on_display()`."),!1)}},{},{}]}),x6:d({terms:2,views:["files"],open:_("kit_rt/src/control.cpp"),setup(e){m(e,"kit_rt",{deps:["rclcpp"],execs:{control:"src/control.cpp"},more:`target_include_directories(control PUBLIC include)
`,files:{"src/control.cpp":ee,"include/kit_rt/helpers.hpp":N}}),l(e),p(e)},steps:[{check:e=>!!i(e,"/control")&&h(e).length>1&&h(e).at(-1).ms>5},{},{acts:{lock:e=>u(e,"kit_rt/src/control.cpp",[[`    std::lock_guard<std::mutex> lock(mutex_);
    double limit = slowest_speed_in_new_map();
`,`    double limit = slowest_speed_in_new_map();
    std::lock_guard<std::mutex> lock(mutex_);
`]])},check:e=>{let t=h(e).slice(-2);return!!i(e,"/control")&&t.length>1&&t.every(r=>r.ms<8)&&E(e,"slowest_speed_in_new_map","lock_guard|scoped_lock|unique_lock|atomic<double>\\s+limit_")}},{check:e=>{let t=h(e).slice(-2);return!!i(e,"/control")&&t.length>1&&t.every(r=>r.ms<1&&r.n>180)&&E(e,"gyro_\\.read","rate_")}},{acts:{room:e=>u(e,"kit_rt/src/control.cpp",[[`    std::vector<double> room(400000);
`,""],["smooth(room, rate)","smooth(room_, rate)"],[`  double limit_ = 1.0;
`,`  double limit_ = 1.0;
  std::vector<double> room_ = std::vector<double>(400000);
`]])},check:e=>{let t=h(e).slice(-3);return!!i(e,"/control")&&t.length>2&&t.every(r=>r.ms<.2&&r.n>180)&&E(e,"smooth\\s*\\(","slowest_speed_in_new_map")}},{}]}),x7:d({boss:!0,terms:2,views:["files","log"],open:_("kit_motor/src/driver.cpp"),setup(e){m(e,"kit_motor",{deps:["rclcpp","geometry_msgs","std_msgs"],execs:{driver:"src/driver.cpp"},files:{"src/driver.cpp":te}}),l(e),p(e),b(e)},steps:[{acts:{repair:e=>u(e,"kit_motor/src/driver.cpp",[[`  void on_timer()
  {
`,`  void on_timer()
  {
    if (!cmd_) {
      return;
    }
`],[`    trim_left_ = msg.data[0];
`,`    if (msg.data.size() < 2) {
      RCLCPP_WARN(get_logger(), "a trim needs two numbers, not %zu", msg.data.size());
      return;
    }
    trim_left_ = msg.data[0];
`],['    std::string text = "forward "','    last_text_ = "forward "'],[`    last_text_ = text.c_str();
`,""],["  const char * last_text_ =","  std::string last_text_ ="],['last command: %s", last_text_);','last command: %s", last_text_.c_str());'],["RADIUS_MM / 1000;","RADIUS_MM / 1000.0;"]])},checks:[{ok:e=>{let t=i(e,"/driver"),r=b(e);return!!t&&e.now-t.born>5e3&&(r.first===null||r.first-t.born>5e3)}},{ok:e=>{let t=i(e,"/driver"),r=b(e);return!!t&&!!r.empty&&r.empty.pid===t.proc.pid&&e.now-r.empty.t>600}},{ok:e=>{let t=i(e,"/driver"),r=b(e);return!t||r.cmds<20||!r.cmd?!1:(f(e,/last command: (.*)/g).at(-1)?.[1]||"").includes(r.cmd.v.toFixed(2))&&e.now-t.born>2e3}},{ok:e=>{let t=i(e,"/driver"),r=b(e);if(!t||!r.cmd||!r.speeds||r.speeds.t-r.cmd.t<40||r.cmd.v<.05)return!1;let[s,o]=r.trim||[1,1],c=w=>(r.cmd.v+w*r.cmd.w*.16/2)/.036;return Math.abs(r.speeds.d[0]-c(-1)*s)<1e-6&&Math.abs(r.speeds.d[1]-c(1)*o)<1e-6}}]}]})},re=`#include <cstdio>
%
int main() { std::printf("%.2f %.2f %.2f %.2f", limit(-9.0, 0.4), limit(9.0, 0.4), limit(-0.1, 0.4), limit(0.25, 0.4)); }
`;function se(e){let t=n(e,"kit_drive/include/kit_drive/limit.hpp");if(!t)return!1;let r=re.replace(`%
`,()=>`${t.replace("#pragma once","")}
`),s=e.probe(`limit${t}`,`mkdir -p /tmp/t; printf '%s' ${I(r)} > /tmp/t/l.cpp; g++ /tmp/t/l.cpp -o /tmp/t/l && /tmp/t/l`);return s===null?!1:/-0\.40 0\.40 -0\.10 0\.25/.test(s)?!0:(A(e)&&e.tell("The visible tests pass, but we also tried `limit()` with other numbers, and there it was wrong. It has to work for every value."),!1)}function A(e){return e.progs().some(t=>/colcon test\b/.test(t.line)&&t.code===0&&/Summary: \d+ package/.test(t.out)&&!/failure/.test(t.out))&&e.fs.files(`${a}/build/kit_drive`).some(t=>/\.xml$/.test(t))}function E(e,...t){let r=v(n(e,"kit_rt/src/control.cpp")),s=t.every(o=>new RegExp(o).test(r))&&n(e,"kit_rt/include/kit_rt/helpers.hpp")===N;return s||e.tell("Punctual, but some of the work is gone. The gyroscope, the map and `smooth()` are all still needed, and `helpers.hpp` stays as it is. Only the place where they are waited for may change."),s}export{ie as default};
