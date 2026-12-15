import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

type Mark = boolean | "some";

const rows: [string, Mark, Mark, Mark][] = [
  ["Shades made for South Asian undertones", true, false, "some"],
  ["Tested in Karachi heat and humidity", true, false, false],
  ["Quality-checked, authentic formulas", true, "some", "some"],
  ["Try before you buy at our DHA store", true, true, false],
  ["Shade advice on WhatsApp", true, false, "some"],
  ["Cash on delivery nationwide", true, false, true],
  ["10% off + free shipping over Rs. 5,000", true, false, "some"],
  ["Professional courses and certification", true, false, false],
];

const cols = [
  { full: "Yaswa", short: "Yaswa" },
  { full: "Local market", short: "Market" },
  { full: "Other online stores", short: "Online" },
];

function Cell({ v }: { v: Mark }) {
  if (v === true)
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold-deep text-white">
        <Icon name="check" size={15} strokeWidth={2.4} />
        <span className="sr-only">Yes</span>
      </span>
    );
  if (v === "some")
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold-soft text-[1rem] font-semibold text-gold-dark">
        <span aria-hidden>~</span>
        <span className="sr-only">Sometimes</span>
      </span>
    );
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-smoke text-mute">
      <Icon name="close" size={13} strokeWidth={2.2} />
      <span className="sr-only">No</span>
    </span>
  );
}

/** "Why choose Yaswa": comparison table (short column labels on phones). */
export function WhyYaswa() {
  return (
    <section className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 lg:py-14" aria-labelledby="why-title">
      <div className="text-center">
        <p className="eyebrow-dots text-gold-deep">The Yaswa difference</p>
        <h2 id="why-title" className="mt-4 font-display text-[1.9rem] font-semibold leading-tight text-ivory sm:text-[2.4rem]">
          Why choose <em className="text-gold-gradient">Yaswa</em>
        </h2>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-line shadow-[0_18px_40px_-30px_rgb(31_27_23/0.6)] lg:mt-10" data-reveal>
        <table className="w-full table-fixed text-left">
          <caption className="sr-only">How Yaswa compares with local markets and other online stores</caption>
          <colgroup>
            <col />
            <col className="w-[64px] sm:w-[130px] lg:w-[170px]" />
            <col className="w-[64px] sm:w-[130px] lg:w-[170px]" />
            <col className="w-[64px] sm:w-[130px] lg:w-[170px]" />
          </colgroup>
          <thead>
            <tr className="bg-espresso text-on-dark">
              <th scope="col" className="px-3 py-4 text-[0.78rem] font-medium sm:px-6">
                Feature
              </th>
              {cols.map((c, i) => (
                <th
                  key={c.full}
                  scope="col"
                  className={`px-1 py-4 text-center text-[0.74rem] font-medium sm:text-[0.85rem] ${i === 0 ? "bg-gold-deep text-white" : ""}`}
                >
                  <span className="sm:hidden">{c.short}</span>
                  <span className="hidden sm:inline">{c.full}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, a, b, c], r) => (
              <tr key={label} className={r % 2 ? "bg-cream/60" : "bg-white"}>
                <th scope="row" className="px-3 py-3.5 text-[0.84rem] font-normal leading-snug text-ivory sm:px-6 sm:text-[0.95rem]">
                  {label}
                </th>
                <td className="bg-gold-soft/25 px-1 py-3.5 text-center">
                  <Cell v={a} />
                </td>
                <td className="px-1 py-3.5 text-center">
                  <Cell v={b} />
                </td>
                <td className="px-1 py-3.5 text-center">
                  <Cell v={c} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-8 text-center">
        <Link href="/shop" className="pill pill-solid">
          Shop now
        </Link>
      </div>
    </section>
  );
}
