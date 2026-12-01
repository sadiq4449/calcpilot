import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with the CalcPilot team. Send feedback, report a calculation bug, or suggest a new calculator.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-[#232a34] mb-4">Contact Us</h1>

      <p className="text-[16px] text-[#455363] leading-relaxed mb-8">
        Have a question, found a calculation issue, or want to suggest a new
        calculator? Use the form below to send us a message.
      </p>

      <div className="bg-[#f8fafb] border border-[#edf0f3] rounded-[10px] p-6">
        <ContactForm />
      </div>
    </div>
  );
}
