"use client";
import { useEffect, useRef, useState } from "react";
import { about, credentials, timeline } from "@/lib/data";
import { Fade, Scrub, SplitBlur } from "../motion";
import SectionTag from "../SectionTag";
import { IconBriefcase, IconCap, IconUser } from "../Icons";

/** Card that follows the cursor over a list row (scale 0 → 1, 0.3s). */
function HoverCard({ show, x, y, label, sub }: { show: boolean; x: number; y: number; label: string; sub: string }) {
  return (
    <div
      className="on-dark pointer-events-none fixed z-[1000] hidden h-[224px] w-[158px] flex-col justify-end overflow-hidden rounded-xl p-4 md:flex"
      style={{
        left: x + 20,
        top: y + 20,
        transform: show ? "scale(1)" : "scale(0)",
        opacity: show ? 1 : 0,
        transition: "transform .3s ease, opacity .3s ease",
        background: "radial-gradient(120% 90% at 100% 0%, #00DE51 0%, #0b3b1f 45%, #0d0d0d 100%)",
      }}
    >
      <span className="font-display text-[44px] font-semibold leading-none tracking-tightest text-white">{label}</span>
      <span className="mt-2 text-[11px] leading-4 text-white-72">{sub}</span>
    </div>
  );
}

export function About() {
  const [hover, setHover] = useState<{ i: number; x: number; y: number } | null>(null);
  const last = useRef(0);
  const cur = hover ? credentials[hover.i] : credentials[last.current];

  return (
    <section id="about" className="py-10 md:py-[60px] lg:py-[72px]">
      <Fade>
        <SectionTag icon={<IconUser width={12} height={12} />}>About</SectionTag>
      </Fade>
      <SplitBlur className="section-title mt-8" parts={[about.title]} />
      <Scrub from="top" className="mt-8 text-[16px] leading-6 text-white-56">
        {about.paragraphs.map((t, i) => (
          <p key={t} className={i ? "mt-6" : ""}>
            {t}
          </p>
        ))}
      </Scrub>

      <ul className="mt-10 md:mt-[60px] xl:mt-[88px]">
        {credentials.map((c, i) => (
          <li
            key={c.name}
            onMouseMove={(e) => setHover({ i, x: e.clientX, y: e.clientY })}
            onMouseEnter={(e) => {
              last.current = i;
              setHover({ i, x: e.clientX, y: e.clientY });
            }}
            onMouseLeave={() => setHover(null)}
            className="relative flex cursor-pointer justify-between gap-6 border-t border-white-6 pb-6 pt-[23px] transition-all duration-300 last:border-b last:pb-[23px] max-sm:py-5 max-sm:last:pb-5"
          >
            <div>
              <h6 className="h-display t-h6 mb-2 text-white-72">{c.name}</h6>
              <p className="text-[16px] leading-6 text-white-56">{c.issuer}</p>
            </div>
            <h6 className="h-display t-h6 tracking-normal text-white-72">{c.year}</h6>
          </li>
        ))}
      </ul>
      <HoverCard show={!!hover} x={hover?.x ?? 0} y={hover?.y ?? 0} label={cur.year} sub={cur.issuer} />
    </section>
  );
}

export function Experience() {
  const wrap = useRef<HTMLDivElement>(null);
  const [prog, setProg] = useState(0);
  const [active, setActive] = useState<boolean[]>(() => timeline.map(() => false));

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-tl]"));
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress line (scrubbed): starts when top hits 40% of viewport, ends when bottom hits 30%
      setProg(Math.min(1, Math.max(0, (vh * 0.4 - r.top) / (r.height + vh * 0.1))));
      // items become active when their top passes 30% of viewport
      setActive(items.map((it) => it.getBoundingClientRect().top < vh * 0.3));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="education" className="py-10 md:py-[60px] lg:py-[72px]">
      <Fade>
        <SectionTag icon={<IconCap width={12} height={12} />}>Education &amp; Experience</SectionTag>
      </Fade>

      <div ref={wrap} className="relative mt-8">
        {/* track + scrubbed progress */}
        <div className="absolute bottom-0 left-[6px] top-0 w-0.5 bg-white-6 sm:left-[126px]">
          <div className="absolute inset-x-0 top-0 bg-primary" style={{ height: `${prog * 100}%` }} />
        </div>

        {timeline.map((t, i) => (
          <Fade
            key={t.title}
            className={`${i === 0 ? "pt-[30px] sm:pt-[42px]" : ""} ${i < timeline.length - 1 ? "pb-10 sm:pb-[88px]" : ""}`}
          >
            <div data-tl className="flex flex-wrap gap-x-3 gap-y-6 sm:flex-nowrap sm:gap-0">
              {/* mobile: dot + date on one row, content below; desktop: date | dot | content */}
              <p className="order-2 shrink-0 text-[16px] leading-6 text-white-56 sm:order-1 sm:min-w-[120px]">{t.period}</p>
              <div className="relative z-[1] order-1 mt-[5px] aspect-square h-3.5 w-3.5 shrink-0 rounded-full bg-primary shadow-pill sm:order-2 sm:mr-12 sm:mt-[9px]" />
              <div className="order-3 w-full pl-[22px] sm:w-auto sm:flex-1 sm:pl-0">
                <span className="mb-5 grid h-8 w-8 place-items-center rounded-lg surface text-white sm:mb-6">
                  {t.kind === "work" ? <IconBriefcase width={16} height={16} /> : <IconCap width={16} height={16} />}
                </span>
                <p className={`mb-2 text-[16px] font-medium leading-6 transition-all duration-300 ${active[i] ? "text-white" : "text-white-72"}`}>
                  {t.title} at {t.org}
                </p>
                <p className="text-[14px] leading-5 text-white-56">{t.description}</p>
              </div>
            </div>
          </Fade>
        ))}
      </div>
    </section>
  );
}
