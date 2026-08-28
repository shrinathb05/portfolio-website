'use client';

import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function FloatingTerminal() {
  const shouldReduceMotion = useReducedMotion();
  const fullCommand = 'whoami';
  const [typedCommand, setTypedCommand] = useState(() => (shouldReduceMotion ? 'whoami' : ''));

  useEffect(() => {
    if (shouldReduceMotion) return;

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullCommand.length) {
        setTypedCommand(fullCommand.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 90);

    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-lg mx-auto"
    >
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, -6, 0],
              }
        }
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{
          y: -4,
          scale: 1.01,
        }}
        className="rounded-3xl bg-white/75 dark:bg-[#080b1f]/75 backdrop-blur-3xl border border-[rgba(139,120,250,0.25)] dark:border-white/[0.14] hover:border-[#8B78FA]/60 shadow-[0_24px_60px_rgba(139,120,250,0.15)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.6)] hover:shadow-[0_0_32px_rgba(139,120,250,0.35)] ring-1 ring-inset ring-white/80 dark:ring-white/[0.08] transition-all duration-300 overflow-hidden font-mono text-xs relative p-2"
      >
        <div className="rounded-2xl bg-[#0f121d] border border-white/10 overflow-hidden">
          {/* Terminal Header Bar */}
          <div className="bg-[#171b2b] px-4 py-3 border-b border-white/[0.1] flex items-center justify-between select-none backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/90 inline-block shadow-[0_0_6px_rgba(244,63,94,0.6)]" />
              <span className="h-3 w-3 rounded-full bg-amber-400/90 inline-block shadow-[0_0_6px_rgba(251,191,36,0.6)]" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/90 inline-block shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
            </div>
            <div className="text-[11px] text-slate-400 font-semibold tracking-wide flex items-center gap-1.5">
              <span className="text-[#8B78FA]">~</span>
              <span>/release-engineering</span>
            </div>
            <div className="w-12" /> {/* Spacer for centering */}
          </div>

        {/* Terminal Body */}
        <div className="p-5 md:p-6 space-y-4 text-[#F8FAFC] leading-relaxed">
          {/* Command 1: whoami */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 font-bold">$</span>
              <span className="text-white font-semibold">{typedCommand}</span>
              {typedCommand.length < fullCommand.length && (
                <span className="h-4 w-2 bg-blue-500 animate-pulse inline-block" />
              )}
            </div>
            {typedCommand.length >= fullCommand.length && (
              <motion.p
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="text-slate-400 pl-4 font-semibold"
              >
                shrinath@production
              </motion.p>
            )}
          </div>

          {/* Command 2: role */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.3 }}
            className="space-y-1 pt-1"
          >
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 font-bold">$</span>
              <span className="text-white font-semibold">role</span>
            </div>
            <p className="text-blue-400 pl-4 font-bold">
              Release Engineer / DevOps Specialist
            </p>
          </motion.div>

          {/* Command 3: skills */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.3 }}
            className="space-y-1 pt-1"
          >
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 font-bold">$</span>
              <span className="text-white font-semibold">skills</span>
            </div>
            <div className="flex flex-wrap gap-2 pl-4 pt-1">
              {['CI/CD', 'Cloud', 'Automation', 'Database Ops', 'SRE'].map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.1] text-[11px] text-cyan-300 font-medium shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Command 4: status */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.3 }}
            className="space-y-1 pt-1"
          >
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 font-bold">$</span>
              <span className="text-white font-semibold">status</span>
            </div>
            <div className="pl-4 flex items-center gap-2 text-emerald-400 font-bold">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
              <span>SYSTEMS OPERATIONAL</span>
            </div>
          </motion.div>

          {/* Command 5: uptime */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.0, duration: 0.3 }}
            className="space-y-1 pt-1"
          >
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 font-bold">$</span>
              <span className="text-white font-semibold">uptime</span>
            </div>
            <p className="text-slate-200 pl-4 font-bold">99.9% Production Availability</p>
          </motion.div>

          {/* Command 6: echo */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.2, duration: 0.3 }}
            className="space-y-1 pt-1"
          >
            <div className="flex items-center gap-2">
              <span className="text-cyan-400 font-bold">$</span>
              <span className="text-white font-semibold">echo &quot;Ship. Monitor. Improve.&quot;</span>
            </div>
            <p className="text-cyan-300 pl-4 italic font-semibold">
              &quot;Ship. Monitor. Improve.&quot;
            </p>
          </motion.div>

          {/* Active Prompt Line with Blinking Cursor */}
          <div className="flex items-center gap-2 pt-2 text-slate-400 text-[10px] sm:text-xs min-w-0">
            <span className="text-blue-400 font-bold truncate">release-engineer@shrinath:~$</span>
            <span className="h-4 w-2 bg-cyan-400 animate-pulse inline-block shrink-0" />
          </div>
        </div>
      </div>
    </motion.div>
  </motion.div>
  );
}
