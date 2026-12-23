"use client";
import { useEffect, useRef, useState } from "react";
import { profile, projects } from "@/lib/data";
import { useActiveProject } from "./ActiveProject";
import ProjectCover from "./ProjectCover";
import { IconArrow, IconFile, IconGithub, IconLinkedin, IconMail, IconX, Logo } from "./Icons";
import type { Project } from "@/lib/data";

const WORDS = ["Developer", "Engineer", profile.firstName];

/**
 * "Clip" word rotator (same timings as the reference):
 * hold 2.5s → wrapper width shrinks to 2px (600ms) → swap word → grows to word width + 10px (600ms) → hold 1.5s → repeat
 */
function ClipWords({ words }: { words: string[] }) {
  const wrap = useRef<HTMLSpanElement>(null);
  const [idx, setIdx] = useState(0);
  const measure = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const swing = "cubic-bezier(0.45, 0, 0.55, 1)"; // jQuery "swing"
    const widthOf = (k: number) => (measure.current[k]?.offsetWidth ?? 0) + 10;
    el.style.width = `${widthOf(0)}px`;
    const hide = () => {
      el.style.transition = `width 600ms ${swing}`;
      el.style.width = "2px";
      t = setTimeout(() => {
        i = (i + 1) % words.length;
        setIdx(i);
        el.style.width = `${widthOf(i)}px`;
        t = setTimeout(hide, 600 + 1500);
      }, 600);
    };
    t = setTimeout(hide, 2500);
    return () => clearTimeout(t);
  }, [words]);

  return (
    <span ref={wrap} className="clip-cursor relative -mb-2.5 inline-flex overflow-hidden pb-2.5 align-top">
      <span className="whitespace-nowrap">{words[idx]}</span>
      {/* hidden measurers */}
      <span aria-hidden className="pointer-events-none absolute left-0 top-0 opacity-0">
        {words.map((w, k) => (
          <span
            key={w}
            ref={(e) => {
              measure.current[k] = e;
            }}
            className="absolute whitespace-nowrap"
          >
            {w}
          </span>
        ))}
      </span>
    </span>
  );
}

function Photo() {
  // Placeholder artwork is always rendered; the real photo fades in on top once it loads.
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);
  return (
    <>
      <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(120%_80%_at_50%_10%,#3a3a3a_0%,#141414_62%)] [.light_&]:bg-[radial-gradient(120%_80%_at_50%_10%,#ffffff_0%,#d9d9d9_70%)]">
        <div className="absolute left-1/2 top-[14%] -translate-x-1/2 select-none whitespace-nowrap font-display text-[88px] font-semibold leading-none tracking-tightest text-snow/[.06] [.light_&]:text-black/[.05]">
          MTayyab
        </div>
        <div className="absolute left-1/2 top-[26%] h-40 w-40 -translate-x-1/2 rounded-full bg-gradient-to-b from-snow/25 to-snow/5" />
        <div className="absolute left-1/2 top-[52%] h-[60%] w-[78%] -translate-x-1/2 rounded-t-[160px] bg-gradient-to-b from-snow/20 to-transparent" />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        src={profile.photo}
        alt={profile.name}
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full object-cover object-top grayscale transition-opacity duration-700 [.light_&]:grayscale-0 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}

/** "Available for Work" tab cut into the left edge of the card. */
function AvailableTab() {
  return (
    <div className="absolute left-0 top-1/2 hidden h-[227px] w-8 -translate-y-1/2 sm:block">
      <svg viewBox="0 0 32 227" className="absolute inset-0 h-full w-full" aria-hidden>
        <path
          d="M0 0C0 13 6 20 16 24C26 28 32 34 32 46V181C32 193 26 199 16 203C6 207 0 214 0 227Z"
          style={{ fill: "var(--notch)" }}
        />
      </svg>
      <span className="relative flex h-full w-full rotate-180 items-center justify-center gap-2 text-[14px] font-medium leading-5 text-white-72 [writing-mode:vertical-rl]">
        <span className="ripple-dot h-2 w-2 rounded-full bg-primary" />
        Available for Work
      </span>
    </div>
  );
}

const socialCls =
  "grid h-10 w-10 place-items-center rounded-full surface text-white transition-colors duration-300 hover:bg-[#D2D2D2] hover:bg-none [.light_&]:text-black";

function ActionButton({ href, label, white = false, download = false }: { href: string; label: string; white?: boolean; download?: boolean }) {
  const ext = href.startsWith("http");
  return (
    <a
      href={href}
      className={`btn-action ${white ? "white" : ""}`}
      {...(ext ? { target: "_blank", rel: "noreferrer" } : {})}
      {...(download ? { download: true } : {})}
    >
      <span className="ic">
        <IconArrow width={16} height={16} />
      </span>
      <span className="tx">{label}</span>
      <span className="ic">
        <IconArrow width={16} height={16} />
      </span>
    </a>
  );
}

/** Panel content: blurred cover background + logo, title, description, year/role, tags, actions. */
export function ProjectBody({ p, i, inline = false }: { p: Project; i: number; inline?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-[18px] ${inline ? "" : "h-full"}`}>
      <div className="absolute inset-0">
        <ProjectCover p={p} compact />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[12px]" />
      </div>
      <div className={`pp-pad relative flex flex-col justify-between p-8 ${inline ? "" : "h-full overflow-auto"}`}>
        <div>
          <Logo className="pp-logo mb-16 h-10 text-white" />
          <h4 className="pp-title h-display t-h4 mb-4 text-white-72">{p.name}</h4>
          <p className="pp-gap mb-16 text-[14px] leading-5 text-white-56">{p.description}</p>
          <div className="pp-gap pp-high mb-16 grid gap-10">
            <div className="grid gap-2">
              <p className="text-[14px] leading-5 text-white-56">Year</p>
              <p className="text-[20px] leading-7 text-white-72">{p.year}</p>
            </div>
            <div className="grid gap-2">
              <p className="text-[14px] leading-5 text-white-56">Role</p>
              <p className="text-[20px] leading-7 text-white-72">{p.role}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="rounded-full border border-white-8 bg-black/55 px-[11px] py-[5px] text-[14px] font-medium leading-5 text-white-72 backdrop-blur-[6px]">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="pp-line my-8 h-px bg-white-8" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <ActionButton href={p.live ?? p.code ?? "#"} label={p.live ? "Live site" : "View code"} white />
              {p.live && p.code && (
                <a href={p.code} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-[14px] text-white-72 transition-colors hover:text-primary">
                  <IconGithub width={16} height={16} /> Code
                </a>
              )}
            </div>
            <p className="text-white-40">
              <span className="text-white-72">{String(i + 1).padStart(2, "0")}</span> / {String(projects.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectPanel({ p, i, on }: { p: Project; i: number; on: boolean }) {
  return (
    <div
      className="on-dark surface absolute inset-0 rounded-3xl p-1.5 backdrop-blur-[12px]"
      style={{
        opacity: on ? 1 : 0,
        visibility: on ? "visible" : "hidden",
        transform: on ? "translateY(0)" : "translateY(-40px)",
        transition: "all .3s",
      }}
    >
      <ProjectBody p={p} i={i} />
    </div>
  );
}

export default function Sidebar() {
  const { active } = useActiveProject();
  const workMode = active >= 0;

  return (
    <aside className="relative mx-auto max-w-[430px] px-[15px] lg:fixed lg:left-4 lg:top-1/2 lg:z-30 lg:w-[400px] lg:max-w-none lg:-translate-y-1/2 lg:px-0 2xl:w-[480px] 3xl:left-12">
      <div className="relative aspect-[360/649] w-full max-h-[calc(100vh-116px)] lg:aspect-auto lg:h-[min(calc(100vh-48px),722px)] lg:max-h-none 2xl:h-[min(calc(100vh-48px),868px)]">
      {/* ===== Profile card (fades up and out while the Work section is active) ===== */}
      <div
        className="surface absolute inset-0 rounded-3xl p-1.5"
        style={{
          opacity: workMode ? 0 : 1,
          visibility: workMode ? "hidden" : "visible",
          transform: workMode ? "translateY(-20px)" : "none",
          transition: "all .3s ease",
        }}
      >
        <div className="relative h-full overflow-hidden rounded-[18px] bg-card">
          <Photo />
          <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-b from-transparent to-black/85" />

          <Logo className="absolute left-[14px] top-[14px] hidden h-10 text-white lg:block 2xl:left-8 2xl:top-8 [.light_&]:text-black" />

          <ul className="absolute right-[14px] top-[14px] grid gap-2 2xl:right-8 2xl:top-8">
            <li>
              <a href={profile.socials.x} target="_blank" rel="noreferrer" className={socialCls} aria-label="X (Twitter)">
                <IconX width={15} height={15} />
              </a>
            </li>
            <li>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className={socialCls} aria-label="LinkedIn">
                <IconLinkedin width={15} height={15} />
              </a>
            </li>
            <li>
              <a href={profile.socials.github} target="_blank" rel="noreferrer" className={socialCls} aria-label="GitHub">
                <IconGithub width={16} height={16} />
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className={socialCls} aria-label="Email">
                <IconMail width={15} height={15} />
              </a>
            </li>
          </ul>

          <AvailableTab />

          <div className="on-dark absolute inset-x-[14px] bottom-[14px] 2xl:inset-x-8 2xl:bottom-8">
            {/* phones: the side tab is hidden, availability shows here instead */}
            <p className="mb-4 flex w-fit items-center gap-2 text-[14px] font-medium leading-5 text-white-72 sm:hidden">
              <span className="ripple-dot h-2 w-2 rounded-full bg-primary" />
              Available for Work
            </p>
            <h5 className="h-display t-h5 flex gap-1.5 pb-5 text-white">
              <span>Hey, I&apos;m</span>
              <ClipWords words={WORDS} />
            </h5>
            <p className="max-w-[404px] text-[14px] leading-5 tracking-[-0.005em] text-white-56">{profile.intro}</p>
            <div className="my-5 h-px bg-white-8 2xl:my-8" />
            <div className="flex flex-wrap items-center gap-3 whitespace-nowrap lg:flex-nowrap lg:gap-5">
              <ActionButton href="#contact" label="Let’s talk" />
              <a href={profile.resume} download className="flex items-center gap-2 text-[14px] leading-5 text-white-72 transition-colors hover:text-primary">
                <IconFile width={16} height={16} /> Download CV
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Project panels (desktop, one per Work card) ===== */}
      <div className="hidden lg:block">
        {projects.map((p, i) => (
          <ProjectPanel key={p.name} p={p} i={i} on={active === i} />
        ))}
      </div>
      </div>
    </aside>
  );
}
