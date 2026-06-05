"use client"

/**
 * PathDraw
 * Animates an SVG path being drawn (stroke-dashoffset technique) using GSAP
 * when the element enters the viewport. Supports looping and custom easing.
 *
 * @prop path         - SVG path `d` attribute string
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

export default PathDraw
