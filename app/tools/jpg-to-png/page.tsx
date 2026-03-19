"use client"

import { useState, useCallback, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, Download, RefreshCw, CheckCircle2 } from "lucide-react"

function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes"
  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}

export default function JpgToPngPage() {
  const [image, setImage] = useState<string | null>(null)
  const [convertedImage, setConvertedImage] = useState<string | null>(null)
  const [originalSize, setOriginalSize] = useState(0)
  const [convertedSize, setConvertedSize] = useState(0)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [isConverting, setIsConverting] = useState(false)
  const [fileName, setFileName] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return

    setFileName(file.name)
    setOriginalSize(file.size)
    setConvertedImage(null)
    setConvertedSize(0)

    const reader = new FileReader()
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string
      setImage(dataUrl)

      const img = new window.Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        setDimensions({ width: img.width, height: img.height })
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

  const handleConvert = () => {
    if (!image) return

    setIsConverting(true)
    const img = new window.Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      const canvas = document.createElement("canvas")
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.drawImage(img, 0, 0)
        const converted = canvas.toDataURL("image/png")
        setConvertedImage(converted)
        
        // Calculate converted size
        const base64Length = converted.split(",")[1].length
        const convertedBytes = (base64Length * 3) / 4
        setConvertedSize(convertedBytes)
      }
      setIsConverting(false)
    }
    img.src = image
  }

  const handleDownload = () => {
    if (!convertedImage) return
    const link = document.createElement("a")
    const baseName = fileName.replace(/\.[^/.]+$/, "")
    link.download = `${baseName}.png`
    link.href = convertedImage
    link.click()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-indigo-500/25 text-primary shadow-lg shadow-primary/10">
                <RefreshCw className="h-6 w-6" />
              </div>
              <h1 className="text-4xl font-bold tracking-tight">JPG to PNG Converter</h1>
            </div>
            <p className="text-muted-foreground text-lg">
              Convert your JPG images to PNG format with transparency support
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-8">
              {/* Upload Area */}
              <Card className="bg-card/50 border-border/50 shadow-xl shadow-primary/5">
                <CardHeader>
                  <CardTitle className="text-xl">Upload JPG Image</CardTitle>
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
                      Drag and drop a JPG image here
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      or click to select
                    </p>
                    <p className="text-xs text-muted-foreground/70 mt-4">
                      Supports JPG, JPEG
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/jpg"
                      onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                      className="hidden"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Image Info & Convert */}
              {image && (
                <Card className="bg-card/50 border-border/50 shadow-xl shadow-primary/5">
                  <CardHeader>
                    <CardTitle className="text-xl">Image Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-muted/30">
                        <p className="text-xs text-muted-foreground mb-1">File name</p>
                        <p className="font-medium truncate text-sm">{fileName}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-muted/30">
                        <p className="text-xs text-muted-foreground mb-1">Original size</p>
                        <p className="font-medium text-sm">{formatFileSize(originalSize)}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-muted/30">
                        <p className="text-xs text-muted-foreground mb-1">Dimensions</p>
                        <p className="font-medium text-sm">{dimensions.width} x {dimensions.height}px</p>
                      </div>
                      <div className="p-4 rounded-xl bg-primary/10">
                        <p className="text-xs text-muted-foreground mb-1">Format</p>
                        <p className="font-medium text-sm text-primary">JPG → PNG</p>
                      </div>
                    </div>
                    <Button onClick={handleConvert} disabled={isConverting} className="w-full h-12 text-base font-medium bg-gradient-to-r from-primary to-indigo-500 hover:from-primary/90 hover:to-indigo-500/90 shadow-lg shadow-primary/25">
                      {isConverting ? "Converting..." : "Convert to PNG"}
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Results */}
              {convertedImage && (
                <Card className="bg-card/50 border-primary/30 shadow-xl shadow-primary/10">
                  <CardHeader>
                    <CardTitle className="text-xl flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                      </div>
                      Conversion Complete
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-muted/30">
                        <p className="text-xs text-muted-foreground mb-1">Original (JPG)</p>
                        <p className="font-semibold">{formatFileSize(originalSize)}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-primary/10">
                        <p className="text-xs text-muted-foreground mb-1">Converted (PNG)</p>
                        <p className="font-semibold text-primary">{formatFileSize(convertedSize)}</p>
                      </div>
                    </div>
                    <Button onClick={handleDownload} className="w-full h-12 text-base font-medium bg-gradient-to-r from-primary to-indigo-500 hover:from-primary/90 hover:to-indigo-500/90 shadow-lg shadow-primary/25">
                      <Download className="h-5 w-5 mr-2" />
                      Download PNG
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
                        src={convertedImage || image}
                        alt="Preview"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <p className="text-sm text-muted-foreground mt-4 text-center">
                      {convertedImage ? "Showing PNG output" : "Showing original JPG"}
                    </p>
                  </CardContent>
                </Card>
              )}

              {!image && (
                <Card className="bg-card/50 border-border/50 shadow-xl shadow-primary/5">
                  <CardContent className="flex min-h-[350px] items-center justify-center">
                    <p className="text-muted-foreground text-lg">
                      Upload a JPG image to see preview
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
