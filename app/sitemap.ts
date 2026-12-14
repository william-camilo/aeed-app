import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/planos'].map(path => ({ url: new URL(path, 'https://assistenteaeed.com.br').href }));
}
