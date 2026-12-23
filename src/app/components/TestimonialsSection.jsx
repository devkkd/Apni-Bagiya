'use client';

import { Star } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    role: 'Balcony Gardener',
    initials: 'PS',
    text: 'I tried the 1 kg pack on my rose plants and within a month the new shoots looked so healthy that I immediately ordered the 5 kg bag. Clean, earthy smell and genuine results.',
  },
  {
    name: 'Ramesh Patel',
    location: 'Ahmedabad',
    role: 'Terrace Kitchen Garden',
    initials: 'RP',
    text: 'My rooftop kitchen garden grows tomatoes and green chillies year-round. Switching to Apni Bagiya vermicompost made the soil soft and dark again — packaging is neat too.',
  },
  {
    name: 'Sunita Verma',
    location: 'New Delhi',
    role: 'Plant Collector',
    initials: 'SV',
    text: 'Honest quality with zero foul smell. The moisture retention in my balcony pots improved noticeably through Delhi summer. Definitely my regular order now.',
  },
  {
    name: 'Arjun Nair',
    location: 'Pune',
    role: 'Home Grower',
    initials: 'AN',
    text: 'Gifted the 2 kg pack to my mother for her indoor plants. Her money plant and ferns have never looked fuller. Simple product done properly.',
  },
  {
    name: 'Kavita Joshi',
    location: 'Bengaluru',
    role: 'Nursery Owner',
    initials: 'KJ',
    text: 'Ordered bulk bags for our plant nursery — timely dispatch and very consistent screening. Sapling root health has been great and our buyers love it.',
  },
  {
    name: 'Deepa Menon',
    location: 'Kochi',
    role: 'Herb Garden',
    initials: 'DM',
    text: 'My curry leaf and tulsi plants responded beautifully to the 2 kg pack. Feels like rich forest soil rather than dusty factory compost.',
  },
];

function ReviewCard({ r }) {
  return (
    <figure className="flex w-[340px] shrink-0 flex-col rounded-2xl border border-line bg-white p-7 sm:w-[370px]">
      <div className="flex gap-0.5 text-gold" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} aria-hidden="true" />
        ))}
      </div>

      <blockquote className="mt-4 flex-1 text-[0.92rem] leading-[1.78] text-ink/85">
        &ldquo;{r.text}&rdquo;
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3.5 border-t border-line/80 pt-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linen text-[0.78rem] font-semibold tracking-wide text-forest-deep">
          {r.initials}
        </div>
        <div>
          <p className="font-display text-[1.02rem] font-medium leading-tight text-ink">
            {r.name}
          </p>
          <p className="mt-0.5 text-[0.76rem] text-mute">
            {r.role} · {r.location}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

export default function TestimonialsSection() {
  const row1 = [...REVIEWS, ...REVIEWS];
  const row2 = [...REVIEWS.slice(3), ...REVIEWS.slice(0, 3), ...REVIEWS.slice(3), ...REVIEWS.slice(0, 3)];

  return (
    <section className="relative overflow-hidden bg-paper py-24 lg:py-32">
      <div className="mx-auto mb-14 max-w-[1260px] px-5">
        <div className="mx-auto max-w-[560px] text-center">
          <p className="inline-flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
            <span className="h-px w-6 bg-gold" aria-hidden="true" />
            Community Notes
            <span className="h-px w-6 bg-gold" aria-hidden="true" />
          </p>
          <h2
            className="mt-4 font-display font-medium leading-[1.1] tracking-[-0.015em] text-ink"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)' }}
          >
            Voices from{' '}
            <em className="font-normal italic text-forest">growing homes</em>
          </h2>
        </div>
      </div>

      {/* Contained marquee with properly scoped fade edges */}
      <div className="marquee-wrapper relative select-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28"
          style={{ background: 'linear-gradient(to right, #fcfbf8, transparent)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28"
          style={{ background: 'linear-gradient(to left, #fcfbf8, transparent)' }}
        />

        <div className="overflow-hidden">
          <div className="animate-marquee-left flex w-max gap-5 py-2 will-change-transform">
            {row1.map((r, i) => (
              <ReviewCard key={`r1-${i}`} r={r} />
            ))}
          </div>
        </div>

        <div className="mt-5 overflow-hidden">
          <div className="animate-marquee-right flex w-max gap-5 py-2 will-change-transform">
            {row2.map((r, i) => (
              <ReviewCard key={`r2-${i}`} r={r} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
