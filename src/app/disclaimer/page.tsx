import type { Metadata } from 'next';
import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Disclaimer',
  description:
    'CalcPilot disclaimer — important information about calculator estimates, assumptions, and limitations.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-[#232a34] mb-2">Disclaimer</h1>
      <p className="text-sm text-[#64707e] mb-8">Last updated: December 1, 2026</p>

      <div className="space-y-6 text-[#455363] leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">General Disclaimer</h2>
          <p>
            The calculators and educational explanations on CalcPilot are provided
            for general informational and educational purposes only. They are not
            intended to replace professional financial, legal, tax, or academic advice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">Accuracy of Estimates</h2>
          <p>
            While we verify our formulas with unit tests and document key assumptions
            on each calculator page, real-world outcomes may differ due to rounding,
            institution-specific policies, lender fees, taxes, or market changes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">Financial Calculators</h2>
          <p>
            Our mortgage, loan, compound interest, and savings calculators provide
            mathematical estimates only. They do not account for every lender fee,
            PMI requirement, tax rule, or investment risk. Consult a qualified
            financial professional before making major financial commitments.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">Education Calculators</h2>
          <p>
            GPA and grade calculators use common 4.0 and weighted grading scales that
            may differ from your school or university&apos;s official grading policy.
            Always confirm official academic standing with your registrar or advisor.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">External Links</h2>
          <p>
            This website may contain links to third-party websites. CalcPilot is not
            responsible for the content, accuracy, or privacy practices of external sites.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">Contact</h2>
          <p>
            If you spot an error or have concerns about any calculator on this site,
            please reach out via our{' '}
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
