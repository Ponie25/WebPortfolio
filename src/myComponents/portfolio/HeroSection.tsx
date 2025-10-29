import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Check, Calendar, GraduationCap, Code2 } from "lucide-react"
import { SiGithub } from "react-icons/si"
import { useState } from "react"

export function HeroSection() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("ponie.mailforwork@gmail.com")
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  const handleCopyPhone = () => {
    navigator.clipboard.writeText("0903250705")
    setCopiedPhone(true)
    setTimeout(() => setCopiedPhone(false), 2000)
  }
  return (
    <div className="flex flex-col items-center text-center mb-20">
      {/* Avatar with Gradient Glow */}
      <div className="relative mb-6 group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
        <Avatar className="relative w-32 h-32 ring-4 ring-white hover:ring-blue-100 transition-all duration-300">
          <AvatarImage src="https://github.com/shadcn.png" alt="Profile" />
          <AvatarFallback>HQT</AvatarFallback>
        </Avatar>
      </div>

      {/* Name & Title */}
      <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-700">
        Hà Quốc Thanh
      </h1>
      <p className="text-xl text-muted-foreground mb-2 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
        Full-Stack Developer
      </p>

      {/* Personal Info */}
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-muted-foreground mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
        <span className="flex items-center gap-1.5 hover:text-foreground transition-colors duration-200">
          <Calendar className="w-4 h-4" />
          20 tuổi
        </span>
        <span className="hidden sm:inline">•</span>
        <span className="flex items-center gap-1.5 hover:text-foreground transition-colors duration-200">
          <GraduationCap className="w-4 h-4" />
          Đại học Greenwich Việt Nam
        </span>
        <span className="hidden sm:inline">•</span>
        <span className="flex items-center gap-1.5 hover:text-foreground transition-colors duration-200">
          <Code2 className="w-4 h-4" />
          Công Nghệ Thông Tin
        </span>
      </div>

      {/* Bio */}
      <p className="text-muted-foreground max-w-2xl leading-relaxed mb-8 text-sm animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
        Mình là sinh viên năm 3 chuyên ngành CNTT tại Đại học Greenwich Việt Nam. Trong 3 năm học tập tại trường, mình cũng có một số project cá nhân.
        Mình luôn cố gắng tìm hiểu và cập nhật các công nghệ cần thiết cho việc lập trình. Mình thích cảm giác bận rộn làm việc và luôn tìm kiếm cơ hội thực tập.
      </p>

      {/* Contact Links */}
      <div className="flex flex-wrap justify-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
        <Button 
          variant="outline" 
          size="sm" 
          asChild 
          className="hover:border-gray-900 hover:scale-105 transition-all duration-200"
        >
          <a
            href="https://github.com/Ponie25"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SiGithub className="w-4 h-4 mr-2" />
            GitHub
          </a>
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleCopyEmail}
          className="hover:border-gray-900 hover:scale-105 transition-all duration-200"
          title="Click để copy email"
        >
          {copiedEmail ? (
            <>
              <Check className="w-4 h-4 mr-2 text-green-600" />
              Đã copy!
            </>
          ) : (
            <>
              <Mail className="w-4 h-4 mr-2" />
              ponie.mailforwork@gmail.com
            </>
          )}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleCopyPhone}
          className="hover:border-gray-900 hover:scale-105 transition-all duration-200"
          title="Click để copy số điện thoại"
        >
          {copiedPhone ? (
            <>
              <Check className="w-4 h-4 mr-2 text-green-600" />
              Đã copy!
            </>
          ) : (
            <>
              <Phone className="w-4 h-4 mr-2" />
              0903250705
            </>
          )}
        </Button>
      </div>
    </div>
  )
}

