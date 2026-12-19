import { Monitor } from "lucide-react";

export default function ProjectPlaceholder({ title, category, note }) {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-[#E4E2DC] bg-[#F3F1ED] p-6 sm:p-8"
      role="img"
      aria-label={`Architectural preview placeholder for ${title}`}
    >
      {/* Subtle blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E4E2DC 1px, transparent 1px), linear-gradient(to bottom, #E4E2DC 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative z-10 flex flex-col justify-between gap-6">
        <div className="flex items-center justify-between border-b border-[#E4E2DC] pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#C1592E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1E2128]/30" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1E2128]/20" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#525866]">
            {category}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4">
          <div className="rounded-lg border border-[#E4E2DC] bg-white/80 p-4">
            <div className="h-2 w-16 rounded bg-[#C1592E]/30 mb-3" />
            <div className="h-2.5 w-full rounded bg-[#1E2128]/15 mb-2" />
            <div className="h-2.5 w-3/4 rounded bg-[#1E2128]/10" />
          </div>
          <div className="rounded-lg border border-[#E4E2DC] bg-white/80 p-4">
            <div className="h-2 w-20 rounded bg-[#1E2128]/25 mb-3" />
            <div className="h-2.5 w-full rounded bg-[#1E2128]/15 mb-2" />
            <div className="h-2.5 w-2/3 rounded bg-[#1E2128]/10" />
          </div>
          <div className="rounded-lg border border-[#E4E2DC] bg-white/80 p-4">
            <div className="h-2 w-14 rounded bg-[#C1592E]/30 mb-3" />
            <div className="h-2.5 w-full rounded bg-[#1E2128]/15 mb-2" />
            <div className="h-2.5 w-4/5 rounded bg-[#1E2128]/10" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E2DC] pt-4 text-xs text-[#525866]">
          <span className="inline-flex items-center gap-1.5 font-mono">
            <Monitor className="h-3.5 w-3.5 text-[#A64821]" aria-hidden="true" />
            {title} — Visual Preview Placeholder
          </span>
          {note && <span className="text-[#717784]">{note}</span>}
        </div>
      </div>
    </div>
  );
}
