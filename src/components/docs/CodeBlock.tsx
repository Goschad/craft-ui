import { highlightCode } from "@/lib/shiki"
import { CopyButton } from "./CopyButton"

interface CodeBlockProps {
  code: string
  lang?: "tsx" | "typescript" | "bash" | "json"
  showCopy?: boolean
}

export async function CodeBlock({
  code,
  lang = "tsx",
  showCopy = true,
}: CodeBlockProps) {
  const html = await highlightCode(code, lang)

  return (
    <div className="relative rounded-xl overflow-hidden border border-zinc-800">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 border-b border-zinc-800">
        <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500">
          {lang}
        </span>
        {showCopy && <CopyButton code={code} />}
      </div>
      <div
        className="overflow-x-auto p-4 text-sm leading-relaxed"
        style={{ background: "#161b22" }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
