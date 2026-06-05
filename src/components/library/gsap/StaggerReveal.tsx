"use client"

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

export default StaggerReveal
