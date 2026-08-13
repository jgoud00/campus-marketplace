import React from 'react';
import { FilterState, CategoryType, ConditionType, ListingType } from '../types/listing';
import { RotateCcw, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

interface FilterSidebarProps {
  filters: FilterState;
  onChange: React.Dispatch<React.SetStateAction<FilterState>>;
  onReset: () => void;
}

const CATEGORIES: (CategoryType | 'All')[] = [
  'All',
  'Books',
  'Electronics',
  'Calculators',
  'Cycles',
  'Notes',
  'Furniture',
  'Accessories',
  'Other',
];

const CONDITIONS: (ConditionType | 'All')[] = ['All', 'New', 'Like New', 'Good', 'Fair'];

const LISTING_TYPES: (ListingType | 'All')[] = ['All', 'Sell', 'Exchange', 'Free'];

export const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, onChange, onReset }) => {
  const handleCategorySelect = (category: string) => {
    onChange((prev) => ({ ...prev, category }));
  };

  const handleConditionSelect = (condition: string) => {
    onChange((prev) => ({ ...prev, condition }));
  };

  const handleListingTypeSelect = (listingType: string) => {
    onChange((prev) => ({ ...prev, listingType }));
  };

  return (
    <aside className="w-full bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm space-y-6">
      
      {/* Header & Reset Button */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
          <h3 className="font-bold text-slate-900 text-base">Filters</h3>
        </div>

        <button
          onClick={onReset}
          type="button"
          className="text-xs font-semibold text-slate-500 hover:text-rose-600 flex items-center gap-1 hover:underline transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Clear All
        </button>
      </div>

      {/* Sorting */}
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
          Sort By
        </label>
        <select
          value={filters.sortBy}
          onChange={(e) => onChange((prev) => ({ ...prev, sortBy: e.target.value as any }))}
          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 font-medium focus:outline-none focus:border-emerald-500"
        >
          <option value="newest">Newest First</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {/* Category Filter */}
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Category
        </label>
        <div className="space-y-1 max-h-56 overflow-y-auto pr-1 scrollbar-thin">
          {CATEGORIES.map((cat) => {
            const isSelected = filters.category === cat || (cat === 'All' && filters.category === '');
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategorySelect(cat)}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                  isSelected
                    ? 'bg-emerald-50 text-emerald-700 font-bold border border-emerald-200/60'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span>{cat}</span>
                {isSelected && <span className="w-2 h-2 rounded-full bg-emerald-500" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Listing Type Filter (Sale, Exchange, Free) */}
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Listing Type
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {LISTING_TYPES.map((type) => {
            const isSelected = filters.listingType === type || (type === 'All' && filters.listingType === '');
            return (
              <button
                key={type}
                type="button"
                onClick={() => handleListingTypeSelect(type)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Condition Filter */}
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Item Condition
        </label>
        <div className="flex flex-wrap gap-1.5">
          {CONDITIONS.map((cond) => {
            const isSelected = filters.condition === cond || (cond === 'All' && filters.condition === '');
            return (
              <button
                key={cond}
                type="button"
                onClick={() => handleConditionSelect(cond)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                  isSelected
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cond}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Price Range (₹)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <input
              type="number"
              placeholder="Min ₹"
              value={filters.minPrice}
              onChange={(e) => onChange((prev) => ({ ...prev, minPrice: e.target.value }))}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div>
            <input
              type="number"
              placeholder="Max ₹"
              value={filters.maxPrice}
              onChange={(e) => onChange((prev) => ({ ...prev, maxPrice: e.target.value }))}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>
      </div>

    </aside>
  );
};
