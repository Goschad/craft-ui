"use client"

/**
 * CodeSnippet
 * A code block with a copy button, optional filename tab, and line numbers.
 *
 * @prop code            - The code string to display
 * @prop language        - Language label shown in the header (default: "tsx")
 * @prop filename        - Optional filename shown in the header tab
 * @prop className       - Additional CSS classes
 * @prop showLineNumbers - Whether to show line numbers (default: true)
 */

import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

export interface CodeSnippetProps {
  code: string
  language?: string
  filename?: string
  className?: string
  showLineNumbers?: boolean
}

export function CodeSnippet({
  code,
  language = "tsx",
  filename,
  className = "",
  showLineNumbers = true,
}: CodeSnippetProps) {
  const reduce = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const lines = code.split("\n")

  async function copy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className={className}
      style={{
        background: "#09090b",
        border: "1px solid #141416",
        borderRadius: 10,
        overflow: "hidden",
        fontFamily: "monospace",
      }}
    >
      {(filename || language) && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "9px 14px",
            borderBottom: "1px solid #141416",
            background: "#0c0c0e",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex", gap: 5 }}>
              {["#ef4444", "#eab308", "#22c55e"].map((c) => (
                <div key={c} style={{ width: 9, height: 9, borderRadius: "50%", background: c, opacity: 0.5 }} />
              ))}
            </div>
            {filename && (
              <span style={{ fontSize: 12, color: "#52525b" }}>{filename}</span>
            )}
          </div>
          <span style={{ fontSize: 10, color: "#27272a", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            {language}
          </span>
        </div>
      )}

      <div style={{ position: "relative" }}>
        <motion.button
          type="button"
          onClick={copy}
          whileTap={reduce ? {} : { scale: 0.88 }}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            background: "#141416",
            border: "1px solid #1c1c1f",
            borderRadius: 6,
            padding: "5px 9px",
            cursor: "pointer",
            zIndex: 1,
          }}
          aria-label="Copy code"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="copied"
                initial={reduce ? {} : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? {} : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.12 }}
                style={{ fontSize: 11, color: "#22c55e", fontFamily: "sans-serif" }}
              >
                Copied
              </motion.span>
            ) : (
              <motion.svg
                key="copy"
                width="13" height="13" viewBox="0 0 13 13" fill="none"
                initial={reduce ? {} : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? {} : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.12 }}
                style={{ color: "#52525b", display: "block" }}
              >
                <rect x="1" y="4" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                <path d="M4 4V3A1.5 1.5 0 015.5 1.5H10A1.5 1.5 0 0111.5 3V7.5A1.5 1.5 0 0110 9H9" stroke="currentColor" strokeWidth="1.2" />
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.button>

        <div style={{ overflowX: "auto", padding: "14px 0" }}>
          <table style={{ borderSpacing: 0, borderCollapse: "collapse", minWidth: "100%" }}>
            <tbody>
              {lines.map((line, i) => (
                <tr key={i}>
                  {showLineNumbers && (
                    <td style={{
                      padding: "0 14px 0 16px",
                      textAlign: "right",
                      fontSize: 11,
                      color: "#27272a",
                      userSelect: "none",
                      verticalAlign: "top",
                      minWidth: 32,
                      lineHeight: "19px",
                    }}>
                      {i + 1}
                    </td>
                  )}
                  <td style={{
                    padding: "0 52px 0 14px",
                    fontSize: 12,
                    color: "#a1a1aa",
                    lineHeight: "19px",
                    whiteSpace: "pre",
                    verticalAlign: "top",
                  }}>
                    {line || "​"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default CodeSnippet
