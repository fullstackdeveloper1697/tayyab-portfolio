"use client";
import { Fragment, useEffect, useState, type ComponentType, type SVGProps } from "react";
import { navItems } from "@/lib/data";
import { PRESETS, useTheme } from "./Theme";
import {
  IconArrowUp,
  IconBriefcase,
  IconCap,
  IconClose,
  IconCode,
  IconGear,
  IconHome,
  IconLayers,
  IconMoon,
  IconSend,
  IconStar,
  IconSun,
  IconUser,
} from "./Icons";

const icons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  home: IconHome,
  about: IconUser,
  education: IconCap,
  work: IconBriefcase,
  service: IconLayers,
  tech: IconCode,
  highlights: IconStar,
  contact: IconSend,
};

function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function ClockText() {
  const now = useNow();
  const tz = "Asia/Karachi";
  if (!now) return <div className="h-10" />;
  return (
    <div className="whitespace-nowrap text-right text-[14px] leading-5 text-white-72">
      <p>{now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: tz })}</p>
      <p>{now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz })}</p>
    </div>
  );
}

/** Local date + time, top-right on desktop (scrolls away with the page like the reference). */
export function Clock() {
  return (
    <div className="absolute right-8 top-[52px] z-20 hidden lg:block 3xl:right-12">
      <ClockText />
    </div>
  );
}

/** Mobile/tablet header: logo left, clock right (the menu button floats over it). */
export function MobileHeader() {
  return (
    <header className="relative flex items-center justify-between px-4 py-6 lg:hidden">
      <a href="#home" aria-label="Home" className="font-display text-[22px] font-semibold leading-10 tracking-tighter2">
        M<span className="text-primary">T</span>ayyab
      </a>
      <div className="pr-14">
        <ClockText />
      </div>
    </header>
  );
}

const glass = "surface backdrop-blur-[12px]";

function ConfigPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { preset, choosePreset } = useTheme();
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-black/30 transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        aria-label="Configuration"
        aria-hidden={!open}
        className={`fixed inset-y-0 right-0 z-[61] flex w-[320px] max-w-full flex-col bg-gradient-to-b from-snow/[.12] to-snow/[.10] p-8 backdrop-blur-[12px] transition-transform duration-300 ease-in-out [.light_&]:bg-snow/90 [.light_&]:bg-none ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <h5 className="h-display text-[24px] leading-8">Configuration</h5>
          <button onClick={onClose} aria-label="Close" className="grid h-8 w-8 place-items-center text-white transition-colors hover:text-primary">
            <IconClose width={20} height={20} />
          </button>
        </div>
        <h6 className="h-display mb-5 mt-10 text-[20px] leading-7">Color</h6>
        <div className="grid gap-4">
          {PRESETS.map((p) => {
            const on = preset === p.id;
            return (
              <button key={p.id} onClick={() => choosePreset(p.id)} className="group flex h-8 w-64 items-center gap-3 text-left">
                <span
                  className={`h-8 w-8 shrink-0 rounded-full ring-1 ring-white-8 transition-shadow ${on ? "ring-2 ring-primary ring-offset-2 ring-offset-transparent" : ""}`}
                  style={{ background: p.swatch }}
                />
                <span className={`text-[14px] font-medium transition-colors ${on ? "text-primary" : "text-white-72 group-hover:text-white"}`}>{p.name}</span>
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
}

export default function SideNav() {
  const [active, setActive] = useState("home");
  const [panel, setPanel] = useState(false);
  const { mode, toggleMode } = useTheme();

  // Same rule as the reference: a link is active while the scroll position is inside its section (±20px).
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      let cur = "";
      navItems.forEach((n) => {
        const el = document.getElementById(n.id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + y;
        const bottom = top + el.offsetHeight;
        if (y < bottom - 20 && y >= top - 20) cur = n.id;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [menu, setMenu] = useState(false);
  const ModeIcon = mode === "dark" ? IconSun : IconMoon;
  const toolBtn = `${glass} grid h-10 w-10 place-items-center rounded-full transition-colors duration-300 hover:text-primary`;

  return (
    <>
      {/* Settings (gear) */}
      <button
        onClick={() => setPanel(true)}
        aria-label="Open configuration"
        className={`${glass} fixed right-4 top-1/2 z-40 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-white-40 transition-colors hover:text-white md:top-[100px] md:translate-y-0 xl:top-[120px] 3xl:right-12`}
      >
        <IconGear width={18} height={18} />
      </button>
      <ConfigPanel open={panel} onClose={() => setPanel(false)} />

      {/* Mobile menu (below 992px) */}
      <div className="fixed right-4 top-6 z-50 lg:hidden">
        <button onClick={() => setMenu((v) => !v)} aria-label="Menu" aria-expanded={menu} className={`${glass} grid h-10 w-10 place-items-center rounded-full`}>
          <span className="relative block h-3 w-4">
            <span className={`absolute left-0 h-[1.5px] w-4 bg-white transition-all duration-300 ${menu ? "top-[5px] rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-[5px] h-[1.5px] w-4 bg-white transition-opacity duration-300 ${menu ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-[1.5px] w-4 bg-white transition-all duration-300 ${menu ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
          </span>
        </button>
        <ul
          className={`absolute right-0 top-12 w-56 rounded-2xl bg-[#1a1a1a] p-2 shadow-pill transition-all duration-300 [.light_&]:bg-white ${
            menu ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          }`}
        >
          {navItems.map((n, i) => {
            const Icon = icons[n.id];
            return (
              <Fragment key={n.id}>
                {(i === 1 || i === navItems.length - 1) && <li className="my-1 h-px bg-white-8" />}
                <li>
                  <a
                    href={`#${n.id}`}
                    onClick={() => setMenu(false)}
                    className={`flex items-center gap-1.5 rounded-xl p-2 text-[14px] ${active === n.id ? "text-primary" : "text-white-72"}`}
                  >
                    <Icon width={16} height={16} className={active === n.id ? "" : "text-white-40"} /> {n.label}
                  </a>
                </li>
              </Fragment>
            );
          })}
        </ul>
      </div>

      {/* Tool sidebar: mode toggle / section menu (desktop) / back to top */}
      <div className="tools-dock fixed bottom-4 right-4 z-40 grid gap-1.5 sm:gap-2 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 3xl:right-12">
        <button
          onClick={toggleMode}
          aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className={`${toolBtn} ${mode === "dark" ? "text-primary" : "text-white-40"}`}
        >
          <ModeIcon width={18} height={18} />
        </button>

        <nav aria-label="Sections" className={`${glass} hidden rounded-full p-1 lg:grid`}>
          {navItems.map((n, i) => {
            const Icon = icons[n.id];
            const on = active === n.id;
            return (
              <Fragment key={n.id}>
                {i === navItems.length - 1 && <span className="mx-auto block h-px w-3 bg-white-8" />}
                <a
                  href={`#${n.id}`}
                  aria-label={n.label}
                  className={`group relative grid h-8 w-8 place-items-center transition-colors duration-300 hover:text-primary ${
                    on ? "text-primary delay-300" : "text-white-36 [.light_&]:text-white-40"
                  }`}
                >
                  <Icon width={16} height={16} />
                  <span
                    className={`${glass} invisible pointer-events-none absolute max-xl:hidden right-full top-1/2 flex h-7 -translate-y-1/2 items-center whitespace-nowrap rounded-full px-3 text-[12px] tracking-[-0.005em] text-white-72 opacity-0 transition-all duration-300 group-hover:visible group-hover:right-[calc(100%+12px)] group-hover:opacity-100 [.light_&]:text-black`}
                  >
                    {n.label}
                  </span>
                </a>
                {i === 0 && <span className="mx-auto block h-px w-3 bg-white-8" />}
              </Fragment>
            );
          })}
        </nav>

        <a href="#home" aria-label="Back to top" className={`${toolBtn} text-white-36 [.light_&]:text-white-40`}>
          <IconArrowUp width={16} height={16} />
        </a>
      </div>
    </>
  );
}
