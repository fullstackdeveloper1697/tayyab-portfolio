"use client";
import { useState } from "react";
import { highlights, highlightStats } from "@/lib/data";
import { CountTo, Fade, SplitBlur } from "../motion";
import SectionTag from "../SectionTag";
import { IconArrowLeft, IconArrowRight, IconStar } from "../Icons";

const CARD_BG = [
  "radial-gradient(120% 90% at 100% 0%, #00DE51 0%, #0b3b1f 45%, #0d0d0d 100%)",
  "radial-gradient(120% 90% at 0% 0%, #3b82f6 0%, #10213f 50%, #0d0d0d 100%)",
  "radial-gradient(120% 90% at 50% 0%, #a78bfa 0%, #22184a 50%, #0d0d0d 100%)",
];

/**
 * Same layout as the reference testimonials block:
 * title + counters on the left, a framed image card on the right (synced with the slider),
 * then a 300ms sliding quote with fraction pagination and prev/next buttons.
 */
export default function Highlights() {
  const [i, setI] = useState(0);
  const n = highlights.length;
  const slide = { transform: `translate3d(${-i * 100}%,0,0)`, transition: "transform 300ms ease-out" };

  return (
    <section id="highlights" className="py-10 md:py-[60px] lg:py-[72px]">
      <Fade>
        <SectionTag icon={<IconStar width={12} height={12} />}>Career Highlights</SectionTag>
      </Fade>

      {/* heading: title + counters left, synced image card right (wraps below 576px) */}
      <div className="mt-8 flex justify-between gap-x-3 gap-y-6 max-sm:mb-10 max-sm:flex-wrap">
        <div className="min-w-0">
          <SplitBlur className="section-title" parts={["What I’ve", { br: true }, "delivered so far"]} />
          <Fade className="mt-8 flex gap-6">
            {highlightStats.map((s) => (
              <div key={s.label} className="xl:min-w-[165px]">
                <p className="t-h1 font-display font-normal tracking-tighter2 text-white-72">
                  <CountTo to={s.value} speed={1000} />
                  {s.suffix}
                </p>
                <p className="mt-2.5 text-[16px] leading-6 text-white-56">{s.label}</p>
              </div>
            ))}
          </Fade>
        </div>

        <Fade variant="right" className="surface w-full shrink-0 rounded-3xl p-1 sm:w-[244px]">
          <div className="on-dark h-[300px] overflow-hidden rounded-[20px] sm:h-[297px]">
            <div className="flex h-full" style={slide}>
              {highlights.map((h, k) => (
                <div key={h.title} className="flex h-full w-full shrink-0 flex-col justify-end p-5" style={{ background: CARD_BG[k % CARD_BG.length] }}>
                  <span className="font-display text-[64px] font-medium leading-none tracking-tightest text-white">
                    {h.org.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </span>
                  <span className="mt-2 text-[12px] leading-4 text-white-72">{h.org}</span>
                </div>
              ))}
            </div>
          </div>
        </Fade>
      </div>

      {/* quotes: 660px wide and right-aligned from 1200px, 50px inset at 576–767px */}
      <Fade className="relative">
        <div className="overflow-hidden max-xl:mb-4 sm:ml-[50px] md:ml-0 xl:ml-auto xl:max-w-[660px]">
          <svg width="24" height="24" viewBox="0 0 24 24" className="mb-6 text-primary" fill="currentColor" aria-hidden>
            <path d="M3 18V12c0-4 2-6.5 6-7.5l.8 1.8C7.6 7 6.6 8.4 6.5 10.5H10V18zm11 0V12c0-4 2-6.5 6-7.5l.8 1.8c-2.2.7-3.2 2.1-3.3 4.2H21V18z" />
          </svg>
          <div className="flex" style={slide}>
            {highlights.map((h) => (
              <div key={h.title} className="w-full shrink-0 xl:pr-2.5">
                <h5 className="h-display t-h5 mb-6 text-white-72 md:mb-8">{h.text}</h5>
                <p className="mb-1 text-[16px] font-medium leading-6 text-white-72">{h.title}</p>
                <p className="text-[14px] leading-5 text-white-56">{h.org}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-[16px] leading-6 text-white-56 max-xl:mb-4 xl:absolute xl:bottom-0 xl:left-0">
          <span className="text-white-72">{i + 1}</span> / {n}
        </p>
        <div className="flex gap-2 xl:absolute xl:bottom-0 xl:right-0 xl:z-[2]">
          <button
            aria-label="Previous"
            disabled={i === 0}
            onClick={() => setI(i - 1)}
            className="surface grid h-10 w-10 place-items-center rounded-full text-white-40 transition-colors hover:text-primary disabled:opacity-50"
          >
            <IconArrowLeft width={16} height={16} />
          </button>
          <button
            aria-label="Next"
            disabled={i === n - 1}
            onClick={() => setI(i + 1)}
            className="surface grid h-10 w-10 place-items-center rounded-full text-white-40 transition-colors hover:text-primary disabled:opacity-50"
          >
            <IconArrowRight width={16} height={16} />
          </button>
        </div>
      </Fade>
    </section>
  );
}
