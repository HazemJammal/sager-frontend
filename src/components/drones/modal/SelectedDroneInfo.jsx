import React from 'react';

export default function SelectedDroneInfo({ selectedDrone, onClearSelection }) {
  if (!selectedDrone) return null;

  return (
    <div className="m-1 mb-3 p-3 bg-[#1a1a1a] rounded border border-[#333]">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-sm font-medium text-gray-200">Selected Drone</h3>
        <button 
          onClick={onClearSelection} 
          className="text-gray-400 hover:text-white text-xs"
        >
          ✕
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs text-gray-300">
        <div><span className="text-gray-400">Name:</span> {selectedDrone.Name}</div>
        <div><span className="text-gray-400">Serial:</span> {selectedDrone.serial}</div>
        <div><span className="text-gray-400">Registration:</span> {selectedDrone.registration}</div>
        <div><span className="text-gray-400">Pilot:</span> {selectedDrone.pilot}</div>
        <div><span className="text-gray-400">Organization:</span> {selectedDrone.organization}</div>
        <div><span className="text-gray-400">Altitude:</span> {selectedDrone.altitude}m</div>
        <div><span className="text-gray-400">Yaw:</span> {selectedDrone.yaw}°</div>
      </div>
    </div>
  );
}
