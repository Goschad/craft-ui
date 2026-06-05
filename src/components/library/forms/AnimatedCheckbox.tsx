"use client"

/**
 * AnimatedCheckbox
 * An SVG checkbox with an animated checkmark path draw-on effect.
 *
 * @prop checked    - Controlled checked state
 * @prop onChange   - Change handler
 * @prop label      - Optional label text rendered beside the checkbox
 * @prop className  - Additional CSS classes for the container
 * @prop size       - Checkbox size in px (default: 20)
 * @prop color      - Checkmark and fill accent color (default: "#22c55e")
 */

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface AnimatedCheckboxProps {
  checked?: boolean
  onChange?: (checked: boolean) => void
  label?: string
  className?: string
  size?: number
  color?: string
}

export function AnimatedCheckbox({
  checked,
  onChange,
  label,
  className = "",
  size = 20,
  color = "#22c55e",
}: AnimatedCheckboxProps) {
  const reduce = useReducedMotion()
  const [isChecked, setIsChecked] = useState(checked ?? false)

  const controlled = checked !== undefined
  const active = controlled ? checked : isChecked

  function handleClick() {
    const next = !active
    if (!controlled) setIsChecked(next)
    onChange?.(next)
  }

  const r = 3
  const strokeW = 1.5
  const pathD = "M " + (size * 0.2) + " " + (size * 0.5) + " L " + (size * 0.42) + " " + (size * 0.7) + " L " + (size * 0.8) + " " + (size * 0.3)

  return (
    <div
      className={className}
      style={{ display: "inline-flex", alignItems: "center", gap: "8px", cursor: "pointer" }}
      onClick={handleClick}
      role="checkbox"
      aria-checked={active}
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); handleClick() } }}
    >
      <motion.svg
        width={size}
        height={size}
        viewBox={"0 0 " + size + " " + size}
        whileTap={{ scale: reduce ? 1 : 0.92 }}
        transition={{ duration: 0.15 }}
        style={{ flexShrink: 0, overflow: "visible" }}
      >
        <motion.rect
          x={strokeW / 2}
          y={strokeW / 2}
          width={size - strokeW}
          height={size - strokeW}
          rx={r}
          ry={r}
          strokeWidth={strokeW}
          animate={{
            fill: active ? color + "20" : "transparent",
            stroke: active ? color : "#52525b",
          }}
          transition={reduce ? { duration: 0 } : { duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
        />
        <motion.path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth={strokeW + 0.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: active ? 1 : 0,
            opacity: active ? 1 : 0,
          }}
          transition={reduce ? { duration: 0 } : { duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
        />
      </motion.svg>

      {label && (
        <span style={{ fontSize: "14px", color: "#d4d4d8", userSelect: "none" }}>
          {label}
        </span>
      )}
    </div>
  )
}

export default AnimatedCheckbox
