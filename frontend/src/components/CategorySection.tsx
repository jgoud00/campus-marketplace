import React from 'react';
import { CategoryType } from '../types/listing';
import { CategoryCard } from './CategoryCard';
import { useMarketplace } from '../context/MarketplaceContext';

const CATEGORIES: CategoryType[] = [
  'Calculators',
  'Books',
  'Electronics',
  'Cycles',
  'Notes',
  'Furniture',
  'Accessories',
  'Other',
];

export const CategorySection: React.FC = () => {
  const { listings } = useMarketplace();

  // Calculate listing counts per category
  const categoryCounts = CATEGORIES.reduce((acc, cat) => {
    acc[cat] = listings.filter((item) => item.category === cat).length;
    return acc;
  }, {} as Record<CategoryType, number>);

  return (
    <section className="py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Browse by Category
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Explore popular campus gear, study materials, and essentials.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {CATEGORIES.map((cat) => (
          <CategoryCard key={cat} category={cat} count={categoryCounts[cat]} />
        ))}
      </div>
    </section>
  );
};
