import Link from 'next/link';
import {
  GraduationCap,
  DollarSign,
  Calculator as CalculatorIcon,
  ArrowLeftRight,
  Target,
  FileCheck,
  Percent,
  Home,
  Banknote,
  TrendingUp,
  PiggyBank,
  Cake,
  CalendarDays,
  Tag,
  HandCoins,
  Clock,
  Ruler,
  Weight,
  Thermometer,
  Gauge,
} from 'lucide-react';
import type { Calculator } from '@/data/calculators';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  DollarSign,
  Calculator: CalculatorIcon,
  ArrowLeftRight,
  Target,
  FileCheck,
  Percent,
  Home,
  Banknote,
  TrendingUp,
  PiggyBank,
  Cake,
  CalendarDays,
  Tag,
  HandCoins,
  Clock,
  Ruler,
  Weight,
  Thermometer,
  Gauge,
};

interface CalculatorCardProps {
  calculator: Calculator;
}

export default function CalculatorCard({ calculator }: CalculatorCardProps) {
  const IconComponent = iconMap[calculator.icon] || CalculatorIcon;

  return (
    <Link
      href={`/calculators/${calculator.slug}`}
      className="group block bg-white rounded-[10px] border border-[#edf0f3] p-4 shadow-[0_2px_8px_0_rgba(52,68,87,0.04)] hover:border-[#076a50]/40 hover:shadow-[0_2px_4px_0_rgba(0,82,54,0.08)] transition-all duration-150"
    >
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-[8px] bg-[#e7eeea] text-[#076a50] flex items-center justify-center flex-shrink-0 group-hover:bg-[#076a50] group-hover:text-white transition-colors duration-150">
          <IconComponent className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h3 className="text-[14px] leading-[20px] font-semibold text-[#232a34] group-hover:text-[#076a50] transition-colors duration-150">
            {calculator.name}
          </h3>
          <p className="mt-1 text-[13px] leading-[18px] text-[#64707e] line-clamp-2">
            {calculator.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
