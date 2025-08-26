import React from 'react';
import useDroneStore from '../../../services/droneStore';

export default function DroneCard({ drone, isSelected }) {
  const { selectDrone } = useDroneStore();
  
  // Determine drone color based on registration
  const reg = String(drone.registration || "");
  const secondSegment = reg.split("-")[1] || reg;
  const startsWithB = secondSegment.trim().toUpperCase().startsWith("B");
  const droneColor = startsWithB ? "#24FF00" : "#FF000F";

  return (
    <button
      onClick={() => selectDrone(drone.registration)}
      className={`w-full text-left p-3   transition-colors border-b border-[#333] cursor-pointer ${
        isSelected
          ? 'bg-[#1a1a1a] border-[#444]'
          : 'hover:bg-[#1a1a1a]'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-semibold text-sm">{drone.Name}</span>
            <div 
              className="w-5 h-5 rounded-full border-1 border-white"
              style={{ backgroundColor: droneColor }}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
            <div className="text-[#CCCCCC]">
              <span>Serial #</span>
            </div>
            <div className="text-[#CCCCCC]">
              <span>Registration #</span>
            </div>
            <div className="text-white font-medium">
              {drone.serial}
            </div>
            <div className="text-white font-medium">
              {drone.registration}
            </div>
            
            <div className="text-[#CCCCCC] mt-1">
              <span className="text-gray-500">Pilot</span>
            </div>
            <div className="text-[#CCCCCC] mt-1">
              <span className="text-gray-500">Organization</span>
            </div>
            <div className="text-white font-medium">
              {drone.pilot}
            </div>
            <div className="text-white font-medium">
              {drone.organization}
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
