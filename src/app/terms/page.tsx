import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms and Conditions',
  description: 'CalcPilot terms and conditions of use.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-[#232a34] mb-2">Terms and Conditions</h1>
      <p className="text-sm text-[#64707e] mb-8">Last updated: December 1, 2026</p>

      <div className="space-y-6 text-[#455363] leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">1. Acceptance of Terms</h2>
          <p>
            By accessing and using CalcPilot, you agree to be bound by these Terms
            and Conditions. If you do not agree with any part of these terms, please
            do not use our website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">2. Use of Calculators</h2>
          <p>
            Our calculators are provided for informational and educational purposes
            only. While we strive for mathematical accuracy, results should not be
            used as the sole basis for financial, legal, academic, or medical decisions.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">3. No Professional Advice</h2>
          <p>
            CalcPilot does not provide financial, legal, tax, or academic advising.
            Consult a qualified professional or institutional advisor for decisions
            specific to your situation.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">4. Accuracy &amp; Availability</h2>
          <p>
            We make reasonable efforts to ensure our calculators produce accurate
            results based on standard formulas. However, the site is provided
            &ldquo;as is&rdquo; without warranties of uninterrupted availability or
            fitness for a particular purpose.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">5. Limitation of Liability</h2>
          <p>
            CalcPilot and its creators shall not be liable for any direct, indirect,
            incidental, consequential, or special damages arising from your use of or
            inability to use our website or calculators.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">6. Intellectual Property</h2>
          <p>
            All original content, branding, and software on CalcPilot are the
            property of CalcPilot and protected by applicable intellectual property laws.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">7. Changes to Terms</h2>
          <p>
            We may update these Terms and Conditions from time to time. Changes take
            effect when posted on this page.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">8. Contact</h2>
          <p>
            For questions about these Terms and Conditions, please visit our{' '}
            <Link href="/contact" className="text-[#076a50] hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
