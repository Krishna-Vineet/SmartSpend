// src/components/UI/CategoryChip.jsx
import React from 'react';
import { getCategoryIcon } from '../../utils/formatters';

// Category chip component with slide-in animation
const CategoryChip = ({ 
  category, 
  count, 
  amount, 
  onClick, 
  isSelected = false,
  index = 0 
}) => {
  return (
    <button
      onClick={() => onClick(category)}
      className={`
        flex items-center space-x-3 p-4 rounded-xl transition-all duration-300 
        hover:shadow-lg border-2 w-full text-left
        animate-slide-in
        ${isSelected 
          ? 'bg-teal-50 border-teal-200 shadow-sm' 
          : 'bg-white border-gray-100 hover:border-teal-100'
        }
      `}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-lg
        ${isSelected ? 'bg-teal-500 text-white' : 'bg-teal-100 text-teal-600'}`}>
        {getCategoryIcon(category)}
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-navy-900 truncate">{category}</h3>
        <p className="text-sm text-gray-500">{count} transactions</p>
      </div>
      
      <div className="flex-shrink-0 text-right">
        <p className={`font-bold ${isSelected ? 'text-teal-600' : 'text-navy-700'}`}>
          ₹{(amount / 100).toFixed(2)}
        </p>
        <p className="text-xs text-gray-500">total</p>
      </div>
    </button>
  );
};

export default CategoryChip;