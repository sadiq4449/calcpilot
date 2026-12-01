import type { Metadata } from 'next';
import { getCalculatorBySlug } from '@/data/calculators';
import { siteConfig } from '@/lib/utils';

export function buildCalculatorMetadata(slug: string): Metadata {
  const calc = getCalculatorBySlug(slug);
  if (!calc) {
    return {
      title: 'Calculator Not Found',
      description: siteConfig.description,
    };
  }

  const canonicalUrl = `${siteConfig.url}/calculators/${calc.slug}`;

  return {
    title: calc.metaTitle,
    description: calc.metaDescription,
    keywords: calc.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: `${calc.metaTitle} | ${siteConfig.name}`,
      description: calc.metaDescription,
      siteName: siteConfig.name,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${calc.metaTitle} | ${siteConfig.name}`,
      description: calc.metaDescription,
    },
  };
}

export function buildPageMetadata(options: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const normalizedPath = options.path === '/' ? '/' : options.path.replace(/\/+$/, '');
  const canonicalUrl =
    normalizedPath === '/' ? `${siteConfig.url}/` : `${siteConfig.url}${normalizedPath}`;

  return {
    title: options.title,
    description: options.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: `${options.title} | ${siteConfig.name}`,
      description: options.description,
      siteName: siteConfig.name,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${options.title} | ${siteConfig.name}`,
      description: options.description,
    },
  };
}
