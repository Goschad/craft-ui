import type { ReactNode } from "react"

interface PreviewCardProps {
  children: ReactNode
  label?: string
  minHeight?: number
}

export function PreviewCard({
  children,
  label = "Preview",
  minHeight = 380,
}: PreviewCardProps) {
  return (
    <div className="rounded-xl overflow-hidden border border-zinc-800">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800">
        <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
          {label}
        </span>
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
        </div>
      </div>
      <div style={{ minHeight }}>{children}</div>
    </div>
  )
}
