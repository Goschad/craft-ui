"use client"

/**
 * GlitchImage
 * Image component with RGB channel-split glitch effect on hover.
 *
 * @prop src       - Image source URL
 * @prop alt       - Accessible alt text for the image
 * @prop className - Additional CSS classes for the root element
 * @prop width     - Image width in pixels
 * @prop height    - Image height in pixels
 * @prop intensity - Pixel offset intensity for channel splitting (default: 8)
 * @prop channels  - Whether to render RGB channel layers (default: true)
 */

import { useId } from "react"
import { motion, useReducedMotion } from "framer-motion"

export interface GlitchImageProps {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  intensity?: number
  channels?: boolean
}

export function GlitchImage({
  src,
  alt,
  className = "",
  width,
  height,
  intensity = 8,
  channels = true,
}: GlitchImageProps) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, "")
  const animId = "glitch-" + uid

  if (reduce || !channels) {
    return (
      <div
        className={"relative overflow-hidden" + (className ? " " + className : "")}
        style={{ display: "inline-block" }}
      >
        <img src={src} alt={alt} width={width} height={height} style={{ display: "block" }} />
      </div>
    )
  }

  const keyframesCSS =
    "@keyframes " +
    animId +
    "-red { 0%,100%{transform:translateX(0)} 20%{transform:translateX(" +
    intensity +
    "px)} 60%{transform:translateX(-" +
    intensity +
    "px)} 80%{transform:translateX(" +
    Math.round(intensity / 2) +
    "px)} }" +
    "@keyframes " +
    animId +
    "-cyan { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-" +
    intensity +
    "px)} 60%{transform:translateX(" +
    intensity +
    "px)} 80%{transform:translateX(-" +
    Math.round(intensity / 2) +
    "px)} }"

  return (
    <motion.div
      className={"relative overflow-hidden" + (className ? " " + className : "")}
      style={{ display: "inline-block" }}
      whileHover="glitch"
      initial="rest"
    >
      <style>{keyframesCSS}</style>

      <img src={src} alt={alt} width={width} height={height} style={{ display: "block" }} />

      {/* Red channel */}
      <motion.div
        aria-hidden="true"
        variants={{
          rest: { opacity: 0 },
          glitch: { opacity: 0.7 },
        }}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url(" + src + ")",
          backgroundSize: "cover",
          backgroundPosition: "center",
          mixBlendMode: "screen",
          filter: "saturate(3) hue-rotate(0deg)",
          animation: "none",
        }}
        whileHover={{
          opacity: 0.7,
        }}
        transition={{ duration: 0.1 }}
      >
        <motion.div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url(" + src + ")",
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "screen",
            filter: "saturate(3) hue-rotate(0deg)",
          }}
          variants={{
            rest: { x: 0 },
            glitch: {
              x: [0, intensity, -intensity, Math.round(intensity / 2), 0],
              transition: { duration: 0.4, repeat: Infinity, ease: "linear" },
            },
          }}
        />
      </motion.div>

      {/* Cyan channel */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url(" + src + ")",
          backgroundSize: "cover",
          backgroundPosition: "center",
          mixBlendMode: "screen",
          filter: "saturate(3) hue-rotate(180deg)",
        }}
        variants={{
          rest: { opacity: 0, x: 0 },
          glitch: {
            opacity: 0.7,
            x: [0, -intensity, intensity, -Math.round(intensity / 2), 0],
            transition: {
              opacity: { duration: 0.1 },
              x: { duration: 0.4, repeat: Infinity, ease: "linear" },
            },
          },
        }}
      />
    </motion.div>
  )
}

export default GlitchImage
