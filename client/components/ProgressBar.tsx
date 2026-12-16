const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

type ProgressBarProps = {
  /** Whole US dollars. */
  raised: number;
  goal: number;
  /** Accessible name, e.g. "Events center fundraising". */
  label: string;
};

/** Facility progress bar: cream track, butter fill, amounts in tabular numbers
    above it (DESIGN.md › Components). Place on a white or pastel surface so the
    cream track shows. */
export function ProgressBar({ raised, goal, label }: ProgressBarProps) {
  const percent = goal > 0 ? Math.min(100, (raised / goal) * 100) : 0;

  return (
    <div>
      <p className="flex flex-wrap items-baseline justify-between gap-x-4 tabular-nums">
        <span>
          <span className="text-h3">{usd.format(raised)}</span> raised
        </span>
        <span className="text-small">of {usd.format(goal)} goal</span>
      </p>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={goal}
        aria-valuenow={raised}
        aria-valuetext={`${usd.format(raised)} of ${usd.format(goal)}`}
        className="mt-3 h-4 overflow-hidden rounded-full bg-cream"
      >
        <div
          className="h-full rounded-full bg-butter"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
