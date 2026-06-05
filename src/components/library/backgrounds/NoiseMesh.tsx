"use client"

/**
 * NoiseMesh
 * Animated gradient mesh background overlaid with a procedural noise texture.
 * The mesh blobs drift slowly; the grain adds physical depth and richness.
 *
 * @prop className    - Additional CSS classes for the root element
 * @prop children     - Content rendered above the noise mesh
 * @prop noiseOpacity - Grain overlay opacity (0-1, default: 0.12)
 * @prop colors       - Mesh blob fill colors (default: rose/violet/ocean/teal)
 * @prop speed        - Animation speed multiplier (0.5-2, default: 1)
 */

import { useId } from "react"
import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface NoiseMeshProps {
  className?: string
  children?: ReactNode
  noiseOpacity?: number
  colors?: string[]
  speed?: number
}

const DEFAULT_COLORS = ["#be185d", "#6d28d9", "#0369a1", "#0d9488"]

const MESH_BLOBS = [
  {
    x: 25, y: 40, size: 580, colorIdx: 0, delay: 0, duration: 18,
    xPath: [0, 70, -60, 50, 0],
    yPath: [0, -80, 60, -30, 0],
    scalePath: [1, 1.15, 0.88, 1.1, 1],
  },
  {
    x: 70, y: 55, size: 500, colorIdx: 1, delay: 3, duration: 22,
    xPath: [0, -80, 65, -40, 0],
    yPath: [0, 70, -55, 85, 0],
    scalePath: [1, 0.92, 1.2, 0.95, 1],
  },
  {
    x: 50, y: 15, size: 420, colorIdx: 2, delay: 7, duration: 20,
    xPath: [0, 60, -70, 30, 0],
    yPath: [0, 90, -40, 60, 0],
    scalePath: [1, 1.1, 0.9, 1.18, 1],
  },
  {
    x: 80, y: 80, size: 380, colorIdx: 3, delay: 5, duration: 25,
    xPath: [0, -55, 80, -65, 0],
    yPath: [0, -60, 70, -50, 0],
    scalePath: [0.95, 1.08, 0.88, 1.05, 0.95],
  },
]

export function NoiseMesh({
  className = "",
  children,
  noiseOpacity = 0.12,
  colors = DEFAULT_COLORS,
  speed = 1,
}: NoiseMeshProps) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, "")
  const filterId = "noise-" + uid

  return (
    <div
      className={"relative overflow-hidden bg-[#0a0612]" + (className ? " " + className : "")}
      style={{ isolation: "isolate" }}
    >
      {/* Mesh gradient blobs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {MESH_BLOBS.map((blob, i) => (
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
              filter: "blur(" + Math.round(blob.size * 0.16) + "px)",
              opacity: 0.45,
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

        {/* SVG noise grain overlay */}
        <svg
          className="absolute inset-0 h-full w-full"
          style={{ opacity: noiseOpacity }}
          aria-hidden="true"
        >
          <defs>
            <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.65"
                numOctaves="3"
                stitchTiles="stitch"
                result="noise"
              />
              <feColorMatrix
                type="saturate"
                values="0"
                in="noise"
                result="grayNoise"
              />
              <feBlend in="SourceGraphic" in2="grayNoise" mode="overlay" />
            </filter>
          </defs>
          <rect
            width="100%"
            height="100%"
            filter={"url(#" + filterId + ")"}
          />
        </svg>

        {/* Subtle edge darkening */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 90% at 50% 50%, transparent 30%, #0a0612 100%)",
          }}
        />
      </div>

      {children !== undefined && (
        <div className="relative z-10">{children}</div>
      )}
    </div>
  )
}

export default NoiseMesh
