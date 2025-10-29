import React from "react"
import {
  SiPython,
  SiJavascript,
  SiExpress,
  SiTailwindcss,
  SiMongodb,
  SiPhp,
  SiReact,
} from "react-icons/si"

export interface Skill {
  name: string
  level: number
  icon: React.ReactElement
}

export interface SkillGroup {
  category: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Ngôn Ngữ Lập Trình",
    skills: [
      { name: "JavaScript", level: 30, icon: <SiJavascript className="text-yellow-500" /> },
      { name: "Python", level: 45, icon: <SiPython className="text-blue-500" /> },
      { name: "PHP", level: 50, icon: <SiPhp className="text-indigo-500" /> },
    ]
  },
  {
    category: "Frontend",
    skills: [
      { name: "ReactJS", level: 30, icon: <SiReact className="text-cyan-500" /> },
      { name: "TailwindCSS", level: 70, icon: <SiTailwindcss className="text-teal-500" /> },
    ]
  },
  {
    category: "Backend & Database",
    skills: [
      { name: "ExpressJS", level: 70, icon: <SiExpress className="text-gray-700" /> },
      { name: "MongoDB", level: 75, icon: <SiMongodb className="text-green-600" /> },
    ]
  }
]

export interface SkillDetail {
  title: string
  description: string
  color: string
}

export const skillDetails: SkillDetail[] = [
  {
    title: "Ngôn Ngữ Lập Trình",
    description: "Mình sử dụng chủ yếu Python cho các công việc hàng ngày và nhỏ gọn. Đối với các công việc đặc thù sẽ sử dụng Nodejs. ",
    color: "bg-yellow-500"
  },
  {
    title: "Frontend Development",
    description: "Mình không chuyên về Frontend, nhưng đã từng học qua tiếp cận với các project Vue.js. Mình có thể sử dụng Tailwindcss và các thư viện Component. Hiện tại mình đang có ý định học và chuyên về React",
    color: "bg-cyan-500"
  },
  {
    title: "Backend & Database",
    description: "Mình đã có kinh nghiệm xây dựng RestAPI với Express và hiện tại Express vẫn đang là ngôn ngữ mình dùng cho Backend của tất cả dự án. Mình có biết sơ qua về bảo mật API, authentication. Database mình thường lựa chọn MongoDB vì sự linh hoạt của nó, ngoài ra mình cũng có kinh nghiệm với MySQL",
    color: "bg-green-500"
  }
]

