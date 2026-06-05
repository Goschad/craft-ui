import type { ComponentMeta } from "@/types/component"

const BADGE_CODE = '"use client"\n' +
'\n' +
'/**\n' +
' * Badge\n' +
' * A badge with a rotating conic-gradient border animation.\n' +
' *\n' +
' * @prop children     - Badge content\n' +
' * @prop className    - Additional CSS classes\n' +
' * @prop borderWidth  - Border width in pixels (default: 2)\n' +
' * @prop colors       - Array of colors for the conic gradient (default: ["#3b82f6","#8b5cf6","#ec4899","#f97316"])\n' +
' * @prop speed        - Rotation duration in seconds (default: 3)\n' +
' * @prop rounded      - Border radius value (default: "9999px")\n' +
' */\n' +
'\n' +
'import type { ReactNode } from "react"\n' +
'import { motion, useReducedMotion } from "framer-motion"\n' +
'\n' +
'export interface BadgeProps {\n' +
'  children: ReactNode\n' +
'  className?: string\n' +
'  borderWidth?: number\n' +
'  colors?: string[]\n' +
'  speed?: number\n' +
'  rounded?: string\n' +
'}\n' +
'\n' +
'export function Badge({\n' +
'  children,\n' +
'  className = "",\n' +
'  borderWidth = 2,\n' +
'  colors = ["#3b82f6", "#8b5cf6", "#ec4899", "#f97316"],\n' +
'  speed = 3,\n' +
'  rounded = "9999px",\n' +
'}: BadgeProps) {\n' +
'  const reduce = useReducedMotion()\n' +
'\n' +
'  const gradientColors = colors.join(", ")\n' +
'  const conicGradient = "conic-gradient(from 0deg, " + gradientColors + ")"\n' +
'\n' +
'  if (reduce) {\n' +
'    return (\n' +
'      <div\n' +
'        className={className}\n' +
'        style={{\n' +
'          position: "relative",\n' +
'          display: "inline-flex",\n' +
'          overflow: "hidden",\n' +
'          borderRadius: rounded,\n' +
'          padding: borderWidth,\n' +
'          background: conicGradient,\n' +
'        }}\n' +
'      >\n' +
'        <div\n' +
'          style={{\n' +
'            position: "relative",\n' +
'            zIndex: 10,\n' +
'            borderRadius: "inherit",\n' +
'          }}\n' +
'          className="bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-100"\n' +
'        >\n' +
'          {children}\n' +
'        </div>\n' +
'      </div>\n' +
'    )\n' +
'  }\n' +
'\n' +
'  return (\n' +
'    <div\n' +
'      className={className}\n' +
'      style={{\n' +
'        position: "relative",\n' +
'        display: "inline-flex",\n' +
'        overflow: "hidden",\n' +
'        borderRadius: rounded,\n' +
'        padding: borderWidth,\n' +
'      }}\n' +
'    >\n' +
'      <motion.div\n' +
'        aria-hidden="true"\n' +
'        style={{\n' +
'          position: "absolute",\n' +
'          width: "200%",\n' +
'          height: "200%",\n' +
'          top: "-50%",\n' +
'          left: "-50%",\n' +
'          background: conicGradient,\n' +
'        }}\n' +
'        animate={{ rotate: [0, 360] }}\n' +
'        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}\n' +
'      />\n' +
'      <div\n' +
'        style={{\n' +
'          position: "relative",\n' +
'          zIndex: 10,\n' +
'          borderRadius: "inherit",\n' +
'        }}\n' +
'        className="bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-100"\n' +
'      >\n' +
'        {children}\n' +
'      </div>\n' +
'    </div>\n' +
'  )\n' +
'}\n' +
'\n' +
'export default Badge'

const AVATAR_CODE = '"use client"\n' +
'\n' +
'/**\n' +
' * Avatar\n' +
' * A stacked avatar group that spreads apart on hover to reveal all avatars.\n' +
' *\n' +
' * @prop avatars    - Array of avatar objects with src, alt, initials, and color\n' +
' * @prop size       - Avatar diameter in pixels (default: 40)\n' +
' * @prop max        - Maximum number of avatars to show before +N badge (default: 5)\n' +
' * @prop gap        - Overlap gap in pixels (default: 8)\n' +
' * @prop className  - Additional CSS classes\n' +
' */\n' +
'\n' +
'import { useState } from "react"\n' +
'import { motion, useReducedMotion } from "framer-motion"\n' +
'\n' +
'export interface AvatarItem {\n' +
'  src?: string\n' +
'  alt: string\n' +
'  initials?: string\n' +
'  color?: string\n' +
'}\n' +
'\n' +
'export interface AvatarProps {\n' +
'  avatars: AvatarItem[]\n' +
'  size?: number\n' +
'  max?: number\n' +
'  gap?: number\n' +
'  className?: string\n' +
'}\n' +
'\n' +
'export function Avatar({\n' +
'  avatars,\n' +
'  size = 40,\n' +
'  max = 5,\n' +
'  gap = 8,\n' +
'  className = "",\n' +
'}: AvatarProps) {\n' +
'  const reduce = useReducedMotion()\n' +
'  const [hovered, setHovered] = useState(false)\n' +
'\n' +
'  const visible = avatars.slice(0, max)\n' +
'  const overflow = avatars.length - max\n' +
'  const containerWidth = (visible.length - 1) * (size - gap) + size\n' +
'\n' +
'  return (\n' +
'    <div\n' +
'      className={className}\n' +
'      style={{\n' +
'        position: "relative",\n' +
'        display: "inline-flex",\n' +
'        height: size,\n' +
'        width: containerWidth,\n' +
'      }}\n' +
'      onMouseEnter={() => setHovered(true)}\n' +
'      onMouseLeave={() => setHovered(false)}\n' +
'    >\n' +
'      {visible.map((avatar, i) => (\n' +
'        <motion.div\n' +
'          key={i}\n' +
'          style={{\n' +
'            position: "absolute",\n' +
'            left: i * (size - gap),\n' +
'            zIndex: visible.length - i,\n' +
'          }}\n' +
'          animate={{ x: reduce ? 0 : hovered ? i * 4 : 0 }}\n' +
'          transition={{\n' +
'            type: "spring",\n' +
'            stiffness: 300,\n' +
'            damping: 25,\n' +
'            delay: i * 0.03,\n' +
'          }}\n' +
'        >\n' +
'          <div\n' +
'            style={{\n' +
'              width: size,\n' +
'              height: size,\n' +
'              borderRadius: "50%",\n' +
'              overflow: "hidden",\n' +
'              border: "2px solid",\n' +
'              display: "flex",\n' +
'              alignItems: "center",\n' +
'              justifyContent: "center",\n' +
'              backgroundColor: avatar.color || "#3f3f46",\n' +
'              fontSize: size * 0.35,\n' +
'              fontWeight: 600,\n' +
'              userSelect: "none",\n' +
'            }}\n' +
'            className="border-zinc-950 text-zinc-100"\n' +
'            title={avatar.alt}\n' +
'          >\n' +
'            {avatar.src ? (\n' +
'              <img\n' +
'                src={avatar.src}\n' +
'                alt={avatar.alt}\n' +
'                style={{ width: "100%", height: "100%", objectFit: "cover" }}\n' +
'              />\n' +
'            ) : (\n' +
'              <span>{avatar.initials || avatar.alt.charAt(0).toUpperCase()}</span>\n' +
'            )}\n' +
'          </div>\n' +
'        </motion.div>\n' +
'      ))}\n' +
'      {overflow > 0 && (\n' +
'        <div\n' +
'          style={{\n' +
'            position: "absolute",\n' +
'            left: visible.length * (size - gap),\n' +
'            zIndex: 0,\n' +
'            width: size,\n' +
'            height: size,\n' +
'            borderRadius: "50%",\n' +
'            border: "2px solid",\n' +
'            display: "flex",\n' +
'            alignItems: "center",\n' +
'            justifyContent: "center",\n' +
'            fontSize: size * 0.3,\n' +
'            fontWeight: 600,\n' +
'          }}\n' +
'          className="border-zinc-950 bg-zinc-800 text-zinc-400"\n' +
'        >\n' +
'          {"+" + overflow}\n' +
'        </div>\n' +
'      )}\n' +
'    </div>\n' +
'  )\n' +
'}\n' +
'\n' +
'export default Avatar'

const TOOLTIP_CODE = '"use client"\n' +
'\n' +
'/**\n' +
' * Tooltip\n' +
' * A tooltip with smooth spring animation that appears after a configurable delay.\n' +
' *\n' +
' * @prop children   - The trigger element\n' +
' * @prop content    - Tooltip content to display\n' +
' * @prop side       - Which side to show the tooltip on (default: "top")\n' +
' * @prop delay      - Delay before showing in milliseconds (default: 300)\n' +
' * @prop className  - Additional CSS classes for the wrapper\n' +
' */\n' +
'\n' +
'import type { ReactNode } from "react"\n' +
'import { useState, useRef } from "react"\n' +
'import { motion, AnimatePresence, useReducedMotion } from "framer-motion"\n' +
'\n' +
'export interface TooltipProps {\n' +
'  children: ReactNode\n' +
'  content: ReactNode\n' +
'  side?: "top" | "bottom" | "left" | "right"\n' +
'  delay?: number\n' +
'  className?: string\n' +
'}\n' +
'\n' +
'export function Tooltip({\n' +
'  children,\n' +
'  content,\n' +
'  side = "top",\n' +
'  delay = 300,\n' +
'  className = "",\n' +
'}: TooltipProps) {\n' +
'  const reduce = useReducedMotion()\n' +
'  const [visible, setVisible] = useState(false)\n' +
'  const timeoutRef = useRef<ReturnType<typeof setTimeout>>()\n' +
'\n' +
'  function handleMouseEnter() {\n' +
'    timeoutRef.current = setTimeout(() => setVisible(true), delay)\n' +
'  }\n' +
'\n' +
'  function handleMouseLeave() {\n' +
'    clearTimeout(timeoutRef.current)\n' +
'    setVisible(false)\n' +
'  }\n' +
'\n' +
'  const positionStyle: React.CSSProperties = (() => {\n' +
'    if (side === "top") return { bottom: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" }\n' +
'    if (side === "bottom") return { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" }\n' +
'    if (side === "left") return { right: "calc(100% + 8px)", top: "50%", transform: "translateY(-50%)" }\n' +
'    return { left: "calc(100% + 8px)", top: "50%", transform: "translateY(-50%)" }\n' +
'  })()\n' +
'\n' +
'  const initialMotion = (() => {\n' +
'    if (reduce) return { opacity: 0 }\n' +
'    if (side === "top") return { opacity: 0, y: 4 }\n' +
'    if (side === "bottom") return { opacity: 0, y: -4 }\n' +
'    if (side === "left") return { opacity: 0, x: 4 }\n' +
'    return { opacity: 0, x: -4 }\n' +
'  })()\n' +
'\n' +
'  const animateMotion = (() => {\n' +
'    if (side === "left" || side === "right") return { opacity: 1, x: 0 }\n' +
'    return { opacity: 1, y: 0 }\n' +
'  })()\n' +
'\n' +
'  const arrowStyle: React.CSSProperties = (() => {\n' +
'    const base: React.CSSProperties = {\n' +
'      position: "absolute",\n' +
'      width: 6,\n' +
'      height: 6,\n' +
'      backgroundColor: "#27272a",\n' +
'      border: "1px solid #3f3f46",\n' +
'      borderRight: "none",\n' +
'      borderBottom: "none",\n' +
'    }\n' +
'    if (side === "top") return { ...base, bottom: -4, left: "50%", transform: "translateX(-50%) rotate(225deg)" }\n' +
'    if (side === "bottom") return { ...base, top: -4, left: "50%", transform: "translateX(-50%) rotate(45deg)" }\n' +
'    if (side === "left") return { ...base, right: -4, top: "50%", transform: "translateY(-50%) rotate(135deg)" }\n' +
'    return { ...base, left: -4, top: "50%", transform: "translateY(-50%) rotate(315deg)" }\n' +
'  })()\n' +
'\n' +
'  return (\n' +
'    <div\n' +
'      className={className}\n' +
'      style={{ position: "relative", display: "inline-flex" }}\n' +
'      onMouseEnter={handleMouseEnter}\n' +
'      onMouseLeave={handleMouseLeave}\n' +
'    >\n' +
'      {children}\n' +
'      <AnimatePresence>\n' +
'        {visible && (\n' +
'          <motion.div\n' +
'            role="tooltip"\n' +
'            style={{\n' +
'              position: "absolute",\n' +
'              zIndex: 50,\n' +
'              ...positionStyle,\n' +
'            }}\n' +
'            initial={initialMotion}\n' +
'            animate={animateMotion}\n' +
'            exit={{ opacity: 0 }}\n' +
'            transition={{ type: "spring", stiffness: 400, damping: 30 }}\n' +
'          >\n' +
'            <div\n' +
'              style={{ position: "relative" }}\n' +
'              className="bg-zinc-800 border border-zinc-700 text-zinc-100 text-xs rounded-lg px-2.5 py-1.5 whitespace-nowrap"\n' +
'            >\n' +
'              {content}\n' +
'              <div style={arrowStyle} />\n' +
'            </div>\n' +
'          </motion.div>\n' +
'        )}\n' +
'      </AnimatePresence>\n' +
'    </div>\n' +
'  )\n' +
'}\n' +
'\n' +
'export default Tooltip'

const PROGRESS_BAR_CODE = '"use client"\n' +
'\n' +
'/**\n' +
' * ProgressBar\n' +
' * An animated progress bar with an optional shimmer overlay.\n' +
' *\n' +
' * @prop value        - Progress value from 0 to 100\n' +
' * @prop className    - Additional CSS classes\n' +
' * @prop color        - Fill color (default: "#ffffff")\n' +
' * @prop height       - Bar height in pixels (default: 6)\n' +
' * @prop showShimmer  - Whether to show the shimmer overlay (default: true)\n' +
' * @prop label        - Optional label text displayed above the bar\n' +
' * @prop animated     - Whether to animate the fill (default: true)\n' +
' */\n' +
'\n' +
'import { motion, useReducedMotion } from "framer-motion"\n' +
'\n' +
'export interface ProgressBarProps {\n' +
'  value: number\n' +
'  className?: string\n' +
'  color?: string\n' +
'  height?: number\n' +
'  showShimmer?: boolean\n' +
'  label?: string\n' +
'  animated?: boolean\n' +
'}\n' +
'\n' +
'export function ProgressBar({\n' +
'  value,\n' +
'  className = "",\n' +
'  color = "#ffffff",\n' +
'  height = 6,\n' +
'  showShimmer = true,\n' +
'  label,\n' +
'  animated = true,\n' +
'}: ProgressBarProps) {\n' +
'  const reduce = useReducedMotion()\n' +
'\n' +
'  const clampedValue = Math.min(100, Math.max(0, value))\n' +
'  const transitionDuration = reduce || !animated ? 0 : 1.2\n' +
'\n' +
'  return (\n' +
'    <div className={className} style={{ width: "100%" }}>\n' +
'      {label && (\n' +
'        <div\n' +
'          style={{ marginBottom: 6, display: "flex", justifyContent: "space-between" }}\n' +
'          className="text-xs text-zinc-400"\n' +
'        >\n' +
'          <span>{label}</span>\n' +
'          <span>{clampedValue + "%"}</span>\n' +
'        </div>\n' +
'      )}\n' +
'      <div\n' +
'        style={{\n' +
'          position: "relative",\n' +
'          height: height,\n' +
'          borderRadius: 9999,\n' +
'          overflow: "hidden",\n' +
'        }}\n' +
'        className="bg-zinc-800"\n' +
'      >\n' +
'        <motion.div\n' +
'          style={{\n' +
'            position: "absolute",\n' +
'            left: 0,\n' +
'            top: 0,\n' +
'            width: "100%",\n' +
'            height: "100%",\n' +
'            background: color,\n' +
'            borderRadius: "inherit",\n' +
'            transformOrigin: "left",\n' +
'          }}\n' +
'          initial={{ scaleX: 0 }}\n' +
'          animate={{ scaleX: clampedValue / 100 }}\n' +
'          transition={{\n' +
'            duration: transitionDuration,\n' +
'            ease: [0.23, 1, 0.32, 1],\n' +
'          }}\n' +
'        />\n' +
'        {showShimmer && !reduce && (\n' +
'          <motion.div\n' +
'            aria-hidden="true"\n' +
'            style={{\n' +
'              position: "absolute",\n' +
'              inset: 0,\n' +
'              pointerEvents: "none",\n' +
'              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",\n' +
'            }}\n' +
'            animate={{ x: ["-100%", "200%"] }}\n' +
'            transition={{\n' +
'              duration: 1.8,\n' +
'              repeat: Infinity,\n' +
'              ease: "linear",\n' +
'              delay: 0.3,\n' +
'            }}\n' +
'          />\n' +
'        )}\n' +
'      </div>\n' +
'    </div>\n' +
'  )\n' +
'}\n' +
'\n' +
'export default ProgressBar'

const KBD_CODE = '"use client"\n' +
'\n' +
'/**\n' +
' * Kbd\n' +
' * A semantic keyboard key element with a physical press-down effect on tap.\n' +
' *\n' +
' * @prop children   - Key label content\n' +
' * @prop className  - Additional CSS classes\n' +
' * @prop size       - Key size variant: "sm" | "md" | "lg" (default: "md")\n' +
' */\n' +
'\n' +
'import type { ReactNode } from "react"\n' +
'import { useState } from "react"\n' +
'import { motion, useReducedMotion } from "framer-motion"\n' +
'\n' +
'export interface KbdProps {\n' +
'  children: ReactNode\n' +
'  className?: string\n' +
'  size?: "sm" | "md" | "lg"\n' +
'}\n' +
'\n' +
'const SIZE_CLASSES = {\n' +
'  sm: "px-1.5 py-0.5 text-[10px] rounded-[4px]",\n' +
'  md: "px-2 py-1 text-xs rounded-[5px]",\n' +
'  lg: "px-3 py-1.5 text-sm rounded-[6px]",\n' +
'}\n' +
'\n' +
'export function Kbd({\n' +
'  children,\n' +
'  className = "",\n' +
'  size = "md",\n' +
'}: KbdProps) {\n' +
'  const reduce = useReducedMotion()\n' +
'  const [pressed, setPressed] = useState(false)\n' +
'\n' +
'  const sizeClass = SIZE_CLASSES[size]\n' +
'  const baseClass = "bg-zinc-900 text-zinc-200 border border-zinc-700 font-mono inline-flex items-center justify-center select-none"\n' +
'\n' +
'  const boxShadow = pressed\n' +
'    ? "0 0 0 0 transparent"\n' +
'    : "0 2px 0 0 #27272a, 0 3px 0 0 #18181b"\n' +
'\n' +
'  if (reduce) {\n' +
'    return (\n' +
'      <kbd\n' +
'        className={baseClass + " " + sizeClass + (className ? " " + className : "")}\n' +
'        style={{\n' +
'          boxShadow: "0 2px 0 0 #27272a, 0 3px 0 0 #18181b",\n' +
'        }}\n' +
'      >\n' +
'        {children}\n' +
'      </kbd>\n' +
'    )\n' +
'  }\n' +
'\n' +
'  return (\n' +
'    <motion.kbd\n' +
'      className={baseClass + " " + sizeClass + (className ? " " + className : "")}\n' +
'      style={{\n' +
'        boxShadow,\n' +
'        transition: "box-shadow 0.1s ease",\n' +
'      }}\n' +
'      whileTap={{ y: 2 }}\n' +
'      transition={{ duration: 0.1, ease: "easeOut" }}\n' +
'      onMouseDown={() => setPressed(true)}\n' +
'      onMouseUp={() => setPressed(false)}\n' +
'      onMouseLeave={() => setPressed(false)}\n' +
'    >\n' +
'      {children}\n' +
'    </motion.kbd>\n' +
'  )\n' +
'}\n' +
'\n' +
'export default Kbd'

export const uiDisplayRegistry: ComponentMeta[] = [
  {
    slug: "badge",
    name: "Badge",
    category: "ui",
    description:
      "A badge component with a continuously rotating conic-gradient border that cycles through a customizable set of colors.",
    tags: ["badge", "gradient", "border", "animation", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Badge content",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
      {
        name: "borderWidth",
        type: "number",
        default: "2",
        required: false,
        description: "Border width in pixels",
      },
      {
        name: "colors",
        type: "string[]",
        default: '["#3b82f6","#8b5cf6","#ec4899","#f97316"]',
        required: false,
        description: "Array of colors used in the conic gradient border",
      },
      {
        name: "speed",
        type: "number",
        default: "3",
        required: false,
        description: "Rotation animation duration in seconds",
      },
      {
        name: "rounded",
        type: "string",
        default: '"9999px"',
        required: false,
        description: "Border radius of the badge",
      },
    ],
    code: BADGE_CODE,
  },
  {
    slug: "avatar",
    name: "Avatar",
    category: "ui",
    description:
      "A stacked avatar group that fans out with a spring animation on hover, supporting images, initials fallback, and an overflow count badge.",
    tags: ["avatar", "group", "hover", "spring", "framer-motion"],
    props: [
      {
        name: "avatars",
        type: "Array<{ src?: string; alt: string; initials?: string; color?: string }>",
        required: true,
        description: "Array of avatar data objects",
      },
      {
        name: "size",
        type: "number",
        default: "40",
        required: false,
        description: "Avatar diameter in pixels",
      },
      {
        name: "max",
        type: "number",
        default: "5",
        required: false,
        description: "Maximum number of avatars to display before showing +N",
      },
      {
        name: "gap",
        type: "number",
        default: "8",
        required: false,
        description: "Overlap gap between avatars in pixels",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
    ],
    code: AVATAR_CODE,
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    category: "ui",
    description:
      "A tooltip component with a spring-based entrance animation, configurable placement on any side, a show delay, and a directional arrow.",
    tags: ["tooltip", "popup", "spring", "animation", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "The element that triggers the tooltip",
      },
      {
        name: "content",
        type: "ReactNode",
        required: true,
        description: "Content to display inside the tooltip bubble",
      },
      {
        name: "side",
        type: '"top" | "bottom" | "left" | "right"',
        default: '"top"',
        required: false,
        description: "Which side of the trigger to show the tooltip on",
      },
      {
        name: "delay",
        type: "number",
        default: "300",
        required: false,
        description: "Milliseconds to wait before showing the tooltip",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes for the wrapper element",
      },
    ],
    code: TOOLTIP_CODE,
  },
  {
    slug: "progress-bar",
    name: "Progress Bar",
    category: "ui",
    description:
      "An animated progress bar that fills from left to right using scaleX, with a looping shimmer overlay and an optional label.",
    tags: ["progress", "bar", "animation", "shimmer", "framer-motion"],
    props: [
      {
        name: "value",
        type: "number",
        required: true,
        description: "Progress value from 0 to 100",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
      {
        name: "color",
        type: "string",
        default: '"#ffffff"',
        required: false,
        description: "Fill color of the progress bar",
      },
      {
        name: "height",
        type: "number",
        default: "6",
        required: false,
        description: "Height of the bar in pixels",
      },
      {
        name: "showShimmer",
        type: "boolean",
        default: "true",
        required: false,
        description: "Whether to show the animated shimmer overlay",
      },
      {
        name: "label",
        type: "string",
        required: false,
        description: "Optional label displayed above the bar with the percentage",
      },
      {
        name: "animated",
        type: "boolean",
        default: "true",
        required: false,
        description: "Whether to animate the fill on mount",
      },
    ],
    code: PROGRESS_BAR_CODE,
  },
  {
    slug: "kbd",
    name: "Kbd",
    category: "ui",
    description:
      "A semantic keyboard key element with a 3D raised shadow and a physical press-down tap animation that flattens the key.",
    tags: ["kbd", "keyboard", "key", "press", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Key label content",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        default: '"md"',
        required: false,
        description: "Size variant controlling padding, font size, and border radius",
      },
    ],
    code: KBD_CODE,
  },
]
