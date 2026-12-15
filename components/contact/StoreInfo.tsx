import { siteConfig, whatsappLink } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

/** Address, hours and contact channels (server component). */
export function StoreInfo() {
  const { store, contact } = siteConfig;
  const rows = [
    { icon: "pin" as const, label: "Visit", body: `${store.street}, ${store.area}, ${store.city}`, href: store.mapLink, external: true },
    { icon: "phone" as const, label: "Call", body: contact.phone, href: contact.phoneHref },
    { icon: "whatsapp" as const, label: "WhatsApp", body: "Chat with a shade expert", href: whatsappLink("Hi Yaswa, I need help choosing a product."), external: true },
    { icon: "mail" as const, label: "Email", body: contact.email, href: `mailto:${contact.email}` },
  ];
  return (
    <div className="space-y-4">
      {rows.map((r) => (
        <a
          key={r.label}
          href={r.href}
          {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="group flex items-center gap-5 rounded-2xl border border-white/10 p-5 transition-colors hover:border-gold/50"
          data-reveal
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors group-hover:bg-gold group-hover:text-ink">
            <Icon name={r.icon} size={20} />
          </span>
          <span>
            <span className="block text-xs uppercase tracking-[0.2em] text-mute">{r.label}</span>
            <span className="block text-ivory">{r.body}</span>
          </span>
        </a>
      ))}
      <div className="flex items-start gap-5 rounded-2xl border border-white/10 p-5" data-reveal>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 text-gold">
          <Icon name="clock" size={20} />
        </span>
        <span>
          <span className="block text-xs uppercase tracking-[0.2em] text-mute">Store hours</span>
          {contact.hours.map((h) => (
            <span key={h.days} className="block text-ivory">
              {h.days}: <span className="text-ivory/70">{h.time}</span>
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
