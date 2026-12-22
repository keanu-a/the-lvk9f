"use client";

import { useRef, type KeyboardEvent } from "react";

export type EventView = "upcoming" | "past";

const TABS: { view: EventView; label: string }[] = [
  { view: "upcoming", label: "Upcoming" },
  { view: "past", label: "Past events" },
];

/** Panel ids double as link targets: /events#past-events opens that tab. */
export const PANEL_ID: Record<EventView, string> = {
  upcoming: "upcoming-events",
  past: "past-events",
};

export const tabId = (view: EventView) => `${view}-tab`;

type EventTabsProps = {
  value: EventView;
  onChange: (view: EventView) => void;
};

/** Upcoming / Past events. One tab stop: arrow keys, Home and End move
    between tabs and open them (WAI-ARIA tabs pattern). */
export function EventTabs({ value, onChange }: EventTabsProps) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = TABS.findIndex((tab) => tab.view === value);
    const last = TABS.length - 1;
    let next: number;
    if (event.key === "ArrowRight") next = current === last ? 0 : current + 1;
    else if (event.key === "ArrowLeft")
      next = current === 0 ? last : current - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;

    event.preventDefault();
    onChange(TABS[next].view);
    buttons.current[next]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label="Event lists"
      onKeyDown={onKeyDown}
      className="flex gap-6 border-b-2 border-ink/10 sm:gap-8"
    >
      {TABS.map(({ view, label }, i) => {
        const selected = view === value;
        return (
          <button
            key={view}
            ref={(node) => {
              buttons.current[i] = node;
            }}
            type="button"
            role="tab"
            id={tabId(view)}
            aria-selected={selected}
            aria-controls={PANEL_ID[view]}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(view)}
            // -mb-0.5: the active bar covers the row's 2px rule.
            className={`-mb-0.5 min-h-11 cursor-pointer border-b-4 pt-1 pb-2 text-h3 transition-fade ${
              selected ? "border-ink" : "border-transparent hover:border-ink/40"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
