import type { ComponentMeta } from "@/types/component"
import { PreviewWrapper } from "./PreviewWrapper"
import { PreviewTabs } from "./PreviewTabs"
import { PropsTable } from "./PropsTable"
import { highlightCode } from "@/lib/shiki"

interface ComponentPageProps {
  meta: ComponentMeta
}

export async function ComponentPage({ meta }: ComponentPageProps) {
  const highlightedHtml = await highlightCode(meta.code, "tsx")

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-6 py-10 pb-24">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[11px] font-mono text-zinc-400 uppercase tracking-widest">
            {meta.category}
          </span>
          {meta.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-zinc-800/60 px-2 py-0.5 text-[11px] font-mono text-zinc-600 uppercase tracking-widest"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-100">
          {meta.name}
        </h1>
        <p className="max-w-xl text-zinc-400 leading-relaxed">{meta.description}</p>
      </div>

      {/* Preview / Code tabs */}
      <PreviewTabs
        previewSlot={<PreviewWrapper slug={meta.slug} />}
        code={meta.code}
        highlightedHtml={highlightedHtml}
      />

      {/* Props */}
      <PropsTable props={meta.props} />
    </div>
  )
}
