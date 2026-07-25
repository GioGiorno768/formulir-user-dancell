import React from 'react';
import type { BudgetOption } from '../types/form';
import { ChevronRight } from 'lucide-react';

interface StepBudgetProps {
  selectedBudget: BudgetOption | '';
  onSelectBudget: (budget: BudgetOption) => void;
}

const BUDGET_OPTIONS: BudgetOption[] = [
  '1-2 Juta',
  '2-3 Juta',
  '3-5 Juta',
  '6-10 Juta',
  '10-99 Juta',
];

export const StepBudget: React.FC<StepBudgetProps> = ({ selectedBudget, onSelectBudget }) => {
  return (
    <div className="w-full space-y-8 animate-slide-right max-w-md mx-auto pt-2">
      {/* Title */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl sm:text-3xl font-light text-slate-800 tracking-normal font-display">
          Sekarang Pakai HP <span className="font-semibold text-red-900">Harga Berapa?</span>
        </h1>
        <p className="text-xs text-slate-600 font-semibold tracking-wide">
          Pilih salah satu kisaran harga di bawah ini
        </p>
      </div>

      {/* Clean & Minimal Options */}
      <div className="space-y-3">
        {BUDGET_OPTIONS.map((option) => {
          const isSelected = selectedBudget === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onSelectBudget(option)}
              className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 flex items-center justify-between group cursor-pointer ${
                isSelected
                  ? 'border-red-900 bg-red-50/50 text-red-950 font-medium shadow-xs ring-1 ring-red-900/20'
                  : 'border-slate-200 bg-white text-slate-700 font-normal hover:border-red-800 hover:text-red-900 hover:bg-slate-50/80 hover:shadow-xs'
              }`}
            >
              <span className="text-sm font-medium tracking-wide">
                Rp {option.replace('-', ' - ')}
              </span>

              <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                isSelected
                  ? 'bg-red-900 text-white'
                  : 'bg-slate-100 text-slate-400 group-hover:bg-red-900 group-hover:text-white'
              }`}>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
