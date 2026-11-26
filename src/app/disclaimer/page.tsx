import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'CalcPilot disclaimer — important information about calculator results and limitations.',
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-[#232a34] mb-2">Disclaimer</h1>
      <p className="text-sm text-[#64707e] mb-8">Last updated: November 26, 2026</p>

      <div className="prose prose-gray max-w-none space-y-6 text-[#455363] leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">General Disclaimer</h2>
          <p>
            The calculators and tools provided on CalcPilot are for general
            informational and educational purposes only. They are not intended to
            serve as professional, financial, legal, medical or other specialized
            advice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">Accuracy of Results</h2>
          <p>
            While we strive to provide accurate calculations based on standard
            mathematical formulas, we make no warranty or guarantee regarding the
            accuracy, reliability or completeness of any calculation results. Actual
            results may differ based on factors not accounted for by our calculators.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">Financial Calculators</h2>
          <p>
            Our financial calculators (mortgage, loan, interest and savings) provide
            estimates only. Actual rates, payments and returns depend on your specific
            circumstances, lender terms and market conditions. Always consult with a
            qualified financial advisor before making financial decisions.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">Education Calculators</h2>
          <p>
            GPA and grade calculators are based on common grading scales and may not
            match your specific institution&apos;s grading policy. Verify results with
            your school&apos;s registrar or academic advisor.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">No Guarantee of Outcomes</h2>
          <p>
            Use of our calculators does not guarantee any particular outcome. We do
            not guarantee Google AdSense approval, search engine rankings, or any
            other specific result from using this website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">External Links</h2>
          <p>
            This website may contain links to external websites. CalcPilot is not
            responsible for the content, accuracy or privacy practices of these
            external sites.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">Contact</h2>
          <p>
            If you have concerns about any calculator or content on this website,
            please visit our{' '}
            <a href="/contact" className="text-[#076a50] hover:underline">Contact page</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
