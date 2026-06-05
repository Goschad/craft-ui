"use client"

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

// ─── Brand SVG components ────────────────────────────────────────────────────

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

// ─── Public types ────────────────────────────────────────────────────────────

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

const ICON_STYLE: SVGProps<SVGSVGElement> = {
  style: { display: "block" },
}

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

// ─── Component ───────────────────────────────────────────────────────────────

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
    <div
      className={className}
      style={{ position: "relative", overflow: "hidden", width: "100%" }}
    >
      {/* Left fade */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0, top: 0, bottom: 0,
          width: fadeWidth,
          background: "linear-gradient(to right, #09090b, transparent)",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />
      {/* Right fade */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: 0, top: 0, bottom: 0,
          width: fadeWidth,
          background: "linear-gradient(to left, #09090b, transparent)",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />

      <div style={{ overflow: "hidden" }}>
        <motion.div
          style={{
            display: "flex",
            alignItems: "center",
            gap,
            width: "max-content",
            paddingRight: gap,
          }}
          animate={reduce ? {} : { x: ["0%", "-50%"] }}
          transition={{
            duration: paused ? 1e9 : speed,
            repeat: Infinity,
            ease: "linear",
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {items.map((logo, i) => (
            <div
              key={logo.name + "-" + i}
              title={logo.name}
              aria-label={logo.name}
              style={{
                height,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                color: "#ffffff",
                opacity: 0.35,
                transition: "opacity 0.25s ease",
                width: iconSize,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.opacity = "1"
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.opacity = "0.35"
              }}
            >
              <div style={{ width: iconSize, height: iconSize }}>
                {logo.icon}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default LogoTicker
