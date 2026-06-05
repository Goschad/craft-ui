"use client"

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

export default Tabs
