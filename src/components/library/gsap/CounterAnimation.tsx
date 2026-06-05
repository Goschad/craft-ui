"use client"

/**
 * CounterAnimation
 * Animates a numeric value from `from` to `to` using GSAP when the element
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

export default CounterAnimation
