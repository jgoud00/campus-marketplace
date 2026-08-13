import api from './api';
import { Listing } from '../types/listing';

export const getWishlistItems = async (): Promise<Listing[]> => {
  try {
    const response = await api.get('/wishlists');
    if (response.data.success && Array.isArray(response.data.items)) {
      // Could sanitize here if needed, but returning as is for now
      return response.data.items;
    }
    return [];
  } catch (err) {
    console.error('Failed to get wishlist items:', err);
    return [];
  }
};

export const getWishlistIds = async (): Promise<string[]> => {
  const items = await getWishlistItems();
  return items.map(item => String(item.id));
};

export const addToWishlist = async (listingId: string): Promise<boolean> => {
  try {
    const response = await api.post(`/wishlists/${listingId}`);
    return response.data.success;
  } catch (err) {
    console.error('Failed to add to wishlist:', err);
    return false;
  }
};

export const removeFromWishlist = async (listingId: string): Promise<boolean> => {
  try {
    const response = await api.delete(`/wishlists/${listingId}`);
    return response.data.success;
  } catch (err) {
    console.error('Failed to remove from wishlist:', err);
    return false;
  }
};
