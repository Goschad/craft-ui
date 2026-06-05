"use client"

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

export default TypingText
