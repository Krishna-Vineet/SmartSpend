// src/pages/Transactions.jsx
import React, { useState, useMemo } from 'react';
import { useTransactions } from '../context/TransactionsContext';
import { formatCurrency, formatDate, getCategoryIcon } from '../utils/formatters';
import { TransactionSkeleton } from '../components/UI/SkeletonLoader';

// All transactions page with filtering and search
const Transactions = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');

  const { filteredTransactions, loading, setFilters } = useTransactions();

  const transactionsPerPage = 10;

  // Get unique categories and months for filters
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(filteredTransactions.map(t => t.category))];
    return uniqueCategories.sort();
  }, [filteredTransactions]);

  const months = useMemo(() => {
    const uniqueMonths = [...new Set(filteredTransactions.map(t => t.month))];
    return uniqueMonths.sort((a, b) => {
      const monthOrder = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ];
      return monthOrder.indexOf(a) - monthOrder.indexOf(b);
    });
  }, [filteredTransactions]);

  // Apply filters
  const filteredAndSearchedTransactions = useMemo(() => {
    let filtered = filteredTransactions;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(transaction =>
        transaction.text.toLowerCase().includes(term) ||
        transaction.category.toLowerCase().includes(term)
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(transaction => transaction.category === selectedCategory);
    }

    if (selectedMonth) {
      filtered = filtered.filter(transaction => transaction.month === selectedMonth);
    }

    return filtered;
  }, [filteredTransactions, searchTerm, selectedCategory, selectedMonth]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSearchedTransactions.length / transactionsPerPage);
  const currentTransactions = useMemo(() => {
    const startIndex = (currentPage - 1) * transactionsPerPage;
    return filteredAndSearchedTransactions.slice(startIndex, startIndex + transactionsPerPage);
  }, [filteredAndSearchedTransactions, currentPage, transactionsPerPage]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setCurrentPage(1);
  };

  const handleMonthChange = (e) => {
    setSelectedMonth(e.target.value);
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedMonth('');
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy-900 mb-2">All Transactions</h1>
          <p className="text-gray-600">
            View and manage all your financial transactions in one place
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                id="search"
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Search transactions..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 
                         focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                id="category"
                value={selectedCategory}
                onChange={handleCategoryChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 
                         focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Month Filter */}
            <div>
              <label htmlFor="month" className="block text-sm font-medium text-gray-700 mb-2">
                Month
              </label>
              <select
                id="month"
                value={selectedMonth}
                onChange={handleMonthChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 
                         focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200"
              >
                <option value="">All Months</option>
                {months.map(month => (
                  <option key={month} value={month}>{month}</option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-lg 
                         hover:bg-gray-200 transition-colors duration-200 font-medium"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Table Header */}
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
            <div className="grid grid-cols-12 gap-4 text-sm font-medium text-gray-700">
              <div className="col-span-4">Description</div>
              <div className="col-span-2">Category</div>
              <div className="col-span-2">Date</div>
              <div className="col-span-2 text-center">Type</div>
              <div className="col-span-2 text-right">Amount</div>
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-100">
            {loading ? (
              <div className="p-6">
                <TransactionSkeleton />
              </div>
            ) : currentTransactions.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">💳</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No transactions found</h3>
                <p className="text-gray-500">
                  {filteredAndSearchedTransactions.length === 0 && filteredTransactions.length > 0
                    ? 'Try adjusting your filters'
                    : 'Upload transactions to get started'
                  }
                </p>
              </div>
            ) : (
              currentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="px-6 py-4 hover:bg-gray-50 transition-colors duration-200 
                           animate-fade-in"
                >
                  <div className="grid grid-cols-12 gap-4 items-center">
                    {/* Description */}
                    <div className="col-span-4">
                      <p className="font-medium text-gray-900">{transaction.text}</p>
                    </div>

                    {/* Category */}
                    <div className="col-span-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{getCategoryIcon(transaction.category)}</span>
                        <span className="text-sm text-gray-600">{transaction.category}</span>
                      </div>
                    </div>

                    {/* Date */}
                    <div className="col-span-2">
                      <p className="text-sm text-gray-600">
                        {formatDate(transaction.date)}
                      </p>
                    </div>

                    {/* Type */}
                    <div className="col-span-2 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                        ${transaction.crdr === 'DR' 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-green-100 text-green-800'
                        }`}>
                        {transaction.crdr === 'DR' ? 'Debit' : 'Credit'}
                      </span>
                    </div>

                    {/* Amount */}
                    <div className="col-span-2 text-right">
                      <p className={`font-semibold ${
                        transaction.crdr === 'DR' ? 'text-red-600' : 'text-green-600'
                      }`}>
                        {transaction.crdr === 'DR' ? '-' : '+'}
                        {formatCurrency(transaction.amount / 100)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-700">
                  Showing {((currentPage - 1) * transactionsPerPage) + 1} to{' '}
                  {Math.min(currentPage * transactionsPerPage, filteredAndSearchedTransactions.length)} of{' '}
                  {filteredAndSearchedTransactions.length} results
                </p>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium 
                             text-gray-700 hover:bg-gray-50 disabled:opacity-50 
                             disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    Previous
                  </button>
                  
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium 
                             text-gray-700 hover:bg-gray-50 disabled:opacity-50 
                             disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;