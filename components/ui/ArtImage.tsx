import { getImageProps } from "next/image";
import { cn } from "@/lib/utils";

/**
 * Art-directed image: a 16:9 desktop crop and a separate 4:5 mobile crop,
 * served through one <picture> so each device downloads only its own file.
 * Both sources go through the Next.js image optimiser.
 */
export function ArtImage({
  desktop,
  mobile,
  alt = "",
  priority = false,
  breakpoint = 768,
  className,
}: {
  desktop: string;
  mobile: string;
  alt?: string;
  priority?: boolean;
  /** Width (px) at which the desktop crop takes over. */
  breakpoint?: number;
  className?: string;
}) {
  const common = { alt, sizes: "100vw", quality: 85 } as const;
  const {
    props: { srcSet: desktopSet },
  } = getImageProps({ ...common, src: desktop, width: 2400, height: 1350 });
  const {
    props: { srcSet: mobileSet, ...img },
  } = getImageProps({ ...common, src: mobile, width: 1080, height: 1350 });

  return (
    <picture>
      <source media={`(min-width: ${breakpoint}px)`} srcSet={desktopSet} sizes="100vw" />
      <source media={`(max-width: ${breakpoint - 1}px)`} srcSet={mobileSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img
        {...img}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className={cn("absolute inset-0 h-full w-full object-cover", className)}
      />
    </picture>
  );
}
