"use client";
import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react";

type Props = { as?: ElementType; delay?: number; className?: string; children: ReactNode; style?: CSSProperties };

export default function Reveal({ as: Tag = "div", delay = 0, className = "", children, style }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ ...style, ["--d" as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
