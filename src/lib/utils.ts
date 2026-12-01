import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(value: number, currency = 'USD'): string {
  if (!Number.isFinite(value)) return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '0';
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatPercent(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '0%';
  return `${formatNumber(value, decimals)}%`;
}

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://calcpilot-seven.vercel.app';

export const siteConfig = {
  name: 'CalcPilot',
  tagline: 'Smart Calculators. Simple Answers.',
  description:
    'Free online calculators for education, finance, everyday math, and unit conversions. Fast, accurate, and mobile-friendly.',
  url: rawSiteUrl.replace(/\/+$/, ''),
};
