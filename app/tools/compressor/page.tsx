"use client"

import { useState, useCallback, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Upload, Download, FileDown } from "lucide-react"

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes"
  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}

export default function CompressorPage() {
  const [image, setImage] = useState<string | null>(null)
  const [compressedImage, setCompressedImage] = useState<string | null>(null)
  const [originalSize, setOriginalSize] = useState(0)
  const [compressedSize, setCompressedSize] = useState(0)
  const [quality, setQuality] = useState([80])
  const [isDragging, setIsDragging] = useState(false)
  const [isCompressing, setIsCompressing] = useState(false)
  const [fileName, setFileName] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return

    setFileName(file.name)
    setOriginalSize(file.size)
    setCompressedImage(null)
    setCompressedSize(0)

    const reader = new FileReader()
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string
      setImage(dataUrl)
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

  const handleCompress = () => {
    if (!image) return

    setIsCompressing(true)
    const img = new window.Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      const canvas = document.createElement("canvas")
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.drawImage(img, 0, 0)
        const compressed = canvas.toDataURL("image/jpeg", quality[0] / 100)
        setCompressedImage(compressed)
        
        // Calculate compressed size
        const base64Length = compressed.split(",")[1].length
        const compressedBytes = (base64Length * 3) / 4
        setCompressedSize(compressedBytes)
      }
      setIsCompressing(false)
    }
    img.src = image
  }

  const handleDownload = () => {
    if (!compressedImage) return
    const link = document.createElement("a")
    const baseName = fileName.replace(/\.[^/.]+$/, "")
    link.download = `${baseName}-compressed.jpg`
    link.href = compressedImage
    link.click()
  }

  const savings = originalSize > 0 && compressedSize > 0
    ? Math.round(((originalSize - compressedSize) / originalSize) * 100)
    : 0

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-indigo-500/25 text-primary shadow-lg shadow-primary/10">
                <FileDown className="h-6 w-6" />
              </div>
              <h1 className="text-4xl font-bold tracking-tight">Image Compressor</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Reduce image file size while maintaining quality
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-8">
              {/* Upload Area */}
              <Card className="bg-card/50 border-border/50 shadow-xl shadow-primary/5">
                <CardHeader>
                  <CardTitle className="text-xl">Upload Image</CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={`relative flex min-h-[240px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all duration-300 ${
                      isDragging
                        ? "border-primary bg-primary/10 scale-[1.02]"
                        : "border-border/60 hover:border-primary/50 hover:bg-muted/30"
                    }`}
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-indigo-500/15 mb-5">
                      <Upload className="h-8 w-8 text-primary" />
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

              {/* Compression Controls */}
              {image && (
                <Card className="bg-card/50 border-border/50 shadow-xl shadow-primary/5">
                  <CardHeader>
                    <CardTitle className="text-xl">Compression Options</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-sm text-muted-foreground bg-muted/30 rounded-lg px-4 py-3">
                      Original size: {formatFileSize(originalSize)}
                    </div>
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm font-medium">Quality</Label>
                        <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">{quality[0]}%</span>
                      </div>
                      <Slider
                        value={quality}
                        onValueChange={setQuality}
                        min={10}
                        max={100}
                        step={5}
                        className="w-full"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Smaller file</span>
                        <span>Higher quality</span>
                      </div>
                    </div>
                    <Button onClick={handleCompress} disabled={isCompressing} className="w-full h-12 text-base font-medium bg-gradient-to-r from-primary to-indigo-500 hover:from-primary/90 hover:to-indigo-500/90 shadow-lg shadow-primary/25">
                      {isCompressing ? "Compressing..." : "Compress Image"}
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Results */}
              {compressedImage && (
                <Card className="bg-card/50 border-primary/30 shadow-xl shadow-primary/10">
                  <CardHeader>
                    <CardTitle className="text-xl">Compression Results</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-1 p-4 rounded-xl bg-muted/30">
                        <p className="text-xs text-muted-foreground">Original</p>
                        <p className="text-xl font-semibold">{formatFileSize(originalSize)}</p>
                      </div>
                      <div className="space-y-1 p-4 rounded-xl bg-primary/10">
                        <p className="text-xs text-muted-foreground">Compressed</p>
                        <p className="text-xl font-semibold text-primary">{formatFileSize(compressedSize)}</p>
                      </div>
                    </div>
                    {savings > 0 && (
                      <div className="rounded-xl bg-gradient-to-r from-primary/15 to-indigo-500/15 p-4 text-center">
                        <p className="text-base text-primary font-semibold">
                          Saved {savings}% ({formatFileSize(originalSize - compressedSize)})
                        </p>
                      </div>
                    )}
                    <Button onClick={handleDownload} className="w-full h-12 text-base font-medium bg-gradient-to-r from-primary to-indigo-500 hover:from-primary/90 hover:to-indigo-500/90 shadow-lg shadow-primary/25">
                      <Download className="h-5 w-5 mr-2" />
                      Download Compressed Image
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Preview Area */}
            <div className="space-y-8">
              {image && (
                <Card className="bg-card/50 border-border/50 shadow-xl shadow-primary/5">
                  <CardHeader>
                    <CardTitle className="text-xl">Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted/30 flex items-center justify-center">
                      <img
                        src={compressedImage || image}
                        alt="Preview"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <p className="text-sm text-muted-foreground mt-4 text-center">
                      {compressedImage ? "Showing compressed image" : "Showing original image"}
                    </p>
                  </CardContent>
                </Card>
              )}

              {!image && (
                <Card className="bg-card/50 border-border/50 shadow-xl shadow-primary/5">
                  <CardContent className="flex min-h-[350px] items-center justify-center">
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
