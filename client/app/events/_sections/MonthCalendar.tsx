"use client";

import { useState } from "react";

import { sportTone } from "@/components/SportTag";
import {
  addMonths,
  dateParts,
  isOnDate,
  monthGrid,
  monthLabel,
  monthOf,
  pastCutoff,
} from "@/lib/event-dates";
import type { SiteEvent } from "@/lib/events";

type MonthCalendarProps = {
  /** Events to mark (already filtered), upcoming and past. */
  events: SiteEvent[];
  /** Las Vegas date, "YYYY-MM-DD". */
  today: string;
  /** Called before the browser follows a day link, so a target inside a
      closed section (past events) can be opened first. */
  onPickEvent: (id: string) => void;
};

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/** One month at a time. Days with events are filled with the sport's color
    (faded once the event is over) and link to the event's card. Goes back
    12 months and forward to the last posted event. */
export function MonthCalendar({
  events,
  today,
  onPickEvent,
}: MonthCalendarProps) {
  const thisMonth = monthOf(today);
  const firstMonth = monthOf(pastCutoff(today));
  const lastEventMonth = events.reduce(
    (latest, event) =>
      monthOf(event.endDate) > latest ? monthOf(event.endDate) : latest,
    thisMonth,
  );

  const [picked, setPicked] = useState<string | null>(null);
  // Events under the pointer (or keyboard focus): every day they run on
  // lifts together, so a two-day trial reads as one event.
  const [hovered, setHovered] = useState<string[]>([]);
  // Clamp: a filter change can shrink the range under the shown month.
  const month =
    picked === null
      ? thisMonth
      : picked < firstMonth
        ? firstMonth
        : picked > lastEventMonth
          ? lastEventMonth
          : picked;

  const canGoBack = month > firstMonth;
  const canGoForward = month < lastEventMonth;
  const label = monthLabel(month);

  return (
    // On phones the card drops its side padding so seven days fit at 44px+.
    <div className="rounded-card bg-white py-4 sm:p-4 lg:p-5">
      <div className="flex items-center justify-between gap-2 px-2 sm:px-0">
        <MonthButton
          direction="previous"
          disabled={!canGoBack}
          onClick={() => setPicked(addMonths(month, -1))}
        />
        {/* Announced when the month changes. */}
        <h2
          id="calendar-month"
          aria-live="polite"
          className="text-h3 tabular-nums"
        >
          {label}
        </h2>
        <MonthButton
          direction="next"
          disabled={!canGoForward}
          onClick={() => setPicked(addMonths(month, 1))}
        />
      </div>

      <table
        aria-labelledby="calendar-month"
        className="mt-3 w-full table-fixed border-separate border-spacing-y-1"
      >
        <thead>
          <tr>
            {WEEKDAYS.map((day) => (
              <th
                key={day}
                scope="col"
                className="pb-1 text-small font-semibold"
              >
                <span aria-hidden="true">{day[0]}</span>
                <span className="sr-only">{day}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {monthGrid(month).map((week) => (
            <tr key={week.find(Boolean)}>
              {week.map((date, i) => (
                <td key={date ?? `blank-${i}`} className="p-0 sm:p-0.5">
                  {date && (
                    <Day
                      date={date}
                      today={today}
                      events={events.filter((event) => isOnDate(event, date))}
                      onPickEvent={onPickEvent}
                      hovered={hovered}
                      onHover={setHovered}
                    />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-3 flex items-start gap-2 px-2 text-small sm:px-0">
        <span
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 rounded-full ring-2 ring-ink ring-inset"
        />
        Today
      </p>
    </div>
  );
}

function Day({
  date,
  today,
  events,
  onPickEvent,
  hovered,
  onHover,
}: {
  date: string;
  today: string;
  events: SiteEvent[];
  onPickEvent: (id: string) => void;
  hovered: string[];
  onHover: (ids: string[]) => void;
}) {
  const dayNumber = Number(date.slice(8));
  const isToday = date === today;
  const box =
    "relative flex aspect-square min-h-11 w-full items-center justify-center rounded-full font-display font-bold tabular-nums";
  // Drawn as an overlay, above the sport fill (an inset ring on the box
  // itself would be painted underneath it).
  const todayRing = isToday && (
    <span
      aria-hidden="true"
      className="absolute inset-0 rounded-full ring-2 ring-ink ring-inset"
    />
  );

  if (events.length === 0) {
    return (
      <span className={box}>
        {todayRing}
        {isToday && <span className="sr-only">Today, </span>}
        <span className="relative">{dayNumber}</span>
      </span>
    );
  }

  // One color per sport on that day: a day with two sports is split.
  const sports = [...new Set(events.map((event) => event.sport))];
  const allPast = events.every((event) => event.endDate < today);
  const label = `${isToday ? "Today, " : ""}${dateParts(date).full}: ${events
    .map(
      (event) =>
        `${event.title} (${event.sport}${event.endDate < today ? ", past event" : ""})`,
    )
    .join("; ")}`;
  const first = events[0];
  const ids = events.map((event) => event.id);
  const lifted = events.some((event) => hovered.includes(event.id));

  return (
    <a
      href={`#${first.id}`}
      aria-label={label}
      onClick={() => onPickEvent(first.id)}
      onPointerEnter={() => onHover(ids)}
      onPointerLeave={() => onHover([])}
      onFocus={() => onHover(ids)}
      onBlur={() => onHover([])}
      // Lift: grow 10% and take an ink ring, on this day and every other
      // day of the same event (200ms, DESIGN.md › Motion).
      className={`${box} transition-reveal duration-200 focus-visible:outline-offset-2 ${
        lifted ? "z-10 scale-110" : ""
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 flex overflow-hidden rounded-full"
      >
        {sports.map((sport) => (
          <span key={sport} className={`flex-1 ${sportTone(sport, allPast)}`} />
        ))}
      </span>
      {todayRing}
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-full ring-2 ring-ink transition-reveal duration-200 ring-inset ${
          lifted ? "opacity-100" : "opacity-0"
        }`}
      />
      <span className="relative">{dayNumber}</span>
    </a>
  );
}

function MonthButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "previous" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={`${direction === "previous" ? "Previous" : "Next"} month`}
      className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-ink/10 transition-fade hover:border-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-ink/10"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className={`size-3 ${direction === "previous" ? "rotate-90" : "-rotate-90"}`}
      >
        <path
          d="M2 4l4 4 4-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    </button>
  );
}
