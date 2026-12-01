import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Zap, Shield, Globe, Calculator } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import CalculatorCard from '@/components/CalculatorCard';
import AdPlaceholder from '@/components/AdPlaceholder';
import { calculators, categories, getFeaturedCalculators, getCalculatorsByCategory } from '@/data/calculators';
import { siteConfig } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'CalcPilot — Smart Calculators. Simple Answers.',
  description:
    'Free online calculators for GPA, final grades, mortgages, loans, compound interest, dates, percentages, tips, and unit conversions.',
  alternates: {
    canonical: `${siteConfig.url}/`,
  },
};

export default function HomePage() {
  const featured = getFeaturedCalculators();

  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-white border-b border-[#edf0f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-1.5 bg-[#e7eeea] text-[#076a50] rounded-[8px] px-3 py-1 mb-4 text-[12px] font-medium">
              20 Free Online Calculators
            </div>
            <h1 className="text-[32px] leading-[40px] font-bold tracking-tight text-[#232a34] mb-3">
              Smart Calculators. Simple Answers.
            </h1>
            <p className="text-[16px] leading-[24px] text-[#455363] max-w-2xl mx-auto mb-8">
              Fast, accurate, and mobile-friendly calculators for education, finance,
              everyday math, and unit conversions.
            </p>
            <SearchBar />
          </div>
        </div>
      </section>

      {/* ── Trust bar ── */}
      <section className="border-b border-[#edf0f3] bg-[#f8fafb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: Zap, label: 'Instant Results', sub: 'Client-side speed' },
              { icon: Shield, label: '100% Free', sub: 'No sign-up needed' },
              { icon: Globe, label: 'Responsive', sub: 'Desktop & mobile' },
              { icon: Calculator, label: `${calculators.length} Calculators`, sub: 'Verified formulas' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-center gap-2.5 py-1">
                <div className="w-8 h-8 rounded-[8px] bg-[#e7eeea] text-[#076a50] flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-[13px] font-semibold text-[#232a34]">{item.label}</div>
                  <div className="text-[12px] text-[#64707e]">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Popular calculators ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <h2 className="text-[18px] font-semibold text-[#232a34]">Popular Calculators</h2>
          <p className="mt-1 text-[13px] text-[#64707e]">Most frequently used tools across education, finance, and everyday math.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((calc) => (
            <CalculatorCard key={calc.slug} calculator={calc} />
          ))}
        </div>
      </section>

      <AdPlaceholder className="max-w-4xl mx-auto px-4 mb-6" />

      {/* ── Categories ── */}
      {categories.map((cat) => {
        const catCalcs = getCalculatorsByCategory(cat.slug);
        return (
          <section
            key={cat.slug}
            id={cat.slug}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-[#edf0f3]"
          >
            <div className="mb-5">
              <h2 className="text-[18px] font-semibold text-[#232a34]">{cat.name} Calculators</h2>
              <p className="mt-1 text-[13px] text-[#64707e]">{cat.description}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {catCalcs.map((calc) => (
                <CalculatorCard key={calc.slug} calculator={calc} />
              ))}
            </div>
          </section>
        );
      })}

      <AdPlaceholder className="max-w-4xl mx-auto px-4 my-6" />

      {/* ── Educational content ── */}
      <section className="bg-[#f8fafb] border-y border-[#edf0f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-[18px] font-semibold text-[#232a34] mb-6">
            Why Use CalcPilot?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-[10px] p-5 border border-[#edf0f3] shadow-[0_2px_8px_0_rgba(52,68,87,0.04)]">
              <h3 className="text-[14px] font-semibold text-[#232a34] mb-1.5">Accurate &amp; Verified</h3>
              <p className="text-[13px] leading-[20px] text-[#455363]">
                Every calculator uses standard mathematical formulas and displays
                step-by-step explanations so you can verify each result.
              </p>
            </div>
            <div className="bg-white rounded-[10px] p-5 border border-[#edf0f3] shadow-[0_2px_8px_0_rgba(52,68,87,0.04)]">
              <h3 className="text-[14px] font-semibold text-[#232a34] mb-1.5">Fast &amp; Responsive</h3>
              <p className="text-[13px] leading-[20px] text-[#455363]">
                All calculations run locally in your browser with instant updates
                across desktop, tablet, and mobile viewports.
              </p>
            </div>
            <div className="bg-white rounded-[10px] p-5 border border-[#edf0f3] shadow-[0_2px_8px_0_rgba(52,68,87,0.04)]">
              <h3 className="text-[14px] font-semibold text-[#232a34] mb-1.5">Private by Default</h3>
              <p className="text-[13px] leading-[20px] text-[#455363]">
                No sign-up required and no calculation inputs are stored on our
                servers. Your numbers stay in your browser.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-[18px] font-semibold text-[#232a34] mb-5">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {[
            {
              q: 'Are the calculators really free?',
              a: 'Yes. Every calculator on CalcPilot is 100% free to use with no sign-up, no trial period, and no hidden fees.',
            },
            {
              q: 'How accurate are the calculations?',
              a: 'Our calculators use standard, unit-tested mathematical formulas and show step-by-step explanations.',
            },
            {
              q: 'Do you store my data?',
              a: 'No. All calculations are performed in your browser. We do not store or share any numbers you enter.',
            },
            {
              q: 'Can I use CalcPilot on my phone?',
              a: 'Yes. CalcPilot is responsive and keyboard-accessible across smartphones, tablets, and desktops.',
            },
          ].map((faq, i) => (
            <details
              key={i}
              className="group border border-[#edf0f3] rounded-[9px] overflow-hidden bg-white"
            >
              <summary className="flex items-center justify-between p-4 cursor-pointer bg-[#f8fafb] hover:bg-[#e7eeea]/50 transition-colors duration-150 font-medium text-[#232a34] text-[13px]">
                {faq.q}
                <span className="ml-2 text-[#64707e] group-open:rotate-180 transition-transform duration-150">
                  ▾
                </span>
              </summary>
              <div className="p-4 text-[13px] text-[#455363] leading-[20px] bg-white border-t border-[#edf0f3]">
                {faq.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="bg-[#e7eeea] border-t border-[#e8ebef]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center">
          <h2 className="text-[18px] font-semibold text-[#232a34] mb-2">
            Ready to Calculate?
          </h2>
          <p className="text-[14px] text-[#455363] mb-5 max-w-xl mx-auto">
            Browse our full collection of free calculators and get instant, accurate results.
          </p>
          <Link
            href="/#education"
            className="inline-flex items-center gap-2 bg-[#076a50] text-white font-medium text-[14px] px-5 py-2.5 rounded-[8px] hover:bg-[#055540] transition-colors duration-150 shadow-[0_2px_4px_0_rgba(0,82,54,0.08)]"
          >
            Browse All Calculators
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
