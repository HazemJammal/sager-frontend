import "./App.css";
import "leaflet/dist/leaflet.css";
import { 
  DroneModal, 
  DroneSocketBridge, 
  DronesCount 
} from "./components/drones";
import { 
  Navbar, 
  Sidebar, 
  Map as MapComponent 
} from "./components/layout";
import useDroneStore from "./services/droneStore";
function App() {
  const { isModalOpen, openModal, closeModal } = useDroneStore();

  return (
    <>
      <div className="flex flex-col h-screen">
        <DroneSocketBridge />
        <Navbar />
        <div className="flex w-full flex-1 relative">
          <Sidebar onMapClick={openModal} onDashboardClick={closeModal} />
          <DroneModal isOpen={isModalOpen} onClose={closeModal} />
          <MapComponent />
          <DronesCount/>
        </div>
      </div>
    </>
  );
}

export default App;
