"use client"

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

export default ScrambleText
