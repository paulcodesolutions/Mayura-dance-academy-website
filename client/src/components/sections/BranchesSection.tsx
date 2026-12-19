'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import { academyConfig } from '@/data/academyConfig';

export function BranchesSection() {
  return (
    <section id="branches" className="py-20 sm:py-28 px-4 sm:px-6 bg-stage-surface">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.25em] text-stage-gold font-semibold">
            Visit Our Studios
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 text-stage-ivory">
            Our Branches
          </h2>
          <p className="text-stage-muted text-sm sm:text-base mt-3">
            Select a branch to view studio photos, videos, branch maintainer details, contact
            options, and Google Maps directions.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {academyConfig.branches.map((branch, idx) => (
            <motion.div
              key={branch.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <Link
                key={branch.slug}
                href={`/branches/${branch.slug}`}
                className="group block rounded-2xl border border-stage-border bg-stage-card overflow-hidden hover:border-stage-gold transition shadow-xl"
              >
                <div className="p-6 flex items-center justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs text-stage-saffron font-semibold mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Andhra Pradesh</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-stage-ivory group-hover:text-stage-gold transition">
                      {branch.place}
                    </h3>
                  </div>
                  <span className="w-10 h-10 rounded-full border border-stage-gold/40 flex items-center justify-center text-stage-gold group-hover:bg-stage-gold group-hover:text-stage-bg transition shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
