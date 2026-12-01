import type { Metadata } from 'next';
import { buildCalculatorMetadata } from '@/lib/seo';
import { getCalculatorBySlug, getRelatedCalculators } from '@/data/calculators';
import Breadcrumb from '@/components/Breadcrumb';
import RelatedCalculators from '@/components/RelatedCalculators';
import AdPlaceholder from '@/components/AdPlaceholder';
import CalculatorInfo from '@/components/CalculatorInfo';
import CompoundInterestCalculator from '@/components/calculators/CompoundInterestCalculator';

const calc = getCalculatorBySlug('compound-interest-calculator')!;

export const metadata: Metadata = buildCalculatorMetadata('compound-interest-calculator');

export default function CompoundInterestCalculatorPage() {
  const related = getRelatedCalculators('compound-interest-calculator');
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: calc.category, href: `/#${calc.categorySlug}` },
          { label: calc.name },
        ]}
      />
      <h1 className="text-3xl font-bold text-[#232a34] mb-2">{calc.name}</h1>
      <p className="text-[#455363] mb-8">{calc.description}</p>
      <AdPlaceholder className="mb-6" />
      <CompoundInterestCalculator />
      <CalculatorInfo slug="compound-interest-calculator" />
      <AdPlaceholder className="my-8" />
      <RelatedCalculators calculators={related} />
    </div>
  );
}
