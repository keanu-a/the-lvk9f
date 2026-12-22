"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { buttonClasses } from "@/components/Button";
import { ErrorIcon } from "@/components/ErrorIcon";
import { ExternalLink } from "@/components/ExternalLink";
import {
  formatCents,
  parseAmount,
  type DonationSettings,
} from "@/lib/donation";

import { startDonation, type DonateState } from "../actions";

type DonateFormProps = {
  settings: DonationSettings;
  /** Stripe Payment Link: offered when checkout can't open. */
  fallbackHref: string;
  email: string;
};

const initialState: DonateState = { status: "idle" };

// Nothing to subscribe to: this only tells the first browser render apart
// from the server render.
const subscribe = () => () => {};

/* Inputs need 3:1 against white (WCAG 1.4.11): 60% ink, solid when chosen
   or invalid. Same field style as the Get involved form. */
const fieldBase =
  "block min-h-12 w-full rounded-card border-2 bg-white text-ink transition-fade";

/**
 * Preset amounts as radio pills plus an "Other amount" field, then one
 * Donate button. A plain form posting to a server action, so it works before
 * (or without) JavaScript; with JavaScript, picking a preset clears the typed
 * amount and typing clears the preset, and the button names the amount.
 *
 * One-time gifts only. TODO(content): board decides on monthly giving
 * (docs/CONTENT-TODO.md); if yes, add the choice here and a subscription
 * mode in lib/stripe.ts.
 */
export function DonateForm({ settings, fallbackHref, email }: DonateFormProps) {
  const [state, formAction, pending] = useActionState(
    startDonation,
    initialState,
  );
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const sent = state.status === "invalid" ? state : null;
  const [preset, setPreset] = useState(
    sent ? sent.preset : String(settings.defaultAmount),
  );
  const [custom, setCustom] = useState(sent ? sent.custom : "");

  const customRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);

  // Move focus to what changed: the amount field, or the problem message.
  // (The fields already hold what was sent: they're controlled, and without
  // JavaScript the server render starts them from `state`.)
  useEffect(() => {
    if (state.status === "invalid") {
      customRef.current?.focus();
    } else if (state.status !== "idle") {
      messageRef.current?.focus();
    }
  }, [state]);

  const error = state.status === "invalid" ? state.error : null;
  const chosenCents = custom ? parseAmount(custom) : parseAmount(preset);
  const buttonLabel = pending
    ? "Opening secure checkout…"
    : hydrated && chosenCents
      ? `Donate ${formatCents(chosenCents)}`
      : "Donate";

  return (
    <form action={formAction} noValidate className="flex flex-col gap-8">
      {(state.status === "not-connected" || state.status === "failed") && (
        <div
          ref={messageRef}
          tabIndex={-1}
          role="status"
          className="rounded-card border-2 border-ink p-5 focus:outline-none"
        >
          <p className="font-semibold">
            {state.status === "not-connected"
              ? "Card payments aren’t connected on this preview yet."
              : "The secure checkout page didn’t open. Please try again."}
          </p>
          <p className="mt-2">
            You can also give on{" "}
            <ExternalLink
              href={fallbackHref}
              className="font-semibold text-brand underline underline-offset-4"
            >
              Stripe&rsquo;s donation page
            </ExternalLink>
            , where you enter the amount yourself.
          </p>
        </div>
      )}

      <fieldset aria-describedby={error ? "amount-error" : undefined}>
        <legend className="text-h3">Choose an amount</legend>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {settings.presets.map((dollars) => {
            const value = String(dollars);
            return (
              <label key={value} className="group relative cursor-pointer">
                <input
                  type="radio"
                  name="preset"
                  value={value}
                  checked={preset === value && !custom}
                  onChange={() => {
                    setPreset(value);
                    setCustom("");
                  }}
                  className="peer sr-only"
                />
                <span className="flex min-h-14 items-center justify-center rounded-full border-2 border-ink/60 bg-white text-h3 font-display font-extrabold tabular-nums transition-fade group-hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-(--focus-ring)">
                  {formatCents(dollars * 100)}
                </span>
              </label>
            );
          })}
        </div>

        <div className="mt-6">
          <label htmlFor="custom" className="font-semibold">
            Other amount
          </label>
          <div className="relative mt-2 max-w-60">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-semibold"
            >
              $
            </span>
            <input
              ref={customRef}
              id="custom"
              name="custom"
              type="text"
              inputMode="decimal"
              autoComplete="off"
              maxLength={12}
              value={custom}
              onChange={(event) => setCustom(event.target.value)}
              aria-invalid={error ? true : undefined}
              aria-describedby={`amount-hint${error ? " amount-error" : ""}`}
              className={`${fieldBase} pr-4 pl-8 tabular-nums ${
                custom || error
                  ? "border-ink"
                  : "border-ink/60 hover:border-ink"
              }`}
            />
          </div>
          <p id="amount-hint" className="mt-2 text-small">
            US dollars, from {formatCents(settings.min * 100)} to{" "}
            {formatCents(settings.max * 100)}.
          </p>
        </div>

        {error && (
          <p
            id="amount-error"
            className="mt-3 flex items-start gap-2 text-small font-semibold"
          >
            <ErrorIcon />
            <span>
              {error}
              {state.status === "invalid" && state.tooLarge && (
                <>
                  {" "}
                  For a larger gift, email{" "}
                  <a
                    href={`mailto:${email}`}
                    className="text-brand underline underline-offset-4"
                  >
                    {email}
                  </a>
                  .
                </>
              )}
            </span>
          </p>
        )}
      </fieldset>

      <div>
        <button
          type="submit"
          disabled={pending}
          className={buttonClasses(
            "donate",
            "w-full cursor-pointer px-10 text-body-lg disabled:cursor-progress sm:w-auto",
          )}
        >
          {buttonLabel}
        </button>
        <p className="mt-3 max-w-prose text-small">
          You&rsquo;ll pay on Stripe&rsquo;s secure checkout page. Your card
          details go to Stripe, not to this website.
        </p>
      </div>
    </form>
  );
}
