import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { type LucideIcon } from "lucide-react"

interface ToolCardProps {
  title: string
  description: string
  href: string
  icon: LucideIcon
}

export function ToolCard({ title, description, href, icon: Icon }: ToolCardProps) {
  return (
    <Link href={href} className="group">
      <Card className="h-full transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-purple-500/10 bg-card/20 hover:bg-card/40 hover:-translate-y-2 border-border/40 backdrop-blur-sm rounded-3xl">
        <CardHeader className="p-8 pb-4">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/30 via-purple-500/25 to-violet-500/30 text-primary transition-all duration-300 group-hover:scale-110 shadow-xl shadow-purple-500/15 group-hover:shadow-2xl group-hover:shadow-purple-500/25">
            <Icon className="h-8 w-8" />
          </div>
          <CardTitle className="text-xl">{title}</CardTitle>
          <CardDescription className="text-muted-foreground leading-relaxed text-base mt-2">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <span className="text-sm text-primary font-semibold inline-flex items-center gap-2 group-hover:gap-3 transition-all">
            Use Tool 
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </CardContent>
      </Card>
    </Link>
  )
}
