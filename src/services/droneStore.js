import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

const useDroneStore = create()(
  devtools(
    (set, get) => ({
      // State
      drones: new Map(), // Map<registration, Drone>
      selectedDrone: null,
      isConnected: false,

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

            drones.set(registration, {
              ...feature.properties,
              coordinates,
              pathHistory,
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

      getDronePath: (registration) => {
        return get().drones.get(registration)?.pathHistory ?? [];
      },

      getDronesArray: () => {
        return Array.from(get().drones.values());
      },

      getDronesCount: () => {
        return get().drones.size;
      },

      // Remove inactive drones (optional - for cleanup if needed)
      removeInactiveDrones: (timeoutMs = 30000) => {
        const drones = new Map(get().drones);
        const now = Date.now();
        
        drones.forEach((drone, registration) => {
          if (now - drone.lastUpdated > timeoutMs) {
            drones.delete(registration);
          }
        });
        
        set({ drones }, false, 'removeInactiveDrones');
      }
    }),
    {
      name: 'drone-store'
    }
  )
);

export default useDroneStore;
