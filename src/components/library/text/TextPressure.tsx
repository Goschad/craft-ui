"use client"

/**
 * TextPressure
 * Variable-font text where characters nearest the cursor expand in weight,
 * width, and slant — creating a tactile pressure effect.
 *
 * Automatically loads Roboto Flex (variable font with wght, wdth, slnt axes)
 * from Google Fonts. Pass a custom fontUrl to use a different variable font.
 *
 * @prop text         - The string to display
 * @prop className    - CSS classes for the container element
 * @prop fontFamily   - CSS font-family value (default: "Roboto Flex, sans-serif")
 * @prop fontUrl      - URL of the variable font stylesheet to inject
 * @prop minWeight    - wght axis value when cursor is far (default: 100)
 * @prop maxWeight    - wght axis value when cursor is close (default: 900)
 * @prop minWidth     - wdth axis value when far (default: 75)
 * @prop maxWidth     - wdth axis value when close (default: 125)
 * @prop maxSlant     - slnt axis magnitude when close (default: -10)
 * @prop maxDistance  - Influence radius in px (default: 200)
 * @prop fontSize     - CSS font-size value (default: "clamp(2rem, 6vw, 5rem)")
 * @prop color        - Text color (default: "#ffffff")
 * @prop flex         - Lay out characters in a flex row (default: true)
 */

import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"

export interface TextPressureProps {
  text: string
  className?: string
  fontFamily?: string
  fontUrl?: string
  minWeight?: number
  maxWeight?: number
  minWidth?: number
  maxWidth?: number
  maxSlant?: number
  maxDistance?: number
  fontSize?: string
  color?: string
  flex?: boolean
}

const DEFAULT_FONT_URL =
  "https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,slnt,wdth,wght@8..144,-10..0,25..151,100..900&display=swap"

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t))
  return c * c * (3 - 2 * c)
}

export function TextPressure({
  text,
  className = "",
  fontFamily = "Roboto Flex, sans-serif",
  fontUrl = DEFAULT_FONT_URL,
  minWeight = 100,
  maxWeight = 900,
  minWidth = 75,
  maxWidth = 125,
  maxSlant = -10,
  maxDistance = 200,
  fontSize = "clamp(2rem, 6vw, 5rem)",
  color = "#ffffff",
  flex = true,
}: TextPressureProps) {
  const reduce = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const mousePos = useRef({ x: -9999, y: -9999 })
  const rafId = useRef<number>(0)

  // Inject variable font stylesheet once per URL
  useEffect(() => {
    if (!fontUrl) return
    const id = "tp-font-" + btoa(fontUrl).slice(0, 12)
    if (document.getElementById(id)) return
    const link = document.createElement("link")
    link.id = id
    link.rel = "stylesheet"
    link.href = fontUrl
    document.head.appendChild(link)
  }, [fontUrl])

  // Global mouse tracking + RAF loop that writes fontVariationSettings directly
  useEffect(() => {
    if (reduce) return

    const onMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
    }
    const onLeave = () => {
      mousePos.current = { x: -9999, y: -9999 }
    }

    window.addEventListener("mousemove", onMove)
    document.documentElement.addEventListener("mouseleave", onLeave)

    const loop = () => {
      const container = containerRef.current
      if (container) {
        const spans = container.querySelectorAll<HTMLSpanElement>("[data-char]")
        spans.forEach((span) => {
          const rect = span.getBoundingClientRect()
          const cx = rect.left + rect.width / 2
          const cy = rect.top + rect.height / 2
          const dx = mousePos.current.x - cx
          const dy = mousePos.current.y - cy
          const dist = Math.sqrt(dx * dx + dy * dy)
          const t = smoothstep(1 - dist / maxDistance)

          const weight = lerp(minWeight, maxWeight, t)
          const width = lerp(minWidth, maxWidth, t)
          const slant = lerp(0, maxSlant, t)

          span.style.fontVariationSettings =
            '"wght" ' + weight.toFixed(0) +
            ', "wdth" ' + width.toFixed(1) +
            ', "slnt" ' + slant.toFixed(1)
        })
      }
      rafId.current = requestAnimationFrame(loop)
    }

    rafId.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener("mousemove", onMove)
      document.documentElement.removeEventListener("mouseleave", onLeave)
      cancelAnimationFrame(rafId.current)
    }
  }, [reduce, maxDistance, minWeight, maxWeight, minWidth, maxWidth, maxSlant])

  const chars = text.split("")

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        fontFamily,
        fontSize,
        color,
        display: flex ? "flex" : "block",
        flexWrap: flex ? "wrap" : undefined,
        justifyContent: flex ? "center" : undefined,
        lineHeight: 1,
        userSelect: "none",
      }}
      aria-label={text}
      role="text"
    >
      {chars.map((char, i) => (
        <span
          key={i}
          data-char
          aria-hidden="true"
          style={{
            display: "inline-block",
            fontVariationSettings:
              '"wght" ' + minWeight +
              ', "wdth" ' + minWidth +
              ', "slnt" 0',
          }}
        >
          {char === " " ? " " : char}
        </span>
      ))}
    </div>
  )
}

export default TextPressure
