import { projects } from "../data/projectsData"
import { ProjectCard } from "../projects/ProjectCard"

export function ProjectsSection() {
  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Dự Án Đã Thực Hiện</h2>
        <p className="text-muted-foreground">Một số dự án nổi bật mình đã làm</p>
      </div>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}

