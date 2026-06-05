"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { CopyButton } from "./CopyButton"

interface PreviewTabsProps {
  previewSlot: React.ReactNode
  code: string
  highlightedHtml: string
  minHeight?: number
}

export function PreviewTabs({
  previewSlot,
  code,
  highlightedHtml,
  minHeight = 380,
}: PreviewTabsProps) {
  const [tab, setTab] = useState<"preview" | "code">("preview")

  return (
    <div className="rounded-xl overflow-hidden border border-zinc-800">
      {/* Content area — both panels rendered, one faded out */}
      <div className="relative bg-[#09090b]" style={{ minHeight }}>
        {/* Preview panel */}
        <div
          className="absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: tab === "preview" ? 1 : 0,
            pointerEvents: tab === "preview" ? "auto" : "none",
          }}
        >
          {previewSlot}
        </div>

        {/* Code panel */}
        <div
          className="absolute inset-0 overflow-y-auto transition-opacity duration-200"
          style={{
            opacity: tab === "code" ? 1 : 0,
            pointerEvents: tab === "code" ? "auto" : "none",
            background: "#161b22",
          }}
        >
          <div
            className="p-5 text-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: highlightedHtml }}
          />
        </div>
      </div>

      {/* Bottom tab bar */}
      <div className="flex items-center justify-between border-t border-zinc-800 bg-zinc-900 px-3 py-2">
        <div className="flex items-center gap-0.5">
          {(["preview", "code"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="relative px-3 py-1.5 text-[11px] font-mono uppercase tracking-widest transition-colors duration-150"
              style={{ color: tab === t ? "#fafafa" : "#52525b" }}
            >
              {tab === t && (
                <motion.div
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-md bg-zinc-800"
                  transition={{ type: "spring", bounce: 0.18, duration: 0.35 }}
                />
              )}
              <span className="relative z-10">
                {t === "preview" ? "Preview" : "Code"}
              </span>
            </button>
          ))}
        </div>

        <div
          className="transition-opacity duration-150"
          style={{
            opacity: tab === "code" ? 1 : 0,
            pointerEvents: tab === "code" ? "auto" : "none",
          }}
        >
          <CopyButton code={code} />
        </div>
      </div>
    </div>
  )
}
