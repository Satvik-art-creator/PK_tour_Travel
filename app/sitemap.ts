import { MetadataRoute } from 'next'
export const dynamic = 'force-static';
import { siteConfig } from '@/data/site-config'
import { routes } from '@/data/routes'
import { cars } from '@/data/cars'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  // Static routes
  const staticRoutes = [
    { path: '', priority: 1 },
    { path: '/about', priority: 0.6 },
    { path: '/contact', priority: 0.6 },
    { path: '/privacy-policy', priority: 0.5 },
    { path: '/terms-and-conditions', priority: 0.5 },
    { path: '/cancellation-refund-policy', priority: 0.5 },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route.priority,
  }));

  // Dynamic taxi routes
  const taxiRoutes = routes.map((route) => ({
    url: `${baseUrl}/${route.slug}-taxi`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Dynamic parcel routes
  const parcelRoutes = routes.map((route) => ({
    url: `${baseUrl}/${route.slug}-parcel`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Dynamic car routes
  const carRoutes = cars.map((car) => ({
    url: `${baseUrl}/cars/${car.slug}-taxi`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...taxiRoutes, ...parcelRoutes, ...carRoutes];
}
