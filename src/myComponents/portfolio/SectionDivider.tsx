import { Separator } from "@/components/ui/separator"

interface SectionDividerProps {
  label: string
}

export function SectionDivider({ label }: SectionDividerProps) {
  return (
    <div className="relative my-16 group">
      <Separator className="my-8 transition-all duration-500 group-hover:bg-primary/30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-6 transition-transform duration-300 group-hover:scale-110">
        <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary transition-colors duration-300">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse group-hover:scale-150 transition-transform duration-300"></div>
          <span className="text-sm font-medium">{label}</span>
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse group-hover:scale-150 transition-transform duration-300" style={{ animationDelay: '150ms' }}></div>
        </div>
      </div>
    </div>
  )
}

