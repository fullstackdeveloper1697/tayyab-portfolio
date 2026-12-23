"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Mode = "dark" | "light";
export type Preset = "" | "silver" | "lavender" | "ocean" | "midnight" | "charcoal" | "forest";

export const PRESETS: { id: Exclude<Preset, "">; name: string; mode: Mode; swatch: string }[] = [
  { id: "silver", name: "Silver Dawn", mode: "light", swatch: "linear-gradient(180deg,#bdc5db 0%,#e1eaef 100%)" },
  { id: "lavender", name: "Lavender Stone", mode: "light", swatch: "linear-gradient(180deg,#b7bad1 0%,#d1cad6 50%,#d5d8e4 100%)" },
  { id: "ocean", name: "Ocean Breeze", mode: "light", swatch: "linear-gradient(180deg,#aac7cf 0%,#d8e2d6 100%)" },
  { id: "midnight", name: "Midnight Fade", mode: "dark", swatch: "linear-gradient(180deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.08) 100%),#14151a" },
  { id: "charcoal", name: "Charcoal Mist", mode: "dark", swatch: "linear-gradient(180deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.08) 100%),#18181a" },
  { id: "forest", name: "Forest Shadow", mode: "dark", swatch: "linear-gradient(180deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.08) 100%),#0d1210" },
];

/** Runs before paint (inlined in <head>) so there is no flash of the wrong theme. */
export const themeScript = `(function(){try{var d=document.documentElement,m=localStorage.getItem('theme-mode')||'dark',p=localStorage.getItem('theme-preset')||'';d.classList.add(m);if(p)d.classList.add('preset-'+p)}catch(e){document.documentElement.classList.add('dark')}})()`;

type Ctx = { mode: Mode; preset: Preset; toggleMode: () => void; choosePreset: (p: Preset) => void };
const ThemeContext = createContext<Ctx>({ mode: "dark", preset: "", toggleMode: () => {}, choosePreset: () => {} });

function apply(mode: Mode, preset: Preset) {
  const c = document.documentElement.classList;
  c.remove("dark", "light", ...PRESETS.map((p) => `preset-${p.id}`));
  c.add(mode);
  if (preset) c.add(`preset-${preset}`);
  try {
    localStorage.setItem("theme-mode", mode);
    localStorage.setItem("theme-preset", preset);
  } catch {}
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("dark");
  const [preset, setPreset] = useState<Preset>("");

  useEffect(() => {
    const c = document.documentElement.classList;
    setMode(c.contains("light") ? "light" : "dark");
    setPreset((PRESETS.find((p) => c.contains(`preset-${p.id}`))?.id ?? "") as Preset);
  }, []);

  const toggleMode = useCallback(() => {
    const next: Mode = mode === "dark" ? "light" : "dark";
    // a preset only belongs to one mode, so switching mode clears it
    setMode(next);
    setPreset("");
    apply(next, "");
  }, [mode]);

  const choosePreset = useCallback((p: Preset) => {
    const m = PRESETS.find((x) => x.id === p)?.mode ?? mode;
    setMode(m);
    setPreset(p);
    apply(m, p);
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, preset, toggleMode, choosePreset }}>
      <div className="body-bg" aria-hidden />
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
