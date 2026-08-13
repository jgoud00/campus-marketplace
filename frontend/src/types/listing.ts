export type CategoryType = 
  | 'Books' 
  | 'Electronics' 
  | 'Calculators' 
  | 'Cycles' 
  | 'Notes' 
  | 'Furniture' 
  | 'Accessories' 
  | 'Other';

export type ConditionType = 'New' | 'Like New' | 'Good' | 'Fair';

export type ListingType = 'Sell' | 'Exchange' | 'Free';

export type ListingStatus = 'Active' | 'Sold' | 'Exchanged' | 'Free';

export interface Seller {
  id: string;
  name: string;
  avatar: string;
  campus: string;
  department?: string;
  year?: string;
  rating?: number;
  responseRate?: string;
  joinedDate?: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number; // 0 if free or exchange
  category: CategoryType;
  condition: ConditionType;
  listingType: ListingType;
  status: ListingStatus;
  images: string[];
  location: string;
  postedDate: string;
  seller: Seller;
  views?: number;
  isFavorite?: boolean;
  contactPreference?: string;
}

export interface FilterState {
  search: string;
  category: string;
  condition: string;
  listingType: string;
  minPrice: string;
  maxPrice: string;
  sortBy: 'newest' | 'price-asc' | 'price-desc';
}

export interface ListingFormData {
  title: string;
  description: string;
  price: string | number;
  category: CategoryType;
  condition: ConditionType;
  listingType: ListingType;
  images: string[];
  location: string;
  contactPreference: string;
}
