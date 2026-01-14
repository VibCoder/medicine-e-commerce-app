"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, FileText, X, CheckCircle, AlertCircle, Camera } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

interface UploadedFile {
  name: string
  size: number
  type: string
}

export default function UploadPrescriptionPage() {
  const { toast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<UploadedFile[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [notes, setNotes] = useState("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files
    if (selectedFiles) {
      const newFiles = Array.from(selectedFiles).map((file) => ({
        name: file.name,
        size: file.size,
        type: file.type,
      }))
      setFiles((prev) => [...prev, ...newFiles])
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const droppedFiles = e.dataTransfer.files
    if (droppedFiles) {
      const newFiles = Array.from(droppedFiles).map((file) => ({
        name: file.name,
        size: file.size,
        type: file.type,
      }))
      setFiles((prev) => [...prev, ...newFiles])
    }
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (files.length === 0) {
      toast({
        title: "No files selected",
        description: "Please upload at least one prescription file.",
        variant: "destructive",
      })
      return
    }

    setIsUploading(true)
    // Simulate upload
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsUploading(false)
    setIsSubmitted(true)
    toast({
      title: "Prescription uploaded!",
      description: "Our pharmacist will review your prescription within 24 hours.",
    })
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <CartDrawer />
        <main className="flex-1 flex items-center justify-center bg-muted/30 px-4">
          <Card className="max-w-md text-center">
            <CardContent className="p-8">
              <div className="mb-6 flex justify-center">
                <div className="rounded-full bg-success/20 p-4">
                  <CheckCircle className="h-12 w-12 text-success" />
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-2">Prescription Uploaded!</h2>
              <p className="text-muted-foreground mb-6">
                Thank you for uploading your prescription. Our licensed pharmacist will review it within 24 hours. We
                will notify you via email once your order is ready.
              </p>
              <div className="flex flex-col gap-3">
                <Button onClick={() => setIsSubmitted(false)}>Upload Another</Button>
                <Button variant="outline" asChild>
                  <a href="/products">Continue Shopping</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1 bg-muted/30">
        <div className="mx-auto max-w-3xl px-4 py-12">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Upload Prescription</h1>
            <p className="text-muted-foreground">
              Upload your prescription for prescription-only medicines. Our pharmacist will verify and process your
              order.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Prescription Details</CardTitle>
              <CardDescription>Upload clear images or PDF of your prescription</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Upload area */}
                <div
                  className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <p className="font-medium mb-1">Click to upload or drag and drop</p>
                  <p className="text-sm text-muted-foreground">PNG, JPG, or PDF (max 10MB each)</p>
                </div>

                {/* Camera option for mobile */}
                <Button
                  type="button"
                  variant="outline"
                  className="w-full sm:hidden bg-transparent"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="mr-2 h-4 w-4" />
                  Take Photo
                </Button>

                {/* Uploaded files */}
                {files.length > 0 && (
                  <div className="space-y-2">
                    <Label>Uploaded Files ({files.length})</Label>
                    <div className="space-y-2">
                      {files.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between rounded-lg border border-border p-3"
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="h-8 w-8 text-primary" />
                            <div>
                              <p className="text-sm font-medium line-clamp-1">{file.name}</p>
                              <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                            </div>
                          </div>
                          <Button type="button" variant="ghost" size="icon" onClick={() => removeFile(index)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Additional notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any special instructions or medicine names you need..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                {/* Guidelines */}
                <div className="rounded-lg bg-muted/50 p-4">
                  <h3 className="font-medium flex items-center gap-2 mb-2">
                    <AlertCircle className="h-4 w-4 text-primary" />
                    Prescription Guidelines
                  </h3>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-5">
                    <li>Prescription must be from a licensed physician</li>
                    <li>Must include patient name, doctor&apos;s name, and date</li>
                    <li>Ensure all medicine names and dosages are clearly visible</li>
                    <li>Prescription should not be older than 6 months</li>
                  </ul>
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isUploading}>
                  {isUploading ? "Uploading..." : "Submit Prescription"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
