'use client';

import React, { useMemo } from 'react';

interface Particle {
  id: number;
  top: number; // percentage
  left: number; // percentage
  size: number; // px (1 - 3px)
  baseOpacity: number; // 0.08 - 0.25
  peakOpacity: number; // 0.35 - 0.7
  duration: number; // seconds
  delay: number; // seconds
  colorClass: string;
}

interface ParticleBackgroundProps {
  density?: 'hero' | 'standard' | 'sparse';
  showOrbs?: boolean;
  className?: string;
}

export function ParticleBackground({
  density = 'standard',
  showOrbs = true,
  className = '',
}: ParticleBackgroundProps) {
  const count = density === 'hero' ? 36 : density === 'standard' ? 22 : 12;

  const particles = useMemo(() => {
    const list: Particle[] = [];
    const colors = [
      'bg-[#60A5FA] shadow-[0_0_6px_rgba(96,165,250,0.5)]', // Electric Blue
      'bg-[#A78BFA] shadow-[0_0_6px_rgba(167,139,250,0.5)]', // Soft Violet
      'bg-[#38BDF8] shadow-[0_0_6px_rgba(56,189,248,0.4)]', // Soft Cyan
      'bg-[#CBD5E1] shadow-[0_0_4px_rgba(203,213,225,0.3)]', // Slate Dust
      'bg-[#818CF8] shadow-[0_0_6px_rgba(129,140,248,0.5)]', // Indigo
    ];

    // Pseudo-random placement deterministic across SSR & client
    for (let i = 0; i < count; i++) {
      const seed1 = Math.sin(i * 14.1234 + 81.345) * 43758.5453;
      const seed2 = Math.cos(i * 5.2345 + 13.456) * 23421.1212;
      const seed3 = Math.sin(i * 10.9876 + 37.891) * 12345.6789;
      const seed4 = Math.cos(i * 8.7654 + 23.210) * 87654.321;

      const randomLeft = Math.abs(seed1 % 1) * 96 + 2; // 2% to 98%
      const randomTop = Math.abs(seed2 % 1) * 96 + 2; // 2% to 98%
      const randomSize = Math.abs(seed3 % 1) > 0.8 ? 2.5 : Math.abs(seed3 % 1) > 0.45 ? 1.5 : 1;
      const baseOpacity = 0.08 + Math.abs(seed4 % 1) * 0.15;
      const peakOpacity = baseOpacity + 0.25 + Math.abs(seed1 % 1) * 0.3;
      const duration = 5.5 + Math.abs(seed2 % 1) * 4.5; // 5.5s to 10s
      const delay = Math.abs(seed3 % 1) * 5; // 0s to 5s
      const colorClass = colors[i % colors.length];

      list.push({
        id: i,
        left: Number(randomLeft.toFixed(2)),
        top: Number(randomTop.toFixed(2)),
        size: randomSize,
        baseOpacity: Number(baseOpacity.toFixed(2)),
        peakOpacity: Number(peakOpacity.toFixed(2)),
        duration: Number(duration.toFixed(2)),
        delay: Number(delay.toFixed(2)),
        colorClass,
      });
    }
    return list;
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none z-0 ${className}`}
    >
      {/* Subtle Atmospheric Glowing Orbs */}
      {showOrbs && (
        <>
          <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-600/[0.09] blur-[140px] pointer-events-none" />
          <div className="absolute top-1/4 -right-40 h-[450px] w-[450px] rounded-full bg-purple-600/[0.08] blur-[130px] pointer-events-none" />
          <div className="absolute top-2/3 left-1/4 h-[400px] w-[400px] rounded-full bg-indigo-600/[0.07] blur-[150px] pointer-events-none" />
        </>
      )}

      {/* Atmospheric Star/Dust Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className={`telemetry-particle ${p.colorClass}`}
          style={
            {
              top: `${p.top}%`,
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              '--base-opacity': p.baseOpacity,
              '--peak-opacity': p.peakOpacity,
              '--duration': `${p.duration}s`,
              '--delay': `${p.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

