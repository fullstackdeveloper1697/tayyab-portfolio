"use client";
import { useEffect, useRef } from "react";
import { projects } from "@/lib/data";
import { useActiveProject } from "../ActiveProject";
import ProjectCover from "../ProjectCover";
import { Fade } from "../motion";
import SectionTag from "../SectionTag";
import { IconSparkle } from "../Icons";
import { ProjectBody } from "../Sidebar";

export default function Work() {
  const { setActive } = useActiveProject();
  const items = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let lastSet = -2;
    const onScroll = () => {
      // Desktop only: cards stick at 132px; the card whose top has reached 132px is the active one.
      if (window.innerWidth < 992) {
        if (lastSet !== -1) setActive((lastSet = -1));
        return;
      }
      const els = items.current.filter(Boolean) as HTMLDivElement[];
      const first = els[0].getBoundingClientRect();
      const last = els[els.length - 1].getBoundingClientRect();
      let idx = -1;
      if (first.top <= 132 && last.bottom >= 68) {
        els.forEach((el, i) => {
          if (el.getBoundingClientRect().top <= 133) idx = i;
        });
        if (idx === -1) idx = 0;
      }
      if (idx !== lastSet) setActive((lastSet = idx));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      setActive(-1);
    };
  }, [setActive]);

  return (
    <section id="work" className="py-10 md:py-[60px] lg:py-[72px]">
      <Fade>
        <SectionTag icon={<IconSparkle width={12} height={12} />}>Work Highlights</SectionTag>
      </Fade>

      <div className="mt-8 grid">
        {projects.map((p, i) => (
          <div
            key={p.name}
            ref={(el) => {
              items.current[i] = el;
            }}
            className={`${i > 0 ? "pt-3 lg:pt-8" : ""} ${i < projects.length - 1 ? "pb-3 lg:pb-8" : ""} lg:sticky lg:top-[132px]`}
          >
            <div className="surface rounded-3xl p-1">
              <a href={p.live ?? p.code ?? "#"} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-[20px]">
                <div className="aspect-[700/427]">
                  <ProjectCover p={p} />
                </div>
              </a>

              {/* Below 992px the full project panel sits under the image (reference .wg-work .work-content) */}
              <div className="on-dark mt-1 lg:hidden">
                <ProjectBody p={p} i={i} inline />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
