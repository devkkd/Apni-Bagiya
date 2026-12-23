'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';

const LANGUAGES = [
  { code: 'en', native: 'English', english: 'Default' },
  { code: 'hi', native: 'हिन्दी', english: 'Hindi' },
  { code: 'pa', native: 'ਪੰਜਾਬੀ', english: 'Punjabi' },
  { code: 'gu', native: 'ગુજરાતી', english: 'Gujarati' },
  { code: 'mr', native: 'मराठी', english: 'Marathi' },
  { code: 'ta', native: 'தமிழ்', english: 'Tamil' },
  { code: 'te', native: 'తెలుగు', english: 'Telugu' },
  { code: 'bn', native: 'বাংলা', english: 'Bengali' },
];

const INCLUDED_LANGS = LANGUAGES.map((l) => l.code).join(',');

function readSavedLanguage() {
  if (typeof document === 'undefined') return 'en';
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([a-z]{2})/);
  const code = match?.[1];
  return LANGUAGES.some((l) => l.code === code) ? code : 'en';
}

function setGoogTransCookie(lang) {
  if (typeof document === 'undefined') return;
  const host = window.location.hostname;
  const clear = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';

  if (lang === 'en') {
    document.cookie = `googtrans=; ${clear}`;
    document.cookie = `googtrans=; ${clear}; domain=.${host}`;
    document.cookie = `googtrans=; ${clear}; domain=${host}`;
    return;
  }

  const value = `/en/${lang}`;
  document.cookie = `googtrans=${value}; path=/`;
  if (host.includes('.')) {
    document.cookie = `googtrans=${value}; path=/; domain=.${host}`;
  }
}

function subscribeNoop() {
  return () => {};
}

export default function LanguageSwitcher() {
  const cookieLang = useSyncExternalStore(
    subscribeNoop,
    readSavedLanguage,
    () => 'en'
  );
  const [overrideLang, setOverrideLang] = useState(null);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  const selected = overrideLang ?? cookieLang;
  const currentLang = LANGUAGES.find((l) => l.code === selected) ?? LANGUAGES[0];

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      const container = document.getElementById('google_translate_element');
      if (!container || !window.google?.translate?.TranslateElement) return;
      if (container.childElementCount > 0) return;

      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: INCLUDED_LANGS,
          autoDisplay: false,
        },
        'google_translate_element'
      );
    };

    const existingScript = document.getElementById('google-translate-script');
    if (existingScript) {
      window.googleTranslateElementInit?.();
      return;
    }

    const script = document.createElement('script');
    script.id = 'google-translate-script';
    script.src =
      'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleSelect = (lang) => {
    setOpen(false);
    if (lang === selected) return;

    setOverrideLang(lang);
    setGoogTransCookie(lang);

    const combo = document.querySelector('.goog-te-combo');
    if (lang === 'en') {
      if (combo) {
        combo.value = 'en';
        combo.dispatchEvent(new Event('change'));
      }
      window.location.reload();
      return;
    }

    if (combo) {
      combo.value = lang;
      combo.dispatchEvent(new Event('change'));
      return;
    }

    window.location.reload();
  };

  return (
    <div ref={wrapperRef} className="notranslate relative inline-flex" translate="no">
      {/* Compact editorial trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Choose language"
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.72rem] font-medium text-white transition sm:gap-2 sm:px-3 sm:text-[0.75rem] ${
          open
            ? 'border-gold-soft/80 bg-white/15'
            : 'border-white/25 bg-white/10 hover:border-white/45 hover:bg-white/15'
        }`}
      >
        <Globe className="h-3.5 w-3.5 shrink-0 text-gold-soft" strokeWidth={1.6} aria-hidden="true" />
        <span className="max-w-[78px] truncate sm:max-w-none">{currentLang.native}</span>
        <ChevronDown
          className={`h-3 w-3 shrink-0 text-white/80 transition-transform duration-200 ${
            open ? 'rotate-180 text-gold-soft' : ''
          }`}
          strokeWidth={1.9}
          aria-hidden="true"
        />
      </button>

      {/* Custom dropdown popover */}
      {open && (
        <div
          role="listbox"
          aria-label="Available languages"
          className="absolute right-0 top-[calc(100%+8px)] z-[70] w-[216px] overflow-hidden rounded-2xl border border-line bg-white p-1.5 text-ink shadow-[0_18px_48px_rgba(19,57,28,0.18)]"
        >
          <p className="border-b border-line/80 px-3 pb-2 pt-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-mute">
            Select Language
          </p>

          <ul className="mt-1.5 max-h-[296px] space-y-0.5 overflow-y-auto">
            {LANGUAGES.map((lang) => {
              const active = lang.code === selected;
              return (
                <li key={lang.code} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => handleSelect(lang.code)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left transition ${
                      active
                        ? 'bg-sage-soft text-forest-deep'
                        : 'text-ink hover:bg-cream'
                    }`}
                  >
                    <span className="flex flex-col leading-tight">
                      <span className="text-[0.86rem] font-medium">{lang.native}</span>
                      <span className="mt-0.5 text-[0.7rem] text-mute">{lang.english}</span>
                    </span>
                    {active && (
                      <Check className="h-4 w-4 shrink-0 text-forest" strokeWidth={2.2} aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Hidden mount node required by Google Translate */}
      <div
        id="google_translate_element"
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] top-0 h-0 w-0 overflow-hidden opacity-0"
      />
    </div>
  );
}
