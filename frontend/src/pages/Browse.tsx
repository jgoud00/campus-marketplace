import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';
import { SearchBar } from '../components/SearchBar';
import { FilterSidebar } from '../components/FilterSidebar';
import { FilterDrawer } from '../components/FilterDrawer';
import { ListingGrid } from '../components/ListingGrid';

export const Browse: React.FC = () => {
  const [searchParams] = useSearchParams();
  const {
    loading,
    filterState,
    setFilterState,
    resetFilters,
    filteredListings
  } = useMarketplace();

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Sync state with URL params on mount or param changes
  useEffect(() => {
    const qSearch = searchParams.get('search');
    const qCategory = searchParams.get('category');

    if (qSearch !== null || qCategory !== null) {
      setFilterState((prev) => ({
        ...prev,
        search: qSearch || prev.search,
        category: qCategory || prev.category
      }));
    }
  }, [searchParams]);

  return (
    <div className="space-y-6 pb-12">
      
      {/* Page Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Browse Campus Marketplace
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Explore items posted by students across all campus departments and hostels.
        </p>
      </div>

      {/* Top Search Bar */}
      <SearchBar
        value={filterState.search}
        onChange={(val) => setFilterState((prev) => ({ ...prev, search: val }))}
        onClear={() => setFilterState((prev) => ({ ...prev, search: '' }))}
        onOpenMobileFilters={() => setMobileDrawerOpen(true)}
        totalResults={filteredListings.length}
      />

      {/* Main Browse Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Desktop Sidebar (1 col) */}
        <div className="hidden lg:block lg:col-span-1 sticky top-20">
          <FilterSidebar
            filters={filterState}
            onChange={setFilterState}
            onReset={resetFilters}
          />
        </div>

        {/* Listing Grid (3 cols) */}
        <div className="lg:col-span-3">
          <ListingGrid
            listings={filteredListings}
            loading={loading}
            emptyTitle="No items match your search"
            emptyDescription="Try adjusting your category filters, price range, or clearing your search term."
            onResetFilters={resetFilters}
            columns={3}
          />
        </div>

      </div>

      {/* Mobile Filter Drawer */}
      <FilterDrawer
        isOpen={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        filters={filterState}
        onChange={setFilterState}
        onReset={resetFilters}
        resultsCount={filteredListings.length}
      />

    </div>
  );
};
