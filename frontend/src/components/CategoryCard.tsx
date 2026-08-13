import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Calculator, 
  Laptop, 
  Bike, 
  FileText, 
  Armchair, 
  Watch, 
  Grid 
} from 'lucide-react';
import { motion } from 'motion/react';
import { CategoryType } from '../types/listing';
import { useMarketplace } from '../context/MarketplaceContext';

interface CategoryCardProps {
  category: CategoryType;
  count?: number;
}

const CATEGORY_CONFIG: Record<CategoryType, { icon: React.ElementType; color: string; bgColor: string; description: string }> = {
  Calculators: { 
    icon: Calculator, 
    color: 'text-indigo-600 dark:text-indigo-400', 
    bgColor: 'bg-indigo-50 dark:bg-slate-800/80 border-indigo-100 dark:border-indigo-900/50 hover:bg-indigo-100/80 dark:hover:bg-slate-800',
    description: 'Casio ClassWiz, Scientific & Financial'
  },
  Books: { 
    icon: BookOpen, 
    color: 'text-emerald-600 dark:text-emerald-400', 
    bgColor: 'bg-emerald-50 dark:bg-slate-800/80 border-emerald-100 dark:border-emerald-900/50 hover:bg-emerald-100/80 dark:hover:bg-slate-800',
    description: 'Engineering, Science, GATE & Novel Textbooks'
  },
  Electronics: { 
    icon: Laptop, 
    color: 'text-sky-600 dark:text-sky-400', 
    bgColor: 'bg-sky-50 dark:bg-slate-800/80 border-sky-100 dark:border-sky-900/50 hover:bg-sky-100/80 dark:hover:bg-slate-800',
    description: 'Arduino kits, Laptops, Speakers & Monitors'
  },
  Cycles: { 
    icon: Bike, 
    color: 'text-amber-600 dark:text-amber-400', 
    bgColor: 'bg-amber-50 dark:bg-slate-800/80 border-amber-100 dark:border-amber-900/50 hover:bg-amber-100/80 dark:hover:bg-slate-800',
    description: 'Geared Bicycles, Locks & Accessories'
  },
  Notes: { 
    icon: FileText, 
    color: 'text-rose-600 dark:text-rose-400', 
    bgColor: 'bg-rose-50 dark:bg-slate-800/80 border-rose-100 dark:border-rose-900/50 hover:bg-rose-100/80 dark:hover:bg-slate-800',
    description: 'Handwritten Semester Lecture Notes & Solved Papers'
  },
  Furniture: { 
    icon: Armchair, 
    color: 'text-purple-600 dark:text-purple-400', 
    bgColor: 'bg-purple-50 dark:bg-slate-800/80 border-purple-100 dark:border-purple-900/50 hover:bg-purple-100/80 dark:hover:bg-slate-800',
    description: 'Study Desks, Chairs, Mini Fridges & Racks'
  },
  Accessories: { 
    icon: Watch, 
    color: 'text-teal-600 dark:text-teal-400', 
    bgColor: 'bg-teal-50 dark:bg-slate-800/80 border-teal-100 dark:border-teal-900/50 hover:bg-teal-100/80 dark:hover:bg-slate-800',
    description: 'Headphones, Laptop Stands, Backpacks & Powerbanks'
  },
  Other: { 
    icon: Grid, 
    color: 'text-slate-600 dark:text-slate-400', 
    bgColor: 'bg-slate-50 dark:bg-slate-800/80 border-slate-100 dark:border-slate-700/50 hover:bg-slate-100/80 dark:hover:bg-slate-800',
    description: 'Lab Coats, Drawing Boards, Sports & Miscellaneous'
  },
};

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, count }) => {
  const navigate = useNavigate();
  const { setFilterState } = useMarketplace();
  const config = CATEGORY_CONFIG[category] || CATEGORY_CONFIG['Other'];
  const Icon = config.icon;

  const handleClick = () => {
    setFilterState((prev) => ({ ...prev, category }));
    navigate(`/browse?category=${encodeURIComponent(category)}`);
  };

  return (
    <motion.button
      whileHover={{ y: -4, scale: 1.01 }}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.2 }}
      onClick={handleClick}
      type="button"
      className={`p-4 rounded-2xl border text-left transition-colors duration-200 group shadow-sm hover:shadow-md ${config.bgColor}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`w-11 h-11 rounded-xl bg-white dark:bg-slate-700 shadow-sm flex items-center justify-center ${config.color} group-hover:scale-110 transition-transform`}>
          <Icon className="w-6 h-6" />
        </div>
        {count !== undefined && (
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200 shadow-2xs">
            {count} items
          </span>
        )}
      </div>

      <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base mb-1 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
        {category}
      </h4>
      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 font-medium">
        {config.description}
      </p>
    </motion.button>
  );
};
