import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  PlusCircle, 
  Compass, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  ArrowRight, 
  GraduationCap 
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CategorySection } from '../components/CategorySection';
import { ListingGrid } from '../components/ListingGrid';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { listings, loading, setFilterState } = useMarketplace();
  const [heroSearch, setHeroSearch] = useState('');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      setFilterState((prev) => ({ ...prev, search: heroSearch.trim() }));
      navigate(`/browse?search=${encodeURIComponent(heroSearch.trim())}`);
    } else {
      navigate('/browse');
    }
  };

  // Get top featured listings (e.g. 8 active items)
  const featuredListings = listings.filter((item) => item.status === 'Active').slice(0, 8);

  return (
    <div className="space-y-12 pb-12">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-8 sm:p-12 lg:p-16 border border-slate-800 shadow-xl">
        
        {/* Background Visual Accents */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-20 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-emerald-400 text-xs font-bold tracking-wide uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The #1 Peer-to-Peer College Marketplace</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
            Buy, Sell & Exchange <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
              Within Your Campus
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 font-medium max-w-xl mx-auto leading-relaxed">
            Find useful items from fellow students or give your unused textbooks, calculators, cycles, and notes a second life.
          </p>

          {/* Search Form */}
          <form onSubmit={handleHeroSearch} className="pt-2 max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row items-stretch gap-2 bg-slate-800/90 p-2 rounded-2xl border border-slate-700 shadow-2xl backdrop-blur-md">
              <div className="relative flex-1 flex items-center">
                <Search className="w-5 h-5 absolute left-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search calculators, books, cycles, notes..."
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 shrink-0"
              >
                <span>Search</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/browse"
              className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 transition-colors flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-emerald-400" />
              <span>Browse Listings</span>
            </Link>

            <Link
              to="/sell"
              className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm shadow-lg transition-all flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Sell an Item</span>
            </Link>
          </div>

          {/* Trust Highlights */}
          <div className="pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-2 text-center text-xs text-slate-400">
            <div className="flex items-center justify-center gap-1.5 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Student Verified</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 font-medium">
              <Zap className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Instant Local Meetup</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 font-medium">
              <GraduationCap className="w-4 h-4 text-sky-400 shrink-0" />
              <span>Zero Commission</span>
            </div>
          </div>

        </div>
      </section>

      {/* Category Section */}
      <CategorySection />

      {/* Featured Listings */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Featured Campus Listings
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Freshly listed calculators, books, notes, and hostel gear.
            </p>
          </div>

          <Link
            to="/browse"
            className="text-sm font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 group"
          >
            <span>View All ({listings.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <ListingGrid listings={featuredListings} loading={loading} columns={4} />
      </section>

      {/* CTA Section */}
      <section className="rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-8 sm:p-12 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Have something you don't need anymore?
          </h2>
          <p className="text-sm sm:text-base text-emerald-100 font-medium">
            Turn your unused calculators, textbooks, lab coats, or hostel furniture into cash while helping junior campus batchmates.
          </p>
        </div>

        <Link
          to="/sell"
          className="px-8 py-4 bg-slate-950 hover:bg-slate-900 text-white font-black text-base rounded-2xl shadow-xl transition-all transform hover:scale-105 shrink-0 flex items-center gap-2"
        >
          <PlusCircle className="w-5 h-5 text-emerald-400" />
          <span>Create a Listing</span>
        </Link>
      </section>

    </div>
  );
};
