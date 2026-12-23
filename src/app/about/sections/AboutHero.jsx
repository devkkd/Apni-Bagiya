import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import PageHero from '../../components/PageHero';
import { SITE } from '../../../data/siteData';

export default function AboutHero() {
  return (
    <PageHero
      eyebrow="Our Story"
      title="Nurturing gardens,"
      italic="one honest harvest at a time."
      subtitle="Apni Bagiya was built on a quiet, simple belief — that every Indian home, balcony, nursery, and farm deserves honest, natural soil nutrition without harsh chemicals or guesswork."
      image="/image/k-2.jpg"
      imageAlt="Farmer tending a young green plant in golden morning light"
      breadcrumbs={[{ label: 'About Us' }]}
      actions={
        <>
          <Link
            href="/products"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#fcfaf4] px-7 py-3.5 text-[0.9rem] font-semibold text-forest-deep transition hover:bg-gold-soft"
          >
            Explore Our Packs
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </Link>
          <a
            href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
              'Namaste, mujhe Apni Bagiya ke baare mein jaankari chahiye.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-[0.9rem] font-medium text-white backdrop-blur-sm transition hover:border-white hover:bg-white/20"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            Talk to Us
          </a>
        </>
      }
    />
  );
}
