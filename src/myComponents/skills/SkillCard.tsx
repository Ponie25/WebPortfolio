import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { SkillGroup } from "../data/skillsData"
import { SkillItem } from "./SkillItem"

interface SkillCardProps {
  group: SkillGroup
}

export function SkillCard({ group }: SkillCardProps) {
  return (
    <Card className="hover:shadow-lg transition-all duration-500 gap-4 hover:scale-[1.02] hover:-translate-y-0.5 border-l-4 border-l-transparent hover:border-l-primary">
      <CardHeader>
        <CardTitle className="text-lg group-hover:text-primary transition-colors duration-300">{group.category}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {group.skills.map((skill, index) => (
          <div
            key={skill.name}
            className="animate-in fade-in slide-in-from-left-3"
            style={{
              animationDelay: `${index * 100}ms`,
              animationDuration: '500ms'
            }}
          >
            <SkillItem skill={skill} />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

