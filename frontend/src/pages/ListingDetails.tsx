import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  getListingById, 
  getListings 
} from '../services/listingService';
import { Listing } from '../types/listing';
import { useMarketplace } from '../context/MarketplaceContext';
import { FavoriteButton } from '../components/FavoriteButton';
import { SellerCard } from '../components/SellerCard';
import { ContactSellerModal } from '../components/ContactSellerModal';
import { MakeOfferModal } from '../components/MakeOfferModal';
import { ListingGrid } from '../components/ListingGrid';
import { useAuth } from '../context/AuthContext';
import { SkeletonCard } from '../components/SkeletonCard';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Tag, 
  Sparkles, 
  RefreshCw, 
  Share2, 
  Eye, 
  ShieldCheck,
  Edit
} from 'lucide-react';

export const ListingDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isFavorite, addToast, removeListing } = useMarketplace();
  const { user } = useAuth();

  const [listing, setListing] = useState<Listing | null>(null);
  const [similarListings, setSimilarListings] = useState<Listing[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [offerModalOpen, setOfferModalOpen] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const item = await getListingById(id);
        if (item) {
          setListing(item);
          setSelectedImageIndex(0);

          // Fetch similar listings by category
          const similar = await getListings({ category: item.category });
          setSimilarListings(similar.filter((s) => s.id !== item.id).slice(0, 4));
        } else {
          setError('Listing not found');
        }
      } catch (err) {
        console.error('Failed to fetch listing by id', err);
        setError('Error loading item details.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: listing?.title || 'Campus Item',
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      addToast('Listing link copied to clipboard!', 'info');
    }
  };

  const handleDelete = async () => {
    if (!listing) return;
    if (window.confirm('Are you sure you want to delete this listing?')) {
      const success = await removeListing(listing.id);
      if (success) {
        navigate('/my-listings');
      }
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6 pb-12">
        <div className="h-8 w-32 bg-slate-200 rounded animate-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aspect-[4/3] bg-slate-200 rounded-3xl animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 bg-slate-200 rounded w-3/4 animate-pulse" />
            <div className="h-6 bg-slate-200 rounded w-1/4 animate-pulse" />
            <div className="h-24 bg-slate-200 rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-4 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Listing Not Found</h2>
        <p className="text-sm text-slate-500">
          The requested campus item may have been removed or sold by the owner.
        </p>
        <Link
          to="/browse"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500 text-slate-950 font-bold rounded-xl text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </Link>
      </div>
    );
  }

  const isFree = listing.listingType === 'Free' || listing.price === 0;
  const isExchange = listing.listingType === 'Exchange';

  const images = (Array.isArray(listing.images) && listing.images.length > 0)
    ? listing.images
    : ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=800'];

  const currentImage = images[selectedImageIndex] || images[0];

  const formattedPrice = typeof listing.price === 'number'
    ? listing.price.toLocaleString('en-IN')
    : (Number(listing.price) || 0);

  const seller = listing.seller || {
    id: 'usr-default',
    name: 'Campus Student',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
    campus: 'Main Campus',
    department: 'Student',
    year: 'Student',
    rating: 5.0,
    responseRate: '15 mins',
    joinedDate: 'Recently'
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-16">
      
      {/* Navigation & Share */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Listings</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="p-2 rounded-full border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            title="Share item"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <FavoriteButton listingId={listing.id} size="md" />
        </div>
      </div>

      {/* Main Listing View (2 Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Image Gallery (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm">
            <img
              src={currentImage}
              alt={listing.title}
              className="w-full h-full object-cover"
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              {isFree && (
                <span className="px-3 py-1 text-xs font-black bg-emerald-500 text-slate-950 rounded-full shadow-md flex items-center gap-1 uppercase">
                  <Sparkles className="w-3.5 h-3.5" /> FREE ITEM
                </span>
              )}
              {isExchange && (
                <span className="px-3 py-1 text-xs font-black bg-indigo-600 text-white rounded-full shadow-md flex items-center gap-1 uppercase">
                  <RefreshCw className="w-3.5 h-3.5" /> EXCHANGE OFFER
                </span>
              )}
            </div>
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImageIndex === idx ? 'border-emerald-500 scale-105 shadow-md' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Listing Details & Seller Card (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main Info Box */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
            
            {/* Category & Status */}
            <div className="flex items-center justify-between text-xs">
              <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 font-bold border border-emerald-200/60 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-emerald-600" />
                {listing.category}
              </span>

              <span className="text-slate-400 font-medium flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                {listing.views || 42} views
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              {listing.title}
            </h1>

            {/* Price */}
            <div className="py-2 border-y border-slate-100 flex items-baseline justify-between">
              <div>
                {isFree ? (
                  <span className="text-3xl font-black text-emerald-600">FREE</span>
                ) : isExchange ? (
                  <span className="text-xl font-bold text-indigo-700">Open for Exchange</span>
                ) : (
                  <span className="text-3xl font-black text-slate-900">
                    ₹{formattedPrice}
                  </span>
                )}
              </div>

              <span className="text-xs font-bold px-3 py-1 bg-slate-100 text-slate-700 rounded-lg">
                Condition: {listing.condition}
              </span>
            </div>

            {/* Location & Posted Date */}
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-500 pt-1">
              <div className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="truncate">{listing.location}</span>
              </div>
              <div className="flex items-center gap-1.5 font-medium">
                <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                <span>Posted {listing.postedDate}</span>
              </div>
            </div>

            {/* Description */}
            <div className="pt-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Item Description
              </h4>
              <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                {listing.description}
              </p>
            </div>

          </div>

          {/* Seller Card */}
          <SellerCard
            seller={seller}
            isOwner={user?.id === seller.id}
            onContact={() => setContactModalOpen(true)}
            onMakeOffer={() => setOfferModalOpen(true)}
            onEdit={() => navigate(`/edit/${listing.id}`)}
            onDelete={handleDelete}
          />

        </div>

      </div>


      {/* Similar Listings Section */}
      {similarListings.length > 0 && (
        <section className="pt-8 border-t border-slate-200/80 space-y-6">
          <div>
            <h3 className="text-xl font-black text-slate-900">Similar Campus Listings</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              More items available under {listing.category} category.
            </p>
          </div>

          <ListingGrid listings={similarListings} columns={4} />
        </section>
      )}

      {/* Contact & Offer Modals */}
      <ContactSellerModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        listing={listing}
      />

      <MakeOfferModal
        isOpen={offerModalOpen}
        onClose={() => setOfferModalOpen(false)}
        listing={listing}
      />

    </div>
  );
};
