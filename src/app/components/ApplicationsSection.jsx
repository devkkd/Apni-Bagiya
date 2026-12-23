'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SPACES = [
  {
    title: 'Balcony & Kitchen Gardens',
    eyebrow: 'Home Growers',
    desc: 'Lush tomatoes, chillies, coriander, tulsi, and roses thriving in everyday clay pots.',
    img: '/image/balcony-garden.jpg',
    href: '/landscaping',
    span: 'col-span-1 sm:col-span-1 lg:col-span-7',
    aspect: 'aspect-[4/3] sm:aspect-[16/10]',
  },
  {
    title: 'Plant Nurseries & Greenhouses',
    eyebrow: 'Commercial Growers',
    desc: 'Uniform germination, stronger root plugs, and healthier saplings ready for transplant.',
    img: '/image/nursery-scene.jpg',
    href: '/nursery',
    span: 'col-span-1 sm:col-span-1 lg:col-span-5',
    aspect: 'aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full',
  },
  {
    title: 'Farms, Orchards & Row Crops',
    eyebrow: 'Bulk Agriculture',
    desc: 'Restores soil organic carbon and improves long-term yield resilience across acreage.',
    img: '/image/k-1.jpg',
    href: '/farmhouse',
    span: 'col-span-1 sm:col-span-1 lg:col-span-5',
    aspect: 'aspect-[4/3] sm:aspect-[16/10]',
  },
  {
    title: 'Terrace Beds & Seedlings',
    eyebrow: 'Everyday Care',
    desc: 'Gentle enough for fresh seed trays, delicate indoor foliage, and weekly top-dressing.',
    img: '/image/k-2.jpg',
    href: '/greenhouse',
    span: 'col-span-1 sm:col-span-1 lg:col-span-7',
    aspect: 'aspect-[4/3] sm:aspect-[16/10]',
  },
];

export default function ApplicationsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.app-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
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
      className="border-t border-line bg-linen/60 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1260px] px-5">
        {/* Header */}
        <div className="app-reveal mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[540px]">
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
              <span className="h-px w-7 bg-gold" aria-hidden="true" />
              Where It Works
            </p>
            <h2
              className="mt-4 font-display font-medium leading-[1.1] tracking-[-0.015em] text-ink"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}
            >
              Built for balconies,
              <br />
              <em className="font-normal italic text-forest">nurseries &amp; open fields.</em>
            </h2>
          </div>

          <Link
            href="/crop-guide"
            className="group inline-flex w-fit items-center gap-2 border-b border-ink/40 pb-1 text-[0.88rem] font-medium text-ink transition hover:border-forest hover:text-forest"
          >
            View full crop guide
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.7} />
          </Link>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
          {SPACES.map((space) => (
            <Link
              key={space.title}
              href={space.href}
              className={`app-reveal group relative block overflow-hidden rounded-2xl bg-forest-deep ${space.span} ${space.aspect}`}
            >
              <Image
                src={space.img}
                alt={space.title}
                fill
                sizes="(min-width:1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background:
                    'linear-gradient(to top, rgba(16,42,22,0.88) 0%, rgba(16,42,22,0.34) 48%, rgba(16,42,22,0.06) 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-8">
                <div>
                  <p className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-gold-soft sm:text-[0.72rem]">
                    {space.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-display text-[1.2rem] font-medium leading-tight text-white sm:text-[1.55rem] lg:text-[1.75rem]">
                    {space.title}
                  </h3>
                  <p className="mt-1.5 max-w-[44ch] text-[0.82rem] leading-relaxed text-[#e2ebe0] sm:mt-2 sm:text-[0.87rem]">
                    {space.desc}
                  </p>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-sm transition group-hover:bg-gold-soft group-hover:text-forest-deep sm:h-10 sm:w-10">
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.8} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
