import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';
import { getListingById } from '../services/listingService';
import { Listing, ListingFormData } from '../types/listing';
import { ListingForm } from '../components/ListingForm';
import { useAuth } from '../context/AuthContext';
import { Edit3, ArrowLeft } from 'lucide-react';

export const EditListing: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { editListing } = useMarketplace();
  const { user } = useAuth();

  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setLoading(true);
      const item = await getListingById(id);
      if (item) {
        setListing(item);
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const handleUpdate = async (formData: ListingFormData) => {
    if (!id) return;
    try {
      await editListing(id, formData);
      navigate(`/listing/${id}`);
    } catch (err) {
      console.error('Update listing failed', err);
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto space-y-4 py-8">
        <div className="h-8 bg-slate-200 rounded w-1/3 animate-pulse" />
        <div className="h-64 bg-slate-200 rounded-3xl animate-pulse" />
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Listing Not Found</h2>
        <button
          onClick={() => navigate('/my-listings')}
          className="px-5 py-2.5 bg-emerald-500 text-white font-bold rounded-xl text-sm"
        >
          Go to My Listings
        </button>
      </div>
    );
  }

  // Enforce ownership
  if (user && listing.seller.id !== user.id) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Unauthorized</h2>
        <p className="text-slate-500 dark:text-slate-400">You do not have permission to edit this listing.</p>
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2.5 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-bold rounded-xl text-sm mt-4"
        >
          Go Back
        </button>
      </div>
    );
  }

  const initialValues: ListingFormData = {
    title: listing.title,
    category: listing.category,
    price: listing.price,
    listingType: listing.listingType,
    condition: listing.condition,
    location: listing.location,
    description: listing.description,
    images: listing.images,
    contactPreference: listing.contactPreference || 'Chat & Phone',
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </button>

      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Edit3 className="w-6 h-6 text-emerald-600" />
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Edit Listing
          </h1>
        </div>
        <p className="text-sm text-slate-500">
          Update the price, images, or details of your listing.
        </p>
      </div>

      <ListingForm
        initialData={initialValues}
        onSubmit={handleUpdate}
        isEditing={true}
        submitButtonText="Save Changes"
      />
    </div>
  );
};
