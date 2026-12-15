import Link from "next/link";
import { footerNav, siteConfig } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { Newsletter } from "./Newsletter";

export function Footer() {
  const { store, contact } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-ink pb-20 lg:pb-0">
      {/* Newsletter band */}
      <section className="relative border-b border-gold/10" aria-labelledby="newsletter-title">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_50%_80%_at_50%_0%,rgba(200,162,124,0.12),transparent)]" />
        <div className="container-x relative grid items-center gap-8 py-16 lg:grid-cols-2 lg:py-20">
          <div data-reveal>
            <p className="eyebrow">Join the Yaswa circle</p>
            <h2 id="newsletter-title" className="mt-3 font-display text-3xl sm:text-4xl">
              Beauty notes, <em className="text-gold-gradient">first access</em> and private offers
            </h2>
          </div>
          <div data-reveal data-reveal-delay="0.1">
            <Newsletter />
          </div>
        </div>
      </section>

      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4" data-reveal>
          <Logo size={72} withText />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/60">
            Yaswa Cosmetics is a Karachi beauty house creating pigment-rich colour, skincare and hair essentials, and
            training the next generation of artists at the Yaswa Academy.
          </p>
          <div className="mt-6 flex gap-3">
            {siteConfig.socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.name} on ${s.name}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-500 hover:-translate-y-1 hover:bg-gold hover:text-ink"
              >
                <Icon name={s.icon} size={17} />
              </a>
            ))}
          </div>
        </div>

        <nav className="lg:col-span-2" aria-labelledby="f-shop" data-reveal>
          <h3 id="f-shop" className="eyebrow mb-5">
            Shop
          </h3>
          <ul className="space-y-3 text-sm">
            {footerNav.shop.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline text-ivory/70 hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="lg:col-span-2" aria-labelledby="f-help" data-reveal>
          <h3 id="f-help" className="eyebrow mb-5">
            Yaswa
          </h3>
          <ul className="space-y-3 text-sm">
            {footerNav.help.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline text-ivory/70 hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4" data-reveal>
          <h3 className="eyebrow mb-5">Visit us</h3>
          <address className="space-y-4 text-sm not-italic text-ivory/70">
            <a href={store.mapLink} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-gold">
              <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-gold" />
              <span>
                {store.name}
                <br />
                {store.street}, {store.area}, {store.city}
              </span>
            </a>
            <a href={contact.phoneHref} className="flex gap-3 hover:text-gold">
              <Icon name="phone" size={18} className="shrink-0 text-gold" />
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="flex gap-3 hover:text-gold">
              <Icon name="mail" size={18} className="shrink-0 text-gold" />
              {contact.email}
            </a>
            <div className="flex gap-3">
              <Icon name="clock" size={18} className="mt-0.5 shrink-0 text-gold" />
              <span>
                {contact.hours.map((h) => (
                  <span key={h.days} className="block">
                    {h.days}: {h.time}
                  </span>
                ))}
              </span>
            </div>
          </address>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-ivory/60 sm:flex-row">
          <p>
            © {year} {siteConfig.name}. {siteConfig.tagline}.
          </p>
          <div className="flex items-center gap-3">
            <span className="rounded border border-white/10 px-2 py-1 uppercase tracking-wider">Cash on Delivery</span>
            <span className="rounded border border-white/10 px-2 py-1 uppercase tracking-wider">PKR</span>
          </div>
        </div>
      </div>

      {/* Oversized watermark */}
      {/* Drawn with CSS content: purely decorative, so not read or contrast-checked as text */}
      <div
        aria-hidden
        className="pointer-events-none select-none text-center font-display text-[22vw] italic leading-[0.8] text-gold/[0.04] before:content-['Yaswa']"
      />
    </footer>
  );
}
