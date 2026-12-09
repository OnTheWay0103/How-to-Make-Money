import { SITE_CONFIG } from './seo-config';

function absUrl(path: string): string {
  return `${SITE_CONFIG.url.replace(/\/+$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
}

export function websiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
  };
}

export function videoGameSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: 'Gunfire Reborn',
    description:
      'A level-based adventure game featuring FPS, roguelite and RPG systems. This is an unofficial fan build guide for the Lunar Melody DLC and Act V.',
    url: 'https://store.steampowered.com/app/1217060/',
    applicationCategory: 'Game',
    operatingSystem: 'Windows',
    genre: ['Action', 'Adventure', 'Indie', 'RPG'],
    author: { '@type': 'Organization', name: 'Gunfire Reborn Studio' },
    publisher: { '@type': 'Organization', name: 'Duoyi Games' },
    datePublished: '2021-11-17',
    platform: ['Steam', 'PC'],
  };
}

export function faqPageSchema(
  questions: { question: string; answer: string }[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.answer },
    })),
  };
}

export function articleSchema(
  title: string,
  description: string,
  path: string,
  dateModified = '2026-12-09',
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: absUrl(path),
    datePublished: '2026-12-09',
    dateModified,
    author: { '@type': 'Organization', name: SITE_CONFIG.name, url: SITE_CONFIG.url },
    publisher: { '@type': 'Organization', name: SITE_CONFIG.name, url: SITE_CONFIG.url },
    mainEntityOfPage: { '@type': 'WebPage', '@id': absUrl(path) },
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absUrl(item.path),
    })),
  };
}
