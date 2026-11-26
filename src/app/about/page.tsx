import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about CalcPilot — a free online calculator platform providing smart, accurate calculators for education, finance, everyday math and unit conversions.',
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-[#232a34] mb-6">About CalcPilot</h1>

      <div className="prose prose-gray max-w-none">
        <p className="text-lg text-[#455363] leading-relaxed mb-6">
          CalcPilot is a free online calculator platform built to provide fast,
          accurate and easy-to-use calculators for students, professionals and
          anyone who needs quick math answers.
        </p>

        <h2 className="text-xl font-semibold text-[#232a34] mt-8 mb-3">Our Mission</h2>
        <p className="text-[#455363] leading-relaxed mb-6">
          We believe that everyone deserves access to reliable calculation tools
          without paywalls, sign-ups or confusing interfaces. Our mission is to
          make math simple and accessible for people worldwide.
        </p>

        <h2 className="text-xl font-semibold text-[#232a34] mt-8 mb-3">What We Offer</h2>
        <ul className="list-disc pl-6 space-y-2 text-[#455363] mb-6">
          <li><strong>Education Calculators</strong> — GPA calculators, grade calculators and percentage tools for students.</li>
          <li><strong>Finance Calculators</strong> — Mortgage, loan, compound interest and savings calculators for financial planning.</li>
          <li><strong>Everyday Calculators</strong> — Age calculators, tip calculators, discount tools and date calculators for daily use.</li>
          <li><strong>Unit Converters</strong> — Length, weight, temperature and speed converters for quick conversions.</li>
        </ul>

        <h2 className="text-xl font-semibold text-[#232a34] mt-8 mb-3">Our Principles</h2>
        <ul className="list-disc pl-6 space-y-2 text-[#455363] mb-6">
          <li><strong>Accuracy</strong> — Every calculator uses verified mathematical formulas and shows step-by-step explanations.</li>
          <li><strong>Privacy</strong> — All calculations happen in your browser. We do not store or transmit your data.</li>
          <li><strong>Speed</strong> — Our calculators deliver instant results with no server round-trips.</li>
          <li><strong>Accessibility</strong> — Designed to work on any device with keyboard navigation support.</li>
        </ul>

        <h2 className="text-xl font-semibold text-[#232a34] mt-8 mb-3">Contact</h2>
        <p className="text-[#455363] leading-relaxed">
          Have feedback, suggestions or found a bug? We would love to hear from
          you. Visit our <a href="/contact" className="text-[#076a50] hover:underline">Contact page</a> to
          get in touch.
        </p>
      </div>
    </div>
  );
}
