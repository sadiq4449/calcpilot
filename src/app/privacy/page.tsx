import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'CalcPilot privacy policy — learn how we handle your data and protect your privacy.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-[#232a34] mb-2">Privacy Policy</h1>
      <p className="text-sm text-[#64707e] mb-8">Last updated: November 26, 2026</p>

      <div className="prose prose-gray max-w-none space-y-6 text-[#455363] leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">1. Introduction</h2>
          <p>
            CalcPilot (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to
            protecting your privacy. This Privacy Policy explains how we collect,
            use and safeguard information when you visit our website.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">2. Information We Collect</h2>
          <p>
            <strong>Calculator Data:</strong> All calculations are performed entirely
            in your web browser. We do not collect, transmit or store any numbers,
            values or results you enter into our calculators.
          </p>
          <p>
            <strong>Analytics Data:</strong> We may use Google Analytics to collect
            anonymized usage data such as page views, browser type, device type and
            approximate geographic location. This helps us understand how visitors
            use our site and improve it.
          </p>
          <p>
            <strong>Cookies:</strong> Our site and third-party services (such as
            Google Analytics and Google AdSense) may use cookies and similar
            technologies. You can control cookie preferences through your browser
            settings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">3. How We Use Information</h2>
          <p>We use collected information to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Improve our website and calculators.</li>
            <li>Understand traffic patterns and user preferences.</li>
            <li>Display relevant advertisements through Google AdSense.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">4. Third-Party Services</h2>
          <p>
            We may use third-party services including Google Analytics and Google
            AdSense. These services have their own privacy policies governing
            how they collect and use data. We encourage you to review their policies.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">5. Data Security</h2>
          <p>
            We take reasonable measures to protect the information collected through
            our website. However, no method of transmission over the internet is
            100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">6. Children&apos;s Privacy</h2>
          <p>
            Our website is not directed at children under 13. We do not knowingly
            collect personal information from children.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">7. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be
            posted on this page with an updated revision date.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34]">8. Contact</h2>
          <p>
            If you have questions about this Privacy Policy, please visit our{' '}
            <a href="/contact" className="text-[#076a50] hover:underline">Contact page</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
