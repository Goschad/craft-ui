"use client"

/**
 * BeamsBackground
 * Animated diagonal light beams sweeping across a dark background.
 *
 * @prop className  - Additional CSS classes for the root element
 * @prop children   - Content rendered above the beams layer
 * @prop beamCount  - Number of beams to render (default: 6)
 * @prop color      - Beam gradient color (default: "rgba(255,255,255,0.04)")
 * @prop speed      - Animation duration in seconds for one sweep (default: 8)
 * @prop angle      - Rotation angle of each beam in degrees (default: 35)
 */

import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface BeamsBackgroundProps {
  className?: string
  children?: ReactNode
  beamCount?: number
  color?: string
  speed?: number
  angle?: number
}

export function BeamsBackground({
  className = "",
  children,
  beamCount = 6,
  color = "rgba(255,255,255,0.04)",
  speed = 8,
  angle = 35,
}: BeamsBackgroundProps) {
  const reduce = useReducedMotion()

  return (
    <div
      className={"relative overflow-hidden bg-[#09090b]" + (className ? " " + className : "")}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: beamCount }, (_, i) => (
          <motion.div
            key={i}
            style={{
              position: "absolute",
              width: 2,
              height: "200%",
              top: "-50%",
              left: (i / beamCount) * 100 + "%",
              transform: "rotate(" + angle + "deg)",
              background: "linear-gradient(to bottom, transparent, " + color + ", transparent)",
              transformOrigin: "center center",
            }}
            animate={
              reduce
                ? undefined
                : { x: ["-20%", "120%"] }
            }
            transition={
              reduce
                ? undefined
                : {
                    duration: speed + i * 2,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * (speed / beamCount),
                  }
            }
          />
        ))}
      </div>

      {children !== undefined && (
        <div className="relative z-10">{children}</div>
      )}
    </div>
  )
}

export default BeamsBackground
