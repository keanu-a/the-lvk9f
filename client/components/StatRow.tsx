import type { Stat } from "@/lib/site";

/** Impact strip: 3 stats side by side, stacked on mobile. Big number, one-line
    bold label, one short sentence. No icons (DESIGN.md › Components). */
export function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
      {stats.map((stat, i) => (
        <li key={stat.label ?? i} className="flex flex-col gap-1">
          {/* TODO(content): real stats in content/site.json → "stats".
              Placeholders render until all three fields are filled. */}
          <p className="text-h1 tabular-nums">{stat.value ?? "00"}</p>
          <p className="font-semibold">{stat.label ?? "Stat label"}</p>
          <p className="max-w-xs text-small">
            {stat.detail ?? "One short sentence about this number."}
          </p>
        </li>
      ))}
    </ul>
  );
}
