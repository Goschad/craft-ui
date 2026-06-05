import type { ComponentMeta } from "@/types/component"

const SCRAMBLE_TEXT_CODE = `"use client"

/**
 * ScrambleText
 * Scrambles characters on mount and loops, revealing the real text progressively.
 *
 * @prop text         - The real text to reveal
 * @prop className    - Additional CSS classes
 * @prop speed        - Interval between scramble ticks in ms (default: 40)
 * @prop revealSpeed  - Characters revealed per tick (default: 0.6)
 * @prop chars        - Character pool used for scrambling
 * @prop loop         - Whether to restart the scramble after finishing (default: true)
 * @prop loopDelay    - Delay in ms before restarting (default: 2000)
 */

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"

export interface ScrambleTextProps {
  text: string
  className?: string
  speed?: number
  revealSpeed?: number
  chars?: string
  loop?: boolean
  loopDelay?: number
}

const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*"

export function ScrambleText({
  text,
  className = "",
  speed = 40,
  revealSpeed = 0.6,
  chars = DEFAULT_CHARS,
  loop = true,
  loopDelay = 2000,
}: ScrambleTextProps) {
  const reduce = useReducedMotion()
  const [displayText, setDisplayText] = useState(text)
  const frameRef = useRef(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (reduce) {
      setDisplayText(text)
      return
    }

    function scramble() {
      frameRef.current = 0
      if (intervalRef.current) clearInterval(intervalRef.current)

      intervalRef.current = setInterval(() => {
        frameRef.current += revealSpeed
        const frame = frameRef.current
        let output = ""
        for (let i = 0; i < text.length; i++) {
          if (text[i] === " ") {
            output += " "
          } else if (i < frame) {
            output += text[i]
          } else {
            output += chars[Math.floor(Math.random() * chars.length)]
          }
        }
        setDisplayText(output)

        if (frame >= text.length) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          setDisplayText(text)
          if (loop) {
            timeoutRef.current = setTimeout(scramble, loopDelay)
          }
        }
      }, speed)
    }

    scramble()

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [text, speed, revealSpeed, chars, loop, loopDelay, reduce])

  function handleMouseEnter() {
    if (reduce || loop) return
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    frameRef.current = 0

    intervalRef.current = setInterval(() => {
      frameRef.current += revealSpeed
      const frame = frameRef.current
      let output = ""
      for (let i = 0; i < text.length; i++) {
        if (text[i] === " ") {
          output += " "
        } else if (i < frame) {
          output += text[i]
        } else {
          output += chars[Math.floor(Math.random() * chars.length)]
        }
      }
      setDisplayText(output)

      if (frame >= text.length) {
        if (intervalRef.current) clearInterval(intervalRef.current)
        setDisplayText(text)
      }
    }, speed)
  }

  return (
    <span
      aria-label={text}
      onMouseEnter={handleMouseEnter}
      className={"font-mono " + className}
    >
      {displayText}
    </span>
  )
}

export default ScrambleText`

const REVEAL_ON_SCROLL_CODE = `"use client"

/**
 * RevealOnScroll
 * Splits text into words and reveals them with a staggered slide-up animation on scroll.
 * Pass a \`viewportRoot\` ref when the component lives inside a scrollable container
 * (e.g. a preview box) so useInView tracks that element instead of the window.
 *
 * @prop children      - The text content to reveal (string)
 * @prop className     - Additional CSS classes for the wrapper
 * @prop stagger       - Delay between each word animation (default: 0.08)
 * @prop duration      - Animation duration per word (default: 0.6)
 * @prop once          - Whether to animate only once (default: true)
 * @prop threshold     - Viewport amount before triggering (default: 0.3)
 * @prop viewportRoot  - Optional ref to a scrollable ancestor element
 */

import type { RefObject } from "react"
import { useRef } from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"

export interface RevealOnScrollProps {
  children: string
  className?: string
  stagger?: number
  duration?: number
  once?: boolean
  threshold?: number
  viewportRoot?: RefObject<Element>
}

interface WordProps {
  word: string
  index: number
  stagger: number
  duration: number
  once: boolean
  threshold: number
  viewportRoot?: RefObject<Element>
  reduce: boolean | null
}

function Word({
  word,
  index,
  stagger,
  duration,
  once,
  threshold,
  viewportRoot,
  reduce,
}: WordProps) {
  const ref = useRef<HTMLSpanElement>(null)

  const isInView = useInView(ref, {
    root: viewportRoot,
    amount: threshold,
    once,
  })

  return (
    <span
      ref={ref}
      style={{
        display: "inline-block",
        overflow: "hidden",
        marginRight: "0.25em",
      }}
    >
      <motion.span
        style={{ display: "inline-block" }}
        animate={
          reduce
            ? { y: 0, opacity: 1 }
            : {
                y: isInView ? 0 : "110%",
                opacity: isInView ? 1 : 0,
              }
        }
        transition={
          reduce
            ? { duration: 0 }
            : {
                duration,
                delay: index * stagger,
                ease: [0.23, 1, 0.32, 1],
              }
        }
      >
        {word}
      </motion.span>
    </span>
  )
}

export function RevealOnScroll({
  children,
  className = "",
  stagger = 0.08,
  duration = 0.6,
  once = true,
  threshold = 0.3,
  viewportRoot,
}: RevealOnScrollProps) {
  const reduce = useReducedMotion()
  const words = children.split(" ")

  return (
    <span aria-label={children} className={className} style={{ display: "inline" }}>
      {words.map((word, i) => (
        <Word
          key={i}
          word={word}
          index={i}
          stagger={stagger}
          duration={duration}
          once={once}
          threshold={threshold}
          viewportRoot={viewportRoot}
          reduce={reduce}
        />
      ))}
    </span>
  )
}

export default RevealOnScroll`

const GRADIENT_TEXT_CODE = `"use client"

/**
 * GradientText
 * Renders text with an animated shifting gradient fill.
 *
 * @prop children   - Text or inline content
 * @prop className  - Additional CSS classes
 * @prop colors     - Gradient color stops
 * @prop speed      - Seconds per full gradient cycle (default: 4)
 * @prop animate    - Whether to animate the gradient (default: true)
 * @prop direction  - Gradient direction: "left" | "right" | "diagonal" (default: "right")
 */

import type { ReactNode } from "react"
import { useReducedMotion } from "framer-motion"

export interface GradientTextProps {
  children: ReactNode
  className?: string
  colors?: string[]
  speed?: number
  animate?: boolean
  direction?: "left" | "right" | "diagonal"
}

const DEFAULT_COLORS = ["#38bdf8", "#818cf8", "#a78bfa", "#f472b6"]

const DIRECTION_MAP: Record<string, string> = {
  right: "90deg",
  left: "270deg",
  diagonal: "135deg",
}

export function GradientText({
  children,
  className = "",
  colors = DEFAULT_COLORS,
  speed = 4,
  animate = true,
  direction = "right",
}: GradientTextProps) {
  const reduce = useReducedMotion()

  const deg = DIRECTION_MAP[direction] || "90deg"
  const gradientStops = colors.join(", ")
  const gradient = "linear-gradient(" + deg + ", " + gradientStops + ")"

  const shouldAnimate = animate && !reduce

  const keyframesCSS = "@keyframes gradient-shift { 0% { background-position: 0% center; } 100% { background-position: 200% center; } }"

  const style: React.CSSProperties = {
    background: gradient,
    backgroundSize: "200% auto",
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    display: "inline-block",
  }

  if (shouldAnimate) {
    style.animation = "gradient-shift " + speed + "s linear infinite"
  }

  return (
    <>
      {shouldAnimate && (
        <style dangerouslySetInnerHTML={{ __html: keyframesCSS }} />
      )}
      <span className={className} style={style}>
        {children}
      </span>
    </>
  )
}

export default GradientText`

const TYPING_TEXT_CODE = `"use client"

/**
 * TypingText
 * Types out text character by character, pauses, deletes, then moves to the next string.
 *
 * @prop texts          - A string or array of strings to type through
 * @prop className      - Additional CSS classes
 * @prop speed          - Ms per character when typing (default: 80)
 * @prop deleteSpeed    - Ms per character when deleting (default: 40)
 * @prop pauseDuration  - Ms to pause after fully typed (default: 1500)
 * @prop loop           - Whether to loop through texts (default: true)
 * @prop cursor         - Cursor character (default: "|")
 * @prop cursorClassName - Additional CSS classes for the cursor
 */

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"

export interface TypingTextProps {
  texts: string | string[]
  className?: string
  speed?: number
  deleteSpeed?: number
  pauseDuration?: number
  loop?: boolean
  cursor?: string
  cursorClassName?: string
}

type Phase = "typing" | "pausing" | "deleting"

export function TypingText({
  texts,
  className = "",
  speed = 80,
  deleteSpeed = 40,
  pauseDuration = 1500,
  loop = true,
  cursor = "|",
  cursorClassName = "",
}: TypingTextProps) {
  const reduce = useReducedMotion()
  const textArray = Array.isArray(texts) ? texts : [texts]

  const [displayText, setDisplayText] = useState("")
  const [phase, setPhase] = useState<Phase>("typing")
  const [textIndex, setTextIndex] = useState(0)
  const [cursorVisible, setCursorVisible] = useState(true)

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const cursorIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    cursorIntervalRef.current = setInterval(() => {
      setCursorVisible((v) => !v)
    }, 530)
    return () => {
      if (cursorIntervalRef.current) clearInterval(cursorIntervalRef.current)
    }
  }, [])

  useEffect(() => {
    if (reduce) return

    const currentText = textArray[textIndex] || ""

    if (phase === "typing") {
      if (displayText.length < currentText.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(currentText.slice(0, displayText.length + 1))
        }, speed)
      } else {
        timeoutRef.current = setTimeout(() => {
          setPhase("pausing")
        }, pauseDuration)
      }
    } else if (phase === "pausing") {
      const hasMore = textArray.length > 1 || loop
      if (hasMore) {
        setPhase("deleting")
      }
    } else if (phase === "deleting") {
      if (displayText.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(displayText.slice(0, displayText.length - 1))
        }, deleteSpeed)
      } else {
        const nextIndex = (textIndex + 1) % textArray.length
        if (!loop && nextIndex === 0) return
        setTextIndex(nextIndex)
        setPhase("typing")
      }
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [displayText, phase, textIndex, reduce])

  if (reduce) {
    return (
      <span className={className}>
        {textArray[0]}
        <span className={cursorClassName}>{cursor}</span>
      </span>
    )
  }

  return (
    <span className={className}>
      {displayText}
      <span
        className={cursorClassName}
        style={{ opacity: cursorVisible ? 1 : 0 }}
      >
        {cursor}
      </span>
    </span>
  )
}

export default TypingText`

const SPLIT_TEXT_REVEAL_CODE = `"use client"

/**
 * SplitTextReveal
 * Splits text into words and animates each one up from a clipped overflow on mount.
 *
 * @prop children   - Text content to split and animate
 * @prop className  - Additional CSS classes for the wrapper
 * @prop stagger    - Delay between each word (default: 0.06)
 * @prop duration   - Animation duration per word (default: 0.65)
 * @prop delay      - Initial delay before the first word (default: 0)
 * @prop ease       - Custom cubic-bezier ease array (default: [0.23, 1, 0.32, 1])
 */

import { motion, useReducedMotion } from "framer-motion"

export interface SplitTextRevealProps {
  children: string
  className?: string
  stagger?: number
  duration?: number
  delay?: number
  ease?: number[]
}

export function SplitTextReveal({
  children,
  className = "",
  stagger = 0.06,
  duration = 0.65,
  delay = 0,
  ease = [0.23, 1, 0.32, 1],
}: SplitTextRevealProps) {
  const reduce = useReducedMotion()
  const words = children.split(" ")

  return (
    <span
      aria-label={children}
      className={className}
      style={{ display: "inline" }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          style={{ display: "inline-block", overflow: "hidden", marginRight: "0.25em" }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={{ y: "105%", opacity: 0 }}
            animate={reduce ? { y: 0, opacity: 1 } : { y: 0, opacity: 1 }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    duration,
                    delay: delay + i * stagger,
                    ease,
                  }
            }
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default SplitTextReveal`

export const textRegistry: ComponentMeta[] = [
  {
    slug: "scramble-text",
    name: "Scramble Text",
    category: "text",
    description:
      "Scrambles characters on mount and progressively reveals the real text. Loops automatically and re-triggers on hover when loop is disabled.",
    tags: ["text", "animation", "scramble", "typewriter", "framer-motion"],
    props: [
      {
        name: "text",
        type: "string",
        required: true,
        description: "The real text to reveal",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the wrapper span",
      },
      {
        name: "speed",
        type: "number",
        default: "40",
        required: false,
        description: "Interval between scramble ticks in milliseconds",
      },
      {
        name: "revealSpeed",
        type: "number",
        default: "0.6",
        required: false,
        description: "Number of characters revealed per tick",
      },
      {
        name: "chars",
        type: "string",
        default: '"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*"',
        required: false,
        description: "Character pool used for the scramble effect",
      },
      {
        name: "loop",
        type: "boolean",
        default: "true",
        required: false,
        description: "Whether to restart the scramble after revealing the full text",
      },
      {
        name: "loopDelay",
        type: "number",
        default: "2000",
        required: false,
        description: "Delay in ms before restarting the scramble loop",
      },
    ],
    code: SCRAMBLE_TEXT_CODE,
  },
  {
    slug: "reveal-on-scroll",
    name: "Reveal On Scroll",
    category: "text",
    description:
      "Splits text into words and reveals each word with a staggered slide-up animation when it enters the viewport.",
    tags: ["text", "scroll", "animation", "reveal", "framer-motion"],
    props: [
      {
        name: "children",
        type: "string",
        required: true,
        description: "The text content to split and reveal",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the wrapper",
      },
      {
        name: "stagger",
        type: "number",
        default: "0.08",
        required: false,
        description: "Delay in seconds between each word animation",
      },
      {
        name: "duration",
        type: "number",
        default: "0.6",
        required: false,
        description: "Animation duration per word in seconds",
      },
      {
        name: "once",
        type: "boolean",
        default: "true",
        required: false,
        description: "Whether to animate only once when entering the viewport",
      },
      {
        name: "threshold",
        type: "number",
        default: "0.3",
        required: false,
        description: "Fraction of the element visible before triggering the animation",
      },
    ],
    code: REVEAL_ON_SCROLL_CODE,
  },
  {
    slug: "gradient-text",
    name: "Gradient Text",
    category: "text",
    description:
      "Renders text with a continuously shifting gradient fill. Supports multiple colors, speed control, and direction.",
    tags: ["text", "gradient", "animation", "color", "css"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Text or inline content to display with the gradient",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
      {
        name: "colors",
        type: "string[]",
        default: '["#38bdf8", "#818cf8", "#a78bfa", "#f472b6"]',
        required: false,
        description: "Array of color stops for the gradient",
      },
      {
        name: "speed",
        type: "number",
        default: "4",
        required: false,
        description: "Seconds per full gradient animation cycle",
      },
      {
        name: "animate",
        type: "boolean",
        default: "true",
        required: false,
        description: "Whether to animate the gradient shift",
      },
      {
        name: "direction",
        type: '"left" | "right" | "diagonal"',
        default: '"right"',
        required: false,
        description: "Direction of the gradient flow",
      },
    ],
    code: GRADIENT_TEXT_CODE,
  },
  {
    slug: "typing-text",
    name: "Typing Text",
    category: "text",
    description:
      "Types out one or more strings character by character, pauses, deletes, then advances to the next string in a loop.",
    tags: ["text", "animation", "typewriter", "typing", "loop"],
    props: [
      {
        name: "texts",
        type: "string | string[]",
        required: true,
        description: "A string or array of strings to type through",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
      {
        name: "speed",
        type: "number",
        default: "80",
        required: false,
        description: "Milliseconds per character when typing",
      },
      {
        name: "deleteSpeed",
        type: "number",
        default: "40",
        required: false,
        description: "Milliseconds per character when deleting",
      },
      {
        name: "pauseDuration",
        type: "number",
        default: "1500",
        required: false,
        description: "Milliseconds to pause after fully typing a string",
      },
      {
        name: "loop",
        type: "boolean",
        default: "true",
        required: false,
        description: "Whether to loop through the texts array indefinitely",
      },
      {
        name: "cursor",
        type: "string",
        default: '"|"',
        required: false,
        description: "Cursor character shown after the typed text",
      },
      {
        name: "cursorClassName",
        type: "string",
        default: '""',
        required: false,
        description: "Additional CSS classes for the cursor span",
      },
    ],
    code: TYPING_TEXT_CODE,
  },
  {
    slug: "split-text-reveal",
    name: "Split Text Reveal",
    category: "text",
    description:
      "Splits text into words and animates each word up from a clipped overflow on mount, creating a clean staggered entrance.",
    tags: ["text", "animation", "reveal", "entrance", "framer-motion"],
    props: [
      {
        name: "children",
        type: "string",
        required: true,
        description: "Text content to split and animate",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the wrapper",
      },
      {
        name: "stagger",
        type: "number",
        default: "0.06",
        required: false,
        description: "Delay in seconds between each word animation",
      },
      {
        name: "duration",
        type: "number",
        default: "0.65",
        required: false,
        description: "Animation duration per word in seconds",
      },
      {
        name: "delay",
        type: "number",
        default: "0",
        required: false,
        description: "Initial delay in seconds before the first word animates",
      },
      {
        name: "ease",
        type: "number[]",
        default: "[0.23, 1, 0.32, 1]",
        required: false,
        description: "Custom cubic-bezier ease curve as a 4-number array",
      },
    ],
    code: SPLIT_TEXT_REVEAL_CODE,
  },
  {
    slug: "text-pressure",
    name: "Text Pressure",
    category: "text",
    description:
      "Variable-font text where characters expand in weight, width, and slant as the cursor approaches — a tactile pressure effect powered by CSS font-variation-settings and requestAnimationFrame.",
    tags: ["text", "variable-font", "mouse", "interactive", "typography", "animation"],
    props: [
      {
        name: "text",
        type: "string",
        required: true,
        description: "The string to display, split into individual character spans",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "CSS classes for the container element",
      },
      {
        name: "fontFamily",
        type: "string",
        default: '"Roboto Flex, sans-serif"',
        required: false,
        description: "CSS font-family value — must be a variable font",
      },
      {
        name: "fontUrl",
        type: "string",
        required: false,
        description: "Stylesheet URL to inject for loading the variable font (Google Fonts URL or self-hosted)",
      },
      {
        name: "minWeight",
        type: "number",
        default: "100",
        required: false,
        description: "wght axis value when cursor is far away",
      },
      {
        name: "maxWeight",
        type: "number",
        default: "900",
        required: false,
        description: "wght axis value when cursor is directly over the character",
      },
      {
        name: "minWidth",
        type: "number",
        default: "75",
        required: false,
        description: "wdth axis value when cursor is far (condensed)",
      },
      {
        name: "maxWidth",
        type: "number",
        default: "125",
        required: false,
        description: "wdth axis value when cursor is close (expanded)",
      },
      {
        name: "maxSlant",
        type: "number",
        default: "-10",
        required: false,
        description: "slnt axis target value when cursor is close (negative = italic lean)",
      },
      {
        name: "maxDistance",
        type: "number",
        default: "200",
        required: false,
        description: "Influence radius in pixels — characters beyond this distance stay at minimum values",
      },
      {
        name: "fontSize",
        type: "string",
        default: '"clamp(2rem, 6vw, 5rem)"',
        required: false,
        description: "CSS font-size value for the text",
      },
      {
        name: "color",
        type: "string",
        default: '"#ffffff"',
        required: false,
        description: "Text color",
      },
      {
        name: "flex",
        type: "boolean",
        default: "true",
        required: false,
        description: "Lay out characters in a centered flex row",
      },
    ],
    code: `"use client"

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
          {char === " " ? " " : char}
        </span>
      ))}
    </div>
  )
}

export default TextPressure`,
  },
]
