import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';
import { ListingForm } from '../components/ListingForm';
import { ListingFormData } from '../types/listing';
import { PlusCircle, ArrowLeft } from 'lucide-react';

export const CreateListing: React.FC = () => {
  const navigate = useNavigate();
  const { addListing } = useMarketplace();

  const handleCreate = async (formData: ListingFormData) => {
    try {
      const created = await addListing(formData);
      if (created && created.id) {
        navigate(`/listing/${created.id}`);
      } else {
        navigate('/my-listings');
      }
    } catch (err) {
      console.error('Create listing failed', err);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
      </div>

      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <PlusCircle className="w-6 h-6 text-emerald-600" />
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Sell or Share an Item
          </h1>
        </div>
        <p className="text-sm text-slate-500">
          Post your books, calculators, bicycles, notes, or electronics to connect with buyers on campus.
        </p>
      </div>

      <ListingForm onSubmit={handleCreate} submitButtonText="Publish Listing" />
    </div>
  );
};
