import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Listing, FilterState, ListingFormData, CategoryType } from '../types/listing';
import {
  getListings,
  createListing as apiCreateListing,
  updateListing as apiUpdateListing,
  deleteListing as apiDeleteListing,
  updateListingStatus as apiUpdateListingStatus
} from '../services/listingService';
import { getWishlistIds, addToWishlist, removeFromWishlist } from '../services/wishlistService';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface MarketplaceContextType {
  listings: Listing[];
  loading: boolean;
  error: string | null;
  favorites: string[];
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  filteredListings: Listing[];
  toasts: ToastMessage[];
  addToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  toggleFavorite: (listingId: string) => void;
  isFavorite: (listingId: string) => boolean;
  addListing: (formData: ListingFormData) => Promise<Listing>;
  editListing: (id: string, formData: Partial<ListingFormData>) => Promise<Listing>;
  removeListing: (id: string) => Promise<boolean>;
  changeListingStatus: (id: string, status: 'Active' | 'Sold' | 'Exchanged' | 'Free') => Promise<void>;
  refreshListings: () => Promise<void>;
}

const initialFilterState: FilterState = {
  search: '',
  category: 'All',
  condition: 'All',
  listingType: 'All',
  minPrice: '',
  maxPrice: '',
  sortBy: 'newest'
};

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export const MarketplaceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [filterState, setFilterState] = useState<FilterState>(initialFilterState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Load initial listings & favorites
  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getListings();
      setListings(data);
      // Fetch favorites from backend
      const favs = await getWishlistIds();
      setFavorites(favs);
    } catch (err: any) {
      console.error('Failed to load listings', err);
      setError('Unable to load listings. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Toast Notifications handler
  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, type, message }]);

    // Auto remove toast after 3.5s
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Toggle Favorites
  const toggleFavorite = async (listingId: string) => {
    let added = false;
    let newFavs = [...favorites];

    if (favorites.includes(listingId)) {
      newFavs = favorites.filter((id) => id !== listingId);
      // Optimistically update
      setFavorites(newFavs);
      const success = await removeFromWishlist(listingId);
      if (!success) {
        // Revert
        setFavorites(favorites);
        addToast('Failed to remove from favorites', 'error');
        return;
      }
      addToast('Removed from favorites', 'info');
    } else {
      newFavs = [...favorites, listingId];
      added = true;
      // Optimistically update
      setFavorites(newFavs);
      const success = await addToWishlist(listingId);
      if (!success) {
        // Revert
        setFavorites(favorites);
        addToast('Failed to add to favorites', 'error');
        return;
      }
      addToast('Listing saved to favorites!', 'success');
    }
  };

  const isFavorite = (listingId: string) => favorites.includes(listingId);

  const resetFilters = () => {
    setFilterState(initialFilterState);
  };

  // Compute filtered listings
  const filteredListings = listings.filter((item) => {
    // Search query
    if (filterState.search.trim()) {
      const q = filterState.search.toLowerCase().trim();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchCat = item.category.toLowerCase().includes(q);
      const matchLoc = item.location.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchCat && !matchLoc) return false;
    }

    // Category
    if (filterState.category && filterState.category !== 'All') {
      if (item.category.toLowerCase() !== filterState.category.toLowerCase()) {
        return false;
      }
    }

    // Condition
    if (filterState.condition && filterState.condition !== 'All') {
      if (item.condition.toLowerCase() !== filterState.condition.toLowerCase()) {
        return false;
      }
    }

    // Listing Type
    if (filterState.listingType && filterState.listingType !== 'All') {
      if (item.listingType.toLowerCase() !== filterState.listingType.toLowerCase()) {
        return false;
      }
    }

    // Min Price
    if (filterState.minPrice !== '') {
      const min = Number(filterState.minPrice);
      if (!isNaN(min) && item.price < min) return false;
    }

    // Max Price
    if (filterState.maxPrice !== '') {
      const max = Number(filterState.maxPrice);
      if (!isNaN(max) && item.price > max) return false;
    }

    return true;
  }).sort((a, b) => {
    if (filterState.sortBy === 'price-asc') {
      return a.price - b.price;
    }
    if (filterState.sortBy === 'price-desc') {
      return b.price - a.price;
    }
    // Newest default
    return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
  });

  // Create Listing
  const addListing = async (formData: ListingFormData): Promise<Listing> => {
    try {
      const newListing = await apiCreateListing(formData);
      setListings((prev) => [newListing, ...prev]);
      addToast('Listing published successfully!', 'success');
      return newListing;
    } catch (err) {
      addToast('Failed to create listing. Please try again.', 'error');
      throw err;
    }
  };

  // Edit Listing
  const editListing = async (id: string, formData: Partial<ListingFormData>): Promise<Listing> => {
    try {
      const updated = await apiUpdateListing(id, formData);
      setListings((prev) => prev.map((item) => (item.id === id ? updated : item)));
      addToast('Listing updated successfully!', 'success');
      return updated;
    } catch (err) {
      addToast('Failed to update listing', 'error');
      throw err;
    }
  };

  // Delete Listing
  const removeListing = async (id: string): Promise<boolean> => {
    try {
      await apiDeleteListing(id);
      setListings((prev) => prev.filter((item) => item.id !== id));
      addToast('Listing deleted successfully', 'success');
      return true;
    } catch (err) {
      addToast('Failed to delete listing', 'error');
      return false;
    }
  };

  // Update Status
  const changeListingStatus = async (id: string, status: 'Active' | 'Sold' | 'Exchanged' | 'Free') => {
    try {
      const updated = await apiUpdateListingStatus(id, status);
      setListings((prev) => prev.map((item) => (item.id === id ? updated : item)));
      addToast(`Listing status changed to ${status}`, 'info');
    } catch (err) {
      addToast('Failed to change status', 'error');
    }
  };

  return (
    <MarketplaceContext.Provider
      value={{
        listings,
        loading,
        error,
        favorites,
        filterState,
        setFilterState,
        resetFilters,
        filteredListings,
        toasts,
        addToast,
        removeToast,
        toggleFavorite,
        isFavorite,
        addListing,
        editListing,
        removeListing,
        changeListingStatus,
        refreshListings: loadData
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
};
