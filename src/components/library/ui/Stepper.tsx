"use client"

/**
 * Stepper
 * An animated step progression indicator with connecting lines and completed/active/future states.
 *
 * @prop steps        - Array of step definitions with title and optional description
 * @prop currentStep  - The current active step index (0-indexed, controlled externally)
 * @prop className    - Additional CSS classes
 * @prop orientation  - Layout direction: "horizontal" (default) or "vertical"
 */

import type { ReactNode } from "react"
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

export default Stepper
