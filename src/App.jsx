import "./App.css";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import Map from "./components/map";
function App() {
  return (
    <>
      <div className="flex flex-col h-screen">
        <Navbar />
        <div className="flex w-full flex-1">
          <Sidebar />
          <Map />
        </div>
      </div>
    </>
  );
}

export default App;
