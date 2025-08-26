import React from 'react';

export default function DroneNavTabs() {
  return (
    <div className="px-3 pt-3 border-b mb-4 border-[#333]">
      <div className="flex gap-6 text-sm">
        <button className="py-2 border-b-4 border-[#F9000E] text-white">
          Drones
        </button>
        <button className="py-2 text-gray-500 hover:text-gray-300">
          Flights History
        </button>
      </div>
    </div>
  );
}
