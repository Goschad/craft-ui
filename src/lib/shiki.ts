import { createHighlighter, type Highlighter } from "shiki"

let highlighterPromise: Promise<Highlighter> | null = null

function getHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["github-dark-dimmed"],
      langs: ["tsx", "typescript", "bash", "json"],
    })
  }
  return highlighterPromise
}

export async function highlightCode(
  code: string,
  lang: "tsx" | "typescript" | "bash" | "json" = "tsx"
): Promise<string> {
  const hl = await getHighlighter()
  return hl.codeToHtml(code, {
    lang,
    theme: "github-dark-dimmed",
  })
}
