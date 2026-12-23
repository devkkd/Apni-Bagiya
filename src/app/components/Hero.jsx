'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ArrowRight, MessageCircle, ShieldCheck, Sprout, Truck } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: Sprout, label: '100% Pure Organic' },
  { icon: ShieldCheck, label: 'Zero Chemical Additives' },
  { icon: Truck, label: 'Home & Bulk Dispatch' },
];

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      aria-label="Apni Bagiya hero"
      className="relative overflow-hidden bg-forest-deep"
    >
      {/* Background editorial photograph */}
      <div className="relative min-h-[600px] w-full sm:min-h-[640px] lg:min-h-[700px]">
        <Image
          src="/image/hero-garden.jpg"
          alt="Gardener scooping dark organic vermicompost into terracotta pots in a sunlit Indian home garden"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Soft directional editorial scrim so text stays effortlessly readable */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(16,42,22,0.88) 0%, rgba(16,42,22,0.68) 44%, rgba(16,42,22,0.22) 78%, rgba(16,42,22,0.08) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-40"
          style={{
            background: 'linear-gradient(to top, rgba(16,42,22,0.58), transparent)',
          }}
        />

        {/* Content */}
        <div className="relative mx-auto flex min-h-[600px] max-w-[1260px] flex-col justify-between px-5 pb-10 pt-20 sm:min-h-[640px] sm:pt-24 lg:min-h-[700px] lg:pb-12 lg:pt-28">
          <div className="max-w-[650px]">
            {/* Subtle hairline eyebrow — no pill badge */}
            <div className="hero-reveal mb-6 flex items-center gap-3 text-[0.76rem] font-medium uppercase tracking-[0.2em] text-gold-soft">
              <span className="h-px w-8 bg-gold-soft/80" aria-hidden="true" />
              <span>Natural Vermicompost · Crafted in India</span>
            </div>

            <h1
              className="hero-reveal font-display font-medium leading-[1.06] tracking-[-0.015em] text-[#fcfaf4]"
              style={{ fontSize: 'clamp(2.65rem, 5.6vw, 4.65rem)' }}
            >
              Living soil for
              <br />
              gardens that{' '}
              <em className="font-normal italic text-gold-soft">truly thrive.</em>
            </h1>

            <p className="hero-reveal mt-6 max-w-[46ch] text-[1.02rem] font-normal leading-[1.78] text-[#e4ece2] sm:text-[1.08rem]">
              Freshly screened, earthworm-rich vermicompost packed with care for balcony
              pots, kitchen gardens, plant nurseries, and working farms — with no chemicals
              and no shortcuts.
            </p>

            {/* CTAs */}
            <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="#products"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#fcfaf4] px-7 py-3.5 text-[0.9rem] font-semibold text-forest-deep transition hover:bg-gold-soft"
              >
                Explore Packs
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </Link>

              <a
                href="https://wa.me/917347382102?text=Namaste%2C%20mujhe%20Apni%20Bagiya%20vermicompost%20order%20karna%20hai."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-[0.9rem] font-medium text-white backdrop-blur-sm transition hover:border-white hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                Order on WhatsApp
              </a>
            </div>
          </div>

          {/* Bottom hairline anchor strip */}
          <div className="hero-reveal mt-16 flex flex-col gap-5 border-t border-white/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2.5 text-[0.84rem] text-[#e8efe7]">
                  <Icon className="h-4 w-4 text-gold-soft" strokeWidth={1.6} aria-hidden="true" />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className="hidden items-center gap-2 text-[0.78rem] uppercase tracking-[0.16em] text-[#dce6da]/85 md:flex">
              <span>1 kg</span>
              <span className="text-gold-soft">·</span>
              <span>2 kg</span>
              <span className="text-gold-soft">·</span>
              <span>5 kg</span>
              <span className="text-gold-soft">·</span>
              <span>25 &amp; 50 kg Bulk</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
