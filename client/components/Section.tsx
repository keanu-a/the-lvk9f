import type { ComponentPropsWithoutRef } from "react";

/** Section backgrounds. No butter: butter is reserved for the Donate button. */
export type SectionTone = "cream" | "white" | "sky" | "salmon";

const tones: Record<SectionTone, string> = {
  cream: "bg-cream",
  white: "bg-white",
  sky: "bg-sky",
  salmon: "bg-salmon",
};

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  tone?: SectionTone;
};

/** Full-width page band with the standard section padding (DESIGN.md ›
    Space). Put a <Container> inside for the content width. */
export function Section({
  tone = "cream",
  className = "",
  ...props
}: SectionProps) {
  return (
    <section
      className={`${tones[tone]} py-16 lg:py-24 ${className}`}
      {...props}
    />
  );
}
