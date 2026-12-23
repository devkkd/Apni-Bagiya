import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, MessageCircle, Package, ShieldCheck, Truck } from 'lucide-react';
import CTASection from '../../components/CTASection';
import { PRODUCTS, SITE } from '../../../data/siteData';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ size: p.slug }));
}

export async function generateMetadata({ params }) {
  const { size } = await params;
  const product = PRODUCTS.find((p) => p.slug === size);
  if (!product) return { title: 'Product | Apni Bagiya' };
  return {
    title: `${product.title} (${product.weight}) | Apni Bagiya`,
    description: product.summary,
  };
}

export default async function ProductDetailPage({ params }) {
  const { size } = await params;
  const product = PRODUCTS.find((p) => p.slug === size);
  if (!product) notFound();

  const others = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <main>
      <section className="bg-paper py-12 lg:py-20">
        <div className="mx-auto max-w-[1260px] px-5">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-[0.8rem] text-mute">
            <Link href="/" className="hover:text-forest">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-forest">Products</Link>
            <span>/</span>
            <span className="font-medium text-ink">{product.weight}</span>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
            {/* Image */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-linen">
              <Image
                src={product.image}
                alt={`Apni Bagiya ${product.title} ${product.weight}`}
                fill
                priority
                sizes="(min-width:1024px) 540px, 100vw"
                className="object-cover"
              />
              <span className="absolute left-5 top-5 rounded-full bg-paper/95 px-4 py-1.5 text-[0.8rem] font-semibold text-forest-deep">
                {product.weight} · {product.category}
              </span>
            </div>

            {/* Info */}
            <div className="lg:pt-4">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.2em] text-gold">
                {product.idealFor}
              </p>

              <h1
                className="mt-3 font-display font-medium leading-[1.08] tracking-[-0.015em] text-ink"
                style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.5rem)' }}
              >
                {product.title}{' '}
                <em className="font-normal italic text-forest">{product.weight}</em>
              </h1>

              <div className="mt-6 flex items-baseline gap-2.5 border-y border-line py-5">
                <span className="font-display text-[2.2rem] font-medium leading-none text-forest-deep">
                  {product.price}
                </span>
                <span className="text-[0.85rem] text-mute">{product.unit}</span>
              </div>

              <p className="mt-6 max-w-[54ch] text-[0.98rem] leading-[1.82] text-mute">
                {product.summary}
              </p>

              <ul className="mt-7 space-y-3">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.92rem] text-ink/90">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-soft text-forest">
                      <Check className="h-3 w-3" strokeWidth={2.2} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
                    `Namaste, mujhe Apni Bagiya ${product.title} (${product.weight}) ke baare mein order/quote chahiye.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-forest-deep px-8 py-3.5 text-[0.9rem] font-semibold text-white transition hover:bg-forest"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                  Order on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-forest-deep px-7 py-3.5 text-[0.9rem] font-semibold text-forest-deep transition hover:bg-cream"
                >
                  Request Quote
                </Link>
              </div>

              {/* Meta specifications */}
              <div className="mt-10 grid gap-5 border-t border-line pt-8 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Package className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.7} />
                  <div>
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-mute">
                      Packaging
                    </p>
                    <p className="mt-1 text-[0.88rem] text-ink">{product.packaging}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.7} />
                  <div>
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-mute">
                      Coverage
                    </p>
                    <p className="mt-1 text-[0.88rem] text-ink">{product.coverage}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:col-span-2">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.7} />
                  <div>
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-mute">
                      How to Use
                    </p>
                    <p className="mt-1 text-[0.88rem] leading-6 text-mute">{product.usage}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other sizes */}
      <section className="border-t border-line bg-cream py-20">
        <div className="mx-auto max-w-[1260px] px-5">
          <h2 className="font-display text-[1.95rem] font-medium text-ink">
            Other pack sizes
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {others.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="group rounded-2xl border border-line bg-white p-7 transition hover:border-forest/40"
              >
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold">
                  {p.weight}
                </span>
                <h3 className="mt-2 font-display text-[1.45rem] font-medium text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-[0.86rem] leading-6 text-mute line-clamp-2">
                  {p.summary}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-line/80 pt-4">
                  <span className="font-display text-[1.35rem] font-medium text-forest-deep">
                    {p.price}
                  </span>
                  <ArrowRight className="h-4 w-4 text-forest transition-transform group-hover:translate-x-1" strokeWidth={1.7} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
