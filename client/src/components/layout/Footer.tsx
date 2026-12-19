import React from 'react';
import Link from 'next/link';
import { Instagram, Youtube } from 'lucide-react';
import { academyConfig } from '@/data/academyConfig';

export function Footer() {
  const year = new Date().getFullYear();
  const { contact } = academyConfig;

  return (
    <footer className="border-t border-stage-border bg-stage-surface pt-14 pb-24 sm:pb-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2 space-y-3">
          <h2 className="font-display text-xl font-bold text-stage-gold">
            {academyConfig.academyName}
          </h2>
          <p className="text-sm text-stage-muted max-w-md">{academyConfig.tagline}</p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href={contact.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2.5 rounded-full bg-stage-card border border-white/10 text-stage-ivory hover:text-stage-gold hover:border-stage-gold/50 transition"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={contact.socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="p-2.5 rounded-full bg-stage-card border border-white/10 text-stage-ivory hover:text-stage-gold hover:border-stage-gold/50 transition"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-stage-gold mb-3">
            Branches
          </h3>
          <ul className="space-y-2 text-sm text-stage-muted">
            {academyConfig.branches.map((b) => (
              <li key={b.slug}>
                <Link href={`/branches/${b.slug}`} className="hover:text-stage-ivory transition">
                  {b.place}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-stage-gold mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm text-stage-muted">
            <li><a href="#teacher" className="hover:text-stage-ivory transition">About the Teacher</a></li>
            <li><a href="#classes" className="hover:text-stage-ivory transition">Types of Classes</a></li>
            <li><Link href="/classes/kuchipudi" className="hover:text-stage-ivory transition">Kuchipudi Classes</Link></li>
            <li><a href="#gallery" className="hover:text-stage-ivory transition">Gallery</a></li>
            <li><a href="#academy" className="hover:text-stage-ivory transition">About the Academy</a></li>
            <li><a href="#contact" className="hover:text-stage-ivory transition">Contact & Apply</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stage-muted">
        <p>© {year} {academyConfig.academyName}. All rights reserved.</p>
        <p>Jangareddygudem • Chintalapudi • Koyyalagudem</p>
      </div>
    </footer>
  );
}
