import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ListingFormData, 
  CategoryType, 
  ConditionType, 
  ListingType 
} from '../types/listing';
import { ImageUploader } from './ImageUploader';
import { ListingCard } from './ListingCard';
import { Eye, PlusCircle, CheckCircle2, X } from 'lucide-react';

interface ListingFormProps {
  initialData?: Partial<ListingFormData>;
  onSubmit: (formData: ListingFormData) => Promise<void>;
  isEditing?: boolean;
  submitButtonText?: string;
}

const CATEGORIES: CategoryType[] = [
  'Books',
  'Electronics',
  'Calculators',
  'Cycles',
  'Notes',
  'Furniture',
  'Accessories',
  'Other',
];

const CONDITIONS: ConditionType[] = ['New', 'Like New', 'Good', 'Fair'];

const LOCATIONS = [
  'Main Campus - Central Library',
  'Main Campus - Hostel Complex',
  'North Campus - Science Block',
  'South Campus - Engineering Block B',
  'PG Hostel Block A',
  'Student Activity Center (SAC)',
  'Main Campus - Canteen Quad',
  'Other Campus Location'
];

export const ListingForm: React.FC<ListingFormProps> = ({
  initialData,
  onSubmit,
  isEditing = false,
  submitButtonText = isEditing ? 'Update Listing' : 'Publish Listing'
}) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState<ListingFormData>({
    title: initialData?.title || '',
    description: initialData?.description || '',
    price: initialData?.price !== undefined ? initialData.price : '',
    category: initialData?.category || 'Books',
    condition: initialData?.condition || 'Good',
    listingType: initialData?.listingType || 'Sell',
    images: initialData?.images || [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800'
    ],
    location: initialData?.location || 'Main Campus - Central Library',
    contactPreference: initialData?.contactPreference || 'WhatsApp & In-app Chat'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!formData.title.trim()) {
      errs.title = 'Title is required';
    } else if (formData.title.length < 5) {
      errs.title = 'Title must be at least 5 characters long';
    }

    if (!formData.description.trim()) {
      errs.description = 'Description is required';
    } else if (formData.description.length < 15) {
      errs.description = 'Provide a detailed description (at least 15 characters)';
    }

    if (formData.listingType === 'Sell') {
      if (formData.price === '' || formData.price === null || isNaN(Number(formData.price))) {
        errs.price = 'Price is required when selling';
      } else if (Number(formData.price) <= 0) {
        errs.price = 'Price must be greater than ₹0';
      }
    }

    if (formData.images.length === 0) {
      errs.images = 'At least one item image is required';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
    } catch (err) {
      console.error('Submission failed', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Preview object for preview modal
  const previewListing = {
    id: 'preview-1',
    title: formData.title || 'Untitled Listing Item',
    description: formData.description || 'No description provided.',
    price: formData.listingType === 'Free' ? 0 : Number(formData.price) || 0,
    category: formData.category,
    condition: formData.condition,
    listingType: formData.listingType,
    status: 'Active' as const,
    images: formData.images.length > 0 ? formData.images : ['https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800'],
    location: formData.location,
    postedDate: 'Today',
    seller: user || {
      id: 'usr-default',
      name: 'Guest User',
      email: 'guest@example.com',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      campus: 'Main Campus',
      department: 'Engineering',
      year: '3rd Year',
      rating: 5.0,
      responseRate: 'Under 15 mins',
      joinedDate: 'Just now'
    },
    contactPreference: formData.contactPreference
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Section 1: Basic Information */}
        <div className="space-y-4 pb-6 border-b border-slate-100">
          <h3 className="text-base font-extrabold text-slate-900 uppercase tracking-wide">
            1. Basic Information
          </h3>

          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Item Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Casio Scientific Calculator or Engineering Mathematics Textbook"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className={`w-full p-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 focus:outline-none focus:border-emerald-500 ${
                errors.title ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
              }`}
            />
            {errors.title && <p className="text-xs font-medium text-rose-600 mt-1">{errors.title}</p>}
          </div>

          {/* Listing Type & Category Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Listing Type */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Listing Type <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-2xl">
                {(['Sell', 'Exchange', 'Free'] as ListingType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, listingType: type })}
                    className={`py-2 text-xs font-bold rounded-xl transition-all ${
                      formData.listingType === type
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Category <span className="text-rose-500">*</span>
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as CategoryType })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-800 focus:outline-none focus:border-emerald-500"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* Condition */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Item Condition <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CONDITIONS.map((cond) => (
                <button
                  key={cond}
                  type="button"
                  onClick={() => setFormData({ ...formData, condition: cond })}
                  className={`p-2.5 text-xs font-bold rounded-2xl border transition-all ${
                    formData.condition === cond
                      ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cond}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Description <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={4}
              placeholder="Describe the condition, usage history, included accessories, or reasons for selling..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className={`w-full p-3 bg-slate-50 border rounded-2xl text-sm text-slate-900 focus:outline-none focus:border-emerald-500 ${
                errors.description ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'
              }`}
            />
            {errors.description && (
              <p className="text-xs font-medium text-rose-600 mt-1">{errors.description}</p>
            )}
          </div>

        </div>

        {/* Section 2: Pricing */}
        <div className="space-y-4 pb-6 border-b border-slate-100">
          <h3 className="text-base font-extrabold text-slate-900 uppercase tracking-wide">
            2. Pricing
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Price (₹) {formData.listingType === 'Sell' && <span className="text-rose-500">*</span>}
            </label>
            <div className="relative max-w-xs">
              <span className="absolute left-3.5 top-3.5 font-bold text-slate-400">₹</span>
              <input
                type="number"
                disabled={formData.listingType === 'Free'}
                placeholder={formData.listingType === 'Free' ? '0 (Free Item)' : '500'}
                value={formData.listingType === 'Free' ? 0 : formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className={`w-full pl-8 pr-4 py-3 bg-slate-50 border rounded-2xl text-base font-bold text-slate-900 focus:outline-none focus:border-emerald-500 ${
                  formData.listingType === 'Free' ? 'opacity-60 cursor-not-allowed' : ''
                } ${errors.price ? 'border-rose-400 bg-rose-50/50' : 'border-slate-200'}`}
              />
            </div>
            {formData.listingType === 'Free' && (
              <p className="text-xs text-emerald-600 font-medium mt-1">
                🎉 Since "Free" is selected, price is set to ₹0.
              </p>
            )}
            {errors.price && <p className="text-xs font-medium text-rose-600 mt-1">{errors.price}</p>}
          </div>
        </div>

        {/* Section 3: Images */}
        <div className="pb-6 border-b border-slate-100">
          <ImageUploader
            images={formData.images}
            onChange={(imgs) => setFormData({ ...formData, images: imgs })}
          />
          {errors.images && <p className="text-xs font-medium text-rose-600 mt-1">{errors.images}</p>}
        </div>

        {/* Section 4: Location & Contact */}
        <div className="space-y-4 pb-6 border-b border-slate-100">
          <h3 className="text-base font-extrabold text-slate-900 uppercase tracking-wide">
            3. Campus Location & Contact
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Campus Meetup Location
              </label>
              <select
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 font-medium focus:outline-none focus:border-emerald-500"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Preferred Contact Channel
              </label>
              <input
                type="text"
                value={formData.contactPreference}
                onChange={(e) => setFormData({ ...formData, contactPreference: e.target.value })}
                placeholder="e.g. WhatsApp, Call, or In-app Chat"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50"
          >
            Cancel
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                if (validate()) setShowPreviewModal(true);
              }}
              className="flex-1 sm:flex-initial px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-colors flex items-center justify-center gap-2"
            >
              <Eye className="w-4 h-4 text-emerald-600" />
              <span>Preview Card</span>
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 sm:flex-initial px-7 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{isSubmitting ? 'Saving...' : submitButtonText}</span>
            </button>
          </div>
        </div>

      </form>

      {/* Live Preview Modal */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs" onClick={() => setShowPreviewModal(false)} />
          <div className="relative bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl z-10 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">Listing Preview</h3>
              <button
                onClick={() => setShowPreviewModal(false)}
                className="p-1 rounded-full text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ListingCard listing={previewListing as any} />

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowPreviewModal(false)}
                className="px-5 py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
