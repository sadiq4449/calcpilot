import type { Metadata } from 'next';
import { buildCalculatorMetadata } from '@/lib/seo';
import { getCalculatorBySlug, getRelatedCalculators } from '@/data/calculators';
import Breadcrumb from '@/components/Breadcrumb';
import RelatedCalculators from '@/components/RelatedCalculators';
import AdPlaceholder from '@/components/AdPlaceholder';
import CalculatorInfo from '@/components/CalculatorInfo';
import TemperatureConverterCalculator from '@/components/calculators/TemperatureConverterCalculator';

const calc = getCalculatorBySlug('temperature-converter')!;

export const metadata: Metadata = buildCalculatorMetadata('temperature-converter');

export default function TemperatureConverterCalculatorPage() {
  const related = getRelatedCalculators('temperature-converter');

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
      <TemperatureConverterCalculator />
      <CalculatorInfo slug="temperature-converter" />
      <AdPlaceholder className="my-8" />
      <RelatedCalculators calculators={related} />
    </div>
  );
}
