import { useRef, type ReactNode, type MouseEvent } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/* 21st.dev Spotlight Card with subtle border & surface hover glow */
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
      className={`spotlight-card glass-panel rounded-sm transition-transform duration-300 hover:-translate-y-0.5 ${className}`}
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

  const rotateX = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [6, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], prefersReduced ? [1, 1] : [0.97, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], prefersReduced ? [1, 1] : [0.8, 1]);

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
