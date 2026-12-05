import { useEffect, useRef, useState } from 'react';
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
    reducedMotion ? [1.02, 1.02] : [1.02, 1.14],
  );
  const y = useTransform(
    smoothProgress,
    [Math.max(0, center - step), Math.min(1, center + step)],
    reducedMotion ? [0, 0] : [14, -14],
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
    stiffness: 70,
    damping: 25,
    mass: 0.45,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      const idx = Math.min(
        WALKTHROUGH_SCENES.length - 1,
        Math.max(0, Math.round(latest * (WALKTHROUGH_SCENES.length - 1))),
      );
      setActiveIndex(idx);
    });
  }, [scrollYProgress]);

  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const count = window.innerWidth < 768 ? 20 : 44;
    const motes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.8 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.15,
      vy: -0.12 - Math.random() * 0.22,
      alpha: 0.16 + Math.random() * 0.34,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = canvas.height + 10;
          m.x = Math.random() * canvas.width;
        }
        if (m.x < -10) m.x = canvas.width + 10;
        if (m.x > canvas.width + 10) m.x = -10;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 186, 118, ${m.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReduced]);

  const jumpToChapter = (index: number) => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const targetY = (index / (WALKTHROUGH_SCENES.length - 1)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const activeScene = WALKTHROUGH_SCENES[activeIndex];

  return (
    <>
      {/* Fixed Scroll-Scrubbed Luxury Hotel Background */}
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

        {/* Balanced atmospheric scrim — keeps hotel photography rich and visible behind glass panels */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(18,15,12,0.2)_0%,rgba(15,12,9,0.62)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0C09]/55 via-transparent to-[#0F0C09]/75" />

        {!prefersReduced && (
          <canvas
            ref={particleCanvasRef}
            className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
          />
        )}
      </div>

      {/* Compact Non-Overlapping Bottom-Right Walkthrough Indicator */}
      <aside
        aria-label="Hotel walkthrough progress"
        className="glass-panel-soft fixed right-4 bottom-4 z-30 hidden items-center gap-3 rounded-sm px-3.5 py-2 lg:flex"
      >
        <div className="text-right">
          <div className="text-[9px] tracking-[0.24em] text-[#C8A464] uppercase">
            Scene {activeScene.chapter}
          </div>
          <div className="font-serif-luxury text-sm leading-tight text-[#F7F3EC]">
            {activeScene.title}
          </div>
        </div>
        <div className="h-6 w-px bg-white/15" />
        <div className="flex items-center gap-1.5">
          {WALKTHROUGH_SCENES.map((scene, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => jumpToChapter(idx)}
                title={`Jump to ${scene.title}`}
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
