"use client"

/**
 * Avatar
 * A stacked avatar group that spreads apart on hover to reveal all avatars.
 *
 * @prop avatars    - Array of avatar objects with src, alt, initials, and color
 * @prop size       - Avatar diameter in pixels (default: 40)
 * @prop max        - Maximum number of avatars to show before +N badge (default: 5)
 * @prop gap        - Overlap gap in pixels (default: 8)
 * @prop className  - Additional CSS classes
 */

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface AvatarItem {
  src?: string
  alt: string
  initials?: string
  color?: string
}

export interface AvatarProps {
  avatars: AvatarItem[]
  size?: number
  max?: number
  gap?: number
  className?: string
}

export function Avatar({
  avatars,
  size = 40,
  max = 5,
  gap = 8,
  className = "",
}: AvatarProps) {
  const reduce = useReducedMotion()
  const [hovered, setHovered] = useState(false)

  const visible = avatars.slice(0, max)
  const overflow = avatars.length - max
  const containerWidth = (visible.length - 1) * (size - gap) + size

  return (
    <div
      className={className}
      style={{
        position: "relative",
        display: "inline-flex",
        height: size,
        width: containerWidth,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {visible.map((avatar, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            left: i * (size - gap),
            zIndex: visible.length - i,
          }}
          animate={{ x: reduce ? 0 : hovered ? i * 4 : 0 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 25,
            delay: i * 0.03,
          }}
        >
          <div
            style={{
              width: size,
              height: size,
              borderRadius: "50%",
              overflow: "hidden",
              border: "2px solid",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: avatar.color || "#3f3f46",
              fontSize: size * 0.35,
              fontWeight: 600,
              userSelect: "none",
            }}
            className="border-zinc-950 text-zinc-100"
            title={avatar.alt}
          >
            {avatar.src ? (
              <img
                src={avatar.src}
                alt={avatar.alt}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              <span>{avatar.initials || avatar.alt.charAt(0).toUpperCase()}</span>
            )}
          </div>
        </motion.div>
      ))}
      {overflow > 0 && (
        <div
          style={{
            position: "absolute",
            left: visible.length * (size - gap),
            zIndex: 0,
            width: size,
            height: size,
            borderRadius: "50%",
            border: "2px solid",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: size * 0.3,
            fontWeight: 600,
          }}
          className="border-zinc-950 bg-zinc-800 text-zinc-400"
        >
          {"+" + overflow}
        </div>
      )}
    </div>
  )
}

export default Avatar
