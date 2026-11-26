interface StepExplanationProps {
  steps: { label: string; value: string }[];
  title?: string;
}

export default function StepExplanation({
  steps,
  title = 'Step-by-Step Explanation',
}: StepExplanationProps) {
  if (steps.length === 0) return null;

  return (
    <div className="mt-6 bg-[#e7eeea]/60 border border-[#e8ebef] rounded-[10px] p-4">
      <h3 className="text-[14px] font-semibold text-[#232a34] mb-3">{title}</h3>
      <ol className="space-y-2">
        {steps.map((step, i) => (
          <li key={i} className="flex items-start gap-2.5 text-[13px] leading-[18px]">
            <span className="w-5 h-5 rounded-[6px] bg-[#076a50] text-white text-[11px] font-semibold flex items-center justify-center flex-shrink-0 mt-0.5">
              {i + 1}
            </span>
            <div>
              <span className="font-medium text-[#232a34]">{step.label}:</span>{' '}
              <span className="text-[#455363]">{step.value}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
