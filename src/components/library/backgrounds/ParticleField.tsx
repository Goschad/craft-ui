"use client"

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

export default ParticleField
