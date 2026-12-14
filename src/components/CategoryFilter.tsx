import React, { useRef } from 'react';
import { CATEGORIES } from '../data/products';
import { ProductCategory } from '../types';

interface CategoryFilterProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full max-w-full overflow-hidden px-2">
      <div
        ref={scrollContainerRef}
        className="w-full max-w-5xl mx-auto overflow-x-auto pb-2.5 pt-1 custom-horizontal-scrollbar"
      >
        <div className="flex flex-nowrap items-center gap-2.5 w-max px-1">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id as ProductCategory)}
                className={`shrink-0 whitespace-nowrap flex items-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all transform active:scale-95 border cursor-pointer select-none ${
                  isSelected
                    ? 'bg-[#3B241C] text-[#FFF9F0] border-[#C69A55] shadow-warm scale-102 ring-1 ring-[#C69A55]'
                    : 'bg-[#FFF9F0] text-[#70452F] border-[#A87952]/30 hover:border-[#C69A55] hover:bg-[#F7EBD7]'
                }`}
              >
                {'icon' in cat && <span className="text-sm">{cat.icon}</span>}
                <span>{cat.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    isSelected
                      ? 'bg-[#C69A55] text-[#3B241C]'
                      : 'bg-[#A87952]/20 text-[#70452F]'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
