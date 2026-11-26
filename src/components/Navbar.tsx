'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Calculator } from 'lucide-react';
import { categories } from '@/data/calculators';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#edf0f3] shadow-[0_2px_8px_0_rgba(52,68,87,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-[#076a50] rounded-[8px] flex items-center justify-center group-hover:bg-[#055540] transition-colors duration-150">
              <Calculator className="w-4 h-4 text-white" />
            </div>
            <span className="text-[18px] font-semibold tracking-tight text-[#232a34]">
              Calc<span className="text-[#076a50]">Pilot</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/#${cat.slug}`}
                className="px-3 py-1.5 rounded-[8px] text-[13px] font-medium text-[#455363] hover:text-[#076a50] hover:bg-[#e7eeea] transition-colors duration-150"
              >
                {cat.name}
              </Link>
            ))}
            <Link
              href="/about"
              className="px-3 py-1.5 rounded-[8px] text-[13px] font-medium text-[#455363] hover:text-[#076a50] hover:bg-[#e7eeea] transition-colors duration-150"
            >
              About
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-[8px] text-[#455363] hover:text-[#232a34] hover:bg-[#e7eeea] transition-colors duration-150"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-[#edf0f3]">
          <div className="px-4 py-3 space-y-1">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/#${cat.slug}`}
                className="block px-3 py-2 rounded-[8px] text-[13px] font-medium text-[#455363] hover:text-[#076a50] hover:bg-[#e7eeea]"
                onClick={() => setIsOpen(false)}
              >
                {cat.name}
              </Link>
            ))}
            <Link
              href="/about"
              className="block px-3 py-2 rounded-[8px] text-[13px] font-medium text-[#455363] hover:text-[#076a50] hover:bg-[#e7eeea]"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
