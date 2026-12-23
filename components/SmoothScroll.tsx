"use client";
import { useEffect } from "react";

/**
 * Smooth mouse-wheel scrolling (dependency-free).
 * Mirrors the reference's SmoothScroll.js feel: each wheel step glides for ~600ms.
 * Touch, keyboard, scrollbar dragging and anchor links keep their native behaviour.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let target = window.scrollY;
    let current = window.scrollY;
    let raf = 0;
    let running = false;

    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

    // Let elements that can scroll themselves (e.g. a long side panel) handle their own wheel events.
    const canScrollInside = (el: Element | null, dy: number): boolean => {
      while (el && el !== document.body && el !== document.documentElement) {
        const s = getComputedStyle(el);
        if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight) {
          if ((dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight) || (dy < 0 && el.scrollTop > 0)) return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const step = () => {
      // ~600ms to settle at 60fps
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        running = false;
      }
      window.scrollTo({ top: current, behavior: "instant" as ScrollBehavior });
      if (running) raf = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (canScrollInside(e.target as Element, e.deltaY)) return;
      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      if (!running) {
        target = window.scrollY;
        current = window.scrollY;
      }
      target = Math.max(0, Math.min(maxScroll(), target + delta));
      if (!running) {
        running = true;
        raf = requestAnimationFrame(step);
      }
    };

    // Stop gliding if something else moves the page (anchor link, keyboard, scrollbar)
    const onOtherScroll = () => {
      if (!running) {
        target = current = window.scrollY;
      }
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      target = current = window.scrollY;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onOtherScroll, { passive: true });
    window.addEventListener("keydown", stop);
    window.addEventListener("mousedown", stop);
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element)?.closest?.('a[href^="#"]')) stop();
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onOtherScroll);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("mousedown", stop);
      document.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}
