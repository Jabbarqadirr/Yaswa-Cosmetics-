import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  size = 64,
  priority = false,
  withText = false,
}: {
  className?: string;
  size?: number;
  priority?: boolean;
  withText?: boolean;
}) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-3", className)} aria-label={siteConfig.name}>
      <Image
        src="/logo.png"
        alt=""
        width={size}
        height={size}
        priority={priority}
        className="logo-img h-auto rounded-full transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:rotate-[8deg]"
        style={{ width: size }}
      />
      {withText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-xl italic text-gold-gradient">Yaswa</span>
          <span className="mt-1 text-[0.6rem] uppercase tracking-[0.4em] text-gold-soft/80">Cosmetics</span>
        </span>
      )}
    </Link>
  );
}
