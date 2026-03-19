import { Navbar } from "@/components/navbar"
import { ToolCard } from "@/components/tool-card"
import { Maximize2, FileDown, RefreshCw } from "lucide-react"

const tools = [
  {
    title: "Image Resizer",
    description: "Resize your images to any dimension while maintaining quality. Perfect for social media, web, and print.",
    href: "/tools/resizer",
    icon: Maximize2,
  },
  {
    title: "Image Compressor",
    description: "Reduce file size without losing quality. Optimize images for faster loading times.",
    href: "/tools/compressor",
    icon: FileDown,
  },
  {
    title: "JPG to PNG Converter",
    description: "Convert JPG images to PNG format with transparency support. Fast and easy conversion.",
    href: "/tools/jpg-to-png",
    icon: RefreshCw,
  },
]

export default function ToolsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 relative">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-radial from-indigo-500/15 via-purple-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
        
        <div className="container relative mx-auto px-4 py-24">
          <div className="mb-20 max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight mb-5">All Tools</h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Choose from our collection of free image tools. All processing happens in your browser for maximum privacy.
            </p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <ToolCard key={tool.href} {...tool} />
            ))}
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-border/30 py-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Free Image Tools - Process images directly in your browser</p>
        </div>
      </footer>
    </div>
  )
}
