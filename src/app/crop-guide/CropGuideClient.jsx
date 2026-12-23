'use client';

import { useState } from 'react';
import { Clock, Sprout } from 'lucide-react';
import { CROP_GUIDE } from '../../data/siteData';

const CATEGORIES = ['All', 'Pots & Indoor', 'Vegetables', 'Flowers', 'Trees & Crops'];

export default function CropGuideClient() {
  const [active, setActive] = useState('All');

  const items =
    active === 'All'
      ? CROP_GUIDE
      : CROP_GUIDE.filter((item) => item.category === active);

  return (
    <section className="bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-[1260px] px-5">
        {/* Filter tabs */}
        <div className="mb-12 flex flex-wrap gap-2.5 border-b border-line pb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`rounded-full px-5 py-2 text-[0.84rem] font-medium transition ${
                active === cat
                  ? 'bg-forest-deep text-white'
                  : 'border border-line bg-white text-ink/80 hover:border-forest hover:text-forest'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clean grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.name}
              className="flex flex-col rounded-2xl border border-line bg-white p-7 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold">
                    {item.category}
                  </p>
                  <h2 className="mt-1.5 font-display text-[1.5rem] font-medium text-ink">
                    {item.name}
                  </h2>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-cream text-forest">
                  <Sprout className="h-4 w-4" strokeWidth={1.7} />
                </span>
              </div>

              <p className="mt-2 text-[0.84rem] text-mute">
                <strong className="font-medium text-ink/80">Examples:</strong> {item.examples}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-line/80 py-3.5 text-[0.86rem]">
                <span className="font-semibold text-forest-deep">{item.dose}</span>
                <span className="inline-flex items-center gap-1.5 text-mute">
                  <Clock className="h-3.5 w-3.5 text-gold" strokeWidth={1.7} />
                  {item.frequency}
                </span>
              </div>

              <p className="mt-4 text-[0.9rem] leading-[1.72] text-mute">{item.tip}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
