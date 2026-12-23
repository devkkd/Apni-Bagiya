'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Mail,
  Phone,
  Leaf,
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

const NAV = [
  { label: 'About', href: '/about' },
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'Home Pack — 2 kg', href: '/products/2kg', note: 'Balconies & small pots' },
      { label: 'Garden Pack — 5 kg', href: '/products/5kg', note: 'Kitchen & terrace gardens' },
      { label: 'Value Pack — 10 kg', href: '/products/10kg', note: 'Regular gardeners' },
      // { label: 'Bulk — 25 kg & 50 kg', href: '/products/50kg', note: 'Nurseries & farms' },
    ],
  },
  {
    label: 'Vermicompost',
    href: '/vermicompost',
    children: [
      { label: 'What is vermicompost?', href: '/what-is-vermicompost' },
      { label: 'Key benefits', href: '/advantages' },
      { label: 'How it is made', href: '/process' },
    ],
  },
  {
    label: 'Applications',
    href: '/application',
    children: [
      { label: 'Greenhouse & Polyhouse', href: '/greenhouse' },
      { label: 'Garden Landscaping', href: '/landscaping' },
      { label: 'Plant Nurseries', href: '/nursery' },
      { label: 'Farmhouses & Resorts', href: '/farmhouse' },
    ],
  },
  { label: 'Crop Guide', href: '/crop-guide' },
  {
    label: 'Contact',
    href: '/contact',
    children: [
      { label: 'Order / Enquiry', href: '/contact' },
      { label: 'Become a dealer', href: '/become-a-dealer' },
      { label: 'Export enquiry', href: '/export-enquiry' },
    ],
  },
];

const CONTACT = {
  email: 'apnibagiya1@gmail.com',
  tagline: 'Pure Organic Vermicompost · Home & Farm Supply',
  phone: '+91 734 738 2102',
  tel: '+917347382102',
};

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const pathname = usePathname();
  const prevPath = useRef(pathname);

  const close = () => {
    setMenuOpen(false);
    setOpenIndex(null);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdowns/menu on outside click or Escape key
  useEffect(() => {
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenIndex(null);
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenIndex(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Close dropdown after route navigation (defer state reset outside sync effect body)
  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    const id = requestAnimationFrame(() => {
      setOpenIndex(null);
      setMenuOpen(false);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? 'shadow-[0_6px_28px_rgba(19,57,28,0.08)]' : ''
        }`}
    >
      {/* Top announcement strip */}
      <div className="bg-forest-deep text-[#e8efe7]">
        <div className="mx-auto flex max-w-[1260px] items-center justify-between gap-2 px-3.5 py-2 text-[0.72rem] font-normal tracking-wide sm:gap-3 sm:px-5 sm:text-[0.76rem]">
          {/* Left: full email on tablet/desktop, compact email icon + phone on mobile */}
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-4">
            <a
              href={`mailto:${CONTACT.email}`}
              aria-label={`Email ${CONTACT.email}`}
              className="flex min-w-0 shrink-0 items-center gap-1.5 text-[#dce6da] transition hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-gold-soft" strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden truncate md:inline">{CONTACT.email}</span>
              <span className="sr-only md:hidden">{CONTACT.email}</span>
            </a>

            <span className="h-3.5 w-px shrink-0 bg-white/20 md:hidden" aria-hidden="true" />

            <a
              href={`tel:${CONTACT.tel}`}
              className="flex shrink-0 items-center gap-1.5 whitespace-nowrap font-medium text-white transition hover:text-gold-soft md:hidden"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-gold-soft" strokeWidth={1.6} aria-hidden="true" />
              <span>{CONTACT.phone}</span>
            </a>
          </div>

          {/* Center tagline on desktop */}
          <span className="hidden items-center gap-1.5 whitespace-nowrap text-[#dce6da] lg:flex">
            <Leaf className="h-3.5 w-3.5 shrink-0 text-gold-soft" strokeWidth={1.6} aria-hidden="true" />
            {CONTACT.tagline}
          </span>

          {/* Right: phone (tablet/desktop) + language switcher */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <a
              href={`tel:${CONTACT.tel}`}
              className="hidden items-center gap-1.5 whitespace-nowrap font-medium text-white transition hover:text-gold-soft md:flex"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-gold-soft" strokeWidth={1.6} aria-hidden="true" />
              <span>{CONTACT.phone}</span>
            </a>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="border-b border-line bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex h-[78px] max-w-[1260px] items-center justify-between gap-4 px-5">
          {/* Logo */}
          <Link
            href="/"
            onClick={close}
            aria-label="Apni Bagiya home"
            className="flex shrink-0 items-center gap-2.5"
          >
            <div className="overflow-hidden">
              <Image
                src="/logo.png"
                alt="Apni Bagiya"
                width={132}
                height={96}
                priority
                className="h-[80px] w-auto object-contain"
              />
            </div>
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-forest-deep transition hover:border-forest lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.7} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.7} />
            )}
          </button>

          {/* Navigation */}
          <nav
            aria-label="Main"
            className={`${menuOpen ? 'flex' : 'hidden'
              } absolute inset-x-0 top-full z-50 max-h-[78vh] flex-col gap-3 overflow-y-auto border-b border-line bg-paper px-5 pb-6 pt-3 shadow-xl lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-6 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
          >
            <ul className="flex flex-col lg:flex-row lg:items-center lg:gap-1">
              {NAV.map((item, i) => {
                const open = openIndex === i;
                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => {
                      if (item.children && window.matchMedia('(min-width: 1024px)').matches) {
                        setOpenIndex(i);
                      }
                    }}
                    onMouseLeave={() => {
                      if (item.children && window.matchMedia('(min-width: 1024px)').matches) {
                        setOpenIndex(null);
                      }
                    }}
                  >
                    {item.children ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-haspopup="true"
                          onClick={() => setOpenIndex(open ? null : i)}
                          className={`flex w-full items-center justify-between gap-1 border-b border-line/70 py-3.5 text-[0.9rem] font-medium transition lg:w-auto lg:justify-start lg:border-0 lg:px-3 lg:py-6 ${open ? 'text-forest' : 'text-ink/80 hover:text-forest'
                            }`}
                        >
                          {item.label}
                          <ChevronDown
                            className={`h-3.5 w-3.5 text-mute transition-transform duration-200 ${open ? 'rotate-180 text-forest' : ''
                              }`}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </button>

                        <ul
                          className={`${open ? 'block' : 'hidden'
                            } ml-2 border-l border-gold/60 py-1.5 pl-2 lg:absolute lg:left-0 lg:top-[calc(100%-6px)] lg:ml-0 lg:min-w-[248px] lg:rounded-xl lg:border lg:border-line lg:bg-white lg:p-2 lg:shadow-[0_18px_48px_rgba(19,57,28,0.12)]`}
                        >
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link
                                href={c.href}
                                onClick={close}
                                className="flex flex-col rounded-lg px-3.5 py-2.5 transition hover:bg-cream"
                              >
                                <span className="text-[0.88rem] font-medium text-ink">
                                  {c.label}
                                </span>
                                {c.note && (
                                  <span className="mt-0.5 text-[0.75rem] text-mute">
                                    {c.note}
                                  </span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={close}
                        className="block border-b border-line/70 py-3.5 text-[0.9rem] font-medium text-ink/80 transition hover:text-forest lg:border-0 lg:px-3 lg:py-6"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            <Link
              href="/contact"
              onClick={close}
              className="mt-2 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-5 py-2.5 text-[0.86rem] font-medium tracking-wide text-white transition hover:bg-forest-deep lg:mt-0"
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
