import Link from 'next/link';
import { ArrowRight, Sprout } from 'lucide-react';

export default function AboutCTA() {
  return (
    <section className="bg-cream py-24 lg:py-28">
      <div className="mx-auto max-w-[760px] px-5 text-center">
        <div className="mx-auto mb-7 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-forest">
          <Sprout className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </div>

        <h2
          className="font-display font-medium leading-[1.1] tracking-[-0.015em] text-ink"
          style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.2rem)' }}
        >
          Ready to give your plants
          <br />
          <em className="font-normal italic text-forest">what they truly deserve?</em>
        </h2>

        <p className="mx-auto mt-5 max-w-[48ch] text-[0.97rem] leading-[1.8] text-mute">
          Pick the pack size that fits your home garden or talk with our team for bulk
          nursery and farm supply.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2.5 rounded-full bg-forest-deep px-8 py-3.5 text-[0.9rem] font-semibold text-white transition hover:bg-forest"
          >
            Explore Products
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 rounded-full border border-forest-deep px-8 py-3.5 text-[0.9rem] font-semibold text-forest-deep transition hover:bg-forest-deep hover:text-white"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
