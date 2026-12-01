import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Us',
  description:
    'Learn about CalcPilot — a free online calculator platform providing accurate calculators for education, finance, everyday math, and unit conversions.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-[#232a34] mb-6">About CalcPilot</h1>

      <div className="space-y-6 text-[#455363] leading-relaxed">
        <p className="text-[16px]">
          CalcPilot is a free online calculator platform built to provide fast,
          accurate, and easy-to-use calculators for students, professionals, and
          anyone who needs reliable everyday math answers.
        </p>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">Our Mission</h2>
          <p>
            Everyone deserves access to clear, dependable calculation tools without
            paywalls, account sign-ups, or cluttered interfaces. Each tool includes
            plain-English formula explanations, worked examples, and documented
            assumptions so you can understand the math behind every result.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">What We Offer</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Education Calculators</strong> — Unweighted GPA, weighted GPA,
              college cumulative GPA, final grade, exam score, and percentage tools.
            </li>
            <li>
              <strong>Finance Calculators</strong> — Mortgage, loan payment, compound
              interest, and savings calculators.
            </li>
            <li>
              <strong>Everyday Calculators</strong> — Age, date difference, percentage
              change, discount, tip, and time calculators.
            </li>
            <li>
              <strong>Unit Converters</strong> — Length, weight, temperature, and speed
              converters using standard international conversion factors.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">Our Principles</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Accuracy</strong> — Formulas are verified with automated unit
              tests and paired with clear limitations.
            </li>
            <li>
              <strong>Privacy</strong> — Calculations run locally in your browser. We
              do not store or transmit your calculator inputs.
            </li>
            <li>
              <strong>Accessibility</strong> — Built with semantic HTML, keyboard
              navigation, and clear contrast.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">Contact</h2>
          <p>
            Have feedback, suggestions, or found a bug? Visit our{' '}
            <Link href="/contact" className="text-[#076a50] hover:underline">
              Contact page
            </Link>{' '}
            to get in touch.
          </p>
        </section>
      </div>
    </div>
  );
}
