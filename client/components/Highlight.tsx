import type { ReactNode } from "react";

type HighlightProps = {
  children: ReactNode;
  /** Draw the bar in on load. Use on the page's hero headline only
      (DESIGN.md › Motion: one load moment per page). */
  animate?: boolean;
};

/** Butter bar behind 1–3 key words of a headline. Max one per page; never on
    body text (DESIGN.md › Components). Text stays ink. */
export function Highlight({ children, animate = false }: HighlightProps) {
  return (
    <span className={`highlight ${animate ? "animate-highlight-draw" : ""}`}>
      {children}
    </span>
  );
}
