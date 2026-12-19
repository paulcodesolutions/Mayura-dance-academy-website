import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Play,
  UserCheck,
} from 'lucide-react';
import { academyConfig } from '@/data/academyConfig';
import { buildWhatsAppUrl, sanitizePhoneForLink } from '@/lib/utils';

export function generateStaticParams() {
  return academyConfig.branches.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const branch = academyConfig.branches.find((b) => b.slug === slug);
  if (!branch) return {};

  const title = `Dance Academy in ${branch.place} — Kuchipudi Dance Classes`;
  const description = `Join classical Kuchipudi dance classes and training at ${academyConfig.academyName}, ${branch.place}, Andhra Pradesh. ${branch.tagline}.`;

  return {
    title,
    description,
    alternates: { canonical: `/branches/${slug}` },
    openGraph: {
      title: `${title} | ${academyConfig.academyName}`,
      description,
      url: `/branches/${slug}`,
      images: [{ url: branch.coverImage, alt: `${academyConfig.academyName} ${branch.place} branch` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${academyConfig.academyName}`,
      description,
      images: [branch.coverImage],
    },
  };
}

export default async function BranchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const branch = academyConfig.branches.find((b) => b.slug === slug);
  if (!branch) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dance-academy-33fed.web.app';
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: `${branch.place} Branch`, item: `${siteUrl}/branches/${slug}` },
    ],
  };

  const telHref = `tel:${sanitizePhoneForLink(branch.phone)}`;
  const waHref = buildWhatsAppUrl(
    branch.whatsappNumber,
    `Namaskaram! I would like to enquire about dance classes at the ${branch.place} branch of ${academyConfig.academyName}.`
  );
  const embedMapUrl = `https://maps.google.com/maps?q=${branch.mapLat},${branch.mapLng}&z=15&output=embed`;

  return (
    <main className="min-h-screen bg-stage-bg text-stage-ivory py-12 px-4 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-6xl mx-auto space-y-12">
        <Link
          href="/#branches"
          className="inline-flex items-center gap-2 text-sm text-stage-gold hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Branches
        </Link>

        {/* Header + Contact Buttons + Maintainer Card */}
        <header className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-stage-saffron font-semibold">
              {branch.tagline}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold gold-gradient-text">
              {branch.place} Branch
            </h1>
            <div className="space-y-2.5 text-sm text-stage-muted pt-2">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-stage-gold shrink-0 mt-1" />
                <span>{branch.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-stage-gold shrink-0" />
                <span>{branch.timings}</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href={telHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-stage-gold text-stage-bg font-bold text-sm hover:bg-stage-gold-light transition shadow-lg"
              >
                <Phone className="w-4 h-4" />
                Call {branch.phone}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-500 transition shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Branch
              </a>
            </div>
          </div>

          {/* Branch Maintainer / In-Charge */}
          <div className="lg:col-span-5 rounded-2xl border border-stage-border bg-stage-card p-6 flex items-center gap-5 shadow-xl">
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-stage-gold shrink-0">
              <Image
                src={branch.maintainer.photo}
                alt={`${branch.maintainer.name} — ${branch.place} Branch Maintainer`}
                fill
                sizes="96px"
                className="object-cover object-top"
              />
            </div>
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-stage-gold font-semibold">
                <UserCheck className="w-3.5 h-3.5" />
                Branch In-Charge
              </span>
              <h2 className="font-display text-xl font-bold text-stage-ivory">
                {branch.maintainer.name}
              </h2>
              <p className="text-xs text-stage-muted">{branch.maintainer.role}</p>
            </div>
          </div>
        </header>

        {/* Branch Images Gallery */}
        {branch.images.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-stage-gold">Studio Photos</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {branch.images.map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-stage-border"
                >
                  <Image
                    src={img}
                    alt={`${branch.place} studio photo ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Branch Videos Section */}
        {branch.videos.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-stage-gold flex items-center gap-2">
              <Play className="w-5 h-5" />
              Branch Videos
            </h2>
            <div className="grid gap-5">
              {branch.videos.map((vid, i) => (
                <div
                  key={i}
                  className="rounded-2xl overflow-hidden border border-stage-border bg-black"
                >
                  <video
                    src={vid.url}
                    poster={'poster' in vid ? String(vid.poster) : undefined}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full max-h-[420px] object-cover"
                  />
                  <p className="p-4 text-sm text-stage-ivory bg-stage-card">{vid.title}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Embedded Google Map + Get Directions */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-stage-gold">
              Location & Directions
            </h2>
            <a
              href={branch.googleMapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stage-gold text-stage-bg text-sm font-bold hover:bg-stage-gold-light transition"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden border border-stage-border h-80 sm:h-96 bg-stage-card">
            <iframe
              title={`Google Map for ${branch.place} branch`}
              src={embedMapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
        </section>
      </div>
    </main>
  );
}
