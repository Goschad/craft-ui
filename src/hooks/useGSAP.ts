"use client"

import { useGSAP as useGSAPBase } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import type { RefObject } from "react"

gsap.registerPlugin(ScrollTrigger)

export function useGSAP(
  callback: (context: gsap.Context) => void,
  deps: unknown[] = [],
  scope?: RefObject<Element>
) {
  return useGSAPBase(
    () => {
      const ctx = gsap.context(callback)
      return () => ctx.revert()
    },
    { scope, dependencies: deps }
  )
}

export { gsap, ScrollTrigger }
