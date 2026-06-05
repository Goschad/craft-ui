import type { ComponentMeta } from "@/types/component"

const TAG_CODE = `"use client"

/**
 * Tag
 * A chip/tag component with animated entry and removal, supporting color tints and variants.
 *
 * @prop children   - Tag label content
 * @prop onRemove   - Optional callback to remove the tag; renders an × button when provided
 * @prop className  - Additional CSS classes
 * @prop color      - Optional hex color used as a tint for background, border, and text
 * @prop variant    - Visual style: "solid" (default) or "outline"
 */

import type { ReactNode } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

export interface TagProps {
  children: ReactNode
  onRemove?: () => void
  className?: string
  color?: string
  variant?: "solid" | "outline"
}

export function Tag({
  children,
  onRemove,
  className = "",
  color,
  variant = "solid",
}: TagProps) {
  const reduce = useReducedMotion()

  const baseClass =
    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium "

  const variantClass =
    variant === "outline"
      ? "bg-transparent text-zinc-400 border border-zinc-700"
      : "bg-zinc-800 text-zinc-200 border border-zinc-700"

  const colorStyle = color
    ? {
        background: color + "20",
        border: "1px solid " + color + "40",
        color: color,
      }
    : {}

  const initial = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }
  const animate = reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }
  const exit = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8, x: -8 }

  return (
    <motion.div
      layout
      initial={initial}
      animate={animate}
      exit={exit}
      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
      className={baseClass + variantClass + " " + className}
      style={colorStyle}
    >
      <span>{children}</span>
      {onRemove && (
        <motion.span
          whileHover={{ scale: 1.2 }}
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
          style={{ cursor: "pointer", opacity: 0.6, lineHeight: 1 }}
          className="hover:opacity-100 transition-opacity select-none"
          aria-label="Remove tag"
        >
          ×
        </motion.span>
      )}
    </motion.div>
  )
}

export interface TagGroupProps {
  children: ReactNode
  className?: string
}

export function TagGroup({ children, className = "" }: TagGroupProps) {
  return (
    <div className={"flex flex-wrap gap-2 " + className}>
      <AnimatePresence>{children}</AnimatePresence>
    </div>
  )
}

export default Tag`

const TABS_CODE = `"use client"

/**
 * Tabs
 * A tabbed interface with a sliding animated indicator (underline or pill) and animated content transitions.
 *
 * @prop tabs        - Array of tab definitions with id, label, and content
 * @prop defaultTab  - The id of the tab to show initially (defaults to first tab)
 * @prop className   - Additional CSS classes
 * @prop variant     - Indicator style: "underline" (default) or "pill"
 */

import type { ReactNode } from "react"
import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

export interface TabItem {
  id: string
  label: string
  content: ReactNode
}

export interface TabsProps {
  tabs: TabItem[]
  defaultTab?: string
  className?: string
  variant?: "underline" | "pill"
}

export function Tabs({
  tabs,
  defaultTab,
  className = "",
  variant = "underline",
}: TabsProps) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState<string>(defaultTab ?? tabs[0]?.id ?? "")

  const isUnderline = variant === "underline"

  const listClass = isUnderline
    ? "relative flex border-b border-zinc-800"
    : "relative flex gap-1 p-1 bg-zinc-900 rounded-xl"

  const contentInitial = reduce ? { opacity: 0 } : { opacity: 0, y: 6 }
  const contentAnimate = reduce ? { opacity: 1 } : { opacity: 1, y: 0 }
  const contentExit = reduce ? { opacity: 0 } : { opacity: 0, y: -6 }

  return (
    <div className={"w-full " + className}>
      <div className={listClass} role="tablist">
        {tabs.map((tab) => {
          const isActive = active === tab.id
          return (
            <motion.button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(tab.id)}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.1 }}
              className={
                "relative px-4 py-2.5 text-sm font-medium transition-colors " +
                (isActive ? "text-zinc-100" : "text-zinc-500 hover:text-zinc-300")
              }
              style={{ position: "relative" }}
            >
              {isUnderline ? (
                <>
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="tab-underline"
                      className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-white rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 40 }}
                    />
                  )}
                </>
              ) : (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="tab-pill"
                      className="absolute inset-0 bg-zinc-700 rounded-lg"
                      transition={{ type: "spring", stiffness: 400, damping: 40 }}
                    />
                  )}
                  <span style={{ position: "relative", zIndex: 1 }}>{tab.label}</span>
                </>
              )}
            </motion.button>
          )
        })}
      </div>

      <div className="mt-4 text-zinc-400 text-sm leading-relaxed">
        <AnimatePresence mode="wait">
          {tabs.map(
            (tab) =>
              tab.id === active && (
                <motion.div
                  key={tab.id}
                  initial={contentInitial}
                  animate={contentAnimate}
                  exit={contentExit}
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                >
                  {tab.content}
                </motion.div>
              )
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Tabs`

const ACCORDION_CODE = `"use client"

/**
 * Accordion
 * A vertically expanding/collapsing accordion with animated height and a rotating chevron indicator.
 *
 * @prop items        - Array of accordion items with id, title, and content
 * @prop multiple     - Whether multiple items can be open simultaneously (default: false)
 * @prop className    - Additional CSS classes
 * @prop defaultOpen  - Array of item ids that are open by default (default: [])
 */

import type { ReactNode } from "react"
import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

export interface AccordionItem {
  id: string
  title: string
  content: ReactNode
}

export interface AccordionProps {
  items: AccordionItem[]
  multiple?: boolean
  className?: string
  defaultOpen?: string[]
}

export function Accordion({
  items,
  multiple = false,
  className = "",
  defaultOpen = [],
}: AccordionProps) {
  const reduce = useReducedMotion()
  const [openIds, setOpenIds] = useState<string[]>(defaultOpen)

  function toggle(id: string) {
    if (multiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
      )
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]))
    }
  }

  return (
    <div className={"w-full " + className}>
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id)
        const isLast = index === items.length - 1

        return (
          <div
            key={item.id}
            className={isLast ? "" : "border-b border-zinc-800/60"}
          >
            <motion.button
              onClick={() => toggle(item.id)}
              whileTap={{ scale: 0.99 }}
              className="w-full flex items-center justify-between px-0 py-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-medium text-zinc-100">{item.title}</span>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                style={{ flexShrink: 0, marginLeft: "0.5rem" }}
                className="text-zinc-400"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 4l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>
            </motion.button>

            {reduce ? (
              isOpen && (
                <div className="pb-4 text-sm text-zinc-400 leading-relaxed">
                  {item.content}
                </div>
              )
            ) : (
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <div className="pb-4 text-sm text-zinc-400 leading-relaxed">
                      {item.content}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default Accordion`

const STEPPER_CODE = `"use client"

/**
 * Stepper
 * An animated step progression indicator with connecting lines and completed/active/future states.
 *
 * @prop steps        - Array of step definitions with title and optional description
 * @prop currentStep  - The current active step index (0-indexed, controlled externally)
 * @prop className    - Additional CSS classes
 * @prop orientation  - Layout direction: "horizontal" (default) or "vertical"
 */

import { motion, useReducedMotion } from "framer-motion"

export interface StepItem {
  title: string
  description?: string
}

export interface StepperProps {
  steps: StepItem[]
  currentStep: number
  className?: string
  orientation?: "horizontal" | "vertical"
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2 6l3 3 5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Stepper({
  steps,
  currentStep,
  className = "",
  orientation = "horizontal",
}: StepperProps) {
  const reduce = useReducedMotion()

  if (orientation === "vertical") {
    return (
      <div className={"flex flex-col " + className}>
        {steps.map((step, i) => {
          const completed = i < currentStep
          const active = i === currentStep
          const isLast = i === steps.length - 1

          const circleAnimate = {
            backgroundColor: completed ? "#ffffff" : "transparent",
            borderColor: completed ? "#ffffff" : active ? "#ffffff" : "#3f3f46",
            color: completed ? "#000000" : active ? "#ffffff" : "#52525b",
          }

          return (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <motion.div
                  animate={circleAnimate}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 300, damping: 30 }
                  }
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    border: "2px solid",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {completed ? (
                    <CheckIcon />
                  ) : (
                    <span className="text-xs font-mono">{i + 1}</span>
                  )}
                </motion.div>

                {!isLast && (
                  <div
                    style={{
                      width: 1,
                      flexGrow: 1,
                      minHeight: 24,
                      background: "#27272a",
                      position: "relative",
                      marginTop: 4,
                      marginBottom: 4,
                    }}
                  >
                    <motion.div
                      animate={{ scaleY: completed ? 1 : 0 }}
                      initial={{ scaleY: 0 }}
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { duration: 0.5, ease: [0.23, 1, 0.32, 1] }
                      }
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: "#ffffff",
                        transformOrigin: "top",
                      }}
                    />
                  </div>
                )}
              </div>

              <div className={"pb-6 " + (isLast ? "" : "")}>
                <p
                  className={
                    "text-sm font-medium " +
                    (active || completed ? "text-zinc-100" : "text-zinc-500")
                  }
                >
                  {step.title}
                </p>
                {step.description && (
                  <p className="text-xs text-zinc-500 mt-0.5 leading-relaxed">
                    {step.description}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className={"w-full " + className}>
      <div className="flex items-center">
        {steps.map((step, i) => {
          const completed = i < currentStep
          const active = i === currentStep
          const isLast = i === steps.length - 1

          const circleAnimate = {
            backgroundColor: completed ? "#ffffff" : "transparent",
            borderColor: completed ? "#ffffff" : active ? "#ffffff" : "#3f3f46",
            color: completed ? "#000000" : active ? "#ffffff" : "#52525b",
          }

          return (
            <div
              key={i}
              className={"flex items-center " + (isLast ? "" : "flex-1")}
            >
              <div className="flex flex-col items-center">
                <motion.div
                  animate={circleAnimate}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 300, damping: 30 }
                  }
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    border: "2px solid",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {completed ? (
                    <CheckIcon />
                  ) : (
                    <span className="text-xs font-mono">{i + 1}</span>
                  )}
                </motion.div>
                <span
                  className={
                    "text-xs mt-1.5 text-center whitespace-nowrap " +
                    (active || completed ? "text-zinc-100" : "text-zinc-500")
                  }
                >
                  {step.title}
                </span>
              </div>

              {!isLast && (
                <div
                  className="flex-1 mx-2"
                  style={{
                    height: 1,
                    background: "#27272a",
                    position: "relative",
                    marginBottom: 20,
                  }}
                >
                  <motion.div
                    animate={{ scaleX: completed ? 1 : 0 }}
                    initial={{ scaleX: 0 }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { duration: 0.5, ease: [0.23, 1, 0.32, 1] }
                    }
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: "#ffffff",
                      transformOrigin: "left",
                    }}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Stepper`

export const uiNavigationRegistry: ComponentMeta[] = [
  {
    slug: "tag",
    name: "Tag",
    category: "ui",
    description:
      "A chip/tag component with animated entry and removal. Supports solid and outline variants, optional hex color tints, and a TagGroup wrapper with AnimatePresence for smooth sibling reflow when tags are removed.",
    tags: ["tag", "chip", "badge", "removable", "animation", "framer-motion"],
    props: [
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Tag label content",
      },
      {
        name: "onRemove",
        type: "() => void",
        required: false,
        description: "Callback to remove the tag; renders an × button when provided",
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
        required: false,
        description: "Optional hex color used as a tint for background, border, and text",
      },
      {
        name: "variant",
        type: '"solid" | "outline"',
        default: '"solid"',
        required: false,
        description: 'Visual style: "solid" fills with zinc-800, "outline" is transparent with border',
      },
    ],
    code: TAG_CODE,
  },
  {
    slug: "tabs",
    name: "Tabs",
    category: "ui",
    description:
      "A tabbed interface with a shared-layout animated indicator that slides between tabs — underline style uses a bottom border pill, pill style uses a floating background behind the active tab. Content transitions with a subtle vertical fade.",
    tags: ["tabs", "navigation", "layout", "animation", "framer-motion"],
    props: [
      {
        name: "tabs",
        type: "Array<{ id: string; label: string; content: ReactNode }>",
        required: true,
        description: "Array of tab definitions with id, label, and content",
      },
      {
        name: "defaultTab",
        type: "string",
        required: false,
        description: "The id of the tab to show initially (defaults to first tab)",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
      {
        name: "variant",
        type: '"underline" | "pill"',
        default: '"underline"',
        required: false,
        description: 'Indicator style: "underline" shows a bottom border, "pill" shows a floating background',
      },
    ],
    code: TABS_CODE,
  },
  {
    slug: "accordion",
    name: "Accordion",
    category: "ui",
    description:
      "A vertically expanding accordion with smooth height animation using AnimatePresence and a rotating chevron indicator. Supports single or multiple open items simultaneously, and respects reduced motion preferences.",
    tags: ["accordion", "collapse", "expand", "animation", "framer-motion"],
    props: [
      {
        name: "items",
        type: "Array<{ id: string; title: string; content: ReactNode }>",
        required: true,
        description: "Array of accordion items with id, title, and content",
      },
      {
        name: "multiple",
        type: "boolean",
        default: "false",
        required: false,
        description: "Whether multiple items can be open simultaneously",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
      {
        name: "defaultOpen",
        type: "string[]",
        default: "[]",
        required: false,
        description: "Array of item ids that are open by default",
      },
    ],
    code: ACCORDION_CODE,
  },
  {
    slug: "stepper",
    name: "Stepper",
    category: "ui",
    description:
      "A controlled step progression indicator with animated circle states (completed/active/future) and animated connecting lines that fill as steps are completed. Supports horizontal and vertical orientations.",
    tags: ["stepper", "steps", "progress", "wizard", "animation", "framer-motion"],
    props: [
      {
        name: "steps",
        type: "Array<{ title: string; description?: string }>",
        required: true,
        description: "Array of step definitions with title and optional description",
      },
      {
        name: "currentStep",
        type: "number",
        required: true,
        description: "The current active step index (0-indexed, controlled externally)",
      },
      {
        name: "className",
        type: "string",
        required: false,
        description: "Additional CSS classes",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        default: '"horizontal"',
        required: false,
        description: 'Layout direction: "horizontal" places steps in a row, "vertical" stacks them',
      },
    ],
    code: STEPPER_CODE,
  },
]
