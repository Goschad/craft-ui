"use client"

/**
 * Skeleton
 * A shimmer loading placeholder with text, card, avatar, and custom variants.
 *
 * @prop variant       - "text" | "card" | "avatar" | "custom" (default: "text")
 * @prop width         - Width (custom variant)
 * @prop height        - Height (custom and avatar variant)
 * @prop rounded       - Border radius (custom variant)
 * @prop className     - Additional CSS classes
 * @prop lines         - Number of text lines (text variant, default: 3)
 */

import { motion, useReducedMotion } from "framer-motion"

export interface SkeletonProps {
  variant?: "text" | "card" | "avatar" | "custom"
  width?: number | string
  height?: number | string
  rounded?: number | string
  className?: string
  lines?: number
}

function Shimmer() {
  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)",
        backgroundSize: "200% 100%",
      }}
      animate={{ backgroundPositionX: ["200%", "-200%"] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
    />
  )
}

const BASE: React.CSSProperties = {
  background: "#141416",
  position: "relative",
  overflow: "hidden",
}

export function Skeleton({
  variant = "text",
  width,
  height,
  rounded,
  className = "",
  lines = 3,
}: SkeletonProps) {
  const reduce = useReducedMotion()

  if (variant === "card") {
    return (
      <div className={className} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ ...BASE, height: 148, borderRadius: 10, width: width ?? "100%" }}>
          {!reduce && <Shimmer />}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ ...BASE, height: 14, borderRadius: 4, width: "55%" }}>{!reduce && <Shimmer />}</div>
          <div style={{ ...BASE, height: 12, borderRadius: 4, width: "80%" }}>{!reduce && <Shimmer />}</div>
          <div style={{ ...BASE, height: 12, borderRadius: 4, width: "40%" }}>{!reduce && <Shimmer />}</div>
        </div>
      </div>
    )
  }

  if (variant === "avatar") {
    return (
      <div className={className} style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ ...BASE, width: height ?? 40, height: height ?? 40, borderRadius: "50%", flexShrink: 0 }}>
          {!reduce && <Shimmer />}
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ ...BASE, height: 13, borderRadius: 4, width: "45%" }}>{!reduce && <Shimmer />}</div>
          <div style={{ ...BASE, height: 11, borderRadius: 4, width: "65%" }}>{!reduce && <Shimmer />}</div>
        </div>
      </div>
    )
  }

  if (variant === "custom") {
    return (
      <div
        className={className}
        style={{ ...BASE, width: width ?? "100%", height: height ?? 16, borderRadius: rounded ?? 4 }}
      >
        {!reduce && <Shimmer />}
      </div>
    )
  }

  return (
    <div className={className} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          style={{ ...BASE, height: 13, borderRadius: 4, width: i === lines - 1 ? "55%" : "100%" }}
        >
          {!reduce && <Shimmer />}
        </div>
      ))}
    </div>
  )
}

export default Skeleton
