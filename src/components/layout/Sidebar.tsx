"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { registry } from "@/lib/components"
import { useSidebar } from "./SidebarContext"

export function Sidebar() {
  const pathname = usePathname()
  const { isOpen, close } = useSidebar()

  return (
    <>
      {/* Mobile backdrop */}
      <div
        onClick={close}
        className={
          "fixed inset-0 z-30 bg-black/50 md:hidden transition-opacity duration-300 " +
          (isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")
        }
        aria-hidden="true"
      />

      <aside
        className={
          "fixed left-0 top-14 bottom-0 z-40 w-60 overflow-y-auto border-r border-zinc-800/80 bg-[#09090b] " +
          "transition-transform duration-300 ease-in-out " +
          "md:translate-x-0 " +
          (isOpen ? "translate-x-0" : "-translate-x-full")
        }
      >
        <nav className="px-3 py-5 space-y-6">
          {registry.map((category) => (
            <div key={category.slug}>
              <p className="mb-1.5 px-2 text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-600">
                {category.name}
              </p>
              {category.components.length === 0 ? (
                <p className="px-2 py-1 text-[12px] text-zinc-700">
                  Coming soon
                </p>
              ) : (
                <ul className="space-y-0.5">
                  {category.components.map((comp) => {
                    const href = "/" + category.slug + "/" + comp.slug
                    const active = pathname === href
                    return (
                      <li key={comp.slug}>
                        <Link
                          href={href}
                          onClick={close}
                          className={
                            "flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] transition-colors duration-100 " +
                            (active
                              ? "bg-zinc-800/60 text-zinc-100"
                              : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/30")
                          }
                        >
                          {active && (
                            <span className="h-1.5 w-1.5 rounded-full bg-white shrink-0" />
                          )}
                          {comp.name}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          ))}
        </nav>
      </aside>
    </>
  )
}
