import api from './api';
import { Listing, ListingFormData, FilterState } from '../types/listing';

/**
  Sanitizes a single listing object to guarantee all required UI fields exist.
 */
const sanitizeListing = (item: any): Listing => {
  return {
    id: String(item.id),
    title: String(item.title || 'Campus Item'),
    description: String(item.description || ''),
    price: typeof item.price === 'number' ? item.price : Number(item.price) || 0,
    category: item.category || 'Other',
    condition: item.condition || 'Good',
    listingType: item.listingType || (Number(item.price) === 0 ? 'Free' : 'Sell'), // Fallback 
    status: item.status || 'Active',
    images: item.image_url ? [item.image_url] : ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=800'],
    location: item.location || 'Main Campus',
    postedDate: item.created_at ? new Date(item.created_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    seller: {
      id: String(item.seller_id),
      name: item.seller_name || 'Campus Student',
      avatar: item.seller_avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      campus: 'Main Campus',
      department: 'Student',
      year: 'Unknown',
      rating: 5.0,
      responseRate: '15 mins',
      joinedDate: item.seller_joined_date ? new Date(item.seller_joined_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Recently'
    },
    views: Number(item.views) || 12,
    contactPreference: item.contactPreference || 'In-app Chat'
  };
};

/**
 * Fetch all marketplace listings (supports search and filters via query params)
 */
export const getListings = async (filters?: Partial<FilterState>): Promise<Listing[]> => {
  const params: any = {};
  
  if (filters) {
    if (filters.search) params.search = filters.search;
    if (filters.category && filters.category !== 'All') params.category = filters.category;
    if (filters.minPrice) params.minPrice = filters.minPrice;
    if (filters.maxPrice) params.maxPrice = filters.maxPrice;
    if (filters.sortBy) params.sort = filters.sortBy.replace('-', '_'); // e.g. price-asc to price_asc
  }

  const response = await api.get('/listings', { params });
  if (response.data.success && Array.isArray(response.data.listings)) {
    return response.data.listings.map(sanitizeListing);
  }
  return [];
};

/**
 * Get single listing details by ID
 */
export const getListingById = async (id: string): Promise<Listing | null> => {
  try {
    const response = await api.get(`/listings/${id}`);
    if (response.data.success && response.data.listing) {
      return sanitizeListing(response.data.listing);
    }
    return null;
  } catch (err) {
    console.error('Failed to get listing', err);
    return null;
  }
};

/**
 * Create a new listing
 */
export const createListing = async (formData: ListingFormData): Promise<Listing> => {
  // Map frontend fields to backend
  const payload = {
    ...formData,
    image_url: formData.images?.[0] || null
  };
  const response = await api.post('/listings', payload);
  if (response.data.success) {
    return sanitizeListing(response.data.listing);
  }
  throw new Error(response.data.message || 'Failed to create listing');
};

/**
 * Update an existing listing
 */
export const updateListing = async (id: string, formData: Partial<ListingFormData>): Promise<Listing> => {
  const payload = {
    ...formData,
    image_url: formData.images?.[0] || undefined
  };
  const response = await api.put(`/listings/${id}`, payload);
  if (response.data.success) {
    return sanitizeListing(response.data.listing);
  }
  throw new Error(response.data.message || 'Failed to update listing');
};

/**
 * Delete a listing by ID
 */
export const deleteListing = async (id: string): Promise<{ success: boolean }> => {
  const response = await api.delete(`/listings/${id}`);
  return response.data;
};

/**
 * Update listing status
 */
export const updateListingStatus = async (id: string, status: string): Promise<Listing> => {
  const response = await api.patch(`/listings/${id}/status`, { status });
  if (response.data.success) {
    return sanitizeListing(response.data.listing);
  }
  throw new Error('Failed to update status');
};

/**
 * Fetch listings created by the current logged-in user
 */
export const getMyListings = async (userId: string): Promise<Listing[]> => {
  // We can fetch all and filter client side for now, or build a specific endpoint
  const listings = await getListings();
  return listings.filter(l => l.seller.id === String(userId));
};

/**
 * Search listings by query string
 */
export const searchListings = async (query: string): Promise<Listing[]> => {
  return getListings({ search: query });
};
