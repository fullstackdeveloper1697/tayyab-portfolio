"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

type Ctx = { active: number; setActive: (i: number) => void };
const ActiveProjectContext = createContext<Ctx>({ active: -1, setActive: () => {} });

export function ActiveProjectProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(-1);
  return <ActiveProjectContext.Provider value={{ active, setActive }}>{children}</ActiveProjectContext.Provider>;
}

export const useActiveProject = () => useContext(ActiveProjectContext);
