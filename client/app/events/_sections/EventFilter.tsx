"use client";

import type { EventView } from "./EventTabs";

export type HostFilter = "all" | "foundation" | "club";

const OPTIONS: { value: HostFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "foundation", label: "Foundation" },
  { value: "club", label: "Club events" },
];

type EventFilterProps = {
  value: HostFilter;
  /** The open tab, which the counts describe. */
  view: EventView;
  /** Events per option in the open tab. */
  counts: Record<HostFilter, number>;
  onChange: (value: HostFilter) => void;
};

/** Who's hosting: a radio group drawn as pills. Native radios keep arrow-key
    movement and screen-reader announcements for free. */
export function EventFilter({
  value,
  view,
  counts,
  onChange,
}: EventFilterProps) {
  return (
    <fieldset>
      <legend className="text-small font-semibold">Show events from</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {OPTIONS.map((option) => (
          <label
            key={option.value}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-ink/10 bg-white px-4 font-semibold transition-fade hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-cream has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand"
          >
            <input
              type="radio"
              name="host"
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
            <span className="text-small tabular-nums">
              <span className="sr-only">, </span>
              {counts[option.value]}
              <span className="sr-only">
                {" "}
                {view} {counts[option.value] === 1 ? "event" : "events"}
              </span>
            </span>
          </label>
        ))}
      </div>
      <p className="mt-3 text-small">All times are in local time.</p>
    </fieldset>
  );
}
