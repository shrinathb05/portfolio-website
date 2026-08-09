'use client';

import React, { useMemo } from 'react';

interface Particle {
  id: number;
  top: number; // percentage
  left: number; // percentage
  size: number; // px (1 - 3px)
  baseOpacity: number; // 0.1 - 0.4
  peakOpacity: number; // 0.4 - 0.75
  duration: number; // seconds
  delay: number; // seconds
  colorClass: string;
}

interface ParticleBackgroundProps {
  density?: 'hero' | 'standard' | 'sparse';
  className?: string;
}

export function ParticleBackground({
  density = 'standard',
  className = '',
}: ParticleBackgroundProps) {
  const count = density === 'hero' ? 40 : density === 'standard' ? 24 : 14;

  const particles = useMemo(() => {
    const list: Particle[] = [];
    const colors = [
      'bg-[#8B5CF6] dark:bg-[#8B5CF6]', // Violet Primary Accent
      'bg-[#2DD4BF] dark:bg-[#2DD4BF]', // Mint / Teal Secondary Accent
      'bg-[#94A3B8] dark:bg-[#94A3B8]', // Muted Slate
      'bg-[#CBD5E1] dark:bg-[#CBD5E1]', // Secondary Text Slate
      'bg-[#8B5CF6] dark:bg-[#8B5CF6]', // Violet Primary Accent
    ];

    // Seed pseudo-random placement to be deterministic across renders
    for (let i = 0; i < count; i++) {
      const seed1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      const seed2 = Math.cos(i * 4.1414 + 12.121) * 23421.1212;
      const seed3 = Math.sin(i * 9.8765 + 34.567) * 12345.6789;
      const seed4 = Math.cos(i * 7.6543 + 21.098) * 87654.321;

      const randomLeft = Math.abs(seed1 % 1) * 98 + 1; // 1% to 99%
      const randomTop = Math.abs(seed2 % 1) * 98 + 1; // 1% to 99%
      const randomSize = Math.abs(seed3 % 1) > 0.75 ? 3 : Math.abs(seed3 % 1) > 0.4 ? 2 : 1;
      const baseOpacity = 0.12 + Math.abs(seed4 % 1) * 0.2;
      const peakOpacity = baseOpacity + 0.25 + Math.abs(seed1 % 1) * 0.25;
      const duration = 5 + Math.abs(seed2 % 1) * 5; // 5s to 10s
      const delay = Math.abs(seed3 % 1) * 6; // 0s to 6s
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
