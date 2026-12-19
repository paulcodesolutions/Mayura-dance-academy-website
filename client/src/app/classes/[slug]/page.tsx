import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Clock, Users, Play } from 'lucide-react';
import { academyConfig } from '@/data/academyConfig';

export function generateStaticParams() {
  return academyConfig.classes.map((cls) => ({ slug: cls.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const danceClass = academyConfig.classes.find((c) => c.slug === slug);
  if (!danceClass) return {};

  const title = `${danceClass.title} Dance Classes & Training`;
  const description = `${danceClass.title} classical dance classes for beginners and advanced learners at ${academyConfig.academyName} (${danceClass.ageGroup}). Schedule: ${danceClass.schedule}.`;

  return {
    title,
    description,
    alternates: { canonical: `/classes/${slug}` },
    openGraph: {
      title: `${title} | ${academyConfig.academyName}`,
      description,
      url: `/classes/${slug}`,
      images: [{ url: danceClass.coverImage, alt: `${danceClass.title} at ${academyConfig.academyName}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${academyConfig.academyName}`,
      description,
      images: [danceClass.coverImage],
    },
  };
}

export default async function ClassDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const danceClass = academyConfig.classes.find((c) => c.slug === slug);
  if (!danceClass) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dance-academy-33fed.web.app';
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: `${danceClass.title} Classes`, item: `${siteUrl}/classes/${slug}` },
    ],
  };

  return (
    <main className="min-h-screen bg-stage-bg text-stage-ivory py-12 px-4 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-5xl mx-auto space-y-10">
        <Link
          href="/#classes"
          className="inline-flex items-center gap-2 text-sm text-stage-gold hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Classes
        </Link>

        <header className="space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-stage-saffron font-semibold">
            {danceClass.subtitle}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold gold-gradient-text">
            {danceClass.title}
          </h1>
          <p className="text-stage-muted text-base leading-relaxed max-w-3xl">
            {danceClass.fullDescription}
          </p>
          <div className="flex flex-wrap gap-6 pt-2 text-sm text-stage-ivory">
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-stage-gold" />
              {danceClass.schedule}
            </span>
            <span className="inline-flex items-center gap-2">
              <Users className="w-4 h-4 text-stage-gold" />
              {danceClass.ageGroup}
            </span>
          </div>
        </header>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-stage-gold">Photo Gallery</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {danceClass.gallery.map((img, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden border border-stage-border bg-stage-card"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={img.url}
                    alt={img.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <p className="p-3 text-xs text-stage-muted">{img.caption}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-stage-gold flex items-center gap-2">
            <Play className="w-5 h-5" />
            Training & Performance Videos
          </h2>
          <div className="grid gap-6">
            {danceClass.videos.map((vid, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden border border-stage-border bg-black"
              >
                <video
                  src={vid.url}
                  poster={vid.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full max-h-[480px] object-cover"
                />
                <p className="p-4 text-sm text-stage-ivory bg-stage-card">{vid.title}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="pt-4">
          <Link
            href="/#contact"
            className="inline-flex items-center px-8 py-4 rounded-full bg-stage-gold text-stage-bg font-bold text-sm uppercase tracking-wider hover:bg-stage-gold-light transition"
          >
            Apply for {danceClass.title}
          </Link>
        </div>
      </div>
    </main>
  );
}
