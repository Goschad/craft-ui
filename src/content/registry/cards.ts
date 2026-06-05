import type { ComponentMeta } from "@/types/component"

const TILT_CARD_CODE = `"use client"

/**
 * TiltCard
 * A card that tilts in 3D toward the mouse cursor using spring physics.
 *
 * @prop children         - Content rendered inside the card
 * @prop className        - Additional CSS classes for the root element
 * @prop maxTilt          - Maximum tilt angle in degrees (default: 15)
 * @prop scale            - Scale factor on hover (default: 1.05)
 * @prop perspective      - Perspective distance in px (default: 1000)
 * @prop springStiffness  - Spring stiffness (default: 300)
 * @prop springDamping    - Spring damping (default: 30)
 */

import { useRef } from "react"
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion"
import type { ReactNode } from "react"

export interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
  scale?: number
  perspective?: number
  springStiffness?: number
  springDamping?: number
}

export function TiltCard({
  children,
  className = "",
  maxTilt = 15,
  scale = 1.05,
  perspective = 1000,
  springStiffness = 300,
  springDamping = 30,
}: TiltCardProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const springConfig = { stiffness: springStiffness, damping: springDamping }

  const rotateX = useSpring(
    useTransform(rawY, [-0.5, 0.5], [maxTilt, -maxTilt]),
    springConfig
  )
  const rotateY = useSpring(
    useTransform(rawX, [-0.5, 0.5], [-maxTilt, maxTilt]),
    springConfig
  )
  const scaleSpring = useSpring(1, springConfig)

  if (reduce) {
    return (
      <div className={className}>
        {children}
      </div>
    )
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    rawX.set(x)
    rawY.set(y)
  }

  function handleMouseEnter() {
    scaleSpring.set(scale)
  }

  function handleMouseLeave() {
    rawX.set(0)
    rawY.set(0)
    scaleSpring.set(1)
  }

  return (
    <div style={{ perspective: perspective + "px" }} className={className}>
      <motion.div
        ref={ref}
        style={{
          rotateX,
          rotateY,
          scale: scaleSpring,
          transformStyle: "preserve-3d",
          transformPerspective: perspective,
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </motion.div>
    </div>
  )
}

export default TiltCard`

const SPOTLIGHT_CARD_CODE = `"use client"

/**
 * SpotlightCard
 * A card with a radial spotlight that follows the mouse cursor.
 *
 * @prop children        - Content rendered inside the card
 * @prop className       - Additional CSS classes for the root element
 * @prop spotlightSize   - Radius of the spotlight in px (default: 250)
 * @prop spotlightColor  - Spotlight fill color (default: "rgba(255,255,255,0.08)")
 * @prop borderColor     - Card border color (default: "rgba(255,255,255,0.1)")
 */

import { useRef } from "react"
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion"
import type { ReactNode } from "react"

export interface SpotlightCardProps {
  children: ReactNode
  className?: string
  spotlightSize?: number
  spotlightColor?: string
  borderColor?: string
}

export function SpotlightCard({
  children,
  className = "",
  spotlightSize = 250,
  spotlightColor = "rgba(255,255,255,0.08)",
  borderColor = "rgba(255,255,255,0.1)",
}: SpotlightCardProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const spotlight = useMotionTemplate\`radial-gradient(\${spotlightSize}px at \${mouseX}px \${mouseY}px, \${spotlightColor}, transparent 80%)\`

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  if (reduce) {
    return (
      <div
        ref={ref}
        className={className}
        style={{
          position: "relative",
          border: "1px solid " + borderColor,
          borderRadius: "12px",
          padding: "24px",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "relative", zIndex: 10 }}>{children}</div>
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        position: "relative",
        border: "1px solid " + borderColor,
        borderRadius: "12px",
        padding: "24px",
        overflow: "hidden",
      }}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          background: spotlight,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />
      <div style={{ position: "relative", zIndex: 10 }}>{children}</div>
    </motion.div>
  )
}

export default SpotlightCard`

const GLASS_CARD_CODE = `"use client"

/**
 * GlassCard
 * A frosted-glass card with hover scale animation. Works best on dark backgrounds.
 *
 * @prop children        - Content rendered inside the card
 * @prop className       - Additional CSS classes for the root element
 * @prop blur            - Backdrop blur in px (default: 12)
 * @prop bgOpacity       - Background white opacity (default: 0.08)
 * @prop borderOpacity   - Border white opacity (default: 0.15)
 * @prop glowColor       - Inner glow color (default: "rgba(255,255,255,0.05)")
 * @prop hoverScale      - Scale factor on hover (default: 1.02)
 */

import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface GlassCardProps {
  children: ReactNode
  className?: string
  blur?: number
  bgOpacity?: number
  borderOpacity?: number
  glowColor?: string
  hoverScale?: number
}

export function GlassCard({
  children,
  className = "",
  blur = 12,
  bgOpacity = 0.08,
  borderOpacity = 0.15,
  glowColor = "rgba(255,255,255,0.05)",
  hoverScale = 1.02,
}: GlassCardProps) {
  const reduce = useReducedMotion()

  const style = {
    backdropFilter: "blur(" + blur + "px)",
    WebkitBackdropFilter: "blur(" + blur + "px)",
    background: "rgba(255,255,255," + bgOpacity + ")",
    border: "1px solid rgba(255,255,255," + borderOpacity + ")",
    borderRadius: "16px",
    boxShadow:
      "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 " + glowColor,
  }

  if (reduce) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      className={className}
      style={style}
      whileHover={{ scale: hoverScale }}
      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default GlassCard`

const FLIP_CARD_CODE = `"use client"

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

export default FlipCard`

const MAGNETIC_CARD_CODE = `"use client"

/**
 * MagneticCard
 * A card that follows the mouse with a magnetic pull effect and subtle 3D rotation.
 *
 * @prop children         - Content rendered inside the card
 * @prop className        - Additional CSS classes for the root element
 * @prop strength         - Magnetic pull strength (default: 0.15)
 * @prop springStiffness  - Spring stiffness (default: 150)
 * @prop springDamping    - Spring damping (default: 25)
 */

import { useRef } from "react"
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion"
import type { ReactNode } from "react"

export interface MagneticCardProps {
  children: ReactNode
  className?: string
  strength?: number
  springStiffness?: number
  springDamping?: number
}

export function MagneticCard({
  children,
  className = "",
  strength = 0.15,
  springStiffness = 150,
  springDamping = 25,
}: MagneticCardProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const springConfig = { stiffness: springStiffness, damping: springDamping }

  const x = useSpring(rawX, springConfig)
  const y = useSpring(rawY, springConfig)
  const rotateX = useSpring(
    useTransform(rawY, [-100, 100], [3, -3]),
    springConfig
  )
  const rotateY = useSpring(
    useTransform(rawX, [-100, 100], [-3, 3]),
    springConfig
  )

  if (reduce) {
    return (
      <div className={className}>
        {children}
      </div>
    )
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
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

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        x,
        y,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  )
}

export default MagneticCard`

export const cardsRegistry: ComponentMeta[] = [
  {
    slug: "tilt-card",
    name: "Tilt Card",
    category: "cards",
    description:
      "A card that tilts in 3D toward the mouse cursor using spring physics. Smoothly tracks mouse position and snaps back on leave.",
    tags: ["card", "3d", "tilt", "mouse", "spring", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Content rendered inside the card",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "maxTilt",
        type: "number",
        default: "15",
        required: false,
        description: "Maximum tilt angle in degrees",
      },
      {
        name: "scale",
        type: "number",
        default: "1.05",
        required: false,
        description: "Scale factor applied on mouse enter",
      },
      {
        name: "perspective",
        type: "number",
        default: "1000",
        required: false,
        description: "CSS perspective distance in px",
      },
      {
        name: "springStiffness",
        type: "number",
        default: "300",
        required: false,
        description: "Spring stiffness for tilt physics",
      },
      {
        name: "springDamping",
        type: "number",
        default: "30",
        required: false,
        description: "Spring damping for tilt physics",
      },
    ],
    code: TILT_CARD_CODE,
  },
  {
    slug: "spotlight-card",
    name: "Spotlight Card",
    category: "cards",
    description:
      "A card with a radial spotlight gradient that follows the mouse cursor, revealing content with a dramatic lighting effect.",
    tags: ["card", "spotlight", "mouse", "gradient", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Content rendered inside the card",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "spotlightSize",
        type: "number",
        default: "250",
        required: false,
        description: "Radius of the spotlight gradient in px",
      },
      {
        name: "spotlightColor",
        type: "string",
        default: '"rgba(255,255,255,0.08)"',
        required: false,
        description: "Color at the center of the spotlight",
      },
      {
        name: "borderColor",
        type: "string",
        default: '"rgba(255,255,255,0.1)"',
        required: false,
        description: "Card border color",
      },
    ],
    code: SPOTLIGHT_CARD_CODE,
  },
  {
    slug: "glass-card",
    name: "Glass Card",
    category: "cards",
    description:
      "A frosted-glass card using backdrop-filter blur. Scales subtly on hover. Works best layered over colorful or image backgrounds.",
    tags: ["card", "glass", "blur", "frosted", "hover", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Content rendered inside the card",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "blur",
        type: "number",
        default: "12",
        required: false,
        description: "Backdrop blur radius in px",
      },
      {
        name: "bgOpacity",
        type: "number",
        default: "0.08",
        required: false,
        description: "Background white opacity. Range: 0 to 1",
      },
      {
        name: "borderOpacity",
        type: "number",
        default: "0.15",
        required: false,
        description: "Border white opacity. Range: 0 to 1",
      },
      {
        name: "glowColor",
        type: "string",
        default: '"rgba(255,255,255,0.05)"',
        required: false,
        description: "Inset top highlight color for glass depth",
      },
      {
        name: "hoverScale",
        type: "number",
        default: "1.02",
        required: false,
        description: "Scale factor on hover",
      },
    ],
    code: GLASS_CARD_CODE,
  },
  {
    slug: "flip-card",
    name: "Flip Card",
    category: "cards",
    description:
      "A card that flips on click to reveal a back face. Supports horizontal and vertical flip directions with spring easing.",
    tags: ["card", "flip", "3d", "click", "animation", "framer-motion"],
    props: [
      {
        name: "front",
        type: "ReactNode",
        required: true,
        description: "Content for the front face",
      },
      {
        name: "back",
        type: "ReactNode",
        required: true,
        description: "Content for the back face",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the container",
      },
      {
        name: "width",
        type: "number | string",
        default: '"100%"',
        required: false,
        description: "Card width",
      },
      {
        name: "height",
        type: "number | string",
        default: "300",
        required: false,
        description: "Card height in px or CSS value",
      },
      {
        name: "flipDirection",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        required: false,
        description: "Axis along which the card flips",
      },
      {
        name: "duration",
        type: "number",
        default: "0.6",
        required: false,
        description: "Flip animation duration in seconds",
      },
    ],
    code: FLIP_CARD_CODE,
  },
  {
    slug: "magnetic-card",
    name: "Magnetic Card",
    category: "cards",
    description:
      "A card with a magnetic pull effect that follows the cursor and adds subtle 3D rotation for depth. Snaps back on mouse leave.",
    tags: ["card", "magnetic", "mouse", "3d", "spring", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Content rendered inside the card",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "strength",
        type: "number",
        default: "0.15",
        required: false,
        description: "Magnetic pull strength multiplier",
      },
      {
        name: "springStiffness",
        type: "number",
        default: "150",
        required: false,
        description: "Spring stiffness for the magnetic physics",
      },
      {
        name: "springDamping",
        type: "number",
        default: "25",
        required: false,
        description: "Spring damping for the magnetic physics",
      },
    ],
    code: MAGNETIC_CARD_CODE,
  },
]
