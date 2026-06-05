"use client"

/**
 * ColorPicker
 * A swatch grid with an animated selection ring and optional custom color input.
 *
 * @prop value        - Controlled selected color
 * @prop onChange     - Called with the hex color string when a swatch is selected
 * @prop colors       - Array of hex color strings to display
 * @prop className    - Additional CSS classes
 * @prop label        - Label text above the swatches
 * @prop allowCustom  - Whether to show a custom color input swatch (default: true)
 */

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
      {label && (
        <label style={{ fontSize: 13, fontWeight: 500, color: "#a1a1aa" }}>{label}</label>
      )}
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
                width: 26,
                height: 26,
                borderRadius: "50%",
                backgroundColor: color,
                border: "none",
                cursor: "pointer",
                padding: 0,
                outline: "none",
                boxShadow: isSelected
                  ? `0 0 0 2px #09090b, 0 0 0 4px ${color}`
                  : "0 0 0 1px rgba(255,255,255,0.1)",
                transition: "box-shadow 0.15s",
              }}
            >
              {isSelected && !reduce && (
                <motion.div
                  layoutId="color-picker-selected"
                  style={{
                    position: "absolute",
                    inset: -4,
                    borderRadius: "50%",
                    pointerEvents: "none",
                  }}
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
            </motion.button>
          )
        })}
        {allowCustom && (
          <label
            title="Custom color"
            style={{
              width: 26,
              height: 26,
              borderRadius: "50%",
              border: "1.5px dashed #3f3f46",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              position: "relative",
              flexShrink: 0,
            }}
          >
            <input
              type="color"
              value={current || "#ffffff"}
              onChange={(e) => select(e.target.value)}
              style={{
                position: "absolute",
                inset: 0,
                opacity: 0,
                cursor: "pointer",
                width: "100%",
                height: "100%",
              }}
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

export default ColorPicker
