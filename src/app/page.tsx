import Link from "next/link"
import { registry } from "@/lib/components"

export default function HomePage() {
  const totalComponents = registry.reduce(
    (acc, cat) => acc + cat.components.length,
    0
  )

  return (
    <div className="px-6 pb-24">
      {/* Hero */}
      <div className="py-16 border-b border-zinc-800/60">
        <div className="max-w-2xl">
          <p className="mb-4 text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-600">
            Component Library
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-100 leading-[1.15] mb-4">
            UI components worth copying.
          </h1>
          <p className="text-zinc-400 leading-relaxed max-w-lg">
            {totalComponents} production-ready components across {registry.length} categories.
            Each one self-contained, animated, and built for real interfaces.
          </p>
        </div>
      </div>

      {/* Categories grid */}
      <div className="py-10">
        <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3 bg-zinc-800/40 rounded-xl overflow-hidden border border-zinc-800/40">
          {registry.map((category) => {
            const hasComponents = category.components.length > 0
            const firstSlug =
              hasComponents
                ? "/" + category.slug + "/" + category.components[0].slug
                : null

            const Card = (
              <div
                className={
                  "group relative bg-[#09090b] p-6 transition-colors duration-150 " +
                  (hasComponents ? "hover:bg-zinc-900/80" : "")
                }
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={
                      "flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-mono " +
                      (hasComponents
                        ? "border-zinc-700 text-zinc-400"
                        : "border-zinc-800 text-zinc-700")
                    }
                  >
                    {category.components.length}
                  </div>
                  {!hasComponents && (
                    <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-700 border border-zinc-800 px-2 py-0.5 rounded">
                      soon
                    </span>
                  )}
                  {hasComponents && (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      className="text-zinc-700 group-hover:text-zinc-400 transition-colors"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 7h10M8 3l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
                <h2
                  className={
                    "text-base font-semibold tracking-tight mb-1.5 " +
                    (hasComponents ? "text-zinc-100" : "text-zinc-600")
                  }
                >
                  {category.name}
                </h2>
                <p
                  className={
                    "text-[13px] leading-relaxed " +
                    (hasComponents ? "text-zinc-500" : "text-zinc-700")
                  }
                >
                  {category.description}
                </p>
              </div>
            )

            return firstSlug ? (
              <Link key={category.slug} href={firstSlug} className="block">
                {Card}
              </Link>
            ) : (
              <div key={category.slug}>{Card}</div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
