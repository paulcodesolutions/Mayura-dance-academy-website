'use client';

import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { academyConfig } from '@/data/academyConfig';
import { buildWhatsAppUrl, sanitizePhoneForLink } from '@/lib/utils';

export function FloatingActions() {
  const telHref = `tel:${sanitizePhoneForLink(academyConfig.contact.phone)}`;
  const waHref = buildWhatsAppUrl(
    academyConfig.contact.whatsappNumber,
    `Namaskaram! I would like to enquire about dance classes at ${academyConfig.academyName}.`
  );

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-3 md:hidden">
      <a
        href={telHref}
        aria-label="Call Academy"
        className="w-12 h-12 rounded-full bg-stage-gold text-stage-bg shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition"
      >
        <Phone className="w-5 h-5" />
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-12 h-12 rounded-full bg-emerald-600 text-white shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
}
