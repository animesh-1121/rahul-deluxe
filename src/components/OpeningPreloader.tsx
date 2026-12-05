import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface OpeningPreloaderProps {
  playKey: number;
  onComplete?: () => void;
}

export function OpeningPreloader({ playKey, onComplete }: OpeningPreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    setVisible(true);
    setProgress(0);
    const start = performance.now();
    const totalMs = 1550;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / totalMs, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1850);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [playKey, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`preloader-${playKey}`}
          initial={{ y: '0%', opacity: 1 }}
          exit={{
            y: '-100%',
            opacity: 0,
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-[#0F0C09] text-[#F7F3EC]"
          aria-label="Opening animation for Rahul Deluxe"
        >
          {/* Ambient radial gold aura */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 0.75, scale: 1.08 }}
            transition={{ duration: 1.3, ease: 'easeOut' }}
            className="pointer-events-none absolute h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(200,164,100,0.24)_0%,rgba(168,132,74,0.06)_48%,transparent_72%)] blur-2xl"
          />

          {/* Architectural corner hairlines */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.4 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute top-10 right-10 left-10 h-px origin-center bg-gradient-to-r from-transparent via-[#C8A464] to-transparent"
          />
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 0.4 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute right-10 bottom-10 left-10 h-px origin-center bg-gradient-to-r from-transparent via-[#C8A464] to-transparent"
          />

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            {/* Animated Monogram Crest */}
            <motion.div
              initial={{ opacity: 1, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 flex h-16 w-16 items-center justify-center border border-[#C8A464]/75 bg-[#171410]/90 shadow-[0_0_40px_rgba(200,164,100,0.25)]"
            >
              <span className="font-serif-luxury text-2xl italic tracking-wider text-[#C8A464]">
                RD
              </span>
            </motion.div>

            {/* Brand Name Reveal */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '18%', opacity: 0.95, letterSpacing: '0.08em' }}
                animate={{ y: '0%', opacity: 1, letterSpacing: '-0.01em' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif-luxury text-5xl font-normal text-[#F7F3EC] sm:text-7xl md:text-8xl"
              >
                Rahul <em className="italic text-[#C8A464]">Deluxe</em>
              </motion.h1>
            </div>

            {/* Subtitle Reveal */}
            <div className="mt-4 overflow-hidden">
              <motion.p
                initial={{ y: '25%', opacity: 0.8 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="text-[11px] font-medium tracking-[0.34em] text-[#C6BEB2] uppercase sm:text-xs"
              >
                Bespoke Hotel &amp; Interior Architecture
              </motion.p>
            </div>

            {/* Gold Hairline Progress */}
            <motion.div
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="mt-10 flex w-56 flex-col items-center gap-3"
            >
              <div className="h-[1px] w-full overflow-hidden bg-white/15">
                <div
                  className="h-full bg-gradient-to-r from-[#A8844A] via-[#E2C285] to-[#A8844A] transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex w-full justify-between text-[10px] tracking-[0.26em] text-[#C6BEB2]/75 uppercase">
                <span>Entering Suite</span>
                <span className="tabular-nums text-[#C8A464]">
                  {String(progress).padStart(2, '0')}%
                </span>
              </div>
            </motion.div>
          </div>

          <button
            type="button"
            onClick={() => {
              setVisible(false);
              onComplete?.();
            }}
            className="absolute right-6 bottom-6 rounded-sm border border-white/15 px-3 py-1.5 text-[10px] tracking-[0.22em] text-[#C6BEB2] uppercase transition-colors hover:border-[#C8A464] hover:text-[#F7F3EC]"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
