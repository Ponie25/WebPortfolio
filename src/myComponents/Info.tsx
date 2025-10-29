import { HeroSection } from "./portfolio/HeroSection"
import { SkillsSection } from "./portfolio/SkillsSection"
import { ProjectsSection } from "./portfolio/ProjectsSection"
import { SectionDivider } from "./portfolio/SectionDivider"

function Info() {
  return (
    <div className="bg-white rounded-md p-8 md:p-16">
      <HeroSection />

      <SectionDivider label="Skills" />

      <SkillsSection />

      <SectionDivider label="Portfolio" />

      <ProjectsSection />
    </div>
  )
}

export default Info