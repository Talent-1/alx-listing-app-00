// components/layout/Header.tsx

import React from 'react';
import { HomeIcon, MagnifyingGlassIcon, UserIcon, Bars3Icon } from '@heroicons/react/24/outline';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar: Logo, Search, Auth */}
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <HomeIcon className="h-8 w-8 text-indigo-600" />
            <span className="ml-2 text-2xl font-bold text-gray-900">ALX Listings</span>
          </div>

          {/* Search Bar (Hidden on mobile) */}
          <div className="hidden lg:flex flex-grow max-w-lg mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search destinations, properties..."
                className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <MagnifyingGlassIcon className="h-5 w-5 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            </div>
          </div>

          {/* Auth/Menu */}
          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-indigo-600 hidden sm:block font-medium">
              Sign In
            </button>
            <button className="text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-full font-medium hidden sm:block">
              Sign Up
            </button>
            <div className="flex items-center border border-gray-300 rounded-full p-2 cursor-pointer hover:shadow-md transition">
              <Bars3Icon className="h-6 w-6 text-gray-500" />
              <UserIcon className="h-8 w-8 text-gray-500 ml-2" />
            </div>
          </div>
        </div>

        {/* Bottom Bar: Categories (Responsive) */}
        <div className="flex overflow-x-auto py-2 -mx-4 sm:mx-0 justify-start sm:justify-center whitespace-nowrap scrollbar-hide">
          {['Rooms', 'Mansion', 'Countryside', 'Ski Access', 'Pool', 'City Center'].map((type) => (
            <div key={type} className="flex flex-col items-center p-3 text-sm text-gray-600 hover:text-indigo-600 hover:border-b-2 hover:border-indigo-600 transition duration-150 cursor-pointer mx-2">
              <HomeIcon className="h-5 w-5" />
              <span className="mt-1">{type}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;