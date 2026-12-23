'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PackageCheck, ShoppingBag, Sprout, Sun } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    step: '01',
    title: 'Naturally Cultured',
    desc: 'Prepared in shaded vermicompost beds by dedicated production units using pure organic waste.',
    icon: Sun,
  },
  {
    step: '02',
    title: 'Screened & Packed Fresh',
    desc: 'Sieved to a fine, uniform texture and sealed cleanly in 1 kg, 2 kg, 5 kg, and bulk farm bags.',
    icon: PackageCheck,
  },
  {
    step: '03',
    title: 'Simple Ordering',
    desc: 'Message us on WhatsApp or request a quote — fast dispatch for both home gardens and nurseries.',
    icon: ShoppingBag,
  },
  {
    step: '04',
    title: 'Watch Soil Come Alive',
    desc: 'Mix into potting soil or spread as top-dressing every 4–6 weeks for stronger roots and greener leaves.',
    icon: Sprout,
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.step-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.72,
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
    <section ref={sectionRef} className="bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-[1260px] px-5">
        {/* Centered editorial heading */}
        <div className="step-reveal mx-auto mb-16 max-w-[580px] text-center">
          <p className="inline-flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
            <span className="h-px w-6 bg-gold" aria-hidden="true" />
            The Process
            <span className="h-px w-6 bg-gold" aria-hidden="true" />
          </p>
          <h2
            className="mt-4 font-display font-medium leading-[1.1] tracking-[-0.015em] text-ink"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)' }}
          >
            From earthworm beds
            <br />
            <em className="font-normal italic text-forest">to your doorstep.</em>
          </h2>
        </div>

        {/* Minimal horizontal editorial steps */}
        <div className="grid gap-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map(({ step, title, desc, icon: Icon }) => (
            <div key={step} className="step-reveal flex flex-col">
              <div className="flex items-center justify-between">
                <span className="font-display text-[2.4rem] font-normal italic leading-none text-gold">
                  {step}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-cream text-forest">
                  <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </span>
              </div>

              <h3 className="mt-6 font-display text-[1.35rem] font-medium leading-snug text-ink">
                {title}
              </h3>

              <p className="mt-2.5 text-[0.9rem] leading-[1.72] text-mute">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
