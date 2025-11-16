// components/Pill.tsx

import React from 'react';

interface PillProps {
  label: string;
}

const Pill: React.FC<PillProps> = ({ label }) => {
  return (
    <button className="flex-shrink-0 bg-white hover:bg-gray-100 border border-gray-300 text-gray-700 text-sm font-medium py-2 px-4 rounded-full transition duration-150 shadow-sm">
      {label}
    </button>
  );
};

export default Pill;