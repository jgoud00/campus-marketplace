import React from 'react';
import { ShoppingBag, SearchX, PlusCircle, RefreshCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  actionLink?: string;
  onReset?: () => void;
  iconType?: 'search' | 'bag' | 'empty';
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No listings found',
  description = 'We couldn\'t find any items matching your criteria. Try adjusting your search filters or check back later.',
  actionText,
  actionLink,
  onReset,
  iconType = 'search',
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 sm:p-12 bg-white rounded-3xl border border-slate-200/80 my-6 shadow-sm">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mb-4">
        {iconType === 'search' ? (
          <SearchX className="w-8 h-8 text-slate-400" />
        ) : (
          <ShoppingBag className="w-8 h-8 text-slate-400" />
        )}
      </div>

      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 max-w-md mb-6 leading-relaxed">{description}</p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {onReset && (
          <button
            onClick={onReset}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
          >
            <RefreshCcw className="w-4 h-4" />
            Clear All Filters
          </button>
        )}

        {actionText && actionLink && (
          <Link
            to={actionLink}
            className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl shadow-sm transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            {actionText}
          </Link>
        )}
      </div>
    </div>
  );
};
