'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import { academyConfig } from '@/data/academyConfig';

export function HeroSection() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-stage-bg pt-24 pb-16 sm:pb-20 px-4 sm:px-8 lg:px-14"
    >
      {/* Background: Solid stage backdrop with optional looping video (no background image on reload) */}
      <div className="absolute inset-0 z-0 bg-stage-bg">
        {!prefersReducedMotion && (
          <video
            src={academyConfig.hero.backgroundVideoUrl}
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            className="w-full h-full object-cover opacity-55"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-stage-bg via-stage-bg/50 to-stage-bg/70" />
        <div className="absolute inset-0 bg-spotlight-radial pointer-events-none" />
      </div>

      {/* Hero Content: Left Branding + Right Official Pamphlet */}
      <div className="relative z-10 max-w-7xl w-full mx-auto grid gap-10 lg:grid-cols-12 items-end">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 max-w-2xl space-y-4"
        >
          <div className="flex items-center gap-4">
            {academyConfig.logoUrl ? (
              <img
                src={academyConfig.logoUrl}
                alt={`${academyConfig.academyName} logo`}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-stage-gold shadow-xl shrink-0"
              />
            ) : (
              /* TODO: Replace this emblem with your Academy Logo in academyConfig.ts */
              <div
                aria-hidden="true"
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-stage-card/90 border-2 border-stage-gold flex items-center justify-center text-stage-gold shadow-[0_0_25px_rgba(212,175,55,0.3)] shrink-0"
              >
                <Sparkles className="w-7 h-7" />
              </div>
            )}

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] gold-gradient-text">
              <span className="block text-xs sm:text-sm font-sans font-semibold tracking-[0.25em] uppercase text-stage-gold mb-1">
                Welcome to
              </span>
              {academyConfig.academyName}
            </h1>
          </div>

          {/* Directly below the logo and name: Teacher's Name */}
          <p className="font-display text-lg sm:text-2xl text-stage-ivory tracking-wide pl-1">
            {academyConfig.teacher.fullName}
          </p>

          <p className="text-sm sm:text-base text-stage-muted max-w-xl leading-relaxed pl-1">
            {academyConfig.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 pl-1">
            <a
              href="#contact"
              className="px-7 py-3.5 rounded-full bg-stage-gold text-stage-bg font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-stage-gold-light transition shadow-[0_0_25px_rgba(212,175,55,0.3)]"
            >
              Join a Class
            </a>
            <a
              href="#classes"
              className="px-7 py-3.5 rounded-full border border-stage-gold/45 bg-stage-surface/75 text-stage-ivory font-semibold text-xs sm:text-sm uppercase tracking-wider hover:border-stage-gold hover:text-stage-gold transition"
            >
              Explore Dance Forms
            </a>
          </div>
        </motion.div>

        {academyConfig.hero.pamphletImage && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-xs sm:max-w-sm rounded-2xl overflow-hidden border-2 border-stage-gold/60 bg-stage-card/90 shadow-2xl">
              <img
                src={academyConfig.hero.pamphletImage}
                alt={`${academyConfig.academyName} — ${academyConfig.teacher.fullName} Official Pamphlet`}
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>
        )}
      </div>

      <a
        href="#teacher"
        aria-label="Scroll to About the Teacher"
        className="absolute bottom-6 right-6 sm:right-10 z-10 p-2.5 rounded-full border border-stage-gold/30 text-stage-gold animate-bounce"
      >
        <ArrowDown className="w-5 h-5" />
      </a>
    </section>
  );
}
