import BakerywebImage from "@/assets/Bakeryweb.png"

export interface Project {
  id: string
  title: string
  description: string
  image: string
  badge: {
    text: string
    color: string
  }
  technologies: {
    name: string
    color: string
  }[]
  links: {
    github: string
    demo: string
  }
  themeColor: string
}

export const projects: Project[] = [
  {
    id: "Bakery site",
    title: "Bakery site (Đang phát triển)",
    description: "Website dành cho tiệm bánh. Có chức năng đặt hàng, tra cứu menu. Admin : Quản lí người dùng, đơn hàng, sản phẩm",
    image: BakerywebImage,
    badge: {
      text: "Featured",
      color: "bg-orange-600"
    },
    technologies: [
      { name: "Vue.js", color: "blue" },
      { name: "Express.js", color: "orange" },
      { name: "MongoDB", color: "green" },
      { name: "Node.JS", color: "gray" }
    ],
    links: {
      github: "https://github.com/Ponie25/FinalBakery",
      demo: "https://final-bakery-lake.vercel.app/"
    },
    themeColor: "orange"
  }
]

