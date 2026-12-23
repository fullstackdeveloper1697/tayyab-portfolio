import type { Project } from "@/lib/data";

/** Generated cover art for a project (no external images needed).
 *  To use a real screenshot, add `image` to the project and render <img> here instead. */
export default function ProjectCover({ p, compact = false }: { p: Project; compact?: boolean }) {
  const light = p.name.startsWith("Velora");
  const fg = light ? "#151515" : "#ffffff";
  return (
    <div className="noise relative h-full w-full overflow-hidden" style={{ background: p.bg }}>
      {/* glow */}
      <div
        className="absolute -right-20 -top-24 h-80 w-80 rounded-full opacity-50 blur-3xl"
        style={{ background: p.accent }}
      />
      {/* giant word */}
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center font-display font-semibold leading-none tracking-tightest"
        style={{ color: fg, fontSize: compact ? "clamp(48px,12vw,96px)" : "clamp(56px,11vw,132px)", opacity: 0.95 }}
      >
        {p.word}
      </div>
      {/* browser mock */}
      {!compact && (
        <div
          className="absolute bottom-0 left-1/2 h-[34%] w-[72%] -translate-x-1/2 translate-y-[18%] rounded-t-2xl border backdrop-blur-md"
          style={{ borderColor: light ? "rgba(0,0,0,.12)" : "rgba(255,255,255,.14)", background: light ? "rgba(255,255,255,.55)" : "rgba(255,255,255,.06)" }}
        >
          <div className="flex items-center gap-1.5 px-4 py-3">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-2 w-2 rounded-full" style={{ background: light ? "rgba(0,0,0,.25)" : "rgba(255,255,255,.3)" }} />
            ))}
            <span className="ml-3 h-2 w-28 rounded-full" style={{ background: light ? "rgba(0,0,0,.12)" : "rgba(255,255,255,.12)" }} />
          </div>
          <div className="grid grid-cols-3 gap-3 px-4">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-16 rounded-lg" style={{ background: i === 1 ? p.accent : light ? "rgba(0,0,0,.08)" : "rgba(255,255,255,.08)", opacity: i === 1 ? 0.8 : 1 }} />
            ))}
          </div>
        </div>
      )}
      <span
        className="absolute left-5 top-5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide"
        style={{ color: fg, background: light ? "rgba(0,0,0,.08)" : "rgba(255,255,255,.1)" }}
      >
        {p.short}
      </span>
    </div>
  );
}
