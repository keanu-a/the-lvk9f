import type { Metadata } from "next";

import { site } from "@/lib/site";

import { FacilityGoal } from "./_sections/FacilityGoal";
import { FeaturedDog } from "./_sections/FeaturedDog";
import { Hero } from "./_sections/Hero";
import { Mission } from "./_sections/Mission";
import { UpcomingEvents } from "./_sections/UpcomingEvents";
import { WaysToHelp } from "./_sections/WaysToHelp";

// TODO: Open Graph image (app/opengraph-image) — separate task.
export const metadata: Metadata = {
  description: site.missionLine ?? undefined,
};

export default function Home() {
  return (
    <>
      <Hero />
      <Mission />
      <FacilityGoal />
      <UpcomingEvents />
      <FeaturedDog />
      <WaysToHelp />
    </>
  );
}
