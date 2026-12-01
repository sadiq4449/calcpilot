import { calculatorGuides } from '@/data/calculatorGuides';

interface CalculatorInfoProps {
  slug: string;
}

export default function CalculatorInfo({ slug }: CalculatorInfoProps) {
  const guide = calculatorGuides[slug];
  if (!guide) return null;

  return (
    <section
      aria-label="Formula, worked example, and assumptions"
      className="mt-8 space-y-6"
    >
      {/* Formula in Plain English */}
      <div className="bg-white rounded-[10px] border border-[#edf0f3] p-6 shadow-[0_2px_8px_0_rgba(52,68,87,0.04)]">
        <h2 className="text-[18px] font-semibold text-[#232a34] mb-2">
          {guide.formulaTitle}
        </h2>
        <div className="bg-[#f8fafb] border border-[#e8ebef] rounded-[8px] px-4 py-2.5 mb-3 font-mono text-[13px] text-[#076a50] overflow-x-auto">
          {guide.formulaExpression}
        </div>
        <p className="text-[14px] leading-[22px] text-[#455363]">
          {guide.formulaPlainEnglish}
        </p>
      </div>

      {/* Worked Example & Limitations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-[10px] border border-[#edf0f3] p-5 shadow-[0_2px_8px_0_rgba(52,68,87,0.04)]">
          <h3 className="text-[15px] font-semibold text-[#232a34] mb-3">
            {guide.workedExampleTitle}
          </h3>
          <ol className="space-y-2 text-[13px] leading-[20px] text-[#455363]">
            {guide.workedExampleSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-[6px] bg-[#e7eeea] text-[#076a50] text-[11px] font-semibold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-white rounded-[10px] border border-[#edf0f3] p-5 shadow-[0_2px_8px_0_rgba(52,68,87,0.04)]">
          <h3 className="text-[15px] font-semibold text-[#232a34] mb-3">
            Limitations &amp; Assumptions
          </h3>
          <ul className="space-y-2 text-[13px] leading-[20px] text-[#455363] list-disc pl-4">
            {guide.limitations.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
