"use client"

import { useReducedMotion as useFramerReducedMotion } from "framer-motion"

export function useReducedMotion(): boolean {
  const value = useFramerReducedMotion()
  return value ?? false
}
