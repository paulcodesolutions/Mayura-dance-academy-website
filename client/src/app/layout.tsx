import type { Metadata } from 'next';
import './globals.css';
import { academyConfig } from '@/data/academyConfig';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dance-academy-33fed.web.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${academyConfig.academyName} | Official Dance Academy Website`,
    template: `%s | ${academyConfig.academyName}`,
  },
  description:
    `${academyConfig.academyName} offers professional Kuchipudi dance classes and classical dance training for beginners and advanced students by Guru Konga Prasanth Kumar in Chintalapudi, Jangareddygudem, and Koyyalagudem, Andhra Pradesh.`,
  keywords: [
    'Mayura Natyalaya Academy',
    'Kuchipudi dance academy',
    'Kuchipudi dance classes',
    'dance training classes',
    'dance classes for beginners',
    'professional dance classes',
    'classical dance choreography',
    'Chintalapudi dance academy',
    'Jangareddygudem dance classes',
    'Koyyalagudem dance academy',
    'Konga Prasanth Kumar',
  ],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  openGraph: {
    title: `${academyConfig.academyName} | Classical Kuchipudi Dance Academy`,
    description:
      'Classical Kuchipudi dance training, choreography, and stage performances across Chintalapudi, Jangareddygudem, and Koyyalagudem.',
    type: 'website',
    locale: 'en_IN',
    siteName: academyConfig.academyName,
    url: siteUrl,
    images: [
      {
        url: '/images/gallery/academy-solo-6.jpg',
        width: 576,
        height: 1024,
        alt: `${academyConfig.academyName} — ${academyConfig.teacher.fullName} Kuchipudi Posture`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${academyConfig.academyName} | Classical Kuchipudi Dance Academy`,
    description:
      'Classical Kuchipudi dance training, choreography, and stage performances in Chintalapudi, Jangareddygudem, and Koyyalagudem.',
    images: ['/images/gallery/academy-solo-6.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-stage-bg text-stage-ivory selection:bg-stage-gold selection:text-stage-bg">
        {children}
      </body>
    </html>
  );
}
