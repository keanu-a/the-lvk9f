"use server";

import { redirect } from "next/navigation";

import { checkAmount } from "@/lib/donation";
import { site } from "@/lib/site";
import { createDonationCheckout } from "@/lib/stripe";

export type DonateState =
  | { status: "idle" }
  /** What the donor sent comes back so the form keeps it. */
  | {
      status: "invalid";
      error: string;
      tooLarge: boolean;
      preset: string;
      custom: string;
    }
  /** No Stripe key on this deploy (local or preview without a test key). */
  | { status: "not-connected" }
  /** Stripe didn't create the checkout page. */
  | { status: "failed" };

function read(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Checks the amount here, on the server (the browser's value is never
 * trusted), then sends the donor to Stripe's hosted checkout page. Card
 * details are only ever typed on Stripe's page, never on this site.
 */
export async function startDonation(
  _previous: DonateState,
  formData: FormData,
): Promise<DonateState> {
  const preset = read(formData, "preset");
  const custom = read(formData, "custom");

  const amount = checkAmount(preset, custom, site.donation);
  if (!amount.ok) {
    return {
      status: "invalid",
      error: amount.error,
      tooLarge: amount.tooLarge ?? false,
      preset,
      custom,
    };
  }

  const checkout = await createDonationCheckout(amount.cents);
  if (checkout.status !== "ok") return { status: checkout.status };

  // Outside any try/catch: redirect() works by throwing.
  redirect(checkout.url);
}
