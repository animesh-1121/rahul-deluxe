import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Menu, Phone, X } from 'lucide-react';
import {
  BANQUET_FACTS,
  HERO_FACTS,
  HOTEL_INFO,
  HOTEL_POLICIES,
  NEARBY_LANDMARKS,
  ROOM_HIGHLIGHTS,
} from './data/hotelData';
import hotelDiningImg from './assets/hotel-dining.jpg';
import { OpeningPreloader } from './components/OpeningPreloader';
import { ScrollHotelWalkthrough } from './components/ScrollHotelWalkthrough';
import { ContainerScroll3D, SpotlightCard } from './components/ui21';
import { ConsultationModal, type ModalState } from './components/ConsultationModal';

const InteractiveHotel3D = lazy(() =>
  import('./components/InteractiveHotel3D').then((m) => ({ default: m.InteractiveHotel3D })),
);

const revealMotion = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.05 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
};

export function App() {
  const [introKey] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalState, setModalState] = useState<ModalState>({ type: 'closed' });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    ['#mockup', '3D Room'],
    ['#rooms', 'Rooms'],
    ['#banquet', 'Banquet Hall'],
    ['#policies', 'Location & Policies'],
    ['#contact', 'Contact'],
  ] as const;

  return (
    <div className="relative min-h-screen bg-[#120F0C] text-[#F7F3EC]">
      {/* Opening Name Animation */}
      <OpeningPreloader playKey={introKey} />

      {/* Scroll-Scrubbed Hotel Walkthrough Background */}
      <ScrollHotelWalkthrough />

      {/* Header */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#120F0C]/88 py-3.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.4)]'
            : 'bg-gradient-to-b from-[#0F0C09]/80 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="font-serif-luxury text-xl tracking-wide text-[#F7F3EC] sm:text-2xl">
            Hotel Rahul <em className="italic text-[#C8A464]">Deluxe</em>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navItems.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="text-xs font-medium tracking-[0.15em] text-[#C6BEB2] uppercase transition-colors hover:text-[#C8A464]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setModalState({ type: 'inquiry' })}
              className="hidden rounded-sm bg-[#C8A464] px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-[#120F0C] uppercase transition-colors hover:bg-[#DFBC7E] sm:inline-flex"
            >
              Enquire Now
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-black/40 text-[#F7F3EC] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="glass-panel mt-3 mx-5 rounded-sm p-5 lg:hidden">
            <div className="flex flex-col gap-3.5">
              {navItems.map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif-luxury text-2xl text-[#F7F3EC]"
                >
                  {label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setModalState({ type: 'inquiry' });
                }}
                className="mt-2 rounded-sm bg-[#C8A464] py-2.5 text-xs font-semibold tracking-[0.16em] text-[#120F0C] uppercase"
              >
                Enquire Now
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="top" className="relative z-10">
        {/* 1. HERO SECTION */}
        <section className="relative flex min-h-screen flex-col justify-between px-5 pt-32 pb-10 sm:px-8 sm:pt-36">
          <div className="mx-auto my-auto max-w-4xl text-center">
            <p className="mb-4 text-[11px] font-medium tracking-[0.28em] text-[#C8A464] uppercase">
              Ganeshpeth Colony · Near ST Bus Stand, Nagpur
            </p>

            <h1 className="font-serif-luxury text-5xl font-normal leading-[1.04] tracking-tight text-[#F7F3EC] drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)] sm:text-7xl lg:text-8xl">
              Hotel Rahul
              <span className="block italic text-[#C8A464]">Deluxe, Nagpur</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#E4DDD2] sm:text-lg">
              Deluxe Double Rooms and an indoor banquet hall in Ganeshpeth Colony, next to the ST
              Bus Stand on Ghat Road / Subhash Road, with a 24-hour front desk.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#mockup"
                className="inline-flex items-center gap-2.5 rounded-sm bg-[#C8A464] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#120F0C] uppercase transition-colors hover:bg-[#DFBC7E]"
              >
                View 3D Room Layout
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setModalState({ type: 'inquiry' })}
                className="inline-flex items-center gap-2.5 rounded-sm border border-white/25 bg-black/45 px-7 py-3.5 text-xs font-medium tracking-[0.2em] text-[#F7F3EC] uppercase backdrop-blur-md transition-colors hover:border-[#C8A464] hover:text-[#C8A464]"
              >
                Room &amp; Banquet Enquiry
              </button>
            </div>
          </div>

          <div className="glass-panel mx-auto mt-12 w-full max-w-6xl rounded-sm px-6 py-7 sm:px-10">
            <div className="grid grid-cols-1 gap-6 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {HERO_FACTS.map((fact) => (
                <div key={fact.label} className="pt-4 text-center first:pt-0 sm:pt-0">
                  <div className="font-serif-luxury text-3xl font-normal text-[#F7F3EC] sm:text-4xl">
                    {fact.value}
                  </div>
                  <div className="mt-1.5 text-xs tracking-[0.16em] text-[#C6BEB2] uppercase">
                    {fact.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. PLAYABLE 3D ROOM MOCKUP */}
        <section id="mockup" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <motion.div {...revealMotion} className="mb-10 max-w-2xl">
              <p className="mb-3 text-[11px] font-medium tracking-[0.26em] text-[#C8A464] uppercase">
                Interactive Room Preview
              </p>
              <h2 className="font-serif-luxury text-4xl font-normal leading-tight text-[#F7F3EC] sm:text-5xl">
                Deluxe Double Room <em className="italic text-[#C8A464]">3D Layout</em>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6BEB2] sm:text-base">
                Drag to rotate, switch camera angles or lighting modes, and select markers 01–04 to
                inspect room furnishings and amenities.
              </p>
            </motion.div>

            <ContainerScroll3D>
              <Suspense
                fallback={
                  <div className="glass-panel flex h-[480px] items-center justify-center rounded-sm text-xs tracking-[0.22em] text-[#C8A464] uppercase">
                    Loading 3D Room...
                  </div>
                }
              >
                <InteractiveHotel3D />
              </Suspense>
            </ContainerScroll3D>
          </div>
        </section>

        {/* 3. ROOMS & SERVICES */}
        <section id="rooms" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl">
            <motion.div {...revealMotion} className="mb-10 max-w-2xl">
              <p className="mb-3 text-[11px] font-medium tracking-[0.26em] text-[#C8A464] uppercase">
                Accommodation &amp; Services
              </p>
              <h2 className="font-serif-luxury text-4xl font-normal text-[#F7F3EC] sm:text-5xl">
                Rooms &amp; <em className="italic text-[#C8A464]">Amenities</em>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {ROOM_HIGHLIGHTS.map((card) => (
                <SpotlightCard
                  key={card.id}
                  onClick={() => setModalState({ type: 'highlight', id: card.id })}
                  className="group cursor-pointer overflow-hidden p-5"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-sm border border-white/10">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-5">
                    <span className="text-[10px] font-medium tracking-[0.22em] text-[#C8A464] uppercase">
                      {card.tag}
                    </span>
                    <h3 className="font-serif-luxury mt-1.5 text-2xl font-normal text-[#F7F3EC]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C6BEB2]">
                      {card.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#C8A464] uppercase">
                      Details
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* 4. BANQUET HALL & EVENT RULES */}
        <section id="banquet" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <motion.div
              {...revealMotion}
              className="glass-panel grid grid-cols-1 items-center gap-8 rounded-sm p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className="overflow-hidden rounded-sm border border-white/10 lg:col-span-5">
                <img
                  src={hotelDiningImg}
                  alt="Indoor banquet hall at Hotel Rahul Deluxe, Nagpur"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 lg:pl-4">
                <p className="mb-3 text-[11px] font-medium tracking-[0.26em] text-[#C8A464] uppercase">
                  Banquet &amp; Events
                </p>
                <h2 className="font-serif-luxury text-4xl font-normal leading-tight text-[#F7F3EC] sm:text-5xl">
                  Indoor Banquet <em className="italic text-[#C8A464]">Hall</em>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#C6BEB2]">
                  Suitable for weddings, receptions, and family functions with vegetarian and
                  non-vegetarian catering options. Contact the desk for a current event quote.
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                  {BANQUET_FACTS.map((item) => (
                    <div key={item.label}>
                      <dt className="text-[10px] font-medium tracking-[0.2em] text-[#C8A464] uppercase">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-[#F7F3EC]">{item.value}</dd>
                    </div>
                  ))}
                </dl>

                <button
                  type="button"
                  onClick={() =>
                    setModalState({
                      type: 'inquiry',
                      preselect: 'Indoor Banquet Hall (Wedding / Event)',
                    })
                  }
                  className="mt-7 inline-flex items-center gap-2.5 rounded-sm bg-[#C8A464] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#120F0C] uppercase transition-colors hover:bg-[#DFBC7E]"
                >
                  Request Banquet Quote
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 5. LOCATION & HOUSE POLICIES */}
        <section id="policies" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12">
            <SpotlightCard className="p-7 sm:p-9 lg:col-span-6">
              <div className="mb-2 flex items-center gap-2 text-[#C8A464]">
                <MapPin className="h-4 w-4" />
                <span className="text-[11px] font-medium tracking-[0.24em] uppercase">
                  Location &amp; Transit
                </span>
              </div>
              <h2 className="font-serif-luxury text-3xl font-normal text-[#F7F3EC] sm:text-4xl">
                Ganeshpeth Colony, <em className="italic text-[#C8A464]">Nagpur</em>
              </h2>
              <p className="mt-3 text-sm text-[#C6BEB2]">{HOTEL_INFO.address}</p>

              <ul className="mt-6 divide-y divide-white/10">
                {NEARBY_LANDMARKS.map((loc) => (
                  <li
                    key={loc.place}
                    className="flex flex-wrap items-center justify-between gap-2 py-3.5 text-sm"
                  >
                    <span className="font-medium text-[#F7F3EC]">{loc.place}</span>
                    <span className="text-xs text-[#C8A464]">{loc.distance}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            <SpotlightCard className="p-7 sm:p-9 lg:col-span-6">
              <p className="mb-2 text-[11px] font-medium tracking-[0.24em] text-[#C8A464] uppercase">
                Guest Information
              </p>
              <h2 className="font-serif-luxury text-3xl font-normal text-[#F7F3EC] sm:text-4xl">
                House <em className="italic text-[#C8A464]">Policies</em>
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {HOTEL_POLICIES.map((policy) => (
                  <div
                    key={policy.title}
                    className="rounded-sm border border-white/10 bg-white/[0.03] p-4"
                  >
                    <h3 className="text-xs font-medium tracking-[0.16em] text-[#C8A464] uppercase">
                      {policy.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#C6BEB2]">{policy.value}</p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </section>

        {/* 6. DIRECT CONTACT */}
        <section id="contact" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28">
          <motion.div
            {...revealMotion}
            className="glass-panel mx-auto max-w-4xl rounded-sm border border-[#C8A464]/25 px-6 py-12 text-center sm:px-14 sm:py-16"
          >
            <p className="mb-3 text-[11px] font-medium tracking-[0.26em] text-[#C8A464] uppercase">
              Reservations &amp; Banquet Desk
            </p>
            <h2 className="font-serif-luxury text-4xl font-normal text-[#F7F3EC] sm:text-5xl">
              Contact Hotel Rahul <em className="italic text-[#C8A464]">Deluxe</em>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#C6BEB2] sm:text-base">
              {HOTEL_INFO.address}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setModalState({ type: 'inquiry' })}
                className="rounded-sm bg-[#C8A464] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#120F0C] uppercase transition-colors hover:bg-[#DFBC7E]"
              >
                Send Enquiry
              </button>
              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-black/35 px-8 py-3.5 text-xs font-medium tracking-[0.2em] text-[#F7F3EC] uppercase transition-colors hover:border-[#C8A464] hover:text-[#C8A464]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C8A464]" />
                {HOTEL_INFO.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0E0B09]/95 px-5 py-14 backdrop-blur-xl sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="font-serif-luxury text-2xl text-[#F7F3EC]">
                Hotel Rahul <em className="italic text-[#C8A464]">Deluxe</em>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#C6BEB2]">
                {HOTEL_INFO.address}
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="mb-4 text-[11px] font-medium tracking-[0.22em] text-[#C8A464] uppercase">
                Sections
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C6BEB2]">
                <li>
                  <a href="#mockup" className="hover:text-[#F7F3EC]">
                    3D Room Layout
                  </a>
                </li>
                <li>
                  <a href="#rooms" className="hover:text-[#F7F3EC]">
                    Rooms &amp; Amenities
                  </a>
                </li>
                <li>
                  <a href="#banquet" className="hover:text-[#F7F3EC]">
                    Banquet Hall
                  </a>
                </li>
                <li>
                  <a href="#policies" className="hover:text-[#F7F3EC]">
                    Location &amp; Policies
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="mb-4 text-[11px] font-medium tracking-[0.22em] text-[#C8A464] uppercase">
                Front Desk
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C6BEB2]">
                <li>
                  <a href={HOTEL_INFO.phoneHref} className="hover:text-[#F7F3EC]">
                    {HOTEL_INFO.phoneDisplay}
                  </a>
                </li>
                <li>Check-in &amp; Check-out: {HOTEL_INFO.checkInOut}</li>
                <li>24-hour front desk &amp; travel desk</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-xs text-[#C6BEB2]/65">
            <span>&copy; 2026 Hotel Rahul Deluxe, Nagpur.</span>
            <span>Ganeshpeth Colony, Maharashtra 440018</span>
          </div>
        </div>
      </footer>

      <ConsultationModal
        state={modalState}
        onClose={() => setModalState({ type: 'closed' })}
        onOpenInquiry={(preselect) => setModalState({ type: 'inquiry', preselect })}
      />
    </div>
  );
}

export default App;
