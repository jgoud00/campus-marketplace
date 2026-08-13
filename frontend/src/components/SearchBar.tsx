import React from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  onClear?: () => void;
  onOpenMobileFilters?: () => void;
  placeholder?: string;
  totalResults?: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onClear,
  onOpenMobileFilters,
  placeholder = 'Search by title, category, description or location...',
  totalResults
}) => {
  return (
    <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
      
      {/* Input Group */}
      <div className="relative flex-1 flex items-center">
        <Search className="w-5 h-5 absolute left-3.5 text-slate-400 pointer-events-none" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
        />
        {value && (
          <button
            onClick={() => {
              onChange('');
              if (onClear) onClear();
            }}
            type="button"
            className="absolute right-3 p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200/70 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Results Count & Mobile Filter Toggle */}
      <div className="flex items-center justify-between sm:justify-end gap-3">
        {totalResults !== undefined && (
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 whitespace-nowrap">
            {totalResults} {totalResults === 1 ? 'listing' : 'listings'} found
          </span>
        )}

        {onOpenMobileFilters && (
          <button
            onClick={onOpenMobileFilters}
            type="button"
            className="lg:hidden flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors border border-slate-200 shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
            <span>Filters</span>
          </button>
        )}
      </div>

    </div>
  );
};
