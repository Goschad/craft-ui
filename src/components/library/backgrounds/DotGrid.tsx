"use client"

/**
 * DotGrid
 * Canvas-based dot grid with an animated ripple pulse wave emanating from the center.
 *
 * @prop className   - Additional CSS classes for the root element
 * @prop children    - Content rendered above the dot grid
 * @prop dotSpacing  - Distance between dot centers in pixels (default: 28)
 * @prop dotSize     - Dot radius in pixels (default: 2)
 * @prop color       - Base dot color as hex (default: "#3f3f46")
 * @prop pulseColor  - Pulsing dot highlight color as hex (default: "#ffffff")
 * @prop pulseSpeed  - Pulse wave speed multiplier (default: 3)
 * @prop animate     - Whether to animate the pulse (default: true)
 */

import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface DotGridProps {
  className?: string
  children?: ReactNode
  dotSpacing?: number
  dotSize?: number
  color?: string
  pulseColor?: string
  pulseSpeed?: number
  animate?: boolean
}

function hexToRgbArr(hex: string): [number, number, number] {
  const clean = hex.replace("#", "")
  return [
    parseInt(clean.substring(0, 2), 16),
    parseInt(clean.substring(2, 4), 16),
    parseInt(clean.substring(4, 6), 16),
  ]
}

function lerpColor(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): string {
  const r = Math.round(a[0] + (b[0] - a[0]) * t)
  const g = Math.round(a[1] + (b[1] - a[1]) * t)
  const bl = Math.round(a[2] + (b[2] - a[2]) * t)
  return "rgb(" + r + "," + g + "," + bl + ")"
}

export function DotGrid({
  className = "",
  children,
  dotSpacing = 28,
  dotSize = 2,
  color = "#3f3f46",
  pulseColor = "#ffffff",
  pulseSpeed = 3,
  animate = true,
}: DotGridProps) {
  const reduce = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const startRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const baseRgb = hexToRgbArr(color)
    const pulseRgb = hexToRgbArr(pulseColor)

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const shouldAnimate = animate && !reduce

    const draw = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp
      const t = (timestamp - startRef.current) / 1000

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const cols = Math.ceil(canvas.width / dotSpacing) + 1
      const rows = Math.ceil(canvas.height / dotSpacing) + 1
      const cx = canvas.width / 2
      const cy = canvas.height / 2
      const maxDist = Math.sqrt(cx * cx + cy * cy)

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * dotSpacing
          const y = row * dotSpacing
          const dx = x - cx
          const dy = y - cy
          const dist = Math.sqrt(dx * dx + dy * dy)
          const normDist = dist / maxDist

          let dotOpacity = 0.3
          let fillColor = lerpColor(baseRgb, baseRgb, 0)

          if (shouldAnimate) {
            const pulse = 0.5 + 0.5 * Math.sin(t * pulseSpeed - normDist * 6)
            dotOpacity = 0.3 + 0.7 * pulse
            fillColor = lerpColor(baseRgb, pulseRgb, pulse * 0.4)
          } else {
            fillColor = "rgb(" + baseRgb[0] + "," + baseRgb[1] + "," + baseRgb[2] + ")"
          }

          ctx.globalAlpha = dotOpacity
          ctx.beginPath()
          ctx.arc(x, y, dotSize, 0, Math.PI * 2)
          ctx.fillStyle = fillColor
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1

      if (shouldAnimate) {
        rafRef.current = requestAnimationFrame(draw)
      }
    }

    if (shouldAnimate) {
      rafRef.current = requestAnimationFrame(draw)
    } else {
      draw(0)
    }

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener("resize", resize)
    }
  }, [reduce, animate, dotSpacing, dotSize, color, pulseColor, pulseSpeed])

  return (
    <div
      className={"relative overflow-hidden bg-[#09090b]" + (className ? " " + className : "")}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />
      {children !== undefined && (
        <div className="relative z-10">{children}</div>
      )}
    </div>
  )
}

export default DotGrid
