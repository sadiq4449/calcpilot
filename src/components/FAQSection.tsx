'use client';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs: FAQItem[];
}

export default function FAQSection({ faqs }: FAQSectionProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="mt-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h2 className="text-[18px] font-semibold text-[#232a34] mb-4">Frequently Asked Questions</h2>
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <details
            key={i}
            className="group border border-[#edf0f3] rounded-[9px] overflow-hidden bg-white"
          >
            <summary className="flex items-center justify-between p-4 cursor-pointer bg-[#f8fafb] hover:bg-[#e7eeea]/50 transition-colors duration-150 font-medium text-[#232a34] text-[13px]">
              {faq.question}
              <span className="ml-2 text-[#64707e] group-open:rotate-180 transition-transform duration-150">
                ▾
              </span>
            </summary>
            <div className="p-4 text-[13px] text-[#455363] leading-[20px] bg-white border-t border-[#edf0f3]">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
