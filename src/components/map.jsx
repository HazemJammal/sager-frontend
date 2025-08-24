import { useEffect, useState } from "react";
import { on } from "../services/socket";

export default function Map() {
    const [droneData, setDroneData] = useState(null);

    useEffect(() => {
        const unsubscribe = on('message', (data) => {
            console.log('Received drone data:', data);
            setDroneData(data.features);
        });

        // Cleanup function
        return unsubscribe;
    }, []);

    const renderDrones = () => {
        if (!droneData) return null;
        
        return droneData.map((drone, index) => {
            const [longitude, latitude] = drone.geometry.coordinates;
            
            // Convert coordinates to pixel positions (this is a simplified example)
            // In a real implementation, you'd use proper coordinate transformation
            const x = (longitude + 180) * (window.innerWidth / 360);
            const y = (90 - latitude) * (window.innerHeight / 180);
            
            return (
                <div
                    key={drone.id || index}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    style={{
                        left: `${x}px`,
                        top: `${y}px`,
                    }}
                >
                    <img 
                        src="/icon/drone.svg" 
                        alt="Drone" 
                        className="w-8 h-8"
                    />
                    {drone.properties && (
                        <div className="bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded mt-1">
                            {drone.properties.name || `Drone ${index + 1}`}
                        </div>
                    )}
                </div>
            );
        });
    };

    return (
        <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat relative" 
            style={{ backgroundImage: 'url(/map.png)' }}
        >
            {renderDrones()}
        </div>
    )
}