import type { ComponentMeta } from "@/types/component"

const AURORA_CODE = `"use client"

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

export default AuroraBackground`

const NOISE_MESH_CODE = `"use client"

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
              <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
              <feBlend in="SourceGraphic" in2="grayNoise" mode="overlay" />
            </filter>
          </defs>
          <rect width="100%" height="100%" filter={"url(#" + filterId + ")"} />
        </svg>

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

export default NoiseMesh`

const GRID_PATTERN_CODE = `"use client"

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
            <circle cx={gridSize / 2} cy={gridSize / 2} r={dotSize} fill={color} />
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
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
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

export default GridPattern`

const BEAMS_BACKGROUND_CODE = `"use client"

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

export default BeamsBackground`

const PARTICLE_FIELD_CODE = `"use client"

/**
 * ParticleField
 * Canvas-based animated particle field with optional connection lines.
 *
 * @prop className             - Additional CSS classes for the root element
 * @prop children              - Content rendered above the canvas
 * @prop particleCount         - Number of particles (default: 50)
 * @prop color                 - Particle and line color (default: "#ffffff")
 * @prop speed                 - Particle movement speed multiplier (default: 1)
 * @prop connected             - Draw lines between close particles (default: true)
 * @prop maxConnectionDistance - Max pixel distance to draw connection lines (default: 100)
 */

import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface ParticleFieldProps {
  className?: string
  children?: ReactNode
  particleCount?: number
  color?: string
  speed?: number
  connected?: boolean
  maxConnectionDistance?: number
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  opacity: number
  radius: number
}

function hexToRgb(hex: string): string {
  if (hex.startsWith("rgba") || hex.startsWith("rgb")) return hex
  const clean = hex.replace("#", "")
  const r = parseInt(clean.substring(0, 2), 16)
  const g = parseInt(clean.substring(2, 4), 16)
  const b = parseInt(clean.substring(4, 6), 16)
  return r + "," + g + "," + b
}

export function ParticleField({
  className = "",
  children,
  particleCount = 50,
  color = "#ffffff",
  speed = 1,
  connected = true,
  maxConnectionDistance = 100,
}: ParticleFieldProps) {
  const reduce = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rgb = hexToRgb(color)

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * speed * 0.5,
      vy: (Math.random() - 0.5) * speed * 0.5,
      opacity: 0.2 + Math.random() * 0.6,
      radius: 1 + Math.random() * 1.5,
    }))

    const drawStatic = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(" + rgb + "," + p.opacity + ")"
        ctx.fill()
      }
      if (connected) {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x
            const dy = particles[i].y - particles[j].y
            const dist = Math.sqrt(dx * dx + dy * dy)
            if (dist < maxConnectionDistance) {
              const alpha = (1 - dist / maxConnectionDistance) * 0.15
              ctx.beginPath()
              ctx.moveTo(particles[i].x, particles[i].y)
              ctx.lineTo(particles[j].x, particles[j].y)
              ctx.strokeStyle = "rgba(" + rgb + "," + alpha + ")"
              ctx.lineWidth = 1
              ctx.stroke()
            }
          }
        }
      }
    }

    if (reduce) {
      drawStatic()
      window.removeEventListener("resize", resize)
      return
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(" + rgb + "," + p.opacity + ")"
        ctx.fill()
      }

      if (connected) {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x
            const dy = particles[i].y - particles[j].y
            const dist = Math.sqrt(dx * dx + dy * dy)
            if (dist < maxConnectionDistance) {
              const alpha = (1 - dist / maxConnectionDistance) * 0.15
              ctx.beginPath()
              ctx.moveTo(particles[i].x, particles[i].y)
              ctx.lineTo(particles[j].x, particles[j].y)
              ctx.strokeStyle = "rgba(" + rgb + "," + alpha + ")"
              ctx.lineWidth = 1
              ctx.stroke()
            }
          }
        }
      }

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener("resize", resize)
    }
  }, [reduce, particleCount, color, speed, connected, maxConnectionDistance])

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

export default ParticleField`

const WAVE_BACKGROUND_CODE = `"use client"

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

export default WaveBackground`

const DOT_GRID_CODE = `"use client"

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

export default DotGrid`

const GRADIENT_MESH_CODE = `"use client"

/**
 * GradientMesh
 * Smooth, continuously morphing multi-color gradient background.
 * Uses animated background-position on a multi-stop gradient for a clean mesh effect.
 *
 * @prop className  - Additional CSS classes for the root element
 * @prop children   - Content rendered above the gradient
 * @prop colors     - Array of gradient stop colors (default: 4 vivid colors)
 * @prop speed      - Animation cycle duration in seconds (default: 8)
 * @prop blur       - Internal blur amount in pixels (default: 80)
 */

import { useId } from "react"
import { useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface GradientMeshProps {
  className?: string
  children?: ReactNode
  colors?: string[]
  speed?: number
  blur?: number
}

const DEFAULT_COLORS = ["#6d28d9", "#0369a1", "#be185d", "#0d9488"]

export function GradientMesh({
  className = "",
  children,
  colors = DEFAULT_COLORS,
  speed = 8,
  blur = 80,
}: GradientMeshProps) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, "")
  const animId = "gradient-mesh-" + uid

  const gradientStops = colors.join(", ")
  const keyframesCSS =
    "@keyframes " +
    animId +
    " { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }"

  return (
    <div
      className={"relative overflow-hidden bg-[#09090b]" + (className ? " " + className : "")}
    >
      {!reduce && <style>{keyframesCSS}</style>}

      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: "linear-gradient(135deg, " + gradientStops + ")",
          backgroundSize: reduce ? "100% 100%" : "400% 400%",
          animation: reduce ? "none" : animId + " " + speed + "s ease infinite",
          filter: "blur(" + blur + "px)",
          transform: "scale(1.1)",
          opacity: 0.85,
        }}
      />

      {children !== undefined && (
        <div className="relative z-10">{children}</div>
      )}
    </div>
  )
}

export default GradientMesh`

export const backgroundsRegistry: ComponentMeta[] = [
  {
    slug: "aurora-background",
    name: "Aurora Background",
    category: "backgrounds",
    description:
      "Animated aurora borealis effect using layered, blurred gradient blobs. Works as a full-page background or a section wrapper.",
    tags: ["background", "animation", "gradient", "aurora", "framer-motion"],
    props: [
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "children",
        type: "ReactNode",
        required: false,
        description: "Content rendered above the aurora layer",
      },
      {
        name: "intensity",
        type: "number",
        default: "0.5",
        required: false,
        description: "Blob opacity multiplier. Range: 0 to 1",
      },
      {
        name: "colors",
        type: "string[]",
        default: '["#38bdf8", "#22d3ee", "#34d399", "#818cf8"]',
        required: false,
        description: "Array of aurora blob fill colors",
      },
      {
        name: "speed",
        type: "number",
        default: "1",
        required: false,
        description: "Animation speed multiplier. Range: 0.5 to 2",
      },
    ],
    code: AURORA_CODE,
  },
  {
    slug: "noise-mesh",
    name: "Noise Mesh",
    category: "backgrounds",
    description:
      "Animated gradient mesh overlaid with procedural SVG grain. The mesh blobs drift slowly; the grain adds physical depth and texture.",
    tags: ["background", "noise", "texture", "mesh", "animation", "framer-motion"],
    props: [
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "children",
        type: "ReactNode",
        required: false,
        description: "Content rendered above the noise mesh",
      },
      {
        name: "noiseOpacity",
        type: "number",
        default: "0.12",
        required: false,
        description: "Grain overlay opacity. Range: 0 to 1",
      },
      {
        name: "colors",
        type: "string[]",
        default: '["#be185d", "#6d28d9", "#0369a1", "#0d9488"]',
        required: false,
        description: "Mesh blob fill colors",
      },
      {
        name: "speed",
        type: "number",
        default: "1",
        required: false,
        description: "Animation speed multiplier. Range: 0.5 to 2",
      },
    ],
    code: NOISE_MESH_CODE,
  },
  {
    slug: "grid-pattern",
    name: "Grid Pattern",
    category: "backgrounds",
    description:
      "SVG dot-grid background with radial gradient fade. Adapts to any surface color and supports an optional pulse animation.",
    tags: ["background", "grid", "pattern", "svg", "dots"],
    props: [
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "children",
        type: "ReactNode",
        required: false,
        description: "Content rendered above the grid",
      },
      {
        name: "gridSize",
        type: "number",
        default: "24",
        required: false,
        description: "Spacing between dots in pixels",
      },
      {
        name: "dotSize",
        type: "number",
        default: "1",
        required: false,
        description: "Dot radius in pixels",
      },
      {
        name: "color",
        type: "string",
        default: '"#ffffff"',
        required: false,
        description: "Dot fill color",
      },
      {
        name: "opacity",
        type: "number",
        default: "0.25",
        required: false,
        description: "Overall pattern opacity. Range: 0 to 1",
      },
      {
        name: "fade",
        type: "boolean",
        default: "true",
        required: false,
        description: "Apply radial gradient mask so edges fade to transparent",
      },
      {
        name: "animated",
        type: "boolean",
        default: "false",
        required: false,
        description: "Subtle pulse animation on the dots (respects prefers-reduced-motion)",
      },
    ],
    code: GRID_PATTERN_CODE,
  },
  {
    slug: "beams-background",
    name: "Beams Background",
    category: "backgrounds",
    description:
      "Animated diagonal light beams sweeping continuously across a dark background. Beam count, color, angle, and speed are all configurable.",
    tags: ["background", "beams", "animation", "framer-motion", "diagonal"],
    props: [
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "children",
        type: "ReactNode",
        required: false,
        description: "Content rendered above the beams layer",
      },
      {
        name: "beamCount",
        type: "number",
        default: "6",
        required: false,
        description: "Number of beams to render",
      },
      {
        name: "color",
        type: "string",
        default: '"rgba(255,255,255,0.04)"',
        required: false,
        description: "Beam gradient color",
      },
      {
        name: "speed",
        type: "number",
        default: "8",
        required: false,
        description: "Animation duration in seconds for one full sweep",
      },
      {
        name: "angle",
        type: "number",
        default: "35",
        required: false,
        description: "Rotation angle of each beam in degrees",
      },
    ],
    code: BEAMS_BACKGROUND_CODE,
  },
  {
    slug: "particle-field",
    name: "Particle Field",
    category: "backgrounds",
    description:
      "Canvas-based animated particle field with drifting dots and optional connection lines between nearby particles. Fully GPU-friendly.",
    tags: ["background", "particles", "canvas", "animation", "connected"],
    props: [
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "children",
        type: "ReactNode",
        required: false,
        description: "Content rendered above the canvas",
      },
      {
        name: "particleCount",
        type: "number",
        default: "50",
        required: false,
        description: "Number of particles to render",
      },
      {
        name: "color",
        type: "string",
        default: '"#ffffff"',
        required: false,
        description: "Color for particles and connection lines",
      },
      {
        name: "speed",
        type: "number",
        default: "1",
        required: false,
        description: "Particle movement speed multiplier",
      },
      {
        name: "connected",
        type: "boolean",
        default: "true",
        required: false,
        description: "Draw lines between particles within maxConnectionDistance",
      },
      {
        name: "maxConnectionDistance",
        type: "number",
        default: "100",
        required: false,
        description: "Maximum pixel distance to draw a connection line between two particles",
      },
    ],
    code: PARTICLE_FIELD_CODE,
  },
  {
    slug: "wave-background",
    name: "Wave Background",
    category: "backgrounds",
    description:
      "SVG-based animated sinusoidal wave layers rendered at the bottom of a dark section. Wave count, amplitude, colors, and speed are configurable.",
    tags: ["background", "wave", "svg", "animation", "sinusoidal"],
    props: [
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "children",
        type: "ReactNode",
        required: false,
        description: "Content rendered above the wave layers",
      },
      {
        name: "waveCount",
        type: "number",
        default: "3",
        required: false,
        description: "Number of wave layers to stack",
      },
      {
        name: "colors",
        type: "string[]",
        default: '["#27272a", "#3f3f46", "#52525b"]',
        required: false,
        description: "Fill colors for each wave layer",
      },
      {
        name: "speed",
        type: "number",
        default: "1",
        required: false,
        description: "Wave animation speed multiplier",
      },
      {
        name: "amplitude",
        type: "number",
        default: "30",
        required: false,
        description: "Wave peak height in pixels",
      },
    ],
    code: WAVE_BACKGROUND_CODE,
  },
  {
    slug: "dot-grid",
    name: "Dot Grid",
    category: "backgrounds",
    description:
      "Canvas-based dot grid with an animated ripple pulse wave that emanates from the center. Dots transition between base and pulse colors in a sinusoidal pattern.",
    tags: ["background", "dots", "grid", "canvas", "pulse", "animation"],
    props: [
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "children",
        type: "ReactNode",
        required: false,
        description: "Content rendered above the dot grid",
      },
      {
        name: "dotSpacing",
        type: "number",
        default: "28",
        required: false,
        description: "Distance between dot centers in pixels",
      },
      {
        name: "dotSize",
        type: "number",
        default: "2",
        required: false,
        description: "Dot radius in pixels",
      },
      {
        name: "color",
        type: "string",
        default: '"#3f3f46"',
        required: false,
        description: "Base dot color (hex)",
      },
      {
        name: "pulseColor",
        type: "string",
        default: '"#ffffff"',
        required: false,
        description: "Pulsing highlight dot color (hex)",
      },
      {
        name: "pulseSpeed",
        type: "number",
        default: "3",
        required: false,
        description: "Pulse wave speed multiplier",
      },
      {
        name: "animate",
        type: "boolean",
        default: "true",
        required: false,
        description: "Whether to animate the pulse wave (respects prefers-reduced-motion)",
      },
    ],
    code: DOT_GRID_CODE,
  },
  {
    slug: "gradient-mesh",
    name: "Gradient Mesh",
    category: "backgrounds",
    description:
      "Smoothly morphing multi-color gradient background using animated background-position. Creates a clean, flowing color mesh distinct from blob-based aurora effects.",
    tags: ["background", "gradient", "mesh", "animation", "color", "morphing"],
    props: [
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "children",
        type: "ReactNode",
        required: false,
        description: "Content rendered above the gradient",
      },
      {
        name: "colors",
        type: "string[]",
        default: '["#6d28d9", "#0369a1", "#be185d", "#0d9488"]',
        required: false,
        description: "Array of color stops for the gradient mesh",
      },
      {
        name: "speed",
        type: "number",
        default: "8",
        required: false,
        description: "Animation cycle duration in seconds",
      },
      {
        name: "blur",
        type: "number",
        default: "80",
        required: false,
        description: "Blur amount applied to the gradient layer in pixels",
      },
    ],
    code: GRADIENT_MESH_CODE,
  },
]
