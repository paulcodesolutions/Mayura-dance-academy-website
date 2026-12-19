'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Calendar, Compass, Target, MapPin } from 'lucide-react';
import { academyConfig } from '@/data/academyConfig';

function AnimatedCounter({ target }: { target: number }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const ranRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !ranRef.current) {
          ranRef.current = true;
          const duration = 900;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            setValue(Math.max(1, Math.round(target * (1 - Math.pow(1 - p, 3)))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="font-display text-4xl sm:text-5xl font-bold text-stage-gold">
      {value}
    </div>
  );
}

export function AboutAcademySection() {
  const branchCount = academyConfig.branches.length;

  return (
    <section id="academy" className="py-20 sm:py-28 px-4 sm:px-6 bg-stage-bg">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-stage-gold font-semibold">
              About the Academy
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-stage-ivory">
              {academyConfig.academyName}
            </h2>
            <p className="text-stage-muted text-sm sm:text-base leading-relaxed">
              {academyConfig.aboutAcademy.intro}
            </p>
          </div>

          <div className="inline-flex items-center gap-3 self-start lg:self-end rounded-2xl border border-stage-gold/40 bg-stage-card px-5 py-3.5">
            <Calendar className="w-5 h-5 text-stage-gold" />
            <div>
              <div className="text-[11px] uppercase tracking-widest text-stage-muted">
                Established
              </div>
              <div className="font-display text-2xl font-bold text-stage-gold">
                {academyConfig.establishedYear}
              </div>
            </div>
          </div>
        </div>

        {/* Distinct Vision & Mission Blocks */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-stage-gold/35 bg-gradient-to-br from-stage-card to-stage-surface p-6 sm:p-8 space-y-3 shadow-xl">
            <div className="inline-flex items-center gap-2 text-stage-gold font-display text-lg font-bold">
              <Compass className="w-5 h-5" />
              <span>Our Vision</span>
            </div>
            <p className="text-stage-ivory/90 text-sm sm:text-base leading-relaxed">
              {academyConfig.aboutAcademy.vision}
            </p>
          </div>

          <div className="rounded-2xl border border-stage-saffron/40 bg-gradient-to-br from-stage-surface to-stage-card p-6 sm:p-8 space-y-3 shadow-xl">
            <div className="inline-flex items-center gap-2 text-stage-saffron font-display text-lg font-bold">
              <Target className="w-5 h-5" />
              <span>Our Mission</span>
            </div>
            <p className="text-stage-ivory/90 text-sm sm:text-base leading-relaxed">
              {academyConfig.aboutAcademy.mission}
            </p>
          </div>
        </div>

        {/* Animated Branch Counter & Branch Place Names */}
        <div className="rounded-2xl border border-stage-border bg-stage-card p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <AnimatedCounter target={branchCount} />
            <div>
              <div className="font-display text-lg sm:text-xl font-bold text-stage-ivory">
                Dedicated Regional Branches
              </div>
              <p className="text-xs sm:text-sm text-stage-muted">
                Bringing authentic classical dance training closer to your town
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {academyConfig.branches.map((branch) => (
              <Link
                key={branch.slug}
                href={`/branches/${branch.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-stage-bg border border-stage-gold/35 text-xs sm:text-sm font-semibold text-stage-gold hover:bg-stage-gold hover:text-stage-bg transition"
              >
                <MapPin className="w-3.5 h-3.5" />
                {branch.place}
              </Link>
            ))}
          </div>
        </div>

        {/* Prominent Places Where Dance Performances */}
        {academyConfig.aboutAcademy.prominentPerformances?.length > 0 && (
          <div className="rounded-2xl border border-stage-border bg-stage-card p-6 sm:p-8 space-y-5">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-stage-gold font-semibold">
                Stage Legacy
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-stage-ivory mt-1">
                Prominent Places Where Dance Performances
              </h3>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {academyConfig.aboutAcademy.prominentPerformances.map((place) => (
                <li
                  key={place}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-stage-bg/70 px-4 py-3 text-xs sm:text-sm text-stage-ivory/95"
                >
                  <MapPin className="w-4 h-4 text-stage-gold shrink-0" />
                  <span>{place}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
