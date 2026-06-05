"use client"

/**
 * FlipCard
 * A card that flips between a front and back face on click.
 *
 * @prop front          - Content for the front face
 * @prop back           - Content for the back face
 * @prop className      - Additional CSS classes for the container
 * @prop width          - Card width (default: "100%")
 * @prop height         - Card height in px or CSS string (default: 300)
 * @prop flipDirection  - Flip axis: "horizontal" | "vertical" (default: "horizontal")
 * @prop duration       - Flip animation duration in seconds (default: 0.6)
 */

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface FlipCardProps {
  front: ReactNode
  back: ReactNode
  className?: string
  width?: number | string
  height?: number | string
  flipDirection?: "horizontal" | "vertical"
  duration?: number
}

export function FlipCard({
  front,
  back,
  className = "",
  width = "100%",
  height = 300,
  flipDirection = "horizontal",
  duration = 0.6,
}: FlipCardProps) {
  const reduce = useReducedMotion()
  const [flipped, setFlipped] = useState(false)

  const isHorizontal = flipDirection === "horizontal"

  const animateProp = isHorizontal
    ? { rotateY: flipped ? 180 : 0 }
    : { rotateX: flipped ? 180 : 0 }

  const backTransform = isHorizontal
    ? "rotateY(180deg)"
    : "rotateX(180deg)"

  return (
    <div
      className={className}
      style={{ perspective: "1000px", width, height, cursor: "pointer" }}
      onClick={() => setFlipped((f) => !f)}
    >
      <motion.div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transformStyle: "preserve-3d",
        }}
        animate={animateProp}
        transition={{ duration: reduce ? 0 : duration, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Front face */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {front}
        </div>

        {/* Back face */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: backTransform,
          }}
        >
          {back}
        </div>
      </motion.div>
    </div>
  )
}

export default FlipCard
