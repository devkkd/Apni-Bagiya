import Link from 'next/link';
import Image from 'next/image';
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';

const NAV_LINKS = [
  {
    heading: 'Products',
    links: [
      { label: 'Starter Pack — 2 kg', href: '/products/2kg' },
      { label: 'Home Garden — 5 kg', href: '/products/5kg' },
      { label: 'Value Pack — 10 kg', href: '/products/10kg' },
      // { label: 'Bulk — 25 kg & 50 kg', href: '/products/50kg' },
    ],
  },
  {
    heading: 'Explore',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'What is Vermicompost', href: '/what-is-vermicompost' },
      { label: 'Crop Guide', href: '/crop-guide' },
      { label: 'Plant Nurseries', href: '/nursery' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'Contact & Orders', href: '/contact' },
      { label: 'Become a Dealer', href: '/become-a-dealer' },
      { label: 'Export Enquiry', href: '/export-enquiry' },
      // { label: 'Common Questions', href: '#faq' },
    ],
  },
];

const CONTACT = {
  email: 'apnibagiya1@gmail.com',
  phone: '+91 734 738 2102',
  tel: '+917347382102',
  address: 'Gujarat, India · Pan-India Dispatch',
};

export default function Footer() {
  return (
    <footer className="bg-[#dce6da] text-forest-deep">
      <div className="mx-auto max-w-[1260px] px-6 pb-10 pt-14 lg:pt-16">
        {/* Top row: optically trimmed logo + social icons on one center axis */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-forest-deep/15 pb-9 sm:flex-row sm:items-center">
          <Link
            href="/"
            aria-label="Apni Bagiya home"
            className="relative block h-[86px] w-[120px] shrink-0 overflow-hidden"
          >
            <Image
              src="/logo.png"
              alt="Apni Bagiya"
              width={1152}
              height={864}
              className="absolute max-w-none select-none"
              style={{
                width: '129.15%',
                height: '135.42%',
                left: '-16.82%',
                top: '-14.11%',
              }}
            />
          </Link>

          <div className="flex items-center gap-3">
            <span className="mr-1 hidden text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-forest-deep/65 sm:inline">
              Follow us
            </span>
            <a
              href={`https://wa.me/${CONTACT.tel.replace('+', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-forest-deep/20 bg-white/45 text-forest-deep transition hover:border-forest-deep hover:bg-forest-deep hover:text-white"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-forest-deep/20 bg-white/45 text-forest-deep transition hover:border-forest-deep hover:bg-forest-deep hover:text-white"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-forest-deep/20 bg-white/45 text-forest-deep transition hover:border-forest-deep hover:bg-forest-deep hover:text-white"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Main 4-column grid: every heading and body row shares the exact same baseline */}
        <div className="grid items-start gap-10 py-11 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
          {/* About & contact column */}
          <div>
            <p className="mb-5 text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-[#8d6b20]">
              Apni Bagiya
            </p>
            <p className="max-w-[34ch] text-[0.9rem] leading-7 text-forest-deep/85">
              Pure, earthworm-crafted vermicompost packed with care for home balconies,
              kitchen gardens, plant nurseries, and farms across India.
            </p>

            <div className="mt-6 space-y-2.5 text-[0.86rem]">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2.5 text-forest-deep transition hover:text-forest"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#8d6b20]" strokeWidth={1.6} aria-hidden="true" />
                <span className="truncate">{CONTACT.email}</span>
              </a>
              <a
                href={`tel:${CONTACT.tel}`}
                className="flex items-center gap-2.5 text-forest-deep transition hover:text-forest"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#8d6b20]" strokeWidth={1.6} aria-hidden="true" />
                {CONTACT.phone}
              </a>
              <div className="flex items-center gap-2.5 text-forest-deep/85">
                <MapPin className="h-4 w-4 shrink-0 text-[#8d6b20]" strokeWidth={1.6} aria-hidden="true" />
                {CONTACT.address}
              </div>
            </div>
          </div>

          {/* Nav columns */}
          {NAV_LINKS.map((col) => (
            <div key={col.heading}>
              <p className="mb-5 text-[0.74rem] font-semibold uppercase tracking-[0.18em] text-[#8d6b20]">
                {col.heading}
              </p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center gap-1.5 text-[0.9rem] text-forest-deep/90 transition hover:text-forest-deep"
                    >
                      <span className="underline-offset-4 group-hover:underline">{l.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-80"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Hairline divider */}
        <div className="h-px w-full bg-forest-deep/15" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center text-[0.82rem] text-forest-deep/80 sm:flex-row sm:text-left">
          <p>© 2026 Apni Bagiya. All rights reserved.</p>

          <p className="text-[0.82rem] text-forest-deep/85">
            Crafted and Powered by{' '}
            <a
              href="https://www.kontentkraftdigital.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-forest-deep underline decoration-forest-deep/40 underline-offset-4 transition hover:text-forest hover:decoration-forest"
            >
              Kontent Kraft Digital
            </a>
          </p>

          <div className="flex gap-6">
            <Link href="/privacy" className="transition hover:text-forest-deep hover:underline underline-offset-4">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-forest-deep hover:underline underline-offset-4">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
