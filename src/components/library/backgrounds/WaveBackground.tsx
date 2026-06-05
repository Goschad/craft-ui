"use client"

/**
 * WaveBackground
 * SVG-based animated sinusoidal wave layers at the bottom of a dark section.
 *
 * @prop className  - Additional CSS classes for the root element
 * @prop children   - Content rendered above the waves
 * @prop waveCount  - Number of wave layers (default: 3)
 * @prop colors     - Array of wave fill colors (default: zinc tones)
 * @prop speed      - Animation cycle duration in seconds (default: 1)
 * @prop amplitude  - Wave peak height in pixels (default: 30)
 */

import { useId } from "react"
import { useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface WaveBackgroundProps {
  className?: string
  children?: ReactNode
  waveCount?: number
  colors?: string[]
  speed?: number
  amplitude?: number
}

const DEFAULT_COLORS = ["#27272a", "#3f3f46", "#52525b"]

export function WaveBackground({
  className = "",
  children,
  waveCount = 3,
  colors = DEFAULT_COLORS,
  speed = 1,
  amplitude = 30,
}: WaveBackgroundProps) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, "")

  const svgHeight = 120 + amplitude
  const base = svgHeight * 0.5
  const q1 = 25
  const q2 = 50
  const q3 = 75

  const buildPath = (amp: number) => {
    return (
      "M 0 " +
      (base - amp) +
      " Q " +
      q1 +
      " " +
      (base - amp * 2) +
      " " +
      q2 +
      " " +
      (base - amp) +
      " Q " +
      q3 +
      " " +
      base +
      " 100 " +
      (base - amp) +
      " L 100 " +
      svgHeight +
      " L 0 " +
      svgHeight +
      " Z"
    )
  }

  const animDuration = Math.max(4, 12 / speed)

  return (
    <div
      className={"relative overflow-hidden bg-[#09090b]" + (className ? " " + className : "")}
    >
      <style>{
        "@keyframes wave-move-" +
        uid +
        " { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }"
      }</style>

      <div
        className="pointer-events-none absolute bottom-0 left-0 w-full"
        style={{ height: svgHeight }}
        aria-hidden="true"
      >
        {Array.from({ length: waveCount }, (_, i) => {
          const waveAmp = amplitude * (1 - i * 0.2)
          const waveColor = colors[i % colors.length]
          const waveDuration = animDuration + i * 2
          const waveDelay = -(i * (animDuration / waveCount))
          const waveOpacity = 0.8 - i * 0.15

          return (
            <svg
              key={i}
              viewBox={"0 0 100 " + svgHeight}
              preserveAspectRatio="none"
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                width: "200%",
                height: "100%",
                opacity: waveOpacity,
                animation: reduce
                  ? "none"
                  : "wave-move-" + uid + " " + waveDuration + "s linear " + waveDelay + "s infinite",
              }}
            >
              <path d={buildPath(waveAmp)} fill={waveColor} />
            </svg>
          )
        })}
      </div>

      {children !== undefined && (
        <div className="relative z-10">{children}</div>
      )}
    </div>
  )
}

export default WaveBackground
