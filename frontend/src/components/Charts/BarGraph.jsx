import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useTransactions } from '../../context/TransactionsContext';
import { ChartSkeleton } from '../UI/SkeletonLoader';

// Custom tooltip for category spending
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-100">
        <p className="font-semibold text-gray-900 mb-2">{label}</p>
        <p className="text-teal-600">
          Total Spent: <span className="font-bold">${payload[0].value.toFixed(2)}</span>
        </p>
        <p className="text-gray-500 text-sm mt-1">
          {payload[0].payload.count} transactions
        </p>
      </div>
    );
  }
  return null;
};

// Color palette for different categories
const categoryColors = {
  'Food & Dining': '#0d9488',
  'Shopping': '#38bdf8',
  'Transportation': '#8b5cf6',
  'Entertainment': '#f59e0b',
  'Bills & Utilities': '#ef4444',
  'Healthcare': '#10b981',
  'Travel': '#f97316',
  'Education': '#6366f1',
  'Groceries': '#84cc16',
  'Other': '#6b7280'
};

// Helper function to get color for a category
const getCategoryColor = (category) => {
  return categoryColors[category] || '#6b7280';
};

// BarGraph component for category-wise spending in selected month
const BarGraph = ({ selectedMonth, loading }) => {
  const { filteredTransactions, getCategoryTotals } = useTransactions();

  // Prepare data for the chart
  const getChartData = () => {
    const categoryTotals = getCategoryTotals();
    
    // Convert category totals to array format for Recharts
    const chartData = Object.entries(categoryTotals).map(([category, data]) => ({
      category,
      amount: data.total / 100, // Convert to dollars
      count: data.count,
      color: getCategoryColor(category)
    }));

    // Sort by amount descending
    return chartData.sort((a, b) => b.amount - a.amount);
  };

  const chartData = getChartData();

  if (loading) {
    return <ChartSkeleton />;
  }

  if (!chartData || chartData.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center">
        <div className="text-gray-400 text-6xl mb-4">📊</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No Spending Data</h3>
        <p className="text-gray-500">
          {selectedMonth 
            ? `No transactions found for ${selectedMonth}` 
            : 'Select a month to view spending by category'
          }
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-navy-900">
          Spending by Category
          {selectedMonth && ` in ${selectedMonth}`}
        </h3>
        <div className="text-sm text-gray-500">
          {chartData.length} categories
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 60, // Extra bottom margin for category labels
            }}
            barSize={40}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#f3f4f6" 
              vertical={false}
            />
            <XAxis
              dataKey="category"
              angle={-45}
              textAnchor="end"
              height={80}
              interval={0}
              tick={{ 
                fontSize: 12,
                fill: '#6b7280'
              }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ 
                fontSize: 12,
                fill: '#6b7280'
              }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="amount"
              radius={[4, 4, 0, 0]}
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color}
                  className="hover:opacity-80 transition-opacity duration-200"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Category Legend */}
      <div className="mt-6 pt-6 border-t border-gray-100">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Categories</h4>
        <div className="flex flex-wrap gap-3">
          {chartData.slice(0, 6).map((item) => (
            <div key={item.category} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-xs text-gray-600">{item.category}</span>
            </div>
          ))}
          {chartData.length > 6 && (
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-gray-300"></div>
              <span className="text-xs text-gray-600">
                +{chartData.length - 6} more
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="mt-6 pt-6 border-t border-gray-100">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-teal-600">
              ${chartData.reduce((sum, item) => sum + item.amount, 0).toFixed(2)}
            </p>
            <p className="text-xs text-gray-500">Total Spent</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-sky-600">
              {chartData.length}
            </p>
            <p className="text-xs text-gray-500">Categories</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-600">
              {chartData.reduce((sum, item) => sum + item.count, 0)}
            </p>
            <p className="text-xs text-gray-500">Transactions</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BarGraph;