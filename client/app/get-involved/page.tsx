import type { Metadata } from "next";

import { ContactBand } from "./_sections/ContactBand";
import { GetInvolvedHeader } from "./_sections/GetInvolvedHeader";
import { InvolvementForm } from "./_sections/InvolvementForm";
import { WaysToHelp } from "./_sections/WaysToHelp";

// TODO: Open Graph image (app/get-involved/opengraph-image) — separate task.
export const metadata: Metadata = {
  title: "Get involved",
  description:
    "Volunteer at events, sponsor the Las Vegas K-9 Educational and Events Center, or ask about holding your dog club's events there.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <GetInvolvedHeader />
      <WaysToHelp />
      <InvolvementForm />
      <ContactBand />
    </>
  );
}
