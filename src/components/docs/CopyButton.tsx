"use client"

import { useState, useCallback } from "react"

interface CopyButtonProps {
  code: string
}

export function CopyButton({ code }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard write failed silently
    }
  }, [code])

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors duration-150 ease-out"
      style={{
        background: copied ? "rgba(34, 197, 94, 0.1)" : "rgba(255,255,255,0.05)",
        color: copied ? "#4ade80" : "#a1a1aa",
        border: copied ? "1px solid rgba(34,197,94,0.3)" : "1px solid rgba(255,255,255,0.06)",
      }}
      aria-label={copied ? "Copied" : "Copy code"}
    >
      {copied ? (
        <>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Copied
        </>
      ) : (
        <>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <rect x="4" y="4" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.2" />
            <path d="M2 8H1a1 1 0 01-1-1V1a1 1 0 011-1h6a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          Copy
        </>
      )}
    </button>
  )
}
