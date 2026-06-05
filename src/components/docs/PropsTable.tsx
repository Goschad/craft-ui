import type { PropDefinition } from "@/types/component"

interface PropsTableProps {
  props: PropDefinition[]
}

export function PropsTable({ props }: PropsTableProps) {
  if (props.length === 0) return null

  return (
    <div>
      <h2 className="mb-4 text-sm font-semibold text-zinc-100 uppercase tracking-widest">
        Props
      </h2>
      <div className="rounded-xl overflow-hidden border border-zinc-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900">
              <th className="px-4 py-2.5 text-left text-[11px] font-mono uppercase tracking-widest text-zinc-500 font-normal">
                Prop
              </th>
              <th className="px-4 py-2.5 text-left text-[11px] font-mono uppercase tracking-widest text-zinc-500 font-normal">
                Type
              </th>
              <th className="px-4 py-2.5 text-left text-[11px] font-mono uppercase tracking-widest text-zinc-500 font-normal">
                Default
              </th>
              <th className="px-4 py-2.5 text-left text-[11px] font-mono uppercase tracking-widest text-zinc-500 font-normal">
                Description
              </th>
            </tr>
          </thead>
          <tbody>
            {props.map((prop, i) => (
              <tr
                key={prop.name}
                className={
                  i < props.length - 1 ? "border-b border-zinc-800/60" : ""
                }
              >
                <td className="px-4 py-3 align-top">
                  <span className="font-mono text-[13px] text-zinc-100">
                    {prop.name}
                  </span>
                  {prop.required && (
                    <span className="ml-1.5 text-[10px] text-rose-400">*</span>
                  )}
                </td>
                <td className="px-4 py-3 align-top">
                  <span className="font-mono text-[12px] text-sky-400">
                    {prop.type}
                  </span>
                </td>
                <td className="px-4 py-3 align-top">
                  {prop.default !== undefined ? (
                    <span className="font-mono text-[12px] text-zinc-400">
                      {prop.default}
                    </span>
                  ) : (
                    <span className="text-[12px] text-zinc-600">-</span>
                  )}
                </td>
                <td className="px-4 py-3 align-top text-[13px] text-zinc-400 leading-relaxed">
                  {prop.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
