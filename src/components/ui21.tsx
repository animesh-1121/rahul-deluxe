import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

/* 21st.dev Spotlight Card with radial gold cursor glow */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function SpotlightCard({ children, className = '', onClick }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-card glass-panel rounded-sm transition-transform duration-500 hover:-translate-y-1 ${className}`}
    >
      {children}
    </div>
  );
}

/* 21st.dev ContainerScroll 3D perspective showcase wrapper */
interface ContainerScroll3DProps {
  children: ReactNode;
  className?: string;
}

export function ContainerScroll3D({ children, className = '' }: ContainerScroll3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start 22%'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [7, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], prefersReduced ? [1, 1] : [0.96, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], prefersReduced ? [1, 1] : [0.75, 1]);

  return (
    <div ref={containerRef} style={{ perspective: '1400px' }} className={className}>
      <motion.div
        style={{ rotateX, scale, opacity, transformStyle: 'preserve-3d' }}
        className="w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/* Viewport-triggered CountUp Number */
interface CountUpNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
}

export function CountUpNumber({ value, prefix = '', suffix = '' }: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const start = performance.now();
    const duration = 1400;
    let raf = 0;

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [isInView, prefersReduced, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/* 21st.dev Infinite Marquee Strip */
interface InfiniteMarqueeProps {
  items: string[];
}

export function InfiniteMarquee({ items }: InfiniteMarqueeProps) {
  const duplicated = [...items, ...items];
  return (
    <div className="glass-panel-soft relative overflow-hidden border-y border-white/10 py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#120F0C] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#120F0C] to-transparent" />
      <div className="animate-marquee flex items-center gap-14 px-7">
        {duplicated.map((brand, idx) => (
          <div key={`${brand}-${idx}`} className="flex items-center gap-3 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C8A464]" />
            <span className="font-serif-luxury text-lg tracking-[0.2em] text-[#C6BEB2] uppercase transition-colors hover:text-[#F7F3EC]">
              {brand}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 3D Tilt Portfolio Card with inner image depth shift */
interface Tilt3DProjectCardProps {
  image: string;
  alt: string;
  category: string;
  title: string;
  onClick: () => void;
}

export function Tilt3DProjectCard({
  image,
  alt,
  category,
  title,
  onClick,
}: Tilt3DProjectCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0, active: false });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (prefersReduced || window.innerWidth < 768) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 8,
      ry: nx * 8,
      px: -nx * 18,
      py: -ny * 18,
      active: true,
    });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, px: 0, py: 0, active: false });

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        transform: tilt.active
          ? `perspective(1050px) translateY(-6px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
          : 'perspective(1050px) translateY(0px) rotateX(0deg) rotateY(0deg)',
        transformStyle: 'preserve-3d',
      }}
      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-sm border border-white/15 bg-[#171410] text-left shadow-[0_24px_60px_rgba(0,0,0,0.5)] transition-transform duration-300 ease-out focus-visible:outline-2 focus-visible:outline-[#C8A464]"
    >
      <div
        style={{
          transform: tilt.active
            ? `translate3d(${tilt.px}px, ${tilt.py}px, 0) scale(1.08)`
            : 'translate3d(0, 0, 0) scale(1.02)',
        }}
        className="absolute inset-[-4%] transition-transform duration-500 ease-out"
      >
        <img src={image} alt={alt} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0C09]/92 via-[#0F0C09]/38 to-transparent" />
      <div
        style={{ transform: 'translateZ(36px)' }}
        className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7"
      >
        <div>
          <span className="mb-1.5 block text-[11px] font-medium tracking-[0.22em] text-[#C8A464] uppercase">
            {category}
          </span>
          <h3 className="font-serif-luxury text-2xl font-normal text-[#F7F3EC] sm:text-3xl">
            {title}
          </h3>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/30 text-[#F7F3EC] transition-all duration-300 group-hover:border-[#C8A464] group-hover:bg-[#C8A464] group-hover:text-[#120F0C]">
          →
        </span>
      </div>
    </button>
  );
}
