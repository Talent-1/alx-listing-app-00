// components/PropertyCard.tsx

import React from 'react';
import Image from 'next/image';
import { PropertyProps } from '@/interfaces';
import { StarIcon, MapPinIcon } from '@heroicons/react/24/solid';

interface PropertyCardProps {
  property: PropertyProps;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const { name, address, rating, price, image, discount } = property;
  const originalPrice = price / (1 - (discount ? parseFloat(discount) / 100 : 0));

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer">
      {/* Image Section */}
      <div className="relative h-60 w-full">
        <Image
          src={image}
          alt={name}
          layout="fill"
          objectFit="cover"
          className="rounded-t-xl"
        />
        {discount && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            {discount}% OFF
          </span>
        )}
      </div>

      {/* Details Section */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold truncate">{name}</h3>
          <div className="flex items-center text-sm font-bold text-gray-700">
            <StarIcon className="w-4 h-4 text-yellow-500 mr-1" />
            {rating.toFixed(2)}
          </div>
        </div>

        <p className="text-sm text-gray-500 flex items-center mb-4">
          <MapPinIcon className="w-4 h-4 mr-1" />
          {address.city}, {address.country}
        </p>

        {/* Price Section */}
        <div className="flex items-end justify-between">
          <p className="text-2xl font-extrabold text-gray-900">
            ${price.toLocaleString()}
          </p>
          {discount && (
            <p className="text-sm text-gray-400 line-through">
              ${originalPrice.toFixed(0).toLocaleString()}
            </p>
          )}
          <span className="text-sm text-gray-600">/ night</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;