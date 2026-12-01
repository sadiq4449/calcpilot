import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AnalyticsAndConsent from '@/components/AnalyticsAndConsent';
import { siteConfig } from '@/lib/utils';

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'CalcPilot — Smart Calculators. Simple Answers.',
    template: '%s | CalcPilot',
  },
  description: siteConfig.description,
  keywords: [
    'calculator',
    'online calculator',
    'GPA calculator',
    'mortgage calculator',
    'percentage calculator',
    'unit converter',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `${siteConfig.url}/`,
    siteName: 'CalcPilot',
    title: 'CalcPilot — Smart Calculators. Simple Answers.',
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CalcPilot — Smart Calculators. Simple Answers.',
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(gscVerification ? { verification: { google: gscVerification } } : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#232a34] text-[14px] leading-[20px] antialiased flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-[8px] focus:bg-[#076a50] focus:text-white focus:font-medium"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <AnalyticsAndConsent />
      </body>
    </html>
  );
}
