import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Menu, Play, Sparkles, Star, X } from 'lucide-react';
import {
  CLIENT_REVIEWS,
  EXPERTISE_CARDS,
  HERO_STATS,
  PARTNER_BRANDS,
  SECONDARY_STATS,
  SIGNATURE_PROJECTS,
} from './data/hotelData';
import hotelSuiteImg from './assets/hotel-suite.jpg';
import { OpeningPreloader } from './components/OpeningPreloader';
import { ScrollHotelWalkthrough } from './components/ScrollHotelWalkthrough';

const InteractiveHotel3D = lazy(() =>
  import('./components/InteractiveHotel3D').then((m) => ({ default: m.InteractiveHotel3D })),
);
import {
  ContainerScroll3D,
  CountUpNumber,
  InfiniteMarquee,
  SpotlightCard,
  Tilt3DProjectCard,
} from './components/ui21';
import { ConsultationModal, type ModalState } from './components/ConsultationModal';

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

  return (
    <div className="relative min-h-screen bg-[#120F0C] text-[#F7F3EC]">
      {/* Opening Cinematic "Rahul Deluxe" Animation */}
      <OpeningPreloader playKey={introKey} />

      {/* Fixed Scroll-Scrubbed Luxury Hotel Walkthrough Background */}
      <ScrollHotelWalkthrough />

      {/* 21st.dev Floating Glassmorphic Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#120F0C]/82 py-3.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.4)]'
            : 'bg-gradient-to-b from-[#0F0C09]/80 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-[#C8A464]/60 bg-[#171410]/80 font-serif-luxury text-base italic text-[#C8A464]">
              RD
            </span>
            <span className="font-serif-luxury text-xl tracking-wide text-[#F7F3EC] sm:text-2xl">
              Rahul <em className="italic text-[#C8A464]">Deluxe</em>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {[
              ['#mockup', '3D Mockup'],
              ['#expertise', 'Expertise'],
              ['#philosophy', 'Philosophy'],
              ['#portfolio', 'Portfolio'],
              ['#reviews', 'Reviews'],
              ['#contact', 'Contact'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="text-xs font-medium tracking-[0.16em] text-[#C6BEB2] uppercase transition-colors hover:text-[#C8A464]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={replayIntro}
              title="Replay Rahul Deluxe opening animation"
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
              Book Consultation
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
              {[
                ['#mockup', '3D Mockup'],
                ['#expertise', 'Expertise'],
                ['#philosophy', 'Philosophy'],
                ['#portfolio', 'Portfolio'],
                ['#reviews', 'Reviews'],
                ['#contact', 'Contact'],
              ].map(([href, label]) => (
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
                  Consult
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Layer Scrolling Over the Hotel Walkthrough */}
      <main id="top" className="relative z-10">
        {/* 1. HERO SECTION */}
        <section className="relative flex min-h-screen flex-col justify-between px-5 pt-32 pb-10 sm:px-8 sm:pt-36">
          <div className="mx-auto my-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C8A464]/35 bg-black/45 px-4 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#C8A464]" />
              <span className="text-[11px] font-medium tracking-[0.26em] text-[#C8A464] uppercase">
                Rahul Deluxe Hospitality &amp; Interiors
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.35 }}
              className="font-serif-luxury text-5xl font-normal leading-[1.03] tracking-tight text-[#F7F3EC] drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)] sm:text-7xl lg:text-8xl"
            >
              Crafting Timeless
              <span className="block italic text-[#C8A464]">Hotel Spaces</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.48 }}
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#E4DDD2] sm:text-lg"
            >
              Scroll to glide seamlessly through our flagship luxury suites, grand travertine lobbies,
              and interact live with our 3D architectural mockup.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.6 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="#mockup"
                className="inline-flex items-center gap-2.5 rounded-sm bg-[#C8A464] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#120F0C] uppercase shadow-[0_14px_40px_rgba(200,164,100,0.28)] transition-all hover:bg-[#DFBC7E]"
              >
                Play With 3D Mockup
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setModalState({ type: 'inquiry' })}
                className="inline-flex items-center gap-2.5 rounded-sm border border-white/25 bg-black/45 px-7 py-3.5 text-xs font-medium tracking-[0.2em] text-[#F7F3EC] uppercase backdrop-blur-md transition-colors hover:border-[#C8A464] hover:text-[#C8A464]"
              >
                Request Consultation
              </button>
            </motion.div>
          </div>

          {/* Frosted Glass Hero Stat Strip matching video */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.72 }}
            className="glass-panel mx-auto mt-12 w-full max-w-6xl rounded-sm px-6 py-7 sm:px-10"
          >
            <div className="grid grid-cols-1 gap-6 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="pt-4 text-center first:pt-0 sm:pt-0">
                  <div className="font-serif-luxury text-4xl font-normal text-[#F7F3EC] sm:text-5xl">
                    <CountUpNumber
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </div>
                  <div className="mt-1.5 text-xs tracking-[0.16em] text-[#C6BEB2] uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 2. PLAYABLE 3D SUITE MOCKUP SECTION (21st.dev ContainerScroll3D) */}
        <section id="mockup" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <motion.div {...revealMotion} className="mb-12 max-w-2xl">
              <p className="mb-3 text-[11px] font-medium tracking-[0.28em] text-[#C8A464] uppercase">
                Interactive Spatial Studio
              </p>
              <h2 className="font-serif-luxury text-4xl font-normal leading-tight text-[#F7F3EC] sm:text-5xl lg:text-6xl">
                Explore the Suite in <em className="italic text-[#C8A464]">Real-Time 3D</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C6BEB2] sm:text-base">
                Orbit freely around our signature suite architectural mockup, switch daylight and
                twilight atmospheres, and click numbered markers to inspect custom furnishings.
              </p>
            </motion.div>

            <ContainerScroll3D>
              <Suspense
                fallback={
                  <div className="glass-panel flex h-[480px] items-center justify-center rounded-sm text-xs tracking-[0.22em] text-[#C8A464] uppercase">
                    Loading Interactive 3D Suite...
                  </div>
                }
              >
                <InteractiveHotel3D />
              </Suspense>
            </ContainerScroll3D>
          </div>
        </section>

        {/* 3. OUR DESIGN EXPERTISE (21st.dev Spotlight Cards + Video Layout) */}
        <section id="expertise" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <motion.div {...revealMotion} className="mb-12 max-w-2xl">
              <p className="mb-3 text-[11px] font-medium tracking-[0.28em] text-[#C8A464] uppercase">
                Architectural Discipline
              </p>
              <h2 className="font-serif-luxury text-4xl font-normal text-[#F7F3EC] sm:text-5xl">
                Our Design <em className="italic text-[#C8A464]">Expertise</em>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C6BEB2] sm:text-base">
                Bespoke hospitality and residential interiors crafted with architectural rigor,
                tactile stone and timber, and layered atmospheric illumination.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {EXPERTISE_CARDS.map((card) => (
                <SpotlightCard
                  key={card.id}
                  onClick={() => setModalState({ type: 'expertise', id: card.id })}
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
                      Discover details
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            {/* Secondary 4-Metric Frosted Strip matching video */}
            <motion.div
              {...revealMotion}
              className="glass-panel mt-10 rounded-sm px-6 py-7 sm:px-10"
            >
              <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
                {SECONDARY_STATS.map((item) => (
                  <div key={item.label} className="text-center">
                    <div className="font-serif-luxury text-3xl text-[#F7F3EC] sm:text-4xl">
                      <CountUpNumber
                        value={item.value}
                        prefix={item.prefix}
                        suffix={item.suffix}
                      />
                    </div>
                    <div className="mt-1 text-xs tracking-[0.14em] text-[#C6BEB2] uppercase">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* 21st.dev Infinite Partner Marquee */}
        <InfiniteMarquee items={PARTNER_BRANDS} />

        {/* 4. OUR PHILOSOPHY SECTION (Split Glass Panel matching video) */}
        <section id="philosophy" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-6xl">
            <motion.div
              {...revealMotion}
              className="glass-panel grid grid-cols-1 items-center gap-8 rounded-sm p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className="overflow-hidden rounded-sm border border-white/10 lg:col-span-6">
                <img
                  src={hotelSuiteImg}
                  alt="Rahul Deluxe Presidential Suite with fluted walnut paneling and alabaster lighting"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="lg:col-span-6 lg:pl-4">
                <p className="mb-3 text-[11px] font-medium tracking-[0.26em] text-[#C8A464] uppercase">
                  Our Philosophy
                </p>
                <h2 className="font-serif-luxury text-4xl font-normal leading-tight text-[#F7F3EC] sm:text-5xl">
                  Designing Spaces <br />
                  <em className="italic text-[#C8A464]">With Soul &amp; Precision</em>
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-[#C6BEB2] sm:text-base">
                  Every Rahul Deluxe interior begins with quiet architecture and natural light. We
                  pair travertine stone, smoked American walnut, and hand-brushed brass to craft
                  sanctuaries tailored around your guests.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-5 border-t border-white/10 pt-6 sm:grid-cols-2">
                  <div>
                    <h3 className="font-serif-luxury text-xl text-[#F7F3EC]">
                      Bespoke Craftsmanship
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#C6BEB2]">
                      Custom architectural millwork and upholstery fabricated by master artisans.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-xl text-[#F7F3EC]">Turnkey Execution</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#C6BEB2]">
                      From real-time 3D suite mockups through white-glove hospitality handover.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setModalState({ type: 'inquiry', preselect: 'Presidential Suites' })}
                  className="mt-7 inline-flex items-center gap-2.5 rounded-sm border border-[#C8A464]/55 px-6 py-3 text-xs font-medium tracking-[0.18em] text-[#F7F3EC] uppercase transition-colors hover:bg-[#C8A464] hover:text-[#120F0C]"
                >
                  Explore Our Process
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 5. SIGNATURE PORTFOLIO SECTION */}
        <section id="portfolio" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <motion.div
              {...revealMotion}
              className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
            >
              <div>
                <p className="mb-3 text-[11px] font-medium tracking-[0.28em] text-[#C8A464] uppercase">
                  Selected Portfolio
                </p>
                <h2 className="font-serif-luxury text-4xl font-normal text-[#F7F3EC] sm:text-5xl">
                  Signature <em className="italic text-[#C8A464]">Projects</em>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#C6BEB2]">
                A curated selection of flagship boutique hotels, penthouses, and coastal sanctuaries
                commissioned across New York, London, Geneva, and Montecito.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
              {SIGNATURE_PROJECTS.map((project) => (
                <Tilt3DProjectCard
                  key={project.id}
                  image={project.image}
                  alt={project.title}
                  category={project.category}
                  title={project.title}
                  onClick={() => setModalState({ type: 'project', id: project.id })}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 6. CLIENT REFLECTIONS */}
        <section id="reviews" className="scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <motion.div {...revealMotion} className="mb-12 text-center">
              <p className="mb-3 text-[11px] font-medium tracking-[0.28em] text-[#C8A464] uppercase">
                Testimonials
              </p>
              <h2 className="font-serif-luxury text-4xl font-normal text-[#F7F3EC] sm:text-5xl">
                Client <em className="italic text-[#C8A464]">Reflections</em>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {CLIENT_REVIEWS.map((review) => (
                <SpotlightCard key={review.author} className="p-8 sm:p-10">
                  <div className="mb-5 flex items-center gap-1 text-[#C8A464]" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="font-serif-luxury text-2xl italic leading-snug text-[#F7F3EC] sm:text-[26px]">
                    “{review.quote}”
                  </blockquote>
                  <div className="mt-7 border-t border-white/10 pt-5">
                    <div className="text-sm font-medium text-[#F7F3EC]">{review.author}</div>
                    <div className="text-xs text-[#C6BEB2]">{review.role}</div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* 7. PRIVATE CONSULTATION FINALE */}
        <section id="contact" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:py-32">
          <motion.div
            {...revealMotion}
            className="glass-panel mx-auto max-w-4xl rounded-sm border border-[#C8A464]/25 px-6 py-14 text-center sm:px-14 sm:py-20"
          >
            <p className="mb-3 text-[11px] font-medium tracking-[0.28em] text-[#C8A464] uppercase">
              Private Consultation
            </p>
            <h2 className="font-serif-luxury text-4xl font-normal text-[#F7F3EC] sm:text-6xl">
              Begin Your <em className="italic text-[#C8A464]">Transformation</em>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#C6BEB2] sm:text-base">
              Schedule a private consultation with Rahul Deluxe’s principal architects to discuss
              your hotel property, flagship suite, or residential commission.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setModalState({ type: 'inquiry' })}
                className="rounded-sm bg-[#C8A464] px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#120F0C] uppercase transition-colors hover:bg-[#DFBC7E]"
              >
                Book Consultation
              </button>
              <a
                href="tel:+12125550194"
                className="rounded-sm border border-white/25 bg-black/35 px-8 py-3.5 text-xs font-medium tracking-[0.2em] text-[#F7F3EC] uppercase transition-colors hover:border-[#C8A464] hover:text-[#C8A464]"
              >
                +1 (212) 555 0194
              </a>
            </div>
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
                  Rahul <em className="italic text-[#C8A464]">Deluxe</em>
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C6BEB2]">
                Crafting timeless luxury hotel interiors and bespoke architectural sanctuaries with
                quiet elegance, custom materiality, and real-time 3D precision.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="mb-4 text-[11px] font-medium tracking-[0.22em] text-[#C8A464] uppercase">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C6BEB2]">
                <li>
                  <a href="#top" className="hover:text-[#F7F3EC]">
                    Walkthrough
                  </a>
                </li>
                <li>
                  <a href="#mockup" className="hover:text-[#F7F3EC]">
                    3D Suite Mockup
                  </a>
                </li>
                <li>
                  <a href="#expertise" className="hover:text-[#F7F3EC]">
                    Expertise
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-[#F7F3EC]">
                    Portfolio
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="mb-4 text-[11px] font-medium tracking-[0.22em] text-[#C8A464] uppercase">
                Studio
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C6BEB2]">
                <li>48 Mercer Street, Suite 4B, New York, NY</li>
                <li>
                  <a href="mailto:hello@rahuldeluxe.com" className="hover:text-[#F7F3EC]">
                    hello@rahuldeluxe.com
                  </a>
                </li>
                <li>
                  <a href="tel:+12125550194" className="hover:text-[#F7F3EC]">
                    +1 (212) 555 0194
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-xs text-[#C6BEB2]/65">
            <span>&copy; 2026 Rahul Deluxe Hospitality Architecture. All rights reserved.</span>
            <span className="tracking-[0.2em] uppercase">New York · London · Geneva</span>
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
