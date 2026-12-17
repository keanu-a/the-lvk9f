"use client";

import {
  Suspense,
  useActionState,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { useSearchParams } from "next/navigation";

import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import {
  EMPTY_VALUES,
  FORM_ID,
  HELP_OPTIONS,
  isHelpOption,
  LIMITS,
  type InvolvementErrors,
  type InvolvementField,
} from "@/lib/involvement";
import { site, telHref } from "@/lib/site";

import { submitInvolvement, type InvolvementState } from "../actions";

const FIELD_ORDER: InvolvementField[] = [
  "name",
  "email",
  "phone",
  "help",
  "message",
];

/* Inputs need 3:1 against white (WCAG 1.4.11), so their border is stronger
   than DESIGN.md's 10% decorative border. Invalid fields get solid ink. */
const fieldBase =
  "block w-full rounded-card border-2 bg-white px-4 text-ink transition-fade";
const fieldBorder = (invalid: boolean) =>
  invalid ? "border-ink" : "border-ink/60 hover:border-ink";

const initialState: InvolvementState = { status: "idle", values: EMPTY_VALUES };

/** One form with a "How do you want to help?" select (BRIEF › Pages).
    Server-validated so it also works without JavaScript; errors show under
    each field and the first invalid field gets focus. */
export function InvolvementForm() {
  const [state, formAction, pending] = useActionState(
    submitInvolvement,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const errors: InvolvementErrors =
    state.status === "invalid" ? state.errors : {};
  const values = state.values;

  // Move focus to whatever changed: the first bad field, or the result.
  useEffect(() => {
    if (state.status === "invalid") {
      const first = FIELD_ORDER.find((field) => state.errors[field]);
      const control = first && formRef.current?.elements.namedItem(first);
      if (control instanceof HTMLElement) control.focus();
    } else if (state.status !== "idle") {
      resultRef.current?.focus();
    }
  }, [state]);

  return (
    <Section aria-labelledby="form-title" id={FORM_ID} className="scroll-mt-32">
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">
          <h2 id="form-title" className="text-h2">
            Tell us how you&rsquo;d like to help
          </h2>
        </div>

        <div className="rounded-card bg-white p-6 lg:col-span-8 lg:p-10">
          {state.status === "sent" ? (
            <div
              ref={resultRef}
              tabIndex={-1}
              role="status"
              className="focus:outline-none"
            >
              <h3 className="text-h3">Message sent</h3>
              <p className="mt-3 max-w-prose">
                Thanks{values.name ? `, ${values.name}` : ""}. We&rsquo;ll get
                back to you at {values.email || "the email you gave us"}.
              </p>
            </div>
          ) : (
            <form
              ref={formRef}
              action={formAction}
              noValidate
              aria-describedby={
                state.status === "not-connected"
                  ? "form-not-connected"
                  : undefined
              }
              className="grid gap-6 md:grid-cols-2"
            >
              {state.status === "not-connected" && (
                <div
                  id="form-not-connected"
                  ref={resultRef}
                  tabIndex={-1}
                  role="status"
                  className="rounded-card border-2 border-ink p-5 focus:outline-none md:col-span-2"
                >
                  <p className="font-semibold">
                    This form can&rsquo;t send messages yet.
                  </p>
                  <p className="mt-2">
                    Please email{" "}
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="font-semibold text-brand underline underline-offset-4"
                    >
                      {site.contact.email}
                    </a>{" "}
                    or call{" "}
                    <a
                      href={telHref(site.contact.phone)}
                      className="font-semibold whitespace-nowrap text-brand underline underline-offset-4"
                    >
                      {site.contact.phone}
                    </a>
                    .
                  </p>
                </div>
              )}

              <Field label="Name" name="name" error={errors.name}>
                {(describedBy) => (
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={LIMITS.name}
                    defaultValue={values.name}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={describedBy}
                    className={`mt-2 ${fieldBase} ${fieldBorder(!!errors.name)} min-h-12`}
                  />
                )}
              </Field>

              <Field label="Email" name="email" error={errors.email}>
                {(describedBy) => (
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={LIMITS.email}
                    defaultValue={values.email}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={describedBy}
                    className={`mt-2 ${fieldBase} ${fieldBorder(!!errors.email)} min-h-12`}
                  />
                )}
              </Field>

              <Field label="Phone (optional)" name="phone" error={errors.phone}>
                {(describedBy) => (
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={LIMITS.phone}
                    defaultValue={values.phone}
                    aria-invalid={errors.phone ? true : undefined}
                    aria-describedby={describedBy}
                    className={`mt-2 ${fieldBase} ${fieldBorder(!!errors.phone)} min-h-12`}
                  />
                )}
              </Field>

              <Field
                label="How do you want to help?"
                name="help"
                error={errors.help}
              >
                {(describedBy) => (
                  // The ?help= link from a row only picks the starting option;
                  // a value the person already submitted wins.
                  <Suspense
                    fallback={
                      <HelpSelect
                        defaultValue={values.help}
                        invalid={!!errors.help}
                        describedBy={describedBy}
                      />
                    }
                  >
                    <HelpSelectFromLink
                      submitted={values.help}
                      invalid={!!errors.help}
                      describedBy={describedBy}
                    />
                  </Suspense>
                )}
              </Field>

              <Field
                label="Message"
                name="message"
                error={errors.message}
                className="md:col-span-2"
              >
                {(describedBy) => (
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    maxLength={LIMITS.message}
                    defaultValue={values.message}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={describedBy}
                    className={`mt-2 ${fieldBase} ${fieldBorder(!!errors.message)} py-3`}
                  />
                )}
              </Field>

              {/* Honeypot for bots: hidden from people and screen readers. */}
              <div aria-hidden="true" className="sr-only">
                <label htmlFor="website">Leave this empty</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="md:col-span-2">
                <Button type="submit" variant="secondary" disabled={pending}>
                  {pending ? "Sending…" : "Send message"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </Container>
    </Section>
  );
}

type FieldProps = {
  label: string;
  name: InvolvementField;
  error?: string;
  className?: string;
  children: (describedBy: string | undefined) => ReactNode;
};

/** Label above the control, error below it, wired with aria-describedby. */
function Field({ label, name, error, className = "", children }: FieldProps) {
  const errorId = `${name}-error`;
  return (
    <div className={className}>
      <label htmlFor={name} className="font-semibold">
        {label}
      </label>
      {children(error ? errorId : undefined)}
      {error && (
        <p
          id={errorId}
          className="mt-2 flex items-start gap-2 text-small font-semibold"
        >
          <ErrorIcon />
          {error}
        </p>
      )}
    </div>
  );
}

type HelpSelectProps = {
  defaultValue: string;
  invalid: boolean;
  describedBy: string | undefined;
};

function HelpSelect({ defaultValue, invalid, describedBy }: HelpSelectProps) {
  return (
    <div className="relative mt-2">
      <select
        // Remount when the starting option changes (a row link was followed).
        key={defaultValue}
        id="help"
        name="help"
        required
        defaultValue={defaultValue}
        aria-invalid={invalid ? true : undefined}
        aria-describedby={describedBy}
        className={`${fieldBase} ${fieldBorder(invalid)} min-h-12 appearance-none pr-12`}
      >
        <option value="" disabled>
          Choose one
        </option>
        {HELP_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 8l5 5 5-5" />
      </svg>
    </div>
  );
}

function HelpSelectFromLink({
  submitted,
  invalid,
  describedBy,
}: {
  submitted: string;
  invalid: boolean;
  describedBy: string | undefined;
}) {
  const fromLink = useSearchParams().get("help") ?? "";
  const start = submitted || (isHelpOption(fromLink) ? fromLink : "");
  return (
    <HelpSelect
      defaultValue={start}
      invalid={invalid}
      describedBy={describedBy}
    />
  );
}

function ErrorIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="mt-0.5 size-4 shrink-0"
      fill="currentColor"
    >
      <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm-.9 4.5h1.8v5.5H9.1V6Zm0 7h1.8v1.8H9.1V13Z" />
    </svg>
  );
}
