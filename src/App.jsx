import "./App.css";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import DroneModal from "./components/drone/DroneModal";
import DroneSocketBridge from "./components/drone/DroneSocketBridge";
import { useState } from "react";
import MapComponent from "./components/map";
function App() {
  const [isDroneModalOpen, setIsDroneModalOpen] = useState(false);
  const openModal = () => setIsDroneModalOpen(true);
  const closeModal = () => setIsDroneModalOpen(false);
  return (
    <>
      <div className="flex flex-col h-screen">
        <DroneSocketBridge />
        <Navbar />
        <div className="flex w-full flex-1">
          <Sidebar onMapClick={openModal} />
          <DroneModal isOpen={isDroneModalOpen} onClose={closeModal} />
          <MapComponent />
        </div>
      </div>
    </>
  );
}

export default App;
