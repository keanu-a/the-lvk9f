import type { Metadata } from "next";

import { site } from "@/lib/site";

import { AboutIntro } from "./_sections/AboutIntro";
import { EventsCenterPlan } from "./_sections/EventsCenterPlan";
import { FoundingClubs } from "./_sections/FoundingClubs";
import { Objectives } from "./_sections/Objectives";
import { TheProblem } from "./_sections/TheProblem";

// TODO: Open Graph image (app/about/opengraph-image) — separate task.
export const metadata: Metadata = {
  title: "About",
  description: site.vision,
};

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <TheProblem />
      <FoundingClubs />
      <EventsCenterPlan />
      <Objectives />
    </>
  );
}
