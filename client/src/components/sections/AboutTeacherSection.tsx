'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, Sparkles, Quote, Trophy } from 'lucide-react';
import { academyConfig } from '@/data/academyConfig';

export function AboutTeacherSection() {
  const { teacher } = academyConfig;

  return (
    <section id="teacher" className="relative py-20 sm:py-28 px-4 sm:px-6 bg-stage-surface">
      <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-12 items-center">
        {/* Right side on desktop, Top on mobile: Circular teacher photo with decorative gold ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="order-1 lg:order-2 lg:col-span-5 flex justify-center"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
            {/* Decorative outer gold halo */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full border-2 border-dashed border-stage-gold/55"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-full bg-gradient-to-tr from-stage-gold via-stage-saffron to-stage-gold-light opacity-80"
            />
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-stage-surface shadow-2xl">
              <Image
                src={teacher.photo}
                alt={`${teacher.fullName} — ${teacher.honorificTitle}`}
                fill
                sizes="(max-width: 640px) 256px, (max-width: 1024px) 320px, 384px"
                className="object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-stage-card border border-stage-gold text-xs font-bold text-stage-gold whitespace-nowrap shadow-lg">
              {teacher.experienceYears}+ Years Experience
            </div>
          </div>
        </motion.div>

        {/* Left side on desktop, Bottom on mobile: Teacher intro, specializations, achievements */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="order-2 lg:order-1 lg:col-span-7 space-y-6"
        >
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-stage-gold font-semibold">
              About the Teacher
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 text-stage-ivory">
              {teacher.fullName}
            </h2>
            <p className="text-sm font-medium text-stage-saffron mt-1">{teacher.honorificTitle}</p>
            {teacher.qualifications && (
              <p className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full bg-stage-gold/15 border border-stage-gold/40 text-xs font-semibold text-stage-gold">
                Educational Qualification: {teacher.qualifications}
              </p>
            )}
          </div>

          <p className="text-stage-muted leading-relaxed text-sm sm:text-base">{teacher.intro}</p>

          <blockquote className="relative rounded-xl border border-stage-border bg-stage-card/80 p-5 pl-12">
            <Quote className="w-5 h-5 text-stage-gold absolute top-5 left-4" />
            <p className="italic text-stage-ivory/95 text-sm sm:text-base leading-relaxed">
              “{teacher.quote}”
            </p>
          </blockquote>

          {/* Dance Specializations */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-stage-gold font-semibold mb-2.5">
              Dance Specializations
            </h3>
            <div className="flex flex-wrap gap-2">
              {teacher.specializations.map((spec) => (
                <span
                  key={spec}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-stage-card border border-stage-gold/35 text-xs sm:text-sm text-stage-ivory"
                >
                  <Sparkles className="w-3.5 h-3.5 text-stage-gold" />
                  {spec}
                </span>
              ))}
            </div>
          </div>

          {/* Awards & Achievements */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-stage-gold font-semibold mb-3">
              Prestigious Awards
            </h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {teacher.achievements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-stage-card p-3.5 text-xs sm:text-sm text-stage-ivory/95"
                >
                  <Award className="w-4 h-4 text-stage-gold shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Guinness World Record (Bottom-Left) */}
          {teacher.guinnessRecord && (
            <div className="rounded-xl border border-stage-gold/60 bg-gradient-to-r from-stage-gold/15 via-stage-card to-stage-card p-4 sm:p-5 flex items-start gap-3.5 shadow-lg">
              <div className="w-10 h-10 rounded-full bg-stage-gold/20 border border-stage-gold/60 flex items-center justify-center text-stage-gold shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-widest text-stage-gold font-bold">
                  {teacher.guinnessRecord.title}
                </h3>
                <p className="text-sm sm:text-base text-stage-ivory mt-1 leading-relaxed">
                  {teacher.guinnessRecord.description}
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
