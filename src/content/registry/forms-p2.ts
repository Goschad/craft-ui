import type { ComponentMeta } from "@/types/component"

const PASSWORD_INPUT_CODE = `"use client"

import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

export interface PasswordInputProps {
  label?: string
  id?: string
  value?: string
  onChange?: (value: string) => void
  className?: string
  error?: string
  placeholder?: string
}

export function PasswordInput({
  label = "Password",
  id,
  value,
  onChange,
  className = "",
  error,
  placeholder = "",
}: PasswordInputProps) {
  const reduce = useReducedMotion()
  const [localValue, setLocalValue] = useState("")
  const [show, setShow] = useState(false)
  const [focused, setFocused] = useState(false)

  const isControlled = value !== undefined
  const current = isControlled ? value : localValue

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!isControlled) setLocalValue(e.target.value)
    onChange?.(e.target.value)
  }

  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && (
        <label htmlFor={id} style={{ fontSize: 13, fontWeight: 500, color: "#a1a1aa" }}>
          {label}
        </label>
      )}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          background: "#09090b",
          border: \`1px solid \${error ? "#ef4444" : focused ? "#71717a" : "#27272a"}\`,
          borderRadius: 8,
          transition: "border-color 0.15s",
        }}
      >
        <input
          id={id}
          type={show ? "text" : "password"}
          value={current}
          placeholder={placeholder}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            flex: 1,
            background: "transparent",
            border: "none",
            outline: "none",
            padding: "10px 12px",
            fontSize: 14,
            color: "#f4f4f5",
          }}
        />
        <motion.button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? "Hide password" : "Show password"}
          whileTap={reduce ? {} : { scale: 0.88 }}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#71717a",
            padding: "0 12px",
            display: "flex",
            alignItems: "center",
            height: "100%",
            flexShrink: 0,
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {show ? (
              <motion.svg
                key="hide"
                width="16" height="16" viewBox="0 0 16 16" fill="none"
                initial={reduce ? {} : { opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? {} : { opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
              >
                <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.2" />
                <line x1="2" y1="14" x2="14" y2="2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </motion.svg>
            ) : (
              <motion.svg
                key="show"
                width="16" height="16" viewBox="0 0 16 16" fill="none"
                initial={reduce ? {} : { opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? {} : { opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
              >
                <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.2" />
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
      {error && (
        <motion.p
          initial={reduce ? {} : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          style={{ fontSize: 12, color: "#ef4444", margin: 0 }}
        >
          {error}
        </motion.p>
      )}
    </div>
  )
}

export default PasswordInput`

const TOGGLE_CODE = `"use client"

import { motion, useReducedMotion } from "framer-motion"

export interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  size?: "sm" | "md" | "lg"
  disabled?: boolean
  className?: string
}

const SIZES = {
  sm: { width: 36, height: 20, knob: 14, offset: 3 },
  md: { width: 44, height: 24, knob: 18, offset: 3 },
  lg: { width: 52, height: 28, knob: 22, offset: 3 },
}

export function Toggle({
  checked,
  onChange,
  label,
  size = "md",
  disabled = false,
  className = "",
}: ToggleProps) {
  const reduce = useReducedMotion()
  const { width, height, knob, offset } = SIZES[size]
  const travel = width - knob - offset * 2

  return (
    <div
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
      }}
      onClick={() => !disabled && onChange(!checked)}
      role="switch"
      aria-checked={checked}
      tabIndex={disabled ? -1 : 0}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !disabled) {
          e.preventDefault()
          onChange(!checked)
        }
      }}
    >
      <motion.div
        animate={{ backgroundColor: checked ? "#ffffff" : "#27272a" }}
        transition={reduce ? { duration: 0 } : { duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
        style={{
          width,
          height,
          borderRadius: height / 2,
          position: "relative",
          flexShrink: 0,
          border: "1px solid",
          borderColor: checked ? "transparent" : "#3f3f46",
        }}
      >
        <motion.div
          animate={{ x: checked ? travel : 0 }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 35 }}
          style={{
            position: "absolute",
            top: offset - 1,
            left: offset,
            width: knob,
            height: knob,
            borderRadius: "50%",
            backgroundColor: checked ? "#09090b" : "#71717a",
            boxShadow: "0 1px 4px rgba(0,0,0,0.4)",
          }}
        />
      </motion.div>
      {label && (
        <span style={{ fontSize: 14, color: "#d4d4d8", userSelect: "none" }}>{label}</span>
      )}
    </div>
  )
}

export default Toggle`

const SLIDER_CODE = `"use client"

import { useState, useRef, useCallback } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface SliderProps {
  min?: number
  max?: number
  step?: number
  value?: number
  defaultValue?: number
  onChange?: (value: number) => void
  className?: string
  label?: string
  showValue?: boolean
}

export function Slider({
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue = 50,
  onChange,
  className = "",
  label,
  showValue = true,
}: SliderProps) {
  const reduce = useReducedMotion()
  const [localValue, setLocalValue] = useState(defaultValue)
  const [isDragging, setIsDragging] = useState(false)
  const isControlled = value !== undefined
  const current = isControlled ? value : localValue
  const pct = ((current - min) / (max - min)) * 100
  const trackRef = useRef<HTMLDivElement>(null)

  const snap = useCallback((raw: number) => {
    return Math.round((Math.min(max, Math.max(min, raw)) - min) / step) * step + min
  }, [min, max, step])

  const handlePointer = useCallback((e: React.PointerEvent) => {
    const rect = trackRef.current?.getBoundingClientRect()
    if (!rect) return
    const raw = min + ((e.clientX - rect.left) / rect.width) * (max - min)
    const snapped = snap(raw)
    if (!isControlled) setLocalValue(snapped)
    onChange?.(snapped)
  }, [min, max, snap, isControlled, onChange])

  function handleKeyDown(e: React.KeyboardEvent) {
    const delta = e.shiftKey ? step * 10 : step
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault()
      const next = snap(current + delta)
      if (!isControlled) setLocalValue(next)
      onChange?.(next)
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault()
      const next = snap(current - delta)
      if (!isControlled) setLocalValue(next)
      onChange?.(next)
    }
  }

  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {(label || showValue) && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {label && <span style={{ fontSize: 13, color: "#a1a1aa" }}>{label}</span>}
          {showValue && (
            <span style={{ fontSize: 13, fontWeight: 600, fontFamily: "monospace", color: "#f4f4f5", minWidth: "2.5ch", textAlign: "right" }}>
              {current}
            </span>
          )}
        </div>
      )}
      <div
        ref={trackRef}
        onClick={(e) => handlePointer(e as unknown as React.PointerEvent)}
        style={{ position: "relative", height: 4, background: "#1c1c1f", borderRadius: 9999, cursor: "pointer" }}
      >
        <div style={{
          position: "absolute", left: 0, top: 0, height: "100%",
          background: "#ffffff", borderRadius: "inherit",
          width: pct + "%", transition: reduce ? "none" : "width 0.05s",
        }} />
        <motion.div
          role="slider"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={current}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={(e) => {
            setIsDragging(true)
            e.currentTarget.setPointerCapture(e.pointerId)
            handlePointer(e)
          }}
          onPointerMove={(e) => { if (e.buttons === 1) handlePointer(e) }}
          onPointerUp={() => setIsDragging(false)}
          animate={{ scale: isDragging ? (reduce ? 1 : 1.25) : 1 }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 600, damping: 40 }}
          style={{
            position: "absolute", top: "50%", left: pct + "%",
            transform: "translate(-50%, -50%)",
            width: 18, height: 18, borderRadius: "50%",
            background: "#ffffff", border: "2px solid #09090b",
            outline: "none", cursor: isDragging ? "grabbing" : "grab", zIndex: 1,
            boxShadow: isDragging && !reduce ? "0 0 0 4px rgba(255,255,255,0.12)" : "0 1px 4px rgba(0,0,0,0.4)",
          }}
        />
      </div>
    </div>
  )
}

export default Slider`

const SELECT_CODE = `"use client"

import { useState, useRef, useEffect } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

export interface SelectOption {
  value: string
  label: string
}

export interface SelectProps {
  options: SelectOption[]
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  label?: string
  className?: string
  disabled?: boolean
}

export function Select({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  label,
  className = "",
  disabled = false,
}: SelectProps) {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [localValue, setLocalValue] = useState<string | undefined>()
  const isControlled = value !== undefined
  const current = isControlled ? value : localValue
  const selected = options.find((o) => o.value === current)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  function select(option: SelectOption) {
    if (!isControlled) setLocalValue(option.value)
    onChange?.(option.value)
    setOpen(false)
  }

  return (
    <div className={className} ref={containerRef} style={{ position: "relative" }}>
      {label && (
        <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#a1a1aa", marginBottom: 6 }}>
          {label}
        </label>
      )}
      <motion.button
        type="button"
        onClick={() => !disabled && setOpen(!open)}
        whileTap={reduce ? {} : { scale: 0.99 }}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 12px",
          background: "#09090b",
          border: \`1px solid \${open ? "#52525b" : "#27272a"}\`,
          borderRadius: 8,
          fontSize: 14,
          color: selected ? "#f4f4f5" : "#52525b",
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.4 : 1,
          transition: "border-color 0.15s",
          textAlign: "left",
        }}
      >
        <span>{selected ? selected.label : placeholder}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={reduce ? { duration: 0 } : { duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          style={{ flexShrink: 0, color: "#52525b" }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.div>
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
            transition={reduce ? { duration: 0 } : { duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            style={{
              position: "absolute",
              top: "calc(100% + 4px)", left: 0, right: 0,
              background: "#0c0c0e",
              border: "1px solid #1c1c1f",
              borderRadius: 10, overflow: "hidden", zIndex: 50,
              boxShadow: "0 12px 40px rgba(0,0,0,0.6)",
              padding: 4,
            }}
          >
            {options.map((option, i) => (
              <motion.button
                key={option.value}
                type="button"
                onClick={() => select(option)}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.14, delay: i * 0.03, ease: [0.23, 1, 0.32, 1] }}
                whileHover={reduce ? {} : { backgroundColor: "rgba(255,255,255,0.05)" }}
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  textAlign: "left",
                  background: option.value === current ? "rgba(255,255,255,0.07)" : "transparent",
                  border: "none",
                  borderRadius: 6,
                  fontSize: 14,
                  color: option.value === current ? "#f4f4f5" : "#a1a1aa",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                }}
              >
                {option.label}
                {option.value === current && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Select`

const TEXTAREA_CODE = `"use client"

import { useState, useRef, useEffect } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface TextareaProps {
  label?: string
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  className?: string
  error?: string
  maxLength?: number
  rows?: number
  autoResize?: boolean
}

export function Textarea({
  label,
  placeholder,
  value,
  onChange,
  className = "",
  error,
  maxLength,
  rows = 3,
  autoResize = true,
}: TextareaProps) {
  const reduce = useReducedMotion()
  const [localValue, setLocalValue] = useState("")
  const [focused, setFocused] = useState(false)
  const ref = useRef<HTMLTextAreaElement>(null)
  const isControlled = value !== undefined
  const current = isControlled ? value : localValue

  function resize() {
    if (!autoResize || !ref.current) return
    ref.current.style.height = "auto"
    ref.current.style.height = ref.current.scrollHeight + "px"
  }

  useEffect(() => { resize() }, [current])

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    if (!isControlled) setLocalValue(e.target.value)
    onChange?.(e.target.value)
  }

  const borderColor = error ? "#ef4444" : focused ? "#52525b" : "#1c1c1f"

  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && <label style={{ fontSize: 13, fontWeight: 500, color: "#a1a1aa" }}>{label}</label>}
      <motion.div
        animate={{ borderColor }}
        transition={reduce ? { duration: 0 } : { duration: 0.15 }}
        style={{ position: "relative", background: "#09090b", border: "1px solid", borderRadius: 8, overflow: "hidden" }}
      >
        <textarea
          ref={ref}
          rows={rows}
          value={current}
          placeholder={placeholder}
          maxLength={maxLength}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            background: "transparent",
            border: "none",
            outline: "none",
            resize: "none",
            padding: "10px 12px",
            fontSize: 14,
            color: "#f4f4f5",
            lineHeight: 1.6,
            minHeight: rows * 24,
            boxSizing: "border-box",
            display: "block",
          }}
        />
        {maxLength && (
          <div style={{ padding: "0 12px 8px", textAlign: "right" }}>
            <span style={{ fontSize: 11, color: current.length >= maxLength * 0.9 ? "#eab308" : "#3f3f46", transition: "color 0.2s" }}>
              {current.length}/{maxLength}
            </span>
          </div>
        )}
      </motion.div>
      {error && <p style={{ fontSize: 12, color: "#ef4444", margin: 0 }}>{error}</p>}
    </div>
  )
}

export default Textarea`

const FILE_UPLOAD_CODE = `"use client"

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
        onDrop={(e) => { e.preventDefault(); setIsDragOver(false); processFiles(e.dataTransfer.files) }}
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
        <span style={{ fontSize: 12, color: "#3f3f46" }}>Max {maxSizeMb}MB{accept ? " · " + accept : ""}</span>
      </motion.div>
      <input ref={inputRef} type="file" accept={accept} multiple={multiple} style={{ display: "none" }} onChange={(e) => e.target.files && processFiles(e.target.files)} />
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
            <span style={{ flex: 1, fontSize: 13, color: "#d4d4d8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{file.name}</span>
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

export default FileUpload`

const COLOR_PICKER_CODE = `"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface ColorPickerProps {
  value?: string
  onChange?: (color: string) => void
  colors?: string[]
  className?: string
  label?: string
  allowCustom?: boolean
}

const DEFAULT_COLORS = [
  "#ffffff", "#a1a1aa", "#52525b",
  "#f87171", "#fb923c", "#facc15",
  "#4ade80", "#22d3ee", "#60a5fa",
  "#818cf8", "#c084fc", "#f472b6",
]

export function ColorPicker({
  value,
  onChange,
  colors = DEFAULT_COLORS,
  className = "",
  label,
  allowCustom = true,
}: ColorPickerProps) {
  const reduce = useReducedMotion()
  const [localValue, setLocalValue] = useState(colors[0])
  const isControlled = value !== undefined
  const current = isControlled ? value : localValue

  function select(color: string) {
    if (!isControlled) setLocalValue(color)
    onChange?.(color)
  }

  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {label && <label style={{ fontSize: 13, fontWeight: 500, color: "#a1a1aa" }}>{label}</label>}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
        {colors.map((color) => {
          const isSelected = current === color
          return (
            <motion.button
              key={color}
              type="button"
              onClick={() => select(color)}
              whileHover={reduce ? {} : { scale: 1.12 }}
              whileTap={reduce ? {} : { scale: 0.9 }}
              aria-label={"Select " + color}
              aria-pressed={isSelected}
              style={{
                position: "relative",
                width: 26, height: 26,
                borderRadius: "50%",
                backgroundColor: color,
                border: "none",
                cursor: "pointer",
                padding: 0,
                outline: "none",
                boxShadow: isSelected ? \`0 0 0 2px #09090b, 0 0 0 4px \${color}\` : "0 0 0 1px rgba(255,255,255,0.1)",
                transition: "box-shadow 0.15s",
              }}
            />
          )
        })}
        {allowCustom && (
          <label style={{
            width: 26, height: 26, borderRadius: "50%",
            border: "1.5px dashed #3f3f46",
            cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            overflow: "hidden", position: "relative", flexShrink: 0,
          }}>
            <input
              type="color"
              value={current || "#ffffff"}
              onChange={(e) => select(e.target.value)}
              style={{ position: "absolute", inset: 0, opacity: 0, cursor: "pointer", width: "100%", height: "100%" }}
            />
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M5.5 1v9M1 5.5h9" stroke="#52525b" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </label>
        )}
      </div>
      {current && (
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 2 }}>
          <div style={{ width: 14, height: 14, borderRadius: 3, backgroundColor: current, border: "1px solid rgba(255,255,255,0.1)" }} />
          <span style={{ fontSize: 11, fontFamily: "monospace", color: "#71717a" }}>{current}</span>
        </div>
      )}
    </div>
  )
}

export default ColorPicker`

export const formsP2Registry: ComponentMeta[] = [
  {
    slug: "password-input",
    name: "Password Input",
    category: "forms",
    description: "A password field with an animated show/hide toggle that crossfades between eye icons using AnimatePresence.",
    tags: ["form", "password", "input", "animation", "framer-motion"],
    props: [
      { name: "label", type: "string", default: '"Password"', required: false, description: "Field label text" },
      { name: "id", type: "string", required: false, description: "Input element id" },
      { name: "value", type: "string", required: false, description: "Controlled value" },
      { name: "onChange", type: "(value: string) => void", required: false, description: "Controlled change handler" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "error", type: "string", required: false, description: "Error message shown below the input" },
      { name: "placeholder", type: "string", required: false, description: "Input placeholder text" },
    ],
    code: PASSWORD_INPUT_CODE,
  },
  {
    slug: "toggle",
    name: "Toggle",
    category: "forms",
    description: "A spring-animated switch component with smooth color transition between on/off states. Supports sm/md/lg sizes and disabled state.",
    tags: ["form", "toggle", "switch", "spring", "animation", "framer-motion"],
    props: [
      { name: "checked", type: "boolean", required: true, description: "Whether the toggle is on" },
      { name: "onChange", type: "(checked: boolean) => void", required: true, description: "Called with the new state on toggle" },
      { name: "label", type: "string", required: false, description: "Optional label beside the toggle" },
      { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', required: false, description: "Toggle size variant" },
      { name: "disabled", type: "boolean", default: "false", required: false, description: "Prevents interaction when true" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
    ],
    code: TOGGLE_CODE,
  },
  {
    slug: "slider",
    name: "Slider",
    category: "forms",
    description: "A custom range slider with an animated thumb, fill track, live value label, pointer capture for smooth drag, and full keyboard support.",
    tags: ["form", "slider", "range", "drag", "animation", "framer-motion"],
    props: [
      { name: "min", type: "number", default: "0", required: false, description: "Minimum value" },
      { name: "max", type: "number", default: "100", required: false, description: "Maximum value" },
      { name: "step", type: "number", default: "1", required: false, description: "Step increment" },
      { name: "value", type: "number", required: false, description: "Controlled value" },
      { name: "defaultValue", type: "number", default: "50", required: false, description: "Initial uncontrolled value" },
      { name: "onChange", type: "(value: number) => void", required: false, description: "Called with the snapped value on change" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "label", type: "string", required: false, description: "Label text shown above the slider" },
      { name: "showValue", type: "boolean", default: "true", required: false, description: "Whether to display the current value" },
    ],
    code: SLIDER_CODE,
  },
  {
    slug: "select",
    name: "Select",
    category: "forms",
    description: "A custom dropdown with a rotating chevron, staggered option reveal using AnimatePresence, and a checkmark on the selected item.",
    tags: ["form", "select", "dropdown", "animation", "stagger", "framer-motion"],
    props: [
      { name: "options", type: "Array<{ value: string; label: string }>", required: true, description: "Array of option objects" },
      { name: "value", type: "string", required: false, description: "Controlled selected value" },
      { name: "onChange", type: "(value: string) => void", required: false, description: "Called with the new value" },
      { name: "placeholder", type: "string", default: '"Select an option"', required: false, description: "Text shown when nothing is selected" },
      { name: "label", type: "string", required: false, description: "Label displayed above the trigger" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "disabled", type: "boolean", default: "false", required: false, description: "Disables the select when true" },
    ],
    code: SELECT_CODE,
  },
  {
    slug: "textarea",
    name: "Textarea",
    category: "forms",
    description: "An auto-resizing textarea with an animated focus border transition and optional character count that warns near the limit.",
    tags: ["form", "textarea", "auto-resize", "animation", "framer-motion"],
    props: [
      { name: "label", type: "string", required: false, description: "Label text above the textarea" },
      { name: "placeholder", type: "string", required: false, description: "Placeholder text" },
      { name: "value", type: "string", required: false, description: "Controlled value" },
      { name: "onChange", type: "(value: string) => void", required: false, description: "Controlled change handler" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "error", type: "string", required: false, description: "Error message shown below" },
      { name: "maxLength", type: "number", required: false, description: "Maximum character count; shows a counter when provided" },
      { name: "rows", type: "number", default: "3", required: false, description: "Initial visible row count" },
      { name: "autoResize", type: "boolean", default: "true", required: false, description: "Grow to fit content automatically" },
    ],
    code: TEXTAREA_CODE,
  },
  {
    slug: "file-upload",
    name: "File Upload",
    category: "forms",
    description: "A drag-and-drop file upload zone with animated border highlight on drag, animated file list with exit animations, and configurable file size limits.",
    tags: ["form", "file", "upload", "drag-drop", "animation", "framer-motion"],
    props: [
      { name: "accept", type: "string", required: false, description: "Accepted MIME types or extensions" },
      { name: "multiple", type: "boolean", default: "false", required: false, description: "Allow multiple file selection" },
      { name: "onFiles", type: "(files: File[]) => void", required: false, description: "Called with the current file array on every change" },
      { name: "maxSizeMb", type: "number", default: "10", required: false, description: "Max file size in MB; larger files are skipped" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "label", type: "string", default: '"Drop files or click to upload"', required: false, description: "Drop zone label text" },
    ],
    code: FILE_UPLOAD_CODE,
  },
  {
    slug: "color-picker",
    name: "Color Picker",
    category: "forms",
    description: "A swatch grid with an animated selection ring, hover scale effects, and an optional native color input for custom colors.",
    tags: ["form", "color", "picker", "swatch", "animation", "framer-motion"],
    props: [
      { name: "value", type: "string", required: false, description: "Controlled selected hex color" },
      { name: "onChange", type: "(color: string) => void", required: false, description: "Called with the hex color string on selection" },
      { name: "colors", type: "string[]", required: false, description: "Array of hex colors to display as swatches" },
      { name: "className", type: "string", required: false, description: "Additional CSS classes" },
      { name: "label", type: "string", required: false, description: "Label text above the swatches" },
      { name: "allowCustom", type: "boolean", default: "true", required: false, description: "Whether to show a native color input for custom colors" },
    ],
    code: COLOR_PICKER_CODE,
  },
]
