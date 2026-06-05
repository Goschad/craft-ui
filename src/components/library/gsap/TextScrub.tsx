"use client"

/**
 * TextScrub
 * Highlights each word in a block of text sequentially as the user scrolls
 * through the element. Words ahead of the scroll position are dim; words
 * at or behind the current position glow at full opacity.
 * Pass a `container` ref when the component lives inside a scrollable element
 * (e.g. a preview box) so scroll tracking stays local to that element.
 *
 * @prop text              - The text string to split into words and scrub
 * @prop className         - Additional CSS classes for the container
 * @prop triggerStart      - Framer Motion scroll offset for when scrubbing begins (default: "start end")
 * @prop triggerEnd        - Framer Motion scroll offset for when scrubbing ends (default: "end start")
 * @prop wordClassName     - Additional CSS classes applied to every word span
 * @prop activeClassName   - Class(es) applied to words at/behind the read-head (default: "opacity-100")
 * @prop inactiveClassName - Class(es) applied to words ahead of the read-head (default: "opacity-20")
 * @prop container         - Optional ref to the scrollable ancestor element
 */

import { useRef } from "react"
import type { RefObject } from "react"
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
  container?: RefObject<HTMLElement>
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
  container,
}: TextScrubProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    container: container,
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

export default TextScrub
