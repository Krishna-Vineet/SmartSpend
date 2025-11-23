// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { useTransactions } from '../context/TransactionsContext';
import { useAuth } from '../context/AuthContext';
import BarGraph from '../components/Charts/BarGraph';
import CategoryChip from '../components/UI/CategoryChip';
import MonthChip from '../components/UI/MonthChip';
import Modal from '../components/UI/Modal';
import { ChartSkeleton, CategorySkeleton } from '../components/UI/SkeletonLoader';
import { getUniqueMonths, formatCurrency } from '../utils/formatters';

// Dashboard page with analytics and category overview
const Dashboard = () => {
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { 
    transactions,
    filteredTransactions, 
    loading, 
    refreshing,
    refreshTransactions,
    getCategoryTotals,
    getMonthlySpending,
    setFilters 
  } = useTransactions();
  
  const { user } = useAuth();

  const categoryTotals = getCategoryTotals(selectedMonth);
  const monthlySpending = getMonthlySpending();
  const uniqueMonths = getUniqueMonths(transactions);

  // Prepare category data for the bar chart
  const categorySpendingData = Object.entries(categoryTotals)
    .map(([category, amount]) => ({
      name: category,
      amount: amount / 100, // Convert to dollars
      formattedAmount: formatCurrency(amount / 100)
    }))
    .sort((a, b) => b.amount - a.amount); // Sort by amount in descending order

  // Set initial month to current month or most recent
  useEffect(() => {
    if (uniqueMonths.length > 0 && !selectedMonth) {
      const currentMonth = new Date().toLocaleString('en-US', { month: 'long' });
      const mostRecentMonth = uniqueMonths[uniqueMonths.length - 1];
      setSelectedMonth(uniqueMonths.includes(currentMonth) ? currentMonth : mostRecentMonth);
    }
  }, [uniqueMonths, selectedMonth]);

  // Update filters when month changes
  useEffect(() => {
    setFilters({ 
      month: selectedMonth,
      category: null,
      search: ''
    });
  }, [selectedMonth, setFilters]);

  const handleMonthSelect = (month) => {
    setSelectedMonth(prevMonth => prevMonth === month ? null : month);
  };

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const handleRefresh = async () => {
    await refreshTransactions();
  };

  const getCategoryTransactions = () => {
    if (!selectedCategory) return [];
    return filteredTransactions.filter(
      transaction => transaction.category === selectedCategory && transaction.crdr === 'DR'
    );
  };

  const calculateMonthlyTotal = () => {
    return filteredTransactions
      .filter(t => t.crdr === 'DR')
      .reduce((sum, transaction) => sum + transaction.amount, 0);
  };

  const monthlyTotal = calculateMonthlyTotal();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-navy-900">
              Welcome back, {user?.name || 'User'}!
            </h1>
            <p className="text-gray-600 mt-2">
              Here's your spending overview for {selectedMonth || 'all time'}
            </p>
          </div>
          
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="mt-4 sm:mt-0 flex items-center space-x-2 bg-white text-gray-700 
                     px-4 py-2 rounded-lg border border-gray-200 hover:border-teal-200 
                     hover:text-teal-600 disabled:opacity-50 transition-all duration-200"
          >
            {refreshing ? (
              <div className="w-4 h-4 border-2 border-teal-500 border-t-transparent 
                           rounded-full animate-spin"></div>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            )}
            <span>{refreshing ? 'Refreshing...' : 'Refresh Data'}</span>
          </button>
        </div>

        {/* Month Selector */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-navy-900">Select Month</h2>
            <button
              onClick={() => setSelectedMonth(null)}
              className={`text-sm font-medium ${
                selectedMonth 
                  ? 'text-teal-600 hover:text-teal-700' 
                  : 'text-gray-400 cursor-default'
              }`}
              disabled={!selectedMonth}
            >
              Clear filter
            </button>
          </div>
          <div className="flex space-x-3 overflow-x-auto pb-2 -mx-2 px-2">
            {uniqueMonths.map((month, index) => (
              <MonthChip
                key={month}
                month={month}
                isSelected={month === selectedMonth}
                onClick={handleMonthSelect}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Analytics Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Spent</p>
                <p className="text-2xl font-bold text-navy-900 mt-1">
                  {formatCurrency(monthlyTotal / 100)}
                </p>
              </div>
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-teal-600 text-xl">💰</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Categories</p>
                <p className="text-2xl font-bold text-navy-900 mt-1">
                  {Object.keys(categoryTotals).length}
                </p>
              </div>
              <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center">
                <span className="text-sky-600 text-xl">📊</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Transactions</p>
                <p className="text-2xl font-bold text-navy-900 mt-1">
                  {filteredTransactions.filter(t => t.crdr === 'DR').length}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-xl">📝</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Category Spending Bar Chart */}
          <div>
            {loading ? (
              <ChartSkeleton />
            ) : (
              <BarGraph 
                data={categorySpendingData} 
                loading={loading} 
                isCategoryChart={true}
                selectedMonth={selectedMonth}
              />
            )}
          </div>

          {/* Right: Category List */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-navy-900 mb-6">
              Spending by Category
              {selectedMonth && ` in ${selectedMonth}`}
            </h3>
            
            {loading ? (
              <CategorySkeleton />
            ) : Object.keys(categoryTotals).length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">📂</div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">No transactions found</h4>
                <p className="text-gray-500 mb-4">
                  {selectedMonth 
                    ? `No spending data for ${selectedMonth}` 
                    : 'Upload transactions to get started'
                  }
                </p>
                {selectedMonth && (
                  <button
                    onClick={() => setSelectedMonth(null)}
                    className="text-teal-600 hover:text-teal-700 font-medium"
                  >
                    View all transactions
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4 max-h-[476px] overflow-y-auto">
                {Object.entries(categoryTotals).map(([category, data], index) => (
                  <CategoryChip
                    key={category}
                    category={category}
                    count={data.count}
                    amount={data.total}
                    onClick={handleCategoryClick}
                    index={index}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category Transactions Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedCategory(null);
        }}
        title={`${selectedCategory} Transactions`}
      >
        <div className="p-6">
          {selectedCategory && (
            <div className="space-y-4">
              {getCategoryTransactions().map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg 
                           hover:bg-teal-50 transition-colors duration-200"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center 
                                  justify-center text-teal-600">
                      {transaction.crdr === 'DR' ? '↓' : '↑'}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.text}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(transaction.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${
                      transaction.crdr === 'DR' ? 'text-red-600' : 'text-green-600'
                    }`}>
                      {transaction.crdr === 'DR' ? '-' : '+'}
                      {formatCurrency(transaction.amount / 100)}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">{transaction.crdr.toLowerCase()}</p>
                  </div>
                </div>
              ))}
              
              {getCategoryTransactions().length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No transactions found in this category
                </div>
              )}
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default Dashboard;