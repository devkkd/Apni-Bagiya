'use client';

import { useState } from 'react';
import { MessageCircle, Minus, Plus } from 'lucide-react';

const FAQS = [
  {
    q: 'What is vermicompost and how is it different from regular compost?',
    a: 'Vermicompost is organic manure produced when earthworms break down organic matter like cow dung. Compared with regular compost, it has a much finer coffee-ground texture, higher nutrient availability, and richer beneficial microbes — making it gentler and faster for plants to absorb.',
  },
  {
    q: 'Which pack size should I choose for my home garden?',
    a: 'For a compact balcony or 4–6 pots, the 1 kg pack is a great starting point. For 10–15 pots or a kitchen garden, pick the 2 kg pack. For terrace beds, nurseries, or monthly feeding, the 5 kg Value Pack or our 25 kg / 50 kg bulk bags offer the best value.',
  },
  {
    q: 'How do I apply vermicompost to my plants?',
    a: 'Mix 10–20% vermicompost into potting soil when repotting, or spread 2–3 handfuls around the base of established plants as a top-dressing and water it in. There are no complicated ratios or harsh precautions needed.',
  },
  {
    q: 'Is it safe for indoor plants, herbs, and edible vegetables?',
    a: 'Yes. It is 100% natural, odour-free when matured, and completely safe for indoor foliage, flowering plants, tulsi, vegetables, herbs, fruit trees, and succulents. It will never burn delicate roots.',
  },
  {
    q: 'How often should I use it?',
    a: 'Once every 4–6 weeks for potted plants during active growth, and at the start of each planting season for raised beds. Because nutrients release gradually, plants stay steadily nourished.',
  },
  {
    q: 'Does it have an unpleasant smell?',
    a: 'Not at all. Properly matured vermicompost has a calm, earthy aroma — much like wet garden soil after the first monsoon rain.',
  },
  {
    q: 'How should I store an opened bag?',
    a: 'Reseal the pouch and keep it in a cool, shaded corner away from direct sunlight. Stored well, the beneficial moisture and microbes remain effective for 6–8 months.',
  },
];

function FAQItem({ faq, index, isOpen, onToggle }) {
  return (
    <div className="border-b border-line last:border-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group flex w-full items-start gap-5 py-6 text-left focus-visible:outline-none"
      >
        <span className="mt-1 shrink-0 text-[0.76rem] font-semibold tabular-nums tracking-wider text-gold">
          {String(index + 1).padStart(2, '0')}
        </span>

        <span className="flex-1 font-display text-[1.15rem] font-medium leading-snug text-ink transition-colors group-hover:text-forest sm:text-[1.22rem]">
          {faq.q}
        </span>

        <span
          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
            isOpen
              ? 'border-forest bg-forest text-white'
              : 'border-line bg-white text-ink/70 group-hover:border-forest group-hover:text-forest'
          }`}
          aria-hidden="true"
        >
          {isOpen ? (
            <Minus className="h-3.5 w-3.5" strokeWidth={1.9} />
          ) : (
            <Plus className="h-3.5 w-3.5" strokeWidth={1.9} />
          )}
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-6 pl-9 pr-6 text-[0.93rem] leading-[1.82] text-mute sm:pl-10">
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-paper py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1260px] gap-14 px-5 lg:grid-cols-[0.9fr_1.5fr] lg:gap-20">
        {/* Left sticky column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-leaf">
            <span className="h-px w-7 bg-gold" aria-hidden="true" />
            Common Questions
          </p>

          <h2
            className="mt-5 font-display font-medium leading-[1.1] tracking-[-0.015em] text-ink"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3rem)' }}
          >
            Things gardeners
            <br />
            <em className="font-normal italic text-forest">often ask us.</em>
          </h2>

          <p className="mt-5 max-w-[34ch] text-[0.92rem] leading-[1.76] text-mute">
            Not sure which bag size to pick or how to apply it to a specific crop? Talk
            directly with our team.
          </p>

          <div className="mt-9 rounded-2xl border border-line bg-cream p-6">
            <p className="font-display text-[1.35rem] font-medium leading-snug text-ink">
              Still have a question?
            </p>
            <p className="mt-2 text-[0.86rem] leading-6 text-mute">
              Share a photo of your plant or garden — we are happy to help on WhatsApp.
            </p>
            <a
              href="https://wa.me/917347382102?text=Namaste%2C%20mere%20paas%20Apni%20Bagiya%20vermicompost%20ke%20baare%20mein%20ek%20sawaal%20hai."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest-deep px-5 py-2.5 text-[0.86rem] font-medium text-white transition hover:bg-forest"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Right clean hairline accordion */}
        <div className="border-t border-line">
          {FAQS.map((faq, i) => (
            <FAQItem
              key={faq.q}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
