import type { ComponentMeta } from "@/types/component"

const SCROLL_PROGRESS_CODE = `"use client"

/**
 * ScrollProgress
 * A fixed progress bar that tracks how far the user has scrolled down the page.
 *
 * @prop className  - Additional CSS classes for the bar element
 * @prop color      - Bar fill color (default: "#ffffff")
 * @prop height     - Bar height in pixels (default: 3)
 * @prop zIndex     - CSS z-index of the bar (default: 50)
 * @prop position   - Whether the bar sits at "top" or "bottom" of the viewport (default: "top")
 */

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion"

export interface ScrollProgressProps {
  className?: string
  color?: string
  height?: number
  zIndex?: number
  position?: "top" | "bottom"
}

export function ScrollProgress({
  className = "",
  color = "#ffffff",
  height = 3,
  zIndex = 50,
  position = "top",
}: ScrollProgressProps) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })

  return (
    <motion.div
      className={className}
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        [position]: 0,
        height,
        background: color,
        zIndex,
        transformOrigin: "left",
        scaleX: reduce ? scrollYProgress : scaleX,
      }}
    />
  )
}

export default ScrollProgress`

const PARALLAX_SECTION_CODE = `"use client"

/**
 * ParallaxSection
 * A section wrapper whose inner content moves at a different speed than the page scroll,
 * creating a layered depth effect.
 *
 * @prop children   - Content to parallax
 * @prop className  - Additional CSS classes for the outer container
 * @prop speed      - Parallax intensity: 0 = scrolls with page, 1 = nearly fixed (default: 0.5)
 * @prop direction  - "up" moves content upward on scroll; "down" moves it downward (default: "up")
 */

import { useRef } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion"
import type { ReactNode } from "react"

export interface ParallaxSectionProps {
  children: ReactNode
  className?: string
  speed?: number
  direction?: "up" | "down"
}

export function ParallaxSection({
  children,
  className = "",
  speed = 0.5,
  direction = "up",
}: ParallaxSectionProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const range = speed * 100
  const fromVal = direction === "up" ? range + "%" : "-" + range + "%"
  const toVal = direction === "up" ? "-" + range + "%" : range + "%"

  const y = useTransform(scrollYProgress, [0, 1], [fromVal, toVal])
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 })

  return (
    <div
      ref={ref}
      className={"relative overflow-hidden" + (className ? " " + className : "")}
    >
      <motion.div style={reduce ? undefined : { y: smoothY }}>
        {children}
      </motion.div>
    </div>
  )
}

export default ParallaxSection`

const STICKY_REVEAL_CODE = `"use client"

/**
 * StickyReveal
 * Stacks an array of children vertically; each item animates in (fade + slide up)
 * as it enters the viewport, with a decorative accent line that scales in alongside it.
 *
 * @prop children       - Array of React nodes to reveal in sequence
 * @prop className      - Additional CSS classes for the outer container
 * @prop sectionHeight  - Minimum height (in vh units) allocated per item (default: 300)
 */

import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

export interface StickyRevealProps {
  children: ReactNode[]
  className?: string
  sectionHeight?: number
}

export function StickyReveal({
  children,
  className = "",
  sectionHeight = 300,
}: StickyRevealProps) {
  const reduce = useReducedMotion()

  return (
    <div className={"relative" + (className ? " " + className : "")}>
      {children.map((child, i) => (
        <div
          key={i}
          style={{ minHeight: sectionHeight + "vh" }}
          className="flex items-center"
        >
          <div className="flex w-full items-start gap-6">
            {/* Accent line */}
            <motion.div
              className="shrink-0 w-1 rounded-full bg-white"
              style={{ height: "80px", transformOrigin: "top" }}
              initial={reduce ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 }}
              whileInView={reduce ? undefined : { scaleY: 1, opacity: 1 }}
              viewport={{ once: false, margin: "-10% 0px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.05 }}
            />

            {/* Content */}
            <motion.div
              className="flex-1"
              initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-10% 0px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.05 + 0.05 }}
            >
              {child}
            </motion.div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StickyReveal`

const HORIZONTAL_SCROLL_CODE = `"use client"

/**
 * HorizontalScroll
 * Converts vertical scroll into a horizontal-scrolling track using GSAP ScrollTrigger.
 * The container pins itself while the track translates left, creating a smooth
 * horizontal tour through all children.
 *
 * @prop children   - Array of React nodes displayed as horizontal cards/panels
 * @prop className  - Additional CSS classes for the outer container
 * @prop itemWidth  - Width in pixels of each child item (default: 400)
 * @prop gap        - Gap in pixels between items (default: 24)
 */

import { useRef, useEffect } from "react"
import { useReducedMotion } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import type { ReactNode } from "react"

gsap.registerPlugin(ScrollTrigger)

export interface HorizontalScrollProps {
  children: ReactNode[]
  className?: string
  itemWidth?: number
  gap?: number
}

export function HorizontalScroll({
  children,
  className = "",
  itemWidth = 400,
  gap = 24,
}: HorizontalScrollProps) {
  const reduce = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduce || !containerRef.current || !trackRef.current) return

    const ctx = gsap.context(() => {
      const distance = trackRef.current!.scrollWidth - window.innerWidth

      gsap.to(trackRef.current, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: () => "+=" + distance,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [reduce, children])

  if (reduce) {
    return (
      <div
        className={"overflow-x-auto" + (className ? " " + className : "")}
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: gap,
            padding: "0 " + gap + "px",
          }}
        >
          {children.map((child, i) => (
            <div key={i} style={{ minWidth: itemWidth, flexShrink: 0 }}>
              {child}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={"relative" + (className ? " " + className : "")}
      style={{ height: "100dvh", overflow: "hidden" }}
    >
      <div
        ref={trackRef}
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          flexWrap: "nowrap",
          height: "100%",
          gap: gap,
          paddingLeft: gap,
          paddingRight: gap,
          willChange: "transform",
        }}
      >
        {children.map((child, i) => (
          <div key={i} style={{ minWidth: itemWidth, flexShrink: 0, height: "100%" }}>
            {child}
          </div>
        ))}
      </div>
    </div>
  )
}

export default HorizontalScroll`

export const scrollRegistry: ComponentMeta[] = [
  {
    slug: "scroll-progress",
    name: "Scroll Progress",
    category: "scroll",
    description:
      "A fixed progress bar that fills from left to right as the user scrolls down the page. Uses spring physics for smooth easing and respects prefers-reduced-motion.",
    tags: ["scroll", "progress", "indicator", "fixed", "framer-motion"],
    props: [
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the bar element",
      },
      {
        name: "color",
        type: "string",
        default: '"#ffffff"',
        required: false,
        description: "Bar fill color",
      },
      {
        name: "height",
        type: "number",
        default: "3",
        required: false,
        description: "Bar height in pixels",
      },
      {
        name: "zIndex",
        type: "number",
        default: "50",
        required: false,
        description: "CSS z-index of the bar",
      },
      {
        name: "position",
        type: '"top" | "bottom"',
        default: '"top"',
        required: false,
        description: "Whether the bar sits at the top or bottom of the viewport",
      },
    ],
    code: SCROLL_PROGRESS_CODE,
  },
  {
    slug: "parallax-section",
    name: "Parallax Section",
    category: "scroll",
    description:
      "A section wrapper that moves inner content at a different speed than the page, creating a layered depth effect. Supports upward and downward parallax directions.",
    tags: ["scroll", "parallax", "depth", "animation", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Content to apply the parallax effect to",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the outer container",
      },
      {
        name: "speed",
        type: "number",
        default: "0.5",
        required: false,
        description: "Parallax intensity: 0 = scrolls with page, 1 = nearly fixed",
      },
      {
        name: "direction",
        type: '"up" | "down"',
        default: '"up"',
        required: false,
        description: '"up" moves content upward on scroll; "down" moves it downward',
      },
    ],
    code: PARALLAX_SECTION_CODE,
  },
  {
    slug: "sticky-reveal",
    name: "Sticky Reveal",
    category: "scroll",
    description:
      "Stacks an array of content items vertically; each item fades and slides in as it enters the viewport, accompanied by a decorative accent line that scales in from the top.",
    tags: ["scroll", "reveal", "animation", "stagger", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode[]",
        required: true,
        description: "Array of React nodes to reveal in sequence",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the outer container",
      },
      {
        name: "sectionHeight",
        type: "number",
        default: "300",
        required: false,
        description: "Minimum height in vh units allocated per item",
      },
    ],
    code: STICKY_REVEAL_CODE,
  },
  {
    slug: "horizontal-scroll",
    name: "Horizontal Scroll",
    category: "scroll",
    description:
      "Converts vertical page scroll into a horizontal-scrolling track using GSAP ScrollTrigger. The section pins itself in place while children scroll horizontally across the screen.",
    tags: ["scroll", "horizontal", "gsap", "scrolltrigger", "pin"],
    props: [
      {
        name: "children",
        type: "ReactNode[]",
        required: true,
        description: "Array of React nodes displayed as horizontal panels",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the outer container",
      },
      {
        name: "itemWidth",
        type: "number",
        default: "400",
        required: false,
        description: "Width in pixels of each child item",
      },
      {
        name: "gap",
        type: "number",
        default: "24",
        required: false,
        description: "Gap in pixels between items",
      },
    ],
    code: HORIZONTAL_SCROLL_CODE,
  },
]
