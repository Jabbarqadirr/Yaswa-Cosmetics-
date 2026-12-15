import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 font-display text-5xl sm:text-7xl">
        Lost in the <em className="text-gold-gradient">glow</em>
      </h1>
      <p className="mt-6 max-w-md text-ivory/70">The page you are looking for has moved or never existed.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-gold">
          Back home
        </Link>
        <Link href="/shop" className="btn btn-outline">
          Shop all
        </Link>
      </div>
    </section>
  );
}
