/** One color per sport, never shared, so a sport looks the same on every
    page (DESIGN.md › Components › Sport tag). */
const sportTones: Record<string, string> = {
  Agility: "bg-sky",
  Conformation: "bg-salmon",
  Obedience: "bg-butter",
  Rally: "bg-iris",
  "Meet the Breeds": "bg-rose",
  "Canine Good Citizen": "bg-mint",
  "Barn Hunt": "bg-sage",
};

/** Any sport not listed above: white with a border. */
const otherTone = "bg-white border-2 border-ink/10";

/** Sport tag: pastel pill, ink text, small size (DESIGN.md › Components). */
export function SportTag({ sport }: { sport: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-0.5 text-small font-semibold text-ink ${sportTones[sport] ?? otherTone}`}
    >
      {sport}
    </span>
  );
}
