import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Tag, ArrowRight, Sparkles, RefreshCw, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { Listing } from '../types/listing';
import { FavoriteButton } from './FavoriteButton';

interface ListingCardProps {
  listing: Listing;
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing }) => {
  const isFree = listing.listingType === 'Free' || listing.price === 0;
  const isExchange = listing.listingType === 'Exchange';

  const imageSrc = (listing.images && listing.images.length > 0) 
    ? listing.images[0] 
    : 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=800';

  const sellerName = listing.seller?.name || 'Student';
  const sellerFirstName = sellerName.split(' ')[0] || 'Student';
  const sellerAvatar = listing.seller?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200';

  const formattedPrice = typeof listing.price === 'number' 
    ? listing.price.toLocaleString('en-IN') 
    : (Number(listing.price) || 0);

  const conditionColors: Record<string, string> = {
    'New': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'Like New': 'bg-teal-100 text-teal-800 border-teal-200',
    'Good': 'bg-blue-100 text-blue-800 border-blue-200',
    'Fair': 'bg-amber-100 text-amber-800 border-amber-200',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm hover:shadow-xl dark:shadow-slate-900/50 hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-300 flex flex-col overflow-hidden relative"
    >
      
      {/* Item Image Container */}
      <div className="relative aspect-[4/3] bg-slate-100 dark:bg-slate-900 overflow-hidden">
        <img
          src={imageSrc}
          alt={listing.title || 'Campus Item'}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Favorite Button Overlay */}
        <div className="absolute top-3 right-3 z-10">
          <FavoriteButton listingId={listing.id} size="md" />
        </div>

        {/* Listing Type / Status Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1 items-start">
          {isFree && (
            <span className="px-2.5 py-1 text-xs font-extrabold bg-emerald-500 text-white rounded-full shadow-md flex items-center gap-1 uppercase tracking-wider">
              <Sparkles className="w-3 h-3" /> FREE
            </span>
          )}
          {isExchange && (
            <span className="px-2.5 py-1 text-xs font-extrabold bg-indigo-600 text-white rounded-full shadow-md flex items-center gap-1 uppercase tracking-wider">
              <RefreshCw className="w-3 h-3" /> EXCHANGE
            </span>
          )}
          {listing.status && listing.status !== 'Active' && (
            <span className="px-2.5 py-1 text-xs font-extrabold bg-slate-900/90 dark:bg-slate-700/90 text-slate-100 backdrop-blur-md rounded-full shadow">
              {listing.status.toUpperCase()}
            </span>
          )}
        </div>

        {/* Category Pill Overlay */}
        <div className="absolute bottom-2.5 left-3 z-10">
          <span className="px-2.5 py-0.5 text-[11px] font-semibold bg-slate-950/70 dark:bg-slate-800/80 text-slate-100 backdrop-blur-md rounded-lg flex items-center gap-1">
            <Tag className="w-3 h-3 text-emerald-400" />
            {listing.category || 'Other'}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        
        <div>
          {/* Price & Condition Tag */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-baseline gap-1">
              {isFree ? (
                <span className="text-xl font-black text-emerald-600">FREE</span>
              ) : isExchange ? (
                <span className="text-base font-bold text-indigo-700">Exchange Offer</span>
              ) : (
                <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                  ₹{formattedPrice}
                </span>
              )}
            </div>

            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${conditionColors[listing.condition] || 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:border-slate-600'}`}>
              {listing.condition || 'Good'}
            </span>
          </div>

          {/* Title */}
          <Link to={`/listing/${listing.id}`}>
            <h3 className="font-bold text-slate-900 dark:text-slate-100 line-clamp-2 text-base leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-2">
              {listing.title || 'Campus Item'}
            </h3>
          </Link>

          {/* Location & Campus */}
          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-medium mb-3">
            <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
            <span className="truncate">{listing.location || 'Main Campus'}</span>
          </div>
        </div>

        {/* Footer info & View Details CTA */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={sellerAvatar}
              alt={sellerName}
              className="w-5 h-5 rounded-full object-cover"
            />
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400 truncate max-w-[110px]">
              {sellerFirstName}
            </span>
          </div>

          <Link
            to={`/listing/${listing.id}`}
            className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 flex items-center gap-1 group/btn"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </Link>
        </div>

      </div>

    </motion.div>
  );
};

