import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the CalcPilot team. Send us feedback, report bugs, or suggest new calculators.',
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-[#232a34] mb-6">Contact Us</h1>

      <p className="text-lg text-[#455363] leading-relaxed mb-8">
        We appreciate your feedback and are here to help. Whether you have a
        question, found a bug, or want to suggest a new calculator, please
        reach out using the form below.
      </p>

      <div className="bg-[#f8fafb] border border-[#edf0f3] rounded-xl p-6">
        <p className="text-sm text-[#64707e] mb-6">
          Contact form integration will be configured by the site owner. In the
          meantime, you can reach us at the email address provided in the site
          configuration.
        </p>

        <div className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[#232a34] mb-1">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#232a34] mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-[#232a34] mb-1">
              Subject
            </label>
            <select
              id="subject"
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
            >
              <option value="">Select a subject</option>
              <option value="feedback">General Feedback</option>
              <option value="bug">Report a Bug</option>
              <option value="suggestion">Suggest a Calculator</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-[#232a34] mb-1">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              placeholder="Your message..."
            />
          </div>

          <button
            type="button"
            className="w-full py-3 bg-[#076a50] text-white font-semibold rounded-lg hover:bg-[#055540] transition-colors"
          >
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
}
