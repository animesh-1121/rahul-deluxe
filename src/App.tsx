import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Menu, Phone, Play, Sparkles, Star, X } from 'lucide-react';
import {
  BANQUET_FACTS,
  HERO_FACTS,
  HOTEL_INFO,
  HOTEL_POLICIES,
  MARQUEE_HIGHLIGHTS,
  NEARBY_LANDMARKS,
  ROOM_HIGHLIGHTS,
} from './data/hotelData';
import hotelDiningImg from './assets/hotel-dining.jpg';
import { OpeningPreloader } from './components/OpeningPreloader';
import { ScrollHotelWalkthrough } from './components/ScrollHotelWalkthrough';
import { ContainerScroll3D, InfiniteMarquee, SpotlightCard } from './components/ui21';
import { ConsultationModal, type ModalState } from './components/ConsultationModal';

const InteractiveHotel3D = lazy(() =>
  import('./components/InteractiveHotel3D').then((m) => ({ default: m.InteractiveHotel3D })),
);

const revealMotion = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.05 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

export function App() {
  const [introKey, setIntroKey] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalState, setModalState] = useState<ModalState>({ type: 'closed' });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const replayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroKey((k) => k + 1);
  };

  const navItems = [
    ['#mockup', '3D Room'],
    ['#rooms', 'Rooms'],
    ['#banquet', 'Banquet Hall'],
    ['#policies', 'Policies & Map'],
    ['#reviews', 'Reviews'],
    ['#contact', 'Contact'],
  ] as const;

  return (
    <div className="relative min-h-screen bg-[#120F0C] text-[#F7F3EC]">
      {/* Opening Cinematic "Hotel Rahul Deluxe" Animation */}
      <OpeningPreloader playKey={introKey} />

      {/* Fixed Scroll-Scrubbed Hotel Walkthrough Background */}
      <ScrollHotelWalkthrough />

      {/* Glassmorphic Navigation Bar */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#120F0C]/85 py-3.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.4)]'
            : 'bg-gradient-to-b from-[#0F0C09]/80 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-[#C8A464]/60 bg-[#171410]/80 font-serif-luxury text-base italic text-[#C8A464]">
              RD
            </span>
            <span className="font-serif-luxury text-xl tracking-wide text-[#F7F3EC] sm:text-2xl">
              Hotel Rahul <em className="italic text-[#C8A464]">Deluxe</em>
            </span>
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
              onClick={replayIntro}
              title="Replay opening animation"
              className="hidden items-center gap-1.5 rounded-sm border border-white/15 bg-white/[0.04] px-3 py-2 text-[11px] font-medium tracking-[0.16em] text-[#C6BEB2] uppercase transition-colors hover:border-[#C8A464]/60 hover:text-[#F7F3EC] sm:inline-flex"
            >
              <Play className="h-3 w-3 text-[#C8A464]" />
              Intro
            </button>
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
              <div className="mt-2 flex gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    replayIntro();
                  }}
                  className="flex-1 rounded-sm border border-white/20 py-2.5 text-xs tracking-[0.16em] uppercase"
                >
                  Replay Intro
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setModalState({ type: 'inquiry' });
                  }}
                  className="flex-1 rounded-sm bg-[#C8A464] py-2.5 text-xs font-semibold tracking-[0.16em] text-[#120F0C] uppercase"
                >
                  Enquire
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Scrolling Over the Hotel Walkthrough */}
      <main id="top" className="relative z-10">
        {/* 1. HERO SECTION */}
        <section className="relative flex min-h-screen flex-col justify-between px-5 pt-32 pb-10 sm:px-8 sm:pt-36">
          <div className="mx-auto my-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C8A464]/35 bg-black/50 px-4 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C8A464]" />
              <span className="text-[11px] font-medium tracking-[0.24em] text-[#C8A464] uppercase">
                Ganeshpeth Colony · Near ST Bus Stand, Nagpur
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25 }}
              className="font-serif-luxury text-5xl font-normal leading-[1.04] tracking-tight text-[#F7F3EC] drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)] sm:text-7xl lg:text-8xl"
            >
              Stay &amp; Celebrate
              <span className="block italic text-[#C8A464]">in Central Nagpur</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.35 }}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#E4DDD2] sm:text-lg"
            >
              Hotel Rahul Deluxe offers comfortable Deluxe Double Rooms, a dedicated indoor banquet
              hall for weddings and family gatherings, and a 24-hour front desk on Ghat Road /
              Subhash Road.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.45 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="#mockup"
                className="inline-flex items-center gap-2.5 rounded-sm bg-[#C8A464] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#120F0C] uppercase shadow-[0_14px_40px_rgba(200,164,100,0.28)] transition-all hover:bg-[#DFBC7E]"
              >
                Explore 3D Room Mockup
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setModalState({ type: 'inquiry' })}
                className="inline-flex items-center gap-2.5 rounded-sm border border-white/25 bg-black/45 px-7 py-3.5 text-xs font-medium tracking-[0.2em] text-[#F7F3EC] uppercase backdrop-blur-md transition-colors hover:border-[#C8A464] hover:text-[#C8A464]"
              >
                Enquire Stay / Banquet
              </button>
            </motion.div>
          </div>

          {/* Verified Hotel Quick Facts Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.55 }}
            className="glass-panel mx-auto mt-12 w-full max-w-6xl rounded-sm px-6 py-7 sm:px-10"
          >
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
          </motion.div>
        </section>

        {/* 2. PLAYABLE 3D DELUXE ROOM MOCKUP */}
        <section id="mockup" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <motion.div {...revealMotion} className="mb-12 max-w-2xl">
              <p className="mb-3 text-[11px] font-medium tracking-[0.28em] text-[#C8A464] uppercase">
                Interactive Spatial Preview
              </p>
              <h2 className="font-serif-luxury text-4xl font-normal leading-tight text-[#F7F3EC] sm:text-5xl lg:text-6xl">
                Preview the Deluxe Room in <em className="italic text-[#C8A464]">Real-Time 3D</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C6BEB2] sm:text-base">
                Drag to orbit around the room layout, test lighting moods, and tap numbered markers
                to view amenities including free wired internet, TV, and rollaway bed availability.
              </p>
            </motion.div>

            <ContainerScroll3D>
              <Suspense
                fallback={
                  <div className="glass-panel flex h-[480px] items-center justify-center rounded-sm text-xs tracking-[0.22em] text-[#C8A464] uppercase">
                    Loading Interactive 3D Room...
                  </div>
                }
              >
                <InteractiveHotel3D />
              </Suspense>
            </ContainerScroll3D>
          </div>
        </section>

        {/* 3. ROOMS, SERVICES & BANQUET HIGHLIGHTS */}
        <section id="rooms" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <motion.div {...revealMotion} className="mb-12 max-w-2xl">
              <p className="mb-3 text-[11px] font-medium tracking-[0.28em] text-[#C8A464] uppercase">
                Accommodation &amp; Services
              </p>
              <h2 className="font-serif-luxury text-4xl font-normal text-[#F7F3EC] sm:text-5xl">
                Deluxe Stays &amp; <em className="italic text-[#C8A464]">Guest Care</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C6BEB2] sm:text-base">
                Confirmed listings highlight our Deluxe Double Room (~15 sq m, sleeps 3) alongside
                24-hour front desk, room service, laundry, and travel desk support.
              </p>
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
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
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
                      View details
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* Marquee Highlight Bar */}
        <InfiniteMarquee items={MARQUEE_HIGHLIGHTS} />

        {/* 4. BANQUET HALL & EVENT RULES */}
        <section id="banquet" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-6xl">
            <motion.div
              {...revealMotion}
              className="glass-panel grid grid-cols-1 items-center gap-8 rounded-sm p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className="overflow-hidden rounded-sm border border-white/10 lg:col-span-5">
                <img
                  src={hotelDiningImg}
                  alt="Indoor banquet and dining venue at Hotel Rahul Deluxe, Nagpur"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 lg:pl-4">
                <p className="mb-3 text-[11px] font-medium tracking-[0.26em] text-[#C8A464] uppercase">
                  Weddings &amp; Celebrations
                </p>
                <h2 className="font-serif-luxury text-4xl font-normal leading-tight text-[#F7F3EC] sm:text-5xl">
                  Indoor Banquet Hall <br />
                  <em className="italic text-[#C8A464]">For Memorable Gatherings</em>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#C6BEB2]">
                  Host engagements, weddings, and family receptions in our indoor banquet hall.
                  Directory listings quote vegetarian plates starting at ₹500–₹650 (taxes extra);
                  please confirm current per-plate rates and seating layout directly with management.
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
                  Request Current Banquet Quote
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 5. LOCATION CONNECTIVITY & HOUSE POLICIES */}
        <section id="policies" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Nearby Nagpur Landmarks */}
            <SpotlightCard className="p-7 sm:p-9 lg:col-span-6">
              <div className="mb-2 flex items-center gap-2 text-[#C8A464]">
                <MapPin className="h-4 w-4" />
                <span className="text-[11px] font-medium tracking-[0.26em] uppercase">
                  Nagpur Connectivity
                </span>
              </div>
              <h2 className="font-serif-luxury text-3xl font-normal text-[#F7F3EC] sm:text-4xl">
                Central <em className="italic text-[#C8A464]">Location</em>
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

            {/* Hotel Policies */}
            <SpotlightCard className="p-7 sm:p-9 lg:col-span-6">
              <p className="mb-2 text-[11px] font-medium tracking-[0.26em] text-[#C8A464] uppercase">
                Guest Guidelines
              </p>
              <h2 className="font-serif-luxury text-3xl font-normal text-[#F7F3EC] sm:text-4xl">
                Stay <em className="italic text-[#C8A464]">Policies</em>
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

        {/* 6. GUEST FEEDBACK SUMMARY */}
        <section id="reviews" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-5xl">
            <motion.div {...revealMotion}>
              <SpotlightCard className="p-8 text-center sm:p-12">
                <div
                  className="mb-4 inline-flex items-center gap-1.5 text-[#C8A464]"
                  aria-label="Rated highly by early guests"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mb-2 text-[11px] font-medium tracking-[0.26em] text-[#C8A464] uppercase">
                  Guest Feedback &amp; Ratings
                </p>
                <h2 className="font-serif-luxury text-3xl font-normal text-[#F7F3EC] sm:text-5xl">
                  Highly Rated for <em className="italic text-[#C8A464]">Transit Convenience</em>
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#C6BEB2] sm:text-base">
                  Listed with top guest scores (10/10 on Expedia across a small number of early
                  reviews). Guests value the immediate proximity to Ganeshpeth ST Bus Stand,
                  24-hour front desk assistance, room service, laundry, and the travel desk for
                  flight and train bookings.
                </p>
              </SpotlightCard>
            </motion.div>
          </div>
        </section>

        {/* 7. CONTACT & CONFIRMATION FINALE */}
        <section id="contact" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:py-32">
          <motion.div
            {...revealMotion}
            className="glass-panel mx-auto max-w-4xl rounded-sm border border-[#C8A464]/25 px-6 py-14 text-center sm:px-14 sm:py-20"
          >
            <p className="mb-3 text-[11px] font-medium tracking-[0.28em] text-[#C8A464] uppercase">
              Direct Reservations &amp; Event Desk
            </p>
            <h2 className="font-serif-luxury text-4xl font-normal text-[#F7F3EC] sm:text-6xl">
              Plan Your Visit to <em className="italic text-[#C8A464]">Nagpur</em>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#C6BEB2] sm:text-base">
              {HOTEL_INFO.address}. Confirm current room availability, exact room rates, and
              customized banquet hall menus directly with our front desk.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setModalState({ type: 'inquiry' })}
                className="rounded-sm bg-[#C8A464] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#120F0C] uppercase transition-colors hover:bg-[#DFBC7E]"
              >
                Enquire Stay or Banquet
              </button>
              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-black/35 px-8 py-3.5 text-xs font-medium tracking-[0.2em] text-[#F7F3EC] uppercase transition-colors hover:border-[#C8A464] hover:text-[#C8A464]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C8A464]" />
                {HOTEL_INFO.phoneDisplay}
              </a>
            </div>
            <p className="mt-4 text-xs text-[#C6BEB2]/75">
              {HOTEL_INFO.phoneVariantsNote} · Directory listing: {HOTEL_INFO.directoryUrl}
            </p>
          </motion.div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0E0B09]/95 px-5 py-16 backdrop-blur-xl sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center border border-[#C8A464]/60 bg-[#171410] font-serif-luxury text-base italic text-[#C8A464]">
                  RD
                </span>
                <span className="font-serif-luxury text-2xl text-[#F7F3EC]">
                  Hotel Rahul <em className="italic text-[#C8A464]">Deluxe</em>
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C6BEB2]">
                {HOTEL_INFO.address}. Comfortable Deluxe Double stays and an indoor banquet hall
                in central Nagpur.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="mb-4 text-[11px] font-medium tracking-[0.22em] text-[#C8A464] uppercase">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C6BEB2]">
                <li>
                  <a href="#mockup" className="hover:text-[#F7F3EC]">
                    3D Room Mockup
                  </a>
                </li>
                <li>
                  <a href="#rooms" className="hover:text-[#F7F3EC]">
                    Deluxe Double Room
                  </a>
                </li>
                <li>
                  <a href="#banquet" className="hover:text-[#F7F3EC]">
                    Indoor Banquet Hall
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
                <li>Ganeshpeth Colony, near ST Bus Stand, Nagpur 440018</li>
                <li>
                  <a href={HOTEL_INFO.phoneHref} className="hover:text-[#F7F3EC]">
                    {HOTEL_INFO.phoneDisplay}
                  </a>
                </li>
                <li>Check-in &amp; Check-out: {HOTEL_INFO.checkInOut}</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-xs text-[#C6BEB2]/65">
            <span>&copy; 2026 Hotel Rahul Deluxe, Nagpur.</span>
            <span className="tracking-[0.2em] uppercase">Ganeshpeth Colony · Maharashtra</span>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <ConsultationModal
        state={modalState}
        onClose={() => setModalState({ type: 'closed' })}
        onOpenInquiry={(preselect) => setModalState({ type: 'inquiry', preselect })}
      />
    </div>
  );
}

export default App;
