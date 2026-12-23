'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckCircle2,
  HeartHandshake,
  Layers,
  Leaf,
  Package,
  Sprout,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    icon: Leaf,
    title: 'Naturally Sourced',
    desc: 'Directly from dedicated, long-running vermicompost units — zero synthetic inputs, zero shortcuts.',
  },
  {
    icon: Package,
    title: 'Honest Pack Sizes',
    desc: 'Clean, practical 2 kg, 5 kg, and 10 kg pouches for homes',
  },
  {
    icon: HeartHandshake,
    title: 'Made for Every Grower',
    desc: 'Whether you tend two herbs on a sill or manage a full nursery, our quality stays consistent.',
  },
  {
    icon: Sprout,
    title: 'Richer Soil Structure',
    desc: 'Boosts aeration, root respiration, microbial diversity, and water retention naturally.',
  },
  {
    icon: CheckCircle2,
    title: 'Effortless to Use',
    desc: 'No complex mixing schedules or protective gloves required — simply blend or top-dress.',
  },
  {
    icon: Layers,
    title: 'Fair, Accessible Pricing',
    desc: 'Dependable organic nutrition priced sensibly so every Indian home can grow healthier plants.',
  },
];

export default function WhyUsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.why-reveal', {
        y: 20,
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
    <section ref={sectionRef} className="bg-forest-deep py-24 text-[#f2f6f1] lg:py-32">
      <div className="mx-auto max-w-[1260px] px-5">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.45fr] lg:gap-20">
          {/* Left sticky editorial intro */}
          <div className="why-reveal lg:sticky lg:top-28 lg:self-start">
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-gold-soft">
              <span className="h-px w-7 bg-gold-soft/80" aria-hidden="true" />
              Why Apni Bagiya
            </p>

            <h2
              className="mt-5 font-display font-medium leading-[1.1] tracking-[-0.015em] text-[#fcfaf4]"
              style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.1rem)' }}
            >
              Quiet quality you can
              <br />
              <em className="font-normal italic text-gold-soft">feel in your hands.</em>
            </h2>

            <p className="mt-6 max-w-[36ch] text-[0.95rem] leading-[1.8] text-[#c7d5c5]">
              Good vermicompost shouldn&apos;t smell harsh, clump like mud, or hide fillers.
              Every bag we pack is dark, crumbly, clean, and genuinely alive.
            </p>
          </div>

          {/* Right hairline-divided grid */}
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {REASONS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="why-reveal border-t border-white/15 pt-7"
              >
                <Icon
                  className="h-5 w-5 text-gold-soft"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-[1.35rem] font-medium text-white">
                  {title}
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-[1.72] text-[#c7d5c5]">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
