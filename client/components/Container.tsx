import type { ComponentPropsWithoutRef, ElementType } from "react";

type ContainerProps<T extends ElementType> = {
  as?: T;
} & ComponentPropsWithoutRef<T>;

/** Page container: max 1200px, px-5 mobile, px-8 desktop (DESIGN.md). */
export function Container<T extends ElementType = "div">({
  as,
  className = "",
  ...props
}: ContainerProps<T>) {
  const Tag: ElementType = as ?? "div";
  return (
    <Tag
      className={`mx-auto w-full max-w-site px-5 lg:px-8 ${className}`}
      {...props}
    />
  );
}
