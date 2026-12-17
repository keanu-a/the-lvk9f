import type { Metadata } from "next";

import { stripeConnected } from "@/lib/stripe";

import { DonateHeader } from "./_sections/DonateHeader";
import { GiveSection } from "./_sections/GiveSection";

// TODO: Open Graph image (app/donate/opengraph-image) — separate task.
export const metadata: Metadata = {
  title: "Donate",
  description:
    "Give a one-time, tax-deductible gift toward the Las Vegas K-9 Educational and Events Center, a venue for local dog clubs' events.",
};

export default function DonatePage() {
  // The live site shows the amount form only once a Stripe key is set.
  // Locally and on previews the form always shows, so it can be reviewed;
  // without a key, submitting explains that and links to the Payment Link.
  const showForm = stripeConnected() || process.env.VERCEL_ENV !== "production";

  return (
    <>
      <DonateHeader />
      <GiveSection showForm={showForm} />
    </>
  );
}
