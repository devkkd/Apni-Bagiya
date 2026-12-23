import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-forest-deep py-24 lg:py-32">
      {/* Atmospheric subtle backdrop photo */}
      <Image
        src="/image/k-1.jpg"
        alt="Lush green farm rows nourished with organic soil"
        fill
        sizes="100vw"
        className="object-cover object-center opacity-20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(16,47,23,0.94) 0%, rgba(19,57,28,0.88) 60%, rgba(16,47,23,0.95) 100%)',
        }}
      />

      <div className="relative mx-auto max-w-[780px] px-5 text-center">
        <p className="inline-flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.22em] text-gold-soft">
          <span className="h-px w-7 bg-gold-soft/70" aria-hidden="true" />
          Start Growing Naturally
          <span className="h-px w-7 bg-gold-soft/70" aria-hidden="true" />
        </p>

        <h2
          className="mt-6 font-display font-medium leading-[1.08] tracking-[-0.015em] text-[#fcfaf4]"
          style={{ fontSize: 'clamp(2.3rem, 5vw, 3.85rem)' }}
        >
          Ready to bring your soil
          <br />
          <em className="font-normal italic text-gold-soft">back to life?</em>
        </h2>

        <p className="mx-auto mt-6 max-w-[50ch] text-[1rem] leading-[1.8] text-[#d6e2d4]">
          Order freshly screened Apni Bagiya vermicompost for your home pots today, or
          reach out directly for nursery and wholesale farm dispatch.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#fcfaf4] px-8 py-3.5 text-[0.9rem] font-semibold text-forest-deep transition hover:bg-gold-soft"
          >
            Order Your Pack
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </Link>

          <a
            href="https://wa.me/917347382102?text=Namaste%2C%20mujhe%20Apni%20Bagiya%20vermicompost%20order%20karna%20hai."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-[0.9rem] font-medium text-white backdrop-blur-sm transition hover:border-white hover:bg-white/20"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            WhatsApp Enquiry
          </a>
        </div>
      </div>
    </section>
  );
}
