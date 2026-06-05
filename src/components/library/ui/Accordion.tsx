"use client"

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

export default Accordion
