import React from 'react';
import useDroneStore from '../../../services/droneStore';
import DroneFeature from './DroneFeature';

export default function Drones() {
  const { getDronesArray } = useDroneStore();
  const drones = getDronesArray();

  return (
    <>
      {drones.map((drone) => (
        <DroneFeature
          key={drone.registration}
          drone={drone}
        />
      ))}
    </>
  );
}
