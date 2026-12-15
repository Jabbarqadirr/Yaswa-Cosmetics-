import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  href,
  linkLabel = "View all",
  align = "left",
  className,
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  href?: string;
  linkLabel?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-5 sm:mb-14",
        align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className={cn(align === "center" && "flex flex-col items-center")}>
        {eyebrow && (
          <p className="eyebrow flex items-center gap-3" data-reveal>
            <span className="h-px w-8 bg-gold" aria-hidden />
            {eyebrow}
          </p>
        )}
        <h2 id={id} className="h-section mt-4 max-w-3xl" data-reveal>
          {title}
        </h2>
        {intro && (
          <p className="mt-4 max-w-xl text-ivory/65" data-reveal>
            {intro}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-3 text-xs uppercase tracking-[0.25em] text-gold"
          data-reveal
        >
          <span className="link-underline">{linkLabel}</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 transition-all duration-500 group-hover:bg-gold group-hover:text-ink">
            <Icon name="arrowRight" size={16} />
          </span>
        </Link>
      )}
    </div>
  );
}
