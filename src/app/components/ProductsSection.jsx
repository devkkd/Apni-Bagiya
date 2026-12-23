'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Package } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PRODUCTS = [
  {
    id: '2kg',
    weight: '2 kg',
    title: 'Starter Pack',
    idealFor: '4–6 balcony pots & herbs',
    desc: 'A clean, easy-to-store pouch for first-time growers, indoor plants, money plants, and window-sill herbs.',
    price: '₹99',
    unit: 'per pack',
    image: '/image/2kg.png',
    features: ['Resealable pouch', 'Odour-free humus', 'Ready to mix'],
    href: '/products/2kg',
  },
  {
    id: '5kg',
    weight: '5 kg',
    title: 'Home Garden Pack',
    idealFor: '10–15 pots & kitchen greens',
    desc: 'Our most balanced everyday size for flowering plants, tulsi, tomatoes, chillies, and seasonal repotting.',
    price: '₹179',
    unit: 'per pack',
    image: '/image/5kg.png',
    features: ['Best for balconies', 'Slow-release nutrition', 'Freshly screened'],
    featured: true,
    href: '/products/5kg',
  },
  {
    id: '10kg',
    weight: '10 kg',
    title: 'Value Family Pack',
    idealFor: 'Terrace gardens & raised beds',
    desc: 'Generous supply for passionate gardeners, vegetable patches, small lawns, and monthly garden feeding.',
    price: '₹399',
    unit: 'per pack',
    image: '/image/10kg.png',
    features: ['Maximum savings', 'Season-long care', 'Ideal for gifting'],
    href: '/products/10kg',
  },
];

export default function ProductsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.prod-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="products"
      className="border-y border-line bg-cream py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1260px] px-5">
        {/* Asymmetric header */}
        <div className="prod-reveal mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[560px]">
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              Home Garden Range
            </p>
            <h2
              className="mt-4 font-display font-medium leading-[1.1] tracking-[-0.015em] text-ink"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}
            >
              Thoughtful packs for
              <br />
              <em className="font-normal italic text-forest">every size of garden.</em>
            </h2>
          </div>

          <p className="max-w-[38ch] text-[0.94rem] leading-7 text-mute">
            Every pack contains the same finely screened, fully matured vermicompost —
            choose the weight that fits how much you grow.
          </p>
        </div>

        {/* Product grid */}
        <div className="grid gap-7 md:grid-cols-3">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              className={`prod-reveal group flex flex-col overflow-hidden rounded-2xl border bg-white transition-colors duration-300 ${
                product.featured
                  ? 'border-forest/40 shadow-[0_14px_40px_rgba(19,57,28,0.09)]'
                  : 'border-line hover:border-forest/30'
              }`}
            >
              {/* Studio product image */}
              <div className="relative aspect-[6/6] w-full overflow-hidden bg-linen">
                <Image
                  src={`${product.image}`}
                  alt={`Apni Bagiya ${product.weight} vermicompost pouch`}
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="rounded-full bg-paper/95 px-3.5 py-1 text-[0.76rem] font-semibold tracking-wide text-forest-deep backdrop-blur-sm">
                    {product.weight}
                  </span>
                  {product.featured && (
                    <span className="rounded-full bg-forest-deep px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-gold-soft">
                      Popular
                    </span>
                  )}
                </div>
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-6 lg:p-7">
                <p className="text-[0.74rem] font-medium uppercase tracking-[0.14em] text-gold">
                  {product.idealFor}
                </p>
                <h3 className="mt-2 font-display text-[1.6rem] font-medium leading-tight text-ink">
                  {product.title}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-[1.7] text-mute">{product.desc}</p>

                {/* <ul className="mt-5 space-y-2 border-t border-line/80 pt-5">
                  {product.features.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[0.84rem] text-ink/85"
                    >
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-forest"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul> */}

                {/* Price + order action */}
                <div className="mt-7 flex items-end justify-between gap-4 border-t border-line/80 pt-5">
                  <div>
                    <span className="font-display text-[1.85rem] font-medium leading-none text-forest-deep">
                      {product.price}
                    </span>
                    <span className="ml-1.5 text-[0.76rem] text-mute">{product.unit}</span>
                  </div>

                  <a
                    href={`https://wa.me/917347382102?text=${encodeURIComponent(
                      `Namaste, mujhe Apni Bagiya ${product.title} (${product.weight}) order karna hai.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[0.83rem] font-semibold transition ${
                      product.featured
                        ? 'bg-forest-deep text-white hover:bg-forest'
                        : 'border border-forest-deep text-forest-deep hover:bg-forest-deep hover:text-white'
                    }`}
                  >
                    Order Now
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bulk / Farm / Nursery callout band */}
        <div className="prod-reveal mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-forest-deep p-7 text-white sm:p-9 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-gold-soft">
              <Package className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <div>
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                Bulk &amp; Wholesale · 25 kg &amp; 50 kg Bags
              </p>
              <h3 className="mt-1 font-display text-[1.5rem] font-medium leading-snug text-white">
                Supplying nurseries, landscapers &amp; farms?
              </h3>
              <p className="mt-1 max-w-[56ch] text-[0.9rem] text-[#c9d6c7]">
                Get consistent moisture-balanced batches, wholesale pricing, and scheduled
                dispatch tailored to your acreage or nursery volume.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#fcfaf4] px-6 py-3 text-[0.87rem] font-semibold text-forest-deep transition hover:bg-gold-soft"
          >
            Request Bulk Quote
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
