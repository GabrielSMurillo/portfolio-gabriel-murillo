import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gabrielmurillo.dev';

/**
 * Generate metadata for pages with SEO optimization
 */
export function generateMetadata({
  title,
  description,
  image,
  noIndex = false,
  keywords,
  type = 'website',
}: {
  title: string;
  description: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
  type?: 'website' | 'article' | 'profile';
}): Metadata {
  const metadata: Metadata = {
    title,
    description,
    keywords: keywords?.join(', '),
    authors: [{ name: 'Gabriel Santiago Murillo Barragán' }],
    creator: 'Gabriel Murillo',
    publisher: 'Gabriel Murillo',
    openGraph: {
      type,
      locale: 'en_US',
      url: siteUrl,
      siteName: 'Gabriel Murillo Portfolio',
      title,
      description,
      images: image ? [
        {
          url: `${siteUrl}${image}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [`${siteUrl}${image}`] : [],
      creator: '@gabrielmurillo',
    },
    robots: noIndex ? {
      index: false,
      follow: false,
    } : {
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
  };

  return metadata;
}

/**
 * Generate JSON-LD structured data for rich search results
 */
export function generatePersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Gabriel Santiago Murillo Barragán',
    jobTitle: 'Data Scientist & Machine Learning Engineer',
    description: 'Biomedical Engineer turned Data Scientist specializing in healthcare analytics, predictive modeling, and AI solutions.',
    url: siteUrl,
    image: `${siteUrl}/profile.jpg`,
    sameAs: [
      'https://github.com/gabrielmurillo',
      'https://linkedin.com/in/gabrielmurillo',
      'https://twitter.com/gabrielmurillo',
    ],
    worksFor: {
      '@type': 'Organization',
      name: 'Independent Data Scientist',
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
    ],
  };
}

/**
 * Generate breadcrumb structured data
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.url}`,
    })),
  };
}

/**
 * Generate WebSite structured data
 */
export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Gabriel Murillo Portfolio',
    description: 'Data Scientist & ML Engineer Portfolio',
    url: siteUrl,
    author: {
      '@type': 'Person',
      name: 'Gabriel Santiago Murillo Barragán',
    },
    inLanguage: 'en-US',
  };
}
