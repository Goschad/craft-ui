"use client"

/**
 * CreepyButton
 * A button with googly eyes that track the cursor and blink on a 3-second loop.
 * The button face rotates on hover, revealing the eyes peering out underneath.
 *
 * Color variants: wrap the button in a container and override the CSS variables
 * --cb-primary5 and --cb-primary6 via inline style to change the button color.
 *
 * @prop children  - Button label text
 * @prop className - Additional CSS classes for the root button element
 * @prop onClick   - Click handler
 */

import React, { useRef, useState } from "react"

export interface CreepyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode
}

const CREEPY_CSS =
  ":root{--cb-hue:223deg;--cb-gray1:hsl(var(--cb-hue) 10% 95%);--cb-primary3:hsl(var(--cb-hue) 90% 75%);--cb-primary5:hsl(var(--cb-hue) 90% 55%);--cb-primary6:hsl(var(--cb-hue) 90% 45%)}" +
  ".creepy-btn{background:#000;border-radius:1.25em;color:var(--cb-gray1);cursor:pointer;min-width:9em;padding:0;border:0;outline:0.1875em solid transparent;font-family:inherit;font-size:1.5rem;position:relative;display:inline-block;transition:outline 0.1s}" +
  ".creepy-btn__cover{background:var(--cb-primary5);box-shadow:0 0 0 0.125em #000 inset;padding:0.5em 1em;border-radius:inherit;display:block;position:relative;z-index:1;transform-origin:1.25em 50%;transition:background var(--cb-trans-dur,0.3s),transform 0.3s cubic-bezier(0.65,0,0.35,1)}" +
  ".creepy-btn__eyes{position:absolute;display:flex;align-items:center;gap:0.375em;right:1em;bottom:0.6em;height:0.75em;z-index:0;pointer-events:none}" +
  ".creepy-btn__eye{animation:cb-blink 3s infinite;background:var(--cb-gray1);border-radius:50%;overflow:hidden;width:0.75em;height:0.75em;position:relative}" +
  ".creepy-btn__pupil{background:#000;border-radius:50%;position:absolute;width:0.375em;height:0.375em;top:50%;left:50%}" +
  ".creepy-btn:hover .creepy-btn__cover{background:var(--cb-primary6);transform:rotate(-12deg);transition-timing-function:cubic-bezier(0.65,0,0.35,1.65)}" +
  ".creepy-btn:active .creepy-btn__cover{transform:rotate(0)}" +
  "@keyframes cb-blink{0%,92%,100%{height:0.75em}96%{height:0}}"

export function CreepyButton({
  children,
  className = "",
  onClick,
  ...props
}: CreepyButtonProps) {
  const eyesRef = useRef<HTMLDivElement>(null)
  const [eyeCoords, setEyeCoords] = useState({ x: 0, y: 0 })

  const translateX = -50 + eyeCoords.x * 50
  const translateY = -50 + eyeCoords.y * 50
  const eyeStyle: React.CSSProperties = {
    transform: "translate(" + translateX + "%, " + translateY + "%)",
  }

  function updateEyes(e: React.MouseEvent<HTMLButtonElement> | React.TouchEvent<HTMLButtonElement>) {
    const userEvent = "touches" in e ? e.touches[0] : e
    if (!eyesRef.current) return
    const rect = eyesRef.current.getBoundingClientRect()
    const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    const dx = userEvent.clientX - center.x
    const dy = userEvent.clientY - center.y
    const angle = Math.atan2(-dy, dx) + Math.PI / 2
    const distance = Math.min(Math.hypot(dx, dy), 200)
    setEyeCoords({
      x: (Math.sin(angle) * distance) / 150,
      y: (Math.cos(angle) * distance) / 100,
    })
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CREEPY_CSS }} />
      <button
        className={"creepy-btn" + (className ? " " + className : "")}
        type="button"
        onClick={onClick}
        onMouseMove={updateEyes}
        onTouchMove={updateEyes}
        onMouseLeave={() => setEyeCoords({ x: 0, y: 0 })}
        {...props}
      >
        <span className="creepy-btn__cover">{children}</span>
        <div ref={eyesRef} className="creepy-btn__eyes">
          <div className="creepy-btn__eye">
            <div className="creepy-btn__pupil" style={eyeStyle} />
          </div>
          <div className="creepy-btn__eye">
            <div className="creepy-btn__pupil" style={eyeStyle} />
          </div>
        </div>
      </button>
    </>
  )
}

export default CreepyButton
