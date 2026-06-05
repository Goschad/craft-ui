"use client"

/**
 * Toggle
 * A spring-animated switch with color transition between on/off states.
 *
 * @prop checked       - Whether the toggle is on
 * @prop onChange      - Called with the new checked state
 * @prop label         - Optional label beside the toggle
 * @prop size          - "sm" | "md" | "lg" (default: "md")
 * @prop disabled      - Whether to disable interaction
 * @prop className     - Additional CSS classes
 */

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
          transition={
            reduce
              ? { duration: 0 }
              : { type: "spring", stiffness: 500, damping: 35 }
          }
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
        <span style={{ fontSize: 14, color: "#d4d4d8", userSelect: "none" }}>
          {label}
        </span>
      )}
    </div>
  )
}

export default Toggle
