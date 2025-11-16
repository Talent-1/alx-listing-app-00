// pages/index.tsx

import React from 'react';
import Image from 'next/image';
import PropertyCard from '@/components/PropertyCard';
import Pill from '@/components/Pill';
import { PROPERTYLISTINGSAMPLE, MOCK_FILTERS, HERO_BACKGROUND_IMAGE } from '@/constants';
import { NextPage } from 'next';

const Home: NextPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 1. Hero Section */}
      <div className="relative h-96 w-full mb-10">
        <Image
          src={HERO_BACKGROUND_IMAGE}
          alt="Luxury property background"
          layout="fill"
          objectFit="cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center p-4">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-3 tracking-tight">
            “Find your favorite place here!”
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 font-medium">
            The best prices for over 2 million properties worldwide.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2. Filter Section */}
        <div className="mb-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Filters</h2>
          <div className="flex overflow-x-auto space-x-3 pb-2 scrollbar-hide">
            {MOCK_FILTERS.map((filter) => (
              <Pill key={filter} label={filter} />
            ))}
          </div>
        </div>

        {/* 3. Listing Section */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Property Listings ({PROPERTYLISTINGSAMPLE.length} Results)
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {PROPERTYLISTINGSAMPLE.map((property) => (
            <PropertyCard key={property.name} property={property} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;