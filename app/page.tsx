import { Navbar } from "@/components/navbar"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Maximize2, FileDown, RefreshCw, Sparkles, Zap, Shield } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Radial glow behind hero */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-gradient-radial from-indigo-500/25 via-purple-600/10 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-violet-600/20 via-purple-500/10 to-transparent rounded-full blur-3xl -translate-y-1/3 translate-x-1/4 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-indigo-700/15 via-blue-600/10 to-transparent rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />
          
          <div className="container relative mx-auto px-4 py-32 md:py-44 lg:py-52">
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-border/60 bg-card/50 backdrop-blur-sm text-sm text-muted-foreground">
                <Sparkles className="h-4 w-4 text-primary" />
                <span>100% Free, No Sign-up Required</span>
              </div>
              <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl text-balance bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text">
                Free Image Tools
              </h1>
              <p className="mt-8 text-lg md:text-xl text-muted-foreground text-pretty max-w-2xl mx-auto leading-relaxed">
                Resize, compress and convert images with ease. Your files never leave your browser - fast, private, and completely free.
              </p>
              <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-5">
                <Button asChild size="lg" className="h-14 px-10 text-base font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-500 hover:from-indigo-400 hover:via-purple-400 hover:to-violet-400 shadow-xl shadow-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105 border-0">
                  <Link href="/tools/resizer">Start Resizing</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-14 px-10 text-base font-semibold border-2 border-primary/40 bg-primary/5 hover:bg-primary/10 hover:border-primary/60 transition-all duration-300 hover:scale-105 backdrop-blur-sm">
                  <Link href="/tools">View All Tools</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="relative py-32 md:py-40">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent pointer-events-none" />
          <div className="container relative mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center mb-24">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Why Choose Our Tools?
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Simple, fast, and secure image processing without the hassle
              </p>
            </div>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
              <div className="group relative rounded-3xl border border-border/40 bg-card/20 p-10 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-card/40 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-2">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/25 via-purple-500/20 to-violet-500/25 text-primary transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-purple-500/20">
                    <Zap className="h-8 w-8" />
                  </div>
                  <h3 className="font-semibold text-xl mb-4">Lightning Fast</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    All processing happens in your browser. No uploads, no waiting for servers.
                  </p>
                </div>
              </div>
              <div className="group relative rounded-3xl border border-border/40 bg-card/20 p-10 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-card/40 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-2">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/25 via-purple-500/20 to-violet-500/25 text-primary transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-purple-500/20">
                    <Shield className="h-8 w-8" />
                  </div>
                  <h3 className="font-semibold text-xl mb-4">100% Private</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Your images never leave your device. Complete privacy guaranteed.
                  </p>
                </div>
              </div>
              <div className="group relative rounded-3xl border border-border/40 bg-card/20 p-10 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-card/40 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-2 sm:col-span-2 lg:col-span-1">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/25 via-purple-500/20 to-violet-500/25 text-primary transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-purple-500/20">
                    <Sparkles className="h-8 w-8" />
                  </div>
                  <h3 className="font-semibold text-xl mb-4">Free Forever</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    No hidden fees, no subscriptions, no limits. Use as much as you need.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tools Preview Section */}
        <section className="relative py-32 md:py-40 border-t border-border/30">
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/10 via-transparent to-transparent pointer-events-none" />
          <div className="container relative mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center mb-24">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Our Tools
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                Everything you need to edit your images
              </p>
            </div>
            <div className="grid gap-10 sm:grid-cols-3 max-w-5xl mx-auto">
              <Link href="/tools/resizer" className="group flex flex-col items-center text-center p-10 rounded-3xl border border-border/40 bg-card/20 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-card/40 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-2">
                <div className="mb-6 flex h-18 w-18 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/30 via-purple-500/25 to-violet-500/30 text-primary transition-all duration-300 group-hover:scale-110 shadow-xl shadow-purple-500/15 group-hover:shadow-2xl group-hover:shadow-purple-500/25">
                  <Maximize2 className="h-9 w-9" />
                </div>
                <h3 className="font-semibold text-lg">Image Resizer</h3>
                <p className="mt-3 text-sm text-muted-foreground">Resize to any dimension</p>
              </Link>
              <Link href="/tools/compressor" className="group flex flex-col items-center text-center p-10 rounded-3xl border border-border/40 bg-card/20 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-card/40 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-2">
                <div className="mb-6 flex h-18 w-18 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/30 via-purple-500/25 to-violet-500/30 text-primary transition-all duration-300 group-hover:scale-110 shadow-xl shadow-purple-500/15 group-hover:shadow-2xl group-hover:shadow-purple-500/25">
                  <FileDown className="h-9 w-9" />
                </div>
                <h3 className="font-semibold text-lg">Image Compressor</h3>
                <p className="mt-3 text-sm text-muted-foreground">Reduce file size</p>
              </Link>
              <Link href="/tools/jpg-to-png" className="group flex flex-col items-center text-center p-10 rounded-3xl border border-border/40 bg-card/20 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-card/40 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-2">
                <div className="mb-6 flex h-18 w-18 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/30 via-purple-500/25 to-violet-500/30 text-primary transition-all duration-300 group-hover:scale-110 shadow-xl shadow-purple-500/15 group-hover:shadow-2xl group-hover:shadow-purple-500/25">
                  <RefreshCw className="h-9 w-9" />
                </div>
                <h3 className="font-semibold text-lg">JPG to PNG</h3>
                <p className="mt-3 text-sm text-muted-foreground">Convert formats</p>
              </Link>
            </div>
            <div className="mt-20 text-center">
              <Button asChild size="lg" className="h-14 px-10 text-base font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-500 hover:from-indigo-400 hover:via-purple-400 hover:to-violet-400 shadow-xl shadow-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105 border-0">
                <Link href="/tools">Explore All Tools</Link>
              </Button>
            </div>
          </div>
        </section>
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
