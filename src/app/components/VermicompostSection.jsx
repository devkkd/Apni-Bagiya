'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Droplets, Leaf, Recycle, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const BENEFITS = [
  {
    icon: Leaf,
    title: 'Balanced Nutrients',
    desc: 'Slow-release nitrogen, phosphorus, potassium, and trace minerals roots actually absorb.',
  },
  {
    icon: Droplets,
    title: 'Better Moisture Hold',
    desc: 'Loosens compacted soil and acts like a gentle sponge — less frequent watering in summer.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Root Burn',
    desc: '100% matured and gentle enough for tender seedlings, herbs, flowering pots, and indoor greens.',
  },
  {
    icon: Recycle,
    title: 'Pure Circular Cycle',
    desc: 'Upcycles cow dung and natural farm waste into dark, living humus with zero synthetic inputs.',
  },
];

export default function VermicompostSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.vermi-reveal', {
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
    <section ref={sectionRef} className="bg-paper py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1260px] items-center gap-14 px-5 lg:grid-cols-[1.08fr_1fr] lg:gap-20">
        {/* Text side */}
        <div>
          <p className="vermi-reveal flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
            <span className="h-px w-7 bg-gold" aria-hidden="true" />
            Living Humus
          </p>

          <h2
            className="vermi-reveal mt-5 font-display font-medium leading-[1.1] tracking-[-0.015em] text-ink"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}
          >
            What makes vermicompost
            <br />
            <em className="font-normal italic text-forest">so remarkably alive?</em>
          </h2>

          <p className="vermi-reveal mt-6 max-w-[54ch] text-[0.98rem] leading-[1.82] text-mute">
            Created naturally as earthworms and beneficial microbes break down organic cow
            dung and plant matter in shaded beds, Apni Bagiya vermicompost transforms tired,
            crusty soil into dark, breathable, moisture-rich earth — season after season.
          </p>

          {/* Clean hairline 2x2 benefits */}
          <div className="mt-10 grid gap-x-8 gap-y-7 border-t border-line pt-9 sm:grid-cols-2">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="vermi-reveal">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-cream text-forest">
                  <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                </div>
                <h3 className="font-display text-[1.22rem] font-medium text-ink">
                  {title}
                </h3>
                <p className="mt-1.5 text-[0.88rem] leading-[1.68] text-mute">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Image side */}
        <div className="vermi-reveal relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-soil">
            <Image
              src="/image/Lombricoompost.webp"
              alt="Hands holding rich dark organic vermicompost with active earthworms"
              fill
              sizes="(min-width:1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Editorial soil note strip below image */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4 text-[0.8rem] text-mute">
            <span>
              <strong className="font-semibold text-ink">Texture:</strong> Fine, crumbly, dark coffee-brown
            </span>
            <span>
              <strong className="font-semibold text-ink">Aroma:</strong> Fresh earth after first rain
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
