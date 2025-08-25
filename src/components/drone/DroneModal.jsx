import { useEffect } from 'react';
import useDroneStore from '../../services/droneStore';
import { on, connect, disconnect } from '../../services/socket';

export default function DroneModal({ isOpen, onClose }) {
  const {
    selectedDrone,
    updateDrones,
    selectDrone,
    clearSelection,
    setConnectionStatus,
    getDronesArray,
  } = useDroneStore();

  useEffect(() => {
    if (!isOpen) return;

    connect();
    setConnectionStatus(true);

    const unsubMsg = on('message', (data) => {
      updateDrones(data);
    });
    const unsubConn = on('connect', () => setConnectionStatus(true));
    const unsubDisc = on('disconnect', () => setConnectionStatus(false));

    return () => {
      unsubMsg();
      unsubConn();
      unsubDisc();
      disconnect();
      setConnectionStatus(false);
    };
  }, [isOpen, updateDrones, setConnectionStatus]);

  if (!isOpen) return null;

  const drones = getDronesArray();

  return (
    <div className="fixed top-20 right-0 bottom-0 left-34 z-50 flex">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-1/5 z-[100]  bg-[#111111] text-white shadow-xl border-r border-[#333]">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#333]">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold tracking-wide text-gray-200">DRONE FLYING</h2>
          </div>
          <div className="bg-[#777777] rounded-full p-2 h-5 w-5 flex items-center justify-center cursor-pointer">
            <button onClick={onClose} className="text-black text-xs font-bold hover:text-white cursor-pointer">✕</button>
          </div>
        </div>

        <div className="px-3 pt-3 border-b-1 mb-4 border-[#070707]">
          <div className="flex gap-6 pt text-sm">
            <button className="py-2 border-b-4 border-[#F9000E]">Drones</button>
            <button className="py-2 text-gray-500 hover:text-gray-300">Flights History</button>
          </div>
        </div>

        <div className="overflow-y-auto h-[calc(100%-106px)] pb-6 cursor-pointer">
          {selectedDrone && (
            <div className="m-1 mb-3 p-3">
              <div className="flex justify-between items-start">
                <h3 className="text-sm font-medium text-gray-200">Selected Drone</h3>
                <button onClick={clearSelection} className="text-gray-400 hover:text-white">✕</button>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2 text-xs text-gray-300">
                <div><span className="text-gray-400">Name:</span> {selectedDrone.Name}</div>
                <div><span className="text-gray-400">Serial:</span> {selectedDrone.serial}</div>
                <div><span className="text-gray-400">Registration:</span> {selectedDrone.registration}</div>
                <div><span className="text-gray-400">Pilot:</span> {selectedDrone.pilot}</div>
                <div><span className="text-gray-400">Organization:</span> {selectedDrone.organization}</div>
                <div><span className="text-gray-400">Altitude:</span> {selectedDrone.altitude}m</div>
                <div><span className="text-gray-400">Yaw:</span> {selectedDrone.yaw}°</div>
              </div>
            </div>
          )}

          {drones.map((drone) => (
            <button
              key={drone.registration}
              onClick={() => selectDrone(drone.registration)}
              className={`w-full text-left p-3  transition-colors border-b-1 border-[#070707]  cursor-pointer${
                selectedDrone?.registration === drone.registration
                  ? 'border-blue-500/60 bg-blue-500/10'
                  : 'border-[#2a2a2a]  hover:bg-[#1b1b1b]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">{drone.Name}</span>
                  <span className="text-[11px] text-gray-400">Registration #: {drone.registration}</span>
                  <span className="text-[11px] text-gray-500">Serial #: {drone.serial}</span>
                  <span className="text-[11px] text-gray-500">Org: {drone.organization}</span>
                </div>
                <div className="flex flex-col items-end gap-1 text-xs text-gray-300">
                  <span>Alt {drone.altitude}m</span>
                  <span>Yaw {drone.yaw}°</span>
                  <span className={`${drone.altitude > 0 ? 'bg-green-400' : '-400'}`}></span>
                </div>
              </div>
              <div className="mt-1 text-[11px] text-gray-500">Last: {new Date(drone.lastUpdated).toLocaleTimeString()}</div>
            </button>
          ))}

          {drones.length === 0 && (
            <div className="text-center py-10 text-gray-500">
              <div className="text-5xl mb-2">🚁</div>
              <p className="text-sm">No drones detected. Waiting for data...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
