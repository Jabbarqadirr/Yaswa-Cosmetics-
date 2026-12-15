import { siteConfig } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

/** Trust strip under the hero: 5 icon items, one row on desktop, 2 columns on phones. */
export function UspStrip() {
  return (
    <section aria-label="Why shop with us" className="bg-espresso text-on-dark">
      <ul className="mx-auto grid max-w-[1200px] grid-cols-2 px-4 py-4 sm:px-6 lg:grid-cols-5 lg:py-8">
        {siteConfig.usps.map((u, i) => (
          <li
            key={u.title}
            className={[
              "flex items-center gap-3 border-white/15 py-3.5 lg:justify-center lg:border-b-0 lg:px-3 lg:py-1",
              i < 4 ? "border-b" : "",
              i % 2 === 0 && i < 4 ? "border-r pr-3" : "pl-4",
              i === 4 ? "col-span-2 justify-center pl-0 lg:col-span-1" : "",
              i > 0 ? "lg:border-l lg:pl-4" : "lg:pl-0",
              "lg:border-r-0",
            ].join(" ")}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-gold-soft">
              <Icon name={u.icon} size={19} />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.82rem] font-semibold leading-tight text-white">{u.title}</span>
              <span className="mt-0.5 block text-[0.72rem] leading-snug text-on-dark/75">{u.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
