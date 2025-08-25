import React, { useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import Drones from "./drone/Drones";
import "leaflet/dist/leaflet.css";
import useDroneStore from "../services/droneStore";
// Map component does not render DroneList anymore. Drone list is in a modal.

function FollowSelectedDrone() {
  const { selectedDrone, getDroneByRegistration, drones } = useDroneStore();
  const map = useMap();

  useEffect(() => {
    if (!selectedDrone) return;
    const latest = getDroneByRegistration(selectedDrone.registration) || selectedDrone;
    const coords = latest?.coordinates;
    if (!coords) return;
    const latlng = [coords[1], coords[0]];
    map.setView(latlng, map.getZoom(), { animate: true });
  }, [selectedDrone, getDroneByRegistration, drones, map]);

  return null;
}

const MapComponent = () => {

  return (
    <div className="flex-1 z-10">
      <MapContainer center={[31.9539, 35.9106]} zoom={12} zoomControl={false} className="w-full h-full">
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <FollowSelectedDrone />
        <Drones />
      </MapContainer>
    </div>
  );
};

export default MapComponent;