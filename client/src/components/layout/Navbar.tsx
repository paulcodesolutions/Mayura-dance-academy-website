'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X, Sparkles } from 'lucide-react';
import { academyConfig } from '@/data/academyConfig';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#teacher', label: 'Teacher' },
  { href: '#classes', label: 'Classes' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#academy', label: 'Academy' },
  { href: '#branches', label: 'Branches' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-stage-bg/92 backdrop-blur-lg border-b border-stage-border shadow-lg'
          : 'bg-gradient-to-b from-stage-bg/85 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 group">
          {academyConfig.logoUrl ? (
            <img
              src={academyConfig.logoUrl}
              alt={`${academyConfig.academyName} logo`}
              className="w-9 h-9 rounded-full object-cover border border-stage-gold/60"
            />
          ) : (
            <span className="w-9 h-9 rounded-full bg-stage-gold/15 border border-stage-gold/60 flex items-center justify-center text-stage-gold">
              <Sparkles className="w-4 h-4" />
            </span>
          )}
          <span className="font-display text-base sm:text-lg font-bold tracking-wide text-stage-ivory group-hover:text-stage-gold transition">
            {academyConfig.shortName}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stage-muted hover:text-stage-gold transition"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="px-4 py-2 rounded-full bg-stage-gold text-stage-bg text-xs font-bold uppercase tracking-wider hover:bg-stage-gold-light transition"
          >
            Register
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="lg:hidden p-2 rounded-lg border border-stage-gold/30 bg-stage-surface/85 text-stage-ivory hover:text-stage-gold"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-stage-surface/98 backdrop-blur-xl border-b border-stage-border px-4 py-5 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-base font-medium text-stage-ivory hover:bg-white/5 hover:text-stage-gold transition"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 flex items-center gap-3">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex-1 text-center py-3 rounded-full bg-stage-gold text-stage-bg text-sm font-bold"
            >
              Register
            </a>
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-full border border-white/15 text-xs text-stage-muted hover:text-stage-ivory"
            >
              Admin
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
