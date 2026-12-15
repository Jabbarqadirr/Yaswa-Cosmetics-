import { siteConfig, whatsappLink } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

/** Floating WhatsApp chat button (server component: number comes from env). */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(`Hi ${siteConfig.name}, I have a question.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-[0_10px_30px_-8px_rgba(200,162,124,0.6)] transition-[transform,bottom] duration-500 hover:scale-110 lg:bottom-6 lg:right-6 [html[data-sticky-bar]_&]:bottom-[9.5rem] lg:[html[data-sticky-bar]_&]:bottom-24"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-gold/40 [animation-duration:2.5s] [animation-iteration-count:4]" aria-hidden />
      <Icon name="whatsapp" size={26} strokeWidth={1.6} className="relative" />
    </a>
  );
}
