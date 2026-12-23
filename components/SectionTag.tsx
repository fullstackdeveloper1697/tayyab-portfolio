import type { ReactNode } from "react";

export default function SectionTag({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="section-tag">
      <span className="text-primary">{icon}</span>
      {children}
    </span>
  );
}
