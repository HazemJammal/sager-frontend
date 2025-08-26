import React from 'react';

export default function DroneHeader({ onClose }) {
  return (
    <div className="flex items-center justify-between px-3 py-3 border-b border-[#333]">
        <h2 className="text-lg font-semibold tracking-wide text-gray-200">DRONE FLYING</h2>
      <div className="bg-[#777777] rounded-full py-2 h-5 w-5 flex items-center justify-center cursor-pointer">
        <button 
          onClick={onClose} 
          className="text-black text-xs font-bold hover:text-white cursor-pointer"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
