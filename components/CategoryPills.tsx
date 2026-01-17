import React from 'react';
import { CATEGORIES } from '../constants';

interface CategoryPillsProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CategoryPills: React.FC<CategoryPillsProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="sticky top-14 bg-[#0f0f0f]/95 backdrop-blur-sm z-30 w-full overflow-x-hidden border-b border-transparent py-3">
       <div className="flex gap-3 overflow-x-auto px-4 custom-scrollbar pb-1">
         {CATEGORIES.map((category, idx) => (
           <button 
            key={idx}
            onClick={() => onSelectCategory(category)}
            className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === category 
                ? 'bg-white text-black' 
                : 'bg-[#272727] text-white hover:bg-[#3f3f3f]'
            }`}
           >
             {category}
           </button>
         ))}
       </div>
    </div>
  );
};

export default CategoryPills;