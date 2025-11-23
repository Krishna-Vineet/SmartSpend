// src/components/UI/SkeletonLoader.jsx
import React from 'react';

// Skeleton loader for charts
export const ChartSkeleton = () => (
  <div className="animate-pulse bg-white rounded-xl p-6 shadow-sm border border-gray-100">
    <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
    <div className="h-64 bg-gray-100 rounded"></div>
  </div>
);

// Skeleton loader for category cards
export const CategorySkeleton = () => (
  <div className="animate-pulse">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
            <div>
              <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-16"></div>
            </div>
          </div>
          <div className="h-5 bg-gray-200 rounded w-20"></div>
        </div>
      </div>
    ))}
  </div>
);

// Skeleton loader for transaction rows
export const TransactionSkeleton = () => (
  <div className="animate-pulse">
    {[...Array(5)].map((_, i) => (
      <div key={i} className="flex items-center justify-between py-4 border-b border-gray-100">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
          <div>
            <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-24"></div>
          </div>
        </div>
        <div className="h-5 bg-gray-200 rounded w-20"></div>
      </div>
    ))}
  </div>
);

export default {
  ChartSkeleton,
  CategorySkeleton,
  TransactionSkeleton,
};