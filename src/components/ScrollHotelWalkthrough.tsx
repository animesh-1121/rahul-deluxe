import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { WALKTHROUGH_SCENES, type WalkthroughScene } from '../data/hotelData';

interface SceneLayerProps {
  scene: WalkthroughScene;
  index: number;
  total: number;
  smoothProgress: ReturnType<typeof useSpring>;
  reducedMotion: boolean;
}

function SceneLayer({ scene, index, total, smoothProgress, reducedMotion }: SceneLayerProps) {
  const step = 1 / (total - 1);
  const center = index * step;
  const start = Math.max(0, center - step * 0.9);
  const end = Math.min(1, center + step * 0.9);

  const inputOpacity =
    index === 0
      ? [0, step * 0.55, step * 1.1]
      : index === total - 1
        ? [1 - step * 1.1, 1 - step * 0.45, 1]
        : [start, center, end];

  const outputOpacity =
    index === 0 ? [1, 1, 0] : index === total - 1 ? [0, 1, 1] : [0, 1, 0];

  const opacity = useTransform(smoothProgress, inputOpacity, outputOpacity);
  const scale = useTransform(
    smoothProgress,
    [Math.max(0, center - step), Math.min(1, center + step)],
    reducedMotion ? [1.02, 1.02] : [1.02, 1.12],
  );
  const y = useTransform(
    smoothProgress,
    [Math.max(0, center - step), Math.min(1, center + step)],
    reducedMotion ? [0, 0] : [12, -12],
  );

  return (
    <motion.div
      style={{ opacity }}
      className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
    >
      <motion.img
        src={scene.image}
        alt=""
        style={{ scale, y }}
        className="h-full w-full object-cover object-center will-change-transform"
      />
    </motion.div>
  );
}

export function ScrollHotelWalkthrough() {
  const prefersReduced = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 26,
    mass: 0.45,
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      const idx = Math.min(
        WALKTHROUGH_SCENES.length - 1,
        Math.max(0, Math.round(latest * (WALKTHROUGH_SCENES.length - 1))),
      );
      setActiveIndex(idx);
    });
  }, [scrollYProgress]);

  const jumpToChapter = (index: number) => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const targetY = (index / (WALKTHROUGH_SCENES.length - 1)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const activeScene = WALKTHROUGH_SCENES[activeIndex];

  return (
    <>
      {/* Fixed Scroll-Scrubbed Hotel Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#120F0C]"
      >
        {WALKTHROUGH_SCENES.map((scene, index) => (
          <SceneLayer
            key={scene.id}
            scene={scene}
            index={index}
            total={WALKTHROUGH_SCENES.length}
            smoothProgress={smoothProgress}
            reducedMotion={prefersReduced}
          />
        ))}

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(18,15,12,0.22)_0%,rgba(15,12,9,0.66)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0C09]/60 via-transparent to-[#0F0C09]/80" />
      </div>

      {/* Compact Scene Switcher */}
      <aside
        aria-label="Hotel walkthrough sections"
        className="glass-panel-soft fixed right-4 bottom-4 z-30 hidden items-center gap-3 rounded-sm px-3.5 py-2 lg:flex"
      >
        <span className="font-serif-luxury text-sm text-[#F7F3EC]">{activeScene.title}</span>
        <div className="h-4 w-px bg-white/15" />
        <div className="flex items-center gap-1.5">
          {WALKTHROUGH_SCENES.map((scene, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => jumpToChapter(idx)}
                title={scene.title}
                aria-label={`Jump to ${scene.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active ? 'w-5 bg-[#C8A464]' : 'w-1.5 bg-white/30 hover:bg-white/70'
                }`}
              />
            );
          })}
        </div>
      </aside>
    </>
  );
}
