"use client"

import Link from "next/link"
import { useSidebar } from "./SidebarContext"

export function Header() {
  const { isOpen, toggle } = useSidebar()

  return (
    <header className="fixed left-0 right-0 top-0 z-50 h-14 border-b border-zinc-800/80 bg-[#09090b]/95 backdrop-blur-sm">
      <div className="flex h-full items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          {/* Mobile sidebar toggle */}
          <button
            onClick={toggle}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex md:hidden items-center justify-center w-8 h-8 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 transition-colors"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              className="transition-opacity duration-150"
            >
              {isOpen ? (
                /* X icon */
                <path
                  d="M3 3L13 13M13 3L3 13"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                /* Hamburger icon */
                <>
                  <line x1="2" y1="5" x2="14" y2="5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="2" y1="11" x2="14" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>

          <Link
            href="/"
            className="flex items-center gap-2.5 text-zinc-100 transition-opacity hover:opacity-75"
            aria-label="Home"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <rect x="1" y="1" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.9" />
              <rect x="10" y="1" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.5" />
              <rect x="1" y="10" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.5" />
              <rect x="10" y="10" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.2" />
            </svg>
            <span className="text-sm font-semibold tracking-tight">
              craft<span className="text-zinc-500">/ui</span>
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[11px] font-mono text-zinc-600 uppercase tracking-widest hidden sm:block">
            components
          </span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-300 transition-colors text-[12px]"
            aria-label="GitHub"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  )
}
