import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Package } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import { PRODUCTS, SITE } from '../../data/siteData';

export const metadata = {
  title: 'Products | Apni Bagiya Organic Vermicompost',
  description: 'Explore Apni Bagiya vermicompost in 1 kg, 2 kg, 5 kg home packs and 25 kg & 50 kg bulk bags.',
};

export default function ProductsPage() {
  const homePacks = PRODUCTS.filter((p) => p.category === 'Home Garden');
  const bulkPacks = PRODUCTS.filter((p) => p.category === 'Bulk & Commercial');

  return (
    <main>
      <PageHero
        eyebrow="Our Products"
        title="Simple packs for"
        italic="every size of garden."
        subtitle="The exact same freshly screened, odour-free vermicompost — sealed in clean 2 kg, 5 kg, and 10 kg pouches for homes."
        image="/image/pack-studio.jpg"
        imageAlt="Apni Bagiya vermicompost pouch beside ceramic soil bowl"
        breadcrumbs={[{ label: 'Products' }]}
      />

      {/* Home Garden Range */}
      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-[1260px] px-5">
          <div className="mb-12">
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              Home Garden Range
            </p>
            <h2 className="mt-4 font-display text-[2.2rem] font-medium text-ink">
              Balcony, terrace &amp; <em className="font-normal italic text-forest">kitchen packs</em>
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {homePacks.map((p) => (
              <article
                key={p.slug}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition ${
                  p.featured ? 'border-forest/40 shadow-[0_14px_38px_rgba(19,57,28,0.08)]' : 'border-line hover:border-forest/30'
                }`}
              >
                <Link href={`/products/${p.slug}`} className="relative block aspect-[6/6] overflow-hidden bg-linen">
                  <Image
                    src={p.image}
                    alt={`${p.title} ${p.weight}`}
                    fill
                    sizes="(min-width:768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3.5 py-1 text-[0.76rem] font-semibold text-forest-deep">
                    {p.weight}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-7">
                  <p className="text-[0.73rem] font-semibold uppercase tracking-[0.14em] text-gold">
                    {p.idealFor}
                  </p>
                  <h3 className="mt-2 font-display text-[1.6rem] font-medium text-ink">
                    <Link href={`/products/${p.slug}`} className="hover:text-forest">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-[1.7] text-mute">{p.summary}</p>

                  {/* <ul className="mt-5 space-y-2 border-t border-line/80 pt-5">
                    {p.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[0.84rem] text-ink/85">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" strokeWidth={2} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul> */}

                  <div className="mt-7 flex items-end justify-between border-t border-line/80 pt-5">
                    <div>
                      <span className="font-display text-[1.85rem] font-medium leading-none text-forest-deep">
                        {p.price}
                      </span>
                      <span className="ml-1.5 text-[0.76rem] text-mute">{p.unit}</span>
                    </div>

                    <Link
                      href={`/products/${p.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-forest-deep px-5 py-2 text-[0.82rem] font-semibold text-forest-deep transition hover:bg-forest-deep hover:text-white"
                    >
                      Details
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bulk & Wholesale */}
      <section className="border-y border-line bg-cream py-20 lg:py-28">
        <div className="mx-auto max-w-[1260px] px-5">
          <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
                <span className="h-px w-7 bg-gold" aria-hidden="true" />
                Commercial &amp; Farm Supply
              </p>
              <h2 className="mt-4 font-display text-[2.2rem] font-medium text-ink">
                Bulk bags for <em className="font-normal italic text-forest">nurseries &amp; farms</em>
              </h2>
            </div>
            <Link
              href="/become-a-dealer"
              className="inline-flex items-center gap-1.5 border-b border-forest pb-1 text-[0.88rem] font-semibold text-forest"
            >
              Interested in dealership?
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
            </Link>
          </div>

          <div className="grid gap-7 lg:grid-cols-2">
            {bulkPacks.map((p) => (
              <article
                key={p.slug}
                className="grid overflow-hidden rounded-2xl border border-line bg-white sm:grid-cols-[0.9fr_1.1fr]"
              >
                <div className="relative min-h-[240px] bg-linen">
                  <Image
                    src={p.image}
                    alt={`${p.title} ${p.weight}`}
                    fill
                    sizes="(min-width:1024px) 25vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-forest-deep px-3.5 py-1 text-[0.74rem] font-medium text-gold-soft">
                    <Package className="h-3.5 w-3.5" strokeWidth={1.7} />
                    {p.weight}
                  </span>
                </div>

                <div className="flex flex-col p-7">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.15em] text-gold">
                    {p.idealFor}
                  </p>
                  <h3 className="mt-2 font-display text-[1.55rem] font-medium text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-[0.88rem] leading-[1.7] text-mute">{p.summary}</p>
                  <p className="mt-4 text-[0.82rem] font-medium text-forest-deep">
                    {p.coverage}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <a
                      href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
                        `Namaste, mujhe ${p.title} (${p.weight}) ke wholesale quote chahiye.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-forest-deep px-5 py-2.5 text-[0.82rem] font-semibold text-white transition hover:bg-forest"
                    >
                      Get Quote
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </a>
                    <Link
                      href={`/products/${p.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-[0.82rem] font-medium text-ink transition hover:border-forest hover:text-forest"
                    >
                      Specs
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
