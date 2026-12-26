import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/utils/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '',
    '/projects/clinical-trial-evidence-agent',
    '/projects/agent-release-check',
    '/fit',
    '/sprint',
    '/resume',
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
