import React from 'react';
import { Link } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';
import { ListingGrid } from '../components/ListingGrid';
import { Heart, Compass } from 'lucide-react';

export const Favorites: React.FC = () => {
  const { listings, favorites, loading } = useMarketplace();

  const favoriteListings = listings.filter((item) => favorites.includes(item.id));

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Saved Favorites ({favoriteListings.length})
          </h1>
        </div>
        <p className="text-sm text-slate-500 mt-1">
          Items you bookmarked for later consideration or price drops.
        </p>
      </div>

      {favoriteListings.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center space-y-4 max-w-lg mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-100 text-rose-500 flex items-center justify-center mx-auto">
            <Heart className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No saved items yet</h3>
          <p className="text-sm text-slate-500">
            Click the heart icon on any campus listing to bookmark calculators, notes, cycles, or books here.
          </p>
          <Link
            to="/browse"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-2xl text-sm transition-colors shadow-md"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Marketplace</span>
          </Link>
        </div>
      ) : (
        <ListingGrid listings={favoriteListings} loading={loading} columns={4} />
      )}
    </div>
  );
};
