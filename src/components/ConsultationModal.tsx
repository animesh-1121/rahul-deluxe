import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Phone, X } from 'lucide-react';
import { HOTEL_INFO, ROOM_HIGHLIGHTS } from '../data/hotelData';

export type ModalState =
  | { type: 'closed' }
  | { type: 'inquiry'; preselect?: string }
  | { type: 'highlight'; id: string };

interface ConsultationModalProps {
  state: ModalState;
  onClose: () => void;
  onOpenInquiry: (preselect?: string) => void;
}

export function ConsultationModal({ state, onClose, onOpenInquiry }: ConsultationModalProps) {
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [inquiryType, setInquiryType] = useState('Deluxe Double Room Booking');

  useEffect(() => {
    if (state.type === 'inquiry') {
      setSubmittedName(null);
      if (state.preselect) setInquiryType(state.preselect);
    }
  }, [state]);

  useEffect(() => {
    if (state.type === 'closed') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [state.type, onClose]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setSubmittedName(String(formData.get('name') || 'Guest'));
  };

  const highlight =
    state.type === 'highlight' ? ROOM_HIGHLIGHTS.find((c) => c.id === state.id) : null;

  return (
    <AnimatePresence>
      {state.type !== 'closed' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[180] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            className="glass-panel relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-sm border border-[#C8A464]/30 p-6 text-[#F7F3EC] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#C6BEB2] transition-colors hover:border-[#C8A464] hover:text-[#F7F3EC]"
            >
              <X className="h-4 w-4" />
            </button>

            {state.type === 'inquiry' && (
              <>
                <p className="mb-2 text-[11px] font-medium tracking-[0.24em] text-[#C8A464] uppercase">
                  Hotel Rahul Deluxe · Nagpur
                </p>
                {submittedName ? (
                  <div>
                    <h3 className="font-serif-luxury text-3xl text-[#F7F3EC]">
                      Enquiry Noted, {submittedName}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#C6BEB2]">
                      For live availability, current room tariffs, or banquet quotes for{' '}
                      <strong className="text-[#F7F3EC]">{inquiryType}</strong>, call the front
                      desk directly:
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={HOTEL_INFO.phoneHref}
                        className="inline-flex items-center gap-2 rounded-sm bg-[#C8A464] px-5 py-2.5 text-xs font-semibold tracking-[0.16em] text-[#120F0C] uppercase"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {HOTEL_INFO.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={onClose}
                        className="rounded-sm border border-white/20 px-5 py-2.5 text-xs tracking-[0.16em] text-[#F7F3EC] uppercase"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="font-serif-luxury pr-8 text-3xl font-normal sm:text-4xl">
                      Stay &amp; Banquet Enquiry
                    </h3>
                    <p className="mt-2 text-sm text-[#C6BEB2]">
                      Check-in and check-out at 12:00 PM. Minimum age 18 with valid photo ID and
                      address proof.
                    </p>
                    <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                      <div>
                        <label
                          htmlFor="rd-name"
                          className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#C6BEB2] uppercase"
                        >
                          Name
                        </label>
                        <input
                          id="rd-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your name"
                          className="w-full rounded-sm border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder:text-white/30 focus:border-[#C8A464] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="rd-phone"
                          className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#C6BEB2] uppercase"
                        >
                          Phone Number
                        </label>
                        <input
                          id="rd-phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-sm border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder:text-white/30 focus:border-[#C8A464] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="rd-service"
                          className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#C6BEB2] uppercase"
                        >
                          Enquiry Type
                        </label>
                        <select
                          id="rd-service"
                          value={inquiryType}
                          onChange={(e) => setInquiryType(e.target.value)}
                          className="w-full rounded-sm border border-white/15 bg-[#171410] px-3.5 py-2.5 text-sm text-[#F7F3EC] focus:border-[#C8A464] focus:outline-none"
                        >
                          <option>Deluxe Double Room Booking</option>
                          <option>Indoor Banquet Hall (Wedding / Event)</option>
                          <option>Travel Desk Assistance</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="rd-notes"
                          className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#C6BEB2] uppercase"
                        >
                          Dates &amp; Details
                        </label>
                        <textarea
                          id="rd-notes"
                          name="notes"
                          rows={3}
                          placeholder="Check-in/out dates, extra rollaway bed, or event guest count..."
                          className="w-full rounded-sm border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder:text-white/30 focus:border-[#C8A464] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="mt-2 rounded-sm bg-[#C8A464] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#120F0C] uppercase transition-colors hover:bg-[#DFBC7E]"
                      >
                        Continue
                      </button>
                    </form>
                  </>
                )}
              </>
            )}

            {highlight && (
              <>
                <p className="mb-2 text-[11px] font-medium tracking-[0.24em] text-[#C8A464] uppercase">
                  {highlight.tag}
                </p>
                <h3 className="font-serif-luxury pr-8 text-3xl font-normal sm:text-4xl">
                  {highlight.title}
                </h3>
                <div className="mt-4 overflow-hidden rounded-sm border border-white/10">
                  <img
                    src={highlight.image}
                    alt={highlight.title}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#C6BEB2]">
                  {highlight.description}
                </p>
                <p className="mt-3 rounded-sm border border-white/10 bg-white/[0.03] p-3.5 text-xs leading-relaxed text-[#C6BEB2]">
                  {highlight.details}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenInquiry(
                      highlight.id === 'indoor-banquet'
                        ? 'Indoor Banquet Hall (Wedding / Event)'
                        : 'Deluxe Double Room Booking',
                    )
                  }
                  className="mt-6 rounded-sm bg-[#C8A464] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#120F0C] uppercase transition-colors hover:bg-[#DFBC7E]"
                >
                  Enquire Now
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
