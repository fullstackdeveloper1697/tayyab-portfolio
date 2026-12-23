"use client";
/**
 * Motion primitives tuned to match the reference site's timings:
 *  - Fade:      fade-up / fade-right / fade-zoom, 1s power3.out, starts when the element's top hits 96% of the viewport
 *  - SplitBlur: line-by-line blur fade, 1s power3.out, 0.1s stagger per line, starts at 86%
 *  - Scrub:     scroll-scrubbed slide-in (lag ≈ 3s), plays once
 *  - CountTo:   linear count-up in 100ms steps, starts when visible
 */
import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

export const EASE = "cubic-bezier(0.33, 1, 0.68, 1)"; // GSAP power3.out
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Fires once when the element's top crosses `start` (fraction of viewport height from the top). */
function useEnter(ref: React.RefObject<HTMLElement | null>, start: number, cb: () => void) {
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      if (done.current) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * start && r.bottom > 0) {
        done.current = true;
        cb();
        window.removeEventListener("scroll", check);
        window.removeEventListener("resize", check);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/* ------------------------------------------------------------------ Fade */
type FadeProps = {
  as?: ElementType;
  variant?: "up" | "right" | "zoom";
  delay?: number; // seconds
  start?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  [key: string]: unknown;
};

const FROM: Record<string, string> = {
  up: "translate3d(0,50px,0)",
  right: "translate3d(50px,0,0)",
  zoom: "scale(0.8)",
};

export function Fade({ as: Tag = "div", variant = "up", delay = 0, start = 0.96, className = "", style, children, ...rest }: FadeProps) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  useEnter(ref, start, () => setOn(true));
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...style,
        opacity: on ? 1 : 0,
        visibility: on ? "inherit" : "hidden",
        transform: on ? "none" : FROM[variant],
        transition: on ? `opacity 1s ${EASE} ${delay}s, transform 1s ${EASE} ${delay}s, visibility 0s ${delay}s` : "none",
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------- SplitBlur */
export type Part = string | { text: string; className?: string } | { br: true; className?: string };

/** Renders text word-by-word, groups words into visual lines, then blur-fades each line in. */
export function SplitBlur({ as: Tag = "h4", parts, className = "" }: { as?: ElementType; parts: Part[]; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  const prime = () => {
    const el = ref.current;
    if (!el) return [] as HTMLElement[][];
    const units = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    const lines: HTMLElement[][] = [];
    let lastTop = -Infinity;
    units.forEach((u) => {
      const t = u.offsetTop;
      if (Math.abs(t - lastTop) > 4) {
        lines.push([]);
        lastTop = t;
      }
      lines[lines.length - 1].push(u);
    });
    return lines;
  };

  useIso(() => {
    ref.current?.querySelectorAll<HTMLElement>("[data-w]").forEach((u) => {
      u.style.opacity = "0";
      u.style.filter = "blur(10px)";
      u.style.transform = "translate3d(0,20px,0)";
    });
  }, []);

  useEnter(ref, 0.86, () => {
    const lines = prime();
    requestAnimationFrame(() => {
      lines.forEach((line, i) =>
        line.forEach((u) => {
          u.style.transition = `opacity 1s ${EASE} ${i * 0.1}s, filter 1s ${EASE} ${i * 0.1}s, transform 1s ${EASE} ${i * 0.1}s`;
          u.style.opacity = "1";
          u.style.filter = "blur(0px)";
          u.style.transform = "none";
        })
      );
      // clean up so nothing stays composited
      const total = (lines.length - 1) * 100 + 1100;
      setTimeout(() => {
        ref.current?.querySelectorAll<HTMLElement>("[data-w]").forEach((u) => {
          u.style.transition = "";
          u.style.filter = "";
          u.style.transform = "";
        });
      }, total);
    });
  });

  return (
    <Tag ref={ref} className={className}>
      {parts.map((p, i) => {
        if (typeof p === "string") {
          const words = p.split(/\s+/).filter(Boolean);
          return (
            <Fragment key={i}>
              {words.map((w, j) => (
                <Fragment key={j}>
                  <span data-w className="inline-block">
                    {w}
                  </span>{" "}
                </Fragment>
              ))}
            </Fragment>
          );
        }
        if ("br" in p) return <br key={i} className={p.className} />;
        return (
          <Fragment key={i}>
            <span data-w className={`inline-block ${p.className ?? ""}`}>
              {p.text}
            </span>{" "}
          </Fragment>
        );
      })}
    </Tag>
  );
}

/* ----------------------------------------------------------------- Scrub */
/** Scroll-scrubbed entrance ("scrolling-effect"): from y offset + transparent to rest. Plays once. */
export function Scrub({
  as: Tag = "div",
  from = "bottom",
  className = "",
  children,
}: {
  as?: ElementType;
  from?: "bottom" | "top";
  className?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const dy = from === "bottom" ? 100 : -80;
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);
    let cur = 0;
    let raf = 0;
    let last = performance.now();
    let finished = false;
    const apply = (p: number) => {
      const e = ease(p);
      el.style.opacity = String(e);
      el.style.transform = `translate3d(0,${(1 - e) * dy}px,0)`;
    };
    apply(0);
    const target = () => {
      // start: 30px below the element's top meets the viewport bottom; end: element bottom meets viewport bottom
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const startY = r.top + 30 - vh; // <=0 once started
      const endY = r.bottom - vh;
      const span = Math.max(1, startY - endY);
      return Math.min(1, Math.max(0, startY / -span));
    };
    const tick = (t: number) => {
      const dt = Math.min(64, t - last) / 1000;
      last = t;
      const goal = target();
      // GSAP scrub: 3 → the playhead takes ~3s to catch up
      cur += (goal - cur) * (1 - Math.exp(-dt * 2.2));
      if (goal >= 1 && cur > 0.995) {
        cur = 1;
        finished = true;
      }
      apply(cur);
      if (!finished) raf = requestAnimationFrame(tick);
      else {
        el.style.opacity = "";
        el.style.transform = "";
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [from]);
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/* --------------------------------------------------------------- CountTo */
/** jQuery countTo equivalent: linear, refreshed every 100ms, starts when any part is in view. */
export function CountTo({ to, speed = 1000 }: { to: number; speed?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEnter(ref, 1, () => {
    const loops = Math.ceil(speed / 100);
    const inc = to / loops;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setN(i >= loops ? to : Math.round(inc * i));
      if (i >= loops) clearInterval(id);
    }, 100);
  });
  return <span ref={ref}>{n}</span>;
}
