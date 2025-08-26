import React, { useMemo } from "react";
import { Marker, Polyline, Tooltip, CircleMarker } from "react-leaflet";
import L from "leaflet";
import useDroneStore from "../../../services/droneStore";
import droneSvg from "/icon/drone.svg";
import "leaflet-rotatedmarker";

const createDroneIcon = (color) =>
  L.divIcon({
    className: "",
    html: `
<div style="width:24px;height:24px;border-radius:50%;background:${color};
            display:flex;align-items:center;justify-content:center;border:2px solid #111;position:relative">

  <!-- arrow above the drone, inside the circle -->
  <div style="position:absolute; top:-10px; left:50%; transform:translateX(-50%);
              width:0; height:0; border-left:5px solid transparent; border-right:5px solid transparent;
              border-bottom:8px solid ${color};"></div>

  <!-- drone image in the center -->
  <img src="${droneSvg}" alt="drone" style="width:14px;height:14px;display:block;" />

</div>

    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });

export default function DroneFeature({ drone }) {
  const { selectDrone, getFormattedFlightTime, openModal } = useDroneStore();

  const { position, color, pathLatLngs, pathPoints, icon } = useMemo(() => {
    const position = [drone.coordinates[1], drone.coordinates[0]]; // [lat, lng]
    const pathPoints = drone.pathHistory || [];
    const pathLatLngs = pathPoints.map((p) => [
      p.coordinates[1],
      p.coordinates[0],
    ]);
    const reg = String(drone.registration || "");
    const secondSegment = reg.split("-")[1] || reg;
    const startsWithB = secondSegment.trim().toUpperCase().startsWith("B");
    const color = startsWithB ? "#24FF00" : "#FF000F";
    const icon = createDroneIcon(color);

    return {
      position,
      color,
      pathLatLngs: pathLatLngs.slice(-3),
      pathPoints: pathPoints.slice(-3),
      icon,
    };
  }, [drone]);

  return (
    <React.Fragment>
      <Polyline
        key={`path-${drone.registration}`}
        positions={pathLatLngs}
        pathOptions={{ color, weight: 2, opacity: 0.8 }}
      />
      {pathPoints.map((p, idx) => (
        <CircleMarker
          key={`pt-${drone.registration}-${p.timestamp ?? "t"}-${idx}`}
          center={[p.coordinates[1], p.coordinates[0]]}
          radius={3}
          pathOptions={{ color, weight: 1, opacity: 1 }}
          fillOpacity={1}
          fillColor={color}
        />
      ))}
      <Marker
        key={`mk-${drone.registration}`}
        position={position}
        icon={icon}
        eventHandlers={{ click: () => selectDrone(drone.registration) || openModal() }}
        rotationAngle={drone.yaw > 90 ? drone.yaw - 180 : drone.yaw}
        rotationOrigin="center"
      >
        <Tooltip
          className="!bg-[#111111] !text-white !p-3 !rounded-lg !shadow-none !border-none !text-sm !w-[180px]"
          direction="top"
          offset={[0, -12]}
          opacity={1}
          permanent={false}
        >
          <div className="text-sm min-w-[180px] px-6">
            <div className="font-semibold text-center mb-3">{drone.Name}</div>
            <div className="flex justify-between">
              <div className="flex flex-col">
                <div className="text-[#CCCCCC]">Altitude</div>
                <div className="font-medium">{drone.altitude} m</div>
              </div>
              <div className="flex flex-col">
                <div className="text-[#CCCCCC]">Flight Time</div>
                <div className="font-medium">{getFormattedFlightTime(drone.registration)}</div>
              </div>
            </div>
          </div>
        </Tooltip>
      </Marker>
    </React.Fragment>
  );
}
