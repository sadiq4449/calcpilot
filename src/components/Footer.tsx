import Link from 'next/link';
import Image from 'next/image';
import { categories, calculators } from '@/data/calculators';

export default function Footer() {
  return (
    <footer className="bg-[#f8fafb] border-t border-[#edf0f3] text-[#455363]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-3" aria-label="CalcPilot Home">
              <Image
                src="/images/calcpilot-logo.png"
                alt="CalcPilot — Smart Calculators. Simple Answers."
                width={170}
                height={46}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-[13px] text-[#64707e] leading-[20px]">
              Smart Calculators. Simple Answers. Free online calculators for
              education, finance, everyday math and unit conversions.
            </p>
          </div>

          {/* Category columns */}
          {categories.map((cat) => (
            <div key={cat.slug}>
              <h3 className="text-[12px] font-semibold text-[#232a34] uppercase tracking-wider mb-3">
                {cat.name}
              </h3>
              <ul className="space-y-1.5">
                {calculators
                  .filter((c) => c.categorySlug === cat.slug)
                  .map((calc) => (
                    <li key={calc.slug}>
                      <Link
                        href={`/calculators/${calc.slug}`}
                        className="text-[13px] text-[#455363] hover:text-[#076a50] transition-colors duration-150"
                      >
                        {calc.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-[#e8ebef] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[12px] text-[#64707e]">
            © 2026 CalcPilot. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6 text-[12px]">
            <Link href="/about" className="text-[#64707e] hover:text-[#076a50] transition-colors duration-150">
              About
            </Link>
            <Link href="/privacy" className="text-[#64707e] hover:text-[#076a50] transition-colors duration-150">
              Privacy &amp; Cookies
            </Link>
            <Link href="/terms" className="text-[#64707e] hover:text-[#076a50] transition-colors duration-150">
              Terms
            </Link>
            <Link href="/disclaimer" className="text-[#64707e] hover:text-[#076a50] transition-colors duration-150">
              Disclaimer
            </Link>
            <Link href="/contact" className="text-[#64707e] hover:text-[#076a50] transition-colors duration-150">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
