import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'CalcPilot terms and conditions of use.',
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-[#232a34] mb-2">Terms and Conditions</h1>
      <p className="text-sm text-[#64707e] mb-8">Last updated: November 26, 2026</p>

      <div className="prose prose-gray max-w-none space-y-6 text-[#455363] leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">1. Acceptance of Terms</h2>
          <p>
            By accessing and using CalcPilot, you agree to be bound by these Terms
            and Conditions. If you do not agree with any part of these terms, you
            should not use our website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">2. Use of Calculators</h2>
          <p>
            Our calculators are provided for informational and educational purposes
            only. While we strive for accuracy, results should not be used as the
            sole basis for financial, legal, medical or other professional decisions.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">3. No Professional Advice</h2>
          <p>
            CalcPilot does not provide financial, legal, tax or professional advice.
            The calculators and content on this site are for general informational
            purposes. Consult a qualified professional for specific advice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">4. Accuracy</h2>
          <p>
            We make reasonable efforts to ensure our calculators produce accurate
            results based on standard mathematical formulas. However, we do not
            guarantee the accuracy, completeness or reliability of any calculation
            results.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">5. Limitation of Liability</h2>
          <p>
            CalcPilot and its creators shall not be liable for any direct, indirect,
            incidental, consequential or special damages arising from your use of or
            inability to use our website or calculators.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">6. Intellectual Property</h2>
          <p>
            All content on CalcPilot, including text, graphics, logos and software, is
            the property of CalcPilot and is protected by applicable intellectual
            property laws.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">7. Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites. We are not
            responsible for the content or practices of any linked websites.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">8. Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms and Conditions at any time.
            Changes take effect immediately upon posting. Your continued use of the
            website constitutes acceptance of updated terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">9. Contact</h2>
          <p>
            For questions about these Terms and Conditions, please visit our{' '}
            <a href="/contact" className="text-[#076a50] hover:underline">Contact page</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
