import Image, { type StaticImageData } from "next/image";

type ShapedPhotoProps = {
  src: string | StaticImageData;
  alt: string;
  /** corner: 12px radius with one oversized top-left corner. circle: round crop. */
  shape: "corner" | "circle";
  /** Required: how wide the photo renders at each breakpoint. */
  sizes: string;
  /** Hero / LCP image only. */
  preload?: boolean;
  /** Sets the box: aspect ratio, width, or absolute position. */
  className?: string;
  /** Which part of the photo to keep when the box crops it, e.g.
      "object-right" when the subject is off-center. Default: centered. */
  focus?: string;
};

const shapes = {
  corner: "rounded-card rounded-tl-shape",
  circle: "aspect-square rounded-full",
} as const;

/** The signature move: a key photo cropped into one large soft shape, placed
    on a pastel section (DESIGN.md › Imagery). Use on the hero plus at most one
    more per page; other images are plain rounded-card crops. */
export function ShapedPhoto({
  src,
  alt,
  shape,
  sizes,
  preload = false,
  className = "",
  focus = "object-center",
}: ShapedPhotoProps) {
  return (
    <div className={`relative overflow-hidden ${shapes[shape]} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        loading={preload ? "eager" : "lazy"}
        fetchPriority={preload ? "high" : undefined}
        className={`object-cover ${focus}`}
      />
    </div>
  );
}
