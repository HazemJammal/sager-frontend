import useDroneStore from '../../../services/droneStore';
import DroneHeader from './DroneHeader';
import DroneNavTabs from './DroneNavTabs';
import SelectedDroneInfo from './SelectedDroneInfo';
import DroneCard from './DroneCard';
import EmptyDroneState from './EmptyDroneState';

export default function DroneModal({ isOpen, onClose }) {
  const {
    selectedDrone,
    clearSelection,
    getDronesArray,
  } = useDroneStore();

  if (!isOpen) return null;

  const drones = getDronesArray();

  return (
    <div className="fixed top-19 right-0 bottom-0 left-34 z-50 flex">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-1/4 z-[100] bg-[#111111] text-white shadow-xl border-r border-[#333]">
        <DroneHeader onClose={onClose} />
        <DroneNavTabs />

        <div className="overflow-y-auto h-[calc(100%-106px)] pb-6 hide-scrollbar">
          <SelectedDroneInfo 
            selectedDrone={selectedDrone} 
            onClearSelection={clearSelection} 
          />

          {drones.map((drone) => (
            <DroneCard
              key={drone.registration}
              drone={drone}
              isSelected={selectedDrone?.registration === drone.registration}
            />
          ))}

          {drones.length === 0 && <EmptyDroneState />}
        </div>
      </div>
    </div>
  );
}
