import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SiGithub } from "react-icons/si"
import { ExternalLink, Sparkles } from "lucide-react"
import type { Project } from "../data/projectsData"

interface ProjectCardProps {
  project: Project
}

const colorMap = {
  orange: {
    bg: "bg-orange-50",
    text: "text-orange-700",
    border: "border-orange-200",
    hover: "hover:bg-orange-50 hover:border-orange-300",
    gradient: "from-orange-400 to-pink-500"
  },
  purple: {
    bg: "bg-purple-50",
    text: "text-purple-700",
    border: "border-purple-200",
    hover: "hover:bg-purple-50 hover:border-purple-300",
    gradient: "from-purple-400 to-pink-500"
  },
  blue: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    hover: "hover:bg-blue-50 hover:border-blue-300",
    gradient: "from-blue-400 to-cyan-500"
  },
  cyan: {
    bg: "bg-cyan-50",
    text: "text-cyan-700",
    border: "border-cyan-200",
    hover: "hover:bg-cyan-50 hover:border-cyan-300",
    gradient: "from-cyan-400 to-blue-500"
  },
  green: {
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
    hover: "hover:bg-green-50 hover:border-green-300",
    gradient: "from-green-400 to-emerald-500"
  },
  gray: {
    bg: "bg-gray-50",
    text: "text-gray-700",
    border: "border-gray-200",
    hover: "hover:bg-gray-50 hover:border-gray-300",
    gradient: "from-gray-400 to-slate-500"
  }
}

export function ProjectCard({ project }: ProjectCardProps) {
  const themeColors = colorMap[project.themeColor as keyof typeof colorMap]

  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 gap-4 hover:scale-[1.02] hover:-translate-y-1 !pt-0">
      {/* Image Section */}
      <div className={`aspect-video bg-gradient-to-br ${themeColors.gradient} relative overflow-hidden`}>
        <img
          src={project.image}
          alt={`${project.title} Project`}
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        {/* Badge with sparkle effect */}
        <div className="absolute top-4 right-4 animate-in fade-in slide-in-from-top-2 duration-500">
          <div className={`${project.badge.color} text-white px-3 py-1 rounded-md text-xs font-semibold shadow-lg flex items-center gap-1.5 group-hover:scale-110 transition-transform duration-300`}>
            <Sparkles className="w-3 h-3 animate-pulse" />
            {project.badge.text}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2 group-hover:translate-x-1 transition-all duration-300 group-hover:text-primary">
              {project.title}
            </CardTitle>
            <CardDescription className="text-sm leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
              {project.description}
            </CardDescription>
          </div>
          <div className="flex gap-2 shrink-0 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
            <Button
              variant="outline"
              size="icon"
              className={`h-9 w-9 ${themeColors.hover} transition-all duration-300 hover:scale-110 hover:rotate-6`}
              asChild
            >
              <a href={project.links.github} target="_blank" rel="noopener noreferrer" title="View Code">
                <SiGithub className="h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className={`h-9 w-9 ${themeColors.hover} transition-all duration-300 hover:scale-110 hover:-rotate-6`}
              asChild
            >
              <a href={project.links.demo} target="_blank" rel="noopener noreferrer" title="Live Demo">
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </CardHeader>

      {/* Technologies Section */}
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, index) => {
            const techColors = colorMap[tech.color as keyof typeof colorMap]
            return (
              <span
                key={index}
                className={`px-3 py-1 ${techColors.bg} ${techColors.text} text-xs rounded-md font-medium border ${techColors.border}
                  hover:scale-110 hover:-translate-y-0.5 transition-all duration-300 cursor-default
                  animate-in fade-in slide-in-from-bottom-3 hover:shadow-md`}
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationDuration: '500ms'
                }}
              >
                {tech.name}
              </span>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

