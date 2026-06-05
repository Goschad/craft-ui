"use client"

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

export default HorizontalScroll
