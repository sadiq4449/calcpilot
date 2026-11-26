import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(value: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number, decimals = 2): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatPercent(value: number, decimals = 2): string {
  return `${formatNumber(value, decimals)}%`;
}

export const siteConfig = {
  name: 'CalcPilot',
  tagline: 'Smart Calculators. Simple Answers.',
  description:
    'Free online calculators for education, finance, everyday math and unit conversions. Fast, accurate and mobile-friendly.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://calcpilot.com',
};
