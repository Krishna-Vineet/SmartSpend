// src/components/Layout/Footer.jsx
import React from 'react';

// Footer component
const Footer = () => {
  return (
    <footer className="bg-navy-900 text-white py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-6 h-6 bg-teal-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">$</span>
            </div>
            <span className="text-lg font-bold">SmartSpend</span>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} SmartSpend. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs mt-1">
              Smart financial management for everyone
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;