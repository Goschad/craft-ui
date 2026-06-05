"use client"

/**
 * AuroraBackground
 * Animated aurora borealis effect using layered, blurred gradient blobs.
 *
 * @prop className  - Additional CSS classes for the root element
 * @prop children   - Content rendered above the aurora layer
 * @prop intensity  - Blob opacity multiplier (0-1, default: 0.5)
 * @prop colors     - Array of blob fill colors (default: sky/cyan/emerald/indigo)
 * @prop speed      - Animation speed multiplier (0.5-2, default: 1)
 */

import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface AuroraBackgroundProps {
  className?: string
  children?: ReactNode
  intensity?: number
  colors?: string[]
  speed?: number
}

const DEFAULT_COLORS = ["#38bdf8", "#22d3ee", "#34d399", "#818cf8"]

const BLOBS = [
  {
    x: 18, y: 28, size: 640, colorIdx: 0, delay: 0, duration: 22,
    xPath: [0, 80, -50, 65, 0],
    yPath: [0, -65, 95, -40, 0],
    scalePath: [1, 1.2, 0.85, 1.15, 1],
  },
  {
    x: 65, y: 58, size: 520, colorIdx: 1, delay: 4, duration: 26,
    xPath: [0, -75, 90, -35, 0],
    yPath: [0, 80, -60, 55, 0],
    scalePath: [1, 0.9, 1.25, 0.92, 1],
  },
  {
    x: 78, y: 18, size: 460, colorIdx: 2, delay: 8, duration: 20,
    xPath: [0, 55, -80, 45, 0],
    yPath: [0, 90, -50, 75, 0],
    scalePath: [1, 1.15, 0.9, 1.2, 1],
  },
  {
    x: 32, y: 74, size: 420, colorIdx: 3, delay: 6, duration: 24,
    xPath: [0, -60, 70, -90, 0],
    yPath: [0, -50, 80, -60, 0],
    scalePath: [0.95, 1.1, 0.85, 1.05, 0.95],
  },
]

export function AuroraBackground({
  className = "",
  children,
  intensity = 0.5,
  colors = DEFAULT_COLORS,
  speed = 1,
}: AuroraBackgroundProps) {
  const reduce = useReducedMotion()

  return (
    <div
      className={"relative overflow-hidden bg-[#050508]" + (className ? " " + className : "")}
      style={{ isolation: "isolate" }}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {BLOBS.map((blob, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: blob.x + "%",
              top: blob.y + "%",
              marginLeft: -blob.size / 2,
              marginTop: -blob.size / 2,
              width: blob.size,
              height: blob.size,
              background: colors[blob.colorIdx % colors.length],
              filter: "blur(" + Math.round(blob.size * 0.14) + "px)",
              opacity: intensity * 0.38,
              mixBlendMode: "screen",
              willChange: reduce ? "auto" : "transform",
            }}
            animate={
              reduce
                ? undefined
                : {
                    x: blob.xPath,
                    y: blob.yPath,
                    scale: blob.scalePath,
                  }
            }
            transition={{
              duration: blob.duration / speed,
              repeat: Infinity,
              ease: "linear",
              delay: blob.delay,
            }}
          />
        ))}
        {/* Vignette to pull attention inward */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 35%, #050508 100%)",
          }}
        />
      </div>

      {children !== undefined && (
        <div className="relative z-10">{children}</div>
      )}
    </div>
  )
}

export default AuroraBackground
