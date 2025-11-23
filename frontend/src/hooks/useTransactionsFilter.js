// src/hooks/useTransactionsFilter.js
import { useMemo } from 'react';
import { useDebounce } from './useDebounce';

// Custom hook for filtering and searching transactions
export const useTransactionsFilter = (transactions, filters) => {
  const debouncedSearch = useDebounce(filters.search, 300);

  const filteredTransactions = useMemo(() => {
    let filtered = transactions;

    // Filter by search term
    if (debouncedSearch) {
      const searchLower = debouncedSearch.toLowerCase();
      filtered = filtered.filter(transaction =>
        transaction.text.toLowerCase().includes(searchLower) ||
        transaction.category.toLowerCase().includes(searchLower)
      );
    }

    // Filter by category
    if (filters.category) {
      filtered = filtered.filter(transaction => 
        transaction.category === filters.category
      );
    }

    // Filter by month
    if (filters.month) {
      filtered = filtered.filter(transaction => 
        transaction.month === filters.month
      );
    }

    // Filter by transaction type
    if (filters.type) {
      filtered = filtered.filter(transaction => 
        transaction.crdr === filters.type
      );
    }

    return filtered;
  }, [transactions, debouncedSearch, filters.category, filters.month, filters.type]);

  return filteredTransactions;
};