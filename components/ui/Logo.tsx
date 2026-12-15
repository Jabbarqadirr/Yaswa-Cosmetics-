import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Brand mark.
 * - `wordmark`: the logo's lettering set as live text (crisp at any size),
 *   used in the header bar.
 * - default: the round logo image, optionally with the name beside it.
 */
export function Logo({
  className,
  size = 64,
  priority = false,
  withText = false,
  wordmark = false,
}: {
  className?: string;
  size?: number;
  priority?: boolean;
  withText?: boolean;
  wordmark?: boolean;
}) {
  if (wordmark) {
    return (
      <Link href="/" className={cn("flex flex-col items-center leading-none", className)} aria-label={siteConfig.name}>
        <span className="text-gold-light font-display text-[1.85rem] italic leading-none lg:text-[2.3rem]">Yaswa</span>
        <span className="mt-1 pl-[0.4em] text-[0.56rem] uppercase tracking-[0.4em] text-gold-soft lg:text-[0.62rem]">Cosmetics</span>
      </Link>
    );
  }
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-3", className)} aria-label={siteConfig.name}>
      <Image
        src="/logo.png"
        alt=""
        width={size}
        height={size}
        priority={priority}
        className="logo-img h-auto rounded-full"
        style={{ width: size }}
      />
      {withText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-xl italic text-gold-gradient">Yaswa</span>
          <span className="mt-1 text-[0.6rem] uppercase tracking-[0.4em] text-gold-deep">Cosmetics</span>
        </span>
      )}
    </Link>
  );
}
