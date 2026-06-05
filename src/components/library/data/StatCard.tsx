"use client"

/**
 * StatCard
 * A metric card that counts up to its value on mount with an eased animation.
 *
 * @prop value     - The numeric value to count up to
 * @prop label     - Metric label text
 * @prop prefix    - Text before the number (e.g. "$")
 * @prop suffix    - Text after the number (e.g. "%")
 * @prop decimals  - Decimal places to display (default: 0)
 * @prop trend     - Optional trend percentage (positive = up, negative = down)
 * @prop icon      - Optional icon element shown top-right
 * @prop className - Additional CSS classes
 * @prop duration  - Count-up animation duration in seconds (default: 1.4)
 */

import type { ReactNode } from "react"
import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface StatCardProps {
  value: number
  label: string
  prefix?: string
  suffix?: string
  decimals?: number
  trend?: number
  icon?: ReactNode
  className?: string
  duration?: number
}

export function StatCard({
  value,
  label,
  prefix = "",
  suffix = "",
  decimals = 0,
  trend,
  icon,
  className = "",
  duration = 1.4,
}: StatCardProps) {
  const reduce = useReducedMotion()
  const [displayed, setDisplayed] = useState(reduce ? value : 0)
  const frameRef = useRef<number>()

  useEffect(() => {
    if (reduce) { setDisplayed(value); return }
    const start = Date.now()
    const ms = duration * 1000
    function tick() {
      const t = Math.min(1, (Date.now() - start) / ms)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplayed(eased * value)
      if (t < 1) frameRef.current = requestAnimationFrame(tick)
    }
    frameRef.current = requestAnimationFrame(tick)
    return () => { if (frameRef.current) cancelAnimationFrame(frameRef.current) }
  }, [value, duration, reduce])

  const up = trend !== undefined && trend >= 0

  return (
    <motion.div
      initial={reduce ? {} : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      className={className}
      style={{
        background: "#09090b",
        border: "1px solid #141416",
        borderRadius: 12,
        padding: "20px 22px",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <p style={{ fontSize: 12, color: "#52525b", margin: 0, fontWeight: 500, letterSpacing: "0.02em" }}>{label}</p>
        {icon && <span style={{ color: "#27272a" }}>{icon}</span>}
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: 10, lineHeight: 1 }}>
        <span style={{
          fontSize: 30,
          fontWeight: 700,
          color: "#f4f4f5",
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "-0.02em",
        }}>
          {prefix}{displayed.toFixed(decimals)}{suffix}
        </span>
        {trend !== undefined && (
          <motion.span
            initial={reduce ? {} : { opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: duration }}
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: up ? "#22c55e" : "#ef4444",
              marginBottom: 3,
            }}
          >
            {up ? "+" : ""}{trend}%
          </motion.span>
        )}
      </div>
    </motion.div>
  )
}

export default StatCard
