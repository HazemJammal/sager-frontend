import React from 'react';

export default function EmptyDroneState() {
  return (
    <div className="text-center py-10 text-gray-500">
      <div className="text-5xl mb-2">🚁</div>
      <p className="text-sm">No drones detected. Waiting for data...</p>
    </div>
  );
}
