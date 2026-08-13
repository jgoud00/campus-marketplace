import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';
import { Listing, ListingStatus } from '../types/listing';
import { 
  Package, 
  PlusCircle, 
  Edit, 
  Trash2, 
  CheckCircle, 
  Clock, 
  Eye, 
  Tag, 
  AlertCircle 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const MyListings: React.FC = () => {
  const navigate = useNavigate();
  const { listings, removeListing, changeListingStatus } = useMarketplace();
  const [activeTab, setActiveTab] = useState<'All' | 'Active' | 'Sold' | 'Exchanged' | 'Free'>('All');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const { user } = useAuth();
  
  const myListings = listings.filter(
    (item) => user && item.seller?.id === user.id
  );

  const filteredListings = myListings.filter((item) => {
    if (activeTab === 'All') return true;
    return item.status === activeTab;
  });

  const handleDelete = async (id: string) => {
    await removeListing(id);
    setDeleteConfirmId(null);
  };

  const handleStatusToggle = async (id: string, currentStatus: ListingStatus) => {
    const nextStatus: ListingStatus = currentStatus === 'Active' ? 'Sold' : 'Active';
    await changeListingStatus(id, nextStatus);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            My Listings ({myListings.length})
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your active items, mark items as sold, or edit details.
          </p>
        </div>

        <Link
          to="/sell"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-md transition-all shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post New Item</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        {(['All', 'Active', 'Sold', 'Exchanged', 'Free'] as const).map((tab) => {
          const count = tab === 'All' 
            ? myListings.length 
            : myListings.filter(i => i.status === tab).length;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 shrink-0 ${
                activeTab === tab
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span>{tab}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                activeTab === tab ? 'bg-slate-800 text-emerald-400' : 'bg-slate-200 text-slate-700'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Listings Table / Cards */}
      {filteredListings.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
            <Package className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No listings found in "{activeTab}"</h3>
          <p className="text-sm text-slate-500 max-w-sm mx-auto">
            You haven't posted any items under this category yet.
          </p>
          <Link
            to="/sell"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500 text-slate-950 font-bold rounded-xl text-sm"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create a Listing</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing) => {
            const isSold = listing.status === 'Sold';
            const isExchanged = listing.status === 'Exchanged';

            return (
              <div
                key={listing.id}
                className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Image & Status Badge */}
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                    <img
                      src={listing.images[0]}
                      alt={listing.title}
                      className={`w-full h-full object-cover ${isSold ? 'grayscale opacity-75' : ''}`}
                    />
                    
                    <div className="absolute top-3 left-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-black shadow-sm uppercase ${
                        isSold
                          ? 'bg-slate-900 text-slate-300'
                          : isExchanged
                          ? 'bg-indigo-600 text-white'
                          : 'bg-emerald-500 text-slate-950'
                      }`}>
                        {listing.status}
                      </span>
                    </div>


                    <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{listing.views || 0} views</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-100">
                        {listing.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {listing.postedDate}
                      </span>
                    </div>

                    <Link to={`/listing/${listing.id}`}>
                      <h3 className="font-bold text-slate-900 text-base line-clamp-1 hover:text-emerald-600 transition-colors">
                        {listing.title}
                      </h3>
                    </Link>

                    <div className="text-xl font-black text-slate-900">
                      {listing.listingType === 'Free' ? (
                        <span className="text-emerald-600">FREE</span>
                      ) : (
                        `₹${listing.price.toLocaleString('en-IN')}`
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleStatusToggle(listing.id, listing.status)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
                      isSold
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        : 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                    }`}
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>{isSold ? 'Re-activate' : 'Mark Sold'}</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => navigate(`/edit/${listing.id}`)}
                      className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-200 transition-colors"
                      title="Edit Item"
                    >
                      <Edit className="w-4 h-4" />
                    </button>

                    {deleteConfirmId === listing.id ? (
                      <div className="flex items-center gap-1 bg-red-50 p-1 rounded-xl border border-red-200">
                        <button
                          onClick={() => handleDelete(listing.id)}
                          className="px-2 py-1 bg-red-600 text-white rounded-lg text-xs font-bold"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(null)}
                          className="px-2 py-1 text-slate-600 text-xs font-bold"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirmId(listing.id)}
                        className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
