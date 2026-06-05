import type { ComponentMeta } from "@/types/component"

const MAGNETIC_BUTTON_CODE = `"use client"

/**
 * MagneticButton
 * A button that follows the cursor with a spring-based magnetic pull effect.
 *
 * @prop children         - Button content
 * @prop className        - Additional CSS classes
 * @prop strength         - Magnetic pull strength multiplier (default: 0.3)
 * @prop springStiffness  - Spring stiffness (default: 200)
 * @prop springDamping    - Spring damping (default: 20)
 */

import type { ReactNode } from "react"
import { useRef } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion"

export interface MagneticButtonProps {
  children: ReactNode
  className?: string
  strength?: number
  springStiffness?: number
  springDamping?: number
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.3,
  springStiffness = 200,
  springDamping = 20,
}: MagneticButtonProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLButtonElement>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const x = useSpring(rawX, { stiffness: springStiffness, damping: springDamping })
  const y = useSpring(rawY, { stiffness: springStiffness, damping: springDamping })

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    rawX.set((e.clientX - cx) * strength)
    rawY.set((e.clientY - cy) * strength)
  }

  function handleMouseLeave() {
    rawX.set(0)
    rawY.set(0)
  }

  if (reduce) {
    return (
      <button className={className}>
        {children}
      </button>
    )
  }

  return (
    <motion.button
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {children}
    </motion.button>
  )
}

export default MagneticButton`

const LIQUID_BUTTON_CODE = `"use client"

/**
 * LiquidButton
 * A button with a liquid fill animation that rises from the bottom on hover.
 *
 * @prop children     - Button content
 * @prop className    - Additional CSS classes
 * @prop fillColor    - Color of the liquid fill (default: "#ffffff")
 * @prop textColor    - Text color when hovered over the fill (default: "#000000")
 * @prop borderColor  - Border color (default: "#ffffff")
 */

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface LiquidButtonProps {
  children: ReactNode
  className?: string
  fillColor?: string
  textColor?: string
  borderColor?: string
}

export function LiquidButton({
  children,
  className = "",
  fillColor = "#ffffff",
  textColor = "#000000",
  borderColor = "#ffffff",
}: LiquidButtonProps) {
  const reduce = useReducedMotion()

  if (reduce) {
    return (
      <motion.button
        whileTap={{ scale: 0.97 }}
        className={className}
        style={{
          position: "relative",
          overflow: "hidden",
          border: "1px solid " + borderColor,
        }}
      >
        {children}
      </motion.button>
    )
  }

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={className}
      style={{
        position: "relative",
        overflow: "hidden",
        border: "1px solid " + borderColor,
      }}
      initial="rest"
      whileHover="hover"
    >
      <motion.span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: fillColor,
          transformOrigin: "bottom center",
          zIndex: 0,
        }}
        variants={{
          rest: { scaleY: 0 },
          hover: { scaleY: 1 },
        }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
      />
      <motion.span
        style={{ position: "relative", zIndex: 10 }}
        variants={{
          rest: { color: "inherit" },
          hover: { color: textColor },
        }}
        transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
      >
        {children}
      </motion.span>
    </motion.button>
  )
}

export default LiquidButton`

const SPOTLIGHT_BUTTON_CODE = `"use client"

/**
 * SpotlightButton
 * A button with a radial gradient spotlight that follows the cursor.
 *
 * @prop children        - Button content
 * @prop className       - Additional CSS classes
 * @prop spotlightSize   - Spotlight radius in pixels (default: 120)
 * @prop spotlightColor  - Spotlight color (default: "rgba(255,255,255,0.15)")
 */

import type { ReactNode } from "react"
import { useRef } from "react"
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion"

export interface SpotlightButtonProps {
  children: ReactNode
  className?: string
  spotlightSize?: number
  spotlightColor?: string
}

export function SpotlightButton({
  children,
  className = "",
  spotlightSize = 120,
  spotlightColor = "rgba(255,255,255,0.15)",
}: SpotlightButtonProps) {
  const reduce = useReducedMotion()
  const btnRef = useRef<HTMLButtonElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const background = useMotionTemplate\`radial-gradient(\${spotlightSize}px at \${mouseX}px \${mouseY}px, \${spotlightColor}, transparent 80%)\`

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
    if (!btnRef.current) return
    const rect = btnRef.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  if (reduce) {
    return (
      <button className={className}>
        {children}
      </button>
    )
  }

  return (
    <motion.button
      ref={btnRef}
      style={{ background }}
      onMouseMove={handleMouseMove}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {children}
    </motion.button>
  )
}

export default SpotlightButton`

const GLITCH_BUTTON_CODE = `"use client"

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

const GLITCH_KEYFRAMES = \`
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
\`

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

export default GlitchButton`

const RIPPLE_BUTTON_CODE = `"use client"

/**
 * RippleButton
 * A button that spawns expanding ripple animations from the click position.
 *
 * @prop children        - Button content
 * @prop className       - Additional CSS classes
 * @prop rippleColor     - Color of the ripple (default: "rgba(255,255,255,0.3)")
 * @prop rippleDuration  - Ripple animation duration in ms (default: 600)
 */

import type { ReactNode } from "react"
import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface RippleButtonProps {
  children: ReactNode
  className?: string
  rippleColor?: string
  rippleDuration?: number
}

interface Ripple {
  id: number
  x: number
  y: number
  size: number
}

let rippleId = 0

export function RippleButton({
  children,
  className = "",
  rippleColor = "rgba(255,255,255,0.3)",
  rippleDuration = 600,
}: RippleButtonProps) {
  const reduce = useReducedMotion()
  const [ripples, setRipples] = useState<Ripple[]>([])

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    if (reduce) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const size = Math.max(rect.width, rect.height) * 2
    const id = ++rippleId
    setRipples((prev) => [...prev, { id, x, y, size }])
  }

  function removeRipple(id: number) {
    setRipples((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <motion.button
      className={className}
      style={{ position: "relative", overflow: "hidden" }}
      whileTap={{ scale: 0.97 }}
      onClick={handleClick}
    >
      {children}
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          style={{
            position: "absolute",
            left: ripple.x - ripple.size / 2,
            top: ripple.y - ripple.size / 2,
            width: ripple.size,
            height: ripple.size,
            borderRadius: "50%",
            background: rippleColor,
            pointerEvents: "none",
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: rippleDuration / 1000, ease: "linear" }}
          onAnimationComplete={() => removeRipple(ripple.id)}
        />
      ))}
    </motion.button>
  )
}

export default RippleButton`

export const buttonsRegistry: ComponentMeta[] = [
  {
    slug: "magnetic-button",
    name: "Magnetic Button",
    category: "buttons",
    description:
      "A button that magnetically follows the cursor with a spring physics animation, snapping back smoothly when the cursor leaves.",
    tags: ["button", "magnetic", "spring", "mouse", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Button content",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
      {
        name: "strength",
        type: "number",
        default: "0.3",
        required: false,
        description: "Magnetic pull strength multiplier. Higher values = more movement",
      },
      {
        name: "springStiffness",
        type: "number",
        default: "200",
        required: false,
        description: "Spring stiffness for the return animation",
      },
      {
        name: "springDamping",
        type: "number",
        default: "20",
        required: false,
        description: "Spring damping for the return animation",
      },
    ],
    code: MAGNETIC_BUTTON_CODE,
  },
  {
    slug: "liquid-button",
    name: "Liquid Button",
    category: "buttons",
    description:
      "A button with a liquid fill that rises from the bottom on hover, with a smooth color transition for the label text.",
    tags: ["button", "hover", "fill", "animation", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Button content",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
      {
        name: "fillColor",
        type: "string",
        default: '"#ffffff"',
        required: false,
        description: "Background color of the liquid fill",
      },
      {
        name: "textColor",
        type: "string",
        default: '"#000000"',
        required: false,
        description: "Text color when hovered (over the fill)",
      },
      {
        name: "borderColor",
        type: "string",
        default: '"#ffffff"',
        required: false,
        description: "Border color of the button",
      },
    ],
    code: LIQUID_BUTTON_CODE,
  },
  {
    slug: "spotlight-button",
    name: "Spotlight Button",
    category: "buttons",
    description:
      "A button with a radial gradient spotlight that tracks the cursor position, creating a lighting effect on the surface.",
    tags: ["button", "spotlight", "mouse", "gradient", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Button content",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
      {
        name: "spotlightSize",
        type: "number",
        default: "120",
        required: false,
        description: "Radius of the spotlight in pixels",
      },
      {
        name: "spotlightColor",
        type: "string",
        default: '"rgba(255,255,255,0.15)"',
        required: false,
        description: "Color of the spotlight gradient center",
      },
    ],
    code: SPOTLIGHT_BUTTON_CODE,
  },
  {
    slug: "glitch-button",
    name: "Glitch Button",
    category: "buttons",
    description:
      "A button with a chromatic aberration glitch effect on hover, using offset color layers and CSS clip-path animations.",
    tags: ["button", "glitch", "hover", "css", "animation"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Button content",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
      {
        name: "intensity",
        type: "number",
        default: "4",
        required: false,
        description: "Pixel offset for the glitch layers",
      },
      {
        name: "glitchColor1",
        type: "string",
        default: '"#ff0055"',
        required: false,
        description: "Color of the first glitch layer (red channel)",
      },
      {
        name: "glitchColor2",
        type: "string",
        default: '"#00ffcc"',
        required: false,
        description: "Color of the second glitch layer (cyan channel)",
      },
    ],
    code: GLITCH_BUTTON_CODE,
  },
  {
    slug: "ripple-button",
    name: "Ripple Button",
    category: "buttons",
    description:
      "A button that spawns expanding ripple animations from the exact click position, fading out as they grow.",
    tags: ["button", "ripple", "click", "animation", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Button content",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
      {
        name: "rippleColor",
        type: "string",
        default: '"rgba(255,255,255,0.3)"',
        required: false,
        description: "Color of the ripple effect",
      },
      {
        name: "rippleDuration",
        type: "number",
        default: "600",
        required: false,
        description: "Duration of the ripple animation in milliseconds",
      },
    ],
    code: RIPPLE_BUTTON_CODE,
  },
  {
    slug: "creepy-button",
    name: "Creepy Button",
    category: "buttons",
    description:
      "A button with googly eyes that track the cursor and blink. The face rotates on hover revealing the eyes underneath. Override --cb-primary5 and --cb-primary6 on a parent element for color variants.",
    tags: ["button", "interactive", "cursor", "animation", "playful"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: false,
        description: "Button label text",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root button element",
      },
      {
        name: "onClick",
        type: "(e: React.MouseEvent<HTMLButtonElement>) => void",
        required: false,
        description: "Click handler",
      },
    ],
    code: `"use client"

import React, { useRef, useState } from "react"

export interface CreepyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode
}

const CREEPY_CSS =
  ":root{--cb-hue:223deg;--cb-gray1:hsl(var(--cb-hue) 10% 95%);--cb-primary5:hsl(var(--cb-hue) 90% 55%);--cb-primary6:hsl(var(--cb-hue) 90% 45%)}" +
  ".creepy-btn{background:#000;border-radius:1.25em;color:var(--cb-gray1);cursor:pointer;min-width:9em;padding:0;border:0;outline:0.1875em solid transparent;font-family:inherit;font-size:1.5rem;position:relative;display:inline-block;transition:outline 0.1s}" +
  ".creepy-btn__cover{background:var(--cb-primary5);box-shadow:0 0 0 0.125em #000 inset;padding:0.5em 1em;border-radius:inherit;display:block;position:relative;z-index:1;transform-origin:1.25em 50%;transition:background var(--cb-trans-dur,0.3s),transform 0.3s cubic-bezier(0.65,0,0.35,1)}" +
  ".creepy-btn__eyes{position:absolute;display:flex;align-items:center;gap:0.375em;right:1em;bottom:0.6em;height:0.75em;z-index:0;pointer-events:none}" +
  ".creepy-btn__eye{animation:cb-blink 3s infinite;background:var(--cb-gray1);border-radius:50%;overflow:hidden;width:0.75em;height:0.75em;position:relative}" +
  ".creepy-btn__pupil{background:#000;border-radius:50%;position:absolute;width:0.375em;height:0.375em;top:50%;left:50%}" +
  ".creepy-btn:hover .creepy-btn__cover{background:var(--cb-primary6);transform:rotate(-12deg);transition-timing-function:cubic-bezier(0.65,0,0.35,1.65)}" +
  ".creepy-btn:active .creepy-btn__cover{transform:rotate(0)}" +
  "@keyframes cb-blink{0%,92%,100%{height:0.75em}96%{height:0}}"

export function CreepyButton({ children, className = "", onClick, ...props }: CreepyButtonProps) {
  const eyesRef = useRef<HTMLDivElement>(null)
  const [eyeCoords, setEyeCoords] = useState({ x: 0, y: 0 })

  const translateX = -50 + eyeCoords.x * 50
  const translateY = -50 + eyeCoords.y * 50
  const eyeStyle: React.CSSProperties = {
    transform: "translate(" + translateX + "%, " + translateY + "%)",
  }

  function updateEyes(e: React.MouseEvent<HTMLButtonElement> | React.TouchEvent<HTMLButtonElement>) {
    const userEvent = "touches" in e ? e.touches[0] : e
    if (!eyesRef.current) return
    const rect = eyesRef.current.getBoundingClientRect()
    const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    const dx = userEvent.clientX - center.x
    const dy = userEvent.clientY - center.y
    const angle = Math.atan2(-dy, dx) + Math.PI / 2
    const distance = Math.min(Math.hypot(dx, dy), 200)
    setEyeCoords({ x: (Math.sin(angle) * distance) / 150, y: (Math.cos(angle) * distance) / 100 })
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CREEPY_CSS }} />
      <button
        className={"creepy-btn" + (className ? " " + className : "")}
        type="button"
        onClick={onClick}
        onMouseMove={updateEyes}
        onTouchMove={updateEyes}
        onMouseLeave={() => setEyeCoords({ x: 0, y: 0 })}
        {...props}
      >
        <span className="creepy-btn__cover">{children}</span>
        <div ref={eyesRef} className="creepy-btn__eyes">
          <div className="creepy-btn__eye">
            <div className="creepy-btn__pupil" style={eyeStyle} />
          </div>
          <div className="creepy-btn__eye">
            <div className="creepy-btn__pupil" style={eyeStyle} />
          </div>
        </div>
      </button>
    </>
  )
}

export default CreepyButton`,
  },
]
