import React from 'react';
import { Heart } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

interface FavoriteButtonProps {
  listingId: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const FavoriteButton: React.FC<FavoriteButtonProps> = ({ 
  listingId, 
  size = 'md',
  className = '' 
}) => {
  const { isFavorite, toggleFavorite } = useMarketplace();
  const active = isFavorite(listingId);

  const sizeClasses = {
    sm: 'p-1.5 w-7 h-7',
    md: 'p-2 w-9 h-9',
    lg: 'p-2.5 w-11 h-11'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(listingId);
  };

  return (
    <button
      onClick={handleClick}
      type="button"
      title={active ? 'Remove from favorites' : 'Save to favorites'}
      className={`rounded-full flex items-center justify-center transition-all shadow-sm ${
        active 
          ? 'bg-rose-500 text-white scale-105 hover:bg-rose-600' 
          : 'bg-white/90 backdrop-blur-md text-slate-600 hover:text-rose-500 hover:bg-white hover:scale-105'
      } ${sizeClasses[size]} ${className}`}
    >
      <Heart 
        className={`${iconSizes[size]} transition-transform ${active ? 'fill-current' : ''}`} 
      />
    </button>
  );
};
