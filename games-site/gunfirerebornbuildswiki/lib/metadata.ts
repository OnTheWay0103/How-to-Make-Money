import type { Metadata } from 'next';
import { SITE_CONFIG } from './seo-config';

export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'Gunfire Reborn Builds 2026: Lunar Melody & Act V',
    template: `%s · ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    'Gunfire Reborn builds 2026',
    'Gunfire Reborn build planner',
    'Gunfire Reborn Lunar Melody',
    'Gunfire Reborn Act V',
    'Gunfire Reborn tier list',
    'Gunfire Reborn best builds',
    'Gunfire Reborn beginner guide',
    'Gunfire Reborn Lang Yao build',
    'Gunfire Reborn Loong build',
    'Gunfire Reborn Reincarnation',
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: SITE_CONFIG.locale,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    images: [{ url: SITE_CONFIG.ogImage, width: 512, height: 512 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.ogImage],
  },
};

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  keywords: string[] = [],
): Metadata {
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: `${SITE_CONFIG.url}${path}` },
    openGraph: {
      type: 'article',
      locale: SITE_CONFIG.locale,
      url: `${SITE_CONFIG.url}${path}`,
      siteName: SITE_CONFIG.name,
      title,
      description,
      images: [{ url: SITE_CONFIG.ogImage, width: 512, height: 512 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [SITE_CONFIG.ogImage],
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}
