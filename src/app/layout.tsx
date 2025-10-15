import React from 'react'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './global.css'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

const inter = Inter({ subsets: ['latin'] })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Gabriel Murillo | Data Scientist & ML Engineer',
    template: '%s | Gabriel Murillo'
  },
  description: 'Biomedical Engineer turned Data Scientist specializing in healthcare analytics, predictive modeling, and AI solutions. 6+ years of experience transforming healthcare data into actionable insights. Available for remote work globally.',
  keywords: [
    'Data Scientist',
    'Machine Learning Engineer',
    'Healthcare Analytics',
    'Python Developer',
    'AI Solutions',
    'Predictive Modeling',
    'Data Analysis',
    'Deep Learning',
    'Gabriel Murillo',
    'Biomedical Engineering',
    'Healthcare AI',
    'TensorFlow',
    'PyTorch',
    'SQL',
    'Data Engineering',
    'Business Intelligence',
    'Statistical Analysis',
    'Cloud Computing',
    'Remote Data Scientist',
    'LATAM Tech'
  ],
  authors: [{ name: 'Gabriel Santiago Murillo Barragán' }],
  creator: 'Gabriel Murillo',
  publisher: 'Gabriel Murillo',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Gabriel Murillo Portfolio',
    title: 'Gabriel Murillo | Data Scientist & ML Engineer',
    description: 'Biomedical Engineer turned Data Scientist specializing in healthcare analytics, predictive modeling, and AI solutions. 6+ years of experience.',
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Gabriel Murillo - Data Scientist Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gabriel Murillo | Data Scientist & ML Engineer',
    description: 'Biomedical Engineer turned Data Scientist specializing in healthcare analytics and AI solutions.',
    images: [`${siteUrl}/og-image.jpg`],
    creator: '@gabrielmurillo',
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
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'icon',
        type: 'image/svg+xml',
        url: '/favicon.svg',
      },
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
  jobTitle: 'Data Scientist & Machine Learning Engineer',
  description: 'Biomedical Engineer turned Data Scientist specializing in healthcare analytics, predictive modeling, and AI solutions.',
  url: siteUrl,
  image: `${siteUrl}/profile.jpg`,
  sameAs: [
    'https://github.com/GabrielSMurillo',
    'https://www.linkedin.com/in/gabriel-santiago-murillo01/',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Independent Data Scientist',
  },
  alumniOf: {
    '@type': 'Organization',
    name: 'Universidad de los Andes',
  },
  knowsAbout: [
    'Data Science',
    'Machine Learning',
    'Healthcare Analytics',
    'Python Programming',
    'Deep Learning',
    'Artificial Intelligence',
    'Statistical Analysis',
    'Data Engineering',
    'Biomedical Engineering',
    'Predictive Modeling',
    'Business Intelligence',
  ],
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'CO',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Theme script - must run before rendering to prevent flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const savedTheme = localStorage.getItem('theme');
                  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  const theme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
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
        <ThemeProvider>
          <div className="min-h-screen bg-background font-sans antialiased">
            {children}
          </div>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
