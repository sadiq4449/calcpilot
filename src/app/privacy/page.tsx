import type { Metadata } from 'next';
import Link from 'next/link';
import PrivacyConsentControls from '@/components/PrivacyConsentControls';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'CalcPilot Privacy Policy — learn how calculator inputs, contact submissions, and optional analytics or advertising cookies are handled.',
  path: '/privacy',
});

export default function PrivacyPage() {
  const gaEnabled = Boolean(process.env.NEXT_PUBLIC_GA_ID?.trim());
  const adsenseEnabled = Boolean(process.env.NEXT_PUBLIC_ADSENSE_ID?.trim());

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-[#232a34] mb-2">Privacy Policy</h1>
      <p className="text-sm text-[#64707e] mb-8">Last updated: December 1, 2026</p>

      <div className="space-y-6 text-[#455363] leading-relaxed">
        <PrivacyConsentControls />

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">1. Introduction</h2>
          <p>
            CalcPilot (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to
            protecting your privacy. This Privacy Policy explains what information is
            processed when you visit CalcPilot and how your privacy choices work.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">2. Information &amp; Data Handling</h2>
          <p className="mb-3">
            <strong>Calculator Inputs:</strong> All calculations run locally in your
            web browser. CalcPilot does not transmit, log, or store any numbers,
            dates, grades, or financial figures you enter into our calculators.
          </p>
          <p className="mb-3">
            <strong>Contact Form Submissions:</strong> If you submit a message on our{' '}
            <Link href="/contact" className="text-[#076a50] hover:underline">
              Contact page
            </Link>
            , your name, email address, subject, and message are validated and
            forwarded to the site owner&apos;s configured email or webhook provider solely
            to respond to your inquiry.
          </p>
          <p>
            <strong>Analytics &amp; Advertising:</strong>{' '}
            {gaEnabled || adsenseEnabled ? (
              <>
                This deployment has optional third-party integrations configured (
                {gaEnabled ? 'Google Analytics 4' : ''}
                {gaEnabled && adsenseEnabled ? ' and ' : ''}
                {adsenseEnabled ? 'Google AdSense' : ''}). These scripts are only
                loaded after you grant consent using the cookie banner or the controls
                above.
              </>
            ) : (
              <>
                Google Analytics and Google AdSense are currently <strong>not active</strong>{' '}
                on this deployment. If enabled in the future, they will only load after
                you grant consent.
              </>
            )}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">3. Cookies &amp; Local Storage</h2>
          <p>
            When optional analytics or advertising is enabled and accepted, we store
            your consent preference in browser <code>localStorage</code> under{' '}
            <code>calcpilot_cookie_consent</code>, and third-party services (such as
            Google Analytics or Google AdSense) may set cookies according to their
            respective privacy policies. You can decline or change your preference at
            any time using the controls on this page or your browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">4. Third-Party Services</h2>
          <p>
            If enabled and consented to, Google Analytics and Google AdSense operate
            under Google&apos;s Privacy Policy and Terms. We do not sell your personal
            information to third parties.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">5. Children&apos;s Privacy</h2>
          <p>
            CalcPilot is a general-audience utility site and does not knowingly collect
            personal information from children under 13.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">6. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy as features or integrations change.
            Updates will be posted on this page with a revised &ldquo;Last updated&rdquo; date.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-[#232a34] mb-2">7. Contact</h2>
          <p>
            If you have questions about this Privacy Policy, please reach out via our{' '}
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
