"use client"

/**
 * GlitchButton
 * A button that shows a chromatic aberration glitch effect on hover.
 *
 * @prop children      - Button content
 * @prop className     - Additional CSS classes
 * @prop intensity     - Glitch offset in pixels (default: 4)
 * @prop glitchColor1  - First glitch layer color (default: "#ff0055")
 * @prop glitchColor2  - Second glitch layer color (default: "#00ffcc")
 */

import type { ReactNode } from "react"
import { useState } from "react"
import { useReducedMotion } from "framer-motion"

export interface GlitchButtonProps {
  children: ReactNode
  className?: string
  intensity?: number
  glitchColor1?: string
  glitchColor2?: string
}

const GLITCH_KEYFRAMES = `
@keyframes glitch-1 {
  0%   { transform: translate(0, 0); clip-path: inset(20% 0 60% 0); }
  20%  { transform: translate(-2px, 1px); clip-path: inset(50% 0 30% 0); }
  40%  { transform: translate(2px, -1px); clip-path: inset(70% 0 10% 0); }
  60%  { transform: translate(-1px, 2px); clip-path: inset(10% 0 80% 0); }
  80%  { transform: translate(1px, -2px); clip-path: inset(40% 0 45% 0); }
  100% { transform: translate(0, 0); clip-path: inset(20% 0 60% 0); }
}
@keyframes glitch-2 {
  0%   { transform: translate(0, 0); clip-path: inset(60% 0 20% 0); }
  20%  { transform: translate(2px, -1px); clip-path: inset(30% 0 55% 0); }
  40%  { transform: translate(-2px, 2px); clip-path: inset(10% 0 75% 0); }
  60%  { transform: translate(1px, -2px); clip-path: inset(80% 0 5% 0); }
  80%  { transform: translate(-1px, 1px); clip-path: inset(45% 0 40% 0); }
  100% { transform: translate(0, 0); clip-path: inset(60% 0 20% 0); }
}
`

export function GlitchButton({
  children,
  className = "",
  intensity = 4,
  glitchColor1 = "#ff0055",
  glitchColor2 = "#00ffcc",
}: GlitchButtonProps) {
  const reduce = useReducedMotion()
  const [hovered, setHovered] = useState(false)

  const baseStyle: React.CSSProperties = {
    position: "relative",
    display: "inline-block",
  }

  if (reduce) {
    return (
      <button className={className} style={baseStyle}>
        {children}
      </button>
    )
  }

  const layerBase: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    pointerEvents: "none",
  }

  const layer1Style: React.CSSProperties = {
    ...layerBase,
    color: glitchColor1,
    transform: "translate(" + intensity + "px, 0)",
    animation: hovered ? "glitch-1 0.4s steps(1) infinite" : "none",
    clipPath: "inset(20% 0 60% 0)",
  }

  const layer2Style: React.CSSProperties = {
    ...layerBase,
    color: glitchColor2,
    transform: "translate(-" + intensity + "px, 0)",
    animation: hovered ? "glitch-2 0.4s steps(1) infinite" : "none",
    clipPath: "inset(60% 0 20% 0)",
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: GLITCH_KEYFRAMES }} />
      <button
        className={className}
        style={baseStyle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
        <span style={layer1Style} aria-hidden="true">{children}</span>
        <span style={layer2Style} aria-hidden="true">{children}</span>
      </button>
    </>
  )
}

export default GlitchButton
