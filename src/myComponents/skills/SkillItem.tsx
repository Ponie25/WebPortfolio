import { Progress } from "@/components/ui/progress"
import type { Skill } from "../data/skillsData"

interface SkillItemProps {
  skill: Skill
}

export function SkillItem({ skill }: SkillItemProps) {
  return (
    <div className="space-y-1.5 group">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl transition-all duration-300 group-hover:scale-125 group-hover:rotate-12">
            {skill.icon}
          </span>
          <span className="font-medium text-sm group-hover:translate-x-1 transition-transform duration-300">{skill.name}</span>
        </div>
        <span className="text-xs text-muted-foreground font-semibold tabular-nums group-hover:text-foreground group-hover:scale-110 transition-all duration-300">
          {skill.level}%
        </span>
      </div>
      <Progress value={skill.level} className="h-2 transition-all duration-500 group-hover:h-2.5" />
    </div>
  )
}

