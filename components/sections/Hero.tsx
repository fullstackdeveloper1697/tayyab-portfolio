"use client";
import { useEffect, useRef, useState } from "react";
import { companies, counters, profile } from "@/lib/data";
import { CountTo, Fade, SplitBlur } from "../motion";

const RIBBON =
  "M-10 250 C 120 260, 210 200, 300 150 C 390 100, 470 40, 520 70 C 575 105, 520 200, 455 190 C 390 180, 430 70, 520 60 C 610 50, 650 120, 720 90";

function Ribbon() {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    el.querySelectorAll("path").forEach((p) => p.style.setProperty("--len", String(p.getTotalLength())));
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-drawn");
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative aspect-[708/293]">
      <svg ref={svg} viewBox="0 0 708 293" className="scribble absolute inset-0 h-full w-full overflow-visible" fill="none" aria-hidden>
        <defs>
          <linearGradient id="rib" x1="0" y1="0" x2="708" y2="293" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00DE51" stopOpacity="0" />
            <stop offset=".25" stopColor="#00DE51" />
            <stop offset=".7" stopColor="#1BFF6E" />
            <stop offset="1" stopColor="#008F34" />
          </linearGradient>
          <filter id="ribGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <path d={RIBBON} stroke="#00DE51" strokeOpacity=".35" strokeWidth="46" strokeLinecap="round" filter="url(#ribGlow)" />
        <path d={RIBBON} stroke="url(#rib)" strokeWidth="34" strokeLinecap="round" />
      </svg>

      {/* rotating badge (10s per turn) */}
      <div className="absolute left-0 top-1/2 h-[150px] w-[150px] -translate-y-1/2 sm:left-[43%] sm:top-[-54px] sm:h-[166px] sm:w-[166px] sm:translate-y-0">
        <svg viewBox="0 0 166 166" className="h-full w-full animate-[spin_10s_linear_infinite]">
          <defs>
            <path id="circle" d="M83 83 m-62 0 a62 62 0 1 1 124 0 a62 62 0 1 1 -124 0" />
          </defs>
          <circle cx="83" cy="83" r="80" style={{ fill: "rgb(var(--bg))", stroke: "rgb(var(--fg) / .12)" }} />
          <text style={{ fill: "rgb(var(--fg))" }} fontSize="13" fontWeight="600" letterSpacing="3.2" className="font-sans uppercase">
            <textPath href="#circle">Full Stack • Developer • Since 2019 •</textPath>
          </text>
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid h-[84px] w-[84px] place-items-center rounded-full bg-primary font-display text-[15px] font-semibold tracking-tighter2 text-black">
            MTayyab
          </span>
        </div>
      </div>
    </div>
  );
}

/** Highlight pills grow their background 300ms after the headline is 80% into view. */
function useHighlightPills(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const check = () => {
      root.querySelectorAll<HTMLElement>(".hl:not(.active)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.8 && r.bottom > 0) setTimeout(() => el.classList.add("active"), 300);
      });
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [ref]);
}

/** Infinite logo slider at 50px/s, pauses on hover. */
function Marquee() {
  const track = useRef<HTMLDivElement>(null);
  const [dur, setDur] = useState(40);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const set = () => setDur(el.scrollWidth / 4 / 50); // one copy of the list per cycle
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);
  const items = [...companies, ...companies, ...companies, ...companies];
  return (
    <div className="marquee-wrap marquee-mask mt-8 overflow-hidden">
      <div
        ref={track}
        className="marquee-track flex w-max gap-7"
        style={{ animation: `marquee4 ${dur}s linear infinite` }}
      >
        {items.map((c, i) => (
          <span key={i} className="flex h-[25px] items-center gap-2 whitespace-nowrap font-display text-[18px] font-bold leading-none tracking-tighter2 text-white">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-white-8 text-[10px] text-white-72">
              {c.split(" ").map((w) => w[0]).slice(0, 2).join("")}
            </span>
            {c}
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee4{from{transform:translate3d(0,0,0)}to{transform:translate3d(-25%,0,0)}}`}</style>
    </div>
  );
}

export default function Hero() {
  const titleWrap = useRef<HTMLDivElement>(null);
  useHighlightPills(titleWrap);

  return (
    <section id="home" className="py-10 md:py-[60px] lg:py-[72px]">
      <Fade className="flex items-center gap-5">
        <span className="grid h-12 shrink-0 place-items-center rounded-full bg-white px-3.5 font-display text-[15px] font-medium tracking-tighter2 text-ink">
          MTayyab
        </span>
        <div>
          <p className="text-[16px] leading-6 text-white">{profile.name}</p>
          <p className="text-[14px] leading-5 text-white/50">{profile.role}</p>
        </div>
      </Fade>

      <div ref={titleWrap}>
        <SplitBlur
          as="h1"
          className="h-display t-h1 mb-[30px] mt-[30px] sm:mb-[63px] lg:mt-[43px]"
          parts={[
            "I’m building",
            { text: "scalable", className: "hl" },
            { br: true, className: "hidden xl:block" },
            { text: "web apps", className: "hl hl-2" },
            "that",
            { br: true, className: "hidden xl:block" },
            "people rely on",
          ]}
        />
      </div>

      <Ribbon />

      <Fade className="relative mt-[30px] flex gap-6 sm:-mt-[65px]">
        {counters.map((c) => (
          <div key={c.label}>
            <p className="t-h1 font-display font-normal tracking-tighter2">
              <CountTo to={c.value} speed={1000} />
              {c.suffix}
            </p>
            <p className="mt-2.5 text-[14px] leading-5 text-white-56">{c.label}</p>
          </div>
        ))}
      </Fade>

      <div className="mt-[84px]">
        <p className="flex items-center gap-2 text-[14px] leading-5 text-white">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9s1.3-6.4 3.8-9z" />
          </svg>
          Where I&apos;ve worked &amp; trained (2015-26©)
        </p>
        <Marquee />
      </div>
    </section>
  );
}
