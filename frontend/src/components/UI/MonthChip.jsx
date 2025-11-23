// src/components/UI/MonthChip.jsx
import React from 'react';

// Month selector chip component
const MonthChip = ({ 
  month, 
  isSelected = false, 
  onClick,
  index = 0 
}) => {
  return (
    <button
      onClick={() => onClick(month)}
      className={`
        px-6 py-3 rounded-full font-medium transition-all duration-300 
        hover:scale-105 hover:shadow-sm whitespace-nowrap
        animate-slide-in
        ${isSelected
          ? 'bg-teal-500 text-white shadow-sm'
          : 'bg-white text-gray-600 border border-gray-200 hover:border-teal-200'
        }
      `}
      style={{ animationDelay: `${index * 30}ms` }}
    >
      {month}
    </button>
  );
};

export default MonthChip;