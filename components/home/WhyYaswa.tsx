import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

const rows: [string, boolean, boolean | "some", boolean | "some"][] = [
  ["Shades made for South Asian undertones", true, false, "some"],
  ["Tested in Karachi heat and humidity", true, false, false],
  ["Quality-checked, authentic formulas", true, "some", "some"],
  ["Try before you buy at our DHA store", true, true, false],
  ["Shade advice on WhatsApp", true, false, "some"],
  ["Cash on delivery nationwide", true, false, true],
  ["10% off + free shipping over Rs. 5,000", true, false, "some"],
  ["Professional courses and certification", true, false, false],
];

const Mark = ({ v }: { v: boolean | "some" }) =>
  v === true ? (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold text-ink">
      <Icon name="check" size={16} strokeWidth={2.2} />
      <span className="sr-only">Yes</span>
    </span>
  ) : v === "some" ? (
    <span className="text-xs uppercase tracking-[0.15em] text-mute">Sometimes</span>
  ) : (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-ivory/30">
      <Icon name="close" size={14} />
      <span className="sr-only">No</span>
    </span>
  );

export function WhyYaswa() {
  return (
    <section className="container-x py-20 lg:py-28" aria-labelledby="why-title">
      <SectionHeading
        id="why-title"
        eyebrow="Why Yaswa"
        title={
          <>
            The difference is in the <em className="text-gold-gradient">details</em>
          </>
        }
        align="center"
      />
      <div className="overflow-hidden rounded-3xl border border-gold/15" data-reveal>
        <table className="w-full text-left text-sm">
          <caption className="sr-only">How Yaswa compares with local markets and other online stores</caption>
          <thead>
            <tr className="border-b border-white/10 bg-charcoal">
              <th scope="col" className="p-4 font-normal text-mute sm:p-6">
                <span className="sr-only">Feature</span>
              </th>
              <th scope="col" className="bg-gold/10 p-4 text-center font-display text-lg text-gold sm:p-6">
                Yaswa
              </th>
              <th scope="col" className="hidden p-4 text-center font-normal text-ivory/60 sm:table-cell sm:p-6">
                Local market
              </th>
              <th scope="col" className="hidden p-4 text-center font-normal text-ivory/60 sm:table-cell sm:p-6">
                Other online stores
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, a, b, c]) => (
              <tr key={label} className="border-b border-white/5 last:border-0">
                <th scope="row" className="p-4 font-normal text-ivory/85 sm:p-6">
                  {label}
                </th>
                <td className="bg-gold/[0.04] p-4 text-center sm:p-6">
                  <Mark v={a} />
                </td>
                <td className="hidden p-4 text-center sm:table-cell sm:p-6">
                  <Mark v={b} />
                </td>
                <td className="hidden p-4 text-center sm:table-cell sm:p-6">
                  <Mark v={c} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-10 text-center" data-reveal>
        <Link href="/shop" className="btn btn-gold">
          Shop now
        </Link>
      </div>
    </section>
  );
}
