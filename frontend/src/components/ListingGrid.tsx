import React from 'react';
import { Listing } from '../types/listing';
import { ListingCard } from './ListingCard';
import { SkeletonCard } from './SkeletonCard';
import { EmptyState } from './EmptyState';

interface ListingGridProps {
  listings: Listing[];
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  onResetFilters?: () => void;
  columns?: 3 | 4;
}

export const ListingGrid: React.FC<ListingGridProps> = ({
  listings,
  loading = false,
  emptyTitle,
  emptyDescription,
  onResetFilters,
  columns = 4
}) => {
  if (loading) {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${columns === 4 ? 'xl:grid-cols-4' : ''} gap-5`}>
        {Array.from({ length: 8 }).map((_, idx) => (
          <SkeletonCard key={idx} />
        ))}
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <EmptyState
        title={emptyTitle || 'No items found'}
        description={emptyDescription || 'No campus items match your current search or selected filters.'}
        onReset={onResetFilters}
      />
    );
  }

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${columns === 4 ? 'xl:grid-cols-4' : ''} gap-5`}>
      {listings.map((item) => (
        <ListingCard key={item.id} listing={item} />
      ))}
    </div>
  );
};
