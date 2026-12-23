"use client";
import { Fragment, useState } from "react";
import { services, type Service } from "@/lib/data";
import { Fade, Scrub } from "../motion";
import SectionTag from "../SectionTag";
import { IconLayers } from "../Icons";

/** Two framed visuals; the second overlaps the first and slides aside on hover (like the reference). */
function ServiceImages({ s }: { s: Service }) {
  const frame = "surface rounded-3xl p-1 transition-all duration-300";
  const inner = "on-dark noise relative grid aspect-[362/220] min-h-[202px] place-items-center overflow-hidden rounded-[20px] border border-black/[.06]";
  return (
    <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className={frame}>
        <div className={inner} style={{ background: s.bg }}>
          <span className="font-display text-[88px] font-medium leading-none tracking-tightest text-white/90">{s.icon}</span>
        </div>
      </div>
      <div className={`${frame} xl:-translate-x-[calc(100%-76px)] xl:group-hover:translate-x-0`}>
        <div className={inner} style={{ background: s.bg, filter: "hue-rotate(25deg) saturate(1.1)" }}>
          <div className="w-full px-6 text-center">
            <p className="font-display text-[26px] font-medium leading-8 tracking-tighter2 text-white">{s.title}</p>
            <p className="mt-2 text-[13px] leading-5 text-white-72">{s.tags.join(" · ")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="service" className="py-10 md:py-[60px] lg:py-[72px]">
      <Fade>
        <SectionTag icon={<IconLayers width={12} height={12} />}>Services</SectionTag>
      </Fade>

      <div>
        {services.map((s, i) => {
          const isOpen = open === i;
          const last = i === services.length - 1;
          return (
            <Fragment key={s.title}>
              <Scrub from="bottom">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className={`flex w-full items-center justify-between gap-4 pt-5 text-left lg:pt-8 ${isOpen ? "pb-8" : last ? "pb-0" : "pb-5 lg:pb-8"}`}
                >
                  <h4 className="h-display t-h4 text-white-72">{s.title}</h4>
                  <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15">
                    <span className="absolute h-[1.5px] w-3 bg-white" />
                    <span className={`absolute h-3 w-[1.5px] bg-white transition-transform duration-300 ${isOpen ? "scale-y-0" : ""}`} />
                  </span>
                </button>

                {/* Bootstrap-style collapse: height, 0.35s ease */}
                <div className={`grid transition-[grid-template-rows] duration-[350ms] ease-[ease] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <div className={`group ${last ? "" : "mb-8"}`}>
                      <ServiceImages s={s} />
                      <div className="mb-4 flex flex-wrap gap-2">
                        {s.tags.map((t) => (
                          <span key={t} className="surface rounded-full px-3 py-1.5 text-[14px] font-medium leading-5 text-white-72">
                            {t}
                          </span>
                        ))}
                      </div>
                      <p className="text-[16px] leading-6 text-white-56">{s.description}</p>
                    </div>
                  </div>
                </div>
              </Scrub>
              {!last && (
                <Scrub from="bottom">
                  <div className="h-px w-full bg-white-8" />
                </Scrub>
              )}
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
