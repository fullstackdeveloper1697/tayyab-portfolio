"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import { techStack } from "@/lib/data";
import { CountTo, EASE, Fade, SplitBlur } from "../motion";
import SectionTag from "../SectionTag";
import { IconCode } from "../Icons";

/** Progress bar: grows from 15% to the level (1.5s power3.out) once its top passes 80% of the viewport. */
function Bar({ level }: { level: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.8 && r.bottom > 0) {
        setOn(true);
        window.removeEventListener("scroll", check);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  return (
    <div ref={ref} className="h-12 w-full rounded-full bg-black/[.06] p-1 [.dark_&]:bg-white/[.04]">
      <div className="surface relative h-full rounded-full" style={{ width: on ? `${level}%` : "15%", transition: `width 1.5s ${EASE}` }}>
        <p className="absolute bottom-1.5 right-1.5 top-1.5 flex items-center justify-center whitespace-nowrap rounded-full bg-black/55 px-3 text-[12px] leading-4 text-snow/[.72] backdrop-blur-[12px]">
          <CountTo to={level} speed={1500} />
          &nbsp;%
        </p>
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section id="tech" className="py-10 md:py-[60px] lg:py-[72px]">
      <Fade>
        <SectionTag icon={<IconCode width={12} height={12} />}>Tech Stack</SectionTag>
      </Fade>
      <SplitBlur className="section-title mt-8" parts={["See how my expertise with these tools drives better results"]} />

      <ul className="mt-8 grid gap-8 md:mt-16">
        {techStack.map((t, i) => (
          <Fragment key={t.name}>
            {i > 0 && <li className="h-px w-full bg-white-8" />}
            <li className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <Fade className="flex shrink-0 items-center gap-3 sm:w-[336px] sm:gap-6">
                <span
                  className="surface grid h-16 w-16 shrink-0 place-items-center rounded-full font-display text-[18px] font-medium"
                  style={{ color: t.color }}
                >
                  {t.badge}
                </span>
                <div className="min-w-0">
                  <p className="text-[16px] font-medium leading-6 text-white-72">{t.name}</p>
                  <p className="text-[14px] leading-5 text-white-56">{t.desc}</p>
                </div>
              </Fade>
              <Bar level={t.level} />
            </li>
          </Fragment>
        ))}
      </ul>
    </section>
  );
}
