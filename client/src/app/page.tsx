import React from 'react';
import { AcademyLanding } from '@/components/AcademyLanding';
import { academyConfig } from '@/data/academyConfig';

export default function HomePage() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dance-academy-33fed.web.app';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['DanceSchool', 'LocalBusiness'],
        '@id': `${siteUrl}/#organization`,
        name: academyConfig.academyName,
        description: academyConfig.tagline,
        url: siteUrl,
        logo: `${siteUrl}/images/logo.png`,
        image: `${siteUrl}/images/gallery/academy-solo-6.jpg`,
        telephone: academyConfig.contact.phone,
        foundingDate: String(academyConfig.establishedYear),
        founder: {
          '@type': 'Person',
          name: academyConfig.teacher.fullName,
        },
        sameAs: [
          academyConfig.contact.socialLinks.instagram,
          academyConfig.contact.socialLinks.youtube,
        ],
        areaServed: academyConfig.branches.map((b) => ({
          '@type': 'City',
          name: `${b.place}, Andhra Pradesh`,
        })),
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'Mayura Natyalaya Academy',
        alternateName: ['Mayura Natyalaya', 'dance-academy-33fed.web.app'],
        url: `${siteUrl}/`,
        publisher: {
          '@id': `${siteUrl}/#organization`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AcademyLanding />
    </>
  );
}
