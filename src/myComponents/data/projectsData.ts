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
  },
  {
    id: "VibeRAG",
    title: "Meal RAG Chat AI",
    description: "AI-powered cooking assistant sử dụng RAG (Retrieval-Augmented Generation) với FAISS vector search và Google Gemini AI. Tìm kiếm công thức nấu ăn từ 570+ món ăn với AI.",
    image: "https://placehold.co/600x400/4F46E5/white?text=VibeRAG+AI",
    badge: {
      text: "AI Project",
      color: "bg-purple-600"
    },
    technologies: [
      { name: "Next.js", color: "gray" },
      { name: "FastAPI", color: "green" },
      { name: "Python", color: "blue" },
      { name: "AI/ML", color: "purple" }
    ],
    links: {
      github: "https://github.com/ndhuy05/VibeRAG",
      demo: "https://github.com/ndhuy05/VibeRAG"
    },
    themeColor: "purple"
  }
]

