import type { MetadataRoute } from 'next';
import { SERVICES_DATA } from '@/lib/data/services';
import { JOBS_DATA } from '@/lib/data/jobs';
import { BLOG_POSTS } from '@/lib/data/posts';

const BASE_URL = 'https://cloudstack.dev';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/work',
    '/process',
    '/careers',
    '/blog',
    '/contact',
    '/privacy-policy',
    '/terms',
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = SERVICES_DATA.map((service) => ({
    url: `${BASE_URL}/services/${service.slug}`,
    lastModified: new Date(),
  }));

  const jobRoutes = JOBS_DATA.map((job) => ({
    url: `${BASE_URL}/careers/${job.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...serviceRoutes, ...jobRoutes, ...blogRoutes];
}
