import Stripe from "stripe";

import { site } from "./site";
import { siteUrl } from "./site-url";

/**
 * Server only: imported by app/donate/actions.ts and the Donate page, never by
 * a Client Component. The key is a Stripe *restricted* key that can only
 * create Checkout Sessions (docs/CONTENT-TODO.md › Stripe key). It lives in
 * the STRIPE_SECRET_KEY environment variable: .env.local for development,
 * Vercel project settings for previews and production. Test mode until launch.
 *
 * TODO(content): the foundation's Stripe account owner creates the key.
 */
function secretKey(): string | undefined {
  return process.env.STRIPE_SECRET_KEY || undefined;
}

/** Whether card payments can be taken here (a key is set). */
export function stripeConnected(): boolean {
  return secretKey() !== undefined;
}

let client: Stripe | null = null;

function stripe(): Stripe | null {
  const key = secretKey();
  if (!key) return null;
  client ??= new Stripe(key);
  return client;
}

/**
 * Where Stripe sends donors back. Built from the deploy's own environment,
 * never from the request, so nothing a visitor sends can point the return
 * trip at another site.
 */
function origin(): string {
  if (process.env.VERCEL_ENV === "production") return siteUrl;
  const host = process.env.VERCEL_BRANCH_URL ?? process.env.VERCEL_URL;
  if (host) return `https://${host}`;
  return `http://localhost:${process.env.PORT ?? "3000"}`;
}

export type CheckoutResult =
  | { status: "ok"; url: string }
  | { status: "not-connected" }
  | { status: "failed" };

/** A one-time donation on Stripe's hosted checkout page. The amount has
    already been checked (lib/donation.ts › checkAmount). */
export async function createDonationCheckout(
  cents: number,
): Promise<CheckoutResult> {
  const api = stripe();
  if (!api) return { status: "not-connected" };

  const base = origin();
  try {
    const session = await api.checkout.sessions.create({
      mode: "payment",
      // Stripe's pay button reads "Donate".
      submit_type: "donate",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: cents,
            product_data: {
              name: `Donation to the ${site.name}`,
              description: `Toward the ${site.facility.name}`,
            },
          },
        },
      ],
      success_url: `${base}/donate/thank-you`,
      cancel_url: `${base}/donate`,
      metadata: { source: "website donate page" },
    });
    return session.url
      ? { status: "ok", url: session.url }
      : { status: "failed" };
  } catch (error) {
    // Log the Stripe error type only: no donor or key details in logs.
    console.error(
      "[donate] Checkout Session failed:",
      error instanceof Stripe.errors.StripeError ? error.type : "unknown error",
    );
    return { status: "failed" };
  }
}
