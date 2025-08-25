import React, { useMemo } from "react";
import { Marker, Polyline, Tooltip, CircleMarker } from "react-leaflet";
import L from "leaflet";
import droneSvg from '/icon/drone.svg'

import useDroneStore from "../../services/droneStore";

// Renders live drones from the store on the react-leaflet map
// Uses provided SVG for the drone glyph inside a colored circular badge
const createDroneIcon = (color) =>
  L.divIcon({
    className: "",
    html: `
      <div style="width:24px;height:24px;border-radius:50%;background:${color};
                  display:flex;align-items:center;justify-content:center;border:2px solid #111">
        <img src="${droneSvg}" alt="drone" style="width:14px;height:14px;display:block;" />
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });

export default function Drones() {
  const { getDronesArray, selectDrone } = useDroneStore();
  const drones = getDronesArray();

  const markers = useMemo(
    () =>
      drones.map((drone) => {
        const position = [drone.coordinates[1], drone.coordinates[0]]; // [lat, lng]
        const pathPoints = drone.pathHistory || [];
        const pathLatLngs = pathPoints.map((p) => [p.coordinates[1], p.coordinates[0]]);
        const color = drone.altitude > 0 ? "#39D353" : "#F85149";
        const icon = createDroneIcon(color);

        return (
          <React.Fragment key={`frag-${drone.registration}`}>
            <Polyline key={`path-${drone.registration}`} positions={pathLatLngs} pathOptions={{ color, weight: 2, opacity: 0.8 }} />
            {pathPoints.map((p, idx) => (
              <CircleMarker
                key={`pt-${drone.registration}-${p.timestamp ?? "t"}-${idx}`}
                center={[p.coordinates[1], p.coordinates[0]]}
                radius={3}
                pathOptions={{ color, weight: 1, opacity: 0.9 }}
                fillOpacity={0.7}
                fillColor={color}
              />
            ))}
            <Marker key={`mk-${drone.registration}`} position={position} icon={icon} eventHandlers={{ click: () => selectDrone(drone.registration) }}>
              <Tooltip direction="top" offset={[0, -12]} opacity={1} permanent={false}>
                <div className="text-xs">
                  <div className="font-semibold">{drone.Name}</div>
                  <div>Altitude {drone.altitude} m</div>
                  <div>Yaw {drone.yaw}°</div>
                </div>
              </Tooltip>
            </Marker>
          </React.Fragment>
        );
      }),
    [drones, selectDrone]
  );

  return <>{markers}</>;
}


