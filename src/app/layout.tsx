import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://calcpilot.com'),
  title: {
    default: 'CalcPilot — Smart Calculators. Simple Answers.',
    template: '%s | CalcPilot',
  },
  description:
    'Free online calculators for education, finance, everyday math and unit conversions. Fast, accurate and mobile-friendly.',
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
    siteName: 'CalcPilot',
    title: 'CalcPilot — Smart Calculators. Simple Answers.',
    description:
      'Free online calculators for education, finance, everyday math and unit conversions.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CalcPilot — Smart Calculators. Simple Answers.',
    description:
      'Free online calculators for education, finance, everyday math and unit conversions.',
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || '',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en">
      <head>
        {gaId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`,
              }}
            />
          </>
        )}
        {adsenseId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-screen bg-white text-[#232a34] text-[14px] leading-[20px] antialiased flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
