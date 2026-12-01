import { useState } from 'react';
import { motion } from 'motion/react';

interface Hero3DWrapperProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Architectural 3D Hero Stage providing perspective depth, subtle ambient floor plane,
 * and smooth 3D entrance transitions across all 7 Dream Signage pages.
 */
export function Hero3DWrapper({ children, className = '' }: Hero3DWrapperProps) {
  return (
    <section
      className={`relative overflow-hidden bg-[#202124] text-[#F5F3EF] ${className}`}
      style={{ perspective: '1400px' }}
    >
      {/* 3D Architectural Grid Plane */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-24 h-72 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(244,119,53,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          transform: 'perspective(900px) rotateX(68deg) scale(1.25)',
          transformOrigin: 'center bottom',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
        }}
      />

      {/* Soft Architectural Backlight Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #F47735 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10">{children}</div>
    </section>
  );
}

interface Hero3DTextBlockProps {
  children: React.ReactNode;
  className?: string;
}

export function Hero3DTextBlock({ children, className = '' }: Hero3DTextBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface Tilt3DFrameProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export function Tilt3DFrame({
  children,
  className = '',
  maxTilt = 6,
}: Tilt3DFrameProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotateY: -8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative ${className}`}
      style={{ perspective: '1200px' }}
    >
      <div
        className="relative h-full w-full transition-transform duration-300 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {children}
        {/* Dynamic specular rim light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl opacity-45 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.16), transparent 55%)`,
          }}
        />
      </div>
    </motion.div>
  );
}

interface Hero3DSignSlabProps {
  title: string;
  subtitle: string;
  metricLabel?: string;
}

/**
 * Interactive 3D Floating Dimensional Signage Slab for subpage heroes
 * (Services, Clients, Contact) featuring gentle 3D sway + pointer depth.
 */
export function Hero3DSignSlab({
  title,
  subtitle,
  metricLabel,
}: Hero3DSignSlabProps) {
  return (
    <Tilt3DFrame maxTilt={8}>
      <motion.div
        animate={{
          rotateY: [-2.5, 2.5, -2.5],
          rotateX: [1.5, -1.5, 1.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="relative overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-[#2B2D31] via-[#202124] to-[#16171A] p-7 shadow-2xl sm:p-9"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Architectural mounting pins */}
        <span
          aria-hidden="true"
          className="absolute left-4 top-4 h-2 w-2 rounded-full bg-white/30"
        />
        <span
          aria-hidden="true"
          className="absolute right-4 top-4 h-2 w-2 rounded-full bg-white/30"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-4 h-2 w-2 rounded-full bg-white/30"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 h-2 w-2 rounded-full bg-white/30"
        />

        {/* Halo backlight glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-1/2 h-20 -translate-y-1/2 rounded-full opacity-35 blur-2xl"
          style={{ background: '#F47735' }}
        />

        <div
          className="relative z-10 border border-white/10 bg-[#1A1B1E]/90 px-6 py-8 text-center"
          style={{ transform: 'translateZ(26px)' }}
        >
          {metricLabel && (
            <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#F47735]">
              {metricLabel}
            </p>
          )}
          <p
            className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
            style={{
              textShadow:
                '0 0 18px rgba(244,119,53,0.45), 0 4px 10px rgba(0,0,0,0.75)',
            }}
          >
            {title}
          </p>
          <p className="mt-2 text-xs text-[#C8CACD] sm:text-sm">{subtitle}</p>
        </div>
      </motion.div>
    </Tilt3DFrame>
  );
}
