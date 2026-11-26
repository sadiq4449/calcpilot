import Link from 'next/link';
import type { Calculator } from '@/data/calculators';

interface RelatedCalculatorsProps {
  calculators: Calculator[];
}

export default function RelatedCalculators({ calculators }: RelatedCalculatorsProps) {
  if (calculators.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="text-[18px] font-semibold text-[#232a34] mb-4">Related Calculators</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {calculators.map((calc) => (
          <Link
            key={calc.slug}
            href={`/calculators/${calc.slug}`}
            className="flex items-center gap-3 p-3.5 rounded-[9px] border border-[#edf0f3] bg-white hover:border-[#076a50]/40 hover:bg-[#e7eeea]/40 transition-all duration-150"
          >
            <div className="w-2 h-2 rounded-full bg-[#076a50] flex-shrink-0" />
            <span className="text-[13px] font-medium text-[#232a34] hover:text-[#076a50]">
              {calc.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
