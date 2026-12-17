/** Donation amounts and checks shared by the Donate form (browser) and the
    checkout server action. No secrets here: Stripe code is in lib/stripe.ts. */

export type DonationSettings = {
  /** Preset buttons, whole US dollars, smallest first. */
  presets: number[];
  /** Preset selected when the page loads (must be one of `presets`). */
  defaultAmount: number;
  /** Smallest and largest gift accepted online, whole US dollars. */
  min: number;
  max: number;
};

const wholeDollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const withCents = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

/** 5000 → "$50", 2550 → "$25.50" */
export function formatCents(cents: number): string {
  return cents % 100 === 0
    ? wholeDollars.format(cents / 100)
    : withCents.format(cents / 100);
}

/** "75", "75.5", "$1,000.50" → cents. null if it isn't a dollar amount. */
export function parseAmount(raw: string): number | null {
  const cleaned = raw.replace(/[$,\s]/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  const [dollars, fraction = ""] = cleaned.split(".");
  const cents = Number(dollars) * 100 + Number(fraction.padEnd(2, "0"));
  return Number.isSafeInteger(cents) ? cents : null;
}

export type AmountCheck =
  | { ok: true; cents: number }
  | { ok: false; error: string; tooLarge?: boolean };

/** The form sends the preset radio and the "Other amount" field. A typed
    amount wins: without JavaScript the preset can't be cleared when someone
    types their own. */
export function checkAmount(
  preset: string,
  custom: string,
  settings: DonationSettings,
): AmountCheck {
  const raw = custom || preset;
  if (!raw) {
    return { ok: false, error: "Choose an amount or enter your own." };
  }

  const cents = parseAmount(raw);
  if (cents === null) {
    return {
      ok: false,
      error: "Enter the amount in dollars, like 75 or 75.50.",
    };
  }
  if (cents < settings.min * 100) {
    return {
      ok: false,
      error: `The smallest gift we can take online is ${formatCents(settings.min * 100)}.`,
    };
  }
  if (cents > settings.max * 100) {
    return {
      ok: false,
      tooLarge: true,
      error: `Online gifts go up to ${formatCents(settings.max * 100)}.`,
    };
  }
  return { ok: true, cents };
}
