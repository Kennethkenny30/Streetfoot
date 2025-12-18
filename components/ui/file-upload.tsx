"use client"

import * as React from "react"
import { Upload, X, FileIcon, File } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface FileUploadProps {
  value?: File | null
  onChange?: (file: File | null) => void
  accept?: string
  maxSize?: number
  className?: string
  label?: string
}

export function FileUpload({
  value,
  onChange,
  accept = "image/*,.pdf",
  maxSize = 5 * 1024 * 1024, // Augmenté à 5MB pour supporter les PDF
  className,
  label = "Upload file",
}: FileUploadProps) {
  const [dragActive, setDragActive] = React.useState(false)
  const [error, setError] = React.useState<string>("")
  const inputRef = React.useRef<HTMLInputElement>(null)

  // Gestion du drag & drop
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  // Gestion du drop de fichier
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  // Gestion du changement via input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file: File) => {
    setError("")

    // Vérification de la taille
    if (file.size > maxSize) {
      setError(`La taille du fichier doit être inférieure à ${maxSize / 1024 / 1024}MB`)
      return
    }

    // Vérification du type de fichier
    const acceptedTypes = accept.split(",").map((type) => type.trim())
    const fileExtension = `.${file.name.split(".").pop()?.toLowerCase()}`
    const fileType = file.type

    const isAccepted = acceptedTypes.some((type) => {
      if (type === "image/*") return fileType.startsWith("image/")
      if (type === ".pdf") return fileExtension === ".pdf" || fileType === "application/pdf"
      return fileExtension === type || fileType === type
    })

    if (!isAccepted) {
      setError("Type de fichier non accepté")
      return
    }

    // Fichier valide - Appel du callback
    onChange?.(file)
  }

  // Suppression du fichier
  const handleRemove = () => {
    onChange?.(null)
    if (inputRef.current) {
      inputRef.current.value = ""
    }
    setError("")
  }

  // Déterminer l'icône selon le type de fichier
  const getFileIcon = () => {
    if (!value) return null
    if (value.type.startsWith("image/")) {
      return <FileIcon className="text-muted-foreground h-5 w-5" />
    }
    if (value.type === "application/pdf") {
      return <File className="text-red-500 h-5 w-5" />
    }
    return <FileIcon className="text-muted-foreground h-5 w-5" />
  }

  return (
    <div className={cn("w-full", className)}>
      {/* Input caché */}
      <input ref={inputRef} type="file" accept={accept} onChange={handleChange} className="hidden" id="file-upload" />

      {/* Zone de drop ou affichage du fichier */}
      {!value ? (
        <label
          htmlFor="file-upload"
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={cn(
            "border-input hover:bg-accent/50 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-4 sm:p-6 transition-colors",
            dragActive && "border-primary bg-accent",
            error && "border-destructive",
          )}
        >
          <Upload className="text-muted-foreground h-6 w-6 sm:h-8 sm:w-8" />
          <div className="text-center">
            <p className="text-xs sm:text-sm font-medium">{label}</p>
            <p className="text-muted-foreground text-xs mt-1">Glissez-déposez ou cliquez pour parcourir</p>
            <p className="text-muted-foreground text-xs mt-1">PDF, JPG, PNG (max {maxSize / 1024 / 1024}MB)</p>
          </div>
        </label>
      ) : (
        <div className="border-input flex items-center justify-between rounded-lg border p-3 bg-muted/30">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            {getFileIcon()}
            <div className="flex flex-col min-w-0 flex-1">
              <span className="text-xs sm:text-sm font-medium truncate">{value.name}</span>
              <span className="text-muted-foreground text-xs">{(value.size / 1024).toFixed(1)} KB</span>
            </div>
          </div>
          <Button type="button" variant="ghost" size="sm" onClick={handleRemove} className="h-8 w-8 p-0 shrink-0">
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Affichage des erreurs */}
      {error && <p className="text-destructive mt-1 text-xs">{error}</p>}
    </div>
  )
}
