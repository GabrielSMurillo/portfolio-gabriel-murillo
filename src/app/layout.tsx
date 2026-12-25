import React from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Assistant } from '@/components/Assistant';
import { MotionProvider } from '@/components/Reveal';
import './global.css';
import { SITE_URL, SOCIAL_LINKS } from '@/utils/constants';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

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
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gabriel Murillo | AI & Data Engineer',
    description:
      'Production Agentic Systems (Google ADK, MCP), GCP Data Engineering, and HealthTech ML.',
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
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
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
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Universidad de los Andes' },
    { '@type': 'CollegeOrUniversity', name: 'Universidad Nacional de Colombia' },
  ],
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

// Runs before first paint, so the saved or system theme never flashes.
const themeScript = `(()=>{let t;try{t=localStorage.getItem('theme')}catch{}
document.documentElement.classList.toggle('dark',t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches)})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <noscript>
          <style>{'[style*="opacity:0"]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
      </head>
      <body className="min-h-screen font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-slate-950"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
        <Assistant />
      </body>
    </html>
  );
}
