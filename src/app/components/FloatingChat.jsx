'use client';

import { useState } from 'react';
import { MessageSquare, X, Sprout, ArrowUpRight } from 'lucide-react';

const QUICK_REPLIES = [
  {
    label: 'Order 1 kg / 2 kg / 5 kg pack',
    msg: 'Hi, I would like to order Apni Bagiya home garden vermicompost packs.',
  },
  {
    label: 'Bulk / nursery enquiry',
    msg: 'Hi, I am interested in bulk vermicompost supply (25 kg / 50 kg bags).',
  },
  {
    label: 'Ask how to use it',
    msg: 'Hi, I have a question about how to use vermicompost for my plants.',
  },
];

export default function FloatingChat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      {open && (
        <div className="w-[290px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_20px_60px_rgba(19,57,28,0.18)]">
          <div className="flex items-center gap-3 bg-forest-deep px-4 py-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/12 text-gold-soft">
              <Sprout className="h-4 w-4" strokeWidth={1.8} />
            </div>
            <div>
              <p className="font-display text-[0.98rem] font-medium text-white leading-tight">
                Apni Bagiya
              </p>
              <p className="text-[0.72rem] text-[#c9d6c7]">Garden support · Quick replies</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="ml-auto rounded-full p-1 text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>

          <div className="px-4 py-4">
            <p className="rounded-xl rounded-tl-sm bg-cream px-3.5 py-2.5 text-[0.86rem] leading-relaxed text-ink">
              Namaste! Tell us what you are growing and we will help you pick the right pack.
            </p>

            <div className="mt-3.5 flex flex-col gap-2">
              {QUICK_REPLIES.map((item) => (
                <a
                  key={item.label}
                  href={`https://wa.me/917347382102?text=${encodeURIComponent(item.msg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-line bg-paper px-3.5 py-2.5 text-[0.82rem] font-medium text-ink transition hover:border-forest hover:bg-cream hover:text-forest"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-mute" strokeWidth={1.7} />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close help widget' : 'Open help widget'}
        className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-forest-deep text-white shadow-[0_8px_24px_rgba(19,57,28,0.28)] transition hover:bg-forest"
      >
        {open ? (
          <X className="h-5 w-5" strokeWidth={1.8} />
        ) : (
          <MessageSquare className="h-5 w-5" strokeWidth={1.8} />
        )}
      </button>
    </div>
  );
}
