'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { searchCalculators } from '@/data/calculators';
import CalculatorCard from './CalculatorCard';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const results = query.trim() ? searchCalculators(query) : [];

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64707e]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search calculators... (e.g. GPA, mortgage, tip)"
          className="w-full pl-10 pr-10 py-3 rounded-[10px] border border-[#e8ebef] bg-white text-[#232a34] placeholder:text-[#7b8793] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent shadow-[0_2px_8px_0_rgba(52,68,87,0.04)] text-[14px] leading-[20px]"
          aria-label="Search calculators"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64707e] hover:text-[#232a34]"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {query.trim() && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#e8ebef] rounded-[10px] shadow-[0_2px_8px_0_rgba(52,68,87,0.08)] z-40 max-h-96 overflow-y-auto">
          {results.length > 0 ? (
            <div className="p-2.5 space-y-2">
              {results.map((calc) => (
                <CalculatorCard key={calc.slug} calculator={calc} />
              ))}
            </div>
          ) : (
            <div className="p-6 text-center text-[13px] text-[#64707e]">
              No calculators found for &ldquo;{query}&rdquo;
            </div>
          )}
        </div>
      )}
    </div>
  );
}
