import { Leaf } from 'lucide-react';

const ITEMS = [
  '100% Organic & Natural',
  'Earthy, Odour-Free Humus',
  'Zero Chemical Additives',
  'Rich in Beneficial Microbes',
  'Gentle on Delicate Roots',
  'Screened & Freshly Packed',
  'Home Packs to Bulk Supply',
  'Pan-India Dispatch',
];

export default function TrustMarquee() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-label="Apni Bagiya promises"
      className="marquee-wrapper overflow-hidden border-y border-white/10 bg-forest-deep py-4 text-[#e9efe7]"
    >
      <div className="animate-marquee-slow flex w-max items-center">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center whitespace-nowrap">
            <span className="px-6 text-[0.78rem] font-medium uppercase tracking-[0.18em] text-[#e6ede4]">
              {label}
            </span>
            <Leaf className="h-3.5 w-3.5 text-gold-soft/80" strokeWidth={1.6} aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
