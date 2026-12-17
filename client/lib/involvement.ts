/** Get involved form: options, field limits and validation. Shared by the
    form (client) and its server action, so both agree on the rules. */

/** The form section's id: the rows above link to `#${FORM_ID}`. */
export const FORM_ID = "get-involved-form";

export const HELP_OPTIONS = [
  { value: "volunteer", label: "Volunteer at events" },
  { value: "sponsor", label: "Sponsor the events center" },
  { value: "club", label: "Hold a club event at the venue" },
  { value: "other", label: "Something else" },
] as const;

export type HelpOption = (typeof HELP_OPTIONS)[number]["value"];

export function isHelpOption(value: string): value is HelpOption {
  return HELP_OPTIONS.some((option) => option.value === value);
}

export const LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  message: 2000,
} as const;

export type InvolvementValues = {
  name: string;
  email: string;
  phone: string;
  help: string;
  message: string;
};

export type InvolvementField = keyof InvolvementValues;
export type InvolvementErrors = Partial<Record<InvolvementField, string>>;

export const EMPTY_VALUES: InvolvementValues = {
  name: "",
  email: "",
  phone: "",
  help: "",
  message: "",
};

// Deliberately loose: one @, something on each side, a dot in the domain.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Error messages say what to fix, in field order (the first one gets focus). */
export function validateInvolvement(
  values: InvolvementValues,
): InvolvementErrors {
  const errors: InvolvementErrors = {};

  if (!values.name) errors.name = "Enter your name.";
  else if (values.name.length > LIMITS.name)
    errors.name = `Keep your name under ${LIMITS.name} characters.`;

  if (!values.email) errors.email = "Enter your email address.";
  else if (
    values.email.length > LIMITS.email ||
    !EMAIL_PATTERN.test(values.email)
  )
    errors.email = "Enter an email address like name@example.com.";

  if (values.phone.length > LIMITS.phone)
    errors.phone = `Keep your phone number under ${LIMITS.phone} characters.`;

  if (!isHelpOption(values.help))
    errors.help = "Choose how you'd like to help.";

  if (!values.message)
    errors.message = "Tell us a little about how you'd like to help.";
  else if (values.message.length > LIMITS.message)
    errors.message = `Keep your message under ${LIMITS.message} characters.`;

  return errors;
}
