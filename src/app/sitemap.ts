import type { MetadataRoute } from 'next';
import { flagship, site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', flagship.caseStudy, '/resume'].map((path) => ({ url: `${site.url}${path}` }));
}
