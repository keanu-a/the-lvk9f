import Image from "next/image";
import Link from "next/link";

import { site } from "@/lib/site";

const sizes = {
  header: "size-24",
  footer: "size-24",
} as const;

type LogoProps = {
  placement: keyof typeof sizes;
  className?: string;
};

/** The foundation's badge, cropped to a circle (the file has a white
    square background). The header copy loads eagerly; the footer copy lazily. */
export function Logo({ placement, className = "" }: LogoProps) {
  return (
    <Link href="/" className={`inline-flex shrink-0 rounded-full ${className}`}>
      <Image
        src="/lvk9f-logo.svg"
        alt={`${site.name} home`}
        width={96}
        height={96}
        loading={placement === "header" ? "eager" : "lazy"}
        className={`rounded-full ${sizes[placement]}`}
        unoptimized
      />
    </Link>
  );
}
