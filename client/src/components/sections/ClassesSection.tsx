'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, X, Clock, Users, Play } from 'lucide-react';
import { academyConfig, type ClassicalDanceClass } from '@/data/academyConfig';

interface ClassesSectionProps {
  onEnquireClass?: (classTitle: string) => void;
}

function ClassCard({
  danceClass,
  index,
  onSelect,
}: {
  danceClass: ClassicalDanceClass;
  index: number;
  onSelect: (cls: ClassicalDanceClass) => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group rounded-2xl border border-stage-border bg-stage-card overflow-hidden flex flex-col hover:border-stage-gold transition shadow-xl"
    >
      <button
        type="button"
        onClick={() => onSelect(danceClass)}
        className="text-left flex-1 flex flex-col focus:outline-none focus:ring-2 focus:ring-stage-gold"
      >
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-black">
          <Image
            src={danceClass.coverImage}
            alt={`${danceClass.title} classical dance class`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stage-card via-transparent to-black/25" />
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-stage-bg/85 border border-stage-gold/40 text-[11px] font-semibold text-stage-gold">
            {danceClass.ageGroup}
          </span>
        </div>

        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <h3 className="font-display text-2xl font-bold text-stage-ivory group-hover:text-stage-gold transition">
              {danceClass.title}
            </h3>
            <p className="text-xs font-medium text-stage-saffron">{danceClass.subtitle}</p>
            <p className="text-sm text-stage-muted leading-relaxed">{danceClass.shortDescription}</p>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-stage-gold">
            <span>View Photos & Videos</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export function ClassesSection({ onEnquireClass }: ClassesSectionProps) {
  const [selectedClass, setSelectedClass] = useState<ClassicalDanceClass | null>(null);

  return (
    <section id="classes" className="py-20 sm:py-28 px-4 sm:px-6 bg-stage-bg">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.25em] text-stage-gold font-semibold">
            Sacred Traditions Taught
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 text-stage-ivory">
            Types of Classes
          </h2>
          <p className="text-stage-muted text-sm sm:text-base mt-3">
            Select any classical dance form to explore its photo gallery, training videos, and batch
            timings.
          </p>
        </div>

        <div
          className={
            academyConfig.classes.length === 1
              ? 'grid gap-6 max-w-md'
              : 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
          }
        >
          {academyConfig.classes.map((cls, idx) => (
            <ClassCard key={cls.slug} danceClass={cls} index={idx} onSelect={setSelectedClass} />
          ))}
        </div>
      </div>

      {/* Class Detail Modal (also accessible via dedicated /classes/[slug] route) */}
      {selectedClass && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedClass.title} details`}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="relative w-full max-w-4xl rounded-2xl border border-stage-border bg-stage-surface p-6 sm:p-8 my-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedClass(null)}
              aria-label="Close class details"
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-stage-ivory hover:bg-white/20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2 pr-10">
              <span className="text-xs uppercase tracking-widest text-stage-saffron font-semibold">
                {selectedClass.subtitle}
              </span>
              <h3 className="font-display text-3xl font-bold text-stage-gold">
                {selectedClass.title}
              </h3>
              <p className="text-sm sm:text-base text-stage-muted leading-relaxed">
                {selectedClass.fullDescription}
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs text-stage-ivory/90">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-stage-gold" />
                  {selectedClass.schedule}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-stage-gold" />
                  {selectedClass.ageGroup}
                </span>
              </div>
            </div>

            {/* Photo Gallery for this Dance Form */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-widest text-stage-gold font-semibold">
                {selectedClass.title} Photo Gallery
              </h4>
              <div className="grid sm:grid-cols-3 gap-3">
                {selectedClass.gallery.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl overflow-hidden border border-white/10 bg-stage-card"
                  >
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={item.url}
                        alt={item.caption}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="p-2.5 text-xs text-stage-muted">{item.caption}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Video Section for this Dance Form */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-widest text-stage-gold font-semibold flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5" />
                <span>{selectedClass.title} Video Showcase</span>
              </h4>
              <div className="grid gap-4">
                {selectedClass.videos.map((vid, i) => (
                  <div
                    key={i}
                    className="rounded-xl overflow-hidden border border-white/10 bg-black"
                  >
                    <video
                      src={vid.url}
                      poster={vid.poster}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full max-h-72 object-cover"
                    />
                    <p className="px-4 py-2.5 text-xs text-stage-muted bg-stage-card">
                      {vid.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
              <Link
                href={`/classes/${selectedClass.slug}`}
                className="text-xs font-semibold text-stage-gold hover:underline"
              >
                Open Full {selectedClass.title} Page →
              </Link>
              <button
                type="button"
                onClick={() => {
                  const title = selectedClass.title;
                  setSelectedClass(null);
                  onEnquireClass?.(title);
                }}
                className="px-6 py-2.5 rounded-full bg-stage-gold text-stage-bg text-sm font-bold hover:bg-stage-gold-light transition"
              >
                Apply for {selectedClass.title}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
