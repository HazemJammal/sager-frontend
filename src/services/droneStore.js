import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

const useDroneStore = create()(
  devtools(
    (set, get) => ({
      // State
      drones: new Map(), // Map<registration, Drone>
      selectedDrone: null,
      isConnected: false,
      isModalOpen: false,

      // Actions
      updateDrones: (featureCollection) => {
        const drones = new Map(get().drones);

        if (featureCollection && featureCollection.features) {
          featureCollection.features.forEach((feature) => {
            const registration = feature.properties.registration;
            const coordinates = feature.geometry.coordinates; // [lng, lat]
            const timestamp = Date.now();

            const existing = drones.get(registration);
            const pathHistory = existing?.pathHistory ? [...existing.pathHistory] : [];
            pathHistory.push({ coordinates, timestamp });

            // Set flight start time when drone first appears
            const flightStartTime = existing?.flightStartTime ?? timestamp;

            drones.set(registration, {
              ...feature.properties,
              coordinates,
              pathHistory,
              flightStartTime,
              lastUpdated: timestamp
            });
          });
        }

        set({ drones }, false, 'updateDrones');
      },

      selectDrone: (registration) => {
        const drones = get().drones;
        const drone = drones.get(registration);
        set({ selectedDrone: drone }, false, 'selectDrone');
      },

      clearSelection: () => {
        set({ selectedDrone: null }, false, 'clearSelection');
      },

      setConnectionStatus: (status) => {
        set({ isConnected: status }, false, 'setConnectionStatus');
      },

      // Getters
      getDroneByRegistration: (registration) => {
        return get().drones.get(registration);
      },

      getDronesArray: () => {
        return Array.from(get().drones.values());
      },

      getRedDronesCount: () => {
        const drones = get().drones;
        let count = 0;
        drones.forEach((drone) => {
          const reg = String(drone.registration || "");
          const secondSegment = reg.split("-")[1] || reg;
          const startsWithB = secondSegment.trim().toUpperCase().startsWith("B");
          if (!startsWithB) {
            count++;
          }
        });
        return count;
      },


      getDroneFlightTime: (registration) => {
        const drone = get().drones.get(registration);
        if (!drone?.flightStartTime) return 0;
        return Date.now() - drone.flightStartTime;
      },

      getFormattedFlightTime: (registration) => {
        const flightTimeMs = get().getDroneFlightTime(registration);
        const hours = Math.floor(flightTimeMs / (1000 * 60 * 60));
        const minutes = Math.floor((flightTimeMs % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((flightTimeMs % (1000 * 60)) / 1000);
        
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      },
      openModal: () => {
        set({ isModalOpen: true }, false, 'openModal');
      },

      closeModal: () => {
        set({ isModalOpen: false }, false, 'closeModal');
      },

    }),
    {
      name: 'drone-store'
    }
  )
);

export default useDroneStore;
