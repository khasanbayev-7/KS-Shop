import React from 'react';
import { Filter, SortAsc } from 'lucide-react';
import { categories } from '../data/products';
import { Category } from '../types';

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: 'name' | 'price-low' | 'price-high' | 'rating';
  onSortChange: (sort: 'name' | 'price-low' | 'price-high' | 'rating') => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
}) => {
  const allCategory: Category = {
    id: 'all',
    name: 'All Products',
    icon: 'Filter',
    productCount: categories.reduce((sum, cat) => sum + cat.productCount, 0)
  };

  const allCategories = [allCategory, ...categories];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <Filter className="h-5 w-5 text-slate-600" />
          <h3 className="font-semibold text-slate-800">Categories</h3>
        </div>
        
        <div className="space-y-2">
          {allCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-amber-500 text-white shadow-lg'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{category.name}</span>
                <span className={`text-sm px-2 py-1 rounded-full ${
                  selectedCategory === category.id
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}>
                  {category.productCount}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t pt-6">
        <div className="flex items-center space-x-2 mb-4">
          <SortAsc className="h-5 w-5 text-slate-600" />
          <h3 className="font-semibold text-slate-800">Sort By</h3>
        </div>
        
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as any)}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white text-slate-800"
        >
          <option value="name">Name (A-Z)</option>
          <option value="price-low">Price (Low to High)</option>
          <option value="price-high">Price (High to Low)</option>
          <option value="rating">Rating (High to Low)</option>
        </select>
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg text-white">
        <h4 className="font-semibold mb-2">Special Offer!</h4>
        <p className="text-sm text-amber-100">
          Get 25% off on orders over $199. Use code: <span className="font-bold">SAVE25</span>
        </p>
      </div>
    </div>
  );
};