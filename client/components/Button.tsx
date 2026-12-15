import type { ComponentPropsWithoutRef } from "react";
import Link from "next/link";

type Variant = "donate" | "secondary" | "outline";

const base =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold transition-fade";

const variants: Record<Variant, string> = {
  // Donate is the only butter button (DESIGN.md › Components).
  donate: "bg-butter text-ink hover:brightness-95",
  secondary: "bg-brand text-white hover:brightness-90",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-cream",
};

export function buttonClasses(variant: Variant, className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

type ButtonLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  variant: Variant;
};

export function ButtonLink({ variant, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant: Exclude<Variant, "donate">;
};

export function Button({
  variant,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, className)}
      {...props}
    />
  );
}
