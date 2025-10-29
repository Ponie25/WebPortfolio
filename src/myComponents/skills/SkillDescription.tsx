import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { skillDetails } from "../data/skillsData"

export function SkillDescription() {
  return (
    <div className="space-y-4">
      <Card className="hover:shadow-lg transition-all duration-500 gap-4 hover:scale-[1.02] hover:-translate-y-0.5 border-l-4 border-l-transparent hover:border-l-primary">
        <CardHeader>
          <CardTitle className="text-lg">Về Kỹ Năng</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="leading-relaxed text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">
            Là một sinh viên năm 3, hiện tại mình vừa học các kiến thức tại trường, vừa học hỏi thêm qua các tài liệu bên ngoài,... làm các side project để luyện tập các kĩ năng nhà trường chưa dạy. Hiện tại mình đã có thể tự code được web, ứng dụng cơ bản 
          </p>
        </CardContent>
      </Card>

      <Card className="hover:shadow-lg transition-all duration-500 gap-4 hover:scale-[1.02] hover:-translate-y-0.5 border-l-4 border-l-transparent hover:border-l-primary">
        <CardHeader>
          <CardTitle className="text-lg">Chi Tiết</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {skillDetails.map((detail, index) => (
              <div
                key={index}
                className="group animate-in fade-in slide-in-from-right-3"
                style={{
                  animationDelay: `${index * 150}ms`,
                  animationDuration: '500ms'
                }}
              >
                <h4 className="font-semibold text-sm mb-1.5 flex items-center gap-2 group-hover:translate-x-1 transition-transform duration-300">
                  <span className={`w-1.5 h-1.5 rounded-full ${detail.color} group-hover:scale-[2] group-hover:shadow-lg transition-all duration-300`}></span>
                  {detail.title}
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground pl-3.5 group-hover:text-foreground/80 transition-colors duration-300">
                  {detail.description}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

