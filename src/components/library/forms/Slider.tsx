"use client"

/**
 * Slider
 * A custom range slider with an animated thumb, fill track, and live value display.
 *
 * @prop min          - Minimum value (default: 0)
 * @prop max          - Maximum value (default: 100)
 * @prop step         - Step increment (default: 1)
 * @prop value        - Controlled value
 * @prop defaultValue - Uncontrolled initial value (default: 50)
 * @prop onChange     - Called with the new value
 * @prop className    - Additional CSS classes
 * @prop label        - Label text shown above the slider
 * @prop showValue    - Whether to display the current value (default: true)
 */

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
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                fontFamily: "monospace",
                color: "#f4f4f5",
                minWidth: "2.5ch",
                textAlign: "right",
              }}
            >
              {current}
            </span>
          )}
        </div>
      )}
      <div
        ref={trackRef}
        onClick={(e) => handlePointer(e as unknown as React.PointerEvent)}
        style={{
          position: "relative",
          height: 4,
          background: "#1c1c1f",
          borderRadius: 9999,
          cursor: "pointer",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            height: "100%",
            background: "#ffffff",
            borderRadius: "inherit",
            width: `${pct}%`,
            transition: reduce ? "none" : "width 0.05s",
          }}
        />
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
          animate={{
            scale: isDragging ? (reduce ? 1 : 1.25) : 1,
          }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 600, damping: 40 }}
          style={{
            position: "absolute",
            top: "50%",
            left: `${pct}%`,
            transform: "translate(-50%, -50%)",
            width: 18,
            height: 18,
            borderRadius: "50%",
            background: "#ffffff",
            border: "2px solid #09090b",
            outline: "none",
            cursor: isDragging ? "grabbing" : "grab",
            zIndex: 1,
            boxShadow: isDragging && !reduce ? "0 0 0 4px rgba(255,255,255,0.12)" : "0 1px 4px rgba(0,0,0,0.4)",
          }}
        />
      </div>
    </div>
  )
}

export default Slider
