var f=e=>Number.isInteger(e)?`${e}.0`:String(e),c=e=>e.split("_").map(t=>t[0].toUpperCase()+t.slice(1)).join(""),m=/^(import (math|sys|time)|from (functools|collections) )/;function u({name:e,imports:t=[],init:o=[],methods:i=[],main:d=null,top:a=""}){let s=[...new Set([...t,"import rclpy","from rclpy.node import Node"])],p=s.filter(n=>m.test(n)).sort(),_=s.filter(n=>!m.test(n)),$=[..._.filter(n=>n.startsWith("import ")).sort(),..._.filter(n=>n.startsWith("from ")).sort((n,r)=>n.split(" ")[1].localeCompare(r.split(" ")[1]))],l=n=>n.map(r=>r?`        ${r}`:"").join(`
`);return`${p.length?`${p.join(`
`)}

`:""}${$.join(`
`)}
${a?`
${a}
`:""}

class ${c(e)}(Node):
    def __init__(self):
        super().__init__('${e}')
${l(o)}
${i.map(([n,r])=>`
    def ${n}:
${l(r)}
`).join("")}

${d||`def main():
    rclpy.init()
    rclpy.spin(${c(e)}())`}


if __name__ == '__main__':
    main()
`}var g=(e,t)=>t.map(o=>`            '${o} = ${e}.${o}:main',
`).join("");function k(e,t,o=[]){return{...t,"CMakeLists.txt":`cmake_minimum_required(VERSION 3.20)
project(${e})

find_package(ament_cmake REQUIRED)
${o.map(i=>`find_package(${i} REQUIRED)
`).join("")}find_package(rosidl_default_generators REQUIRED)

rosidl_generate_interfaces(\${PROJECT_NAME}
${Object.keys(t).map(i=>`  "${i}"
`).join("")}${o.length?`  DEPENDENCIES ${o.join(" ")}
`:""})

ament_package()
`,"package.xml":`<?xml version="1.0"?>
<package format="3">
  <name>${e}</name>
  <version>0.0.0</version>
  <description>Types of our own</description>
  <maintainer email="kit@todo.todo">kit</maintainer>
  <license>Apache-2.0</license>

  <buildtool_depend>ament_cmake</buildtool_depend>
  <buildtool_depend>rosidl_default_generators</buildtool_depend>
${o.map(i=>`  <depend>${i}</depend>
`).join("")}  <exec_depend>rosidl_default_runtime</exec_depend>
  <member_of_group>rosidl_interface_packages</member_of_group>

  <export>
    <build_type>ament_cmake</build_type>
  </export>
</package>
`}}export{f as a,c as b,u as c,g as d,k as e};
