import type { Metadata } from 'next';
import { SITE_URL, SOCIAL_LINKS } from '@/utils/constants';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || SITE_URL;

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
    creator: 'Gabriel Santiago Murillo Barragán',
    publisher: 'Gabriel Santiago Murillo Barragán',
    openGraph: {
      type,
      locale: 'en_US',
      url: siteUrl,
      siteName: 'Gabriel Murillo — AI & Data Engineer',
      title,
      description,
      images: image
        ? [
            {
              url: `${siteUrl}${image}`,
              width: 512,
              height: 512,
              alt: title,
            },
          ]
        : [],
    },
    twitter: {
      card: 'summary',
      title,
      description,
      images: image ? [`${siteUrl}${image}`] : [],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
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
    jobTitle: 'AI & Data Engineer',
    description:
      'AI & Data Engineer specializing in Production Agentic Systems (Google ADK, MCP), GCP data platforms, and HealthTech ML.',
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
    name: 'Gabriel Murillo — AI & Data Engineer',
    description: 'AI & Data Engineer Portfolio (Production Agentic Systems · GCP · HealthTech)',
    url: siteUrl,
    author: {
      '@type': 'Person',
      name: 'Gabriel Santiago Murillo Barragán',
    },
    inLanguage: 'en-US',
  };
}
