"use server";

import {
  EMPTY_VALUES,
  validateInvolvement,
  type InvolvementErrors,
  type InvolvementValues,
} from "@/lib/involvement";

export type InvolvementState =
  | { status: "idle"; values: InvolvementValues }
  | { status: "invalid"; values: InvolvementValues; errors: InvolvementErrors }
  | { status: "sent"; values: InvolvementValues }
  /** Live site with no email provider yet: never claim a message was sent. */
  | { status: "not-connected"; values: InvolvementValues };

function read(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Showcase mode (docs/CONTENT-TODO.md › form provider): nothing is emailed
 * yet. Locally and on preview deploys a valid message is logged on the
 * server and shown as sent, so the board can try the form. On the production
 * deploy it answers "not connected" instead, so no one is told a message
 * went through when it didn't.
 *
 * TODO(content): the board decides whether to keep the form. If yes, send
 * the message here (Resend or Formspree, a new dependency) and drop the
 * production guard.
 */
export async function submitInvolvement(
  _previous: InvolvementState,
  formData: FormData,
): Promise<InvolvementState> {
  const values: InvolvementValues = {
    name: read(formData, "name"),
    email: read(formData, "email"),
    phone: read(formData, "phone"),
    help: read(formData, "help"),
    message: read(formData, "message"),
  };

  // Honeypot: hidden from people, filled in by bots. Pretend it worked.
  if (read(formData, "website")) {
    return { status: "sent", values: EMPTY_VALUES };
  }

  const errors = validateInvolvement(values);
  if (Object.keys(errors).length > 0) {
    return { status: "invalid", values, errors };
  }

  if (process.env.VERCEL_ENV === "production") {
    return { status: "not-connected", values };
  }

  console.info("[get-involved] showcase submission (not delivered):", {
    help: values.help,
    messageLength: values.message.length,
  });
  return { status: "sent", values };
}
