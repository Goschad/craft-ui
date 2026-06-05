import type { ComponentMeta } from "@/types/component"

const CURSOR_FOLLOWER_CODE = `"use client"

/**
 * CursorFollower
 * Fixed-positioned div that follows the mouse cursor with spring lag.
 *
 * @prop className   - Additional CSS classes for the root element
 * @prop size        - Diameter of the cursor follower in pixels (default: 24)
 * @prop color       - Fill or border color (default: "rgba(255,255,255,0.8)")
 * @prop lag         - Spring lag fraction: lower = tighter (default: 0.12)
 * @prop borderOnly  - Show as hollow ring instead of filled circle (default: false)
 * @prop shape       - "circle" or "square" shape (default: "circle")
 */

import { useEffect } from "react"
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion"

export interface CursorFollowerProps {
  className?: string
  size?: number
  color?: string
  lag?: number
  borderOnly?: boolean
  shape?: "circle" | "square"
}

export function CursorFollower({
  className = "",
  size = 24,
  color = "rgba(255,255,255,0.8)",
  lag = 0.12,
  borderOnly = false,
  shape = "circle",
}: CursorFollowerProps) {
  const reduce = useReducedMotion()

  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)
  const cursorOpacity = useMotionValue(0)

  const springConfig = {
    stiffness: Math.round((1 / lag) * 50),
    damping: Math.round((1 / lag) * 15),
  }

  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)

  useEffect(() => {
    if (reduce) return

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      cursorOpacity.set(1)
    }

    const handleLeave = () => {
      cursorOpacity.set(0)
    }

    window.addEventListener("pointermove", handleMove)
    document.documentElement.addEventListener("pointerleave", handleLeave)

    return () => {
      window.removeEventListener("pointermove", handleMove)
      document.documentElement.removeEventListener("pointerleave", handleLeave)
    }
  }, [reduce, mouseX, mouseY, cursorOpacity])

  if (reduce) return null

  return (
    <motion.div
      className={className}
      style={{
        x,
        y,
        opacity: cursorOpacity,
        position: "fixed",
        top: 0,
        left: 0,
        width: size,
        height: size,
        borderRadius: shape === "circle" ? "50%" : "4px",
        background: borderOnly ? "transparent" : color,
        border: borderOnly ? "2px solid " + color : "none",
        pointerEvents: "none",
        zIndex: 9999,
        translateX: "-50%",
        translateY: "-50%",
      }}
    />
  )
}

export default CursorFollower`

const RIPPLE_EFFECT_CODE = `"use client"

/**
 * RippleEffect
 * Container that generates material-style ripple animations on click.
 *
 * @prop children       - Content rendered inside the ripple container
 * @prop className      - Additional CSS classes for the root element
 * @prop color          - Ripple fill color (default: "rgba(255,255,255,0.3)")
 * @prop duration       - Ripple animation duration in milliseconds (default: 600)
 * @prop maxRippleSize  - Maximum ripple diameter cap in pixels (default: 120)
 */

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface RippleEffectProps {
  children?: ReactNode
  className?: string
  color?: string
  duration?: number
  maxRippleSize?: number
}

interface Ripple {
  id: number
  x: number
  y: number
  size: number
}

export function RippleEffect({
  children,
  className = "",
  color = "rgba(255,255,255,0.3)",
  duration = 600,
  maxRippleSize = 120,
}: RippleEffectProps) {
  const reduce = useReducedMotion()
  const [ripples, setRipples] = useState<Ripple[]>([])

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const size = Math.min(Math.max(rect.width, rect.height) * 1.5, maxRippleSize * 2)
    const newRipple: Ripple = { id: Date.now(), x, y, size }
    setRipples((prev) => [...prev, newRipple])
  }

  const removeRipple = (id: number) => {
    setRipples((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <div
      className={"relative overflow-hidden" + (className ? " " + className : "")}
      onClick={handleClick}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {children}
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          style={{
            left: ripple.x - ripple.size / 2,
            top: ripple.y - ripple.size / 2,
            width: ripple.size,
            height: ripple.size,
            borderRadius: "50%",
            position: "absolute",
            pointerEvents: "none",
            background: color,
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: duration / 1000, ease: "easeOut" }}
          onAnimationComplete={() => removeRipple(ripple.id)}
        />
      ))}
    </div>
  )
}

export default RippleEffect`

const LOGO_TICKER_CODE = `"use client"

/**
 * LogoTicker
 * Horizontally scrolling ticker showcasing partner/client logos with
 * gradient edge fade, hover-pause, and seamless looping animation.
 *
 * @prop logos      - Array of { name, icon } logo objects (icon is a React SVG element)
 * @prop className  - Additional CSS classes for the root wrapper
 * @prop speed      - Scroll duration in seconds per full loop — lower is faster (default: 30)
 * @prop gap        - Gap between logo items in px (default: 56)
 * @prop fadeWidth  - Width of the gradient fade on each edge in px (default: 80)
 * @prop height     - Logo container height in px (default: 48)
 */

import type { ReactNode, SVGProps } from "react"
import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

function GoogleLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
    </svg>
  )
}

function VercelLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M24 22.525H0L12 1.475z" />
    </svg>
  )
}

function StripeLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z" />
    </svg>
  )
}

function GitHubLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function FigmaLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.013 4.49 4.49s-2.013 4.491-4.49 4.491zM12.735 0H8.148C5.672 0 3.659 2.013 3.659 4.49s2.013 4.491 4.489 4.491h4.587V0zm-4.587 9.862H3.659c-2.476 0-4.49 2.013-4.49 4.489s2.013 4.491 4.49 4.491c2.476 0 4.49-2.014 4.49-4.491v-4.49zm4.588-.866c-2.477 0-4.491 2.013-4.491 4.489s2.014 4.491 4.491 4.491 4.491-2.014 4.491-4.491-2.014-4.489-4.491-4.489zm4.588 9.358c0 2.476-2.013 4.491-4.489 4.491-2.477 0-4.491-2.015-4.491-4.491s2.014-4.49 4.491-4.49c2.476 0 4.489 2.014 4.489 4.49z" />
    </svg>
  )
}

function NotionLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" />
    </svg>
  )
}

function LinearLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M0 14.4L9.6 24l.17-.02A10 10 0 0 0 14 22.7L1.31 10A10.05 10.05 0 0 0 0 14.4zM.8 10.4L13.6 23.2A10 10 0 0 0 22.7 14L10 1.31A10 10 0 0 0 .8 10.4zM14.4 0L24 9.6a10 10 0 0 0-9.6-9.6zm-3-.1L23.5 12.5A10 10 0 0 0 12.5.5z" />
    </svg>
  )
}

function SpotifyLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  )
}

export interface LogoItem {
  name: string
  icon: ReactNode
}

export interface LogoTickerProps {
  logos?: LogoItem[]
  className?: string
  speed?: number
  gap?: number
  fadeWidth?: number
  height?: number
}

const ICON_STYLE: SVGProps<SVGSVGElement> = { style: { display: "block" } }

const DEFAULT_LOGOS: LogoItem[] = [
  { name: "Google",  icon: <GoogleLogo  {...ICON_STYLE} /> },
  { name: "Vercel",  icon: <VercelLogo  {...ICON_STYLE} /> },
  { name: "Stripe",  icon: <StripeLogo  {...ICON_STYLE} /> },
  { name: "GitHub",  icon: <GitHubLogo  {...ICON_STYLE} /> },
  { name: "Figma",   icon: <FigmaLogo   {...ICON_STYLE} /> },
  { name: "Notion",  icon: <NotionLogo  {...ICON_STYLE} /> },
  { name: "Linear",  icon: <LinearLogo  {...ICON_STYLE} /> },
  { name: "Spotify", icon: <SpotifyLogo {...ICON_STYLE} /> },
]

export function LogoTicker({
  logos = DEFAULT_LOGOS,
  className = "",
  speed = 30,
  gap = 56,
  fadeWidth = 80,
  height = 48,
}: LogoTickerProps) {
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const items = [...logos, ...logos]
  const iconSize = Math.round(height * 0.55)

  return (
    <div className={className} style={{ position: "relative", overflow: "hidden", width: "100%" }}>
      <div aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: fadeWidth, background: "linear-gradient(to right, #09090b, transparent)", zIndex: 10, pointerEvents: "none" }} />
      <div aria-hidden="true" style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: fadeWidth, background: "linear-gradient(to left, #09090b, transparent)", zIndex: 10, pointerEvents: "none" }} />
      <div style={{ overflow: "hidden" }}>
        <motion.div
          style={{ display: "flex", alignItems: "center", gap, width: "max-content", paddingRight: gap }}
          animate={reduce ? {} : { x: ["0%", "-50%"] }}
          transition={{ duration: paused ? 1e9 : speed, repeat: Infinity, ease: "linear" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {items.map((logo, i) => (
            <div
              key={logo.name + "-" + i}
              title={logo.name}
              aria-label={logo.name}
              style={{ height, width: iconSize, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: "#ffffff", opacity: 0.35, transition: "opacity 0.25s ease" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.opacity = "1" }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.opacity = "0.35" }}
            >
              <div style={{ width: iconSize, height: iconSize }}>{logo.icon}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default LogoTicker`

const MAGNETIC_AREA_CODE = `"use client"

/**
 * MagneticArea
 * Container that gives each child element a magnetic attraction effect
 * when the cursor moves within a given radius.
 *
 * @prop children         - Array of child elements to magnetise
 * @prop className        - Additional CSS classes for the root element
 * @prop strength         - Attraction strength multiplier (default: 0.3)
 * @prop radius           - Activation radius in pixels (default: 80)
 * @prop springStiffness  - Spring stiffness for motion (default: 200)
 * @prop springDamping    - Spring damping for motion (default: 20)
 */

import { useEffect, useRef } from "react"
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface MagneticAreaProps {
  children: ReactNode[]
  className?: string
  strength?: number
  radius?: number
  springStiffness?: number
  springDamping?: number
}

interface MagneticItemProps {
  children: ReactNode
  strength: number
  radius: number
  springStiffness: number
  springDamping: number
  reduce: boolean
}

function MagneticItem({
  children,
  strength,
  radius,
  springStiffness,
  springDamping,
  reduce,
}: MagneticItemProps) {
  const ref = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: springStiffness, damping: springDamping })
  const y = useSpring(rawY, { stiffness: springStiffness, damping: springDamping })

  useEffect(() => {
    if (reduce) return

    const handleMouseMove = (e: MouseEvent) => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const dx = e.clientX - centerX
      const dy = e.clientY - centerY
      const dist = Math.sqrt(dx * dx + dy * dy)

      if (dist < radius) {
        rawX.set(dx * strength)
        rawY.set(dy * strength)
      } else {
        rawX.set(0)
        rawY.set(0)
      }
    }

    const handleMouseLeave = () => {
      rawX.set(0)
      rawY.set(0)
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [reduce, strength, radius, rawX, rawY])

  return (
    <motion.div ref={ref} style={{ x, y, display: "inline-block" }}>
      {children}
    </motion.div>
  )
}

export function MagneticArea({
  children,
  className = "",
  strength = 0.3,
  radius = 80,
  springStiffness = 200,
  springDamping = 20,
}: MagneticAreaProps) {
  const reduce = useReducedMotion() ?? false

  return (
    <div className={"flex flex-wrap gap-4" + (className ? " " + className : "")}>
      {children.map((child, i) => (
        <MagneticItem
          key={i}
          strength={strength}
          radius={radius}
          springStiffness={springStiffness}
          springDamping={springDamping}
          reduce={reduce}
        >
          {child}
        </MagneticItem>
      ))}
    </div>
  )
}

export default MagneticArea`

const GLITCH_IMAGE_CODE = `"use client"

/**
 * GlitchImage
 * Image component with RGB channel-split glitch effect on hover.
 *
 * @prop src       - Image source URL
 * @prop alt       - Accessible alt text for the image
 * @prop className - Additional CSS classes for the root element
 * @prop width     - Image width in pixels
 * @prop height    - Image height in pixels
 * @prop intensity - Pixel offset intensity for channel splitting (default: 8)
 * @prop channels  - Whether to render RGB channel layers (default: true)
 */

import { useId } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface GlitchImageProps {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  intensity?: number
  channels?: boolean
}

export function GlitchImage({
  src,
  alt,
  className = "",
  width,
  height,
  intensity = 8,
  channels = true,
}: GlitchImageProps) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, "")
  const animId = "glitch-" + uid

  if (reduce || !channels) {
    return (
      <div
        className={"relative overflow-hidden" + (className ? " " + className : "")}
        style={{ display: "inline-block" }}
      >
        <img src={src} alt={alt} width={width} height={height} style={{ display: "block" }} />
      </div>
    )
  }

  const keyframesCSS =
    "@keyframes " +
    animId +
    "-red { 0%,100%{transform:translateX(0)} 20%{transform:translateX(" +
    intensity +
    "px)} 60%{transform:translateX(-" +
    intensity +
    "px)} 80%{transform:translateX(" +
    Math.round(intensity / 2) +
    "px)} }" +
    "@keyframes " +
    animId +
    "-cyan { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-" +
    intensity +
    "px)} 60%{transform:translateX(" +
    intensity +
    "px)} 80%{transform:translateX(-" +
    Math.round(intensity / 2) +
    "px)} }"

  return (
    <motion.div
      className={"relative overflow-hidden" + (className ? " " + className : "")}
      style={{ display: "inline-block" }}
      whileHover="glitch"
      initial="rest"
    >
      <style>{keyframesCSS}</style>

      <img src={src} alt={alt} width={width} height={height} style={{ display: "block" }} />

      <motion.div
        aria-hidden="true"
        variants={{
          rest: { opacity: 0 },
          glitch: { opacity: 0.7 },
        }}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url(" + src + ")",
          backgroundSize: "cover",
          backgroundPosition: "center",
          mixBlendMode: "screen",
          filter: "saturate(3) hue-rotate(0deg)",
          animation: "none",
        }}
        whileHover={{
          opacity: 0.7,
        }}
        transition={{ duration: 0.1 }}
      >
        <motion.div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url(" + src + ")",
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "screen",
            filter: "saturate(3) hue-rotate(0deg)",
          }}
          variants={{
            rest: { x: 0 },
            glitch: {
              x: [0, intensity, -intensity, Math.round(intensity / 2), 0],
              transition: { duration: 0.4, repeat: Infinity, ease: "linear" },
            },
          }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url(" + src + ")",
          backgroundSize: "cover",
          backgroundPosition: "center",
          mixBlendMode: "screen",
          filter: "saturate(3) hue-rotate(180deg)",
        }}
        variants={{
          rest: { opacity: 0, x: 0 },
          glitch: {
            opacity: 0.7,
            x: [0, -intensity, intensity, -Math.round(intensity / 2), 0],
            transition: {
              opacity: { duration: 0.1 },
              x: { duration: 0.4, repeat: Infinity, ease: "linear" },
            },
          },
        }}
      />
    </motion.div>
  )
}

export default GlitchImage`

const PARTICLE_BURST_CODE = `"use client"

/**
 * ParticleBurst
 * Container that emits a burst of particles on click.
 *
 * @prop children         - Content rendered inside the container
 * @prop className        - Additional CSS classes for the root element
 * @prop particleCount    - Number of particles per burst (default: 12)
 * @prop particleColors   - Array of particle colors (default: white/zinc tones)
 * @prop minSize          - Minimum particle diameter in pixels (default: 4)
 * @prop maxSize          - Maximum particle diameter in pixels (default: 10)
 * @prop minDistance      - Minimum burst travel distance in pixels (default: 60)
 * @prop maxDistance      - Maximum burst travel distance in pixels (default: 120)
 * @prop duration         - Particle animation duration in seconds (default: 0.8)
 */

import { useState, useRef } from "react"
import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface ParticleBurstProps {
  children?: ReactNode
  className?: string
  particleCount?: number
  particleColors?: string[]
  minSize?: number
  maxSize?: number
  minDistance?: number
  maxDistance?: number
  duration?: number
}

interface Burst {
  id: number
  x: number
  y: number
  particles: ParticleData[]
}

interface ParticleData {
  angle: number
  distance: number
  size: number
  color: string
}

const DEFAULT_COLORS = [
  "#ffffff",
  "#e4e4e7",
  "#a1a1aa",
  "#71717a",
  "#d4d4d8",
  "#f4f4f5",
]

export function ParticleBurst({
  children,
  className = "",
  particleCount = 12,
  particleColors = DEFAULT_COLORS,
  minSize = 4,
  maxSize = 10,
  minDistance = 60,
  maxDistance = 120,
  duration = 0.8,
}: ParticleBurstProps) {
  const reduce = useReducedMotion()
  const [bursts, setBursts] = useState<Burst[]>([])
  const containerRef = useRef<HTMLDivElement>(null)

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const particles: ParticleData[] = Array.from({ length: particleCount }, (_, i) => {
      const angle = (i / particleCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.5
      const distance = minDistance + Math.random() * (maxDistance - minDistance)
      const size = minSize + Math.random() * (maxSize - minSize)
      const color = particleColors[Math.floor(Math.random() * particleColors.length)]
      return { angle, distance, size, color }
    })

    setBursts((prev) => [...prev, { id: Date.now(), x, y, particles }])
  }

  const removeBurst = (id: number) => {
    setBursts((prev) => prev.filter((b) => b.id !== id))
  }

  return (
    <div
      ref={containerRef}
      className={"relative" + (className ? " " + className : "")}
      style={{ position: "relative", overflow: "visible" }}
      onClick={handleClick}
    >
      {children}
      {bursts.map((burst) => (
        <div key={burst.id} style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
          {burst.particles.map((particle, i) => (
            <motion.div
              key={i}
              style={{
                position: "absolute",
                left: burst.x,
                top: burst.y,
                width: particle.size,
                height: particle.size,
                borderRadius: "50%",
                background: particle.color,
                translateX: "-50%",
                translateY: "-50%",
                pointerEvents: "none",
              }}
              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              animate={{
                x: Math.cos(particle.angle) * particle.distance,
                y: Math.sin(particle.angle) * particle.distance,
                scale: 0.95,
                opacity: 0,
              }}
              transition={{ duration, ease: "easeOut" }}
              onAnimationComplete={i === burst.particles.length - 1 ? () => removeBurst(burst.id) : undefined}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export default ParticleBurst`

export const effectsRegistry: ComponentMeta[] = [
  {
    slug: "cursor-follower",
    name: "Cursor Follower",
    category: "effects",
    description:
      "Fixed-positioned element that follows the mouse cursor with configurable spring lag. Supports filled and border-only modes in circle or square shapes.",
    tags: ["effect", "cursor", "mouse", "spring", "framer-motion", "interactive"],
    props: [
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "size",
        type: "number",
        default: "24",
        required: false,
        description: "Diameter of the cursor follower in pixels",
      },
      {
        name: "color",
        type: "string",
        default: '"rgba(255,255,255,0.8)"',
        required: false,
        description: "Fill or border color of the cursor element",
      },
      {
        name: "lag",
        type: "number",
        default: "0.12",
        required: false,
        description: "Spring lag fraction. Lower values make it tighter and faster",
      },
      {
        name: "borderOnly",
        type: "boolean",
        default: "false",
        required: false,
        description: "Render as a hollow ring instead of a filled circle",
      },
      {
        name: "shape",
        type: '"circle" | "square"',
        default: '"circle"',
        required: false,
        description: "Shape of the cursor follower element",
      },
    ],
    code: CURSOR_FOLLOWER_CODE,
  },
  {
    slug: "ripple-effect",
    name: "Ripple Effect",
    category: "effects",
    description:
      "Wrap any element to add a material-style ripple animation on click. Ripples scale outward from the click point and fade away.",
    tags: ["effect", "ripple", "click", "interaction", "animation", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: false,
        description: "Content rendered inside the ripple container",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "color",
        type: "string",
        default: '"rgba(255,255,255,0.3)"',
        required: false,
        description: "Fill color of the ripple wave",
      },
      {
        name: "duration",
        type: "number",
        default: "600",
        required: false,
        description: "Ripple animation duration in milliseconds",
      },
      {
        name: "maxRippleSize",
        type: "number",
        default: "120",
        required: false,
        description: "Maximum ripple radius cap in pixels",
      },
    ],
    code: RIPPLE_EFFECT_CODE,
  },
  {
    slug: "magnetic-area",
    name: "Magnetic Area",
    category: "effects",
    description:
      "Wraps multiple children and gives each one a magnetic attraction toward the cursor when it enters a configurable radius. Built with per-element spring physics.",
    tags: ["effect", "magnetic", "mouse", "spring", "interactive", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode[]",
        required: true,
        description: "Array of child elements to apply magnetic attraction to",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the container",
      },
      {
        name: "strength",
        type: "number",
        default: "0.3",
        required: false,
        description: "Attraction strength multiplier. Higher values = stronger pull",
      },
      {
        name: "radius",
        type: "number",
        default: "80",
        required: false,
        description: "Activation radius in pixels around each child",
      },
      {
        name: "springStiffness",
        type: "number",
        default: "200",
        required: false,
        description: "Spring stiffness for the magnetic motion",
      },
      {
        name: "springDamping",
        type: "number",
        default: "20",
        required: false,
        description: "Spring damping for the magnetic motion",
      },
    ],
    code: MAGNETIC_AREA_CODE,
  },
  {
    slug: "logo-ticker",
    name: "Logo Ticker",
    category: "effects",
    description:
      "A seamlessly looping horizontal logo ticker with grayscale-to-color hover reveal, gradient edge fades, and hover-pause. Driven by framer-motion so no CSS keyframe setup is needed.",
    tags: ["effect", "logo", "marquee", "ticker", "loop", "animation", "framer-motion"],
    props: [
      {
        name: "logos",
        type: "Array<{ name: string; icon: ReactNode }>",
        required: false,
        description: "Logo items — each icon is a React SVG element. Defaults to Google, Vercel, Stripe, GitHub, Figma, Notion, Linear, Spotify.",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root wrapper",
      },
      {
        name: "speed",
        type: "number",
        default: "30",
        required: false,
        description: "Scroll duration in seconds per full loop. Lower values scroll faster.",
      },
      {
        name: "gap",
        type: "number",
        default: "56",
        required: false,
        description: "Gap between logo items in px",
      },
      {
        name: "fadeWidth",
        type: "number",
        default: "80",
        required: false,
        description: "Width of the gradient fade mask on each edge in px",
      },
      {
        name: "height",
        type: "number",
        default: "48",
        required: false,
        description: "Height of the logo container in px. Logo images are scaled to 60% of this.",
      },
    ],
    code: LOGO_TICKER_CODE,
  },
  {
    slug: "glitch-image",
    name: "Glitch Image",
    category: "effects",
    description:
      "Image that reveals an RGB channel-split glitch effect on hover. Two offset overlay layers create a chromatic aberration illusion.",
    tags: ["effect", "glitch", "image", "hover", "rgb", "framer-motion"],
    props: [
      {
        name: "src",
        type: "string",
        required: true,
        description: "Image source URL",
      },
      {
        name: "alt",
        type: "string",
        required: true,
        description: "Accessible alt text for the image",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "width",
        type: "number",
        required: false,
        description: "Image width in pixels",
      },
      {
        name: "height",
        type: "number",
        required: false,
        description: "Image height in pixels",
      },
      {
        name: "intensity",
        type: "number",
        default: "8",
        required: false,
        description: "Pixel offset intensity for the channel split",
      },
      {
        name: "channels",
        type: "boolean",
        default: "true",
        required: false,
        description: "Whether to render the RGB channel overlay layers",
      },
    ],
    code: GLITCH_IMAGE_CODE,
  },
  {
    slug: "particle-burst",
    name: "Particle Burst",
    category: "effects",
    description:
      "Wrap any clickable element to emit a configurable burst of particles on each click. Particles fly outward in all directions and fade away.",
    tags: ["effect", "particles", "click", "burst", "animation", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: false,
        description: "Content rendered inside the container",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the root element",
      },
      {
        name: "particleCount",
        type: "number",
        default: "12",
        required: false,
        description: "Number of particles emitted per click burst",
      },
      {
        name: "particleColors",
        type: "string[]",
        default: '["#ffffff", "#e4e4e7", "#a1a1aa", "#71717a", "#d4d4d8", "#f4f4f5"]',
        required: false,
        description: "Array of colors randomly assigned to particles",
      },
      {
        name: "minSize",
        type: "number",
        default: "4",
        required: false,
        description: "Minimum particle diameter in pixels",
      },
      {
        name: "maxSize",
        type: "number",
        default: "10",
        required: false,
        description: "Maximum particle diameter in pixels",
      },
      {
        name: "minDistance",
        type: "number",
        default: "60",
        required: false,
        description: "Minimum burst travel distance in pixels",
      },
      {
        name: "maxDistance",
        type: "number",
        default: "120",
        required: false,
        description: "Maximum burst travel distance in pixels",
      },
      {
        name: "duration",
        type: "number",
        default: "0.8",
        required: false,
        description: "Particle animation duration in seconds",
      },
    ],
    code: PARTICLE_BURST_CODE,
  },
]
