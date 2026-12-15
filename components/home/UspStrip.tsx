import { siteConfig } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

export function UspStrip() {
  return (
    <section aria-label="Why shop with us" className="border-y border-gold/15 bg-charcoal/60">
      <ul className="container-x grid grid-cols-2 gap-y-6 py-8 sm:grid-cols-3 lg:grid-cols-5 lg:py-10">
        {siteConfig.usps.map((u, i) => (
          <li
            key={u.title}
            data-reveal
            className={`group flex items-center gap-4 px-2 ${i === 4 ? "col-span-2 justify-center sm:col-span-1 sm:justify-start" : ""} lg:justify-center lg:border-l lg:border-white/5 lg:first:border-0`}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-gold group-hover:text-ink">
              <Icon name={u.icon} size={20} />
            </span>
            <span>
              <span className="block text-sm font-medium text-ivory">{u.title}</span>
              <span className="block text-xs text-mute">{u.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
