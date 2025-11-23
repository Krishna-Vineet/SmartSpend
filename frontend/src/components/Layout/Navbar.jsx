// src/components/Layout/Navbar.jsx
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Navigation bar component with blur effect and sticky positioning
const Navbar = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/auth');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">$</span>
            </div>
            <span className="text-xl font-bold text-navy-900">SmartSpend</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/dashboard"
              className={`font-medium transition-colors duration-200 ${
                isActive('/dashboard')
                  ? 'text-teal-600'
                  : 'text-gray-600 hover:text-teal-500'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/transactions"
              className={`font-medium transition-colors duration-200 ${
                isActive('/transactions')
                  ? 'text-teal-600'
                  : 'text-gray-600 hover:text-teal-500'
              }`}
            >
              All Transactions
            </Link>
            <Link
              to="/upload"
              className="bg-teal-500 text-white px-4 py-2 rounded-lg font-medium 
                         hover:bg-teal-600 transition-colors duration-200"
            >
              Upload
            </Link>
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 
                         transition-colors duration-200"
            >
              <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-teal-600 font-medium text-sm">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              </div>
              <span className="hidden md:block text-gray-700 font-medium">
                {user?.name || 'User'}
              </span>
              <svg
                className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                  isProfileOpen ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border 
                            border-gray-100 py-1 animate-scale-in">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                  <p className="text-sm text-gray-500 truncate">{user?.email}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 
                           hover:bg-gray-50 transition-colors duration-200"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile menu (simplified) */}
      <div className="md:hidden border-t border-gray-200">
        <div className="flex justify-around py-2">
          <Link
            to="/dashboard"
            className={`flex flex-col items-center p-2 ${
              isActive('/dashboard') ? 'text-teal-600' : 'text-gray-600'
            }`}
          >
            <span className="text-sm">Dashboard</span>
          </Link>
          <Link
            to="/transactions"
            className={`flex flex-col items-center p-2 ${
              isActive('/transactions') ? 'text-teal-600' : 'text-gray-600'
            }`}
          >
            <span className="text-sm">Transactions</span>
          </Link>
          <Link
            to="/upload"
            className="flex flex-col items-center p-2 text-teal-600"
          >
            <span className="text-sm">Upload</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;