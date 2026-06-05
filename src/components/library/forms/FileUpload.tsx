"use client"

/**
 * FileUpload
 * A drag-and-drop file upload zone with animated border on hover and file preview list.
 *
 * @prop accept      - Accepted MIME types or extensions (e.g. "image/*,.pdf")
 * @prop multiple    - Allow multiple file selection (default: false)
 * @prop onFiles     - Called with the current File array on every change
 * @prop maxSizeMb   - Max file size in MB; larger files are silently skipped (default: 10)
 * @prop className   - Additional CSS classes
 * @prop label       - Drop zone label text
 */

import { useState, useRef } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

export interface FileUploadProps {
  accept?: string
  multiple?: boolean
  onFiles?: (files: File[]) => void
  maxSizeMb?: number
  className?: string
  label?: string
}

export function FileUpload({
  accept,
  multiple = false,
  onFiles,
  maxSizeMb = 10,
  className = "",
  label = "Drop files or click to upload",
}: FileUploadProps) {
  const reduce = useReducedMotion()
  const [isDragOver, setIsDragOver] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  function processFiles(incoming: FileList | File[]) {
    const arr = Array.from(incoming).filter((f) => f.size <= maxSizeMb * 1024 * 1024)
    const next = multiple ? [...files, ...arr] : arr
    setFiles(next)
    onFiles?.(next)
  }

  function removeFile(i: number) {
    const next = files.filter((_, idx) => idx !== i)
    setFiles(next)
    onFiles?.(next)
  }

  function formatSize(bytes: number) {
    if (bytes < 1024) return bytes + "B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + "KB"
    return (bytes / (1024 * 1024)).toFixed(1) + "MB"
  }

  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <motion.div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true) }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setIsDragOver(false)
          processFiles(e.dataTransfer.files)
        }}
        animate={{
          borderColor: isDragOver ? "#52525b" : "#1c1c1f",
          backgroundColor: isDragOver ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0)",
        }}
        transition={reduce ? { duration: 0 } : { duration: 0.15 }}
        style={{
          border: "1.5px dashed",
          borderRadius: 10,
          padding: "28px 20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        <motion.div
          animate={isDragOver && !reduce ? { scale: 1.12, y: -2 } : { scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          style={{ color: isDragOver ? "#71717a" : "#3f3f46" }}
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M14 4v16M8 10l6-6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 22v1a2 2 0 002 2h16a2 2 0 002-2v-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>
        <span style={{ fontSize: 14, color: "#71717a", textAlign: "center" }}>{label}</span>
        <span style={{ fontSize: 12, color: "#3f3f46" }}>
          Max {maxSizeMb}MB{accept ? " · " + accept : ""}
        </span>
      </motion.div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        style={{ display: "none" }}
        onChange={(e) => e.target.files && processFiles(e.target.files)}
      />

      <AnimatePresence>
        {files.map((file, i) => (
          <motion.div
            key={file.name + i}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              background: "#0c0c0e",
              border: "1px solid #1c1c1f",
              borderRadius: 8,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, color: "#52525b" }}>
              <path d="M2 2h6l4 4v8H2V2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M8 2v4h4" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
            <span style={{ flex: 1, fontSize: 13, color: "#d4d4d8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {file.name}
            </span>
            <span style={{ fontSize: 11, color: "#52525b", flexShrink: 0 }}>{formatSize(file.size)}</span>
            <motion.button
              type="button"
              onClick={() => removeFile(i)}
              whileTap={reduce ? {} : { scale: 0.88 }}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#52525b", padding: 2, lineHeight: 1, flexShrink: 0 }}
              aria-label="Remove file"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </motion.button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default FileUpload
