import { skillGroups } from "../data/skillsData"
import { SkillCard } from "../skills/SkillCard"
import { SkillDescription } from "../skills/SkillDescription"

export function SkillsSection() {
  return (
    <div className="mb-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Kỹ Năng Lập Trình</h2>
        <p className="text-muted-foreground">Các công nghệ mình sử dụng</p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side - Skills with Progress Bars */}
        <div className="space-y-4">
          {skillGroups.map((group) => (
            <SkillCard key={group.category} group={group} />
          ))}
        </div>

        {/* Right Side - Description Text */}
        <SkillDescription />
      </div>
    </div>
  )
}

