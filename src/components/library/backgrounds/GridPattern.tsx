"use client"

/**
 * GridPattern
 * SVG dot-grid background with radial gradient fade and optional pulse animation.
 * Works equally well on light and dark backgrounds.
 *
 * @prop className  - Additional CSS classes for the root element
 * @prop children   - Content rendered above the grid
 * @prop gridSize   - Spacing between dots in pixels (default: 24)
 * @prop dotSize    - Dot radius in pixels (default: 1)
 * @prop color      - Dot fill color (default: "#ffffff" at low opacity)
 * @prop opacity    - Overall pattern opacity (0-1, default: 0.25)
 * @prop fade       - Whether to apply radial fade mask (default: true)
 * @prop animated   - Whether dots pulse subtly (default: false)
 */

import { useId } from "react"
import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface GridPatternProps {
  className?: string
  children?: ReactNode
  gridSize?: number
  dotSize?: number
  color?: string
  opacity?: number
  fade?: boolean
  animated?: boolean
}

export function GridPattern({
  className = "",
  children,
  gridSize = 24,
  dotSize = 1,
  color = "#ffffff",
  opacity = 0.25,
  fade = true,
  animated = false,
}: GridPatternProps) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, "")
  const patternId = "grid-" + uid
  const gradientId = "grid-grad-" + uid
  const maskId = "grid-mask-" + uid

  const shouldAnimate = animated && !reduce

  return (
    <div
      className={"relative overflow-hidden bg-[#09090b]" + (className ? " " + className : "")}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
        style={{ opacity }}
      >
        <defs>
          <pattern
            id={patternId}
            x="0"
            y="0"
            width={gridSize}
            height={gridSize}
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx={gridSize / 2}
              cy={gridSize / 2}
              r={dotSize}
              fill={color}
            />
          </pattern>

          {fade && (
            <>
              <radialGradient id={gradientId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="white" stopOpacity="1" />
                <stop offset="60%" stopColor="white" stopOpacity="0.6" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </radialGradient>
              <mask id={maskId}>
                <rect width="100%" height="100%" fill={"url(#" + gradientId + ")"} />
              </mask>
            </>
          )}
        </defs>

        {shouldAnimate ? (
          <motion.rect
            width="100%"
            height="100%"
            fill={"url(#" + patternId + ")"}
            mask={fade ? "url(#" + maskId + ")" : undefined}
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ) : (
          <rect
            width="100%"
            height="100%"
            fill={"url(#" + patternId + ")"}
            mask={fade ? "url(#" + maskId + ")" : undefined}
          />
        )}
      </svg>

      {children !== undefined && (
        <div className="relative z-10">{children}</div>
      )}
    </div>
  )
}

export default GridPattern
