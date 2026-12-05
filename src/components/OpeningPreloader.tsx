import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface OpeningPreloaderProps {
  playKey: number;
  onComplete?: () => void;
}

export function OpeningPreloader({ playKey, onComplete }: OpeningPreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1250);

    return () => window.clearTimeout(timer);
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
            transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0F0C09] text-[#F7F3EC]"
          aria-label="Opening animation for Hotel Rahul Deluxe"
        >
          <div className="px-6 text-center">
            <motion.h1
              initial={{ y: 14, opacity: 0.9 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-luxury text-4xl font-normal tracking-tight text-[#F7F3EC] sm:text-6xl md:text-7xl"
            >
              Hotel Rahul <em className="italic text-[#C8A464]">Deluxe</em>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto my-4 h-px w-36 origin-center bg-[#C8A464]/70"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-[11px] font-medium tracking-[0.3em] text-[#C6BEB2] uppercase"
            >
              Ganeshpeth Colony · Nagpur
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
