"use client"

import { useState, useCallback, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, Download, Maximize2, Link2, Link2Off } from "lucide-react"

export default function ResizerPage() {
  const [image, setImage] = useState<string | null>(null)
  const [resizedImage, setResizedImage] = useState<string | null>(null)
  const [originalDimensions, setOriginalDimensions] = useState({ width: 0, height: 0 })
  const [width, setWidth] = useState("")
  const [height, setHeight] = useState("")
  const [keepAspectRatio, setKeepAspectRatio] = useState(true)
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const aspectRatio = originalDimensions.width / originalDimensions.height

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string
      setImage(dataUrl)
      setResizedImage(null)

      const img = new window.Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        setOriginalDimensions({ width: img.width, height: img.height })
        setWidth(img.width.toString())
        setHeight(img.height.toString())
      }
      img.src = dataUrl
    }
    reader.readAsDataURL(file)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files[0]
      if (file) handleFile(file)
    },
    [handleFile]
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleWidthChange = (value: string) => {
    setWidth(value)
    if (keepAspectRatio && value && aspectRatio) {
      setHeight(Math.round(parseInt(value) / aspectRatio).toString())
    }
  }

  const handleHeightChange = (value: string) => {
    setHeight(value)
    if (keepAspectRatio && value && aspectRatio) {
      setWidth(Math.round(parseInt(value) * aspectRatio).toString())
    }
  }

  const handleResize = () => {
    if (!image || !width || !height) return

    setIsResizing(true)
    const img = new window.Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      const canvas = document.createElement("canvas")
      canvas.width = parseInt(width)
      canvas.height = parseInt(height)
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.drawImage(img, 0, 0, parseInt(width), parseInt(height))
        setResizedImage(canvas.toDataURL("image/png"))
      }
      setIsResizing(false)
    }
    img.src = image
  }

  const handleDownload = () => {
    if (!resizedImage) return
    const link = document.createElement("a")
    link.download = `resized-${width}x${height}.png`
    link.href = resizedImage
    link.click()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 relative">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[500px] bg-gradient-radial from-indigo-500/15 via-purple-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
        
        <div className="container relative mx-auto px-4 py-20">
          <div className="mb-16">
            <div className="flex items-center gap-5 mb-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/30 via-purple-500/25 to-violet-500/30 text-primary shadow-xl shadow-purple-500/20">
                <Maximize2 className="h-7 w-7" />
              </div>
              <h1 className="text-4xl font-bold tracking-tight">Image Resizer</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Resize your images to any dimension
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-10">
              {/* Upload Area */}
              <Card className="bg-card/20 border-border/40 shadow-2xl shadow-purple-500/5 backdrop-blur-sm rounded-3xl">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-xl">Upload Image</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-4">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={`relative flex min-h-[260px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-all duration-300 ${
                      isDragging
                        ? "border-primary bg-primary/15 scale-[1.02]"
                        : "border-border/50 hover:border-primary/50 hover:bg-primary/5"
                    }`}
                  >
                    <div className="flex h-18 w-18 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 via-purple-500/15 to-violet-500/20 mb-6">
                      <Upload className="h-9 w-9 text-primary" />
                    </div>
                    <p className="text-base text-muted-foreground text-center font-medium">
                      Drag and drop an image here
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      or click to select
                    </p>
                    <p className="text-xs text-muted-foreground/70 mt-4">
                      Supports JPG, PNG, GIF, WebP
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                      className="hidden"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Resize Controls */}
              {image && (
                <Card className="bg-card/20 border-border/40 shadow-2xl shadow-purple-500/5 backdrop-blur-sm rounded-3xl">
                  <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-xl">Resize Options</CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 pt-4 space-y-6">
                    <div className="text-sm text-muted-foreground bg-muted/30 rounded-lg px-4 py-3">
                      Original: {originalDimensions.width} x {originalDimensions.height}px
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="width" className="text-sm font-medium">Width (px)</Label>
                        <Input
                          id="width"
                          type="number"
                          value={width}
                          onChange={(e) => handleWidthChange(e.target.value)}
                          min="1"
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="height" className="text-sm font-medium">Height (px)</Label>
                        <Input
                          id="height"
                          type="number"
                          value={height}
                          onChange={(e) => handleHeightChange(e.target.value)}
                          min="1"
                          className="h-11"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                      <Checkbox
                        id="aspect"
                        checked={keepAspectRatio}
                        onCheckedChange={(checked) => setKeepAspectRatio(checked as boolean)}
                      />
                      <Label htmlFor="aspect" className="flex items-center gap-2 cursor-pointer text-sm">
                        {keepAspectRatio ? (
                          <Link2 className="h-4 w-4 text-primary" />
                        ) : (
                          <Link2Off className="h-4 w-4 text-muted-foreground" />
                        )}
                        Keep aspect ratio
                      </Label>
                    </div>
                    <Button onClick={handleResize} disabled={isResizing} className="w-full h-14 text-base font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-500 hover:from-indigo-400 hover:via-purple-400 hover:to-violet-400 shadow-xl shadow-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-300 hover:scale-[1.02] border-0">
                      {isResizing ? "Resizing..." : "Resize Image"}
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Preview Area */}
            <div className="space-y-10">
              {image && (
                <Card className="bg-card/20 border-border/40 shadow-2xl shadow-purple-500/5 backdrop-blur-sm rounded-3xl">
                  <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-xl">Original</CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 pt-4">
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-muted/20 flex items-center justify-center">
                      <img
                        src={image}
                        alt="Original"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {resizedImage && (
                <Card className="bg-card/20 border-primary/40 shadow-2xl shadow-purple-500/10 backdrop-blur-sm rounded-3xl">
                  <CardHeader className="p-8 pb-4 flex flex-row items-center justify-between">
                    <CardTitle className="text-xl">
                      Resized ({width} x {height}px)
                    </CardTitle>
                    <Button onClick={handleDownload} size="sm" className="bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-500 hover:from-indigo-400 hover:via-purple-400 hover:to-violet-400 shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105 border-0">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </CardHeader>
                  <CardContent className="p-8 pt-4">
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-muted/20 flex items-center justify-center">
                      <img
                        src={resizedImage}
                        alt="Resized"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  </CardContent>
                </Card>
              )}

              {!image && (
                <Card className="bg-card/20 border-border/40 shadow-2xl shadow-purple-500/5 backdrop-blur-sm rounded-3xl">
                  <CardContent className="flex min-h-[380px] items-center justify-center p-8">
                    <p className="text-muted-foreground text-lg">
                      Upload an image to see preview
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
