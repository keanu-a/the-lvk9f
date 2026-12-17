/** One color per sport, never shared, so a sport looks the same on every
    page (DESIGN.md › Components › Sport tag). `faded` marks a past event's
    day on the events calendar. Full class names so Tailwind finds them. */
const sportTones: Record<string, { solid: string; faded: string }> = {
  Agility: { solid: "bg-sky", faded: "bg-sky/35" },
  Conformation: { solid: "bg-salmon", faded: "bg-salmon/35" },
  Obedience: { solid: "bg-butter", faded: "bg-butter/35" },
  Rally: { solid: "bg-iris", faded: "bg-iris/35" },
  "Meet the Breeds": { solid: "bg-rose", faded: "bg-rose/35" },
  "Canine Good Citizen": { solid: "bg-mint", faded: "bg-mint/35" },
  "Barn Hunt": { solid: "bg-sage", faded: "bg-sage/35" },
};

/** Any sport not listed above: white with a border. */
const otherTone = {
  solid: "bg-white border-2 border-ink/10",
  faded: "bg-white/50 border-2 border-ink/10",
};

/** Background classes for a sport's color. */
export function sportTone(sport: string, faded = false): string {
  const tone = sportTones[sport] ?? otherTone;
  return faded ? tone.faded : tone.solid;
}

/** Sport tag: pastel pill, ink text, small size (DESIGN.md › Components). */
export function SportTag({ sport }: { sport: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-0.5 text-small font-semibold text-ink ${sportTone(sport)}`}
    >
      {sport}
    </span>
  );
}
