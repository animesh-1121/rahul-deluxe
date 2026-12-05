import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { EXPERTISE_CARDS, SIGNATURE_PROJECTS } from '../data/hotelData';

export type ModalState =
  | { type: 'closed' }
  | { type: 'inquiry'; preselect?: string }
  | { type: 'project'; id: string }
  | { type: 'expertise'; id: string };

interface ConsultationModalProps {
  state: ModalState;
  onClose: () => void;
  onOpenInquiry: (preselect?: string) => void;
}

export function ConsultationModal({ state, onClose, onOpenInquiry }: ConsultationModalProps) {
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [serviceChoice, setServiceChoice] = useState('Presidential Suites');

  useEffect(() => {
    if (state.type === 'inquiry') {
      setSubmittedName(null);
      if (state.preselect) setServiceChoice(state.preselect);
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

  const project =
    state.type === 'project' ? SIGNATURE_PROJECTS.find((p) => p.id === state.id) : null;
  const expertise =
    state.type === 'expertise' ? EXPERTISE_CARDS.find((c) => c.id === state.id) : null;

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
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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
                <p className="mb-2 text-[11px] font-medium tracking-[0.26em] text-[#C8A464] uppercase">
                  Private Consultation
                </p>
                {submittedName ? (
                  <div>
                    <h3 className="font-serif-luxury text-3xl text-[#F7F3EC]">
                      Thank you, <em className="italic text-[#C8A464]">{submittedName}</em>.
                    </h3>
                    <p className="mt-4 rounded-sm border border-[#C8A464]/30 bg-white/[0.04] p-4 text-sm leading-relaxed text-[#C6BEB2]">
                      Your inquiry regarding <strong className="text-[#F7F3EC]">{serviceChoice}</strong>{' '}
                      has been received by the Rahul Deluxe architectural studio. A senior director
                      will contact you within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={onClose}
                      className="mt-6 rounded-sm border border-[#C8A464] px-6 py-2.5 text-xs font-medium tracking-[0.16em] text-[#C8A464] uppercase transition-colors hover:bg-[#C8A464] hover:text-[#120F0C]"
                    >
                      Return to Walkthrough
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="font-serif-luxury pr-8 text-3xl font-normal sm:text-4xl">
                      Begin Your <em className="italic text-[#C8A464]">Rahul Deluxe</em> Commission
                    </h3>
                    <p className="mt-2 text-sm text-[#C6BEB2]">
                      Share your hotel, penthouse, or residential vision with our architectural team.
                    </p>
                    <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                      <div>
                        <label
                          htmlFor="rd-name"
                          className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#C6BEB2] uppercase"
                        >
                          Full Name
                        </label>
                        <input
                          id="rd-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Rahul Sharma"
                          className="w-full rounded-sm border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder:text-white/30 focus:border-[#C8A464] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="rd-email"
                          className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#C6BEB2] uppercase"
                        >
                          Email Address
                        </label>
                        <input
                          id="rd-email"
                          name="email"
                          type="email"
                          required
                          placeholder="rahul@example.com"
                          className="w-full rounded-sm border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder:text-white/30 focus:border-[#C8A464] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="rd-service"
                          className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#C6BEB2] uppercase"
                        >
                          Project Focus
                        </label>
                        <select
                          id="rd-service"
                          value={serviceChoice}
                          onChange={(e) => setServiceChoice(e.target.value)}
                          className="w-full rounded-sm border border-white/15 bg-[#171410] px-3.5 py-2.5 text-sm text-[#F7F3EC] focus:border-[#C8A464] focus:outline-none"
                        >
                          <option>Presidential Suites</option>
                          <option>Grand Lobbies &amp; Atriums</option>
                          <option>Private Dining &amp; Bars</option>
                          <option>Bespoke Private Residence</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="rd-notes"
                          className="mb-1.5 block text-[11px] tracking-[0.18em] text-[#C6BEB2] uppercase"
                        >
                          Brief &amp; Timeline
                        </label>
                        <textarea
                          id="rd-notes"
                          name="notes"
                          rows={3}
                          placeholder="Location, suite count or square footage, and target opening window..."
                          className="w-full rounded-sm border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-[#F7F3EC] placeholder:text-white/30 focus:border-[#C8A464] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="mt-2 rounded-sm bg-[#C8A464] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#120F0C] uppercase transition-colors hover:bg-[#DFBC7E]"
                      >
                        Request Private Consultation
                      </button>
                    </form>
                  </>
                )}
              </>
            )}

            {project && (
              <>
                <p className="mb-2 text-[11px] font-medium tracking-[0.24em] text-[#C8A464] uppercase">
                  {project.category}
                </p>
                <h3 className="font-serif-luxury pr-8 text-3xl font-normal sm:text-4xl">
                  {project.title}
                </h3>
                <div className="mt-4 overflow-hidden rounded-sm border border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#C6BEB2]">
                  {project.description}
                </p>
                <div className="mt-5 grid grid-cols-2 gap-4 border-y border-white/10 py-4 text-sm">
                  <div>
                    <div className="text-[10px] tracking-[0.2em] text-[#C8A464] uppercase">
                      Scale &amp; Year
                    </div>
                    <div className="mt-1 text-[#F7F3EC]">
                      {project.area} · {project.year}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] tracking-[0.2em] text-[#C8A464] uppercase">
                      Materiality
                    </div>
                    <div className="mt-1 text-[#F7F3EC]">{project.palette}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Presidential Suites')}
                  className="mt-6 rounded-sm bg-[#C8A464] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#120F0C] uppercase transition-colors hover:bg-[#DFBC7E]"
                >
                  Commission Similar Space
                </button>
              </>
            )}

            {expertise && (
              <>
                <p className="mb-2 text-[11px] font-medium tracking-[0.24em] text-[#C8A464] uppercase">
                  {expertise.tag}
                </p>
                <h3 className="font-serif-luxury pr-8 text-3xl font-normal sm:text-4xl">
                  {expertise.title}
                </h3>
                <div className="mt-4 overflow-hidden rounded-sm border border-white/10">
                  <img
                    src={expertise.image}
                    alt={expertise.title}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#C6BEB2]">
                  {expertise.details}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenInquiry(expertise.title)}
                  className="mt-6 rounded-sm bg-[#C8A464] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#120F0C] uppercase transition-colors hover:bg-[#DFBC7E]"
                >
                  Book {expertise.title} Brief
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
