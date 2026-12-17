import type { ReactNode } from "react";

/** Campo que Elisa aún no ha proporcionado. Se completa en src/content/portfolio.ts. */
export function Pendiente({ children }: { children: ReactNode }) {
  return (
    <div
      data-pendiente
      className="rounded-md border border-dashed border-accent/70 bg-accent/10 px-4 py-3"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">Por completar</p>
      <p className="mt-1 text-sm leading-relaxed text-foreground/90">{children}</p>
    </div>
  );
}
