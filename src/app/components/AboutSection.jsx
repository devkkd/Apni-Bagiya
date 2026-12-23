'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { number: '500+', label: 'Home Gardens' },
  { number: '100%', label: 'Organic & Pure' },
  { number: '5', label: 'Pack Sizes' },
  { number: '0%', label: 'Synthetic Input' },
];

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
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
    <section ref={sectionRef} id="about" className="bg-paper py-24 lg:py-22">
      <div className="mx-auto grid max-w-[1260px] items-center gap-14 px-5 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        {/* Visual column — warm human photography */}
        <div className="about-reveal relative mx-auto w-full max-w-[540px]">
          <div className="relative aspect-[8/9] w-full overflow-hidden rounded-2xl bg-linen">
            <Image
              src="/image/k-3.png"
              alt="Farmer gently tending a young green plant in golden morning sunlight"
              fill
              sizes="(min-width:1024px) 540px, 100vw"
              className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          {/* Inset secondary garden photo */}
          <div className="absolute -bottom-7 -right-4 hidden w-[44%] overflow-hidden rounded-xl border-4 border-paper shadow-[0_16px_40px_rgba(19,57,28,0.14)] sm:block">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/image/img-3.png"
                alt="Sunlit Indian balcony filled with clay pots of tomatoes and fresh herbs"
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Quiet editorial caption */}
          <p className="mt-4 text-[0.78rem] tracking-wide text-mute sm:max-w-[52%]">
            Crafted for everyday plant lovers — from two pots on a window ledge to thriving
            nurseries.
          </p>
        </div>

        {/* Story column */}
        <div>
          <p className="about-reveal flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
            <span className="h-px w-7 bg-gold" aria-hidden="true" />
            Our Story
          </p>

          <h2
            className="about-reveal mt-5 font-display font-medium leading-[1.1] tracking-[-0.015em] text-ink"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)' }}
          >
            Nurturing gardens,
            <br />
            <em className="font-normal italic text-forest">one honest harvest</em> at a time.
          </h2>

          <div className="about-reveal mt-7 space-y-5 text-[0.98rem] leading-[1.82] text-mute">
            <p>
              Apni Bagiya began with a simple belief: growing healthy food and flowers at
              home should never require harsh chemicals or guesswork. We work directly with
              dedicated vermicompost production units where cow dung and organic farm waste
              are naturally transformed by earthworms.
            </p>
            <p>
              Every batch is properly matured, finely screened, and packed into practical{' '}
              <span className="font-medium text-ink">2 kg, 5 kg, and 10 kg</span> pouches for
              homes.
            </p>
          </div>

          {/* Clean hairline stats row */}
          <div className="about-reveal mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display text-[2rem] font-medium leading-none tracking-tight text-forest-deep">
                  {s.number}
                </p>
                <p className="mt-2 text-[0.76rem] font-medium uppercase tracking-[0.12em] text-mute">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <div className="about-reveal mt-10">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2.5 border-b border-forest pb-1.5 text-[0.9rem] font-semibold text-forest transition hover:border-gold hover:text-forest-deep"
            >
              Read our full story
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
