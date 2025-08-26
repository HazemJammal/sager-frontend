import useDroneStore from "../../../services/droneStore";

export default function DronesCount() {
    const { getRedDronesCount } = useDroneStore();
    const redCount = getRedDronesCount();
    
    return (
        <div className="absolute bottom-4 right-4 bg-[#D9D9D9] text-black px-3 py-2 rounded-full shadow-lg z-50 flex items-center gap-2">
            <div className="bg-[#1F2327] text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-semibold">
                {redCount}
            </div>
            <span className="text-sm font-medium">Drone Flying</span>
        </div>
    );
}
