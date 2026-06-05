import type { ComponentMeta } from "@/types/component"

const STAGGER_REVEAL_CODE = `"use client"

/**
 * StaggerReveal
 * Animates a list of text items in with a staggered fade-and-slide using GSAP ScrollTrigger.
 * Items enter sequentially when the container scrolls into view.
 *
 * @prop items          - Array of strings to display
 * @prop className      - Additional CSS classes for the container
 * @prop itemClassName  - Additional CSS classes applied to each item
 * @prop stagger        - Delay between each item's animation start in seconds (default: 0.08)
 * @prop duration       - Per-item animation duration in seconds (default: 0.7)
 * @prop y              - Starting vertical offset in pixels (default: 40)
 * @prop delay          - Delay before the entire group starts in seconds (default: 0)
 */

import { useRef, useEffect } from "react"
import { useReducedMotion } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export interface StaggerRevealProps {
  items: string[]
  className?: string
  itemClassName?: string
  stagger?: number
  duration?: number
  y?: number
  delay?: number
}

export function StaggerReveal({
  items,
  className = "",
  itemClassName = "",
  stagger = 0.08,
  duration = 0.7,
  y = 40,
  delay = 0,
}: StaggerRevealProps) {
  const reduce = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduce || !containerRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stagger-item",
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration,
          stagger,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            once: true,
          },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [reduce, items, stagger, duration, y, delay])

  return (
    <div
      ref={containerRef}
      className={"relative" + (className ? " " + className : "")}
    >
      {items.map((item, i) => (
        <div
          key={i}
          className={"stagger-item" + (itemClassName ? " " + itemClassName : "")}
          style={reduce ? undefined : { opacity: 0 }}
        >
          {item}
        </div>
      ))}
    </div>
  )
}

export default StaggerReveal`

const COUNTER_ANIMATION_CODE = `"use client"

/**
 * CounterAnimation
 * Animates a numeric value from \`from\` to \`to\` using GSAP when the element
 * scrolls into view. Supports prefix/suffix strings and decimal precision.
 *
 * @prop to         - Target number to count up (or down) to
 * @prop from       - Starting number (default: 0)
 * @prop duration   - Animation duration in seconds (default: 2)
 * @prop className  - Additional CSS classes for the span element
 * @prop prefix     - Text prepended to the number, e.g. "$" (default: "")
 * @prop suffix     - Text appended to the number, e.g. "%" (default: "")
 * @prop decimals   - Number of decimal places to display (default: 0)
 * @prop easing     - GSAP easing string (default: "power2.out")
 */

import { useRef, useEffect } from "react"
import { useReducedMotion } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export interface CounterAnimationProps {
  to: number
  from?: number
  duration?: number
  className?: string
  prefix?: string
  suffix?: string
  decimals?: number
  easing?: string
}

export function CounterAnimation({
  to,
  from = 0,
  duration = 2,
  className = "",
  prefix = "",
  suffix = "",
  decimals = 0,
  easing = "power2.out",
}: CounterAnimationProps) {
  const reduce = useReducedMotion()
  const displayRef = useRef<HTMLSpanElement>(null)
  const valueRef = useRef({ n: from })

  useEffect(() => {
    if (!displayRef.current) return

    if (reduce) {
      displayRef.current.textContent = prefix + to.toFixed(decimals) + suffix
      return
    }

    valueRef.current.n = from

    const ctx = gsap.context(() => {
      gsap.to(valueRef.current, {
        n: to,
        duration,
        ease: easing,
        scrollTrigger: {
          trigger: displayRef.current,
          start: "top 85%",
          once: true,
        },
        onUpdate: () => {
          if (displayRef.current) {
            displayRef.current.textContent =
              prefix + valueRef.current.n.toFixed(decimals) + suffix
          }
        },
      })
    })

    return () => ctx.revert()
  }, [reduce, to, from, duration, prefix, suffix, decimals, easing])

  return (
    <span ref={displayRef} className={className}>
      {prefix + from.toFixed(decimals) + suffix}
    </span>
  )
}

export default CounterAnimation`

const PATH_DRAW_CODE = `"use client"

/**
 * PathDraw
 * Animates an SVG path being drawn (stroke-dashoffset technique) using GSAP
 * when the element enters the viewport. Supports looping and custom easing.
 *
 * @prop path         - SVG path \`d\` attribute string
 * @prop className    - Additional CSS classes for the SVG element
 * @prop color        - Stroke color (default: "#ffffff")
 * @prop strokeWidth  - Stroke width in SVG units (default: 2)
 * @prop duration     - Draw animation duration in seconds (default: 2)
 * @prop width        - SVG viewBox / rendered width in pixels (default: 200)
 * @prop height       - SVG viewBox / rendered height in pixels (default: 100)
 * @prop ease         - GSAP easing string (default: "power2.inOut")
 * @prop loop         - If true, the draw animation repeats and yoyos (default: false)
 */

import { useRef, useEffect } from "react"
import { useReducedMotion } from "framer-motion"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export interface PathDrawProps {
  path: string
  className?: string
  color?: string
  strokeWidth?: number
  duration?: number
  width?: number
  height?: number
  ease?: string
  loop?: boolean
}

export function PathDraw({
  path,
  className = "",
  color = "#ffffff",
  strokeWidth = 2,
  duration = 2,
  width = 200,
  height = 100,
  ease = "power2.inOut",
  loop = false,
}: PathDrawProps) {
  const reduce = useReducedMotion()
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    if (!pathRef.current) return

    const el = pathRef.current
    const length = el.getTotalLength()

    el.style.strokeDasharray = length + " " + length

    if (reduce) {
      el.style.strokeDashoffset = "0"
      return
    }

    el.style.strokeDashoffset = String(length)

    const ctx = gsap.context(() => {
      gsap.to(el, {
        strokeDashoffset: 0,
        duration,
        ease,
        repeat: loop ? -1 : 0,
        yoyo: loop,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: !loop,
        },
      })
    })

    return () => ctx.revert()
  }, [reduce, path, duration, ease, loop])

  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox={"0 0 " + width + " " + height}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        d={path}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default PathDraw`

const TEXT_SCRUB_CODE = `"use client"

/**
 * TextScrub
 * Highlights each word in a block of text sequentially as the user scrolls
 * through the element. Words ahead of the scroll position are dim; words
 * at or behind the current position glow at full opacity.
 *
 * @prop text              - The text string to split into words and scrub
 * @prop className         - Additional CSS classes for the container
 * @prop triggerStart      - Framer Motion scroll offset for when scrubbing begins (default: "start end")
 * @prop triggerEnd        - Framer Motion scroll offset for when scrubbing ends (default: "end start")
 * @prop wordClassName     - Additional CSS classes applied to every word span
 * @prop activeClassName   - Class(es) applied to words at/behind the read-head (default: "opacity-100")
 * @prop inactiveClassName - Class(es) applied to words ahead of the read-head (default: "opacity-20")
 */

import { useRef } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  MotionValue,
} from "framer-motion"

export interface TextScrubProps {
  text: string
  className?: string
  triggerStart?: string
  triggerEnd?: string
  wordClassName?: string
  activeClassName?: string
  inactiveClassName?: string
}

interface WordProps {
  word: string
  index: number
  total: number
  scrollYProgress: MotionValue<number>
  wordClassName: string
  activeClassName: string
  inactiveClassName: string
}

function Word({
  word,
  index,
  total,
  scrollYProgress,
  wordClassName,
  activeClassName,
  inactiveClassName,
}: WordProps) {
  const start = index / total
  const end = (index + 1) / total

  const opacity = useTransform(
    scrollYProgress,
    [start - 0.05, start, end, end + 0.05],
    [0.2, 1, 1, 0.2]
  )

  return (
    <motion.span
      className={
        "inline-block mr-[0.25em]" + (wordClassName ? " " + wordClassName : "")
      }
      style={{ opacity }}
    >
      {word}
    </motion.span>
  )
}

export function TextScrub({
  text,
  className = "",
  triggerStart = "start end",
  triggerEnd = "end start",
  wordClassName = "",
  activeClassName = "opacity-100",
  inactiveClassName = "opacity-20",
}: TextScrubProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [triggerStart as never, triggerEnd as never],
  })

  const words = text.split(" ").filter((w) => w.length > 0)

  if (reduce) {
    return (
      <div className={"relative" + (className ? " " + className : "")}>
        {words.map((word, i) => (
          <span
            key={i}
            className={
              "inline-block mr-[0.25em]" +
              (wordClassName ? " " + wordClassName : "") +
              " " +
              activeClassName
            }
          >
            {word}
          </span>
        ))}
      </div>
    )
  }

  return (
    <div
      ref={ref}
      className={"relative" + (className ? " " + className : "")}
    >
      {words.map((word, i) => (
        <Word
          key={i}
          word={word}
          index={i}
          total={words.length}
          scrollYProgress={scrollYProgress}
          wordClassName={wordClassName}
          activeClassName={activeClassName}
          inactiveClassName={inactiveClassName}
        />
      ))}
    </div>
  )
}

export default TextScrub`

export const gsapRegistry: ComponentMeta[] = [
  {
    slug: "stagger-reveal",
    name: "Stagger Reveal",
    category: "gsap",
    description:
      "Animates a list of text items with a staggered fade-and-slide entrance using GSAP ScrollTrigger. All items fire together when the container enters the viewport, offset by a configurable stagger delay.",
    tags: ["gsap", "animation", "stagger", "scroll", "reveal"],
    props: [
      {
        name: "items",
        type: "string[]",
        required: true,
        description: "Array of strings to display and animate",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the container",
      },
      {
        name: "itemClassName",
        type: "string",
        required: false,
        description: "Additional CSS classes applied to each item",
      },
      {
        name: "stagger",
        type: "number",
        default: "0.08",
        required: false,
        description: "Delay between each item's animation start in seconds",
      },
      {
        name: "duration",
        type: "number",
        default: "0.7",
        required: false,
        description: "Per-item animation duration in seconds",
      },
      {
        name: "y",
        type: "number",
        default: "40",
        required: false,
        description: "Starting vertical offset in pixels",
      },
      {
        name: "delay",
        type: "number",
        default: "0",
        required: false,
        description: "Delay before the entire group starts animating in seconds",
      },
    ],
    code: STAGGER_REVEAL_CODE,
  },
  {
    slug: "counter-animation",
    name: "Counter Animation",
    category: "gsap",
    description:
      "Animates a number from a start value to a target value using GSAP when it scrolls into view. Supports prefix/suffix text, decimal precision, and custom easing.",
    tags: ["gsap", "counter", "number", "animation", "scroll"],
    props: [
      {
        name: "to",
        type: "number",
        required: true,
        description: "Target number to count up (or down) to",
      },
      {
        name: "from",
        type: "number",
        default: "0",
        required: false,
        description: "Starting number",
      },
      {
        name: "duration",
        type: "number",
        default: "2",
        required: false,
        description: "Animation duration in seconds",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the span element",
      },
      {
        name: "prefix",
        type: "string",
        default: '""',
        required: false,
        description: 'Text prepended to the number, e.g. "$"',
      },
      {
        name: "suffix",
        type: "string",
        default: '""',
        required: false,
        description: 'Text appended to the number, e.g. "%"',
      },
      {
        name: "decimals",
        type: "number",
        default: "0",
        required: false,
        description: "Number of decimal places to display",
      },
      {
        name: "easing",
        type: "string",
        default: '"power2.out"',
        required: false,
        description: "GSAP easing string",
      },
    ],
    code: COUNTER_ANIMATION_CODE,
  },
  {
    slug: "path-draw",
    name: "Path Draw",
    category: "gsap",
    description:
      "Animates an SVG path being drawn using the stroke-dashoffset technique with GSAP ScrollTrigger. Supports looping, custom easing, and any valid SVG path.",
    tags: ["gsap", "svg", "path", "draw", "animation", "stroke"],
    props: [
      {
        name: "path",
        type: "string",
        required: true,
        description: "SVG path d attribute string",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the SVG element",
      },
      {
        name: "color",
        type: "string",
        default: '"#ffffff"',
        required: false,
        description: "Stroke color",
      },
      {
        name: "strokeWidth",
        type: "number",
        default: "2",
        required: false,
        description: "Stroke width in SVG units",
      },
      {
        name: "duration",
        type: "number",
        default: "2",
        required: false,
        description: "Draw animation duration in seconds",
      },
      {
        name: "width",
        type: "number",
        default: "200",
        required: false,
        description: "SVG viewBox and rendered width in pixels",
      },
      {
        name: "height",
        type: "number",
        default: "100",
        required: false,
        description: "SVG viewBox and rendered height in pixels",
      },
      {
        name: "ease",
        type: "string",
        default: '"power2.inOut"',
        required: false,
        description: "GSAP easing string",
      },
      {
        name: "loop",
        type: "boolean",
        default: "false",
        required: false,
        description: "If true, the draw animation repeats and yoyos indefinitely",
      },
    ],
    code: PATH_DRAW_CODE,
  },
  {
    slug: "text-scrub",
    name: "Text Scrub",
    category: "gsap",
    description:
      "Scrubs through a block of text word by word as the user scrolls, lighting up each word at full opacity while keeping the rest dim. Driven by Framer Motion scroll progress.",
    tags: ["scroll", "text", "scrub", "animation", "framer-motion", "opacity"],
    props: [
      {
        name: "text",
        type: "string",
        required: true,
        description: "The text string to split into words and scrub",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the container",
      },
      {
        name: "triggerStart",
        type: "string",
        default: '"start end"',
        required: false,
        description: "Scroll offset string for when scrubbing begins",
      },
      {
        name: "triggerEnd",
        type: "string",
        default: '"end start"',
        required: false,
        description: "Scroll offset string for when scrubbing ends",
      },
      {
        name: "wordClassName",
        type: "string",
        default: '""',
        required: false,
        description: "Additional CSS classes applied to every word span",
      },
      {
        name: "activeClassName",
        type: "string",
        default: '"opacity-100"',
        required: false,
        description: "Class(es) applied to words at or behind the read-head",
      },
      {
        name: "inactiveClassName",
        type: "string",
        default: '"opacity-20"',
        required: false,
        description: "Class(es) applied to words ahead of the read-head",
      },
    ],
    code: TEXT_SCRUB_CODE,
  },
]
