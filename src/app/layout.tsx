import React from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './global.css';
import { SITE_URL, SOCIAL_LINKS } from '@/utils/constants';

const inter = Inter({ subsets: ['latin'] });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Gabriel Murillo | AI & Data Engineer',
    template: '%s | Gabriel Murillo',
  },
  description:
    'AI & Data Engineer specializing in Production Agentic Systems (Google ADK, MCP), CI-gated Agent Evals, LLM FinOps, GCP data platforms, and HealthTech ML.',
  keywords: [
    'AI Engineer',
    'Data Engineer',
    'Forward Deployed Engineer',
    'Production Agentic Systems',
    'Google ADK',
    'Model Context Protocol',
    'MCP',
    'Agent Evals',
    'LLM FinOps',
    'GCP',
    'BigQuery',
    'Dataform',
    'Cloud Run',
    'Vertex AI',
    'FastAPI',
    'Python',
    'Next.js',
    'HealthTech AI',
    'Biomedical Engineering',
    'Gabriel Murillo',
  ],
  authors: [{ name: 'Gabriel Santiago Murillo Barragán' }],
  creator: 'Gabriel Santiago Murillo Barragán',
  publisher: 'Gabriel Santiago Murillo Barragán',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Gabriel Murillo — AI & Data Engineer',
    title: 'Gabriel Murillo | AI & Data Engineer',
    description:
      'Production Agentic Systems (Google ADK, MCP), GCP Data Engineering, and HealthTech ML. Based in Bogotá (UTC-5), English C1, US remote ready.',
    images: [
      {
        url: `${siteUrl}/web-app-manifest-512x512.png`,
        width: 512,
        height: 512,
        alt: 'Gabriel Murillo — AI & Data Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Gabriel Murillo | AI & Data Engineer',
    description:
      'Production Agentic Systems (Google ADK, MCP), GCP Data Engineering, and HealthTech ML.',
    images: [`${siteUrl}/web-app-manifest-512x512.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: siteUrl,
  },
};

// JSON-LD Structured Data for rich search results
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Gabriel Santiago Murillo Barragán',
  jobTitle: 'AI & Data Engineer',
  description:
    'AI & Data Engineer specializing in Production Agentic Systems (Google ADK, MCP), GCP data platforms, and HealthTech machine learning.',
  url: siteUrl,
  image: `${siteUrl}/img/profile_photo_new.webp`,
  sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
  worksFor: {
    '@type': 'Organization',
    name: 'Tech & Analytics Company',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Universidad de los Andes',
  },
  knowsAbout: [
    'Production Agentic Systems',
    'Google ADK',
    'Model Context Protocol (MCP)',
    'Agent Evals',
    'LLM FinOps',
    'Google Cloud Platform',
    'BigQuery',
    'Dataform',
    'Cloud Run',
    'Vertex AI',
    'Python',
    'FastAPI',
    'TypeScript',
    'PyTorch',
    'TensorFlow',
    'Biomedical Engineering',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bogotá',
    addressCountry: 'CO',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* JSON-LD Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        <div className="min-h-screen bg-background font-sans antialiased">
          {children}
        </div>
      </body>
    </html>
  );
}